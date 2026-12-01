# Organization Status

## Purpose

The current status of the ASAA1229 organization repository itself. Dated snapshots are kept beside this file; the cross-project view is [Project status](PROJECT_STATUS.md).

## Current state

- Evidence base: `ASAA1229/organization` `origin/new`, read 2026-11-30.
- Governance validation, registry tests and the dashboard tests pass in CI (`Organization governance CI`, latest run on `new` is recorded in the generated CI table in [Project status](PROJECT_STATUS.md)).
- Documentation set: six project profiles, architecture, the [project integration register](../architecture/PROJECT_INTEGRATIONS.md), onboarding and registers.
- Documentation tooling (validation, status generation, setup check, changelog, backup and the progress model) is delivered by the progress pull request; before it merges those commands are not available on `new`.

## Open items

| Item | State |
|---|---|
| Branch protection on `new`, `dev` and `main` | Not verified as enforced; recorded as a permission limitation in [OPEN_QUESTIONS_AND_VALIDATION.md](OPEN_QUESTIONS_AND_VALIDATION.md) |
| Named owners for risks and dependencies | Not assigned (see [RISK_AND_DEPENDENCY_REGISTER.md](RISK_AND_DEPENDENCY_REGISTER.md)) |
| Cross-repository integration test run | Not implemented |
| Scheduled refresh of the progress snapshot | Not implemented; run `node scripts/docs/progress.mjs --refresh-ci --write` |
| Owner acceptance of the governance model | Not recorded |

## Snapshots

- [2026-11-27](ORGANIZATION_STATUS_2026-11-27.md)
- [2026-11-20](ORGANIZATION_STATUS_2026-11-20.md)
- [2026-11-14](ORGANIZATION_STATUS_2026-11-14.md)
