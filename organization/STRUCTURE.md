# Repository structure

## Purpose

Directory map of the organization repository as it exists on `new` (2026-12-19). Use it to find where a registry, check or document lives.

## Directories

| Path | Contents |
|---|---|
| `.github/workflows/governance-ci.yml` | Organization governance CI: repository validation, governance tests, data model, registry, Markdown lint and links, change control, cross-project report |
| `.github/workflows/docs.yml` | Documentation checks on pull requests that touch Markdown, `scripts/docs/`, `test/docs/`, the registry or the docs workflows |
| `.github/workflows/change-control.yml` | Reusable pull request change-control check, called by every ASAA1229 repository |
| `.github/workflows/docs-refresh.yml` | Weekly CI evidence refresh; opens a pull request into `new` when output changes |
| `governance/registry/` | Registry JSON files (one schema each, `asaa.governance.*.v1`) |
| `governance/evidence/evidence.json` | Evidence records written by `node scripts/governance.mjs evidence add` |
| `governance/evidence/retired/` | Closed records of terminated projects, kept unchanged; not loaded by the tooling |
| `governance/secret-scan-allowlist.json` | Reviewed exceptions for the secret scanner |
| `governance/*.md` | Policies, decisions and standards |
| `scripts/governance.mjs` | Governance CLI (report, health, checkpoints, model, ownership, inventory, compliance, secrets, risks, progress, trace, contracts, identity, data-domains, graph, shared-tooling, change-control, pr-check, evidence) |
| `scripts/validate-governance.mjs` | CI entry point: required directories, registry model, secret scan of tracked files |
| `scripts/dashboard.mjs`, `dashboard.html` | Local read-only dashboard |
| `scripts/generate-registers.mjs` | Writes `docs/registers/GENERATED_REGISTRY_TABLES.md` (and `TASK_REGISTER.md` with `--report`) |
| `scripts/check-links.mjs` | Relative link and anchor checker |
| `scripts/lib/` | Governance engine modules: core, model, inventory, compliance, secrets, risk, progress, checkpoints, change control, contracts, interfaces, report |
| `scripts/docs/` | Documentation validator (`validate.mjs` and `checks/`), `generate-status.mjs`, `progress.mjs`, `validate-setup.mjs`, `changelog.mjs`, `backup.mjs`, `config.json` |
| `scripts/*.test.mjs` | Governance tests |
| `test/docs/` | Documentation tooling tests |
| `docs/` | Monitoring registers for this repository; `docs/registers/` holds generated tables |
| `onboarding/` | Fresher guide, developer setup, contribution guide, development workflow |
| `organization/` | This structure page, operating model, governance engine description |
| `architecture/` | Ecosystem, shared data and project integration documents |
| `projects/` | One profile per registered repository |
| `reports/` | Organization status, project status, dependency register, development checkpoints |

Git-ignored output: `node_modules/`, `backups/` (from `npm run docs:backup`), `tmp/`, `governance-report.json`.

## Required documents

`scripts/docs/config.json` (`required`) lists the documents the validator requires; a missing one is an error. Every registered repository needs `projects/<Repo>/README.md`.
