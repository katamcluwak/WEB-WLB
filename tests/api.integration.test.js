import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../server/index.js';
import { solvePowForTest } from '../server/securityChallenge.js';
import { hashPassword } from '../server/passwordHelper.js';
import { signToken } from '../server/jwtHelper.js';
import { readCollection, writeCollection, flushCollectionWrites } from '../server/fileDb.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '..', 'server', 'data');

function backupCollectionState(name) {
  const filePath = path.join(DATA_DIR, `${name}.json`);
  if (fs.existsSync(filePath)) {
    return {
      name,
      existed: true,
      raw: fs.readFileSync(filePath, 'utf8')
    };
  }
  return { name, existed: false, raw: null };
}

function restoreCollectionState(snapshot) {
  const filePath = path.join(DATA_DIR, `${snapshot.name}.json`);
  if (snapshot.existed && snapshot.raw !== null) {
    fs.writeFileSync(filePath, snapshot.raw, 'utf8');
    readCollection(snapshot.name, null, true);
  } else if (!snapshot.existed && fs.existsSync(filePath)) {
    try {
      fs.unlinkSync(filePath);
    } catch {
      // ignore cleanup error
    }
  }
}

test('API integration suite: health, sitemap, RBAC, security challenge, and auth login enforcement', async (t) => {
  const snapshots = [
    backupCollectionState('turnstile_config'),
    backupCollectionState('dpd_accounts'),
    backupCollectionState('aspirations'),
    backupCollectionState('activity_logs')
  ];

  let server;
  t.after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    await flushCollectionWrites();
    for (const snap of snapshots) {
      restoreCollectionState(snap);
    }
  });

  const app = await createApp({ enableSchedulers: false });
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', resolve);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  await t.test('GET /api/health returns 200 with status ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(body.timestamp);
  });

  await t.test('GET /api/sitemap.xml returns 200 XML without /#/ hash URLs', async () => {
    const res = await fetch(`${baseUrl}/api/sitemap.xml`);
    assert.equal(res.status, 200);
    const contentType = res.headers.get('content-type') || '';
    assert.match(contentType, /xml/i);
    const xml = await res.text();
    assert.match(xml, /<urlset[\s\S]*<\/urlset>/);
    assert.equal(xml.includes('/#/'), false);
  });

  await t.test('GET /api/admin/backups without auth returns 401', async () => {
    const res = await fetch(`${baseUrl}/api/admin/backups`);
    assert.equal(res.status, 401);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  await t.test('GET /api/security/challenge?purpose=login returns signed PoW challenge', async () => {
    const res = await fetch(`${baseUrl}/api/security/challenge?purpose=login`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.ok(body.data.challengeId);
    assert.ok(body.data.salt);
    assert.equal(typeof body.data.difficultyBits, 'number');
    assert.ok(body.data.signature);
  });

  await t.test('GET /api/turnstile-config exposes safe public defaults and admin config requires auth', async () => {
    const pubRes = await fetch(`${baseUrl}/api/turnstile-config`);
    assert.equal(pubRes.status, 200);
    const pubBody = await pubRes.json();
    assert.equal(pubBody.success, true);
    assert.equal(typeof pubBody.data.enabled, 'boolean');
    assert.equal(typeof pubBody.data.protectLogin, 'boolean');
    assert.equal(typeof pubBody.data.protectAspirasi, 'boolean');

    const adminGetRes = await fetch(`${baseUrl}/api/admin/turnstile-config`);
    assert.equal(adminGetRes.status, 401);

    const adminToken = signToken({ username: 'admin', role: 'Super Administrator', name: 'Test Admin' });
    const adminPutRes = await fetch(`${baseUrl}/api/admin/turnstile-config`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        enabled: true,
        mode: 'managed',
        difficulty: 'strict',
        protectLogin: true,
        protectAspirasi: false
      })
    });
    assert.equal(adminPutRes.status, 200);
    const putBody = await adminPutRes.json();
    assert.equal(putBody.success, true);
    assert.equal(putBody.data.difficulty, 'strict');
    assert.equal(putBody.data.protectAspirasi, false);

    const strictChallengeRes = await fetch(`${baseUrl}/api/security/challenge?purpose=login`);
    assert.equal(strictChallengeRes.status, 200);
    const strictChallenge = await strictChallengeRes.json();
    assert.equal(strictChallenge.data.difficultyBits, 15);
  });

  await t.test('POST /api/auth/login enforces challenge when enabled+protectLogin and succeeds with solved PoW + valid credentials', async () => {
    writeCollection(
      'turnstile_config',
      {
        enabled: true,
        mode: 'interactive',
        difficulty: 'normal',
        protectLogin: true,
        protectAspirasi: true
      },
      { skipHooks: true }
    );

    const testUsername = '__test_dpd_login';
    const testPass = 'WalubiTestPass!2026';
    const dpdAccounts = readCollection('dpd_accounts', {}, true);
    writeCollection(
      'dpd_accounts',
      {
        ...dpdAccounts,
        [testUsername]: {
          id: 'test-dpd-999',
          username: testUsername,
          province: 'Testing Province',
          email: 'test-dpd@walubi.or.id',
          status: 'Aktif',
          passwordHash: hashPassword(testPass)
        }
      },
      { skipHooks: true }
    );

    // 1. Missing challengePayload -> 400
    const missingChallengeRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: testUsername, password: testPass })
    });
    assert.equal(missingChallengeRes.status, 400);
    const missingBody = await missingChallengeRes.json();
    assert.equal(missingBody.success, false);

    // 2. Fetch challenge & solve PoW -> 200
    const chRes = await fetch(`${baseUrl}/api/security/challenge?purpose=login`);
    assert.equal(chRes.status, 200);
    const { data: challenge } = await chRes.json();
    const nonce = solvePowForTest(challenge.salt, challenge.difficultyBits);

    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: testUsername,
        password: testPass,
        challengePayload: {
          challengeId: challenge.challengeId,
          nonce,
          signature: challenge.signature
        }
      })
    });
    assert.equal(loginRes.status, 200);
    const loginBody = await loginRes.json();
    assert.equal(loginBody.success, true);
    assert.ok(loginBody.token);
    assert.equal(loginBody.user.username, testUsername);

    // 3. Replay of same challengePayload -> 400
    const replayRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: testUsername,
        password: testPass,
        challengePayload: {
          challengeId: challenge.challengeId,
          nonce,
          signature: challenge.signature
        }
      })
    });
    assert.equal(replayRes.status, 400);
  });

  await t.test('POST /api/aspirasi enforces challenge when enabled+protectAspirasi and accepts solved PoW', async () => {
    writeCollection(
      'turnstile_config',
      {
        enabled: true,
        mode: 'interactive',
        difficulty: 'normal',
        protectLogin: true,
        protectAspirasi: true
      },
      { skipHooks: true }
    );

    const missingRes = await fetch(`${baseUrl}/api/aspirasi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Umat Uji',
        message: 'Aspirasi uji coba integrasi.'
      })
    });
    assert.equal(missingRes.status, 400);

    const chRes = await fetch(`${baseUrl}/api/security/challenge?purpose=aspirasi`);
    assert.equal(chRes.status, 200);
    const { data: challenge } = await chRes.json();
    const nonce = solvePowForTest(challenge.salt, challenge.difficultyBits);

    const okRes = await fetch(`${baseUrl}/api/aspirasi`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Umat Uji',
        message: 'Aspirasi uji coba integrasi dengan PoW valid.',
        challengePayload: {
          challengeId: challenge.challengeId,
          nonce,
          signature: challenge.signature
        }
      })
    });
    assert.equal(okRes.status, 200);
    const okBody = await okRes.json();
    assert.equal(okBody.success, true);
    assert.ok(okBody.data?.id);
  });
});
