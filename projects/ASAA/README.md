# ASAA project profile

| | |
|---|---|
| Repository | [ASAA1229/ASAA](https://github.com/ASAA1229/ASAA) (local folder `ASAA`) |
| Kind and classification | Product, Professional |
| Stack | React 18 + Vite web client; Python FastAPI + SQLAlchemy + Alembic API |
| Release decision (product repository) | **NO-GO**. Authoritative record: `docs/PROJECT_STATUS.md` and `docs/RELEASE_READINESS.md` in the ASAA repository |
| Facts verified against | `origin/new`, 2026-11-29 |

## 1. Objectives

ASAA is the planned internal operating platform of the organization: one permissioned environment connecting governance, people, finance, procurement, projects and operations, designed around ASAA's own operating model rather than as generic multi-company SaaS. The first release is meant to be a coherent set of validated governance, workforce and finance workflows. It is also the ecosystem's integration hub: it ingests audit events from the other products and provisions users into the shared identity realm.

## 2. Scope and exclusions

**In scope now (executable slice):** accounts payable supplier foundation and purchase requests; accounts receivable customers, invoices and receipts; HR employee records, lifecycle, onboarding and offboarding, leave; restricted compensation and payroll input, review, approval and closure; timesheets and expense claims; master-data ownership and stewardship; governance decision register and authority delegation; organization hierarchy; access reviews and role templates; OIDC sign-in and optional MFA claim enforcement; ecosystem event ingestion.

**Explicitly not in the first release:** recruitment, CRM, portfolio/project/product management, service delivery, inventory and facilities, advanced analytics and AI remain expansion scope unless brought into the approved launch scope. Preview workspaces in the web client must not be represented as operational modules.

**Owner-confirmed policy inputs (2026-11-27):** five-day week, 12 holidays, two sick days a month, nine-hour shifts, two-month probation, quarterly reviews, 15-day notice; India as the initial jurisdiction with configurable country rules; real banking and real transactions stay disabled until the owner activates them with MFA, separate transaction approval, emergency disable and audit; dummy and real data strictly separated.

**Open boundary question:** whether the broader HR, payroll, finance, procurement and customer-operations vision all belongs in this product (ORG-R02, listed in [../../reports/OPEN_QUESTIONS_AND_VALIDATION.md](../../reports/OPEN_QUESTIONS_AND_VALIDATION.md)).

## 3. Functionalities, modules and features

**API modules** (`apps/ap-api/src/`): `asaa_ap` (core, configuration, observability), `asaa_payables`, `asaa_people`, `asaa_workforce_finance`, `asaa_attendance`, `asaa_governance`, `asaa_registers`, `asaa_identity`, `asaa_integration`, `asaa_notifications`, `asaa_delivery`, `asaa_reports`.

**Web workspaces** (`src/`): Administration, People, Payroll, Procurement, Supplier, Receivables, Register, Workforce finance, Platform and Operations panels. The web client exposes connected supplier lifecycle, purchase request, customer/invoice/receipt, timesheet, expense, HR and payroll workflows; other module workspaces are staged previews until their APIs are integrated.

**Operational tooling** (`apps/ap-api/scripts/`): `backup_restore.py`, `db_roles.py`, `e2e_api.py`, `load_test.py`, `purge_integration_events.py`, `retry_ecosystem_events.py`, `seed_demo_workspace.py`, `seed_ecosystem_projects.py`, `seed_identity_fixtures.py`, `smoke_test.py`, `validate_postgresql.py`.

## 4. Technology stack and architecture

- Web client: React 18, Vite 6, lucide-react; tests with Vitest, Testing Library, Node test runner, Playwright and axe-core.
- API: FastAPI, Uvicorn, SQLAlchemy 2, Alembic, psycopg 3, pydantic-settings, PyJWT. Requires Python 3.11 or newer. Dependencies are pinned by `apps/ap-api/constraints.txt`.
- Database: SQLite at `apps/ap-api/asaa_ap.db` for local development; production mode requires PostgreSQL. PostgreSQL 16 migration and API integration checks run in CI (`.github/workflows/postgres-integration.yml`).
- Authentication: generic OIDC authorization code with PKCE, RS256 JWKS verification, MFA assurance-claim hooks. The API fails closed for authenticated routes until the identity settings are configured.
- Deployment assets: `Dockerfile.portal`, `apps/ap-api/Dockerfile`, `deploy/local-prod` (PowerShell and Compose scripts), `monitoring/`, `Jenkinsfile`, `Jenkinsfile.stack`, `render.yaml`, `vercel.json`, `netlify.toml`. No hosting target is selected; operation is local.
- Architecture: domain modules own their records and expose documented contracts; shared services provide identity, authorization, workflow, audit, reference data and integration. Technology is chosen per domain; nothing organization-wide is mandated.

## 5. Epics and sub-epics

Epic IDs are the product register's (`docs/EPIC_REGISTER.md`). Sub-epics are candidates from the original profile and are validated per epic in the product repository. Development states are those recorded by the product on 2026-11-14/15 and are not upgraded here; current evidence-derived task status is in section 8.

| Epic | Name | Candidate sub-epics | Recorded state |
|---|---|---|---|
| ASAA-E01 | Governance and organization administration | organization profile, hierarchy, roles, policy registry, approval matrix, 11 governed register workspaces, audit view | Partial; registers implemented, not fully tested |
| ASAA-E02 | Identity, authentication, authorization | OIDC/PKCE, optional SSO, MFA, sessions, RBAC, provisioning and deprovisioning (SCIM 2.0 adapter vs a fake server) | Partial; real provider not activated |
| ASAA-E03 | People and workforce lifecycle | directory, onboarding/offboarding, role changes, access reviews | Partial; provider sync pending |
| ASAA-E04 | Payroll, leave, timesheets, expenses | time capture, leave, expense claims, payroll input and review | Partial; owner acceptance pending |
| ASAA-E05 | Supplier, procurement, AP | supplier onboarding, purchase requests, approvals, invoices | Partial; external integration pending |
| ASAA-E06 | AR, customer, commercial | customers, invoices, receipts, collections | Partial; billing integration pending |
| ASAA-E07 | Project, product, service delivery | project registry, requirements, milestones, evidence | Planned, unverified |
| ASAA-E08 | Analytics and reporting | reports API, financial reporting workspace; never exposes payroll or salary | Partial; not coordinator-verified |
| ASAA-E09 | Security, privacy, audit | audit events, least-privilege DB roles, incident workflow | Partial |
| ASAA-E10 | CI/CD, release, operations | pipelines, deployment records, monitoring | Partial; release NO-GO |
| ASAA-E11 | Backup, recovery, continuity | encrypted backup and restore, restore tests, RPO/RTO | Partial; production exercise pending |
| ASAA-E12 | Shared ecosystem and data integration | contracts, events, identity federation, data ownership | Planned/partial |

## 6. APIs and integrations

- **Own API:** FastAPI on `http://127.0.0.1:8001`; interactive docs at `/docs` (with its own OIDC client `asaa-api-docs`).
- **Provides:** event ingestion `/api/v1/integration/events` (`asaa.event.v1`); service manifest `/.well-known/asaa-service`; the canonical copies of the shared contracts (`contracts/ecosystem/v1/`: ecosystem registry, event envelope, service manifest).
- **Consumes:** Keycloak realm `asaa` for sign-in (`asaa-portal`), token audience (`asaa-api`) and user provisioning (`asaa-identity-sync` service account); Configuration's policy report indirectly through governance tooling.
- **Owns data domains:** people, finance, ecosystem-events (systems of record, none copied elsewhere). See [../../architecture/SHARED_DATA_ARCHITECTURE.md](../../architecture/SHARED_DATA_ARCHITECTURE.md).
- Details: [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md).

## 7. Constraints that matter when you contribute

Do not use real employee, payroll or financial data. Do not enable real banking. Real values for `ASAA_AP_DATABASE_URL`, `ASAA_AP_JWT_*` and Keycloak client secrets go only in private untracked `.env` files. Maker-checker and separation-of-duties rules are core behavior; do not bypass them to make a demo easier.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 56. **Implemented and integrated on `new`:** 24. **In progress:** 21. **Blocked (owner):** 8. **Not started:** 2. **Out of scope:** 1. **Tested, accepted, released:** 0 each.
- **Not started:** `D1.3` identity-provider and user-lifecycle integration interfaces; `D1.6` payroll workflows (the Phase D plan items; later phases carry related implemented tasks).
- **Blocked on owner decisions:** employee lifecycle beyond approved scope (`E:D3.3`, `E2:D3.3`), supplier onboarding documents and bank-detail verification policy (`E:D3.5`, `E2:D3.6`), project and product management and service-delivery scope (`E:D3.8`, `E:D3.9`, `E2:D3.9`), scheduled backup key, destination and RPO/RTO (`E:D3.12`).
- **Product-side gates** (from the repository's own status, dated 2026-11-13 to 2026-11-20): production database provisioning and TLS, provider-specific SSO and MFA activation, automated identity lifecycle, full security assurance, backup and restore on production, monitoring, deployment rehearsal and business UAT are not evidenced. These are recorded by the product and have not been re-run for this profile.

Evidence is not test evidence: no test, acceptance or release record exists in the governance evidence.

## 9. Local setup and run

Requirements: Node.js and npm (the repository states Node.js 22 or newer; the organization standard is Node 24, see [../../onboarding/DEVELOPER_SETUP.md](../../onboarding/DEVELOPER_SETUP.md)), Python 3.11 or newer, Git. Commands below exist in `package.json` and the README on `new`.

```powershell
cd ASAA
git switch new
npm install
npm run setup:api        # creates apps/ap-api/.venv and installs API + test dependencies
npm run dev              # web on http://localhost:5173, API on http://127.0.0.1:8001, docs at /docs
```

`npm run dev` also creates the API environment on first run, applies migrations (`alembic upgrade head`) and, when the local Keycloak answers on `127.0.0.1:8280`, wires the API's token settings to it. To run one side: `npm run dev:web` or `npm run dev:api`. To migrate manually: `cd apps/ap-api; .venv\Scripts\python.exe -m alembic upgrade head`.

Checks:

```powershell
npm run lint
npm test                 # test:web (Node test runner) + test:ui (Vitest)
npm run build
npm run test:e2e         # Playwright
cd apps/ap-api
.venv\Scripts\python.exe -m compileall -q src tests
.venv\Scripts\python.exe -m pytest -q
```

Configuration: copy `.env.example` (root) and `apps/ap-api/.env.example` to private untracked `.env` files and set `ASAA_AP_DATABASE_URL`, `ASAA_AP_JWT_PUBLIC_KEY` or `ASAA_AP_JWT_JWKS_URL`, `ASAA_AP_JWT_ISSUER`, `ASAA_AP_JWT_AUDIENCE`. Never commit them.

## 10. FAQ and troubleshooting

- **Authenticated routes return unauthorized.** The API fails closed until identity settings exist. Start the identity server first (see the Configuration profile), then restart `npm run dev`, or set the `ASAA_AP_JWT_*` variables.
- **`npm run dev` says the API environment is missing.** Run `npm run setup:api`. It needs Python 3.11 or newer on PATH.
- **Port 5173 or 8001 is busy.** Stop the other process; the web client binds to `127.0.0.1`. Check with `netstat -ano | findstr :5173`.
- **Which database am I on?** SQLite by default. Production mode requires PostgreSQL and `validate_postgresql.py` is the preflight.
- **Where is the demo data?** `apps/ap-api/scripts/seed_demo_workspace.py` seeds dummy data; the local demo login is the local demo user from `identity/.env` in Configuration.
- **Is a green local test a release signal?** No. The product is NO-GO and acceptance is an owner decision.

## 11. Sources

ASAA `README.md`, `package.json`, `apps/ap-api/pyproject.toml`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PROJECT_STATUS.md`, `contracts/ecosystem/v1/`; organization `governance/registry/*.json`; `reports/PROJECT_STATUS.md`.
