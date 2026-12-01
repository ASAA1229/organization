// Tests for the requirement-based progress model. All fixtures are TEMPORARY / TEST DATA.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeProgress, creditFor, parseEvidence, renderMarkdown, validateRegister } from '../../scripts/docs/progress.mjs';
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
