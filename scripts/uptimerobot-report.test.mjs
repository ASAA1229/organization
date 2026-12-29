import test from 'node:test';
import assert from 'node:assert/strict';
import { buildReport, endpointKey, expected, fetchPages } from './uptimerobot-report.mjs';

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
