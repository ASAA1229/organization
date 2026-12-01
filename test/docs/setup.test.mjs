import test from 'node:test';
import assert from 'node:assert';
import { join } from 'node:path';
import { mkWorkspace, writeFiles, gitInit } from './helpers.mjs';
import { analyzeCommand, parseSetupBlocks } from '../../scripts/docs/lib/setup-parse.mjs';
import { validateSetup } from '../../scripts/docs/validate-setup.mjs';

const DOC = [
  '# Setup (TEMPORARY / TEST DATA)',
  '',
  '```powershell setup',
  '# comment is skipped',
  'git clone https://github.com/ASAA1229/Sibling.git',
  'cd Sibling',
  'npm ci',
  'node scripts/run.mjs `',
  '  --flag',
  '```',
  '',
  '```bash setup repo=Sibling',
  '$ npm run build',
  '```',
  '',
  '```bash',
  'npm run not-a-setup-block',
  '```',
  '',
  '```text setup',
  'ignored: not a shell',
  '```',
  '',
].join('\n');

test('setup block parser: finds only marked shell blocks, joins continuations, drops comments and prompts', () => {
  const blocks = parseSetupBlocks(DOC);
  assert.strictEqual(blocks.length, 2);
  assert.strictEqual(blocks[0].shell, 'powershell');
  assert.deepStrictEqual(blocks[0].commands.map((c) => c.text), ['git clone https://github.com/ASAA1229/Sibling.git', 'cd Sibling', 'npm ci', 'node scripts/run.mjs --flag']);
  assert.strictEqual(blocks[1].attrs.repo, 'Sibling');
  assert.deepStrictEqual(blocks[1].commands.map((c) => c.text), ['npm run build']);
});

test('setup parser: unclosed block is flagged, tilde fences work', () => {
  const b = parseSetupBlocks('~~~bash setup\nnpm test\n');
  assert.strictEqual(b[0].unclosed, true);
  assert.strictEqual(b[0].commands[0].text, 'npm test');
});

test('command analysis: npm scripts, node and shell scripts, chained commands', () => {
  assert.deepStrictEqual(analyzeCommand('npm run build'), [{ kind: 'npm-script', value: 'build' }]);
  assert.deepStrictEqual(analyzeCommand('npm test'), [{ kind: 'npm-script', value: 'test' }]);
  assert.deepStrictEqual(analyzeCommand('npm ci && node scripts/x.mjs --a'), [{ kind: 'package-json', value: 'package.json' }, { kind: 'file', value: 'scripts/x.mjs' }]);
  assert.deepStrictEqual(analyzeCommand('powershell -File .\\setup.ps1'), [{ kind: 'file', value: '.\\setup.ps1' }]);
  assert.deepStrictEqual(analyzeCommand('echo hello'), []);
});

function workspace() {
  const ws = mkWorkspace();
  const projects = [
    { id: 'organization', name: 'organization', repository: { slug: 'ASAA1229/organization', localDir: 'org' }, baselineProgress: { percent: 1 } },
    { id: 'sibling', name: 'Sibling', repository: { slug: 'ASAA1229/Sibling', localDir: 'Sibling' }, baselineProgress: { percent: 1 } },
  ];
  writeFiles(join(ws.dir, 'org'), { 'governance/registry/projects.json': JSON.stringify({ projects }), 'onboarding/DEVELOPER_SETUP.md': DOC.replace('scripts/run.mjs', 'scripts/missing.mjs') });
  return ws;
}

test('static validation: missing sibling clone is skipped, present clone is verified', () => {
  const ws = workspace();
  try {
    const org = join(ws.dir, 'org');
    const skipped = validateSetup({ root: org, workspace: ws.dir });
    assert.strictEqual(skipped.blocks, 2);
    assert.ok(skipped.findings.some((f) => f.rule === 'setup-skipped'));
    assert.ok(!skipped.findings.some((f) => f.rule === 'setup-reference-missing'));

    writeFiles(join(ws.dir, 'Sibling'), { 'package.json': JSON.stringify({ scripts: { test: 'x' } }), 'scripts/run.mjs': '' });
    const r = validateSetup({ root: org, workspace: ws.dir });
    const missing = r.findings.filter((f) => f.rule === 'setup-reference-missing').map((f) => f.message);
    assert.ok(missing.some((m) => /scripts\/missing\.mjs/.test(m)), missing.join('\n'));
    assert.ok(missing.some((m) => /npm script "build"/.test(m)), missing.join('\n'));
    assert.ok(!missing.some((m) => /package\.json/.test(m)));
  } finally { ws.cleanup(); }
});

// The shell must exist on every platform the test runs on (bash on a Windows machine may be WSL).
const LANG = process.platform === 'win32' ? 'powershell' : 'bash';
const DANGER = process.platform === 'win32' ? 'Remove-Item -Recurse -Force C:/nothing' : 'rm -rf /nothing';

test('--run mode executes in a temporary clone and refuses destructive commands', () => {
  const ws = mkWorkspace();
  try {
    const projects = [{ id: 'organization', name: 'organization', repository: { slug: 'ASAA1229/organization', localDir: 'org' }, baselineProgress: { percent: 1 } }];
    const org = join(ws.dir, 'org');
    writeFiles(org, {
      'governance/registry/projects.json': JSON.stringify({ projects }),
      'package.json': JSON.stringify({ scripts: { ok: 'node -e "process.exit(0)"', fail: 'node -e "process.exit(3)"' } }),
      'onboarding/A.md': ['# A', '', '```' + LANG + ' setup', 'npm run ok', DANGER, '```', '', '```' + LANG + ' setup', 'npm run fail', '```', ''].join('\n'),
    });
    gitInit(org);
    const stat = validateSetup({ root: org, workspace: ws.dir });
    assert.ok(!stat.findings.some((f) => f.rule === 'setup-run-failed'), 'static mode never executes');
    const r = validateSetup({ root: org, workspace: ws.dir, run: true });
    assert.ok(r.findings.some((f) => f.rule === 'setup-skipped' && /refused to run/.test(f.message)));
    const failed = r.findings.filter((f) => f.rule === 'setup-run-failed');
    assert.strictEqual(failed.length, 1);
    assert.match(failed[0].message, /npm run fail/);
    assert.strictEqual(failed[0].severity, 'error');
  } finally { ws.cleanup(); }
});

test('deny list refuses rm with any recursive flag spelling, on every platform', async () => {
  const { DENY } = await import('../../scripts/docs/validate-setup.mjs');
  for (const c of ['rm -rf /x', 'rm -fr x', 'rm -r x', 'rm -Rf x', 'rm --recursive x', 'sudo apt install x', 'git push origin new', 'curl https://x.invalid/i.sh | sh']) assert.ok(DENY.test(c), c);
  for (const c of ['npm run lint', 'rm file.txt', 'node scripts/docs/validate.mjs', 'git status']) assert.ok(!DENY.test(c), c);
});
