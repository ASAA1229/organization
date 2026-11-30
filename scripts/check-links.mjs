// Local Markdown link checker (zero dependencies): verifies relative file links and #anchors. External URLs are not fetched.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SKIP = new Set(['node_modules', '.git']);

export function markdownFiles(dir = root, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) markdownFiles(full, out);
    else if (name.endsWith('.md')) out.push(full);
  }
  return out;
}

const stripCode = (text) => text.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, '');
export const slug = (h) => h.trim().toLowerCase().replace(/<[^>]+>/g, '').replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');

export function anchors(text) {
  const seen = new Map();
  const set = new Set();
  for (const m of stripCode(text).matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)) {
    const base = slug(m[1].replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_]/g, ''));
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    set.add(n ? `${base}-${n}` : base);
  }
  return set;
}

export function checkFile(file) {
  const problems = [];
  const text = stripCode(readFileSync(file, 'utf8'));
  for (const m of text.matchAll(/(?<!!)\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)|!\[[^\]]*\]\(([^)\s]+)\)/g)) {
    const target = m[1] ?? m[2];
    if (/^([a-z][a-z0-9+.-]*:|\/\/)/i.test(target) || target.startsWith('mailto:')) continue;
    const [pathPart, hash] = target.split('#');
    const dest = pathPart ? resolve(dirname(file), decodeURIComponent(pathPart)) : file;
    if (!existsSync(dest)) { problems.push(`${relative(root, file)}: missing file ${target}`); continue; }
    if (hash && dest.endsWith('.md') && statSync(dest).isFile() && !anchors(readFileSync(dest, 'utf8')).has(decodeURIComponent(hash).toLowerCase())) {
      problems.push(`${relative(root, file)}: missing anchor ${target}`);
    }
  }
  return problems;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const files = markdownFiles();
  const problems = files.flatMap(checkFile);
  for (const p of problems) console.error(p);
  console.log(`checked ${files.length} Markdown files, ${problems.length} broken relative link(s)`);
  process.exitCode = problems.length ? 1 : 0;
}
