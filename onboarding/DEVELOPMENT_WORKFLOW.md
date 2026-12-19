# Development workflow

## Purpose

The lifecycle of a change from task to merged pull request, and which checks run where. It complements the [Contribution guide](CONTRIBUTION_GUIDE.md) (commands) and the [policies](../governance/POLICIES.md).

## Workflow

1. **Receive a task.** Tasks are in `governance/registry/backlog.json` and in each repository's `docs/PENDING_WORK_REGISTER.md`. Do not self-assign.
2. **Branch.** Create a working branch from `origin/new` without upstream tracking (see Branching below).
3. **Implement and test locally.** Run the repository's own checks before pushing.
4. **Commit.** Small commits that name the task id; no secrets, no personal data.
5. **Open a pull request into `new`** with the required body sections.
6. **CI and review.** Each repository's CI and the shared `Organization gates` workflow run on the pull request. Fix failures in the same pull request; never disable a check.
7. **Merge.** The owner merges. Do not merge your own pull request and do not promote to `dev` or `main`.

## Branching

```powershell
git fetch origin
git worktree add --no-track -b docs-short-topic ..\wt-short-topic origin/new
git -C ..\wt-short-topic push origin refs/heads/docs-short-topic:refs/heads/docs-short-topic
```

Use flat names (`feature-`, `fix-`, `docs-` prefixes); `fix/...` and `test/...` collide with the standard `fix` and `test` branches. `new` is the integration branch; `dev` and `main` change only through owner-authorized promotion pull requests.

## Checks by repository

Workflow names as declared in each repository's `.github/workflows/` on `new` (2026-12-19). Every product repository also runs `Organization gates`.

| Repository | Local check | CI workflows |
|---|---|---|
| organization | `npm run validate`, `npm run docs:validate`, `npm run docs:test` | Organization governance CI, Documentation checks, Refresh CI evidence (scheduled) |
| Configuration | `node checks/check-all.mjs`, `node --test checks/test/*.test.mjs`; `npm test` in `platform/` | ASAA Organization Policy CI, Platform CI, Platform live identity tests, Windows agent CI |
| ASAA | `npm test`; API tests in `apps/ap-api` | ASAA API quality checks, ASAA Web CI, ASAA PostgreSQL integration, ASAA monitoring rules, ASAA deployment rehearsal, ASAA post-deploy smoke test |
| JARVIS | `npm run build`, `npm run lint`, `npm test`, `npm run test:browser` | JARVIS CI, JARVIS Android APK |
| Templates | `npm run validate`, `npm run smoke` | CI |
| Portfolio | `npm run verify` | Portfolio CI and Artifact Integrity, Verify portfolio |

## Status and evidence

Report status with evidence-backed lifecycle states ([standards](../governance/STANDARDS.md)). Progress percentages are computed from the requirement register, not estimated: see [project status](../reports/PROJECT_STATUS.md) and `node scripts/docs/progress.mjs`.

## Next steps

Read the profile of the repository you will work in under [projects/](../projects/README.md).
