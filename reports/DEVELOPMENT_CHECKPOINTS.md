# Development checkpoints

**Generated:** 2026-11-29  
**Command:** `node scripts/governance.mjs checkpoints` (no `--github`), run in the organization repository against the five sibling clones, with `ASAA_WORKSPACE_ROOT` set to the folder that holds them. Output below is the tool's own result, reformatted into tables; do not edit by hand.  
**Checkpoints defined by the tool:** 1 to 5 (`scripts/lib/checkpoints.mjs`). The tool defines no sixth checkpoint, so there is no CP-06 and none is reported here.

Checkpoint 4 has no evidence source defined yet, so it cannot be met by the current tooling. Criteria marked `(owner)` depend on an owner decision or action.

## Summary

| Checkpoint | Name | Status | Criteria met |
|---|---|---|---|
| CP-01 | Requirements and development backlog | Blocked | 2 of 4 |
| CP-02 | Development completion | Blocked | 2 of 5 |
| CP-03 | Testing and validation | Not started | 0 of 1 |
| CP-04 | Documentation and operational readiness | Not started | 0 of 1 |
| CP-05 | Release approval | Not started | 1 of 3 |

## CP-01: Requirements and development backlog (Blocked)

| State | Criterion and evidence from the tool |
|---|---|
| met | every task has a unique identifier: 104 active tasks |
| not-met | cross-project dependencies have contracts (owner): DEP-CI-ARTIFACTS |
| not-met | every task links a requirement reference (owner): 73 task(s) without a requirement reference (ORG-R01 baseline reconciliation) |
| met | every blocked task records its blocker: 9 blocked task(s) |

## CP-02: Development completion (Blocked)

| State | Criterion and evidence from the tool |
|---|---|
| not-met | every active task is implemented or explicitly classified: 2 task(s) not yet implemented or classified |
| met | implemented work is on new: 0 implemented task(s) not on new |
| not-met | new is promoted to dev in every repository (owner): configuration: 9 commit(s); organization: 26 commit(s); asaa: 3 commit(s); jarvis: 11 commit(s); templates: 13 commit(s); portfolio: 8 commit(s) |
| met | cross-project contracts implemented: no contract gaps |
| not-met | owner-dependent tasks decided (owner): 8 task(s) waiting on owner decisions |

## CP-03: Testing and validation (Not started)

| State | Criterion and evidence from the tool |
|---|---|
| not-met | passing test evidence for implemented tasks: 0 test record(s); 0 task(s) tested |

## CP-04: Documentation and operational readiness (Not started)

| State | Criterion and evidence from the tool |
|---|---|
| not-tracked | documentation reflects the tested implementation: no documentation evidence source is defined yet |

## CP-05: Release approval (Not started)

| State | Criterion and evidence from the tool |
|---|---|
| met | branch protection on dev and main: protected |
| not-met | release candidate accepted by an authorized role holder (owner): 0 acceptance record(s) |
| not-met | release recorded on main (owner): 0 release record(s) |

## How to move a checkpoint

- **CP-01** needs a contract for `DEP-CI-ARTIFACTS` (an owner decision, see [DEPENDENCY_REGISTER.md](DEPENDENCY_REGISTER.md)) and requirement references on the tasks that lack them (ORG-R01 reconciliation).
- **CP-02** needs the remaining tasks implemented or classified, the owner decisions on the waiting tasks, and the owner-timed promotion of `new` to `dev`. Promotion is the owner's call and never done on their behalf.
- **CP-03** needs test records: `node scripts/governance.mjs evidence add --kind test --result pass --commit <sha> --environment <env> --task <id> --by <who>`. Run the project tests first and record the exact commit and environment.
- **CP-04** needs a documentation evidence source to be defined in the tooling.
- **CP-05** needs an acceptance record from an authorized role holder and a release record with a commit on `main`; both are owner actions.
