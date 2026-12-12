// Documentation backup and recovery.
//
//   node scripts/docs/backup.mjs create  [--ref HEAD] [--dir backups] [--root <dir>]
//   node scripts/docs/backup.mjs list    [--dir backups]
//   node scripts/docs/backup.mjs verify  <archive.tar>
//   node scripts/docs/backup.mjs restore <archive.tar> [--to <dir>] [--force]
//
// create runs `git archive` over the documentation paths (config.backup.paths) into a git-ignored backups/ folder
// with a sha256 manifest. verify checks the archive against the manifest. restore verifies first, then extracts to a
// separate directory (never over the working tree unless --to says so) and refuses to overwrite without --force.

import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { DEFAULT_ROOT, git, loadConfig, parseArgs } from './lib/util.mjs';
import { fileEntries, readTar } from './lib/tar.mjs';

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex');
const pad = (n) => String(n).padStart(2, '0');
export const stampOf = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}-${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}`;
const manifestPath = (archive) => archive.replace(/\.tar$/, '') + '.manifest.json';

export function createBackup({ root = DEFAULT_ROOT, ref = 'HEAD', dir, paths, now = new Date() } = {}) {
  const config = loadConfig(root);
  const outDir = resolve(root, dir ?? config.backup.dir);
  const pathspec = paths ?? config.backup.paths;
  const commit = git(root, ['rev-parse', ref])?.trim();
  if (!commit) throw new Error(`cannot resolve ${ref} in ${root}`);
  const tar = git(root, ['archive', '--format=tar', ref, '--', ...pathspec], { buffer: true });
  if (!tar || tar.length === 0) throw new Error('git archive produced no output (no documentation paths matched?)');
  const files = fileEntries(readTar(tar)).map((e) => ({ path: e.name, size: e.size, sha256: sha256(e.data) }));
  if (!files.length) throw new Error('archive contains no files');
  mkdirSync(outDir, { recursive: true });
  const archive = join(outDir, `docs-${stampOf(now)}-${commit.slice(0, 7)}.tar`);
  writeFileSync(archive, tar);
  const manifest = { schema: 'asaa.docs.backup.v1', created: now.toISOString(), ref, commit, paths: pathspec, archive: basename(archive), archiveSha256: sha256(tar), fileCount: files.length, files };
  writeFileSync(manifestPath(archive), JSON.stringify(manifest, null, 2) + '\n');
  return { archive, manifest: manifestPath(archive), fileCount: files.length, commit };
}

export function verifyBackup(archive) {
  const problems = [];
  const mp = manifestPath(archive);
  if (!existsSync(archive)) return { ok: false, problems: [`archive not found: ${archive}`], files: 0 };
  if (!existsSync(mp)) return { ok: false, problems: [`manifest not found: ${mp}`], files: 0 };
  let manifest;
  try { manifest = JSON.parse(readFileSync(mp, 'utf8')); } catch { return { ok: false, problems: ['manifest is not valid JSON'], files: 0 }; }
  if (!Array.isArray(manifest.files) || !manifest.archiveSha256) return { ok: false, problems: ['manifest is incomplete'], files: 0 };
  const buf = readFileSync(archive);
  if (sha256(buf) !== manifest.archiveSha256) problems.push('archive sha256 does not match the manifest');
  let entries = [];
  try { entries = fileEntries(readTar(buf)); } catch (e) { problems.push(`archive unreadable: ${e.message}`); }
  const byName = new Map(entries.map((e) => [e.name, e]));
  for (const f of manifest.files) {
    const e = byName.get(f.path);
    if (!e) problems.push(`missing from archive: ${f.path}`);
    else if (e.size !== f.size || sha256(e.data) !== f.sha256) problems.push(`content differs from manifest: ${f.path}`);
  }
  if (entries.length !== manifest.files.length) problems.push(`archive holds ${entries.length} files, manifest lists ${manifest.files.length}`);
  return { ok: problems.length === 0, problems, files: manifest.files.length, commit: manifest.commit };
}

export function restoreBackup(archive, dest, { force = false } = {}) {
  const v = verifyBackup(archive);
  if (!v.ok) throw new Error(`refusing to restore an archive that fails verification: ${v.problems.join('; ')}`);
  const target = resolve(dest);
  const entries = fileEntries(readTar(readFileSync(archive)));
  const planned = entries.map((e) => {
    const out = resolve(target, e.name);
    if (out !== target && !out.startsWith(target + sep)) throw new Error(`unsafe path in archive: ${e.name}`);
    return { e, out };
  });
  if (!force) {
    const clash = planned.filter(({ out }) => existsSync(out));
    if (clash.length) throw new Error(`${clash.length} file(s) already exist under ${target} (first: ${clash[0].e.name}); use --force to overwrite`);
  }
  for (const { e, out } of planned) {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, e.data);
  }
  return { restored: planned.length, dest: target };
}

function main() {
  const { opts, flags, rest } = parseArgs(process.argv.slice(2), ['ref', 'dir', 'root', 'to']);
  const root = opts.root ? resolve(opts.root) : DEFAULT_ROOT;
  const [cmd, arg] = rest;
  try {
    if (cmd === 'create') {
      const r = createBackup({ root, ref: opts.ref ?? 'HEAD', dir: opts.dir });
      console.log(`created ${r.archive} (${r.fileCount} files, commit ${r.commit.slice(0, 7)})`);
    } else if (cmd === 'list') {
      const dir = resolve(root, opts.dir ?? loadConfig(root).backup.dir);
      const names = existsSync(dir) ? readdirSync(dir).filter((n) => n.endsWith('.tar')).sort() : [];
      for (const n of names) console.log(n);
      if (!names.length) console.log('no backups');
    } else if (cmd === 'verify' && arg) {
      const v = verifyBackup(resolve(arg));
      console.log(v.ok ? `ok: ${v.files} files verified` : `FAILED:\n  ${v.problems.join('\n  ')}`);
      process.exitCode = v.ok ? 0 : 1;
    } else if (cmd === 'restore' && arg) {
      const dest = opts.to ?? join(root, loadConfig(root).backup.dir, 'restore', basename(arg, '.tar'));
      const r = restoreBackup(resolve(arg), dest, { force: flags.has('force') });
      console.log(`restored ${r.restored} files to ${r.dest}`);
    } else {
      console.error('usage: backup.mjs create [--ref HEAD] [--dir d] | list | verify <archive> | restore <archive> [--to dir] [--force]');
      process.exitCode = 2;
    }
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) main();
