# organization project profile

| | |
|---|---|
| Repository | [ASAA1229/organization](https://github.com/ASAA1229/organization) (local folder `organization`; private) |
| Kind and classification | Shared foundation, Professional |
| Stack | Markdown documentation, JSON registry, Node.js governance scripts (standard library only), GitHub Actions |
| Status | No product release. Its status is the evidence this repository itself reports |
| Facts verified against | `origin/new`, 2026-11-29 |

## 1. Objectives

The central knowledge base and governance home: describe the organization and its six repositories, hold policy and decisions, onboard new people, model projects, dependencies, contracts, data domains and risks in a machine-readable registry, derive progress from evidence instead of claims, and enforce change control on pull requests. It monitors; it does not implement other projects' code and its reports never authorize changes elsewhere.

## 2. Scope and exclusions

**In scope:** documentation under the structure in [../../organization/STRUCTURE.md](../../organization/STRUCTURE.md); the registry under `governance/registry/`; evidence under `governance/evidence/`; governance CLI and validation in `scripts/`; the local governance dashboard; GitHub workflows for governance and change control.

**Exclusions:** no application code, no secrets or personal data, no deployment, no paid tooling. Documentation CI and validation tooling for Markdown is a separate workstream owned elsewhere (`scripts/docs/**` and `.github/workflows/docs*.yml` are not part of this profile's content). The registry JSON and evidence records are written by the governance tooling and its owner; documentation edits do not change them.

## 3. Functionalities, modules and features

| Area | Where | What it does |
|---|---|---|
| Registry | `governance/registry/*.json` | `organization`, `projects`, `dependencies`, `contracts`, `identity`, `data-domains`, `shared-tooling`, `risks`, `backlog`, `change-control` |
| Evidence | `governance/evidence/evidence.json` | Development, test, acceptance and release records that progress is derived from |
| CLI | `scripts/governance.mjs` | `report`, `health`, `checkpoints`, `model`, `ownership`, `inventory`, `compliance`, `secrets`, `risks`, `progress`, `trace`, `contracts`, `identity`, `data-domains`, `shared-tooling`, `graph`, `change-control`, `pr-check`, `evidence` |
| Libraries | `scripts/lib/` | `core`, `model`, `report`, `progress`, `checkpoints`, `inventory`, `compliance`, `contracts`, `interfaces`, `risk`, `changecontrol`, `secrets` |
| Validation | `scripts/validate-governance.mjs` | Checks `README.md`, `docs/` and `reports/` exist, validates the registry model, scans tracked files for credential material |
| Dashboard | `scripts/dashboard.mjs`, `dashboard.html` | Loopback-only, read-only browser view and JSON (`/api/report`, `/api/health`) |
| Workflows | `.github/workflows/governance-ci.yml`, `change-control.yml` | Validation, tests, model check, cross-project report artifact, pull request rule evaluation |
| Documentation | everything else | The canonical docs listed in the structure file |

## 4. Technology stack and architecture

Node.js 24 with the standard library only (no dependencies, no install step). The CLI reads the registry and evidence, reads the five sibling clones through git (`ASAA_WORKSPACE_ROOT` overrides where they are), optionally reads GitHub (`--github`, read-only), and emits `asaa.governance.report.v1`. Status is evidence-derived: a development record only counts when its commit or merged pull request is verified, and lifecycle (`integrated`, `tested`, `accepted`, `released`) needs the matching records. The CI report job checks out the five other repositories at `new` and uploads the report as an artifact; its findings do not block this repository.

## 5. Epics and sub-epics

The organization's work is tracked as backlog milestones rather than product epics (`governance/registry/backlog.json`): Phase D (D0 shared foundations), Phase E, E2 and E3 each with an `organization` milestone (for example E:D2, E2:D2 and E3:D2 checkpoints). Candidate sub-epics, as capability areas: registry and ownership; repository inventory and branch promotion lag; risk and dependency model; progress and traceability; compliance and secret scanning; contracts and identity checks; change control; dashboard; documentation and onboarding (this work, ORG-DOC).

## 6. APIs and integrations

- **Provides:** `asaa.governance.report.v1` (DEP-GOVERNANCE-REPORT), consumed by all five other projects; the service-manifest and ecosystem-registry contract entries (DEP-SERVICE-MANIFEST); candidate contracts for shared assets and CI artifacts (no owner or code yet).
- **Consumes:** Configuration's `asaa.configuration.policy-report.v1` (optional `--config-report`), git refs of every sibling repository, GitHub API when `--github` is given.
- **Owns data domain:** governance registry.

## 7. Constraints that matter when you contribute

Facts only, with the verification noted or marked "unverified". Do not edit `governance/registry/*.json` or `governance/evidence/*.json` by hand in a documentation change; use `node scripts/governance.mjs evidence add ...` for records. Keep `node scripts/validate-governance.mjs` and the governance tests passing. Routine pull requests target `new`; promotions need the `owner-authorized-promotion` label.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 55. **Implemented and integrated on `new`:** 39. **In progress:** 13. **Blocked (owner):** 3: project ownership and dependency owners not assigned (`E:D0.11`), consolidation of duplicated release scripts is an owner and architecture decision (`E2:D0.8`), and owner-authorized promotion of `new` to `dev` (`E3:D0.1`). **Tested, accepted, released:** 0 each.
- **Checkpoints:** see [../../reports/DEVELOPMENT_CHECKPOINTS.md](../../reports/DEVELOPMENT_CHECKPOINTS.md): CP-01 and CP-02 blocked, CP-03 to CP-05 not started.
- **Model findings:** `node scripts/governance.mjs model` currently reports one dependency-contract warning (DEP-CI-ARTIFACTS names no contract).

## 9. Local setup and run

Requirements: Node.js 24, Git. No install step. The sibling clones should be next to this repository (folder names `ASAA`, `JARVIS`, `Templates`, `portfolio`, `Configuration`), or set `ASAA_WORKSPACE_ROOT`.

```powershell
cd organization
git switch new
node scripts/validate-governance.mjs
node --test scripts/*.test.mjs
node scripts/governance.mjs model
node scripts/governance.mjs progress            # slow: reads git history of all repositories
node scripts/governance.mjs checkpoints
npm run dashboard                               # local read-only dashboard
```

`npm run validate` runs validation, tests and the model check together. If you work in a git worktree outside the workspace folder, set `ASAA_WORKSPACE_ROOT` to the folder that holds the sibling clones, otherwise commit references cannot be resolved and every record looks invalid.

## 10. FAQ and troubleshooting

- **Every evidence record says its commit "does not exist".** The tool could not find the sibling clones. Set `ASAA_WORKSPACE_ROOT`.
- **`validate-governance` fails on a secret.** It reports file, line, rule and a fingerprint, never the value. Remove the credential from the tracked file; do not add allowlist entries to hide a real secret.
- **`validate-governance` says `docs` or `reports` is missing.** Both directories must exist; `docs/` stays as a small index.
- **Can I mark a task tested?** Only through a test evidence record from a real run with its commit and environment. Documentation never changes a status.
- **`governance.mjs progress` times out.** It is slow on a cold repository; run it in the background and redirect output to a file.

## 11. Sources

organization `governance/registry/projects.json`, `scripts/governance.mjs`, `scripts/lib/`, `.github/workflows/`; commands run on 2026-11-29: `validate-governance.mjs`, `governance.mjs model`, `progress`, `checkpoints`.
