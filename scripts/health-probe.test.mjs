import test from 'node:test';
import assert from 'node:assert/strict';
import { ENDPOINTS, probe, report } from './health-probe.mjs';

const endpoint = { project: 'X', name: 'api', url: 'https://x.example/ready' };
/** Fake clock and fetch: every reply takes one second. */
function world(replies) {
  let t = 0, i = 0;
  return {
    now: () => t, sleep: async (ms) => { t += ms; },
    fetchImpl: async () => { t += 1000; const r = replies[Math.min(i++, replies.length - 1)]; if (r instanceof Error) throw r; return new Response(null, { status: r }); },
  };
}

test('a waking service (502, network error, then 200) is UP', async () => {
  const r = await probe(endpoint, world([502, new Error('reset'), 503, 200]));
  assert.equal(r.ok, true);
  assert.equal(r.attempts, 4);
});
test('a service that never wakes is DOWN once the budget ends', async () => {
  const r = await probe(endpoint, { ...world([502]), budgetMs: 30_000 });
  assert.equal(r.ok, false);
  assert.ok(r.attempts > 1 && r.seconds >= 30 && r.seconds < 40);
});
test('a wrong status such as 404 or 500 is DOWN at once, not retried', async () => {
  for (const status of [401, 404, 500]) {
    const r = await probe(endpoint, world([status]));
    assert.deepEqual([r.ok, r.attempts, r.detail], [false, 1, `HTTP ${status}`]);
  }
});
test('the report names every endpoint and its state', async () => {
  const text = report([await probe(endpoint, world([200])), await probe(endpoint, world([500]))]);
  assert.match(text, /X \| api \| UP \(HTTP 200\)/);
  assert.match(text, /X \| api \| DOWN \(HTTP 500\)/);
});
test('all five product repositories are covered over https', () => {
  assert.deepEqual([...new Set(ENDPOINTS.map((e) => e.project))].sort(), ['ASAA', 'Configuration', 'JARVIS', 'Templates', 'cloud']);
  for (const e of ENDPOINTS) assert.equal(new URL(e.url).protocol, 'https:');
});
