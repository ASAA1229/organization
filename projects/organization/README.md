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

## APIs and integrations

No runtime API. The repository publishes machine-readable registries (`governance/registry/*.json`), the governance report (`node scripts/governance.mjs report`, schema `asaa.governance.report.v1`), a local dashboard (`npm run dashboard`, `http://127.0.0.1:4177/`), the requirement-based progress model (`node scripts/docs/progress.mjs`) and the cross-project [integration register](../../architecture/PROJECT_INTEGRATIONS.md). It reads the other repositories' clones and `origin/new`; it never writes to them.

## Database and storage

None. State is JSON files and Markdown in git. `governance/evidence/` holds recorded evidence; `governance/registry/requirements-progress.json` holds the progress register; `backups/` (git-ignored) receives output of `npm run docs:backup`.

## Setup

```powershell setup repo=organization
npm ci
npm run validate
npm run docs:validate
npm run docs:test
```

Needs Node 24. Full list: [organization setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#organization).

## Testing

- `npm run validate` (governance validation, registry and dashboard tests, model); `npm run docs:test` (documentation tooling tests, including the progress model).
- CI on `new`: `Organization governance CI`. The docs workflow (`.github/workflows/docs.yml`) is delivered by the progress pull request.

## Known limitations

- Branch protection on `new`, `dev` and `main` is not verified as enforced.
- Risk and dependency owners are roles with no named holders.
- Progress figures are only as current as the last `--refresh-ci` run; there is no scheduled refresh.
- No cross-repository integration test run exists.

## Exclusions

Reports and baselines never authorize code, merge, deploy, purchase or release. No secrets or personal data. No paid tooling.

## Run

`npm ci`, then `npm run validate` and `npm run docs:check`. See [organization setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#organization).

## Current monitoring — 2026-12-02

**Documentation/governance readiness estimate: 68.0%.** Organization governance CI passed on new head `bbe28cd0` (46718320587). The repository remains documentation/governance-only; it is not a product-code repository. Current work is to reconcile project profiles, requirements, onboarding, epic/task registers and historical status statements with the authoritative project repositories. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
