// Formatting rules. Each file is checked independently; severities come from config.json.
import { matchesAny } from '../lib/util.mjs';

export function checkFormat({ docs, config, report }) {
  const add = report.add;
  for (const [file, { text, md }] of docs) {
    // Line endings and final newline
    if (md.eol === 'mixed') add('line-endings-mixed', file, null, 'file mixes LF and CRLF line endings');
    else if (md.eol === 'crlf' && config.lineEnding === 'lf') add('line-endings-crlf', file, null, 'file uses CRLF line endings (expected LF)');
    else if (md.eol === 'lf' && config.lineEnding === 'crlf') add('line-endings-crlf', file, null, 'file uses LF line endings (expected CRLF)');
    if (text.length > 0 && !text.endsWith('\n')) add('final-newline', file, md.lines.length, 'file does not end with a newline');
    else if (/\n\n+$/.test(text.replace(/\r/g, ''))) add('final-newline', file, md.lines.length, 'file ends with more than one blank line');

    // Front matter
    const fm = md.frontMatter;
    if (fm && !fm.closed) add('front-matter-unclosed', file, 1, 'front matter opened with --- but never closed');
    const need = config.frontMatter?.requiredFor ?? [];
    if (need.length && matchesAny(file, need)) {
      for (const key of config.frontMatter.requiredKeys ?? []) {
        if (!fm?.keys?.[key]) add('front-matter-key-missing', file, 1, `front matter key "${key}" is required for this file`);
      }
    }

    // Headings
    const h1 = md.headings.filter((h) => h.level === 1);
    const titled = Boolean(fm?.keys?.title);
    if (h1.length === 0 && !titled && md.lines.some((l) => l.trim())) add('h1-missing', file, 1, 'file has no H1 heading');
    for (const extra of h1.slice(1)) add('h1-multiple', file, extra.line, `more than one H1 (first at line ${h1[0].line}): "${extra.text}"`);
    let prev = 0;
    for (const h of md.headings) {
      if (!h.text) add('heading-empty', file, h.line, 'empty heading');
      if (prev && h.level > prev + 1) add('heading-level-jump', file, h.line, `heading level jumps from H${prev} to H${h.level}: "${h.text}"`);
      prev = h.level;
    }

    // Fences
    for (const f of md.fences) {
      if (!f.closed) add('fence-unclosed', file, f.start, 'fenced code block is never closed');
      else if (!f.lang) add('fence-no-language', file, f.start, 'fenced code block has no language tag (use "text" for plain output)');
    }

    // Tables
    for (const t of md.tables) {
      if (t.delimiterCols !== t.cols) add('table-columns', file, t.start, `table header has ${t.cols} columns but the delimiter row has ${t.delimiterCols}`);
      for (const row of t.rows.slice(1)) {
        if (row.cols !== t.cols) add('table-columns', file, row.line, `table row has ${row.cols} columns, header has ${t.cols}`);
      }
    }

    // Tab indentation inside lists
    for (const no of md.tabLists) add('tab-indent', file, no, 'tab indentation inside a list (use spaces)');

    // Trailing whitespace (exactly two spaces before a line break is valid Markdown)
    md.lines.forEach((line, i) => {
      const no = i + 1;
      if (md.codeLines.has(no)) return;
      const m = line.match(/[ \t]+$/);
      if (!m) return;
      if (m[0] === '  ' && line.trim() !== '' && md.lines[i + 1]?.trim()) return;
      add('trailing-whitespace', file, no, 'trailing whitespace');
    });
  }
}
