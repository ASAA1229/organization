// Minimal tar reader (ustar and pax headers, as written by `git archive`). Node standard library only.
const text = (buf) => buf.toString('utf8').replace(/\0.*$/s, '');
const octal = (buf) => parseInt(text(buf).trim() || '0', 8);

function parsePax(data) {
  const out = {};
  let i = 0;
  while (i < data.length) {
    const sp = data.indexOf(0x20, i);
    if (sp < 0) break;
    const len = parseInt(data.toString('utf8', i, sp), 10);
    if (!len) break;
    const rec = data.toString('utf8', sp + 1, i + len - 1);
    const eq = rec.indexOf('=');
    out[rec.slice(0, eq)] = rec.slice(eq + 1);
    i += len;
  }
  return out;
}

export function readTar(buf) {
  const entries = [];
  let pos = 0;
  let pending = {};
  while (pos + 512 <= buf.length) {
    const h = buf.subarray(pos, pos + 512);
    if (h.every((b) => b === 0)) break;
    const size = octal(h.subarray(124, 136));
    const type = String.fromCharCode(h[156] || 0x30);
    let name = text(h.subarray(0, 100));
    const prefix = text(h.subarray(345, 500));
    if (prefix && text(h.subarray(257, 262)) === 'ustar') name = `${prefix}/${name}`;
    const data = buf.subarray(pos + 512, pos + 512 + size);
    pos += 512 + Math.ceil(size / 512) * 512;
    if (type === 'x') { pending = parsePax(data); continue; }
    if (type === 'g') continue; // global pax header (git archive commit id comment)
    if (pending.path) name = pending.path;
    pending = {};
    entries.push({ name, size, type: type === '\0' ? '0' : type, data });
  }
  return entries;
}

export const fileEntries = (entries) => entries.filter((e) => e.type === '0');
