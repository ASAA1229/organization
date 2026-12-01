// Fresh-environment setup validation.
//
//   node scripts/docs/validate-setup.mjs [--run] [--json] [--root <dir>] [--workspace <dir>] [--only-repo <name>]
//
// Finds fenced blocks marked ```powershell setup or ```bash setup (optional attribute repo=<Repo>) in the onboarding
// docs and statically checks that every referenced script, npm script and file exists in the target repository
// (sibling clone; skipped when absent). --run additionally executes the commands in a temporary clone: opt-in, never
// the default, and commands that publish, delete or pipe downloads into a shell are refused.
// Exit codes: 0 ok, 1 findings with errors, 2 usage error.

import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DEFAULT_ROOT, existsExact, findWorkspace, git, loadConfig, loadProjects, makeReporter, matchesAny, parseArgs, walk } from './lib/util.mjs';
import { analyzeCommand, parseSetupBlocks } from './lib/setup-parse.mjs';

export const DENY = /\b(rm\s+(-[a-z]*r[a-z]*|--recursive)|Remove-Item|sudo|git\s+push|npm\s+publish|mkfs|format-volume|Invoke-Expression|iex)\b|(curl|wget|iwr|Invoke-WebRequest)[^|]*\|\s*(ba)?sh|\|\s*iex/i;

export function resolveRepo(name, projects, workspace) {
  const key = String(name).toLowerCase().replace(/^.*\//, '').replace(/\.git$/, '');
  const p = projects.find((x) => [x.id, x.name, x.repository.localDir, x.repository.slug.split('/')[1]].some((s) => s.toLowerCase() === key));
  return p ? { project: p, dir: join(workspace, p.repository.localDir) } : null;
}

export function collectBlocks(root, config) {
  const files = walk(root, { include: ['**/*.md'], exclude: config.exclude }).filter((f) => matchesAny(f, (config.setup.docs ?? []).flatMap((d) => [`${d}/**`, d])));
  return files.flatMap((file) => parseSetupBlocks(readFileSync(join(root, file), 'utf8')).map((b) => ({ ...b, file })));
}

export function staticCheck({ blocks, config, projects, workspace, root, report, onlyRepo }) {
  for (const b of blocks) {
    let repoName = b.attrs.repo ?? config.setup.defaultRepo;
    let repo = repoName === 'organization' || repoName.toLowerCase() === 'organization' ? { project: projects.find((p) => p.id === 'organization'), dir: root } : resolveRepo(repoName, projects, workspace);
    if (b.unclosed) report.add('setup-reference-missing', b.file, b.line, 'setup block is never closed');
    if (!repo) { report.add('setup-repo-unknown', b.file, b.line, `setup block targets unknown repository "${repoName}"`); continue; }
    if (onlyRepo && repo.project?.id !== onlyRepo.toLowerCase()) continue;
    let cwd = repo.dir;
    const noted = new Set();
    for (const c of b.commands) {
      for (const ref of analyzeCommand(c.text)) {
        if (ref.kind === 'clone') {
          const r = resolveRepo(ref.value, projects, workspace);
          if (!r) report.add('setup-repo-unknown', b.file, c.line, `git clone target "${ref.value}" is not a registered repository`);
          else { repo = r; cwd = r.dir; }
          continue;
        }
        if (ref.kind === 'cd') {
          const r = resolveRepo(ref.value, projects, workspace);
          if (r && /^[.\\/]*[\w.-]+$/.test(ref.value)) { repo = r; cwd = r.dir; } else if (ref.value && existsSync(cwd)) cwd = resolve(cwd, ref.value);
          continue;
        }
        if (!existsSync(cwd)) {
          if (!noted.has(cwd)) { report.add('setup-skipped', b.file, c.line, `references into ${repo.project?.repository.localDir ?? repoName} not checked: no sibling clone at ${cwd}`); noted.add(cwd); }
          continue;
        }
        const where = `${repo.project?.name ?? repoName}`;
        if (ref.kind === 'file' && !existsExact(resolve(cwd, ref.value.replace(/\\/g, '/')))) report.add('setup-reference-missing', b.file, c.line, `"${c.text}": ${ref.value} does not exist in ${where}`);
        if (ref.kind === 'package-json' && !existsSync(join(cwd, 'package.json'))) report.add('setup-reference-missing', b.file, c.line, `"${c.text}": ${where} has no package.json`);
        if (ref.kind === 'npm-script') {
          const pkg = join(cwd, 'package.json');
          if (!existsSync(pkg)) report.add('setup-reference-missing', b.file, c.line, `"${c.text}": ${where} has no package.json`);
          else if (!JSON.parse(readFileSync(pkg, 'utf8')).scripts?.[ref.value]) report.add('setup-reference-missing', b.file, c.line, `"${c.text}": npm script "${ref.value}" is not defined in ${where}`);
        }
      }
    }
  }
}

export function runBlocks({ blocks, config, projects, workspace, root, report }) {
  const timeout = config.setup.runTimeoutMs ?? 120000;
  for (const b of blocks) {
    const name = b.attrs.repo ?? config.setup.defaultRepo;
    const repo = name.toLowerCase() === 'organization' ? { dir: root } : resolveRepo(name, projects, workspace);
    if (!repo || !existsSync(repo.dir)) { report.add('setup-skipped', b.file, b.line, `not run: no clone of ${name}`); continue; }
    const tmp = mkdtempSync(join(tmpdir(), 'asaa-setup-'));
    try {
      const dest = join(tmp, 'clone');
      const branch = git(repo.dir, ['rev-parse', '--verify', '--quiet', 'refs/remotes/origin/new']) ? 'origin/new' : 'HEAD';
      execFileSync('git', ['clone', '--quiet', '--no-checkout', repo.dir, dest], { stdio: 'ignore' });
      execFileSync('git', ['checkout', '--quiet', '--detach', git(repo.dir, ['rev-parse', branch]).trim()], { cwd: dest, stdio: 'ignore' });
      let cwd = dest;
      for (const c of b.commands) {
        const refs = analyzeCommand(c.text);
        if (refs.some((r) => r.kind === 'clone')) continue; // the temporary clone stands in for the clone step
        const cd = refs.find((r) => r.kind === 'cd');
        if (cd) { const next = resolve(cwd, cd.value); if (next.startsWith(dest) && existsSync(next)) cwd = next; continue; }
        if (DENY.test(c.text)) { report.add('setup-skipped', b.file, c.line, `refused to run "${c.text}" (destructive or remote-code pattern)`); continue; }
        const [bin, args] = b.shell === 'bash' ? ['bash', ['-c', c.text]] : [process.platform === 'win32' ? 'powershell' : 'pwsh', ['-NoProfile', '-NonInteractive', '-Command', c.text]];
        const r = spawnSync(bin, args, { cwd, encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'pipe'] });
        if (r.error?.code === 'ENOENT') { report.add('setup-skipped', b.file, c.line, `shell ${bin} not available`); break; }
        if (r.status !== 0) { report.add('setup-run-failed', b.file, c.line, `"${c.text}" exited ${r.status ?? r.signal}: ${(r.stderr || r.stdout || '').trim().split('\n').slice(-3).join(' | ')}`); break; }
      }
    } finally { rmSync(tmp, { recursive: true, force: true }); }
  }
}

export function validateSetup({ root = DEFAULT_ROOT, workspace, run = false, onlyRepo } = {}) {
  const config = loadConfig(root);
  config.severity = { 'setup-reference-missing': 'warn', 'setup-repo-unknown': 'warn', 'setup-skipped': 'info', 'setup-no-blocks': 'info', 'setup-run-failed': 'error', ...config.severity };
  const report = makeReporter(config);
  const projects = loadProjects(root);
  const ws = findWorkspace(root, workspace);
  const blocks = collectBlocks(root, config);
  if (!blocks.length) report.add('setup-no-blocks', null, null, 'no ```powershell setup / ```bash setup blocks found in the onboarding docs');
  staticCheck({ blocks, config, projects, workspace: ws, root, report, onlyRepo });
  if (run) runBlocks({ blocks, config, projects, workspace: ws, root, report });
  return { blocks: blocks.length, commands: blocks.reduce((n, b) => n + b.commands.length, 0), findings: report.findings };
}

function main() {
  const { flags, opts } = parseArgs(process.argv.slice(2), ['root', 'workspace', 'only-repo']);
  const r = validateSetup({ root: opts.root ? resolve(opts.root) : DEFAULT_ROOT, workspace: opts.workspace, run: flags.has('run'), onlyRepo: opts['only-repo'] });
  if (flags.has('json')) console.log(JSON.stringify(r, null, 2));
  else {
    for (const f of r.findings) console.log(`${f.severity.padEnd(5)} ${f.file ?? ''}${f.line ? `:${f.line}` : ''} ${f.rule}: ${f.message}`);
    console.log(`${r.blocks} setup block(s), ${r.commands} command(s), ${r.findings.filter((f) => f.severity === 'error').length} error(s), ${r.findings.filter((f) => f.severity === 'warn').length} warning(s)${flags.has('run') ? ' (executed in a temporary clone)' : ' (static)'}`);
  }
  process.exitCode = r.findings.some((f) => f.severity === 'error') ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
