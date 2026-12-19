# Configuration — profile

## Purpose

Registry entry for `ASAA1229/Configuration` (`governance/registry/projects.json`, id `configuration`): a shared foundation classified Professional. Responsibilities: policy, dependency-approval, data-locality, environment-configuration, identity-configuration.

Repository facts below were read from `origin/new` at `a4b61a6` on 2026-12-19. Feature-level scope and status are maintained in the repository itself, in `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md` and `docs/RELEASE_READINESS.md`; this profile does not repeat them.

## Repository

- Stack: Node standard library checks and platform server (`platform/`), Keycloak identity (`identity/docker-compose.yml`, `identity/realm/asaa-realm.json`), .NET Windows agent (`agent/windows/`).
- Top-level directories: `agent`, `api`, `checks`, `contracts`, `deploy`, `docs`, `environments`, `identity`, `platform`, `policy`, `reports`.
- Local checks: `node checks/check-all.mjs`, `node --test checks/test/*.test.mjs`; `npm test` and `npm run test:e2e` in `platform/`.
- CI workflows on `new`: ASAA Organization Policy CI, Platform CI, Platform live identity tests, Windows agent CI, Organization gates.
- Local clone folder expected by the governance tooling: `Configuration`.

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: architecture-security. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| provides | DEP-POLICY-GATE | ASAA, JARVIS, Templates, Portfolio | active-in-code |
| provides | DEP-IDENTITY | ASAA, JARVIS, Portfolio, Templates | active-in-code |
| consumes | DEP-CONFIG-ASAA-SYNC | ASAA | planned |
| consumes | DEP-GOVERNANCE-REPORT | organization | active-in-code |

Identity clients in the Configuration realm: none. System of record for data domains: identities, dependency-policy.

Code-level detail and contract drift: [project integrations](../../architecture/PROJECT_INTEGRATIONS.md). Progress figures: [project status](../../reports/PROJECT_STATUS.md).
