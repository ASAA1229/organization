import test from 'node:test';
import assert from 'node:assert';
import { join } from 'node:path';
import { mkWorkspace, writeFiles, validate, rules } from './helpers.mjs';
import { jaccard, titleSimilarity } from '../../scripts/docs/checks/references.mjs';
import { exitCodeFor } from '../../scripts/docs/validate.mjs';

const LONG = 'The organization repository holds governance, onboarding guidance, architecture decisions, status reports and project profiles for every repository in the ecosystem so that new contributors can find the rules quickly and reviewers can verify changes consistently.';

async function run(files, only) {
  const ws = mkWorkspace();
  try { writeFiles(ws.dir, files); return await validate(ws.dir, { only }); } finally { ws.cleanup(); }
}

test('required structure: missing files and project profiles are reported', async () => {
  const r = await run({ 'README.md': '# R\n', 'projects/ASAA/README.md': '# A\n', 'projects/JARVIS/NOTES.md': '# J\n' }, ['references']);
  assert.ok(rules(r, 'required-missing').some((f) => f.file === 'organization/GOVERNANCE.md'));
  assert.ok(!rules(r, 'required-missing').some((f) => f.file === 'README.md'));
  const profile = rules(r, 'project-profile-missing').map((f) => f.file);
  assert.ok(profile.includes('projects/JARVIS/README.md'));
  assert.ok(profile.includes('projects/Configuration'));
  assert.ok(!profile.includes('projects/ASAA/README.md'));
});

test('documents not linked from README or an index are listed', async () => {
  const r = await run({ 'README.md': '# R\n\n[linked](docs/a.md)\n', 'docs/a.md': '# A\n', 'docs/b.md': '# B\n' }, ['references']);
  assert.deepStrictEqual(rules(r, 'doc-unreferenced').map((f) => f.file), ['docs/b.md']);
});

test('duplicate detection: identical content after normalisation', async () => {
  const r = await run({ "a.md": `# Alpha

${LONG}
`, "b.md": `# ALPHA

${LONG.toUpperCase()}

` }, ["references"]);
  assert.strictEqual(rules(r, 'duplicate-content').length, 1);
});

test('duplicate detection: near-duplicates and similar titles', async () => {
  const edited = LONG.replace('quickly', 'fast');
  const r = await run({ 'a.md': `# Org Guide\n\n${LONG}\n\nSecond paragraph about scope and ownership of the documents.\n`, 'b.md': `# Org Guide\n\n${edited}\n\nSecond paragraph about scope and ownership of the documents.\n` }, ['references']);
  assert.strictEqual(rules(r, 'near-duplicate').length + rules(r, 'duplicate-content').length, 1);
  const unrelated = await run({ 'a.md': `# Org Guide\n\n${LONG}\n`, 'b.md': '# Totally Different\n\nCompletely distinct words about cooking pasta with tomatoes basil olive oil garlic salt pepper and a very long simmer for many minutes until it is ready to serve warm.\n' }, ['references']);
  assert.strictEqual(rules(unrelated, 'near-duplicate').length + rules(unrelated, 'duplicate-content').length, 0);
});

test('similarity helpers', () => {
  assert.strictEqual(jaccard(new Set(['a', 'b']), new Set(['a', 'b'])), 1);
  assert.strictEqual(jaccard(new Set(['a']), new Set(['b'])), 0);
  assert.ok(titleSimilarity('Developer Setup Guide', 'developer setup guide!') === 1);
});

test('onboarding completeness: required sections via alternatives', async () => {
  const r = await run({
    'onboarding/DEVELOPER_SETUP.md': '# Developer Setup\n\n## Overview\n\n## Prerequisites\n\n## Steps\n',
    'onboarding/FRESHER_GUIDE.md': '# Freshers Guide\n\n## Welcome\n\n## Next steps\n',
  }, ['onboarding']);
  const missing = rules(r, 'onboarding-section-missing');
  assert.deepStrictEqual(missing.map((f) => `${f.file}`), ['onboarding/DEVELOPER_SETUP.md']);
  assert.match(missing[0].message, /Common failures/);
  assert.ok(rules(r, 'onboarding-file-missing').some((f) => f.file === 'onboarding/CONTRIBUTION_GUIDE.md'));
});

const REGISTRY = JSON.stringify({ projects: [
  { id: 'jarvis', name: 'JARVIS', repository: { slug: 'ASAA1229/JARVIS', localDir: 'JARVIS' }, baselineProgress: { percent: 76 } },
  { id: 'asaa', name: 'ASAA', repository: { slug: 'ASAA1229/ASAA', localDir: 'ASAA' }, baselineProgress: { percent: 64 } },
] });

test('consistency: unknown repo slugs, name casing, and quoted percentages vs progress', async () => {
  const ws = mkWorkspace();
  try {
    writeFiles(ws.dir, {
      'governance/registry/projects.json': REGISTRY,
      'reports/STATUS.md': '# S\n\nSee ASAA1229/JARVIS and ASAA1229/Ghost. The Jarvis assistant is `jarvis`.\n\n| Project | Progress |\n|---|---|\n| JARVIS | 76% |\n| ASAA | 12% |\n',
      'reports/OLD_2026-11-01.md': '# Old\n\n| Project | Progress |\n|---|---|\n| ASAA | 50% |\n',
    });
    const progress = { projects: [{ project: 'asaa', tasks: 10, byStatus: { IMPLEMENTED: 6 } }, { project: 'jarvis', tasks: 10, byStatus: { IMPLEMENTED: 1 } }] };
    const { writeFileSync } = await import('node:fs');
    writeFileSync(join(ws.dir, 'progress.json'), JSON.stringify(progress));
    const r = await validate(ws.dir, { only: ['consistency'], progressFile: join(ws.dir, 'progress.json') });
    assert.strictEqual(rules(r, 'slug-unknown').length, 1);
    assert.match(rules(r, 'slug-unknown')[0].message, /Ghost/);
    assert.strictEqual(rules(r, 'project-name-case').length, 1);
    const mismatch = rules(r, 'status-mismatch');
    assert.strictEqual(mismatch.length, 1);
    assert.match(mismatch[0].message, /ASAA quotes 12%/);
    assert.strictEqual(rules(r, 'status-stale').length, 1); // dated snapshot downgraded
  } finally { ws.cleanup(); }
});

test('exit code: only errors fail unless --fail-on warn', () => {
  assert.strictEqual(exitCodeFor({ counts: { error: 0, warn: 5, info: 2 } }), 0);
  assert.strictEqual(exitCodeFor({ counts: { error: 1, warn: 0, info: 0 } }), 1);
  assert.strictEqual(exitCodeFor({ counts: { error: 0, warn: 1, info: 0 } }, 'warn'), 1);
});
