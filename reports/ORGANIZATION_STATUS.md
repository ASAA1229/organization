# Organization status

## Purpose

Point-in-time status of the ASAA1229 organization from the governance report. Snapshot: `node scripts/governance.mjs report` run on 2026-12-19 against sibling clones fetched the same day (without `--github`, so branch protection and pull request state from the GitHub API are not included). Re-run the command for current figures; per-task figures are in [project status](PROJECT_STATUS.md) and the checkpoints in [development checkpoints](DEVELOPMENT_CHECKPOINTS.md).

## Gate

The report gate is **fail**: 486 findings, 3 errors, 140 warnings, 343 info. All three errors are contract drift in Portfolio (see [project integrations](../architecture/PROJECT_INTEGRATIONS.md#contract-drift)).

| Category | Findings |
|---|---|
| traceability | 255 |
| change-control | 110 |
| secret | 49 |
| compliance | 12 |
| risk | 11 |
| data-ownership | 9 |
| dependency | 8 |
| inventory | 7 |
| identity | 7 |
| shared-tooling | 7 |
| ownership | 6 |
| contract | 3 |
| configuration-drift | 2 |

## Project health

| Project | Rating | Errors | Warnings |
|---|---|---|---|
| Configuration | amber | 0 | 8 |
| organization | amber | 0 | 7 |
| ASAA | amber | 0 | 4 |
| JARVIS | amber | 0 | 91 |
| Templates | amber | 0 | 6 |
| Portfolio | red | 3 | 6 |

Warnings common to every project: the responsible `project-owner` role has no named holder, and `dev` has non-merge first-parent commits (`PROTECTED-DIRECT-COMMIT`).

## Checkpoints

| Checkpoint | Status |
|---|---|
| 1 Requirements and development backlog | Blocked |
| 2 Development completion | Blocked |
| 3 Testing and validation | Not started |
| 4 Documentation and operational readiness | Not started |
| 5 Release approval | Not started |

## Known gaps

- `cloud` is not in `governance/registry/projects.json`, so it is not inventoried or scored.
- `governance/registry/requirements-progress.json` is dated 2026-11-30.
- Role holders other than the organization owner are unassigned; several risk fields (probability, impact, owner, due date, residual risk) are empty.
- No test, acceptance or release evidence records exist in `governance/evidence/evidence.json`, so no task is beyond `integrated`.
