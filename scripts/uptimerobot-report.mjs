// Read-only UptimeRobot coverage report (GET only: never edits, pauses, creates or deletes a monitor).
//   UPTIMEROBOT_API_KEY=... node scripts/uptimerobot-report.mjs
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { probe } from './health-probe.mjs';

export const expected = [
  { project: 'ASAA', endpoint: 'Vercel UI', url: 'https://asaa-seven.vercel.app/' },
  { project: 'JARVIS', endpoint: 'Vercel UI', url: 'https://jarvis-companion-topaz.vercel.app/' },
  { project: 'Templates', endpoint: 'Vercel UI', url: 'https://templates-web-wine.vercel.app/' },
  { project: 'Configuration', endpoint: 'Vercel UI', url: 'https://configuration-web-sigma.vercel.app/' },
  { project: 'cloud', endpoint: 'Vercel UI', url: 'https://cloud-dashboard-black.vercel.app/' },
  { project: 'ASAA', endpoint: 'Render API readiness', url: 'https://asaa-api.onrender.com/ready' },
  { project: 'Templates', endpoint: 'Render API readiness', url: 'https://asaa-templates-api.onrender.com/api/health' },
  { project: 'cloud', endpoint: 'Render API readiness', url: 'https://asaa-cloud.onrender.com/actuator/health/readiness' }
];

export async function fetchPages(key, fetchImpl = fetch) {
  const base = 'https://api.uptimerobot.com/v3/monitors';
  const all = [];
  let next = base + '?limit=200';
  let pageCount = 0;
  while (next) {
    pageCount += 1;
    if (pageCount > 50) throw new Error('Pagination safety limit exceeded.');
    const target = new URL(next);
    if (target.hostname !== 'api.uptimerobot.com' || !target.pathname.startsWith('/v3/monitors')) {
      throw new Error('API pagination link points outside the expected UptimeRobot monitors endpoint.');
    }
    const response = await fetchImpl(target, {
      method: 'GET',
      headers: { Authorization: 'Bearer ' + key, Accept: 'application/json' }
    });
    if (!response.ok) throw new Error('UptimeRobot GET /monitors returned HTTP ' + response.status + '.');
    const payload = await response.json();
    const items = Array.isArray(payload?.data?.items) ? payload.data.items :
      Array.isArray(payload?.items) ? payload.items :
      Array.isArray(payload?.data) ? payload.data : [];
    all.push(...items);
    next = payload?.nextLink ?? payload?.data?.nextLink ?? null;
  }
  return all;
}

export function endpointKey(raw) {
  try {
    const u = new URL(raw);
    return u.hostname.toLowerCase() + (u.pathname.replace(/\/+$/, '') || '/');
  } catch {
    return '';
  }
}
function safeUrl(raw) {
  try {
    const u = new URL(raw);
    return u.hostname.toLowerCase() + (u.pathname.replace(/\/+$/, '') || '/');
  } catch {
    return '[invalid URL]';
  }
}
function cell(v) {
  return String(v ?? '—').replace(/[|\r\n]/g, ' ').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const isDown = m => ['DOWN', 'LOOKS_DOWN'].includes(String(m.status ?? '').toUpperCase());

/**
 * UptimeRobot counts a sleeping free-tier Render service as DOWN because it answers 502 while it wakes. Checks each
 * DOWN monitor directly, waiting for a wake-up, and returns id -> probe result. Only the known production endpoints are
 * requested; any other DOWN monitor gets no result and stays DOWN.
 */
export async function confirmDown(monitors, probeImpl = probe) {
  const targets = monitors.filter(isDown)
    .map(m => ({ id: m.id, target: expected.find(e => endpointKey(e.url) === endpointKey(m.url)) }))
    .filter(t => t.target);
  return new Map(await Promise.all(targets.map(async t => [t.id, await probeImpl(t.target)])));
}

/** Builds the Markdown report and returns it with the number of monitors that are down after the direct check. */
export function buildReport(monitors, checks = new Map()) {
  const exact = expected.map(e => {
    const matches = monitors.filter(m => endpointKey(m.url) === endpointKey(e.url));
    return { ...e, matches };
  });
  const reported = monitors.filter(isDown);
  const down = reported.filter(m => !checks.get(m.id)?.ok);
  const paused = monitors.filter(m => String(m.status ?? '').toUpperCase() === 'PAUSED');
  const covered = exact.filter(e => e.matches.length > 0).length;

  const lines = [
    '# UptimeRobot read-only monitor report',
    '',
    '- Retrieved monitors: **' + monitors.length + '**',
    '- Exact endpoint coverage: **' + covered + '/' + expected.length + '**',
    '- DOWN / LOOKS_DOWN in UptimeRobot: **' + reported.length + '**',
    '- Still down when checked directly: **' + down.length + '**',
    '- PAUSED: **' + paused.length + '**',
    '- API scope: GET-only; no monitor edits, pauses, creations, or deletions.',
    '',
    '## Monitors',
    '',
    '| Monitor ID | Name | Type | Status | Interval (s) | URL (query omitted) |',
    '|---|---|---|---|---:|---|'
  ];
  for (const m of monitors) {
    lines.push('| ' + cell(m.id) + ' | ' + cell(m.friendlyName ?? m.name) + ' | ' +
      cell(m.type) + ' | ' + cell(m.status) + ' | ' + cell(m.interval) + ' | ' + cell(safeUrl(m.url)) + ' |');
  }
  if (reported.length) {
    lines.push('', '## Direct check of monitors reported down', '', '| Name | Direct check | Seconds |', '|---|---|---:|');
    for (const m of reported) {
      const c = checks.get(m.id);
      lines.push('| ' + cell(m.friendlyName ?? m.name) + ' | ' +
        cell(c ? (c.ok ? 'UP' : 'DOWN') + ' (' + c.detail + ')' : 'Not checked: not a known production endpoint') +
        ' | ' + cell(c?.seconds.toFixed(1)) + ' |');
    }
  }
  lines.push('', '## Endpoint coverage', '', '| Project | Endpoint | Exact monitor(s) | Status |', '|---|---|---:|---|');
  for (const e of exact) {
    const statuses = e.matches.length ? e.matches.map(m => m.status ?? 'unknown').join(', ') : 'Not monitored';
    lines.push('| ' + cell(e.project) + ' | ' + cell(e.endpoint) + ' | ' + e.matches.length + ' | ' + cell(statuses) + ' |');
  }
  lines.push('', 'Coverage is exact host + path matching. Missing endpoint monitors are reported as uncovered; configure monitor coverage in the UptimeRobot dashboard under owner control.');
  return { text: lines.join('\n') + '\n', down: down.length, covered };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const key = process.env.UPTIMEROBOT_API_KEY;
    if (!key) throw new Error('Read-only API key is missing.');
    const monitors = await fetchPages(key);
    const { text, down } = buildReport(monitors, await confirmDown(monitors));
    if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
    else console.log(text);
    if (down) {
      console.error(down + ' monitor(s) are down in UptimeRobot and did not pass a direct check. See the report; no monitor settings were changed.');
      process.exitCode = 1;
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
