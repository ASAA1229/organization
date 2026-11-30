# Development workflow

How a change travels from your machine to `new`, and how `dev` and `main` are reached. The rules come from [../governance/POLICIES.md](../governance/POLICIES.md) section 1 and are encoded in [../governance/registry/change-control.json](../governance/registry/change-control.json); the `change-control` workflow checks pull requests in every repository.

## The branch model

| Branch | Purpose | Who changes it |
|---|---|---|
| `main` | release baseline | only the owner-authorized promotion PR `dev` to `main` |
| `dev` | integration baseline | only the owner-authorized promotion PR `new` to `dev` |
| `new` | default target of routine work | reviewed pull requests from work branches |
| `fix` | focused defect correction | follows the project workflow, ends up in `new` |
| `test` | test and audit work | follows the project workflow, ends up in `new` |

`dev` and `main` are protected. Never commit to them, never open a routine pull request against them, never force-push anywhere, never rewrite published history.

```text
work branch ──PR──> new ──promotion PR (owner-authorized)──> dev ──release PR (owner-authorized)──> main
```

Promotion timing belongs to the owner. It is not a blocker for you: finish your work on `new`, and do not ask the owner to promote on your behalf.

## 1. Branching: create a work branch (no upstream, on purpose)

A branch created from `origin/new` normally tracks `new`. Then a plain `git push`, or an editor's "create pull request" shortcut, can push your commits straight onto `new`. Avoid that by creating the branch without tracking and always pushing with an explicit refspec.

```powershell
cd C:\ASAA\<repository>
git fetch origin
git switch --no-track -b feature/<short-topic> origin/new
```

Name the branch with a prefix that says what it is: `feature/`, `fix/`, `docs/` or `test/`, then a short topic, optionally with the task id (for example `feature/phase-e3-demo-user-label`).

For parallel work use a worktree, also without tracking:

```powershell
git worktree add --no-track -b feature/<short-topic> ..\_wt\<short-topic> origin/new
```

Check that no upstream is set: `git rev-parse --abbrev-ref feature/<short-topic>@{upstream}` should fail with "no upstream".

## 2. Work in small, reviewable commits

- Link the work to a task or requirement id (for example `E3:D1.10`, or `ORG-DOC` for organization documentation). The governance tooling links commits to tasks by these ids, and a commit that cites a task id is how a task becomes IN PROGRESS.
- Keep one purpose per commit and per pull request.
- Run the repository's checks before you commit (see the profile for the exact commands).
- Never commit `.env` files, keys, tokens, personal data or generated build output.
- Commit message: a short imperative subject, the task id, a short body if needed. Commits written with AI assistance end with the required co-author trailer for that tool.

## 3. Push with an explicit refspec

```powershell
git push origin refs/heads/feature/<short-topic>:refs/heads/feature/<short-topic>
```

This names both sides, so it cannot update `new`. Do not use `git push -u`, `git push --force`, or `gh` commands that push for you. If GitHub returns an HTTP 500, wait and retry the same command.

## 4. Open the pull request to `new`

```powershell
gh pr create --base new --head feature/<short-topic> --title "<what> (<task id>)" --body-file pr-body.md
```

Always `--base new`. The body must contain these sections (the change-control check looks for them by heading):

1. Purpose
2. Linked requirement or task id
3. Scope
4. Affected components
5. Risk
6. Test evidence (what you ran, on which commit and environment; say what you did not run)
7. Security and privacy
8. Data and schema impact
9. Rollback
10. Documentation

Mark unverified items honestly. A pull request that says "all tests pass" without naming them will be sent back.

You can test the rules locally before pushing:

```powershell
cd C:\ASAA\organization
node scripts/governance.mjs pr-check --base new --head feature/<short-topic> --body-file path\to\pr-body.md
```

## 5. Review and merge

- At least one reviewer for non-trivial changes. Do not self-approve a high-risk change when independent review is available.
- Fix review comments with new commits; do not rewrite history after the pull request is open.
- Merging into `new` is done by the person authorized to merge after checks pass. An agent or contributor does not merge their own pull request unless explicitly authorized.
- After merge, delete the remote work branch if the repository convention allows it.

## 6. Promotion to `dev` and `main` (owner-authorized only)

The owner decides when. A promotion pull request is `new` to `dev`, or `dev` to `main`, carries the label `owner-authorized-promotion`, and follows the same body sections. Nobody else opens, labels or merges it. Releases need acceptance and rollback planning first. See the checkpoint conditions in [../reports/DEVELOPMENT_CHECKPOINTS.md](../reports/DEVELOPMENT_CHECKPOINTS.md).

## 7. Evidence: what turns into status

| You do | The tooling records |
|---|---|
| Commit citing a task id | task is IN PROGRESS |
| Development evidence record with a verified commit or merged PR | task is IMPLEMENTED; once the commit is on `origin/new`, lifecycle `integrated` |
| Test evidence record (`evidence add --kind test`) with commit and environment | lifecycle `tested` |
| Acceptance record from an authorized role holder | lifecycle `accepted` |
| Release record with a commit on `main` | lifecycle `released` |

You do not write records to make a number go up. Records are added by the people who ran the test or took the decision.

## 8. When something goes wrong

- Pushed to the wrong branch: stop, do not force-push, tell the owner immediately with the commit id.
- Committed a secret: treat it as exposed; tell the owner so it can be rotated, then remove it in a new commit. Do not try to hide it by rewriting history.
- CI fails on a repository you did not change: report the exact run and commit; do not weaken the check.
- Unsure whether you may do something: ask first. See the authorization rules in [../organization/GOVERNANCE.md](../organization/GOVERNANCE.md).
