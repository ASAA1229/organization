// Link checks: internal relative links and anchors, images, cross-repository references, optional external links.
import { readFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { existsExact, git, isDir, repoDirOf, toPosix } from '../lib/util.mjs';
import { parse } from '../lib/md.mjs';

const SKIP_SCHEMES = /^(mailto|tel|data|javascript|sms):/i;
const GH = /^https?:\/\/github\.com\/ASAA1229\/([A-Za-z0-9._-]+)\/(?:blob|tree)\/([^/]+)\/([^#?]*)/i;

const decode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };

export function repoMap(projects, workspace) {
  const map = new Map();
  for (const p of projects) {
    const name = p.repository.slug.split('/')[1];
    map.set(name.toLowerCase(), { name, slug: p.repository.slug, dir: repoDirOf(p, workspace), localDir: p.repository.localDir });
    map.set(p.repository.localDir.toLowerCase(), map.get(name.toLowerCase()));
  }
  return map;
}

export function crossRepoExists(repo, path, ref) {
  if (!repo.dir) return null; // sibling clone absent: skipped
  const clean = path.replace(/\/+$/, '');
  if (clean === '') return true;
  const ok = git(repo.dir, ['cat-file', '-e', `${ref}:${clean}`]);
  return ok !== null;
}

export async function checkLinks(ctx) {
  const { root, docs, config, report, projects, workspace, opts } = ctx;
  const repos = repoMap(projects, workspace);
  const skipped = new Map(); // repo -> count
  const externals = new Map(); // url -> [{file,line}]
  const ref = config.crossRepo?.ref ?? 'origin/new';
  const parsedCache = new Map();
  const anchorsFor = (abs) => {
    if (parsedCache.has(abs)) return parsedCache.get(abs);
    const rel = toPosix(relative(root, abs));
    let anchors = docs.get(rel)?.md.anchors;
    if (!anchors) { try { anchors = parse(readFileSync(abs, 'utf8')).anchors; } catch { anchors = null; } }
    parsedCache.set(abs, anchors);
    return anchors;
  };

  const checkCross = (file, line, repo, path, rule, what) => {
    const res = crossRepoExists(repo, path, ref);
    if (res === null) skipped.set(repo.name, (skipped.get(repo.name) ?? 0) + 1);
    else if (!res) report.add('cross-repo-broken', file, line, `${what} "${path}" does not exist on ${ref} of ${repo.slug}`);
  };

  for (const [file, { md }] of docs) {
    for (const item of [...md.links, ...md.images]) {
      const rule = item.image ? 'image-missing' : 'link-broken';
      if (item.undefinedRef) { report.add('link-ref-undefined', file, item.line, `reference "[${item.refId}]" has no definition`); continue; }
      if (item.image && !item.text) report.add('image-alt-missing', file, item.line, `image "${item.target}" has no alt text`);
      let target = item.target ?? '';
      if (!target || SKIP_SCHEMES.test(target)) continue;
      if (/^https?:\/\//i.test(target)) {
        const gm = target.match(GH);
        const repo = gm && repos.get(gm[1].toLowerCase());
        if (repo) checkCross(file, item.line, repo, decode(gm[3]), rule, 'referenced path');
        else if (opts.external) { if (!externals.has(target)) externals.set(target, []); externals.get(target).push({ file, line: item.line }); }
        continue;
      }
      if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
      const hashAt = target.indexOf('#');
      const frag = hashAt >= 0 ? decode(target.slice(hashAt + 1)) : null;
      let path = decode((hashAt >= 0 ? target.slice(0, hashAt) : target).split('?')[0]);
      if (path === '') {
        if (frag && !md.anchors.has(frag.toLowerCase()) && !md.anchors.has(frag)) report.add('anchor-broken', file, item.line, `anchor "#${frag}" not found in this file`);
        continue;
      }
      const abs = path.startsWith('/') ? join(root, path) : resolve(dirname(join(root, file)), path);
      const relToRoot = relative(root, abs);
      if (relToRoot.startsWith('..')) {
        // Outside this repository: a sibling repository clone?
        const rel2 = toPosix(relative(workspace, abs));
        const [first, ...tail] = rel2.split('/');
        const repo = repos.get((first ?? '').toLowerCase());
        if (!rel2.startsWith('..') && repo) checkCross(file, item.line, repo, tail.join('/'), rule, 'referenced path');
        else report.add('link-outside-repo', file, item.line, `link "${target}" leaves the repository`);
        continue;
      }
      if (!existsExact(abs)) { report.add(rule, file, item.line, `${item.image ? 'image' : 'link target'} "${path}" does not exist`); continue; }
      if (frag && abs.toLowerCase().endsWith('.md') && !isDir(abs)) {
        const anchors = anchorsFor(abs);
        if (anchors && !anchors.has(frag.toLowerCase()) && !anchors.has(frag) && !/^L\d+/.test(frag)) {
          report.add('anchor-broken', file, item.line, `anchor "#${frag}" not found in ${toPosix(relToRoot)}`);
        }
      }
    }
  }

  for (const [name, count] of skipped) {
    report.add('cross-repo-skipped', null, null, `${count} reference(s) into ${name} were not checked: no sibling clone found in ${workspace}`);
  }
  if (opts.external && externals.size) await checkExternal(externals, config, report);
}

async function probe(url, timeoutMs, ua) {
  const attempt = async (method) => (await fetch(url, { method, redirect: 'follow', signal: AbortSignal.timeout(timeoutMs), headers: { 'user-agent': ua } })).status;
  let status = null;
  try { status = await attempt('HEAD'); if (status < 400) return { ok: true, status }; } catch { /* fall back to GET */ }
  try { status = await attempt('GET'); return { ok: status < 400, status }; } catch (e) { return { ok: false, error: e.name === 'TimeoutError' ? 'timeout' : (e.cause?.code ?? e.message) }; }
}

export async function checkExternal(externals, config, report, probeFn = probe) {
  const { timeoutMs = 10000, concurrency = 5, userAgent = 'asaa-docs-link-check' } = config.external ?? {};
  const queue = [...externals.entries()];
  const worker = async () => {
    while (queue.length) {
      const [url, where] = queue.shift();
      const r = await probeFn(url, timeoutMs, userAgent);
      if (!r.ok) for (const w of where) report.add('external-broken', w.file, w.line, `external link ${url} failed (${r.status ?? r.error})`);
    }
  };
  await Promise.all(Array.from({ length: concurrency }, worker));
}
