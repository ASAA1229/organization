import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReport, confirmDown, endpointKey, expected, fetchPages } from './uptimerobot-report.mjs';

const reply = (body, status = 200) => new Response(JSON.stringify(body), { status });

test('endpoint keys ignore trailing slashes, query and host case', () => {
  assert.equal(endpointKey('https://Asaa-API.onrender.com/ready///?token=x'), 'asaa-api.onrender.com/ready');
  assert.equal(endpointKey('https://a.example'), 'a.example/');
  assert.equal(endpointKey('not a url'), '');
});
test('the report has real line breaks, escaped cells and exact coverage', () => {
  const monitors = [{ id: 1, friendlyName: 'a|b <x>', status: 'UP', url: expected[0].url }, { id: 2, friendlyName: 'api', status: 'DOWN', url: 'https://other.example/?secret=1' }];
  const { text, down, covered } = buildReport(monitors);
  assert.equal(down, 1);
  assert.equal(covered, 1);
  assert.ok(text.split('\n').length > 15);
  assert.ok(!text.includes('\\n') && !text.includes('secret') && !text.includes('<x>'));
  assert.match(text, /\| 1 \| a b &lt;x&gt; \|/);
});
test('pagination is followed, but never to another host', async () => {
  const pages = [reply({ data: [{ id: 1 }], nextLink: 'https://api.uptimerobot.com/v3/monitors?cursor=2' }), reply({ data: [{ id: 2 }] })];
  assert.deepEqual((await fetchPages('k', async () => pages.shift())).map((m) => m.id), [1, 2]);
  await assert.rejects(fetchPages('k', async () => reply({ data: [], nextLink: 'https://evil.example/v3/monitors' })), /outside the expected/);
});
test('an API error is reported without the key', async () => {
  await assert.rejects(fetchPages('super-secret', async () => reply({}, 401)), (e) => /HTTP 401/.test(e.message) && !e.message.includes('super-secret'));
});
test('a sleeping service that answers the direct check does not fail the report', async () => {
  const monitors = [{ id: 7, friendlyName: 'api', status: 'DOWN', url: expected.find((e) => e.url.includes('onrender.com')).url }];
  const checks = await confirmDown(monitors, async (e) => ({ ...e, ok: true, attempts: 3, seconds: 48, detail: 'HTTP 200' }));
  const { text, down } = buildReport(monitors, checks);
  assert.equal(down, 0);
  assert.match(text, /in UptimeRobot: \*\*1\*\*/);
  assert.match(text, /\| api \| UP \(HTTP 200\) \| 48\.0 \|/);
});
test('a service that also fails the direct check stays down', async () => {
  const monitors = [{ id: 7, friendlyName: 'api', status: 'LOOKS_DOWN', url: expected.find((e) => e.url.includes('onrender.com')).url }];
  const checks = await confirmDown(monitors, async (e) => ({ ...e, ok: false, attempts: 9, seconds: 180, detail: 'HTTP 502' }));
  assert.equal(buildReport(monitors, checks).down, 1);
});
test('only down monitors of known endpoints are requested; unknown ones stay down', async () => {
  const asked = [];
  const monitors = [
    { id: 1, status: 'UP', url: expected[0].url },
    { id: 2, status: 'DOWN', url: 'https://other.example/?secret=1' },
  ];
  const checks = await confirmDown(monitors, async (e) => { asked.push(e.url); return { ok: true }; });
  const { text, down } = buildReport(monitors, checks);
  assert.deepEqual(asked, []);
  assert.equal(down, 1);
  assert.match(text, /Not checked/);
  assert.ok(!text.includes('secret'));
});
