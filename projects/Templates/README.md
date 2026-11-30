# Templates project profile

| | |
|---|---|
| Repository | [ASAA1229/Templates](https://github.com/ASAA1229/Templates) (local folder `Templates`) |
| Kind and classification | Product, Professional, internal only |
| Stack | npm workspaces: React + Vite web (`apps/web`), Express 5 API (`apps/api`), Prisma on PostgreSQL, shared TypeScript/Zod contracts (`packages/contracts`) |
| Release decision (product repository) | Employee rollout **NO-GO** until all P0 evidence and owner approval exist. Authoritative record: `docs/PROJECT_STATUS.md` in the Templates repository |
| Facts verified against | `origin/new`, 2026-11-29 |

## 1. Objectives

A private internal platform where ASAA management and employees discover, review, configure and generate reusable software-project templates and engineering assets, reducing repeated work and giving a governed path from requirements and project setup through development, verification, release and operations.

## 2. Scope and exclusions

**In scope:** authentication, account roles, session controls and audit; project and requirements management, dashboard and permission-aware search; a private catalog and a local manifest-driven template library; project blueprints, preview and generation with provenance and integrity; local Git and environment workspace foundations; project-to-template submission with maintainer review; 25 initial website demo packages across five business types; ZIP export; an offline Linux/AIX environment snapshot tool.

**Exclusions and boundaries:**

- It is an internal engineering workspace, not a public marketplace. External organizations, public publishing, client deployment and paid services are outside current authorization.
- Operating spend stays zero until the owner authorizes otherwise. The owner retains ultimate platform authority; admin and member permissions do not imply ownership.
- JARVIS is a separate product. Only explicitly approved company-safe capabilities cross a dedicated adapter; personal memory, personal permissions and private device capabilities are excluded.
- Generated projects are independent of source templates; template updates never silently overwrite generated work.
- Demo forms are non-submitting, sample commerce does not process payments, healthcare examples are fictional and not medical advice.
- Real remote Git credentials and production deployment are deferred until authorized.

Not yet complete (per the product): template certification, broader multi-stack generation, end-to-end authentication verification and MFA policy, endpoint-level authorization verification, isolated build and test execution, complete export and repository provisioning, and production operations.

## 3. Functionalities, modules and features

API modules (`apps/api/src/modules`): `ai`, `audit`, `auth`, `authoring`, `catalog`, `collaboration`, `connectors`, `dashboard`, `delivery`, `execution`, `export`, `generation`, `integration`, `ops`, `projects`, `requirements`, `search`, `tools`, `workspace`; plus `certification` and `execution` outside `modules`, `cli` commands and `integrations/jarvis.ts`.

Web (`apps/web/src/features`): the React application over those modules.

Other: `catalog/` (machine-readable template and sector coverage registry), `tools/env-snapshot/` (Python standard-library snapshot tool producing TXT and JSON reports, Linux and AIX only, offline, read-only), `config/environments`, `deploy/free-tier` and `deploy/local-prod`, `scripts/` (local database helper, smoke, backup and restore check, generated-output validation, package-manager check).

## 4. Technology stack and architecture

- Modular monolith: one Express API with feature modules, one React SPA, one PostgreSQL database through Prisma 6; shared Zod contracts.
- Node.js 24.16.0 (`.nvmrc`, `engines` is `>=24.0.0 <25`), npm 11 or newer. Tooling: TypeScript 5.9, ESLint, Prettier, Vitest, Playwright, `concurrently`, `tsx`.
- Web port 5000 proxies `/api` to the API on 4000. Both bind to loopback.
- Untrusted template code and generated output are kept away from the trusted API process (execution and certification modules).

## 5. Epics and sub-epics

Epic IDs from the product register (`docs/EPIC_REGISTER.md`, reconciled 2026-11-14/15).

| Epic | Name | Candidate sub-epics | Recorded state |
|---|---|---|---|
| TMP-E01 | Platform foundation and modular architecture | contracts, API, web, database, migrations, configuration | Implemented locally |
| TMP-E02 | Internal access, roles, governance | employee and management identity, RBAC, MFA, audit | Implemented locally |
| TMP-E03 | Taxonomy, sectors, divisions | categories, sectors, tagging, custom divisions | Docs present; 25 demo packages |
| TMP-E04 | Catalog, demo templates, lifecycle | metadata, previews, lifecycle states, compatibility | Implemented locally |
| TMP-E05 | Visual builder and source configuration | workspace file editor, diff, history, validation | Partial |
| TMP-E06 | Workspaces, versioning, collaboration | files, history, release pinning, two-person release lifecycle | Implemented locally |
| TMP-E07 | AI-assisted creation | scaffolding, review, usage controls | Target scope, not assessed |
| TMP-E08 | ZIP, GitHub, deployment pathways | ZIP export, Git hand-off, deployment adapters | ZIP export implemented; Git hand-off and deploy not authorized |
| TMP-E09 | QA, security, documentation | template validation, dependency checks, accessibility | Implemented locally |
| TMP-E10 | Offline Linux/AIX environment snapshot | collection profiles, TXT and JSON reports, no network | In development at the time of the register |
| TMP-E11 | Operations, monitoring, assets, connectors | backup, readiness, connector registry | Partial; live Jenkins/Nexus pending |

## 6. APIs and integrations

- **Own API:** Express on `http://127.0.0.1:4000`, service manifest `/.well-known/asaa-service`, `X-Request-ID` echoed.
- **Consumes:** Keycloak (client `templates-web`, optional SSO when `TEMPLATES_OIDC_ISSUER`, `_CLIENT_ID` and `_CLIENT_SECRET` are all set); ASAA event ingestion through the `templates-events` service account (`apps/api/src/modules/integration/events.ts`); JARVIS mini-features (summarize, classify, review-assist) through a disabled-by-default client (`apps/api/src/integrations/jarvis.ts`).
- **Owns data domain:** templates catalog, releases and delivery ledger.
- Details: [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md).

## 7. Constraints that matter when you contribute

Treat imported assets and generated output as untrusted until provenance, licence, security and functional checks pass. Never include secrets or client-sensitive data in a template. Each new template needs ownership, licence, stable ID, manifest, dependency and compatibility records. Do not put passwords in shell history, source or commits.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 53. **Implemented and integrated on `new`:** 32. **In progress:** 21. **Blocked:** 0. **Not started:** 0. **Tested, accepted, released:** 0 each.
- **Product-side gates:** a recent clean `npm run validate`, `npm run smoke` and browser E2E run on the exact head; certification of all template packages; end-to-end authentication and MFA verification; native AIX and container validation of the snapshot tool; live Jenkins and Nexus (paused); production operations. The product's own register records agent-reported validate, smoke and E2E results, and a coordinator rerun that was inconclusive on Windows (EPERM on the Prisma engine DLL).

## 9. Local setup and run

Requirements: Node.js 24.16.0, npm 11 or newer, Git, and PostgreSQL server tools on PATH (`initdb`, `pg_ctl`, `psql`). No Docker needed. Commands are from the README and `package.json` on `new`.

```powershell
cd Templates
git switch new
npm ci
npm run db:local -- init    # private PostgreSQL cluster in .local/pgdata (loopback, port 54329), writes apps/api/.env
npm run db:deploy           # apply Prisma migrations
npm run owner:init -w @asaa/api   # interactive owner account setup; do not put the password in history
npm run dev                 # web http://127.0.0.1:5000, API http://127.0.0.1:4000
```

If PostgreSQL is managed separately, create `apps/api/.env` from `apps/api/.env.example` and set `DATABASE_URL` and `TEST_DATABASE_URL`.

Checks: `npm run validate` (format check, lint, typecheck, tests, build), `npm run smoke`, `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`. Browser tests: `cd apps/web; npx playwright install chromium; cd ../..; npm run test:e2e`. Other: `npm run backup:db`, `backup:verify`, `backup:restore-check`, `npm run certify:templates -w @asaa/api`, `npm run demo:seed -w @asaa/api` (local demo user), `npm run check:pm`, `npm run audit:deps`.

Snapshot tool (no install needed): `python tools/env-snapshot/env_snapshot.py --list-collectors`. On Windows every collector reports "unsupported" with exit code 0; it collects on Linux and AIX.

## 10. FAQ and troubleshooting

- **`npm ci` or engines error about Node.** The engines range is `>=24.0.0 <25`; use Node 24 (see `.nvmrc`). Node 26 is outside the declared range.
- **`initdb` not found.** Install PostgreSQL and put its `bin` folder on PATH, or use your own database and set `DATABASE_URL`.
- **Port 5173 or 5000 is occupied.** Vite's port can be overridden with `WEB_PORT`; the API uses `PORT` (and `WEB_ORIGIN` must match the web origin). Find the owner with `netstat -ano | findstr :5000`.
- **Prisma engine EPERM on Windows during typecheck.** Seen once in a coordinator rerun; stop running Node processes holding the engine DLL and retry. Treat a failure as a failure, not as "inconclusive".
- **Where is the API `.env`?** `apps/api/.env`, generated by `npm run db:local -- init` and git-ignored. Do not commit it.
- **Can I enable the AI features?** They are off by default (`AI_ENABLED`); JARVIS use needs a site key and owner approval.

## 11. Sources

Templates `README.md`, `package.json`, `.nvmrc`, `apps/api/package.json`, `apps/api/.env.example`, `docs/EPIC_REGISTER.md`, `docs/DEVELOPMENT.md`, `tools/env-snapshot/README.txt`; organization `reports/PROJECT_STATUS.md`.
