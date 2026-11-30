// Test helpers. Every fixture file is TEMPORARY / TEST DATA created in the OS temp directory and removed afterwards.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { runValidation } from '../../scripts/docs/validate.mjs';

export const LABEL = '<!-- TEMPORARY / TEST DATA -->';

export function mkWorkspace() {
  const dir = mkdtempSync(join(tmpdir(), 'asaa-docs-test-'));
  return { dir, cleanup: () => rmSync(dir, { recursive: true, force: true }) };
}

// files: { 'path.md': 'content' }. Markdown files get the TEST DATA label unless raw (content starts with --- or opts.raw).
export function writeFiles(root, files, { raw = false } = {}) {
  for (const [rel, content] of Object.entries(files)) {
    const full = join(root, rel);
    mkdirSync(dirname(full), { recursive: true });
    const labelled = rel.endsWith('.md') && !raw && !content.startsWith('---') ? `${LABEL}\n${content}` : content;
    writeFileSync(full, labelled);
  }
}

export function gitInit(root, { commit = true, message = 'test: initial (TEMPORARY / TEST DATA)' } = {}) {
  const run = (...a) => execFileSync('git', a, { cwd: root, stdio: 'ignore' });
  run('init', '-q', '-b', 'new');
  run('config', 'user.email', 'test@example.invalid');
  run('config', 'user.name', 'Test Data');
  run('config', 'commit.gpgsign', 'false');
  if (commit) { run('add', '-A'); run('commit', '-q', '-m', message); run('update-ref', 'refs/remotes/origin/new', 'HEAD'); }
  return run;
}

export async function validate(root, extra = {}) {
  return runValidation({ root, workspace: join(root, '..', 'no-such-workspace'), ...extra });
}
export const rules = (result, rule) => result.findings.filter((f) => f.rule === rule);
