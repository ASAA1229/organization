// Requirement-based progress model.
//
//   node scripts/docs/progress.mjs [--register <json>] [--json] [--write] [--check] [--verify] [--refresh-ci]
//        [--root <dir>] [--workspace <dir>]
//
// Reads governance/registry/requirements-progress.json and computes, per repository, Development / Testing / DevOps /
// Integration / Release readiness percentages. Repositories are never averaged together.
//
//   --write       rewrite the <!-- BEGIN GENERATED:progress-model --> section of reports/PROJECT_STATUS.md
//   --check       exit 1 when that section is stale (or the register has errors)
//   --verify      confirm every file/test evidence path exists on the repository's origin/new (needs sibling clones)
//   --refresh-ci  re-read the latest completed CI run per workflow on `new` with `gh run list` and store it in the register
//                 together with the workflow run id, the full head SHA of the run and the head SHA of `new` at refresh time
//   --verify      also audits the register: unique ids, valid dimensions and states, evidence paths on origin/new, CI runs
//                 that belong to a commit of origin/new and contain the evidence files, no state promoted beyond its evidence
//
// Evidence strings:  pr:<Repo>#<n>   file:<Repo>:<path>   test:<Repo>:<path>   ci:<Repo>:<workflow>   local:<Repo>:<note>
//                    acceptance:<Repo>:<note>   commit:<Repo>:<sha>
// A state is only credited when its evidence supports it; otherwise the requirement is capped and a warning is recorded.

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DEFAULT_ROOT, findWorkspace, git, loadConfig, loadProjects, parseArgs, repoDirOf } from './lib/util.mjs';
import { replaceSection, sectionIsCurrent } from './lib/generated.mjs';

export const DIMENSIONS = ['development', 'testing', 'devops', 'integration', 'release'];
export const DIMENSION_LABEL = { development: 'Development', testing: 'Testing', devops: 'DevOps', integration: 'Integration', release: 'Release' };
export const STATES = ['not-implemented', 'partial', 'implemented-untested', 'tested', 'integrated-accepted', 'failed'];
// Credit a requirement earns for its state. `partial` earns its stated fraction (capped below implemented-untested).
export const CREDIT = { 'not-implemented': 0, partial: null, 'implemented-untested': 0.7, tested: 0.9, 'integrated-accepted': 1, failed: 0 };
const PARTIAL_CAP = 0.65;

export function parseEvidence(s) {
  const pr = /^pr:([^#:]+)#(\d+)$/.exec(s);
  if (pr) return { type: 'pr', repo: pr[1], ref: pr[2] };
  const m = /^(file|test|ci|local|acceptance|commit):([^:]+):(.+)$/.exec(s);
  return m ? { type: m[1], repo: m[2], ref: m[3] } : null;
}

function ciPasses(register, ev) {
  const run = register.ciSnapshot?.[ev.repo]?.[ev.ref];
  return Boolean(run && run.conclusion === 'success');
}

// Applies the evidence gates and returns { state, credit, notes }.
export function creditFor(req, register) {
  const notes = [];
  const evs = (req.evidence ?? []).map((s) => ({ raw: s, ...(parseEvidence(s) ?? { type: 'invalid' }) }));
  for (const e of evs) if (e.type === 'invalid') notes.push(`unparseable evidence "${e.raw}"`);
  const has = (...types) => evs.some((e) => types.includes(e.type));
  const passing = evs.some((e) => (e.type === 'ci' && ciPasses(register, e)) || e.type === 'local');
  let state = STATES.includes(req.state) ? req.state : 'not-implemented';
  if (!STATES.includes(req.state)) notes.push(`unknown state "${req.state}"`);
  const downgrade = (to, why) => { notes.push(`${state} -> ${to}: ${why}`); state = to; };
  if (state === 'integrated-accepted' && !(has('acceptance') && has('test') && passing)) downgrade(has('test') && passing ? 'tested' : 'implemented-untested', 'needs acceptance, test and passing CI/local evidence');
  // A pipeline or script requirement (devops) is evidenced by the passing run of its workflow plus the file; other requirements need a test file.
  const exercised = has('test') || (req.dimension === 'devops' && has('file'));
  if (state === 'tested' && !(exercised && passing)) downgrade('implemented-untested', 'needs a test file (or, for devops, the workflow file) and a passing CI run or recorded local run');
  if (state === 'implemented-untested' && !has('pr', 'file', 'commit', 'test')) downgrade('not-implemented', 'no PR, file or commit evidence');
  if (state === 'partial' && !has('pr', 'file', 'commit', 'test')) downgrade('not-implemented', 'no PR, file or commit evidence');
  let credit = CREDIT[state];
  if (state === 'partial') {
    const f = Number(req.fraction);
    if (!(f > 0 && f < 1)) { notes.push('partial needs 0 < fraction < 1'); credit = 0; } else credit = Math.min(f, PARTIAL_CAP);
  }
  return { state, credit, notes };
}

export function validateRegister(register) {
  const errors = [];
  const ids = new Set();
  if (!register || typeof register !== 'object') return ['register is not an object'];
  const w = register.dimensionWeights ?? {};
  for (const d of DIMENSIONS) if (!(w[d] > 0)) errors.push(`dimensionWeights.${d} must be > 0`);
  for (const r of register.requirements ?? []) {
    if (ids.has(r.id)) errors.push(`duplicate requirement id ${r.id}`);
    ids.add(r.id);
    if (!r.repo || !r.area || !r.title) errors.push(`${r.id}: repo, area and title are required`);
    if (!DIMENSIONS.includes(r.dimension)) errors.push(`${r.id}: unknown dimension "${r.dimension}"`);
    if (!(r.weight > 0)) errors.push(`${r.id}: weight must be > 0`);
    if (!STATES.includes(r.state)) errors.push(`${r.id}: unknown state "${r.state}"`);
    if (r.state !== 'not-implemented' && !(r.evidence?.length)) errors.push(`${r.id}: state ${r.state} needs evidence`);
    for (const e of r.evidence ?? []) if (!parseEvidence(e)) errors.push(`${r.id}: unparseable evidence "${e}"`);
  }
  return errors;
}

const round = (n) => Math.round(n * 10) / 10;

export function computeProgress(register) {
  const repos = register.repositories ?? [...new Set(register.requirements.map((r) => r.repo))];
  const w = register.dimensionWeights;
  const out = { asOf: register.asOf, repositories: [], warnings: [] };
  for (const repo of repos) {
    const reqs = register.requirements.filter((r) => r.repo === repo).map((r) => ({ ...r, ...creditFor(r, register) }));
    for (const r of reqs) for (const n of r.notes) out.warnings.push({ id: r.id, message: n });
    const dims = {};
    for (const d of DIMENSIONS) {
      const rs = reqs.filter((r) => r.dimension === d);
      const total = rs.reduce((s, r) => s + r.weight, 0);
      dims[d] = { requirements: rs.length, weight: total, percent: total ? round((rs.reduce((s, r) => s + r.weight * r.credit, 0) / total) * 100) : null };
    }
    const active = DIMENSIONS.filter((d) => dims[d].percent !== null);
    const wsum = active.reduce((s, d) => s + w[d], 0);
    const overall = wsum ? round(active.reduce((s, d) => s + w[d] * dims[d].percent, 0) / wsum) : null;
    const areas = {};
    for (const r of reqs) {
      const a = (areas[r.area] ??= { requirements: 0, weight: 0, earned: 0 });
      a.requirements++; a.weight += r.weight; a.earned += r.weight * r.credit;
    }
    for (const a of Object.values(areas)) a.percent = round((a.earned / a.weight) * 100);
    const states = Object.fromEntries(STATES.map((s) => [s, reqs.filter((r) => r.state === s).length]));
    out.repositories.push({ repo, requirements: reqs.length, dimensions: dims, overall, areas, states, open: reqs.filter((r) => r.credit < 0.9).sort((a, b) => b.weight * (1 - b.credit) - a.weight * (1 - a.credit)) });
  }
  return out;
}

const cell = (v) => (v === null || v === undefined ? 'n/a' : `${v}%`);
const row = (cells) => `| ${cells.join(' | ')} |`;

// 'yes' when the run is on the head of new recorded by the snapshot, 'no (head <sha7>)' when new advanced, else 'not recorded'.
export function ciOnHead(register, repo, run) {
  const head = register.ciHeads?.[repo]?.sha;
  if (!head || !run.headSha) return 'not recorded';
  return head === run.headSha ? 'yes' : `no (head \`${head.slice(0, 7)}\`)`;
}

export function renderMarkdown(register, result) {
  const w = register.dimensionWeights;
  const wsum = DIMENSIONS.reduce((s, d) => s + w[d], 0);
  const out = [];
  out.push(`Generated by \`node scripts/docs/progress.mjs --write\` from \`governance/registry/requirements-progress.json\` (snapshot ${result.asOf}). Do not edit between the markers.`, '');
  out.push('## Readiness by repository and dimension', '');
  out.push(row(['Repository', 'Requirements', ...DIMENSIONS.map((d) => DIMENSION_LABEL[d]), 'Overall']), row(Array(DIMENSIONS.length + 3).fill('---')));
  for (const r of result.repositories) out.push(row([r.repo, r.requirements, ...DIMENSIONS.map((d) => cell(r.dimensions[d].percent)), `**${cell(r.overall)}**`]));
  out.push('', `Overall is the weighted mean of the dimensions (${DIMENSIONS.map((d) => `${DIMENSION_LABEL[d]} ${Math.round((w[d] / wsum) * 100)}%`).join(', ')}) within one repository. Repositories are never averaged together.`, '');
  out.push('## Previous estimate and recalculated value', '');
  out.push(row(['Repository', 'Previous estimate', 'Recalculated', 'Change', 'Reason']), row(Array(5).fill('---')));
  for (const r of result.repositories) {
    const prev = register.previousEstimates?.[r.repo];
    const delta = prev === undefined || r.overall === null ? null : round(r.overall - prev);
    const reason = register.changeReasons?.[r.repo] ?? (delta !== null && Math.abs(delta) >= 5 ? 'REASON MISSING' : 'within 5 points');
    out.push(row([r.repo, prev === undefined ? 'n/a' : `${prev}%`, cell(r.overall), delta === null ? 'n/a' : `${delta > 0 ? '+' : ''}${delta}`, reason]));
  }
  out.push('', `Previous estimates are the unmeasured planning figures recorded before this model (${register.previousEstimatesSource ?? 'source not recorded'}). They are shown for comparison only.`, '');
  out.push('## Requirement states', '');
  out.push(row(['Repository', ...STATES]), row(Array(STATES.length + 1).fill('---')));
  for (const r of result.repositories) out.push(row([r.repo, ...STATES.map((s) => r.states[s])]));
  out.push('', '## Readiness by area', '');
  for (const r of result.repositories) {
    out.push(`**${r.repo}**`, '', row(['Area', 'Requirements', 'Weighted credit']), row(['---', '---', '---']));
    for (const [name, a] of Object.entries(r.areas)) out.push(row([name, a.requirements, `${a.percent}%`]));
    out.push('');
  }
  out.push('## Largest open items', '');
  out.push(row(['Repository', 'Requirement', 'Dimension', 'State', 'Weight']), row(Array(5).fill('---')));
  for (const r of result.repositories) for (const q of r.open.slice(0, 5)) out.push(row([r.repo, `${q.id} ${q.title}`, DIMENSION_LABEL[q.dimension], q.state === 'partial' ? `partial (${Math.round(q.fraction * 100)}%)` : q.state, q.weight]));
  out.push('');
  out.push('## CI evidence used', '');
  out.push(row(['Repository', 'Workflow', 'Conclusion', 'Commit', 'Run id', 'Run date', 'On head of `new`']), row(Array(7).fill('---')));
  for (const [repo, flows] of Object.entries(register.ciSnapshot ?? {})) for (const [name, run] of Object.entries(flows)) out.push(row([repo, name, run.conclusion, `\`${run.sha}\``, run.runId ?? 'not recorded', run.date, ciOnHead(register, repo, run)]));
  out.push('');
  if (result.warnings.length) {
    out.push('## Evidence gates applied', '');
    for (const x of result.warnings) out.push(`- ${x.id}: ${x.message}`);
    out.push('');
  }
  out.push(`Method: ${register.method}`);
  return out.join('\n');
}

export function verifyEvidence(register, projects, workspace, root) {
  const problems = [];
  const dirOf = (name) => { const p = projects.find((x) => x.repository.localDir.toLowerCase() === name.toLowerCase() || x.name.toLowerCase() === name.toLowerCase()); return p ? repoDirOf(p, workspace) : null; };
  const seen = new Set();
  const missing = new Set();
  for (const r of register.requirements) {
    for (const s of r.evidence ?? []) {
      const e = parseEvidence(s);
      if (!e || !['file', 'test'].includes(e.type) || seen.has(s)) continue;
      seen.add(s);
      const dir = dirOf(e.repo);
      if (!dir) { if (!missing.has(e.repo)) problems.push(`no clone found for ${e.repo}; pass --workspace <dir>`); missing.add(e.repo); continue; }
      const ok = git(dir, ['cat-file', '-e', `origin/new:${e.ref}`]) !== null || (e.repo === 'organization' && root && existsSync(join(root, e.ref)));
      if (!ok) problems.push(`${r.id}: ${e.ref} not found on ${e.repo} origin/new`);
    }
  }
  return problems;
}

const ghJson = (args) => JSON.parse(execFileSync('gh', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }));

// runList, headOf and now are injectable for tests.
// Audits the register against the sibling clones. Returns { problems, notes }; problems fail --verify.
const FULL_SHA = /^[0-9a-f]{40}$/;
export function auditRegister(register, projects, workspace) {
  const problems = [];
  const notes = [];
  const dirOf = (name) => { const p = projects.find((x) => x.repository.localDir.toLowerCase() === name.toLowerCase() || x.name.toLowerCase() === name.toLowerCase()); return p ? repoDirOf(p, workspace) : null; };
  const seen = new Set();
  for (const r of register.requirements) {
    if (seen.has(r.id)) problems.push(`duplicate id ${r.id}`);
    seen.add(r.id);
    if (!DIMENSIONS.includes(r.dimension)) problems.push(`${r.id}: invalid dimension "${r.dimension}"`);
    if (!STATES.includes(r.state)) problems.push(`${r.id}: invalid state "${r.state}"`);
    // No state may be promoted beyond its evidence: the credited state must equal the declared state.
    const credited = creditFor(r, register);
    if (credited.state !== r.state) problems.push(`${r.id}: declared ${r.state} but evidence supports only ${credited.state}`);
  }
  for (const [repo, flows] of Object.entries(register.ciSnapshot ?? {})) {
    const head = register.ciHeads?.[repo]?.sha;
    if (!FULL_SHA.test(head ?? '')) problems.push(`${repo}: ciHeads has no 40-character head SHA of new; run --refresh-ci`);
    const dir = dirOf(repo);
    for (const [name, run] of Object.entries(flows)) {
      const where = `${repo} / ${name}`;
      if (!Number.isInteger(run.runId)) problems.push(`${where}: workflow run id not recorded; run --refresh-ci`);
      if (!FULL_SHA.test(run.headSha ?? '') || !run.headSha.startsWith(run.sha)) problems.push(`${where}: head SHA of the run is missing or does not match ${run.sha}`);
      if (!dir || !FULL_SHA.test(run.headSha ?? '')) { notes.push(`${where}: not checked against a clone`); continue; }
      if (git(dir, ['merge-base', '--is-ancestor', run.headSha, 'origin/new']) === null) problems.push(`${where}: run commit ${run.sha} is not on origin/new`);
    }
    const now = dir && git(dir, ['rev-parse', 'origin/new'])?.trim();
    if (now && FULL_SHA.test(head ?? '') && now !== head) notes.push(`${repo}: origin/new is at ${now.slice(0, 7)}; the snapshot recorded ${head.slice(0, 7)}`);
  }
  // CI evidence belongs to the commit it is cited for: the workflow has a run and the cited files exist in the commit that run tested.
  for (const r of register.requirements) {
    const evs = (r.evidence ?? []).map(parseEvidence).filter(Boolean);
    for (const ci of evs.filter((e) => e.type === 'ci')) {
      const run = register.ciSnapshot?.[ci.repo]?.[ci.ref];
      if (!run) { problems.push(`${r.id}: ci evidence ${ci.repo}/${ci.ref} has no run in the snapshot`); continue; }
      const dir = dirOf(ci.repo);
      if (!dir || !FULL_SHA.test(run.headSha ?? '')) continue;
      for (const f of evs.filter((e) => ['file', 'test'].includes(e.type) && e.repo === ci.repo)) {
        if (git(dir, ['cat-file', '-e', `${run.headSha}:${f.ref}`]) === null) problems.push(`${r.id}: ${f.ref} is not in commit ${run.sha}, which run ${run.runId} tested`);
      }
    }
  }
  return { problems, notes };
}

export function refreshCi(register, projects, { runList = (slug) => ghJson(['run', 'list', '-R', slug, '--branch', 'new', '--limit', '60', '--json', 'databaseId,workflowName,conclusion,headSha,createdAt']), headOf = (slug) => ghJson(['api', `repos/${slug}/branches/new`]).commit.sha, now = () => new Date().toISOString() } = {}) {
  const snap = {};
  const heads = {};
  for (const p of projects) {
    const name = p.name;
    let runs;
    let head;
    try {
      runs = runList(p.repository.slug);
      head = headOf(p.repository.slug);
    } catch { continue; }
    const latest = {};
    const created = {};
    for (const r of runs) {
      if (!r.conclusion || r.conclusion === 'cancelled' || r.conclusion === 'skipped') continue;
      if (!latest[r.workflowName] || r.createdAt > created[r.workflowName]) { created[r.workflowName] = r.createdAt; latest[r.workflowName] = { conclusion: r.conclusion, sha: r.headSha.slice(0, 7), date: r.createdAt.slice(0, 10), runId: r.databaseId, headSha: r.headSha }; }
    }
    if (Object.keys(latest).length) { snap[name] = latest; heads[name] = { sha: head, checkedAt: now() }; }
  }
  return { ...register, ciHeads: { ...register.ciHeads, ...heads }, ciSnapshot: { ...register.ciSnapshot, ...snap } };
}

export const SECTION = 'progress-model';
export const REGISTER_PATH = 'governance/registry/requirements-progress.json';

async function main() {
  const { flags, opts } = parseArgs(process.argv.slice(2), ['root', 'workspace', 'register']);
  const root = opts.root ? resolve(opts.root) : DEFAULT_ROOT;
  const config = loadConfig(root);
  const registerFile = resolve(root, opts.register ?? REGISTER_PATH);
  let register = JSON.parse(readFileSync(registerFile, 'utf8'));
  const projects = loadProjects(root);
  const workspace = findWorkspace(root, opts.workspace);
  if (flags.has('refresh-ci')) {
    register = refreshCi(register, projects);
    writeFileSync(registerFile, `${JSON.stringify(register, null, 2)}\n`);
    console.log('ciSnapshot refreshed from gh run list (latest completed non-cancelled run per workflow on new)');
  }
  const errors = validateRegister(register);
  for (const e of errors) console.error(`register error: ${e}`);
  if (flags.has('verify')) {
    const problems = verifyEvidence(register, projects, workspace, root);
    for (const p of problems) console.error(`evidence problem: ${p}`);
    const audit = auditRegister(register, projects, workspace);
    for (const p of audit.problems) console.error(`audit problem: ${p}`);
    for (const n of audit.notes) console.log(`audit note: ${n}`);
    problems.push(...audit.problems);
    if (problems.length) process.exitCode = 1;
    else console.log(`all ${register.requirements.length} requirements valid: ids unique, dimensions and states valid, evidence paths exist on origin/new, CI runs belong to origin/new commits, no state promoted beyond its evidence`);
  }
  if (errors.length) { process.exitCode = 1; return; }
  const result = computeProgress(register);
  if (flags.has('json')) { console.log(JSON.stringify(result, null, 2)); return; }
  const body = renderMarkdown(register, result);
  const target = join(root, config.status?.files?.projectStatus ?? 'reports/PROJECT_STATUS.md');
  const existing = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (flags.has('check')) {
    if (!sectionIsCurrent(existing, SECTION, body)) { console.error(`${target} progress-model section is stale: run node scripts/docs/progress.mjs --write`); process.exitCode = 1; } else console.log('progress-model section is current');
    return;
  }
  if (flags.has('write')) { writeFileSync(target, replaceSection(existing, SECTION, body, '# Project Status\n\n')); console.log(`wrote progress-model section to ${config.status?.files?.projectStatus}`); return; }
  for (const r of result.repositories) console.log(`${r.repo.padEnd(14)} ${DIMENSIONS.map((d) => `${DIMENSION_LABEL[d]} ${cell(r.dimensions[d].percent)}`).join('  ')}  overall ${cell(r.overall)}`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
