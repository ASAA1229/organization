// Shared helpers for the documentation tooling. Node standard library only.
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from 'node:fs';
import { basename, dirname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const DEFAULT_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
export const DEFAULT_CONFIG = join(DEFAULT_ROOT, 'scripts', 'docs', 'config.json');
export const toPosix = (p) => p.split(sep).join('/');

// Defaults come from the shipped config; a repo (or --config file) may override sections and severities.
export function loadConfig(root, file) {
  const base = JSON.parse(readFileSync(DEFAULT_CONFIG, 'utf8'));
  const path = file ?? join(root, 'scripts', 'docs', 'config.json');
  if (!existsSync(path) || resolve(path) === resolve(DEFAULT_CONFIG)) return base;
  const over = JSON.parse(readFileSync(path, 'utf8'));
  return { ...base, ...over, severity: { ...base.severity, ...(over.severity ?? {}) } };
}

// Glob to RegExp: ** crosses directories, * and ? do not.
export function globToRegExp(glob) {
  let re = '';
  for (let i = 0; i < glob.length; i++) {
    const c = glob[i];
    if (c === '*') {
      if (glob[i + 1] === '*') {
        i++;
        if (glob[i + 1] === '/') { i++; re += '(?:.*/)?'; } else re += '.*';
      } else re += '[^/]*';
    } else if (c === '?') re += '[^/]';
    else re += c.replace(/[.+^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`^${re}$`);
}
export const matchesAny = (path, globs) => globs.some((g) => globToRegExp(g).test(path));

export function walk(root, { include, exclude }) {
  const out = [];
  const visit = (dir) => {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, e.name);
      const rel = toPosix(relative(root, full));
      if (e.isDirectory()) {
        if (e.name === '.git' || e.name === 'node_modules' || matchesAny(`${rel}/x`, exclude)) continue;
        visit(full);
      } else if (e.isFile() && matchesAny(rel, include) && !matchesAny(rel, exclude)) out.push(rel);
    }
  };
  visit(root);
  return out.sort();
}

export function git(cwd, args, { buffer = false } = {}) {
  try {
    return execFileSync('git', args, { cwd, encoding: buffer ? 'buffer' : 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 * 1024 * 1024 });
  } catch { return null; }
}

// The workspace holds the sibling clones. A git worktree lives elsewhere, so the main clone's parent is preferred.
export function findWorkspace(root, override) {
  if (override) return resolve(override);
  if (process.env.ASAA_WORKSPACE_ROOT) return resolve(process.env.ASAA_WORKSPACE_ROOT);
  const common = git(root, ['rev-parse', '--git-common-dir']);
  if (common) {
    const dir = resolve(root, common.trim());
    if (dir.endsWith(`${sep}.git`)) return dirname(dirname(dir));
  }
  return dirname(root);
}

export function loadProjects(root) {
  const p = join(root, 'governance', 'registry', 'projects.json');
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8').replace(/^﻿/, '')).projects : [];
}

export function repoDirOf(project, workspace) {
  const dir = join(workspace, project.repository.localDir);
  return existsSync(dir) ? dir : null;
}

// Case-exact existence check (Windows and macOS file systems are case-insensitive, Linux CI is not).
const dirCache = new Map();
export const clearExistsCache = () => dirCache.clear();
export function existsExact(path) {
  const abs = resolve(path);
  const parts = abs.split(sep);
  let cur = parts[0] === '' ? sep : `${parts[0]}${sep}`;
  for (let i = 1; i < parts.length; i++) {
    if (!parts[i]) continue;
    let names = dirCache.get(cur);
    if (!names) {
      try { names = new Set(readdirSync(cur)); } catch { return false; }
      dirCache.set(cur, names);
    }
    if (!names.has(parts[i])) {
      // A Windows 8.3 alias (RUNNER~1 for runneradmin) is the same directory under another name; a name that differs only by case is a real mismatch.
      let real;
      try { real = realpathSync.native(join(cur, parts[i])); } catch { return false; }
      if (basename(real).toLowerCase() === parts[i].toLowerCase()) return false;
      if (!/~[0-9]/.test(parts[i])) return false;
    }
    cur = join(cur, parts[i]);
  }
  return existsSync(abs);
}
export const isDir = (p) => { try { return statSync(p).isDirectory(); } catch { return false; } };

// An owner-declared documentation freeze (config.freeze) is active only when explicitly switched on with a date and
// a non-empty rule list; anything malformed counts as no freeze, so the configured severities apply.
export function freezeActive(config) {
  const f = config?.freeze;
  return Boolean(f && f.active === true && typeof f.since === 'string' && Array.isArray(f.rules) && f.rules.length);
}

export function makeReporter(config) {
  const critical = config.criticalFiles ?? [];
  const findings = [];
  const severityOf = (rule, file) => {
    let s = config.severity?.[rule] ?? 'warn';
    if (s !== 'off' && file && (config.criticalRules ?? []).includes(rule) && matchesAny(file, critical)) s = config.criticalSeverity ?? 'error';
    return s;
  };
  const frozen = (rule) => freezeActive(config) && config.freeze.rules.includes(rule);
  return {
    findings,
    add(rule, file, line, message, extra = {}) {
      const severity = severityOf(rule, file);
      if (severity === 'off') return;
      if (frozen(rule)) {
        findings.push({ rule, severity: 'info', frozen: true, file: file ?? null, line: line ?? null, message: `[documentation freeze since ${config.freeze.since}] ${message}`, ...extra });
        return;
      }
      findings.push({ rule, severity, file: file ?? null, line: line ?? null, message, ...extra });
    },
  };
}

export function parseArgs(argv, valueOpts = []) {
  const flags = new Set();
  const opts = {};
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const [k, v] = a.slice(2).split('=');
      if (v !== undefined) opts[k] = v;
      else if (valueOpts.includes(k)) opts[k] = argv[++i];
      else flags.add(k);
    } else rest.push(a);
  }
  return { flags, opts, rest };
}
