# Standards

## Purpose

The standards that apply to every ASAA1229 repository and to this documentation set, with links to the document that holds each one.

## Engineering and delivery

- Lifecycle states, Definition of Ready and Definition of Done: [Engineering standards](../docs/engineering/ENGINEERING_STANDARDS.md).
- Branching, pull request content and promotion: [Branching and change control](../docs/policies/BRANCHING_AND_CHANGE_CONTROL.md).
- Security, privacy, secrets and AI data handling: [Security, privacy and data policy](../docs/policies/SECURITY_PRIVACY_AND_DATA_POLICY.md).

## Documentation

- Facts only. Anything that cannot be verified from a repository, a test or a CI run is marked unverified.
- Cite the commit or file path that supports a claim about a repository, and say which branch it was read from.
- Never write secrets, tokens, passwords or personal data. Name the environment variable, not its value.
- Setup commands that a newcomer should run go in a fenced block tagged `powershell setup` (or `bash setup`). `node scripts/docs/validate-setup.mjs` checks them statically and `--run` executes the safe ones.
- Generated sections sit between `<!-- BEGIN GENERATED:name -->` and `<!-- END GENERATED:name -->` markers. Edit the generator or the register, never the text between the markers.
- Progress percentages come from the requirement register through `node scripts/docs/progress.mjs`; see [Project status](../reports/PROJECT_STATUS.md).

## Checks

| Command | What it checks |
|---|---|
| `node scripts/docs/validate.mjs` | Markdown format, links, references, consistency and onboarding structure |
| `node scripts/docs/generate-status.mjs --check` | Generated status sections are current |
| `node scripts/docs/validate-setup.mjs` | Fenced setup commands |
| `node scripts/docs/progress.mjs --check` | Requirement-based progress section is current |
| `node scripts/validate-governance.mjs` | Governance registry and evidence |
