// Reference checks: required structure, project profiles, index reachability and duplicate detection.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { basename, dirname, join, posix, resolve } from 'node:path';
import { existsExact, toPosix } from '../lib/util.mjs';
import { normalizeText } from '../lib/md.mjs';

export function checkReferences({ root, docs, config, report, projects }) {
  const req = config.required;

  for (const f of req.files) {
    if (!existsExact(join(root, f))) report.add('required-missing', f, null, `required document ${f} is missing`);
  }

  const projectsRoot = req.projectsRoot ?? 'projects';
  for (const dir of req.projectDirs) {
    const path = `${projectsRoot}/${dir}`;
    if (!existsExact(join(root, path))) { report.add('project-profile-missing', path, null, `project folder ${path}/ is missing`); continue; }
    for (const f of req.projectFiles) {
      if (!existsExact(join(root, path, f))) report.add('project-profile-missing', `${path}/${f}`, null, `project profile ${path}/${f} is missing`);
    }
  }

  // Registry projects vs project folders (case-insensitive: the registry uses "organization", the folder "Organization").
  const dirsLower = new Set(req.projectDirs.map((d) => d.toLowerCase()));
  for (const p of projects) {
    const names = [p.id, p.name, p.repository.localDir].map((s) => s.toLowerCase());
    if (!names.some((n) => dirsLower.has(n))) report.add('registry-project-undocumented', 'governance/registry/projects.json', null, `registry project "${p.name}" has no folder under ${projectsRoot}/`);
  }
  const registered = new Set(projects.flatMap((p) => [p.id, p.name, p.repository.localDir].map((s) => s.toLowerCase())));
  for (const file of docs.keys()) {
    const m = file.match(new RegExp(`^${projectsRoot}/([^/]+)/`));
    if (m && !registered.has(m[1].toLowerCase()) && projects.length) report.add('project-dir-unregistered', file, null, `folder ${projectsRoot}/${m[1]}/ is not a project in governance/registry/projects.json`);
  }

  // Index reachability: documents linked from README or any index file.
  const indexNames = new Set(req.indexFiles ?? ['README.md']);
  const linked = new Set();
  for (const [file, { md }] of docs) {
    if (!indexNames.has(basename(file))) continue;
    for (const l of md.links) {
      const t = (l.target ?? '').split('#')[0].split('?')[0];
      if (!t || /^[a-z][a-z0-9+.-]*:/i.test(t)) continue;
      let target;
      try { target = decodeURI(t); } catch { target = t; }
      linked.add(toPosix(posix.normalize(target.startsWith('/') ? target.slice(1) : posix.join(posix.dirname(file), target))));
    }
  }
  for (const f of req.files) if (docs.has(f) && !indexNames.has(basename(f)) && !linked.has(f)) report.add('required-not-indexed', f, null, 'required document is not linked from README.md or an index file');
  for (const file of docs.keys()) {
    if (indexNames.has(basename(file)) || linked.has(file) || file.startsWith('reports/')) continue;
    report.add('doc-unreferenced', file, null, 'document is not linked from any README or index file');
  }

  checkDuplicates({ docs, config, report });
}

const words = (s) => s.split(' ').filter(Boolean);
function shingles(text, n = 3) {
  const w = words(text);
  const set = new Set();
  for (let i = 0; i + n <= w.length; i++) set.add(w.slice(i, i + n).join(' '));
  if (!set.size && w.length) set.add(w.join(' '));
  return set;
}
export function jaccard(a, b) {
  if (!a.size && !b.size) return 1;
  let inter = 0;
  for (const x of a) if (b.has(x)) inter++;
  return inter / (a.size + b.size - inter);
}
export const titleOf = (md, file) => md.headings.find((h) => h.level === 1)?.text ?? basename(file, '.md').replace(/[_-]+/g, ' ');
export const titleSimilarity = (a, b) => jaccard(new Set(words(normalizeText(a))), new Set(words(normalizeText(b))));

export function checkDuplicates({ docs, config, report }) {
  const cfg = config.duplicates ?? {};
  const items = [];
  for (const [file, { text, md }] of docs) {
    const norm = normalizeText(text);
    if (words(norm).length < (cfg.minWords ?? 30)) continue;
    items.push({ file, hash: createHash('sha256').update(norm).digest('hex'), title: titleOf(md, file), sh: shingles(norm) });
  }
  const exact = new Set();
  for (let i = 0; i < items.length; i++) {
    for (let j = i + 1; j < items.length; j++) {
      const a = items[i], b = items[j];
      if (a.hash === b.hash) {
        exact.add(`${a.file}|${b.file}`);
        report.add('duplicate-content', b.file, null, `identical content (after normalisation) to ${a.file}`);
        continue;
      }
      const content = jaccard(a.sh, b.sh);
      const title = titleSimilarity(a.title, b.title);
      if (content >= (cfg.contentSimilarity ?? 0.85) || (title >= (cfg.titleSimilarity ?? 0.9) && content >= (cfg.titleContentFloor ?? 0.3))) {
        report.add('near-duplicate', b.file, null, `near-duplicate of ${a.file} (content ${(content * 100).toFixed(0)}%, title ${(title * 100).toFixed(0)}%): reconcile or cross-link`);
      }
    }
  }
}
