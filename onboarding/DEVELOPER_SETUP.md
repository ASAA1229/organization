# Developer Setup

## Purpose

Get a workstation ready to build, run and test every ASAA1229 repository.

Verified against `package.json` and README files on each repository's `origin/new` on 2026-11-30 (organization `41cefc4`, Configuration `f5612e7`, ASAA `5b934f1`, JARVIS `682d32b`, Templates `a770600`, Portfolio `c43783b`), and by a fresh-clone run on 2026-11-30. If a command here fails, the repository README wins; then correct this page by PR.

## Prerequisites

| Tool | Version | Needed for |
|---|---|---|
| Git | current | all repos |
| GitHub CLI (`gh`) | current, signed in with your own account | PRs |
| Node.js | 24 (Templates pins `>=24 <25`, `.nvmrc` 24.16.0; JARVIS and Portfolio need 24; ASAA needs 22 or newer; organization CI uses 24) | all JavaScript repos |
| npm | 11 or newer | all JavaScript repos |
| Python | 3.11 or newer | ASAA API (`apps/ap-api`) |
| PostgreSQL tools (`initdb`, `pg_ctl`, `psql`) on PATH | server 16 family | Templates local database |
| Docker Desktop | current | Configuration local Keycloak |
| Ollama with `llama3.2:latest` | current | JARVIS local model |
| .NET SDK | see `agent/windows/src/CfgAgent/CfgAgent.csproj` | Configuration Windows agent |

Shells: examples use PowerShell on Windows. Never paste tokens or passwords into docs, commits, issues or chat. Do not copy another person's `.env`; create your own from `.env.example`.

## Clone layout

Clone every repository as a sibling folder, because the governance report reads sibling checkouts:

```powershell
git clone https://github.com/ASAA1229/organization
git clone https://github.com/ASAA1229/Configuration
git clone https://github.com/ASAA1229/ASAA
git clone https://github.com/ASAA1229/JARVIS
git clone https://github.com/ASAA1229/Templates
git clone https://github.com/ASAA1229/Portfolio portfolio
```

Then in each repository: `git fetch origin`, then follow the [branch workflow](CONTRIBUTION_GUIDE.md#branch-workflow).

## Per-project install and run

Exact commands per project, with troubleshooting and FAQs, are in [Project setup and FAQ](PROJECT_SETUP_AND_FAQ.md).

## Common failures

- `npm` or `node` not found: install Node 24 (nvm-windows or the official installer) and reopen the shell.
- `npm ci` fails with a missing lockfile on ASAA, JARVIS, Templates or Portfolio: lockfiles are git-ignored there; run `npm install`.
- `engines` error on Templates: switch to Node 24.x.
- Docker daemon not running: start Docker Desktop before `identity/scripts/start.ps1`.
- `.env` missing: copy the project's `.env.example`; never commit the result.
