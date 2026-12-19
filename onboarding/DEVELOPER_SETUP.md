# Developer setup

## Purpose

Get a workstation ready to build, run and test the ASAA1229 repositories.

Checked against `package.json`, `pyproject.toml`, `.nvmrc` and `.env.example` files on each repository's `origin/new` on 2026-12-19. Commands were read, not executed, for the product repositories. If a command here fails, the repository's own files win; then correct this page by pull request.

## Prerequisites

| Tool | Version | Needed for |
|---|---|---|
| Git | current | all repositories |
| Node.js | 24 (Templates `engines` `>=24 <25`, `.nvmrc` 24.16.0; Portfolio `engines` `>=24`; organization CI uses 24) | all JavaScript repositories |
| npm | 11 or newer (Templates `engines`) | all JavaScript repositories |
| Python | 3.11 or newer (`apps/ap-api/pyproject.toml`) | ASAA API |
| PostgreSQL | local server tools on PATH | ASAA API, Templates (`npm run db:local`) |
| Docker | current | Configuration local Keycloak (`identity/docker-compose.yml`) |
| Ollama with `llama3.2` | current | JARVIS local model (`OLLAMA_URL` in `.env.example`) |
| .NET SDK | see `agent/windows/` | Configuration Windows agent |

Examples use PowerShell on Windows. Never paste tokens or passwords into docs, commits, issues or chat. Create your own `.env` from `.env.example`; never commit it.

## Steps

Clone the repositories as sibling folders; the governance tooling reads sibling checkouts:

```powershell
git clone https://github.com/ASAA1229/organization
git clone https://github.com/ASAA1229/Configuration
git clone https://github.com/ASAA1229/ASAA
git clone https://github.com/ASAA1229/JARVIS
git clone https://github.com/ASAA1229/Templates
git clone https://github.com/ASAA1229/Portfolio portfolio
```

Then set up this repository:

```powershell setup repo=organization
npm ci
npm run validate
npm run docs:validate
```

Per-project first commands (read from each `package.json` on `new`):

| Repository | Install | Check |
|---|---|---|
| Configuration | none (Node standard library) | `node checks/check-all.mjs`; `npm test` in `platform/` |
| ASAA | `npm install`; `npm run setup:api` | `npm test` |
| JARVIS | `npm install` | `npm run build`, `npm run lint`, `npm test` |
| Templates | `npm install`; `npm run db:local` | `npm run validate`, `npm run smoke` |
| Portfolio | `npm install` | `npm run verify` |

## Common failures

- `npm` or `node` not found: install Node 24 and reopen the shell.
- `npm ci` fails with a missing lockfile in ASAA, JARVIS, Templates or Portfolio: those repositories do not commit `package-lock.json` on `new`; use `npm install`.
- `engines` error in Templates: switch to Node 24.x.
- Docker daemon not running: start Docker before `identity/scripts/start.ps1` in Configuration.
- `generate-status --check` reports "skipped": a sibling clone is missing; clone all six repositories next to this one or set `ASAA_WORKSPACE_ROOT`.
