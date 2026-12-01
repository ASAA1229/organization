# Contribution Guide

## Purpose

How to make a change in any ASAA1229 repository: branch, commit, pull request and review.

Policy sources: [Branching and change control](../docs/policies/BRANCHING_AND_CHANGE_CONTROL.md), [Engineering standards](../docs/engineering/ENGINEERING_STANDARDS.md), [Security and data policy](../docs/policies/SECURITY_PRIVACY_AND_DATA_POLICY.md).

## Branch workflow

Flow: working branch from `new`, PR to `new`, then `dev`, then `main`. Promotion to `dev` and `main` happens only through an explicitly owner-authorized promotion PR. Never push to `new`, `dev` or `main` directly, and never merge your own PR without the required approval.

```powershell
git fetch origin
git checkout --no-track -b docs/short-topic origin/new      # use feature/, fix/ or docs/ prefixes
# ... edit, run checks, commit ...
git push -u origin refs/heads/docs/short-topic:refs/heads/docs/short-topic
gh pr create --base new --head docs/short-topic
```

`--no-track` and the explicit refspec stop the new branch from pushing to `new`.

## Pull request and review

State purpose, scope, validation evidence (command and result) and limitations. Reference the task id (for example `D0.4`) in the commit message so progress tracking links the commit to the task.

## Pull request body

Pull request bodies follow the repository template; end them with the generated-with line when an agent prepared them.

## Coding and documentation standards

- Small, focused commits; descriptive messages; one concern per PR.
- Follow each repository's lint and format scripts; do not disable checks to pass.
- No secrets, tokens, personal data or private infrastructure details in code, docs or issues. `.env` files are never committed.
- Add or update tests with behaviour changes. Do not add dependencies without owner approval and a zero-cost justification.
- Status words: use the lifecycle terms in the status-language policy; never write "done". Cite a commit SHA or file for every status claim; otherwise write Pending or NOT_YET_AVAILABLE.
- Documentation: Markdown must pass `npm run docs:check` in the organization repo.

## Testing and debugging

Run the project's test commands from [Project setup](PROJECT_SETUP_AND_FAQ.md). Read the first failing assertion, reproduce locally, fix the cause, and re-run the full command. For CI-only failures, open the failing job log with `gh run view --log-failed`.

## First-task guide

1. Pick a project from [Fresher guide](FRESHER_GUIDE.md) and ask the project owner for an assigned task (do not self-assign).
2. Get the repository running with the setup page and run its tests once, unchanged.
3. Choose a small task: a documentation fix, a missing test, or a lint fix in a single module.
4. Branch from `new`, change, run lint and tests, commit with the task id.
5. Open a PR to `new` with the required body and request review. Respond to review in the same PR.
