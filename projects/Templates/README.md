# Templates — profile

## Purpose

Registry entry for `ASAA1229/Templates` (`governance/registry/projects.json`, id `templates`): a product classified Professional. Responsibilities: template-authoring, generation, export, environment-snapshot, ci-artifact-connectors.

Repository facts below were read from `origin/new` at `c69bfad` on 2026-12-19. Feature-level scope and status are maintained in the repository itself, in `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md` and `docs/RELEASE_READINESS.md`; this profile does not repeat them.

## Repository

- Stack: npm workspaces (`apps/`, `packages/`), TypeScript, PostgreSQL (`npm run db:local`); Node `>=24 <25`, npm `>=11`.
- Top-level directories: `apps`, `catalog`, `ci`, `config`, `contracts`, `deploy`, `docs`, `packages`, `scripts`, `tools`.
- Local checks: `npm run validate` (format, lint, typecheck, test, build), `npm run smoke`.
- CI workflows on `new`: CI, Organization gates.
- Local clone folder expected by the governance tooling: `Templates`.

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: architecture-security. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| consumes | DEP-POLICY-GATE | Configuration | active-in-code |
| consumes | DEP-IDENTITY | Configuration | active-in-code |
| consumes | DEP-EVENTS | ASAA | active-in-code |
| consumes | DEP-SERVICE-MANIFEST | organization | active-in-code |
| consumes | DEP-JARVIS-TEMPLATES | JARVIS | active-in-code |
| consumes | DEP-SHARED-ASSETS | organization | candidate |
| consumes | DEP-CI-ARTIFACTS | organization | planned |
| consumes | DEP-GOVERNANCE-REPORT | organization | active-in-code |

Identity clients in the Configuration realm: `templates-web`, `templates-events`. System of record for data domains: templates-catalog.

Code-level detail and contract drift: [project integrations](../../architecture/PROJECT_INTEGRATIONS.md). Progress figures: [project status](../../reports/PROJECT_STATUS.md).
