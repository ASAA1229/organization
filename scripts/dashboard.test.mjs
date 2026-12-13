import test from 'node:test';
import assert from 'node:assert/strict';
import { createDashboardServer, createReportCache } from './dashboard.mjs';

test('dashboard serves health and report JSON', async () => {
  const report = {
    gate: 'pass',
    generatedAt: '2026-11-27T00:00:00.000Z',
    summary: { total: 0, bySeverity: { error: 0, warning: 0, info: 0 } },
    projects: [{ name: 'Organization', health: { rating: 'green' } }],
    checkpoints: [],
  };
  const server = createDashboardServer({ reportBuilder: () => report });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  try {
    const base = `http://127.0.0.1:${address.port}`;
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.equal(health.gate, 'pass');
    assert.equal(health.projects.length, 1);
    assert.equal((await fetch(`${base}/api/report`)).status, 200);
    assert.equal((await fetch(`${base}/`)).headers.get('content-type'), 'text/html; charset=utf-8');
    assert.equal((await fetch(`${base}/api/report`, { method: 'POST' })).status, 405);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

test('dashboard answers while the first report is building and caches it afterwards', async () => {
  let builds = 0;
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  const server = createDashboardServer({ reportBuilder: async () => { builds += 1; await gate; return { gate: 'pass', summary: {}, projects: [], checkpoints: [], build: builds }; } });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const early = await fetch(`${base}/api/report?wait=0`);
    assert.equal(early.status, 202);
    assert.equal((await early.json()).building, true);
    assert.equal((await fetch(`${base}/`)).status, 200, 'the page is served while the report builds');
    release();
    const first = await (await fetch(`${base}/api/report`)).json();
    assert.equal(first.build, 1);
    const cached = await (await fetch(`${base}/api/report`)).json();
    assert.equal(cached.build, 1, 'a second request reuses the cached report');
    assert.equal(builds, 1);
    const refreshed = await (await fetch(`${base}/api/report?refresh=1`)).json();
    assert.equal(refreshed.build, 2);
    const status = await (await fetch(`${base}/api/status`)).json();
    assert.equal(status.ready, true);
    assert.equal(status.building, false);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
});

test('report cache serves a stale report while it rebuilds in the background', async () => {
  let clock = 0;
  let builds = 0;
  const cache = createReportCache(async () => ({ build: ++builds }), { maxAgeMs: 100, now: () => clock });
  assert.equal((await cache.get()).build, 1);
  clock = 500;
  assert.equal((await cache.get()).build, 1, 'stale report returned immediately');
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal((await cache.get()).build, 2, 'background rebuild replaced it');
});
