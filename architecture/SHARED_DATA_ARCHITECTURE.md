# Shared data architecture

**Status:** the direction below was approved by the owner on 2026-11-25 (see [DEC-OWN-02, DEC-OWN-03](../governance/DECISIONS.md)). The system-of-record table in section 3 is verified from repository code and the registry. The logical database topology in section 4 is a proposal: it is not a claim that those databases exist. Physical databases, schemas and APIs must be verified in each project before any migration.

## 1. Approved direction

- Hybrid model: centralized local database infrastructure, with domain-separated schemas by default and separate databases only where isolation, security, scale or workload justifies them.
- PostgreSQL for relational data and transactions. MongoDB only for a demonstrated document-storage need.
- Centralized identity and versioned APIs or services are the default cross-project access path. Direct database access across projects is exceptional: documented justification, least-privilege service identity, explicit data ownership.
- Operating cost ceiling is zero; use the owner's existing local PostgreSQL and MongoDB, dummy data until real data is authorized, and request connection details only when a task needs them. Real connection strings live in private git-ignored `.env` files.
- No duplicate master records and no cross-database foreign-key assumptions.

## 2. What each product actually uses today

| Product | Persistence (verified on `new`) |
|---|---|
| ASAA | SQLAlchemy and Alembic. SQLite at `apps/ap-api/asaa_ap.db` by default locally; production mode (`ASAA_AP_ENVIRONMENT=production`) requires PostgreSQL. PostgreSQL 16 migration and API integration run in `.github/workflows/postgres-integration.yml` |
| JARVIS | Local encrypted state and stores under `src/stores`, `src/memory` and related modules (file-based); no external database |
| Templates | PostgreSQL through Prisma (`apps/api/prisma/schema.prisma`). `npm run db:local -- init` creates a private cluster under `.local/pgdata` with databases `templates_dev` and `templates_test` |
| Portfolio | Profile content, images and resumes through its storage layer (`src/lib/profile-storage.ts`); resumes in a Cloudflare R2 binding `RESUME_BUCKET` (`wrangler.jsonc`) |
| Configuration | JSON files (`policy/`, `environments/`) plus the Keycloak realm in Keycloak's own dev-file storage under `identity/data` (git-ignored) |
| organization | JSON registry and evidence under `governance/` |

MongoDB is not used by any repository on `new`. Whether any domain needs it is undecided.

## 3. Data domains and systems of record

From [governance/registry/data-domains.json](../governance/registry/data-domains.json) (evidence from repository code, 2026-11-22). A `null` means an owner decision is still required, not that the value is "none".

| Domain | System of record | Consumers | Producers | Personal data | Synchronization |
|---|---|---|---|---|---|
| People (employee and workforce records) | ASAA | none | | yes | none: not copied to other projects |
| Finance (AP, AR, payables) | ASAA | none | | no | none |
| Ecosystem events (ingested audit events) | ASAA | none | JARVIS, Templates, Portfolio | no | `asaa.event.v1` POSTs; producers keep their own audit store; retention 180 days, configurable (owner-approved 2026-11-18) |
| Identities (users and service identities) | Configuration (Keycloak realm `asaa`) | ASAA, JARVIS, Portfolio | | yes | OIDC tokens; ASAA provisions users through the `asaa-identity-sync` service account |
| Devices (pairings, sessions, approvals) | JARVIS | none | | yes | none: stays in JARVIS |
| Templates catalog, releases, delivery ledger | Templates | none | | no | none: exports are recorded in the Templates delivery ledger |
| Profiles, media and resumes | Portfolio | none | | yes | none: the four profiles are isolated inside Portfolio |
| Dependency and policy records | Configuration | organization | | no | `asaa.configuration.policy-report.v1` |
| Governance registry (projects, risks, dependencies, backlog, evidence) | organization | all five others | | no | `asaa.governance.report.v1` |

For every domain the registry still lacks an owner and a classification. Retention is recorded only for ecosystem events. Correction and deletion workflow is undecided for all. `node scripts/governance.mjs data-domains` lists the undecided fields; personal-data domains with undecided fields are reported as warnings.

## 4. Proposed logical database topology

Proposal only. Do not create empty databases to match it; reuse current persistence and migrate only after schema, ownership and rollback are defined.

| Logical database | Purpose | Owner | Consumers |
|---|---|---|---|
| `asaa_shared` | Organization, identity references, departments, project registry, role and permission definitions, common configuration, audit metadata | ASAA, with Keycloak as authentication authority | Authorized ASAA services |
| `asaa_operations` | ASAA operational workflows: governance, AP and AR, HR and payroll foundations | ASAA | ASAA API and authorized reporting |
| `templates` | Projects, catalog, blueprints, generation metadata, workspaces, certification | Templates | Templates API only |
| `portfolio` (conditional) | Relational metadata only if the storage model needs it | Portfolio | Portfolio server only |
| `jarvis` (conditional) | Structured metadata only if file state becomes insufficient and the owner approves | JARVIS | JARVIS local service only |

Before adding a MongoDB database or collection document: why PostgreSQL or file storage is unsuitable, owner and source of truth, schema and validation, indexes and queries, access scopes, retention, backup and deletion, and whether the data is personal. Never copy employee, user, project or permission master records into MongoDB.

## 5. Shared organizational domains (target)

| Domain | Core entities | Authority |
|---|---|---|
| Organization | Organization, department, location, unit | ASAA organization service |
| Identity | User, identity link, authentication method, session reference | Keycloak for authentication; ASAA for organization association |
| People | Employee, employment record, department membership | ASAA HR domain |
| Authorization | Role, permission, assignment, project membership | ASAA; each project still enforces its own |
| Portfolio registry | Project, repository, owner, dependency, checkpoint | ASAA organization service (the governance registry here is the current source) |
| Audit | Audit event, actor, resource, correlation reference | Each service writes its own; shared reporting reads permitted summaries |
| Configuration | Configuration item, feature flag, environment | Owning project or Configuration |
| Assets | Metadata, version, owner, permission | Owning project; binaries stay in approved object or file storage |

```mermaid
erDiagram
  ORGANIZATION ||--o{ DEPARTMENT : contains
  ORGANIZATION ||--o{ PROJECT : owns
  DEPARTMENT ||--o{ EMPLOYEE : groups
  USER ||--o| EMPLOYEE : represents
  USER ||--o{ USER_ROLE_ASSIGNMENT : receives
  ROLE ||--o{ USER_ROLE_ASSIGNMENT : assigned
  ROLE ||--o{ ROLE_PERMISSION : grants
  PERMISSION ||--o{ ROLE_PERMISSION : included
  PROJECT ||--o{ PROJECT_MEMBERSHIP : has
  USER ||--o{ PROJECT_MEMBERSHIP : joins
  PROJECT ||--o{ PROJECT_DEPENDENCY : depends
  PROJECT ||--o{ AUDIT_EVENT : scopes
  USER ||--o{ AUDIT_EVENT : acts
```

This is a conceptual relationship map, not a migration script.

## 6. Cross-project rules

1. A shared entity has one authoritative owner; consumers store the canonical ID, not an editable copy.
2. Project-specific records stay in the project's store.
3. Cross-project reads and writes use authenticated APIs with explicit scopes, versioned contracts and correlation IDs.
4. Enforce cross-project references by API validation and reconciliation, not foreign keys.
5. Calls are idempotent where retries are possible, with timeouts and bounded retries (the event envelope's `id` is the idempotency key).
6. No implicit trust: each service authenticates independently with minimum permissions.
7. Shared reporting receives only the fields it needs; payroll, identity and personal data are not broadly replicated. ASAA reports never expose payroll or salary.
8. Corrections happen in the owning service.

## 7. Security and lifecycle

Classify data before sharing; RBAC and least privilege at API and database layers; separate database roles per service, never shared superuser credentials; secrets never in database rows or source control; encrypted connections where supported and encrypted backups; defined retention, archival and deletion; audit access to restricted records; synthetic data for demos and tests; restore tests into isolated databases. RPO and RTO are proposals until the owner confirms them.

## 8. Environment variables

Each project documents only the variables it consumes, as placeholders in its `.env.example`. Typical examples: a project `DATABASE_URL`, OIDC issuer and client id, `ASAA_EVENTS_URL` for event forwarding, and backup settings. Never commit real values. The per-project variable names are in each repository's `.env.example` (ASAA also has `apps/ap-api/.env.example`; Templates has `apps/api/.env.example`).

## 9. Migration and rollout controls

1. Inventory databases, tables, files and owners.
2. Map fields to canonical entities and find duplicates.
3. Define versioned schema and API contracts and migration compatibility.
4. Add migrations and restore tests in the owning project.
5. Validate with dummy data and least-privilege roles.
6. Run integration and backup and restore tests.
7. Keep the old path until the new one is verified.
8. Never migrate real data, enable cross-project access or deploy a production integration without explicit owner authorization.

## 10. Deliberately not assumed

Production database names, ports and credentials; which domains need MongoDB; final classification and retention; numeric RPO and RTO; a central API gateway, event broker or cloud database; any paid database, hosted identity or third-party integration.
