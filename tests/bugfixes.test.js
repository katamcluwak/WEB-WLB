import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

test('resolveValidAdminTab falls back when savedTab is stale like api-settings', async () => {
  const { resolveValidAdminTab } = await import('../src/components/admin/adminTabGuard.js');
  assert.equal(resolveValidAdminTab('api-settings', { role: 'Super Administrator' }), 'articles');
  assert.equal(resolveValidAdminTab('roles', { role: 'Pengurus DPD' }), 'overview');
  assert.equal(resolveValidAdminTab('reports', { role: 'Administrator' }), 'articles');
  assert.equal(resolveValidAdminTab('reports', { role: 'Super Administrator' }), 'reports');
  assert.equal(resolveValidAdminTab('video', { role: 'Super Administrator' }), 'video');
  assert.equal(resolveValidAdminTab('dpd-accounts', { role: 'Super Administrator' }), 'dpd-accounts');
  assert.equal(resolveValidAdminTab('majelis-accounts', { role: 'Super Administrator' }), 'majelis-accounts');
  assert.equal(resolveValidAdminTab('overview', { role: 'Pengurus KCBI' }), 'articles');
  assert.equal(resolveValidAdminTab('viharas', { role: 'Pengurus Majelis' }), 'viharas');
  assert.equal(resolveValidAdminTab('roles', { role: 'Pengurus Majelis' }), 'overview');
});

test('walubiData imports cleanly in Node ESM without ERR_MODULE_NOT_FOUND', async () => {
  const { WALUBI_INFO } = await import('../src/data/walubiData.js');
  assert.ok(WALUBI_INFO && typeof WALUBI_INFO.name === 'string');
});

test('LatestNewsSlider does not pass fetchPriority JSX prop', () => {
  const src = fs.readFileSync(path.join(ROOT_DIR, 'src/components/LatestNewsSlider.jsx'), 'utf8');
  assert.equal(/fetchPriority=/.test(src), false);
});
