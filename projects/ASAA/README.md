# ASAA — profile

## Purpose

Registry entry for `ASAA1229/ASAA` (`governance/registry/projects.json`, id `asaa`): a product classified Professional. Responsibilities: enterprise-platform, identity-lifecycle, workforce, finance-workflows, reporting, ecosystem-events.

Repository facts below were read from `origin/new` at `e34aaf1` on 2026-12-19. Feature-level scope and status are maintained in the repository itself, in `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md` and `docs/RELEASE_READINESS.md`; this profile does not repeat them.

## Repository

- Stack: React and Vite web portal (root `package.json`), Python API in `apps/ap-api` (`requires-python >=3.11`, Alembic migrations), PostgreSQL.
- Top-level directories: `apps`, `ci`, `contracts`, `deploy`, `docs`, `monitoring`, `public`, `scripts`, `src`, `tests`.
- Local checks: `npm run setup:api`, `npm test` (web and UI tests), `npm run lint`, `npm run test:e2e`.
- CI workflows on `new`: ASAA API quality checks, ASAA Web CI, ASAA PostgreSQL integration, ASAA monitoring rules, ASAA deployment rehearsal, ASAA post-deploy smoke test, Organization gates.
- Local clone folder expected by the governance tooling: `ASAA`.

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: architecture-security, operations-data-owner. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| provides | DEP-EVENTS | JARVIS, Templates, Portfolio | active-in-code |
| provides | DEP-CONFIG-ASAA-SYNC | Configuration | planned |
| consumes | DEP-POLICY-GATE | Configuration | active-in-code |
| consumes | DEP-IDENTITY | Configuration | active-in-code |
| consumes | DEP-SERVICE-MANIFEST | organization | active-in-code |
| consumes | DEP-CI-ARTIFACTS | organization | planned |
| consumes | DEP-GOVERNANCE-REPORT | organization | active-in-code |

Identity clients in the Configuration realm: `asaa-portal`, `asaa-api-docs`, `asaa-api`, `asaa-identity-sync`. System of record for data domains: people, finance, ecosystem-events.

Code-level detail and contract drift: [project integrations](../../architecture/PROJECT_INTEGRATIONS.md). Progress figures: [project status](../../reports/PROJECT_STATUS.md).
