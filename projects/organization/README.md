# organization — Profile

Evidence base: this repository, `origin/new` at `41cefc4` (2026-11-30).

## Purpose

Documentation-only governance home for the six-repository ASAA1229 ecosystem: registry, ownership, risk and dependency tracking, change control, onboarding and status reporting. No product code lives here; the Node scripts are governance tooling.

## Modules

| Path | Responsibility |
|---|---|
| `governance/registry/*.json` | Single cross-project registry (projects, dependencies, contracts, risks, backlog, identity, data domains, shared tooling) |
| `governance/evidence/evidence.json` | Reviewed task evidence records |
| `scripts/` | `validate-governance.mjs`, `governance.mjs` (report, model, progress, trace), `dashboard.mjs`, `check-links.mjs`, `generate-registers.mjs` |
| `.github/workflows/` | `governance-ci.yml` (validation, docs quality, ecosystem report), `change-control.yml` (reusable PR check) |
| `docs/`, `onboarding/`, `projects/`, `reports/` | Human documentation, see the [docs index](../../docs/INDEX.md) |

## Exclusions

Reports and baselines never authorize code, merge, deploy, purchase or release. No secrets or personal data. No paid tooling.

## Run

`npm ci`, then `npm run validate` and `npm run docs:check`. See [organization setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#organization).
