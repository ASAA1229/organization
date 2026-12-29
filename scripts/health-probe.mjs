// Production health probe (GET only). Free-tier Render services sleep and answer 502 while they wake, so a single
// check reports a healthy service as down. This probe retries each endpoint until it answers or the wake budget ends.
//   node scripts/health-probe.mjs [--budget-seconds 180]
import { appendFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const ENDPOINTS = [
  { project: 'ASAA', name: 'web', url: 'https://asaa-seven.vercel.app/' },
  { project: 'JARVIS', name: 'companion web', url: 'https://jarvis-companion-topaz.vercel.app/' },
  { project: 'Templates', name: 'web', url: 'https://templates-web-wine.vercel.app/' },
  { project: 'Configuration', name: 'web', url: 'https://configuration-web-sigma.vercel.app/portal/' },
  { project: 'cloud', name: 'console', url: 'https://cloud-dashboard-black.vercel.app/' },
  { project: 'ASAA', name: 'API readiness', url: 'https://asaa-api.onrender.com/ready' },
  { project: 'Templates', name: 'API readiness', url: 'https://asaa-templates-api.onrender.com/api/health/ready' },
  { project: 'cloud', name: 'API readiness', url: 'https://asaa-cloud.onrender.com/actuator/health/readiness' },
  { project: 'Configuration', name: 'server', url: 'https://configuration-web-sigma.vercel.app/api/v1/health' },
  { project: 'JARVIS', name: 'core', url: 'https://jarvis.129-203-101-218.sslip.io/companion' },
];

/** Retries only what a waking service produces (network error, timeout, 502/503/504); other statuses are final. */
export async function probe(endpoint, { budgetMs = 180_000, requestMs = 60_000, waitMs = 5_000, fetchImpl = fetch, now = Date.now, sleep = (ms) => new Promise((r) => setTimeout(r, ms)) } = {}) {
  const started = now();
  let attempts = 0, detail = 'no attempt';
  while (attempts === 0 || now() - started < budgetMs) {
    attempts += 1;
    try {
      const response = await fetchImpl(endpoint.url, { redirect: 'follow', signal: AbortSignal.timeout(requestMs) });
      await response.body?.cancel();
      detail = `HTTP ${response.status}`;
      if (response.status === 200) return { ...endpoint, ok: true, attempts, seconds: (now() - started) / 1000, detail };
      if (![502, 503, 504].includes(response.status)) break;
    } catch (error) {
      detail = error.name === 'TimeoutError' ? 'timeout' : `network error: ${error.cause?.code ?? error.message}`;
    }
    await sleep(waitMs);
  }
  return { ...endpoint, ok: false, attempts, seconds: (now() - started) / 1000, detail };
}

export function report(results) {
  return ['# Production health', '', '| Project | Endpoint | Result | Attempts | Seconds |', '|---|---|---|---:|---:|',
    ...results.map((r) => `| ${r.project} | ${r.name} | ${r.ok ? 'UP' : 'DOWN'} (${r.detail}) | ${r.attempts} | ${r.seconds.toFixed(1)} |`), ''].join('\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const flag = process.argv.indexOf('--budget-seconds');
  const budgetMs = flag > 0 ? Number(process.argv[flag + 1]) * 1000 : 180_000;
  if (!(budgetMs > 0)) { console.error('--budget-seconds needs a positive number'); process.exit(2); }
  const results = await Promise.all(ENDPOINTS.map((e) => probe(e, { budgetMs })));
  const text = report(results);
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
  process.exitCode = results.every((r) => r.ok) ? 0 : 1;
}
