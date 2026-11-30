// Generated-section markers: tools own the text between the markers, people own everything else.
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
export const beginMarker = (name) => `<!-- BEGIN GENERATED:${name} -->`;
export const endMarker = (name) => `<!-- END GENERATED:${name} -->`;

const norm = (s) => s.replace(/\r\n/g, '\n');

export function extractSection(text, name) {
  const m = norm(text).match(new RegExp(`${esc(beginMarker(name))}\\n([\\s\\S]*?)\\n?${esc(endMarker(name))}`));
  return m ? m[1] : null;
}

// Replaces the section body. A missing section is appended (after `preamble` when the file is new).
export function replaceSection(text, name, body, preamble = '') {
  const block = `${beginMarker(name)}\n${body.replace(/\n+$/, '')}\n${endMarker(name)}`;
  const src = norm(text);
  const re = new RegExp(`${esc(beginMarker(name))}[\\s\\S]*?${esc(endMarker(name))}`);
  if (re.test(src)) return src.replace(re, () => block);
  const base = src.trim() === '' ? preamble : src.replace(/\n*$/, '\n\n');
  return `${base}${block}\n`;
}

export const sectionIsCurrent = (text, name, body) => extractSection(text, name) === body.replace(/\n+$/, '');
