// Tests for the requirement-based progress model. All fixtures are TEMPORARY / TEST DATA.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { auditRegister, ciOnHead, computeProgress, creditFor, parseEvidence, refreshCi, renderMarkdown, validateRegister } from '../../scripts/docs/progress.mjs';
import { applyGenerated } from '../../scripts/docs/generate-status.mjs';

const base = () => ({
  asOf: '2026-01-01',
  method: 'test method',
  dimensionWeights: { development: 40, testing: 20, devops: 15, integration: 15, release: 10 },
  previousEstimates: { A: 50 },
  changeReasons: { A: 'test reason' },
  ciSnapshot: { A: { CI: { conclusion: 'success', sha: 'abc1234', date: '2026-01-01' } } },
  requirements: [],
});
const req = (o) => ({ id: 'A-1', repo: 'A', area: 'x', dimension: 'development', title: 't', weight: 1, state: 'not-implemented', evidence: [], ...o });

test('parseEvidence reads each evidence form', () => {
  assert.deepEqual(parseEvidence('pr:ASAA#12'), { type: 'pr', repo: 'ASAA', ref: '12' });
  assert.deepEqual(parseEvidence('test:A:src/x.test.ts'), { type: 'test', repo: 'A', ref: 'src/x.test.ts' });
  assert.equal(parseEvidence('nonsense'), null);
});

test('state credits follow the table', () => {
  const r = base();
  assert.equal(creditFor(req({}), r).credit, 0);
  assert.equal(creditFor(req({ state: 'implemented-untested', evidence: ['file:A:a.ts'] }), r).credit, 0.7);
  assert.equal(creditFor(req({ state: 'tested', evidence: ['test:A:a.test.ts', 'ci:A:CI'] }), r).credit, 0.9);
  assert.equal(creditFor(req({ state: 'failed', evidence: ['file:A:a.ts'] }), r).credit, 0);
  assert.equal(creditFor(req({ state: 'partial', fraction: 0.4, evidence: ['file:A:a.ts'] }), r).credit, 0.4);
  assert.equal(creditFor(req({ state: 'partial', fraction: 0.95, evidence: ['file:A:a.ts'] }), r).credit, 0.65);
});

test('evidence gates cap states that evidence does not support', () => {
  const r = base();
  const noCi = creditFor(req({ state: 'tested', evidence: ['test:A:a.test.ts'] }), r);
  assert.equal(noCi.state, 'implemented-untested');
  assert.ok(noCi.notes.length > 0);
  r.ciSnapshot.A.CI.conclusion = 'failure';
  assert.equal(creditFor(req({ state: 'tested', evidence: ['test:A:a.test.ts', 'ci:A:CI'] }), r).state, 'implemented-untested');
  r.ciSnapshot.A.CI.conclusion = 'success';
  assert.equal(creditFor(req({ state: 'integrated-accepted', evidence: ['test:A:a.test.ts', 'ci:A:CI'] }), r).state, 'tested');
  assert.equal(creditFor(req({ state: 'integrated-accepted', evidence: ['test:A:a.test.ts', 'ci:A:CI', 'acceptance:A:owner'] }), r).credit, 1);
  assert.equal(creditFor(req({ state: 'implemented-untested', evidence: [] }), r).state, 'not-implemented');
  assert.equal(creditFor(req({ state: 'partial', fraction: 0.5, evidence: [] }), r).credit, 0);
});

test('dimension and overall percentages are weighted within a repository', () => {
  const r = base();
  r.requirements = [
    req({ id: 'A-1', weight: 3, state: 'implemented-untested', evidence: ['file:A:a'] }),
    req({ id: 'A-2', weight: 1, state: 'not-implemented' }),
    req({ id: 'A-3', dimension: 'testing', weight: 2, state: 'tested', evidence: ['test:A:t', 'ci:A:CI'] }),
  ];
  const [a] = computeProgress(r).repositories;
  assert.equal(a.dimensions.development.percent, 52.5);
  assert.equal(a.dimensions.testing.percent, 90);
  assert.equal(a.dimensions.release.percent, null);
  // overall renormalises over the dimensions that have requirements: (40*52.5 + 20*90) / 60
  assert.equal(a.overall, 65);
});

test('repositories are reported separately, never averaged', () => {
  const r = base();
  r.requirements = [req({ id: 'A-1', state: 'implemented-untested', evidence: ['file:A:a'] }), req({ id: 'B-1', repo: 'B' })];
  const res = computeProgress(r);
  assert.deepEqual(res.repositories.map((x) => [x.repo, x.overall]), [['A', 70], ['B', 0]]);
  assert.equal(res.average, undefined);
});

test('validateRegister reports structural problems', () => {
  const r = base();
  r.requirements = [req({ id: 'A-1', state: 'tested', evidence: [] }), req({ id: 'A-1', dimension: 'nope', weight: 0 })];
  const errors = validateRegister(r).join('\n');
  assert.match(errors, /duplicate requirement id A-1/);
  assert.match(errors, /unknown dimension/);
  assert.match(errors, /weight must be > 0/);
  assert.match(errors, /needs evidence/);
});

test('markdown shows previous estimate beside the recalculated value and applies cleanly to a status file', () => {
  const r = base();
  r.requirements = [req({ state: 'implemented-untested', evidence: ['file:A:a'] })];
  const md = renderMarkdown(r, computeProgress(r));
  assert.match(md, /\| A \| 50% \| 70% \| \+20 \| test reason \|/);
  const file = applyGenerated(null, { name: 'progress-model', title: 'Project Status', intro: 'x' }, md);
  assert.match(file, /BEGIN GENERATED:progress-model/);
  assert.match(file, /END GENERATED:progress-model/);
});

// ORG-I02 / ORG-I03: CI evidence is tied to a workflow run id and the head SHA of new.
const FULL = 'a'.repeat(40);
const OTHER = 'b'.repeat(40);

test('refreshCi keeps the newest completed run per workflow, with run id and full SHA, even for same-day runs', () => {
  const projects = [{ name: 'A', repository: { slug: 'o/A' } }];
  const runs = [
    { databaseId: 3, workflowName: 'CI', conclusion: 'success', headSha: FULL, createdAt: '2026-01-01T12:00:00Z' },
    { databaseId: 2, workflowName: 'CI', conclusion: 'cancelled', headSha: OTHER, createdAt: '2026-01-01T11:00:00Z' },
    { databaseId: 1, workflowName: 'CI', conclusion: 'failure', headSha: OTHER, createdAt: '2026-01-01T09:00:00Z' },
  ];
  const out = refreshCi(base(), projects, { runList: () => runs, headOf: () => FULL, now: () => '2026-01-02T00:00:00Z' });
  assert.deepEqual(out.ciSnapshot.A.CI, { conclusion: 'success', sha: 'aaaaaaa', date: '2026-01-01', runId: 3, headSha: FULL });
  assert.deepEqual(out.ciHeads.A, { sha: FULL, checkedAt: '2026-01-02T00:00:00Z' });
  assert.equal(ciOnHead(out, 'A', out.ciSnapshot.A.CI), 'yes');
  assert.match(ciOnHead({ ciHeads: { A: { sha: OTHER } } }, 'A', out.ciSnapshot.A.CI), /^no \(head/);
});

test('auditRegister rejects duplicate ids, promoted states, missing run ids and CI evidence for files absent from the tested commit', async () => {
  const { mkWorkspace, writeFiles, gitInit } = await import('./helpers.mjs');
  const { execFileSync } = await import('node:child_process');
  const { join } = await import('node:path');
  const ws = mkWorkspace();
  try {
    const repo = join(ws.dir, 'A');
    writeFiles(repo, { 'a.ts': 'x', 'a.test.ts': 'y' });
    gitInit(repo);
    const sha = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repo, encoding: 'utf8' }).trim();
    const projects = [{ name: 'A', repository: { slug: 'o/A', localDir: 'A' } }];
    const good = () => ({
      ...base(), ciHeads: { A: { sha } },
      ciSnapshot: { A: { CI: { conclusion: 'success', sha: sha.slice(0, 7), date: '2026-01-01', runId: 7, headSha: sha } } },
      requirements: [req({ id: 'A-1', state: 'tested', evidence: ['file:A:a.ts', 'test:A:a.test.ts', 'ci:A:CI'] })],
    });
    assert.deepEqual(auditRegister(good(), projects, ws.dir).problems, []);

    const dup = good(); dup.requirements.push({ ...dup.requirements[0] });
    assert.match(auditRegister(dup, projects, ws.dir).problems.join('\n'), /duplicate id A-1/);

    const promoted = good(); promoted.ciSnapshot.A.CI.conclusion = 'failure';
    assert.match(auditRegister(promoted, projects, ws.dir).problems.join('\n'), /declared tested but evidence supports only implemented-untested/);

    const noRun = good(); delete noRun.ciSnapshot.A.CI.runId;
    assert.match(auditRegister(noRun, projects, ws.dir).problems.join('\n'), /run id not recorded/);

    const absent = good(); absent.requirements[0].evidence.push('test:A:later.test.ts');
    assert.match(auditRegister(absent, projects, ws.dir).problems.join('\n'), /later.test.ts is not in commit/);

    const foreign = good(); foreign.ciSnapshot.A.CI.headSha = OTHER; foreign.ciSnapshot.A.CI.sha = 'bbbbbbb';
    assert.match(auditRegister(foreign, projects, ws.dir).problems.join('\n'), /is not on origin\/new/);

    const badDim = good(); badDim.requirements[0].dimension = 'x';
    assert.match(auditRegister(badDim, projects, ws.dir).problems.join('\n'), /invalid dimension/);
  } finally { ws.cleanup(); }
});
