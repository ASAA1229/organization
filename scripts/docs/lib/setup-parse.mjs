// Parser for fenced setup blocks: ```powershell setup, ```bash setup (optionally with key=value attributes such as repo=JARVIS).
const FENCE_OPEN = /^( {0,3})(`{3,}|~{3,})\s*([A-Za-z0-9_+-]+)\s+setup\b(.*)$/;
const SHELLS = { powershell: 'powershell', pwsh: 'powershell', bash: 'bash', sh: 'bash', shell: 'bash' };

export function parseAttrs(s) {
  const attrs = {};
  for (const m of s.matchAll(/([A-Za-z0-9_-]+)=("[^"]*"|\S+)/g)) attrs[m[1]] = m[2].replace(/^"|"$/g, '');
  return attrs;
}

export function parseSetupBlocks(text) {
  const lines = text.split(/\r?\n/);
  const blocks = [];
  let cur = null;
  let other = null; // an ordinary fence being skipped
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const open = line.match(/^( {0,3})(`{3,}|~{3,})(.*)$/);
    if (cur) {
      if (open && open[2][0] === cur.char && open[2].length >= cur.len && open[3].trim() === '') { finishBlock(cur); blocks.push(cur); cur = null; } else cur.raw.push({ line: i + 1, text: line });
      continue;
    }
    if (other) { if (open && open[2][0] === other.char && open[2].length >= other.len && open[3].trim() === '') other = null; continue; }
    if (!open) continue;
    const m = line.match(FENCE_OPEN);
    const lang = m?.[3].toLowerCase();
    if (m && SHELLS[lang]) cur = { lang, shell: SHELLS[lang], attrs: parseAttrs(m[4]), line: i + 1, char: m[2][0], len: m[2].length, raw: [], commands: [] };
    else other = { char: open[2][0], len: open[2].length };
  }
  if (cur) { cur.unclosed = true; finishBlock(cur); blocks.push(cur); }
  return blocks.map(({ raw, char, len, ...b }) => b);
}

// Joins continuation lines, drops prompts, blanks and comments.
function finishBlock(block) {
  const cont = block.shell === 'powershell' ? '`' : '\\';
  let acc = null;
  for (const { line, text } of block.raw) {
    const t = text.replace(/^\s*(\$|PS [^>]*>|PS>|>)\s+/, '').trim();
    if (acc === null && (t === '' || t.startsWith('#'))) continue;
    const continued = t.endsWith(cont);
    const piece = continued ? t.slice(0, -1).trim() : t;
    if (acc === null) acc = { line, text: piece }; else acc.text += ` ${piece}`;
    if (!continued) { block.commands.push(acc); acc = null; }
  }
  if (acc) block.commands.push(acc);
}

const NPM_BUILTIN = new Set(['install', 'i', 'ci', 'init', 'audit', 'ls', 'version', 'config', 'cache', 'pack']);

// Static analysis of one command: returns references to scripts, npm scripts and files.
export function analyzeCommand(cmd) {
  const refs = [];
  const parts = cmd.split(/\s*(?:&&|;|\|\|)\s*/).filter(Boolean);
  for (const part of parts) {
    const tokens = part.match(/"[^"]*"|'[^']*'|\S+/g)?.map((t) => t.replace(/^["']|["']$/g, '')) ?? [];
    const [bin, ...args] = tokens;
    if (!bin) continue;
    if (bin === 'cd' || bin === 'Set-Location') { refs.push({ kind: 'cd', value: args.find((a) => !a.startsWith('-')) ?? '' }); continue; }
    if (bin === 'git' && args[0] === 'clone') { refs.push({ kind: 'clone', value: args.find((a, i) => i > 0 && !a.startsWith('-')) ?? '' }); continue; }
    if (bin === 'npm' || bin === 'npm.cmd') {
      const sub = args[0];
      if (sub === 'run' || sub === 'run-script') refs.push({ kind: 'npm-script', value: args[1] });
      else if (sub === 'test' || sub === 't' || sub === 'start') refs.push({ kind: 'npm-script', value: sub === 't' ? 'test' : sub });
      else if (sub === 'ci' || sub === 'install' || sub === 'i') refs.push({ kind: 'package-json', value: 'package.json' });
      else if (sub && !NPM_BUILTIN.has(sub)) refs.push({ kind: 'npm-script', value: sub });
      continue;
    }
    if (bin === 'node') { const f = args.find((a) => !a.startsWith('-')); if (f && /\.(m|c)?js$/.test(f)) refs.push({ kind: 'file', value: f }); continue; }
    if (['bash', 'sh', 'pwsh', 'powershell', 'python', 'python3'].includes(bin)) {
      const i = args.findIndex((a) => /^-File$/i.test(a));
      const f = i >= 0 ? args[i + 1] : args.find((a) => /\.(sh|ps1|py)$/.test(a));
      if (f) refs.push({ kind: 'file', value: f });
      continue;
    }
    if (/^\.{1,2}[\\/]/.test(bin)) refs.push({ kind: 'file', value: bin });
  }
  return refs;
}
