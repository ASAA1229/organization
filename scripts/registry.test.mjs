import test from 'node:test';
import assert from 'node:assert/strict';
import { loadRegistry, summarize } from './lib/core.mjs';
import { validateModel } from './lib/model.mjs';

const reg = loadRegistry();

test('registry model has no errors or warnings', () => {
  const findings = validateModel(reg);
  assert.deepEqual(findings.map((f) => f.message), []);
});

test('registry identifiers are unique within each collection', () => {
  const collections = {
    projects: reg.projects, dependencies: reg.dependencies, contracts: reg.contracts,
    risks: reg.risks.risks, backlog: reg.backlog.tasks,
  };
  for (const [name, items] of Object.entries(collections)) {
    const ids = items.map((i) => i.id);
    assert.equal(new Set(ids).size, ids.length, `${name} has duplicate ids`);
  }
});

test('every backlog task belongs to a registered project', () => {
  const projectIds = new Set(reg.projects.map((p) => p.id));
  for (const t of reg.backlog.tasks) assert.ok(projectIds.has(t.project), `${t.id} names unknown project ${t.project}`);
});

test('dashboard summary arithmetic matches the findings it summarizes', () => {
  const findings = [
    { id: 'a', severity: 'error', category: 'x' }, { id: 'b', severity: 'warning', category: 'x' },
    { id: 'c', severity: 'info', category: 'y' },
  ];
  const s = summarize(findings);
  assert.equal(s.total, 3);
  assert.equal(s.bySeverity.error + s.bySeverity.warning + s.bySeverity.info, s.total);
  assert.equal(Object.values(s.byCategory).reduce((a, b) => a + b, 0), s.total);
  assert.equal(s.gate, 'fail');
});

// Dashboard cross-check against a generated report: ASAA_REPORT_FILE=governance-report.json npm test
// (building a full report reads every sibling repository's history, so it is opt-in rather than part of the default run).
test('dashboard figures match the registry and findings of a generated report', { skip: !process.env.ASAA_REPORT_FILE }, async () => {
  const { readFileSync } = await import('node:fs');
  const report = JSON.parse(readFileSync(process.env.ASAA_REPORT_FILE, 'utf8'));
  assert.equal(report.summary.total, report.findings.length);
  for (const sev of ['error', 'warning', 'info']) {
    assert.equal(report.summary.bySeverity[sev], report.findings.filter((f) => f.severity === sev).length, sev);
  }
  for (const p of report.projects) {
    const registered = reg.backlog.tasks.filter((t) => t.project === p.project).length;
    assert.equal(p.progress.tasks, registered, `${p.project} task count`);
    assert.equal(Object.values(p.progress.byStatus).reduce((a, b) => a + b, 0), registered, `${p.project} status total`);
    assert.equal(Object.values(p.progress.byLifecycle).reduce((a, b) => a + b, 0), registered, `${p.project} lifecycle total`);
  }
});
