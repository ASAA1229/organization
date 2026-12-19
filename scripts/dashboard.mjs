// Local-only ASAA1229 governance dashboard. Serves loopback-only JSON and a read-only browser view.
// A full report build takes over a minute, so it runs in a worker thread and the last report is cached:
// pages and API calls answer immediately while a fresh report is built in the background.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { Worker } from 'node:worker_threads';
import path from 'node:path';

const directory = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const workerFile = new URL('./lib/report-worker.mjs', import.meta.url);

export function buildReportInWorker(options = { github: false }) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(workerFile, { workerData: options });
    worker.once('message', resolve);
    worker.once('error', reject);
    worker.once('exit', (code) => { if (code !== 0) reject(new Error(`report worker exited with code ${code}`)); });
  });
}

/** Caches the last report; a report older than maxAgeMs is served while a new one is built. */
export function createReportCache(reportBuilder, { maxAgeMs = 10 * 60_000, now = () => Date.now() } = {}) {
  let report = null;
  let builtAt = 0;
  let pending = null;
  let lastError = null;
  const rebuild = () => {
    pending ??= Promise.resolve()
      .then(reportBuilder)
      .then((value) => { report = value; builtAt = now(); lastError = null; return value; })
      .catch((error) => { lastError = error; throw error; })
      .finally(() => { pending = null; });
    return pending;
  };
  return {
    /** The cached report (rebuilding first when there is none, or when force is set). */
    async get({ force = false } = {}) {
      if (force || !report) return rebuild();
      if (now() - builtAt > maxAgeMs) rebuild().catch(() => undefined);
      return report;
    },
    warm() { rebuild().catch(() => undefined); },
    status() {
      return { ready: Boolean(report), building: Boolean(pending), builtAt: builtAt ? new Date(builtAt).toISOString() : null, error: lastError ? String(lastError.message ?? lastError) : null };
    },
  };
}

function sendJson(response, status, body, extra = {}) {
  response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra });
  response.end(JSON.stringify(body));
}

export function createDashboardServer({ reportBuilder = () => buildReportInWorker({ github: false }), cache = createReportCache(reportBuilder) } = {}) {
  const server = http.createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', 'http://127.0.0.1');
    if (request.method !== 'GET') {
      response.writeHead(405, { 'allow': 'GET', 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: 'method_not_allowed' }));
      return;
    }
    try {
      if (url.pathname === '/api/status') {
        sendJson(response, 200, cache.status());
        return;
      }
      if (url.pathname === '/api/report') {
        // ?wait=0 answers 202 straight away while the first report is still being built.
        if (url.searchParams.get('wait') === '0' && !cache.status().ready) {
          cache.warm();
          sendJson(response, 202, { building: true, ...cache.status() });
          return;
        }
        const report = await cache.get({ force: url.searchParams.get('refresh') === '1' });
        sendJson(response, 200, report, { 'x-report-built-at': cache.status().builtAt ?? '' });
        return;
      }
      if (url.pathname === '/api/health') {
        const report = await cache.get();
        sendJson(response, 200, { gate: report.gate, summary: report.summary, projects: report.projects });
        return;
      }
      if (url.pathname === '/' || url.pathname === '/index.html') {
        const html = await readFile(path.join(directory, 'dashboard.html'), 'utf8');
        response.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
        response.end(html);
        return;
      }
      response.writeHead(404, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: 'not_found' }));
    } catch (error) {
      response.writeHead(500, { 'content-type': 'application/json' });
      response.end(JSON.stringify({ error: 'dashboard_report_failed', detail: error instanceof Error ? error.message : 'unknown error' }));
    }
  });
  server.reportCache = cache;
  return server;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.ASAA_DASHBOARD_PORT ?? 4177);
  const server = createDashboardServer();
  server.listen(port, '127.0.0.1', () => {
    console.log(`ASAA1229 dashboard: http://127.0.0.1:${port}/ (building the first report in the background)`);
    server.reportCache.warm();
  });
}
