// Small Markdown scanner (headings, fences, links, tables) tuned for GitHub-flavoured documents.

export function stripInline(text) {
  return text
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/(\*\*|__)(.*?)\1/g, '$2')
    .replace(/(\*|_)(\S(?:.*?\S)?)\1/g, '$2');
}

// GitHub heading slug: lower case, drop punctuation (keep letters, digits, - and _), spaces to hyphens.
export function slugify(heading) {
  return stripInline(heading).trim().toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '').replace(/ /g, '-');
}

// Duplicate headings get -1, -2 ... suffixes, as on GitHub.
export function anchorsOf(headings, explicitIds = []) {
  const seen = new Map();
  const out = new Set(explicitIds);
  for (const h of headings) {
    const base = slugify(h.text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.add(n === 0 ? base : `${base}-${n}`);
  }
  return out;
}

const FENCE = /^( {0,3})(`{3,}|~{3,})(.*)$/;
const LIST = /^(\s*)([-*+]|\d{1,9}[.)])\s+/;

export function splitCells(row) {
  let s = row.trim();
  if (s.startsWith('|')) s = s.slice(1);
  if (s.endsWith('|') && !s.endsWith('\\|')) s = s.slice(0, -1);
  const cells = [];
  let cur = '';
  let tick = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === '\\' && s[i + 1] === '|') { cur += '|'; i++; continue; }
    if (c === '`') tick = !tick;
    if (c === '|' && !tick) { cells.push(cur.trim()); cur = ''; } else cur += c;
  }
  cells.push(cur.trim());
  return cells;
}
const isDelimiterRow = (l) => /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(l) && (l.includes('|') || /^\s*:?-+:?\s*$/.test(l));

function parseTarget(raw) {
  const t = raw.trim();
  if (t.startsWith('<')) { const e = t.indexOf('>'); return e > 0 ? t.slice(1, e) : t.slice(1); }
  const m = t.match(/^(\S+)(?:\s+(?:"[^"]*"|'[^']*'|\([^)]*\)))?$/);
  return m ? m[1] : t.split(/\s+/)[0];
}

export function parse(text) {
  const hasCrlf = text.includes('\r\n');
  const eol = hasCrlf ? (/(^|[^\r])\n/.test(text) ? 'mixed' : 'crlf') : 'lf';
  const lines = text.split(/\r?\n/);
  const r = { lines, eol, headings: [], fences: [], links: [], images: [], refDefs: new Map(), tables: [], frontMatter: null, explicitIds: [], tabLists: [], codeLines: new Set() };
  let i = 0;
  if (lines[0] === '---') {
    const end = lines.findIndex((l, n) => n > 0 && (l === '---' || l === '...'));
    if (end < 0) r.frontMatter = { closed: false, start: 1, keys: {} };
    else {
      const keys = {};
      for (const l of lines.slice(1, end)) {
        const m = l.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
        if (m) keys[m[1]] = m[2].replace(/^["']|["']$/g, '');
      }
      r.frontMatter = { closed: true, start: 1, end: end + 1, keys };
      i = end + 1;
    }
  }
  let fence = null;
  let inList = false;
  let inTable = false;
  for (; i < lines.length; i++) {
    const line = lines[i];
    const no = i + 1;
    const fm = line.match(FENCE);
    if (fence) {
      r.codeLines.add(no);
      if (fm && fm[2][0] === fence.char && fm[2].length >= fence.len && fm[3].trim() === '') {
        fence.end = no; fence.closed = true; r.fences.push(fence); fence = null;
      }
      continue;
    }
    if (fm && !(fm[2][0] === '`' && fm[3].includes('`'))) {
      const info = fm[3].trim();
      fence = { start: no, char: fm[2][0], len: fm[2].length, info, lang: info.split(/\s+/)[0] ?? '', closed: false, end: null };
      r.codeLines.add(no);
      inTable = false;
      continue;
    }
    const hm = line.match(/^ {0,3}(#{1,6})(?:[ \t]+(.*?))?(?:[ \t]+#+)?[ \t]*$/);
    if (hm) {
      r.headings.push({ level: hm[1].length, text: (hm[2] ?? '').trim(), line: no });
      inTable = false;
      continue;
    }
    if (LIST.test(line)) inList = true;
    else if (line.trim() !== '' && !/^\s/.test(line)) inList = false;
    if (inList && /^ *\t/.test(line)) r.tabLists.push(no);
    // tables
    if (!inTable) {
      if (line.includes('|') && i + 1 < lines.length && isDelimiterRow(lines[i + 1]) && !isDelimiterRow(line)) {
        inTable = true;
        const cols = splitCells(line).length;
        r.tables.push({ start: no, cols, delimiterCols: splitCells(lines[i + 1]).length, rows: [{ line: no, cols }] });
        i++; // delimiter row consumed
        continue;
      }
    } else if (line.trim() === '' || !line.includes('|')) inTable = false;
    else r.tables.at(-1).rows.push({ line: no, cols: splitCells(line).length });
    // links (inline code is blanked out first)
    const scan = line.replace(/`+[^`]*`+/g, (m) => ' '.repeat(m.length));
    const def = scan.match(/^ {0,3}\[([^\]]+)\]:\s*(\S+)/);
    if (def) r.refDefs.set(def[1].toLowerCase(), { target: parseTarget(def[2]), line: no });
    for (const m of scan.matchAll(/(!?)\[((?:[^\]\\]|\\.)*)\]\(((?:[^()\s]|\([^)]*\)|\s+(?:"[^"]*"|'[^']*'))*)\)/g)) {
      const item = { line: no, text: m[2], target: parseTarget(m[3]), image: m[1] === '!' };
      (item.image ? r.images : r.links).push(item);
    }
    if (!def) {
      for (const m of scan.matchAll(/(!?)\[((?:[^\]\\]|\\.)*)\]\[([^\]]*)\]/g)) {
        const item = { line: no, text: m[2], refId: (m[3] || m[2]).toLowerCase(), image: m[1] === '!' };
        (item.image ? r.images : r.links).push(item);
      }
    }
    for (const m of scan.matchAll(/<(https?:\/\/[^>\s]+)>/g)) r.links.push({ line: no, text: m[1], target: m[1], image: false });
    for (const m of scan.matchAll(/<img\b[^>]*?\bsrc=["']([^"']+)["'][^>]*>/gi)) r.images.push({ line: no, text: /alt=["'][^"']+["']/i.test(m[0]) ? 'alt' : '', target: m[1], image: true });
    for (const m of scan.matchAll(/<a\b[^>]*?\b(?:name|id)=["']([^"']+)["']/gi)) r.explicitIds.push(m[1]);
  }
  if (fence) r.fences.push(fence);
  for (const l of [...r.links, ...r.images]) {
    if (l.refId === undefined) continue;
    const d = r.refDefs.get(l.refId);
    if (d) l.target = d.target; else l.undefinedRef = true;
  }
  r.anchors = anchorsOf(r.headings, r.explicitIds);
  return r;
}

export function normalizeText(text) {
  return text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}
