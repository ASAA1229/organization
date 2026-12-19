# Governance engine

## Purpose

What the governance tooling in this repository checks, how to run it, and where it runs in CI. Policies themselves are in [governance/POLICIES.md](../governance/POLICIES.md).

## Registry

`governance/registry/` holds one JSON file per subject. `node scripts/governance.mjs model` validates their integrity (references between files, required fields); `scripts/registry.test.mjs` tests the data.

| File | Subject |
|---|---|
| `organization.json` | Organization identity, standard and protected branches, promotion flow, decisions, roles |
| `projects.json` | Registered repositories, kind, responsibilities, RACI, baseline progress |
| `dependencies.json` | Cross-project dependencies, contracts, status, evidence paths |
| `contracts.json` | Integration contracts, canonical location and copies |
| `risks.json` | Risk register (several owner, scoring and date fields are still empty) |
| `backlog.json` | Task backlog |
| `identity.json` | Identity realm clients and the project settings that consume them |
| `data-domains.json` | Data domains, system of record, consumers |
| `shared-tooling.json` | Scripts copied between repositories |
| `change-control.json` | Pull request base, promotion and body rules |
| `requirements-progress.json` | Requirement-based progress register (`asOf` 2026-11-30) |

## Governance CLI

`node scripts/governance.mjs <command>`; exit code 0 ok, 1 error findings, 2 usage error. Commands that read other repositories expect sibling clones next to this one (or `ASAA_WORKSPACE_ROOT`); `--github` adds read-only GitHub API data.

| Command | Output |
|---|---|
| `report` | Full `asaa.governance.report.v1` JSON (`--out <file>` to save) |
| `health` | Per-project health ratings with reasons |
| `checkpoints` | Delivery checkpoints 1 to 5 against exit criteria |
| `model` | Registry data-model findings |
| `ownership` | RACI per project and unassigned roles |
| `inventory` | Repositories, standard branches, work branches, promotion lag |
| `compliance` | Repository compliance checks and secret-scan summary |
| `secrets` | Secret detections (file, line, rule, fingerprint; never values) |
| `risks` | Risk scores, completeness, dependency readiness and cycles |
| `progress` | Development status and delivery lifecycle from recorded evidence |
| `trace <task-id>` | Requirement to task to repository to commits/PRs to evidence |
| `contracts` | Contract presence and copy drift |
| `identity` | Realm clients versus project client settings |
| `data-domains` | Data domains and undecided owner fields |
| `graph` | Dependency graph (`--format json` or `dot`) |
| `shared-tooling` | Copies of shared scripts and their divergence |
| `change-control` | Open pull request rules and protected-branch history |
| `pr-check` | Evaluate one pull request (used by `change-control.yml`) |
| `evidence add` | Append a development, test, acceptance or release record |

## Repository validation

`node scripts/validate-governance.mjs` (CI entry point) fails when `governance/registry` or `scripts/lib` is missing, when the registry has data-model errors, or when a tracked file is secret-bearing or contains credential material.

## Documentation validation

`node scripts/docs/validate.mjs` runs the checks in `scripts/docs/checks/`: `format`, `references` (required documents, project profiles, duplicates), `links` (links, anchors, images, cross-repository references), `consistency` (registry names, slugs, statuses; `--progress` adds progress evidence) and `onboarding` (required sections). Rule severities are in `scripts/docs/config.json`; only errors fail a run. The documentation freeze that downgraded missing-document rules (declared 2026-12-12) was lifted by the owner on 2026-12-19.

## CI workflows

| Workflow | Trigger | Jobs |
|---|---|---|
| Organization governance CI (`governance-ci.yml`) | push to `new`, `dev`, `main`, `test`, `fix`; pull requests into `new`, `dev`, `main` | governance validation and tests, data model, registry; Markdown lint and link check; change control (pull requests); cross-project health and risk report (artifact `governance-report`) |
| Documentation checks (`docs.yml`) | pull requests into `new`, `dev`, `main` touching docs paths; manual | tooling tests, format and references, links, consistency, onboarding, generated status, setup blocks (Ubuntu and Windows) |
| Organization change control (`change-control.yml`) | `workflow_call` from every repository | `pr-check` against the rules on `new` |
| Refresh CI evidence (`docs-refresh.yml`) | Mondays 03:17 UTC; manual | refreshes CI evidence and status documents, opens a pull request into `new`; skipped while a documentation freeze is active |

## Dashboard

`npm run dashboard` serves `dashboard.html` and a JSON API on `http://127.0.0.1:4177/` (port from `ASAA_DASHBOARD_PORT`). Endpoints: `/api/status`, `/api/report` (`?refresh=1` forces a rebuild, `?wait=0` returns at once while the first report builds), `/api/health`. The report is built in a worker thread and cached for ten minutes. The page shows overview, projects, checkpoints and filterable findings, with a responsive mobile layout.
