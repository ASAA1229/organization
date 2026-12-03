# Templates — Profile

Evidence base: `ASAA1229/Templates` `origin/new` at `a770600` (2026-11-30).

## Purpose

A private internal platform where ASAA staff discover, review, configure and generate reusable software-project templates and engineering assets.

## Status by dimension

| Dimension | State |
|---|---|
| Development | Since the previous profile, merged to `new`: portable root filesystem probe fix in the environment snapshot (PR 23); Environment Snapshot remains in development |
| Testing | Repository tests only; fresh-clone result in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md) |
| DevOps | `CI` succeeded on `a770600`; no deployment |
| Release | Not release-ready; owner acceptance not recorded |

## Modules

| Path | Responsibility |
|---|---|
| `apps/web` | React + Vite web application (port 5000) |
| `apps/api` | Node.js + Express API with Prisma and PostgreSQL (port 4000) |
| `packages/contracts` | Shared TypeScript/Zod contracts |
| `catalog/`, `tools/` | Manifest-driven template library and tool manifest |
| `config/`, `deploy/`, `ci/`, `Jenkinsfile` | Configuration and delivery assets |

## Functionality

Authentication and roles, audit, projects and requirements, permission-aware search, private catalog, blueprints, preview and generation with provenance, local Git/environment workspace, template submission and maintainer review, 25 website demo packages.

## APIs and integrations

- Express API (`apps/api`, `http://127.0.0.1:4000`) under `/api`: `auth`, `projects` (with `requirements`, `workspace`, `collaboration`, `jobs`, `delivery`), `catalog` and `catalog/taxonomy`, `templates`, `generations`, `releases`, `tools`, `search`, `dashboard`, `ai`, `connectors`, authoring and ops routes. Shared Zod contracts are in `packages/contracts`.
- Ecosystem: producer of `asaa.event.v1` events into ASAA through a durable outbox (`apps/api/src/modules/integration/events.ts`), service manifest, optional single sign-on through the shared Keycloak realm (client `templates-web`), optional JARVIS mini-features client. All disabled unless configured. Status per integration: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md).

## Database and storage

PostgreSQL through Prisma (`apps/api/prisma/schema.prisma`; models include `Project`, `Requirement`, `CatalogItem`, `ProjectGeneration`, `TemplateRelease`, `ExecutionJob`, `AsaaEventOutbox`, `AuditEvent`). `npm run db:local -- init` creates a private local cluster under `.local/pgdata` with `templates_dev` and `templates_test`. The template library is files under `apps/api/template-library`; generated projects are written to a local workspace. Backup, verify and restore-check: `npm run backup:db`, `backup:verify`, `backup:restore-check`.

## Setup

```powershell setup repo=Templates
npm install
npm run db:local -- init
npm run validate
```

Needs Node 24.x, npm 11 or newer and PostgreSQL tools (`initdb`, `pg_ctl`, `psql`) on PATH. Then `npm run dev` (web `http://127.0.0.1:5000`) and first-time owner setup with `npm run db:deploy` and `npm run owner:init -w @asaa/api`. More: [Templates setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#templates).

## Testing

- `npm run validate` (format check, lint, typecheck, tests, build); `npm run smoke`; `npm run test:e2e` (Playwright, 11 specs in `apps/web/e2e`).
- 37 API test files in `apps/api/test`; they need the local test database.
- CI (`CI` workflow on `new`): dependency audit, migrate, validate, smoke, template certification, E2E, generated-file validation.
- A fresh-clone run on 2026-11-30 recorded 23 failing API tests until the separate `templates_test` database was migrated; details in [Project setup and FAQ](../../onboarding/PROJECT_SETUP_AND_FAQ.md#templates).

## Known limitations

- Template certification, broader multi-stack generation, complete endpoint-level authorization verification, end-to-end MFA policy and complete repository provisioning remain open (repository README).
- Connectors have mock implementations; no external publishing or client deployment is authorized.
- No live run against ASAA, JARVIS or the shared realm is recorded; no owner acceptance.

## Exclusions

Internal only: not a public marketplace; no external organizations, public publishing, client deployment or paid services. Template certification, multi-stack generation and end-to-end MFA policy are Pending.

## Status

Baseline 74 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [Templates setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#templates).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 69 percent complete and a REST rendering service for code, document and configuration templates. Those statements had no cited evidence and are superseded by this page.

## Current monitoring — 2026-12-02

**Weighted workstream progress: 73.3%.** CI passed on new head `1e3fafa7` (46723386539). Live execution isolation, manual accessibility, native Linux/AIX Environment Snapshot acceptance, operational recovery and owner acceptance remain open. Release remains NO-GO. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
