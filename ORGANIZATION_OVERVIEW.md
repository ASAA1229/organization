# ASAA organization overview

## Identity

ASAA is the umbrella organization and technology ecosystem for its products, shared engineering capabilities and any future approved work. The GitHub organization is [ASAA1229](https://github.com/ASAA1229). Do not use a former organization or company name unless the owner reintroduces it.

Legal entity, jurisdiction, registration, named role holders and commercial terms are not established in the repositories. They are open owner items, listed in [reports/OPEN_QUESTIONS_AND_VALIDATION.md](reports/OPEN_QUESTIONS_AND_VALIDATION.md). Do not make commitments on ASAA's behalf.

## Purpose

Build, operate, govern and continuously improve useful software products and technology services, with consistent governance, reusable engineering, AI assistance with human approval, clear ownership, and cost, security and privacy discipline. The full charter is in [organization/CHARTER.md](organization/CHARTER.md).

## The six repositories

| Repository | Kind | What it is | Main technology (verified on `new`) |
|---|---|---|---|
| [ASAA](https://github.com/ASAA1229/ASAA) | Product | Enterprise operating platform: governance, people, finance and workforce workflows | React 18 + Vite web client (`src/`), FastAPI/SQLAlchemy API (`apps/ap-api`), Alembic migrations, SQLite locally and PostgreSQL |
| [JARVIS](https://github.com/ASAA1229/JARVIS) | Product | Local-first personal AI assistant: chat, voice, desktop HUD, guarded automation, memory, companion devices | TypeScript on Node.js, Ollama, browser HUD and Studio, Android app (Gradle), VS Code and browser extensions |
| [Templates](https://github.com/ASAA1229/Templates) | Product | Private internal platform for governed software templates and project generation | npm workspaces: React + Vite web, Express 5 API, Prisma on PostgreSQL, shared Zod contracts |
| [Portfolio](https://github.com/ASAA1229/Portfolio) | Product | Multi-profile cinematic portfolio with an owner-only admin CMS | TanStack Start + Vite, Cloudflare Workers-style runtime (`wrangler.jsonc`, R2 binding), Vitest, Playwright |
| [Configuration](https://github.com/ASAA1229/Configuration) | Shared foundation | Policy, dependency approval, data-locality checks and the local Keycloak identity server | Dependency-free Node.js checks, PowerShell scripts, Keycloak 26 in Docker Compose |
| [organization](https://github.com/ASAA1229/organization) | Shared foundation | This repository: documentation, governance registry, evidence-derived progress and change control | Markdown, JSON registry, Node.js governance scripts |

The registry entry for each is in [governance/registry/projects.json](governance/registry/projects.json). Product repositories keep their own architecture and release cycle; shared standards do not imply shared databases, deployments, credentials or unrestricted data access.

## How they connect

- **Identity:** Configuration runs one local Keycloak realm named `asaa` at `http://127.0.0.1:8280/realms/asaa`. ASAA, JARVIS, Templates and Portfolio each have clients in that realm.
- **Events:** JARVIS, Templates and Portfolio send `asaa.event.v1` audit envelopes to ASAA over HTTP. ASAA stores them as ecosystem events.
- **Service discovery:** each product serves a service manifest at `/.well-known/asaa-service`.
- **AI:** JARVIS exposes an optional, disabled-by-default OpenAI-compatible gateway that Portfolio and Templates may call.
- **Policy:** Configuration's policy report (`checks/check-all.mjs`) is consumed by the governance tooling here.

Details: [architecture/ECOSYSTEM_ARCHITECTURE.md](architecture/ECOSYSTEM_ARCHITECTURE.md) and [architecture/PROJECT_INTEGRATIONS.md](architecture/PROJECT_INTEGRATIONS.md).

## Classification

Work is **Professional** by default. It is **Personal** only when the owner explicitly declares a project personal (unpaid, limited to close friends or family). Never infer Personal from subject matter.

## Operating constraints

- Operating cost ceiling is zero until the owner authorizes investment. Jenkins is in use; Nexus is paid and intentionally paused.
- Systems are deployed locally until the owner decides the business is ready for production.
- Real secrets live only in private, git-ignored `.env` files or an approved secret store. Never in source, logs or reports.
- The owner controls branch promotion, production release and paid spending.
- Standard branches in every repository: `main`, `dev`, `new`, `fix`, `test`. Routine work targets `new`.

## Current state in one paragraph

Every product is a substantial local implementation and none has been released. Evidence-derived status, checkpoint results and blockers are generated from the governance tooling and recorded in [reports/ORGANIZATION_STATUS.md](reports/ORGANIZATION_STATUS.md), [reports/PROJECT_STATUS.md](reports/PROJECT_STATUS.md) and [reports/DEVELOPMENT_CHECKPOINTS.md](reports/DEVELOPMENT_CHECKPOINTS.md). Each product repository also carries its own `docs/PROJECT_STATUS.md`, which is authoritative for that repository's maturity and release decision.

## Glossary

| Term | Meaning |
|---|---|
| `new` | Default target of routine pull requests in every repository |
| Promotion | A pull request `new` to `dev`, or `dev` to `main`, authorized by the owner |
| Evidence | A verifiable record: commit, merged pull request, test run, acceptance or release record |
| Registry | JSON files under `governance/registry/` that model projects, dependencies, contracts and data domains |
| Realm `asaa` | The single Keycloak realm that issues tokens for the ecosystem |
