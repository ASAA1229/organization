# JARVIS — profile

## Purpose

Registry entry for `ASAA1229/JARVIS` (`governance/registry/projects.json`, id `jarvis`): a product classified Professional. Responsibilities: assistant, agent-automation, voice, device-sessions, ai-gateway, ci-artifact-interfaces.

Repository facts below were read from `origin/new` at `922575a` on 2026-12-19. Feature-level scope and status are maintained in the repository itself, in `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md` and `docs/RELEASE_READINESS.md`; this profile does not repeat them.

## Repository

- Stack: TypeScript on Node (`npm run build` is `tsc`), local model through Ollama (`OLLAMA_URL`), Android app (`android-app/`), browser and VS Code extensions.
- Top-level directories: `android-app`, `browser-extension`, `ci`, `compatibility`, `contracts`, `deploy`, `docs`, `perf`, `schemas`, `scripts`, `src`, `test`, `tests`, `vscode-extension`.
- Local checks: `npm run build`, `npm run lint`, `npm test`, `npm run test:browser`.
- CI workflows on `new`: JARVIS CI, JARVIS Android APK, Organization gates.
- Local clone folder expected by the governance tooling: `JARVIS`.

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: security-ai-owner. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| provides | DEP-AI-GATEWAY | Portfolio | active-in-code |
| provides | DEP-JARVIS-TEMPLATES | Templates | active-in-code |
| consumes | DEP-POLICY-GATE | Configuration | active-in-code |
| consumes | DEP-IDENTITY | Configuration | active-in-code |
| consumes | DEP-EVENTS | ASAA | active-in-code |
| consumes | DEP-SERVICE-MANIFEST | organization | active-in-code |
| consumes | DEP-CI-ARTIFACTS | organization | planned |
| consumes | DEP-GOVERNANCE-REPORT | organization | active-in-code |

Identity clients in the Configuration realm: `jarvis-companion`, `jarvis-events`. System of record for data domains: devices.

Code-level detail and contract drift: [project integrations](../../architecture/PROJECT_INTEGRATIONS.md). Progress figures: [project status](../../reports/PROJECT_STATUS.md).
