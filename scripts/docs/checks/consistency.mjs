// Consistency with governance/registry/projects.json and the governance progress output.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { repoDirOf } from '../lib/util.mjs';

const GENERATED = /<!-- BEGIN GENERATED:[\s\S]*?<!-- END GENERATED:[^>]*-->/g;

// Governance progress verifies evidence against the sibling clones and can take over a minute locally, so it is opt-in.
export function loadProgress(root, workspace, file) {
  if (file) { try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; } }
  const script = join(root, 'scripts', 'governance.mjs');
  if (!existsSync(script)) return null;
  try {
    const out = execFileSync(process.execPath, [script, 'progress', '--json'], {
      cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024, timeout: 600000,
      env: { ...process.env, ASAA_WORKSPACE_ROOT: workspace },
    });
    return JSON.parse(out);
  } catch { return null; }
}

export const fileDate = (file) => file.match(/(\d{4}-\d{2}-\d{2})/)?.[1] ?? null;

export function checkConsistency({ root, docs, config, report, projects, workspace, progress }) {
  if (!projects.length) return;
  const slugs = new Set(projects.map((p) => p.repository.slug.toLowerCase()));
  for (const s of config.crossRepo?.allowedSlugs ?? []) slugs.add(s.toLowerCase());

  if (!progress) report.add('progress-unverified', null, null, 'governance progress was not consulted (run with --progress); quoted percentages are checked against it only then');
  const missingClones = projects.filter((p) => !repoDirOf(p, workspace)).map((p) => p.repository.localDir);
  if (missingClones.length) report.add('progress-unverified', null, null, `progress figures cannot be fully verified: no sibling clone for ${missingClones.join(', ')}`);

  // Accepted percentages per project: registry baseline, or implemented / tasks from governance progress.
  const accepted = new Map();
  for (const p of projects) {
    const set = new Set([p.baselineProgress?.percent].filter((x) => x != null));
    const pr = progress?.projects?.find((x) => x.project === p.id);
    if (pr?.tasks) {
      set.add(Math.round((pr.byStatus.IMPLEMENTED / pr.tasks) * 100));
      const nonBlocked = pr.tasks - (pr.byStatus['BLOCKED — OWNER'] ?? 0) - (pr.byStatus['BLOCKED — EXTERNAL DEPENDENCY'] ?? 0) - (pr.byStatus['OUT OF SCOPE'] ?? 0);
      if (nonBlocked > 0) set.add(Math.round((pr.byStatus.IMPLEMENTED / nonBlocked) * 100));
    }
    accepted.set(p.id, set);
  }

  const upperNames = projects.map((p) => p.name).filter((n) => n === n.toUpperCase() && n.length > 2);
  for (const [file, { text, md }] of docs) {
    const body = text.replace(GENERATED, (m) => m.replace(/[^\n]/g, ' '));
    const lines = body.split(/\r?\n/);
    lines.forEach((line, i) => {
      const no = i + 1;
      if (md.codeLines.has(no)) return;
      for (const m of line.matchAll(/\bASAA1229\/([A-Za-z0-9._-]+)/g)) {
        const slug = `ASAA1229/${m[1]}`;
        if (!slugs.has(slug.toLowerCase()) && !/^ASAA1229\/(?:\.github)$/.test(slug)) report.add('slug-unknown', file, no, `repository slug ${slug} is not in the governance registry`);
        else if (slugs.has(slug.toLowerCase()) && ![...projects].some((p) => p.repository.slug === slug)) report.add('slug-unknown', file, no, `repository slug ${slug} differs in case from the registry`);
      }
      const prose = line.replace(/`[^`]*`/g, '').replace(/\]\([^)]*\)/g, ']').replace(/https?:\/\/\S+/g, '').replace(/[\w./-]*\/[\w./-]+/g, '');
      for (const name of upperNames) {
        for (const m of prose.matchAll(new RegExp(`\\b${name}\\b`, 'gi'))) {
          if (m[0] !== name) report.add('project-name-case', file, no, `project name written "${m[0]}", registry name is "${name}"`);
        }
      }
      // Quoted percentages in project rows
      if (progress && (/^\s*\|/.test(line) || /^\s*[-*]/.test(line))) {
        const cells = line.split('|').map((c) => c.trim()).filter(Boolean);
        const first = (cells[0] ?? line).replace(/^[-*]\s*/, '').replace(/[*_`]/g, '');
        const proj = projects.find((p) => new RegExp(`^${p.name}\\b`, 'i').test(first) || new RegExp(`^${p.repository.slug}\\b`, 'i').test(first));
        if (!proj) return;
        for (const m of line.matchAll(/(\d{1,3}(?:\.\d+)?)\s?%/g)) {
          const v = Math.round(Number(m[1]));
          if (accepted.get(proj.id).has(v)) continue;
          const date = fileDate(file);
          const expected = [...accepted.get(proj.id)].join('% or ');
          if (date) report.add('status-stale', file, no, `${proj.name} quotes ${m[1]}% in a report dated ${date}; current registry/progress figures are ${expected}%`);
          else report.add('status-mismatch', file, no, `${proj.name} quotes ${m[1]}% but registry/progress report ${expected}%`);
        }
      }
    });
  }
}
