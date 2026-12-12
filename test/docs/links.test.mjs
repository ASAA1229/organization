import test from 'node:test';
import assert from 'node:assert';
import { join } from 'node:path';
import { mkWorkspace, writeFiles, gitInit, validate, rules } from './helpers.mjs';
import { slugify, anchorsOf, parse } from '../../scripts/docs/lib/md.mjs';
import { checkExternal } from '../../scripts/docs/checks/links.mjs';
import { makeReporter } from '../../scripts/docs/lib/util.mjs';

test('GitHub-style heading slugs', () => {
  assert.strictEqual(slugify('Hello, World!'), 'hello-world');
  assert.strictEqual(slugify('Common failures & resolutions'), 'common-failures--resolutions');
  assert.strictEqual(slugify('The `code` **bold** [link](x.md)'), 'the-code-bold-link');
  assert.strictEqual(slugify('Step 1: Install (Node 26)'), 'step-1-install-node-26');
  assert.strictEqual(slugify('snake_case stays'), 'snake_case-stays');
});

test('duplicate headings get numeric suffixes', () => {
  const anchors = anchorsOf([{ text: 'Setup' }, { text: 'Setup' }, { text: 'Setup' }]);
  assert.deepStrictEqual([...anchors], ['setup', 'setup-1', 'setup-2']);
});

test('parser finds inline, reference, image and html image targets and skips code spans', () => {
  const md = parse('# T\n\n[a](x.md) ![img](p.png) [r][ref] `[no](code.md)` <img src="h.png" alt="h">\n\n[ref]: y.md\n');
  assert.deepStrictEqual(md.links.map((l) => l.target), ['x.md', 'y.md']);
  assert.deepStrictEqual(md.images.map((l) => l.target), ['p.png', 'h.png']);
});

async function run(files, { critical = true, git = false, ws } = {}) {
  const w = ws ?? mkWorkspace();
  writeFiles(w.dir, files);
  if (git) gitInit(w.dir);
  try { return await validate(w.dir, { only: ['links'] }); } finally { if (!ws) w.cleanup(); }
}

test('internal links, anchors and images are checked; broken internal links fail the run in every file (ORG-D05)', async () => {
  const r = await run({
    'docs/a.md': '# A\n\n## Real Heading\n\n[ok](b.md) [bad](missing.md) [anchor ok](b.md#target-heading) [anchor bad](b.md#nope) [self](#real-heading) [selfbad](#nope-self)\n\n![pic](img/x.png) ![alt-less]()\n',
    'docs/b.md': '# B\n\n## Target Heading\n',
  });
  assert.strictEqual(rules(r, 'link-broken').length, 1);
  assert.strictEqual(rules(r, 'anchor-broken').length, 2);
  assert.strictEqual(rules(r, 'image-missing').length, 1);
  assert.ok(r.findings.filter((f) => ['link-broken', 'anchor-broken', 'image-missing'].includes(f.rule)).every((f) => f.severity === 'error'));
  assert.strictEqual(r.counts.error, 4);
});

test('broken links are errors in README, onboarding, project profiles and other documents', async () => {
  const r = await run({
    'README.md': '# R\n\n[gone](nope.md)\n',
    'onboarding/GUIDE.md': '# G\n\n[gone](nope.md#x)\n',
    'projects/ASAA/README.md': '# P\n\n![missing](shot.png)\n',
    'docs/other.md': '# O\n\n[gone](nope.md)\n',
  });
  const errors = r.findings.filter((f) => f.severity === 'error').map((f) => f.file).sort();
  assert.deepStrictEqual(errors, ['README.md', 'docs/other.md', 'onboarding/GUIDE.md', 'projects/ASAA/README.md']);
});

test('anchors are case-exact on file names and tolerate encoded paths', async () => {
  const r = await run({ 'docs/a.md': '# A\n\n[x](My%20File.md) [y](./B.MD)\n', 'docs/My File.md': '# M\n' });
  assert.strictEqual(rules(r, 'link-broken').length, 1); // B.MD does not exist
});

test('undefined reference links and missing alt text are reported', async () => {
  const r = await run({ 'a.md': '# A\n\n[x][nowhere]\n\n![](pic.png)\n' });
  assert.strictEqual(rules(r, 'link-ref-undefined').length, 1);
  assert.strictEqual(rules(r, 'image-alt-missing').length, 1);
});

test('external, mailto and tel links are ignored unless --external', async () => {
  const r = await run({ 'a.md': '# A\n\n[w](https://example.invalid/x) [m](mailto:a@b.invalid) [t](tel:123)\n' });
  assert.deepStrictEqual(r.findings, []);
});

test('external check: HEAD failure falls back to GET and failures are reported', async () => {
  const report = makeReporter({ severity: { 'external-broken': 'warn' }, criticalFiles: [] });
  const calls = [];
  const probe = async (url) => { calls.push(url); return url.includes('bad') ? { ok: false, status: 404 } : { ok: true, status: 200 }; };
  await checkExternal(new Map([['https://x.invalid/ok', [{ file: 'a.md', line: 1 }]], ['https://x.invalid/bad', [{ file: 'a.md', line: 2 }]]]), { external: { concurrency: 2 } }, report, probe);
  assert.strictEqual(calls.length, 2);
  assert.strictEqual(report.findings.length, 1);
  assert.match(report.findings[0].message, /404/);
});

test('cross-repo references: skipped without a sibling clone, verified against origin/new with one', async () => {
  const ws = mkWorkspace();
  try {
    // Registry fixture with a single sibling repo "Sibling".
    writeFiles(ws.dir, {
      'org/governance/registry/projects.json': JSON.stringify({ projects: [{ id: 'sibling', name: 'Sibling', repository: { slug: 'ASAA1229/Sibling', localDir: 'Sibling' }, baselineProgress: { percent: 1 } }] }),
      'org/README.md': '# R\n\n[ok](https://github.com/ASAA1229/Sibling/blob/new/docs/guide.md) [bad](https://github.com/ASAA1229/Sibling/blob/new/docs/missing.md) [rel](../Sibling/docs/guide.md) [relbad](../Sibling/nope.md) [dir](../Sibling/docs)\n',
    });
    const org = join(ws.dir, 'org');
    const none = await validate(org, { only: ['links'], workspace: ws.dir });
    assert.strictEqual(rules(none, 'cross-repo-skipped').length, 1);
    assert.strictEqual(rules(none, 'cross-repo-broken').length, 0);

    writeFiles(join(ws.dir, 'Sibling'), { 'docs/guide.md': '# Guide\n' });
    gitInit(join(ws.dir, 'Sibling'));
    const full = await validate(org, { only: ['links'], workspace: ws.dir });
    assert.strictEqual(rules(full, 'cross-repo-skipped').length, 0);
    assert.strictEqual(rules(full, 'cross-repo-broken').length, 2);
    assert.ok(rules(full, 'cross-repo-broken').every((f) => f.severity === 'error')); // README is critical
  } finally { ws.cleanup(); }
});

// ORG-D05 / ORG-T02: the GitHub Windows runner's temp directory uses an 8.3 alias (C:\Users\RUNNER~1\...). Existence checks must accept it
// and still reject a name that differs only by case.
test('existsExact accepts 8.3 aliases and rejects case mismatches', async () => {
  const { existsExact, clearExistsCache } = await import('../../scripts/docs/lib/util.mjs');
  const { mkdirSync, writeFileSync } = await import('node:fs');
  const { execFileSync } = await import('node:child_process');
  const ws = mkWorkspace();
  try {
    mkdirSync(join(ws.dir, 'Docs'), { recursive: true });
    writeFileSync(join(ws.dir, 'Docs', 'Real File.md'), '# x\n');
    clearExistsCache();
    assert.ok(existsExact(join(ws.dir, 'Docs', 'Real File.md')));
    assert.ok(!existsExact(join(ws.dir, 'docs', 'Real File.md')));
    assert.ok(!existsExact(join(ws.dir, 'Docs', 'real file.md')));
    if (process.platform === 'win32') {
      const short = execFileSync('powershell', ['-NoProfile', '-Command', `(New-Object -ComObject Scripting.FileSystemObject).GetFolder('${ws.dir}').ShortPath`], { encoding: 'utf8' }).trim();
      clearExistsCache();
      if (short.toLowerCase() === ws.dir.toLowerCase()) return; // 8.3 names are disabled on this volume
      assert.ok(existsExact(join(short, 'Docs', 'Real File.md')), `short path ${short}`);
      assert.ok(!existsExact(join(short, 'docs', 'Real File.md')));
    }
  } finally { ws.cleanup(); }
});
