# Portfolio — profile

## Purpose

Registry entry for `ASAA1229/Portfolio` (`governance/registry/projects.json`, id `portfolio`): a product classified Professional. Responsibilities: profiles, media-storage, ai-introduction-chat, publishing.

Repository facts below were read from `origin/new` at `6e781ab` on 2026-12-19. Feature-level scope and status are maintained in the repository itself, in `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md` and `docs/RELEASE_READINESS.md`; this profile does not repeat them.

## Repository

- Stack: React, Vite and TypeScript (`vite.config.ts`, `vitest.config.ts`, Playwright `e2e/`), Cloudflare configuration (`wrangler.jsonc`); Node `>=24`.
- Top-level directories: `ci`, `contracts`, `docs`, `e2e`, `public`, `scripts`, `src`.
- Local checks: `npm run verify` (package-manager check, typecheck, lint, tests, build, budget).
- CI workflows on `new`: Portfolio CI and Artifact Integrity, Verify portfolio, Organization gates.
- Local clone folder expected by the governance tooling: `portfolio`.

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: security-ai-owner. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| consumes | DEP-POLICY-GATE | Configuration | active-in-code |
| consumes | DEP-IDENTITY | Configuration | active-in-code |
| consumes | DEP-EVENTS | ASAA | active-in-code |
| consumes | DEP-SERVICE-MANIFEST | organization | active-in-code |
| consumes | DEP-AI-GATEWAY | JARVIS | active-in-code |
| consumes | DEP-SHARED-ASSETS | organization | candidate |
| consumes | DEP-CI-ARTIFACTS | organization | planned |
| consumes | DEP-GOVERNANCE-REPORT | organization | active-in-code |

Identity clients in the Configuration realm: `portfolio-admin`, `portfolio-events`. System of record for data domains: profiles-media.

Open finding (2026-12-19): Portfolio's copies of `ecosystem-registry.v1`, `event-envelope.v1` and `service-manifest.v1` in `contracts/asaa-ecosystem/v1/` differ from ASAA's canonical files; this is the only error-level finding in the governance report.

Code-level detail and contract drift: [project integrations](../../architecture/PROJECT_INTEGRATIONS.md). Progress figures: [project status](../../reports/PROJECT_STATUS.md).
