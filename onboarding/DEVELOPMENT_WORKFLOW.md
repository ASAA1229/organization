# Development Workflow

## Purpose

The lifecycle of a change from task to merged pull request, and which checks run where. It complements the [Contribution guide](CONTRIBUTION_GUIDE.md) (commands) and the policy in [Branching and change control](../docs/policies/BRANCHING_AND_CHANGE_CONTROL.md).

## Workflow

1. **Pick or receive a task.** Tasks are recorded in each repository's register and summarized in [TASK_REGISTER.md](../docs/registers/TASK_REGISTER.md). Do not self-assign.
2. **Branch.** Create a working branch from `origin/new` without upstream tracking, so a push cannot move `new` (see Branching below).
3. **Implement and test locally.** Run the project's own checks from [Project setup](PROJECT_SETUP_AND_FAQ.md) before pushing.
4. **Commit.** Small commits that name the task id; no secrets, no personal data.
5. **Open a pull request into `new`.** Include purpose, scope, validation evidence (command and result) and limitations.
6. **CI and review.** Each repository's CI runs on the pull request. A failing check is fixed in the same pull request; checks are never disabled to pass.
7. **Merge.** The owner merges. Do not merge your own pull request and do not promote to `dev` or `main`.

## Branching

```powershell
git fetch origin
git worktree add --no-track -b docs/short-topic ..\_wt\short-topic origin/new
git -C ..\_wt\short-topic push origin refs/heads/docs/short-topic:refs/heads/docs/short-topic
```

Use `feature/`, `fix/`, `docs/` or `test/` prefixes. `new` is the working integration branch; `dev` and `main` change only through an explicitly authorized promotion pull request.

## Checks by repository

| Repository | Local check | CI workflow on `new` |
|---|---|---|
| organization | `npm run validate`, `npm run docs:validate`, `npm run docs:test` | Organization governance CI |
| Configuration | `node checks/check-all.mjs`, `node --test checks/test/*.test.mjs`; platform: `npm test` in `platform/` | ASAA Organization Policy CI (policy checks only) |
| ASAA | `npm test`; API: `python -m pytest -q` in `apps/ap-api` | ASAA API quality checks, ASAA Web CI, ASAA PostgreSQL integration |
| JARVIS | `npm run build`, `npm run lint`, `npm test`, `npm run test:browser` | JARVIS CI |
| Templates | `npm run validate`, `npm run smoke` | CI |
| Portfolio | `npm run verify` | Portfolio CI and Artifact Integrity |

## Status and evidence

Report status with the lifecycle terms from the [engineering standards](../docs/engineering/ENGINEERING_STANDARDS.md). Progress percentages are computed from the requirement register, not estimated: see [Project status](../reports/PROJECT_STATUS.md) and `node scripts/docs/progress.mjs`.

## Next steps

Read the project profile for the repository you will work in under [projects/](../projects/README.md).
