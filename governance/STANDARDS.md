# Standards

## Purpose

The standards that apply to this documentation set and to changes in every ASAA1229 repository.

## Engineering and delivery

- Branching, pull request content and promotion: [policies](POLICIES.md#branching-and-change-control).
- Status uses evidence-backed lifecycle states. The progress model (`scripts/docs/progress.mjs`) uses `not-implemented`, `partial`, `implemented-untested`, `tested`, `integrated-accepted` and `failed`; the governance CLI reports implemented-unverified, integrated, tested, accepted and released from recorded evidence. Never call work "done" without evidence.
- Dependencies are added only with owner approval and a zero-cost justification.

## Documentation

- Facts only. Anything that cannot be verified from a repository, a test or a CI run is marked unverified.
- Cite the commit or file path that supports a claim about a repository, and the branch it was read from.
- Never write secrets, tokens, passwords or personal data. Name the environment variable, not its value.
- Setup commands a newcomer should run go in a fenced block tagged `powershell setup` (or `bash setup`); `node scripts/docs/validate-setup.mjs` checks them statically and `--run` executes them.
- Generated sections sit between `<!-- BEGIN GENERATED:name -->` and `<!-- END GENERATED:name -->` markers. Edit the generator or the registry, never the text between the markers.
- Progress percentages come from the requirement register through `node scripts/docs/progress.mjs`; see [project status](../reports/PROJECT_STATUS.md).

## Checks

| Command | What it checks |
|---|---|
| `node scripts/docs/validate.mjs` | Markdown format, links, references, consistency and onboarding structure |
| `node scripts/docs/generate-status.mjs --check` | Generated status sections are current |
| `node scripts/docs/validate-setup.mjs` | Fenced setup commands |
| `node scripts/docs/progress.mjs --check` | Requirement-based progress section is current |
| `npm run docs:check` | markdownlint and relative links |
| `node scripts/validate-governance.mjs` | Required directories, registry model, secret scan |
