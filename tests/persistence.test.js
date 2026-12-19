import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  readCollection,
  writeCollection,
  flushCollectionWrites,
  registerWriteHook
} from '../server/fileDb.js';
import {
  normalizeArticleIdForMysql,
  SYNCED_COLLECTIONS,
  syncCollectionToMysql,
  hydrateCollectionsFromMysql
} from '../server/dbRepository.js';
import { testConnection } from '../server/db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '..', 'server', 'data');

function cleanupCollectionFiles(collection) {
  if (!fs.existsSync(DATA_DIR)) return;
  const prefix = `${collection}.json`;
  for (const entry of fs.readdirSync(DATA_DIR)) {
    if (entry === prefix || entry.startsWith(`${prefix}.`)) {
      try {
        fs.unlinkSync(path.join(DATA_DIR, entry));
      } catch {
        // ignore cleanup errors
      }
    }
  }
}

test('writeCollection serializes rapid concurrent writes and leaves valid JSON without orphan tmp files', async (t) => {
  const collection = `__test_rapid_${process.pid}_${Date.now()}`;
  t.after(() => cleanupCollectionFiles(collection));

  let lastPayload = null;
  await Promise.all(
    Array.from({ length: 20 }, (_, index) =>
      Promise.resolve().then(() => {
        const payload = { step: index + 1, items: [`item-${index + 1}`] };
        if (index === 19) lastPayload = payload;
        const ok = writeCollection(collection, payload);
        assert.equal(ok, true);
      })
    )
  );

  await flushCollectionWrites(collection);

  const targetFile = path.join(DATA_DIR, `${collection}.json`);
  assert.equal(fs.existsSync(targetFile), true);
  const parsed = JSON.parse(fs.readFileSync(targetFile, 'utf8'));
  assert.deepEqual(parsed, lastPayload);
  assert.deepEqual(readCollection(collection, null, true), lastPayload);

  const leftoverTmps = fs
    .readdirSync(DATA_DIR)
    .filter((name) => name.startsWith(`${collection}.json.`) && name.endsWith('.tmp'));
  assert.deepEqual(leftoverTmps, []);
});

test('registerWriteHook receives every written collection and payload in order', async (t) => {
  const collection = `__test_hook_${process.pid}_${Date.now()}`;
  const received = [];

  const unregister = registerWriteHook(async (coll, data) => {
    if (coll !== collection) return;
    // Small async delay on earlier writes to verify hooks are strictly serialized in order
    await new Promise((resolve) => setTimeout(resolve, data.seq === 1 ? 15 : 2));
    received.push({ collection: coll, seq: data.seq });
  });

  t.after(() => {
    if (typeof unregister === 'function') unregister();
    cleanupCollectionFiles(collection);
  });

  for (let i = 1; i <= 5; i += 1) {
    writeCollection(collection, { seq: i });
  }

  await flushCollectionWrites(collection);

  assert.deepEqual(
    received,
    [1, 2, 3, 4, 5].map((seq) => ({ collection, seq }))
  );
});

test('writeCollection with { skipHooks: true } writes file and cache without invoking writeHooks', async (t) => {
  const collection = `__test_skiphooks_${process.pid}_${Date.now()}`;
  const hookCalls = [];

  const unregister = registerWriteHook((coll, data) => {
    if (coll === collection) {
      hookCalls.push(data);
    }
  });

  t.after(() => {
    if (typeof unregister === 'function') unregister();
    cleanupCollectionFiles(collection);
  });

  const payload = { hydrated: true, count: 3 };
  const ok = writeCollection(collection, payload, { skipHooks: true });
  assert.equal(ok, true);

  await flushCollectionWrites(collection);

  const targetFile = path.join(DATA_DIR, `${collection}.json`);
  assert.equal(fs.existsSync(targetFile), true);
  assert.deepEqual(JSON.parse(fs.readFileSync(targetFile, 'utf8')), payload);
  assert.deepEqual(readCollection(collection, null), payload);
  assert.deepEqual(hookCalls, []);
});

test('normalizeArticleIdForMysql converts non-numeric IDs like wbn-abc cleanly to deterministic positive 31-bit integers', () => {
  assert.equal(normalizeArticleIdForMysql(42), 42);
  assert.equal(normalizeArticleIdForMysql('105'), 105);

  const idA1 = normalizeArticleIdForMysql('wbn-abc');
  const idA2 = normalizeArticleIdForMysql('wbn-abc');
  const idB = normalizeArticleIdForMysql('wbn-xyz');

  assert.equal(Number.isInteger(idA1), true);
  assert.equal(idA1 > 0 && idA1 <= 0x7fffffff, true);
  assert.equal(idA1, idA2);
  assert.notEqual(idA1, idB);
  assert.equal(Number.isInteger(idB) && idB > 0 && idB <= 0x7fffffff, true);

  // Oversized timestamps (> INT32 max) and invalid/non-positive inputs must still fold to valid positive INT32
  for (const raw of [1796014731348, '1796014731348', 0, -5, '', null, undefined]) {
    const normalized = normalizeArticleIdForMysql(raw);
    assert.equal(Number.isInteger(normalized), true);
    assert.equal(normalized > 0 && normalized <= 0x7fffffff, true);
  }
  assert.equal(normalizeArticleIdForMysql(1796014731348), normalizeArticleIdForMysql('1796014731348'));
});

test('SYNCED_COLLECTIONS includes all required collections and MySQL sync/hydrate degrade safely offline', async () => {
  const expected = [
    'turnstile_config',
    'warta_dunia_settings',
    'frontpage_settings',
    'dpd_accounts',
    'majelis_accounts',
    'dpd',
    'majelis',
    'dpc',
    'agendas',
    'magazines',
    'waisak_books',
    'videos',
    'aspirations',
    'liturgy',
    'viharas',
    'site_modules',
    'menu_titles',
    'site_maintenance',
    'secure_config'
  ];
  for (const name of expected) {
    assert.equal(SYNCED_COLLECTIONS.includes(name), true, `Missing synced collection: ${name}`);
  }

  const syncResult = await syncCollectionToMysql('site_modules', { demo: true });
  assert.equal(typeof syncResult, 'boolean');

  const hydrateResult = await hydrateCollectionsFromMysql();
  assert.equal(typeof hydrateResult.hydrated, 'number');
  assert.equal(Array.isArray(hydrateResult.collections), true);
});

test('testConnection caches result for maxAgeMs window to avoid repeated dial stalls', async () => {
  const first = await testConnection({ maxAgeMs: 15000 });
  const t0 = performance.now();
  const second = await testConnection({ maxAgeMs: 15000 });
  const elapsedMs = performance.now() - t0;

  assert.equal(typeof first, 'boolean');
  assert.equal(second, first);
  assert.equal(elapsedMs < 20, true, `Expected cached testConnection < 20ms, got ${elapsedMs}ms`);
});
