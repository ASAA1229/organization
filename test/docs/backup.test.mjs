import test from 'node:test';
import assert from 'node:assert';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { mkWorkspace, writeFiles, gitInit } from './helpers.mjs';
import { createBackup, restoreBackup, verifyBackup } from '../../scripts/docs/backup.mjs';

function fixture() {
  const ws = mkWorkspace();
  const long = `docs/${'deeply-nested-directory-name/'.repeat(5)}very-long-file-name-for-pax-headers.md`;
  writeFiles(ws.dir, { 'README.md': '# Readme\n', 'docs/guide.md': '# Guide\n\ncontent\n', [long]: '# Long\n', 'src/code.js': 'not documentation\n' });
  gitInit(ws.dir);
  return { ws, long };
}

test('backup: create archives only documentation paths with a manifest, verify passes', () => {
  const { ws, long } = fixture();
  try {
    const b = createBackup({ root: ws.dir, now: new Date(Date.UTC(2026, 10, 29, 12, 0, 0)) });
    assert.match(b.archive, /docs-20261129-120000-[0-9a-f]{7}\.tar$/);
    assert.strictEqual(b.fileCount, 3);
    const manifest = JSON.parse(readFileSync(b.manifest, 'utf8'));
    assert.ok(manifest.files.some((f) => f.path === long)); // pax long path handled
    assert.ok(!manifest.files.some((f) => f.path.endsWith('.js')));
    assert.deepStrictEqual(verifyBackup(b.archive).ok, true);
  } finally { ws.cleanup(); }
});

test('backup: verify detects a tampered archive and a missing manifest', () => {
  const { ws } = fixture();
  try {
    const b = createBackup({ root: ws.dir });
    const bytes = readFileSync(b.archive);
    bytes[600] ^= 0xff; // flip a byte inside the first file's data
    writeFileSync(b.archive, bytes);
    const v = verifyBackup(b.archive);
    assert.strictEqual(v.ok, false);
    assert.match(v.problems.join(' '), /sha256|differs/);
    assert.throws(() => restoreBackup(b.archive, join(ws.dir, 'out')), /fails verification/);
    const b2 = createBackup({ root: ws.dir, dir: 'other' });
    writeFileSync(b2.manifest, '{}');
    assert.strictEqual(verifyBackup(b2.archive).ok, false);
  } finally { ws.cleanup(); }
});

test('backup: restore reproduces the files, refuses to overwrite without --force', () => {
  const { ws, long } = fixture();
  try {
    const b = createBackup({ root: ws.dir });
    const dest = join(ws.dir, 'restored');
    const r = restoreBackup(b.archive, dest);
    assert.strictEqual(r.restored, 3);
    assert.strictEqual(readFileSync(join(dest, 'docs', 'guide.md'), 'utf8').replace(/\r/g, ''), '# Guide\n\ncontent\n'.replace(/^/, '<!-- TEMPORARY / TEST DATA -->\n'));
    assert.ok(existsSync(join(dest, long)));
    assert.ok(!existsSync(join(dest, 'src')));
    assert.throws(() => restoreBackup(b.archive, dest), /already exist/);
    writeFileSync(join(dest, 'README.md'), 'damaged');
    restoreBackup(b.archive, dest, { force: true });
    assert.match(readFileSync(join(dest, 'README.md'), 'utf8'), /# Readme/);
  } finally { ws.cleanup(); }
});

test('backup: the default backups/ folder is git-ignored by the repository', () => {
  const ignore = readFileSync(new URL('../../.gitignore', import.meta.url), 'utf8');
  assert.match(ignore, /^backups\/$/m);
});
