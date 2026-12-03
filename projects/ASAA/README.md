# ASAA — Profile

Evidence base: `ASAA1229/ASAA` `origin/new` at `5b934f1` (2026-11-30).

## Purpose

ASAA is the planned internal enterprise operating platform: governance, people, finance and operational workflows with shared identity, authorization, workflow and audit services. It is not a generic multi-company SaaS product.

## Functionality (implemented foundations, per repository README)

Accounts Payable supplier and purchase-request workflow; Accounts Receivable customer, invoice and receipt foundation; HR employee records, lifecycle, leave and assets; onboarding/offboarding templates; restricted compensation and payroll input/review workflows; master-data ownership; governance decision register and delegations; access reviews and role templates; OIDC Authorization Code + PKCE plumbing with MFA-claim hooks (provider activation Pending); timesheets; expense claims.

## Status by dimension

| Dimension | State |
|---|---|
| Development | Since the previous profile, merged to `new`: dummy-mode banking adapter with payment approval workflow and safeguards (no real bank connection), PO close and short-close, engagement time summary, headcount, payroll summary and project status reports, business domains, analytics integration, ecosystem v1 consumer contract tests, PostgreSQL migration test |
| Testing | Repository CI tests only; fresh-clone result recorded in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md); no UAT |
| DevOps | `ASAA API quality checks` and `ASAA PostgreSQL integration` succeeded on `5b934f1`; no deployment evidence |
| Release | Not release-ready; owner acceptance not recorded |

## Modules

| Path | Responsibility |
|---|---|
| `src/`, `public/` | React 18 / Vite web client |
| `apps/ap-api` | Python API service (Alembic, PostgreSQL 16, `pyproject.toml`) |
| `contracts/ecosystem/v1` | Canonical ecosystem registry, event envelope and service manifest schemas |
| `deploy/`, `monitoring/`, `ci/`, `Jenkinsfile*` | Delivery and monitoring assets |
| `docs/` | Architecture, requirements, epics, testing, operations, release readiness |

## APIs and integrations

- Python FastAPI service in `apps/ap-api`; interactive docs at `/docs` when running. Route prefixes under `/api/v1/`: `ap`, `ar`, `hr`, `onboarding`, `payroll`, `attendance`, `workforce-finance`, `banking` (dummy mode), `delivery`, `master-data`, `governance`, `authorization`, `administration`, `identity-sync`, `registers`, `reports`, `notifications`, `operations`, `integration`.
- Authenticated routes fail closed until the RS256 settings (`ASAA_AP_JWT_PUBLIC_KEY`, `ASAA_AP_JWT_ISSUER`, `ASAA_AP_JWT_AUDIENCE`) are set. Identity adapters: Keycloak and SCIM (`apps/ap-api/src/asaa_identity/`); OIDC Authorization Code + PKCE sign-in in the web client.
- Ecosystem: `POST /api/v1/integration/events` ingests `asaa.event.v1` events from JARVIS, Templates and Portfolio; `GET /api/v1/operations/ecosystem` probes their service manifests; ASAA serves its own manifest at `/.well-known/asaa-service`. Per-integration status: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md).
- Not served: `/api/v1/employees` and `/api/v1/departments`, the paths Configuration's ASAA client calls (ASAA has `/api/v1/hr/employees`).

## Database and storage

Default local database is SQLite (`apps/ap-api/asaa_ap.db`). Production mode (`ASAA_AP_ENVIRONMENT=production`) requires PostgreSQL 16. Schema changes are Alembic migrations (`apps/ap-api/migrations/versions`, 32 files). `apps/ap-api/scripts/backup_restore.py` and `validate_postgresql.py` cover backup/restore and the production preflight. Production provisioning, TLS and capacity validation are not done.

## Setup

```powershell setup repo=ASAA
npm install
npm run setup:api
npm run lint
npm test
```

Run both services with `npm run dev` (web `http://localhost:5173`, API `http://127.0.0.1:8001`). Before first API use run `python -m alembic upgrade head` from `apps/ap-api` with the `.venv` interpreter. More: [ASAA setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#asaa).

## Testing

- Web: `npm test` (identity-URL policy test and Vitest UI tests), `npm run test:e2e` (Playwright and axe specs in `tests/e2e`).
- API: pytest from `apps/ap-api` (56 test modules in `apps/ap-api/tests`), including PostgreSQL migration and integration tests that CI runs against PostgreSQL 16.
- CI on `new`: `ASAA API quality checks`, `ASAA Web CI`, `ASAA PostgreSQL integration`, plus monitoring and deployment-rehearsal workflows. Current results are in the generated CI table in [Project status](../../reports/PROJECT_STATUS.md).

## Known limitations

- Banking is a dummy-mode adapter; there is no live bank connection and payment functions stay excluded.
- Module workspaces other than the supplier, purchase, receivable, timesheet, expense, HR and payroll flows are staged previews in the web client (repository README).
- Provider-specific SSO/MFA activation, automated provisioning and deprovisioning, organization policy and UAT are open.
- The Playwright specs are not observed running in CI; no live run against JARVIS, Templates, Portfolio or Configuration is recorded.

## Exclusions

Not a production-ready payroll or finance system. Production release, live identity-provider activation and ecosystem-wide role claims are Pending. Connected projects keep their own repositories and requirements.

## Status

Baseline 64 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [ASAA setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#asaa).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 59 percent complete, a Node.js/Express backend, Android/iOS consumers and `src/api/openapi.yaml`. The API is the Python service in `apps/ap-api`, and no iOS client exists in this ecosystem. Those statements had no cited evidence and are superseded. Baseline percentages are from the Phase D master prompt (`governance/registry/projects.json`), not measured progress.

## Current monitoring — 2026-12-02

**Weighted epic progress: 47.9%.** Main head `0775d5de` has successful monitoring, Web, API quality and PostgreSQL integration workflows (46728025408, 46728025118, 46728024987, 46728024815). Dev's application checks passed, but its Organization gates failed. Release remains NO-GO; identity/MFA, business UAT, independent security, production recovery and operations remain open. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
