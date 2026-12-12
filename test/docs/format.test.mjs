import test from 'node:test';
import assert from 'node:assert';
import { mkWorkspace, writeFiles, validate, rules } from './helpers.mjs';

async function check(files, opts) {
  const ws = mkWorkspace();
  try {
    writeFiles(ws.dir, files, opts);
    return await validate(ws.dir, { only: ['format'] });
  } finally { ws.cleanup(); }
}

test('h1: missing and multiple', async () => {
  const r = await check({ 'a.md': 'no heading here\n', 'b.md': '# One\n\n# Two\n' });
  assert.strictEqual(rules(r, 'h1-missing').length, 1);
  assert.strictEqual(rules(r, 'h1-multiple').length, 1);
  assert.strictEqual(rules(r, 'h1-multiple')[0].file, 'b.md');
});

test('heading level jumps and empty headings', async () => {
  const r = await check({ 'a.md': '# T\n\n### Skipped\n\n## Ok\n\n##\n' });
  assert.strictEqual(rules(r, 'heading-level-jump').length, 1);
  assert.match(rules(r, 'heading-level-jump')[0].message, /H1 to H3/);
  assert.strictEqual(rules(r, 'heading-empty').length, 1);
});

test('trailing whitespace allows a deliberate two-space line break and ignores code fences', async () => {
  const r = await check({ 'a.md': '# T\n\nline with break  \nnext\n\nbad line   \n\n```text\nspaces in code   \n```\n' });
  assert.strictEqual(rules(r, 'trailing-whitespace').length, 1);
});

test('final newline and mixed line endings', async () => {
  const r = await check({ 'a.md': '# T\n\ntext', 'b.md': '# T\r\n\r\ntext\nmixed\r\n', 'c.md': '# T\r\n\r\ntext\r\n' }, { raw: true });
  assert.deepStrictEqual(rules(r, 'final-newline').map((f) => f.file), ['a.md']);
  assert.deepStrictEqual(rules(r, 'line-endings-mixed').map((f) => f.file), ['b.md']);
});

test('fences: unclosed and untagged', async () => {
  const r = await check({ 'a.md': '# T\n\n```\nuntagged\n```\n\n```js\nconst a = 1;\n```\n\n```bash\nnever closed\n' });
  assert.strictEqual(rules(r, 'fence-no-language').length, 1);
  assert.strictEqual(rules(r, 'fence-unclosed').length, 1);
});

test('headings inside fences are ignored', async () => {
  const r = await check({ 'a.md': '# T\n\n```md\n# Not a heading\n### Nor this\n```\n' });
  assert.strictEqual(rules(r, 'h1-multiple').length, 0);
  assert.strictEqual(rules(r, 'heading-level-jump').length, 0);
});

test('tables: inconsistent column counts', async () => {
  const r = await check({ 'a.md': '# T\n\n| a | b |\n|---|---|\n| 1 | 2 |\n| 3 |\n| 4 | 5 | 6 |\n\n| x | y |\n|---|---|\n| `a|b` | ok |\n' });
  assert.strictEqual(rules(r, 'table-columns').length, 2);
});

test('tab indentation inside lists', async () => {
  const r = await check({ 'a.md': '# T\n\n- item\n\t- tabbed child\n\n```text\n\tcode tab ok\n```\n' });
  assert.strictEqual(rules(r, 'tab-indent').length, 1);
});

test('front matter: unclosed is reported', async () => {
  const r = await check({ 'a.md': '---\ntitle: x\n# T\n', 'b.md': '---\nauthor: me\n---\n# T\n' }, { raw: true });
  assert.deepStrictEqual(rules(r, 'front-matter-unclosed').map((f) => f.file), ['a.md']);
  assert.strictEqual(rules(r, 'front-matter-key-missing').length, 0);
});

test('front matter title counts in place of an H1', async () => {
  const r = await check({ 'a.md': '---\ntitle: Titled\n---\n\nbody\n' }, { raw: true });
  assert.strictEqual(rules(r, 'h1-missing').length, 0);
});

test('a clean document produces no format findings', async () => {
  const r = await check({ 'a.md': '# Title\n\n## Section\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n```js\nx();\n```\n' });
  assert.deepStrictEqual(r.findings, []);
});
