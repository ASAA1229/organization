import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRegistry } from './lib/core.mjs';
import { authorizationLabels, evaluatePullRequest } from './lib/changecontrol.mjs';

const cc = loadRegistry().changeControl;
const LABEL = 'owner-authorized-promotion';
const body = cc.pullRequestBodySections.map((s) => `## ${s.patterns[0]}\ncontent`).join('\n');
const pr = (over = {}) => ({ number: 7, baseRefName: 'main', headRefName: 'dev', body, labels: [], headRepository: 'ASAA1229/ASAA', ...over });
const codes = (f) => f.map((x) => `${x.code}:${x.severity}`);

test('the owner-authorization label is the only accepted promotion marker', () => {
  assert.deepEqual(authorizationLabels(cc), [LABEL]);
});

test('an unlabelled promotion fails in CI and names the exact label the owner must add', () => {
  for (const [head, base] of [['dev', 'main'], ['new', 'dev']]) {
    const f = evaluatePullRequest(pr({ headRefName: head, baseRefName: base }), cc, { enforce: true, repository: 'ASAA1229/ASAA' });
    const u = f.find((x) => x.code === 'PR-PROMOTION-UNAUTHORIZED');
    assert.equal(u?.severity, 'error');
    assert.match(u.message, new RegExp(`"${LABEL}"`));
    assert.match(u.remediation, new RegExp(LABEL));
    assert.deepEqual(u.data.requiredLabels, [LABEL]);
  }
});

test('reports over open pull requests keep an unauthorized promotion a warning', () => {
  const f = evaluatePullRequest(pr(), cc, { enforce: false });
  assert.deepEqual(codes(f), ['PR-PROMOTION-UNAUTHORIZED:warning']);
});

test('the owner label authorizes the promotion; look-alike labels do not', () => {
  assert.deepEqual(evaluatePullRequest(pr({ labels: [{ name: LABEL }] }), cc, { enforce: true, repository: 'ASAA1229/ASAA' }), []);
  assert.deepEqual(evaluatePullRequest(pr({ labels: [LABEL] }), cc, { enforce: true }), []);
  for (const name of ['owner-authorized', 'Owner-Authorized-Promotion', 'approved', `${LABEL} `]) {
    const f = evaluatePullRequest(pr({ labels: [{ name }] }), cc, { enforce: true });
    assert.ok(f.some((x) => x.code === 'PR-PROMOTION-UNAUTHORIZED' && x.severity === 'error'), name);
  }
});

test('the label never authorizes a disallowed route or a fork promotion', () => {
  const skip = evaluatePullRequest(pr({ headRefName: 'new', baseRefName: 'main', labels: [LABEL] }), cc, { enforce: true });
  assert.ok(skip.some((x) => x.code === 'PR-PROTECTED-BASE' && x.severity === 'error'));
  const work = evaluatePullRequest(pr({ headRefName: 'fix-x', baseRefName: 'dev', labels: [LABEL] }), cc, { enforce: true });
  assert.ok(work.some((x) => x.code === 'PR-PROTECTED-BASE' && x.severity === 'error'));
  const fork = evaluatePullRequest(pr({ labels: [LABEL], headRepository: 'someone/ASAA' }), cc, { enforce: true, repository: 'ASAA1229/ASAA' });
  assert.ok(fork.some((x) => x.code === 'PR-PROTECTED-BASE' && x.severity === 'error'));
});

test('routine work into new needs no authorization; an empty body is only a warning', () => {
  assert.deepEqual(evaluatePullRequest(pr({ headRefName: 'fix-x', baseRefName: 'new' }), cc, { enforce: true }), []);
  const f = evaluatePullRequest(pr({ headRefName: 'fix-x', baseRefName: 'new', body: '' }), cc, { enforce: true });
  assert.deepEqual(codes(f), ['PR-BODY-INCOMPLETE:warning']);
});
