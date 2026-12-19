import test from 'node:test';
import assert from 'node:assert';
import { join } from 'node:path';
import { mkWorkspace, writeFiles, validate, rules } from './helpers.mjs';
import { freezeActive, loadConfig, makeReporter } from '../../scripts/docs/lib/util.mjs';
import { exitCodeFor } from '../../scripts/docs/validate.mjs';

const FREEZE = { active: true, since: '2026-12-12', rules: ['required-missing', 'project-profile-missing', 'onboarding-file-missing'] };

async function run(files, freeze, only = ['references', 'links', 'format']) {
  const ws = mkWorkspace();
  try {
    writeFiles(ws.dir, { 'scripts/docs/config.json': JSON.stringify({ freeze }) }, { raw: true });
    writeFiles(ws.dir, files);
    return await validate(ws.dir, { only, configFile: join(ws.dir, 'scripts/docs/config.json') });
  } finally { ws.cleanup(); }
}

test('freezeActive needs an explicit switch, a date and a rule list', () => {
  assert.equal(freezeActive({ freeze: FREEZE }), true);
  for (const freeze of [undefined, { ...FREEZE, active: false }, { ...FREEZE, active: 'true' }, { ...FREEZE, since: undefined }, { ...FREEZE, rules: [] }]) {
    assert.equal(freezeActive({ freeze }), false, JSON.stringify(freeze));
  }
});

test('the repository configuration records the owner-lifted freeze and limits it to absent-document rules', () => {
  const cfg = loadConfig(process.cwd());
  // Declared 2026-12-12, lifted by the owner 2026-12-19: absent required documents are errors again.
  assert.equal(freezeActive(cfg), false);
  assert.equal(cfg.freeze.active, false);
  assert.equal(cfg.freeze.liftedOn, '2026-12-19');
  assert.deepEqual([...cfg.freeze.rules].sort(), ['onboarding-file-missing', 'project-profile-missing', 'required-missing']);
  assert.equal(cfg.severity['required-missing'], 'error');
});

test('during a freeze absent documents are reported as tagged info, never dropped', async () => {
  const r = await run({}, FREEZE);
  const missing = rules(r, 'required-missing');
  assert.ok(missing.length > 0);
  assert.ok(missing.every((f) => f.severity === 'info' && f.frozen === true && f.message.startsWith('[documentation freeze since 2026-12-12]')));
  assert.equal(exitCodeFor(r, 'error'), 0);
});

test('without a freeze absent required documents are errors again', async () => {
  const r = await run({}, { ...FREEZE, active: false });
  assert.ok(rules(r, 'required-missing').every((f) => f.severity === 'error' && !f.frozen));
  assert.equal(exitCodeFor(r, 'error'), 1);
});

test('the freeze never hides a broken link in a document that exists', async () => {
  const r = await run({ 'README.md': '# R\n\nSee [missing](does-not-exist.md).\n' }, FREEZE);
  const broken = rules(r, 'link-broken');
  assert.ok(broken.length === 1 && broken[0].severity === 'error' && !broken[0].frozen);
  assert.equal(exitCodeFor(r, 'error'), 1);
});

test('a rule outside the freeze list keeps its configured severity', () => {
  const rep = makeReporter({ severity: { 'link-broken': 'error', 'required-missing': 'error' }, freeze: FREEZE });
  rep.add('link-broken', 'a.md', 1, 'x');
  rep.add('required-missing', 'b.md', null, 'y');
  assert.deepEqual(rep.findings.map((f) => `${f.rule}:${f.severity}`), ['link-broken:error', 'required-missing:info']);
});
