# Contribution guide

Standards, testing, debugging and your first task. Branch and pull request mechanics are in [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md); setup is in [DEVELOPER_SETUP.md](DEVELOPER_SETUP.md).

## Purpose

Standards, testing and your first task; use it with the branching rules in the workflow guide.

## 1. Before you write code

Answer these before you start. If you cannot, ask the project owner.

1. Which task or requirement id does this serve? Is there acceptance criteria?
2. Is it inside the project's scope, and not in its exclusions (see the profile)?
3. What data does it touch? Any personal, employee, payroll, financial or credential data needs approval first; use dummy data.
4. Does it add a dependency, a Docker image, a tool or a paid service? Dependencies need an owner approval record (Configuration policy); paid services are not allowed.
5. Which branch? Always a work branch from `origin/new`, pull request back to `new`.

Do not take on work in these areas without explicit authorization: real banking or payment actions, enabling live Jenkins or Nexus, real remote Git credentials, production deployment, real personal data, JARVIS payment-app automation (excluded), anything that bypasses an approval gate.

## Branching

Always branch from `origin/new` without tracking and open the pull request to `new`; see [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md).

## 2. Engineering standards

The full standards are in [../governance/STANDARDS.md](../governance/STANDARDS.md). The parts you meet daily:

- **Definition of Ready:** clear outcome, scope and exclusions, dependencies, acceptance criteria, owner, and security, privacy and cost considerations.
- **Definition of Done (for the stated scope only):** implementation matches the criteria; reviewed; relevant tests pass and the evidence is recorded; security and privacy risks addressed; documentation and traceability updated. A file existing is not proof of a working feature, and a passing local test is not proof of production operation.
- **Status words:** say implemented-unverified, integrated, tested, accepted or released. Never "done".
- **Small, focused changes**, modular boundaries, explicit contracts, no hidden coupling between projects. Cross-project calls go through documented, versioned contracts ([../architecture/PROJECT_INTEGRATIONS.md](../architecture/PROJECT_INTEGRATIONS.md)).
- **Secure by default:** least privilege, input treated as untrusted (uploads, imported templates, generated code, external input), no secrets in logs, fail closed. Maker-checker and separation of duties in ASAA are behavior, not decoration.
- **Optional integrations are optional:** disabled by default, with a fallback, and never required for a project to start.
- **No silent scope expansion** and no unrelated refactors in a feature pull request.
- **Follow each repository's own lint and format rules.** Templates uses Prettier and ESLint (`npm run format:check`, `npm run lint`); ASAA, Portfolio and JARVIS run `npm run lint` (JARVIS's lint is `tsc --noEmit`). Do not reformat files you are not changing.
- **Docs in the same pull request** when behavior, commands or configuration change.

## 3. Testing

Risk-based: cover the happy path, negative paths, permissions, edge cases, failure and retry behavior, data integrity and migrations, accessibility where there is a UI, and security where there is an input. Record environment, commit, result and limitations.

| Repository | Fast loop | Full local gate | Browser or end-to-end |
|---|---|---|---|
| organization | `node --test scripts/*.test.mjs` | `npm run validate` | not applicable |
| Configuration | `node --test checks/test/compose.test.mjs` | `node checks/check-all.mjs` (reads all siblings, slow) | not applicable |
| ASAA web | `npm run test:ui` | `npm run lint` ; `npm test` ; `npm run build` | `npm run test:e2e` |
| ASAA API | `.venv\Scripts\python.exe -m pytest -q` in `apps/ap-api` | `python -m compileall -q src tests` then pytest | `apps/ap-api/scripts/e2e_api.py`, `smoke_test.py` |
| JARVIS | `npm test` | `npm run build` ; `npm run lint` ; `npm test` | `npm run test:browser` ; `npm run test:ollama` ; `npm run test:desktop` (Windows host) |
| Templates | `npm test` | `npm run validate` ; `npm run smoke` | `npm run test:e2e` (after `npx playwright install chromium` in `apps/web`) |
| Portfolio | `npm test` | `npm run verify` | `npm run test:e2e` |

Rules:

- Write the test with the change. A bug fix starts with a test that fails without the fix.
- Tests use dummy data. Never point a test at real data, a real bank or a production service.
- Hardware tests (microphone, wake word, two Android phones) are separate real-world acceptance tasks; do not claim them from a mocked run.
- Report what you ran and what you did not run. A skipped or flaky test is reported, not hidden. Local results are not CI results.
- Do not edit `governance/evidence/evidence.json` to record your own test; evidence is added with `node scripts/governance.mjs evidence add --kind test ...` by the person who ran it, with the commit and environment.

## 4. Debugging

1. **Reproduce first** with the smallest command from the table above. Write down the exact command, commit (`git rev-parse HEAD`) and output.
2. **Read the failure, not around it.** Most setup failures are Node version, PATH, a missing `.env`, a busy port or a missing sibling clone; see the troubleshooting tables in [DEVELOPER_SETUP.md](DEVELOPER_SETUP.md) and in each project profile.
3. **Correlation ID.** Every product echoes `X-Request-ID` on responses; send your own with a request and search the logs for it. ASAA ingests cross-product events that carry a `correlationId`.
4. **Check the contract before blaming the other project.** Run `node scripts/governance.mjs contracts` and `identity` in the organization repository to see whether shared schemas or identity clients have drifted.
5. **Isolate the integration.** Identity, events and the AI gateway are optional; switch the integration off and see whether the failure remains.
6. **Never debug with real secrets in the open.** Do not paste tokens, passwords or `.env` content into chats, issues or pull requests. Mask them.
7. **Do not "fix" a failing check by weakening it** (dependency approval, data locality, secret scan, change control). Fix the cause or raise it.

Useful tools: VS Code debugger with the repository folder open, browser developer tools and Playwright traces for the web clients, `npm run dev` logs, `docker logs` for Keycloak, FastAPI's `/docs` page for ASAA, `node --test --test-name-pattern "<name>"` to run one Node test.

## 5. Security and privacy checklist for every pull request

- No secrets, tokens, keys or personal data in the diff, tests, fixtures, screenshots or logs.
- `.env.example` updated with names and placeholders only, if you added a variable.
- New input is validated; new output does not leak internals.
- Least privilege: a new service identity or role has only what it needs.
- Dependencies: none added, or an approval record exists.
- Data: no new personal data processing without review; dummy data only.
- AI: no private data sent to a third party; paid fallbacks stay off.

## 6. Your first task

Aim for a small, real, low-risk change that exercises the whole path: setup, branch, change, check, pull request, review.

**Step 1. Pick the project.** Use the table in [FRESHER_GUIDE.md](FRESHER_GUIDE.md) and confirm the assignment with the project owner.

**Step 2. Get a task.** Ask the project owner for one bounded task with acceptance criteria. If you need ideas, these are always safe and useful:

- Run the project's local setup from scratch following its profile, and fix any command or explanation that was wrong or unclear (documentation fix, pull request to `new` of the organization repository, or the project's own docs).
- Pick an item from the profile's section 8 ("Completed, ongoing and pending") that is in progress, and ask the owner whether a part of it is free.
- Add a missing test for behavior that already exists, using dummy data.
- Fix a lint or type warning in code you can fully test, with no behavior change.

Not first-task material: authentication changes, payment or banking, database migrations, release scripts, anything in the "needs authorization" list in section 1.

**Step 3. Do it.**

```powershell
cd C:\ASAA\<repository>
git fetch origin
git switch --no-track -b docs/<short-topic> origin/new
# make the change, run the checks for that repository
git add <specific files>
git commit -m "<what changed> (<task id>)"
git push origin refs/heads/docs/<short-topic>:refs/heads/docs/<short-topic>
gh pr create --base new --head docs/<short-topic> --title "<what> (<task id>)" --body-file pr-body.md
```

**Step 4. Write an honest pull request.** Use the ten sections in [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md). State exactly which commands you ran and which you did not.

**Step 5. Respond to review** with new commits. When it merges, tell your project owner what you learned and what was unclear, and propose a documentation fix for it.

## 7. After the first task

- Take a medium task in the same project; learn its epics and contracts.
- Review someone else's pull request: read the body first, then the diff against the checklist in section 5.
- Propose improvements to these guides in a pull request; they are meant to remove routine questions, not to be perfect on the first day.
