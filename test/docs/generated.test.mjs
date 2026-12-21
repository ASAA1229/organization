import test from 'node:test';
import assert from 'node:assert';
import { extractSection, replaceSection, sectionIsCurrent } from '../../scripts/docs/lib/generated.mjs';
import { applyGenerated, checkSection, renderCheckpoints, renderProjectStatus } from '../../scripts/docs/generate-status.mjs';
import { collectHistory, renderChangelog, versionStamp } from '../../scripts/docs/changelog.mjs';
import { mkWorkspace, writeFiles, gitInit } from './helpers.mjs';
import { execFileSync } from 'node:child_process';

const HAND = '# Status (TEMPORARY / TEST DATA)\n\nHand-written intro.\n\n';

test('generated markers round trip: text outside the markers survives regeneration', () => {
  const first = replaceSection(`${HAND}<!-- BEGIN GENERATED:x -->\nold\n<!-- END GENERATED:x -->\n\nHand-written footer.\n`, 'x', 'new body\nline 2');
  assert.match(first, /Hand-written intro\./);
  assert.match(first, /Hand-written footer\./);
  assert.strictEqual(extractSection(first, 'x'), 'new body\nline 2');
  assert.strictEqual(replaceSection(first, 'x', 'new body\nline 2'), first); // idempotent
  assert.ok(sectionIsCurrent(first, 'x', 'new body\nline 2\n'));
  assert.ok(!sectionIsCurrent(first, 'x', 'different'));
});

test('a missing section is appended after existing hand-written text; a new file gets the preamble', () => {
  assert.strictEqual(replaceSection('# T\n\nkeep me\n', 'y', 'body'), '# T\n\nkeep me\n\n<!-- BEGIN GENERATED:y -->\nbody\n<!-- END GENERATED:y -->\n');
  assert.match(replaceSection('', 'y', 'body', '# New\n\n'), /^# New\n\n<!-- BEGIN GENERATED:y -->/);
});

test('independent sections do not disturb each other; CRLF input is normalised', () => {
  let t = replaceSection('# T\r\n', 'a', 'A');
  t = replaceSection(t, 'b', 'B');
  t = replaceSection(t, 'a', 'A2');
  assert.strictEqual(extractSection(t, 'a'), 'A2');
  assert.strictEqual(extractSection(t, 'b'), 'B');
});

const PROGRESS = {
  method: 'test method',
  projects: [{ project: 'asaa', baselinePercent: 64, tasks: 10, byStatus: { IMPLEMENTED: 4, 'IN PROGRESS': 1, 'NOT STARTED': 3, 'BLOCKED — OWNER': 1, 'BLOCKED — EXTERNAL DEPENDENCY': 0, 'DEFERRED — TESTING': 0, 'OUT OF SCOPE': 1 }, byLifecycle: { 'not-started': 3, 'in-development': 5 } }],
  milestones: [{ id: 'D1', title: 'Core', priority: 'P0', tasks: 10, byStatus: { IMPLEMENTED: 4 }, implementedPercent: 40 }],
  findings: [{ severity: 'error' }, { severity: 'warning' }, { severity: 'error' }],
};

test('status rendering is deterministic and reflects the governance data', () => {
  const a = renderProjectStatus(PROGRESS, [{ id: 'asaa', name: 'ASAA' }]);
  assert.strictEqual(a, renderProjectStatus(PROGRESS, [{ id: 'asaa', name: 'ASAA' }]));
  assert.match(a, /\| ASAA \| 64% \| 10 \| 4 \| 1 \| 3 \| 1 \| 0 \| 1 \| 40% \|/);
  assert.match(a, /2 error, 1 warning/);
  const c = renderCheckpoints({ checkpoints: [{ id: 1, name: 'Req', status: 'Blocked', criteria: [{ state: 'not-met', label: 'x', ownerDependent: true, detail: 'd' }] }] });
  assert.match(c, /Checkpoint 1: Req \(Blocked\)/);
  assert.match(c, /owner decision/);
});

test('applyGenerated keeps hand-written text and detects staleness', () => {
  const section = { name: 'project-status', title: 'Project Status', intro: 'intro' };
  const body = renderProjectStatus(PROGRESS, []);
  const created = applyGenerated(null, section, body);
  assert.match(created, /^# Project Status/);
  const edited = created.replace('intro', 'intro plus my notes');
  const regenerated = applyGenerated(edited, section, body);
  assert.match(regenerated, /my notes/);
  assert.ok(sectionIsCurrent(regenerated, 'project-status', body));
  const stale = renderProjectStatus({ ...PROGRESS, milestones: [] }, []);
  assert.ok(!sectionIsCurrent(regenerated, 'project-status', stale));
});

test('changelog: generated from git history of Markdown paths with a version stamp', () => {
  const ws = mkWorkspace();
  try {
    writeFiles(ws.dir, { 'a.md': '# A\n', 'src.txt': 'not docs\n' });
    const run = gitInit(ws.dir, { message: 'docs: add a (TEMPORARY / TEST DATA)' });
    writeFiles(ws.dir, { 'src.txt': 'changed\n' });
    run('commit', '-q', '-am', 'chore: code only');
    writeFiles(ws.dir, { 'b.md': '# B\n' });
    run('add', '-A');
    run('commit', '-q', '-m', 'docs: add b (ORG-DOC-CI)');
    const entries = collectHistory(ws.dir, { limit: 50 });
    assert.deepStrictEqual(entries.map((e) => e.subject), ['docs: add b (ORG-DOC-CI)', 'docs: add a (TEMPORARY / TEST DATA)']);
    assert.match(versionStamp(entries), /^\d{4}\.\d{2}\.\d{2}\+[0-9a-f]{7,}$/);
    const out = renderChangelog(entries);
    assert.match(out, /added `b\.md`/);
    assert.ok(!out.includes('src.txt'));
    const script = new URL('../../scripts/docs/changelog.mjs', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
    execFileSync(process.execPath, [script, '--root', ws.dir], { stdio: 'ignore' });
    const check = () => execFileSync(process.execPath, [script, '--root', ws.dir, '--check'], { stdio: 'ignore' });
    check();
  } finally { ws.cleanup(); }
});

// ORG-D05/ORG-T02: `governance.mjs report` exits 1 when a gate is not passing but still prints the JSON body.
test('runGovernance accepts exit 1 with a JSON body and rejects exit 1 without one', async () => {
  const { runGovernance } = await import('../../scripts/docs/generate-status.mjs');
  const { mkdirSync, writeFileSync } = await import('node:fs');
  const { join } = await import('node:path');
  const { mkWorkspace } = await import('./helpers.mjs');
  const ws = mkWorkspace();
  try {
    mkdirSync(join(ws.dir, 'scripts'), { recursive: true });
    const script = join(ws.dir, 'scripts', 'governance.mjs');
    writeFileSync(script, 'console.log(JSON.stringify({ schema: "stub", checkpoints: [] })); process.exit(1);\n');
    assert.deepEqual(runGovernance(ws.dir, ws.dir, ['report']), { schema: 'stub', checkpoints: [] });
    writeFileSync(script, 'console.error("boom"); process.exit(1);\n');
    assert.throws(() => runGovernance(ws.dir, ws.dir, ['report']));
  } finally { ws.cleanup(); }
});

// ORG-X-01: the checkpoint section follows the sibling repositories' live branch heads, so drift there is a warning
// unless --strict; sections from this repository's own registers stay strict.
test('checkSection: cross-repository sections drift (warning), own sections go stale (error)', () => {
  const own = { name: 'project-status', title: 'Project Status', intro: 'i' };
  const cross = { name: 'development-checkpoints', title: 'Development Checkpoints', intro: 'i', crossRepo: true };
  const doc = (s) => applyGenerated(null, s, 'old body');
  assert.equal(checkSection(null, own, 'b'), 'missing');
  assert.equal(checkSection(null, cross, 'b'), 'missing');
  assert.equal(checkSection(doc(own), own, 'old body'), 'current');
  assert.equal(checkSection(doc(own), own, 'new body'), 'stale');
  assert.equal(checkSection(doc(cross), cross, 'new body'), 'drift');
  assert.equal(checkSection(doc(cross), cross, 'new body', { strict: true }), 'stale');
});
