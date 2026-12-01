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

## Exclusions

Not a production-ready payroll or finance system. Production release, live identity-provider activation and ecosystem-wide role claims are Pending. Connected projects keep their own repositories and requirements.

## Status

Baseline 64 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [ASAA setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#asaa).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 59 percent complete, a Node.js/Express backend, Android/iOS consumers and `src/api/openapi.yaml`. The API is the Python service in `apps/ap-api`, and no iOS client exists in this ecosystem. Those statements had no cited evidence and are superseded. Baseline percentages are from the Phase D master prompt (`governance/registry/projects.json`), not measured progress.
