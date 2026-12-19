# Contribution guide

## Purpose

How to make a change in any ASAA1229 repository: branch, commit, pull request and review. Policy source: [policies](../governance/POLICIES.md).

## Branch workflow

Create a working branch from `origin/new`, open a pull request into `new`. Promotion to `dev` and `main` happens only through a promotion pull request with the `owner-authorized-promotion` label. Never push to `new`, `dev` or `main` directly, and never merge your own pull request.

```powershell
git fetch origin
git checkout --no-track -b docs-short-topic origin/new
# edit, run checks, commit
git push -u origin refs/heads/docs-short-topic:refs/heads/docs-short-topic
```

Use flat branch names such as `feature-<topic>`, `fix-<topic>` or `docs-<topic>`. Names like `fix/<topic>` or `test/<topic>` fail because the standard branches `fix` and `test` exist. `--no-track` and the explicit refspec stop a push from moving `new`.

## Pull request and review

The change-control check (`pr-check`) requires these sections in the pull request body: Purpose, Linked requirement or task, Scope, Affected components, Risk, Test evidence, Security, Data/schema impact, Rollback, Documentation. Reference the task id in the commit message so `node scripts/governance.mjs trace` can link the commit to the task. Respond to review in the same pull request.

## Coding and documentation standards

- Small, focused commits; one concern per pull request.
- Follow each repository's lint and format scripts; do not disable checks to pass.
- No secrets, tokens, personal data or private infrastructure details. `.env` files are never committed.
- Add or update tests with behaviour changes. No new dependency without owner approval and a zero-cost justification.
- Cite a commit or file for every status claim; see [standards](../governance/STANDARDS.md).
- Markdown in this repository must pass `npm run docs:check` and `npm run docs:validate`.

## First-task guide

1. Ask the project owner for an assigned task.
2. Set up the repository with [Developer setup](DEVELOPER_SETUP.md) and run its checks once, unchanged.
3. Pick a small task: a documentation fix, a missing test or a lint fix in one module.
4. Branch from `new`, change, run lint and tests, commit with the task id.
5. Open a pull request into `new` with the required body and request review.
