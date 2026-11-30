// Documentation validator.
//
//   node scripts/docs/validate.mjs [--only format,links,references,consistency,onboarding]
//        [--external] [--json] [--format text|github] [--fail-on error|warn] [--root <dir>] [--config <file>]
//        [--workspace <dir>] [--progress | --progress-file <json>] [--quiet]
//   --progress runs `governance.mjs progress --json` (slow locally: it verifies evidence against the sibling clones).
//
// Checks: format (Markdown formatting), links (internal links, anchors, images, cross-repository references,
// optional external links), references (required structure, project profiles, index reachability, duplicates),
// consistency (registry names/slugs/statuses), onboarding (required sections).
// Severities come from scripts/docs/config.json. Exit codes: 0 ok, 1 findings at or above --fail-on (default error),
// 2 usage error.

import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DEFAULT_ROOT, clearExistsCache, findWorkspace, loadConfig, loadProjects, makeReporter, parseArgs, walk } from './lib/util.mjs';
import { parse } from './lib/md.mjs';
import { checkFormat } from './checks/format.mjs';
import { checkLinks } from './checks/links.mjs';
import { checkReferences } from './checks/references.mjs';
import { checkConsistency, loadProgress } from './checks/consistency.mjs';
import { checkOnboarding } from './checks/onboarding.mjs';

export const CHECKS = ['format', 'links', 'references', 'consistency', 'onboarding'];

export function loadDocs(root, config) {
  const docs = new Map();
  for (const rel of walk(root, { include: config.include, exclude: config.exclude })) {
    const text = readFileSync(join(root, rel), 'utf8').replace(/^﻿/, '');
    docs.set(rel, { text, md: parse(text) });
  }
  return docs;
}

export async function runValidation({ root = DEFAULT_ROOT, configFile, only = CHECKS, external = false, workspace, progress = false, progressFile } = {}) {
  clearExistsCache();
  const config = loadConfig(root, configFile);
  const docs = loadDocs(root, config);
  const report = makeReporter(config);
  const projects = loadProjects(root);
  const ws = findWorkspace(root, workspace);
  const ctx = { root, docs, config, report, projects, workspace: ws, opts: { external } };
  if (only.includes('format')) checkFormat(ctx);
  if (only.includes('links')) await checkLinks(ctx);
  if (only.includes('references')) checkReferences(ctx);
  if (only.includes('consistency')) checkConsistency({ ...ctx, progress: progress || progressFile ? loadProgress(root, ws, progressFile) : null });
  if (only.includes('onboarding')) checkOnboarding(ctx);
  const findings = report.findings.sort((a, b) => (a.file ?? '').localeCompare(b.file ?? '') || (a.line ?? 0) - (b.line ?? 0) || a.rule.localeCompare(b.rule));
  const counts = { error: 0, warn: 0, info: 0 };
  const byRule = {};
  for (const f of findings) { counts[f.severity]++; byRule[f.rule] = (byRule[f.rule] ?? 0) + 1; }
  return { files: docs.size, checks: only, counts, byRule, findings };
}

export function exitCodeFor(result, failOn = 'error') {
  if (result.counts.error > 0) return 1;
  return failOn === 'warn' && result.counts.warn > 0 ? 1 : 0;
}

function printText(result, quiet) {
  const by = new Map();
  for (const f of result.findings) {
    if (quiet && f.severity !== 'error') continue;
    const k = f.file ?? '(repository)';
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(f);
  }
  for (const [file, list] of by) {
    console.log(file);
    for (const f of list) console.log(`  ${f.severity.padEnd(5)} ${f.line ? `L${f.line}`.padEnd(6) : '      '} ${f.rule}: ${f.message}`);
  }
  console.log(`\n${result.files} files, checks: ${result.checks.join(', ')}`);
  console.log(`${result.counts.error} error(s), ${result.counts.warn} warning(s), ${result.counts.info} info`);
  const top = Object.entries(result.byRule).sort((a, b) => b[1] - a[1]);
  if (top.length) console.log(`by rule: ${top.map(([r, n]) => `${r}=${n}`).join(', ')}`);
}

function printGithub(result) {
  const level = { error: 'error', warn: 'warning', info: 'notice' };
  for (const f of result.findings) {
    const loc = f.file ? `file=${f.file}${f.line ? `,line=${f.line}` : ''},` : '';
    console.log(`::${level[f.severity]} ${loc}title=${f.rule}::${f.message.replace(/\r?\n/g, ' ')}`);
  }
}

async function main() {
  const { flags, opts } = parseArgs(process.argv.slice(2), ['only', 'format', 'fail-on', 'root', 'config', 'workspace', 'progress-file']);
  const only = opts.only ? opts.only.split(',').map((s) => s.trim()) : CHECKS;
  const bad = only.filter((c) => !CHECKS.includes(c));
  if (bad.length || (opts['fail-on'] && !['error', 'warn'].includes(opts['fail-on']))) {
    console.error(`usage: node scripts/docs/validate.mjs [--only ${CHECKS.join(',')}] [--external] [--json] [--format text|github] [--fail-on error|warn] [--root dir] [--config file] [--workspace dir]`);
    process.exitCode = 2;
    return;
  }
  const result = await runValidation({ root: opts.root ? resolve(opts.root) : DEFAULT_ROOT, configFile: opts.config, only, external: flags.has('external'), workspace: opts.workspace, progress: flags.has('progress'), progressFile: opts['progress-file'] });
  if (flags.has('json')) console.log(JSON.stringify(result, null, 2));
  else {
    if (opts.format === 'github') printGithub(result);
    printText(result, flags.has('quiet'));
  }
  process.exitCode = exitCodeFor(result, opts['fail-on']);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
