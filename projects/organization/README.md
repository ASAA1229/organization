# organization — profile

## Purpose

Registry entry for `ASAA1229/organization` (`governance/registry/projects.json`, id `organization`): a shared foundation classified Professional. Responsibilities: governance, repository-inventory, ownership, risk-and-dependency, progress-tracking, compliance, traceability, change-control. It holds no product code; the Node scripts are governance and documentation tooling.

## Repository

- Stack: Node 24, standard library only; `markdownlint-cli2` as the one development dependency.
- Layout: [organization/STRUCTURE.md](../../organization/STRUCTURE.md).
- What the tooling checks and the CLI commands: [organization/GOVERNANCE.md](../../organization/GOVERNANCE.md).
- CI workflows on `new`: Organization governance CI, Documentation checks, Organization change control (reusable), Refresh CI evidence (scheduled).
- Storage: JSON and Markdown in git. `governance/evidence/evidence.json` holds evidence records; `backups/` (git-ignored) receives `npm run docs:backup` output.

## Setup

```powershell setup repo=organization
npm ci
npm run validate
npm run docs:validate
npm run docs:test
```

## Ownership

Accountable: organization-owner. Responsible: project-owner (no named holder). Consulted: architecture-security. Informed: repository-admin.

## Integrations (registry)

| Direction | Dependency | Counterpart | Status |
|---|---|---|---|
| provides | DEP-SERVICE-MANIFEST | ASAA, JARVIS, Templates, Portfolio | active-in-code |
| provides | DEP-SHARED-ASSETS | Portfolio, Templates | candidate |
| provides | DEP-CI-ARTIFACTS | ASAA, JARVIS, Templates, Portfolio | planned |
| provides | DEP-GOVERNANCE-REPORT | Configuration, ASAA, JARVIS, Templates, Portfolio | active-in-code |

It also provides the reusable change-control workflow that every repository's `Organization gates` workflow calls. It reads other repositories' clones and the GitHub API read-only; it never writes to them.

## Known limitations

- The `cloud` repository is not registered.
- `requirements-progress.json` is dated 2026-11-30.
- Role holders other than the organization owner are unassigned.
- No cross-repository live integration test exists.

Status registers for this repository: [docs/PROJECT_STATUS.md](../../docs/PROJECT_STATUS.md).
