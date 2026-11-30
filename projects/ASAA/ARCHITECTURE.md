# ASAA Architecture

Evidence base: `ASAA1229/ASAA` `origin/new` at `5b934f1` (2026-11-30); read from `package.json`, `apps/ap-api/pyproject.toml`, route modules and the repository README. This page replaces an earlier description (Node.js/Express, Kafka, `src/api/openapi.yaml`) that no file on `new` supports.

```text
Browser --> React 18 / Vite portal (src/, public/) --OIDC PKCE--> identity provider (Keycloak realm from Configuration)
Portal --> FastAPI service (apps/ap-api, /api/v1/*) --> SQLAlchemy --> SQLite (local) or PostgreSQL 16 (production)
Other ASAA1229 services --asaa.event.v1--> /api/v1/integration/events
FastAPI /api/v1/operations/ecosystem --probes--> service manifests of the other projects
```

| Layer | Technology (cited) | Notes |
|---|---|---|
| Web client | React 18, Vite 6, lucide-react (`package.json`) | Vitest, Testing Library, Playwright, axe |
| API | Python 3.11+, FastAPI (`apps/ap-api/pyproject.toml`) | Modules per domain: `asaa_ap`, `asaa_people`, `asaa_workforce_finance`, `asaa_banking`, `asaa_governance`, `asaa_identity`, `asaa_integration`, `asaa_notifications`, `asaa_reports`, `asaa_registers`, `asaa_attendance`, `asaa_delivery`, `asaa_payables` |
| Persistence | SQLAlchemy, Alembic (32 migrations), SQLite or PostgreSQL 16 | Production mode requires PostgreSQL |
| Identity | OIDC Authorization Code + PKCE, RS256 JWKS verification, Keycloak and SCIM adapters | Provider activation pending |
| Events | Outbox with retry and dead-letter, ingest with producer binding | `apps/ap-api/src/asaa_integration/` |
| Delivery | Docker (`Dockerfile.portal`), `deploy/local-prod`, `deploy/docker-compose.yml`, Jenkinsfiles, `monitoring/` | Deployment rehearsal workflow exists |

Contracts: `contracts/ecosystem/v1` (registry, event envelope, service manifest schemas). Integration status: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md). Profile: [ASAA](README.md).
