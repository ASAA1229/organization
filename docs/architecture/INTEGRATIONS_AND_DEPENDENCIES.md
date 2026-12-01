# APIs, Integrations, Dependencies and Shared Infrastructure

Source of truth: `governance/registry/dependencies.json`, `contracts.json`, `identity.json`, `shared-tooling.json`. Generated tables (every row): [GENERATED_REGISTRY_TABLES.md](../registers/GENERATED_REGISTRY_TABLES.md). This page explains them.

State as of `origin/new` heads on 2026-11-30: Configuration `b161b9d`, ASAA `5b934f1`, JARVIS `9e28ac9`, Templates `a770600`, Portfolio `c43783b`, organization `41cefc4`. Integration status below is development evidence only; no live cross-project integration, deployment or owner acceptance is recorded.

Per-integration consumer and implementation evidence (file paths) for the five requested integrations is in the [project integration register](../../architecture/PROJECT_INTEGRATIONS.md). It found two differences from the registry below: Templates is not listed as a consumer of `DEP-IDENTITY` although it has optional single sign-on against the same realm, and no dependency records Configuration reading ASAA employees and departments (a call ASAA does not serve on `new`).

## Cross-project dependencies

| ID | Provider to consumers | Interface | Status |
|---|---|---|---|
| DEP-POLICY-GATE | Configuration to four repos | Policy report JSON from `checks/check-all.mjs --json` | active-in-code |
| DEP-IDENTITY | Configuration to three repos | OIDC issuer `http://127.0.0.1:8280/realms/asaa` (loopback only) | active-in-code |
| DEP-EVENTS | ASAA to three repos | `asaa.event.v1` envelope POSTed to `/api/v1/integration/events` | active-in-code |
| DEP-SERVICE-MANIFEST | organization to four repos | `/.well-known/asaa-service` manifest and ecosystem registry | active-in-code |
| DEP-AI-GATEWAY | JARVIS to one repo | OpenAI chat-completions subset (`/v1`), disabled by default, offline fallback | active-in-code |
| DEP-JARVIS-TEMPLATES | JARVIS to Templates | `GET /v1/health`, `POST /v1/chat/completions`, site key, disabled by default | active-in-code |
| DEP-GOVERNANCE-REPORT | organization to all | `asaa.governance.report.v1` from `scripts/governance.mjs report` | active-in-code |
| DEP-SHARED-ASSETS | organization to Portfolio, Templates | Asset storage, rights, retention | candidate (no owner, no contract) |
| DEP-CI-ARTIFACTS | organization to four repos | Pipeline conventions, credentials, artifact provenance | planned (no contract defined; mock provider interfaces exist in JARVIS and Templates, live Jenkins/Nexus disabled until owner approval) |

Owners are roles, not named people; several roles have no named holder yet (risk ORG-R10).

## Service endpoints seen in source

| Service | Local address | Evidence |
|---|---|---|
| ASAA web / API / API docs | `localhost:5173` / `127.0.0.1:8001` / `/docs` | ASAA README |
| Templates web / API | `127.0.0.1:5000` / `127.0.0.1:4000` | Templates README |
| Keycloak (identity) | `127.0.0.1:8280`, realm `asaa` | `identity.json`, DEP-IDENTITY |
| Governance dashboard | `127.0.0.1:4177` | `scripts/dashboard.mjs` |

## Shared infrastructure

- Configuration also hosts the endpoint-platform backend (`platform/server`, SQLite, loopback) and web admin/portal; it consumes Keycloak but live end-to-end is Pending.
- ASAA banking is a dummy-mode adapter only (no real bank connection; payment functions remain excluded per owner rules).
- JARVIS has a Jenkins REST provider (disabled by default) and a free local artifact repository; Portfolio calls the JARVIS gateway only through a mock-server-tested contract.
- Keycloak identity (Configuration), local and loopback only; external identity providers disabled by policy.
- PostgreSQL: ASAA (16) and Templates (local private cluster).
- CI: GitHub Actions for validation; Jenkinsfiles exist in each product repo; paid Nexus paused (zero-cost rule).
- Shared release and supply-chain scripts are copied between repos and have diverged; consolidation is an open owner decision (`shared-tooling.json`).

## Third-party and paid services

None approved. Zero cost is the default; any paid tool, service or AI needs explicit owner approval with a cost case.
