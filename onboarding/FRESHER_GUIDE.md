# Fresher guide

Welcome to ASAA. This guide takes a new team member from "I just got access" to a first reviewed contribution. It is written to remove routine orientation questions; it does not invent decisions that have not been made. Where something is not decided, it says so.

Companion guides: [DEVELOPER_SETUP.md](DEVELOPER_SETUP.md), [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md), [CONTRIBUTION_GUIDE.md](CONTRIBUTION_GUIDE.md).

## Welcome and overview

This guide is for new team members; the sections below are the introduction to the organization.

## 1. The organization in five minutes

ASAA is a small technology organization (GitHub organization `ASAA1229`) building software products and the shared foundations under them. There are **six repositories**:

| Repository | One-line summary |
|---|---|
| ASAA | The enterprise operating platform: governance, people, finance and workforce workflows |
| JARVIS | A local-first personal AI assistant with voice, a desktop HUD, memory and companion devices |
| Templates | A private internal platform for governed software templates and project generation |
| Portfolio | A cinematic multi-profile portfolio with an owner-only admin CMS |
| Configuration | Policy checks, dependency approval, data locality and the local Keycloak identity server |
| organization | This repository: documentation, governance registry, evidence-derived status, change control |

Read, in order: [../ORGANIZATION_OVERVIEW.md](../ORGANIZATION_OVERVIEW.md), [../organization/OPERATING_MODEL.md](../organization/OPERATING_MODEL.md), [../governance/POLICIES.md](../governance/POLICIES.md). The charter is [../organization/CHARTER.md](../organization/CHARTER.md).

### The ground rules

1. **Evidence over assumption.** "Implemented", "tested", "accepted" and "released" are different states. Say which one.
2. **Routine work goes to `new`.** `dev` and `main` are changed only by owner-authorized promotion.
3. **Zero cost.** No paid tools, services, hosting or AI without the owner's approval.
4. **No secrets, no personal data** in code, commits, logs, screenshots or reports. Real values live in private, git-ignored files.
5. **Least privilege.** You get access to what your role needs. Do not assume you can touch other projects or real data.
6. **Ask, do not guess.** Unknowns are marked unverified rather than invented. If a decision is open, raise it.
7. **Local first.** Everything runs on the owner's machine, bound to loopback, until the business is ready for production.
8. **Reports and docs do not authorize work.** Implementation, merges, deployments, purchases and releases need explicit authorization.

## 2. Choosing a project

The project owner assigns you. This table helps you state a preference and tells you what you will need installed.

| If you like... | Consider | You will use |
|---|---|---|
| Business workflows, APIs, databases, web UIs | ASAA | Node 24, Python 3.12, SQLite or PostgreSQL |
| AI, voice, automation, developer tooling, security-first design | JARVIS | Node 24, TypeScript, Ollama; Windows 11; optional Android toolchain |
| Full-stack TypeScript, code generation, developer platforms | Templates | Node 24, PostgreSQL tools, Prisma |
| Front-end craft, content management, accessibility, performance | Portfolio | Node 24, TanStack Start, Playwright |
| Security, identity, policy as code, PowerShell, Docker | Configuration | Node 24, PowerShell 7, Docker Desktop |
| Documentation, governance, tooling, reporting | organization | Node 24, Git |

Before you commit to a project read its profile ([../projects/README.md](../projects/README.md)), especially sections 2 (scope and exclusions), 7 (constraints) and 8 (what is done, ongoing and pending). **Assignment process:** tell the project owner your interest and your skills, confirm the repository access you need (minimum only), confirm who reviews your pull requests and who approves, then start with the first-task guide. Role holders other than the organization owner are not yet named (see [../organization/OPERATING_MODEL.md](../organization/OPERATING_MODEL.md)); until they are, the organization owner is your escalation point.

## 3. Navigating the repositories

### This repository

[../README.md](../README.md) has the map. Use [../reports/ORGANIZATION_STATUS.md](../reports/ORGANIZATION_STATUS.md) for the latest status, [../reports/DEPENDENCY_REGISTER.md](../reports/DEPENDENCY_REGISTER.md) for what depends on what, and [../architecture/PROJECT_INTEGRATIONS.md](../architecture/PROJECT_INTEGRATIONS.md) for how products talk to each other.

### Inside every product repository

| Where | What you find |
|---|---|
| `README.md` | purpose, current boundary, quick start |
| `docs/` | `PROJECT_STATUS.md` (authoritative maturity and release decision), `EPIC_REGISTER.md`, `EPIC_STATUS.md`, `REQUIREMENTS.md`, `USER_STORIES.md`, `ARCHITECTURE.md`, `DEVELOPMENT.md`, `OPERATIONS.md`, `SECURITY.md`, `TESTING.md` (not every file exists in every repository) |
| `.env.example` | variable names and placeholders only |
| `contracts/` | shared ecosystem schemas (in JARVIS, Templates, Portfolio: `contracts/asaa-ecosystem/v1`; canonical copy in ASAA `contracts/ecosystem/v1`) |
| `.github/workflows/`, `Jenkinsfile` | CI |
| `package.json` / `pyproject.toml` | the commands you can run |

Code layout by project:

- **ASAA:** web client in `src/`, API in `apps/ap-api/src/asaa_*` (one package per domain), migrations in `apps/ap-api/migrations`, tests in `tests/` and `apps/ap-api/tests`.
- **JARVIS:** core in `src/` (one folder per concern: `core`, `server`, `policy`, `voice`, `workflows`, ...), HUD and Studio in `src/studio`, `android-app/`, `vscode-extension/`, `browser-extension/`, tests in `test/` and `tests/`.
- **Templates:** `apps/api` (Express, `src/modules/*`, Prisma), `apps/web` (React), `packages/contracts`, `catalog/`, `tools/env-snapshot`.
- **Portfolio:** routes in `src/routes`, logic in `src/lib`, components in `src/components`, Admin under `admin.*` routes, tests next to code and in `e2e/`.
- **Configuration:** `checks/`, `policy/`, `identity/`, `environments/`, `reports/`.
- **organization:** `governance/registry`, `governance/evidence`, `scripts/`, and the Markdown described in [../organization/STRUCTURE.md](../organization/STRUCTURE.md).

### Finding status quickly

```powershell
cd C:\ASAA\organization
node scripts/governance.mjs progress --project jarvis      # tasks and lifecycle for one project
node scripts/governance.mjs checkpoints                    # where the organization stands
gh pr list -R ASAA1229/JARVIS --state open                 # work in flight
```

## 4. Your first 30 days

**Days 1 to 5: orientation.** Read the documents in section 1. Meet the project owner; confirm your project, your access and your reviewer. Complete [DEVELOPER_SETUP.md](DEVELOPER_SETUP.md) and run the organization checks.

**Days 6 to 10: product understanding.** Read your project's profile and its own `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md` and `docs/DEVELOPMENT.md`. Run the project locally. Read the last ten merged pull requests (`gh pr list --state merged --limit 10`) to learn the house style. Identify the source of truth for requirements and for test evidence.

**Days 11 to 20: supervised contribution.** Take a bounded task with acceptance criteria. Work on a branch, open a pull request to `new` with a full body, add the tests and docs the change needs ([CONTRIBUTION_GUIDE.md](CONTRIBUTION_GUIDE.md)).

**Days 21 to 30: ownership.** Deliver a reviewed contribution with evidence and limitations. Agree your next responsibilities with the project owner and add your documentation fixes.

## 5. Questions to ask before you start any work

- Who is the accountable project owner and who reviews?
- Which requirement or task id and which acceptance criteria does this satisfy?
- What data and environments may I use? (Dummy data unless told otherwise.)
- Which branch should the pull request target? (`new`.)
- Which checks and approvals are mandatory?
- Is this allowed to add a dependency, cost money or call an external provider?
- What evidence is needed to call it complete?

## 6. How to report progress

A useful update has: outcome delivered; task ids addressed; branch, pull request and commit; tests run and results; what remains; blockers and risks; decisions needed; next step and owner. Separate verified facts, owner-reported context, assumptions, proposals and unknowns. Never report old status as current without checking.

## 7. New member checklist

Before access:

- [ ] Role, project and approver confirmed.
- [ ] Minimum repository access only; confidentiality and security orientation done.
- [ ] You know how to report an incident or an urgent blocker.

First days:

- [ ] Guides in section 1 read.
- [ ] Tools installed, repositories cloned, `gh auth status` is good.
- [ ] Project runs locally; its checks pass or you know why not.
- [ ] You know owners, dependencies, test commands and deployment boundaries.

Before your first change:

- [ ] Task and acceptance criteria confirmed; authorization confirmed.
- [ ] Branch created with `--no-track` from `origin/new`.
- [ ] No secrets, personal data or new dependencies involved (or approved).
- [ ] Baseline behavior and tests recorded.

Ongoing:

- [ ] Keep docs and evidence honest.
- [ ] Raise unclear requirements early.
- [ ] Never merge to protected branches, deploy, purchase, publish or enable external services without approval.

## 8. FAQ

Further reading is in the last section.

**Which Node version do I install?** Node 24. Templates' `engines` range is `>=24.0.0 <25` and `.nvmrc` pins 24.16.0. A newer Node such as 26 is outside that range; switch versions per repository with `fnm`.

**Do I need Docker?** Only to run the local Keycloak identity server (Configuration). Templates does not need it.

**Do I need an internet connection or paid accounts?** You need GitHub access. Everything else runs locally for free. If a task seems to need a paid account or API key, stop and ask.

**Where do I get a password or API key?** You do not get one from a repository. Values are created locally by you (for example the Keycloak bootstrap password in `identity/.env`) or supplied privately by the owner when a real task requires them. Never ask for or post them in a pull request.

**What is the demo account?** The local demo user from `identity/.env` in Configuration, created by `identity/scripts/create-demo-user.ps1`. It is labelled temporary test data. Its credentials are yours alone and are never written into a repository.

**Can I push to `dev` or `main`?** No. Work goes to `new` by pull request; promotion is owner-authorized.

**Why does my pull request say "change control failed"?** The target branch must be `new`, or the body is missing a required section, or you used a promotion without the owner label. Read the check output and fix the cause.

**A document says "unverified". What do I do?** Treat it as a question. If you can verify it from the repository's `new` branch or a tool output, update the document in a pull request and cite how you checked.

**Two documents disagree.** The canonical file listed in [../organization/STRUCTURE.md](../organization/STRUCTURE.md) wins; for project facts the product repository wins. Report the conflict so it gets fixed.

**What does "NO-GO" mean on a project?** The release decision recorded in that repository is not to release. It does not stop development; it means the release gates are not met.

**Who is my project owner?** Roles other than the organization owner are not yet assigned in the registry; ask the organization owner who to report to.

**I found a possible security problem or exposed secret.** Stop, do not discuss it publicly, tell the owner immediately with where you saw it (without repeating the secret).

**I am blocked.** Record what is blocked, the impact, what you need and from whom, then move to other work you are authorized to do. Do not wait idle.

## 9. Next steps and further reading

Set up your machine ([DEVELOPER_SETUP.md](DEVELOPER_SETUP.md)), learn the branch rules ([DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md)), then take your first task ([CONTRIBUTION_GUIDE.md](CONTRIBUTION_GUIDE.md)). Project details: [../projects/README.md](../projects/README.md). Architecture: [../architecture/ECOSYSTEM_ARCHITECTURE.md](../architecture/ECOSYSTEM_ARCHITECTURE.md).
