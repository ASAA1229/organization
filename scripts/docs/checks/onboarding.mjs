// Onboarding completeness: required sections (alternatives separated by |) must appear as headings.
import { matchesAny } from '../lib/util.mjs';
import { slugify } from '../lib/md.mjs';

export function checkOnboarding({ docs, config, report }) {
  const cfg = config.onboarding ?? {};
  const required = cfg.requiredSections ?? {};
  for (const f of Object.keys(required)) {
    if (f !== 'default' && !docs.has(f)) report.add('onboarding-file-missing', f, null, `onboarding file ${f} is missing`);
  }
  for (const [file, { md }] of docs) {
    if (!matchesAny(file, cfg.files ?? [])) continue;
    const wanted = [...(required.default ?? []), ...(required[file] ?? [])];
    const heads = md.headings.map((h) => slugify(h.text));
    for (const alt of wanted) {
      const options = alt.split('|').map((s) => slugify(s.trim()));
      if (!heads.some((h) => options.some((o) => h === o || h.startsWith(`${o}-`) || h.includes(o)))) {
        report.add('onboarding-section-missing', file, null, `required section missing: ${alt.split('|').join(' / ')}`);
      }
    }
  }
}
