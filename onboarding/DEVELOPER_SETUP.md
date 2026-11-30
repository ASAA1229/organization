# Developer setup (Windows first)

Everything runs locally on one Windows 11 machine, bound to loopback, at zero cost. Commands are PowerShell. Where a version matters it is taken from the repositories' own manifests (checked on `new`, 2026-11-29).

## Purpose

Get a Windows 11 machine ready to build and run any ASAA repository.

## 1. Prerequisites: install the tools

| Tool | Needed for | Version to use | Install |
|---|---|---|---|
| Git | everything | current | `winget install --id Git.Git -e` |
| GitHub CLI (`gh`) | pull requests, status checks | current | `winget install --id GitHub.cli -e`, then `gh auth login` |
| PowerShell 7 | Configuration identity scripts (`#requires -Version 7.0`) | 7 or newer | `winget install --id Microsoft.PowerShell -e` |
| Node.js | all JavaScript and TypeScript repositories | **24** (Templates declares `>=24 <25` and `.nvmrc` pins 24.16.0; Portfolio `>=24`; JARVIS 24; organization CI uses 24; ASAA minimum 22) | `winget install --id Schniz.fnm -e` then `fnm install 24.16.0` and `fnm use 24.16.0` |
| npm | package management | 11 or newer for Templates and Portfolio (`packageManager: npm@11.13.0`) | ships with Node 24; `npm install -g npm@11` if older |
| Python | ASAA API, Templates environment-snapshot tool | **3.12** recommended (ASAA requires 3.11 or newer) | `winget install --id Python.Python.3.12 -e` |
| Docker Desktop | Configuration's Keycloak identity server | current | `winget install --id Docker.DockerDesktop -e` (enable WSL 2 when asked) |
| PostgreSQL server tools | Templates local database (`initdb`, `pg_ctl`, `psql` on PATH) | current | install PostgreSQL and add its `bin` to PATH; the owner already has a local PostgreSQL |
| Visual Studio Code | editing | current | `winget install --id Microsoft.VisualStudioCode -e` |
| .NET SDK | only for the Configuration endpoint-agent work in progress | unverified: the uncommitted local agent project targets `net11.0-windows`; nothing .NET exists on `new` yet | do not install unless you are assigned that work, and ask for the exact SDK version |
| Ollama | JARVIS local models | current | `winget install --id Ollama.Ollama -e`, then `ollama pull llama3.2:latest` |
| JDK, Android SDK, Gradle | JARVIS Android app only | not verified on this machine | optional; the Android build is currently blocked on these |

**A note on Node versions.** If you also have a newer Node (for example 26) installed for other work, Templates will refuse it because its `engines` range is `>=24.0.0 <25`. Use `fnm` to switch per repository (`fnm use 24.16.0`). Close and reopen PowerShell after installing so PATH updates.

Check your tools:

```powershell setup
git --version; gh --version; pwsh --version
node --version      # v24.x
npm -v              # 11 or newer
python --version    # 3.12.x
docker --version
```

## 2. Configure Git and GitHub

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-github-noreply-address"   # use your GitHub noreply address, not a personal email
gh auth login          # choose GitHub.com, HTTPS, browser login
gh auth status
```

Never paste a token into a file in a repository. Never commit `.env` files or credentials.

## 3. Get the repositories

Keep all six side by side in one workspace folder. The governance tooling expects these folder names (it reads the siblings, or the folder named in `ASAA_WORKSPACE_ROOT`).

```powershell
mkdir C:\ASAA; cd C:\ASAA
gh repo clone ASAA1229/organization organization
gh repo clone ASAA1229/ASAA ASAA
gh repo clone ASAA1229/JARVIS JARVIS
gh repo clone ASAA1229/Templates Templates
gh repo clone ASAA1229/Portfolio portfolio       # note the lower-case folder name
gh repo clone ASAA1229/Configuration Configuration
```

You only need to clone the repositories you will touch, but clone `organization` first: it holds these guides. Access is least privilege; ask the owner if a clone is refused.

Then, in each repository you work in, start from `new` (see [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md) for the branch rules):

```powershell
git fetch origin
git switch new
```

## 4. Per-repository install and run

Every command below exists in that repository's `package.json`, README or scripts on `new`. Copy each `.env.example` to a private, git-ignored `.env` (or `.env.local` for Portfolio) and fill in values yourself; the example files hold placeholders only.

| Repository | Install | Run | Check | URL |
|---|---|---|---|---|
| organization | none | `npm run dashboard` | `node scripts/validate-governance.mjs` and `node --test scripts/*.test.mjs` | local dashboard (loopback) |
| Configuration | none | `node checks/check-all.mjs` ; identity: `pwsh identity/scripts/start.ps1 -Wait` | `node --test checks/test/compose.test.mjs` | Keycloak `http://127.0.0.1:8280` |
| ASAA | `npm install` ; `npm run setup:api` | `npm run dev` (web and API) | `npm run lint` ; `npm test` ; `.venv\Scripts\python.exe -m pytest -q` in `apps/ap-api` | web `http://localhost:5173`, API `http://127.0.0.1:8001/docs` |
| JARVIS | `ollama pull llama3.2:latest` ; `Copy-Item .env.example .env` ; `node scripts/configure-owner-token.mjs` ; `npm ci` | `npm start` | `npm run build` ; `npm run lint` ; `npm test` ; `npm run test:browser` | `http://127.0.0.1:3000/` |
| Templates | `npm ci` ; `npm run db:local -- init` ; `npm run db:deploy` ; `npm run owner:init -w @asaa/api` | `npm run dev` | `npm run validate` ; `npm run smoke` | web `http://127.0.0.1:5000`, API `http://127.0.0.1:4000` |
| Portfolio | `npm ci` ; `Copy-Item .env.example .env.local` | `npm run dev` | `npm run verify` | the URL printed by the dev server |

Full steps, ports and variable names are in each profile under [../projects/](../projects/README.md), section "Local setup and run".

### Start the shared identity server (optional but needed for sign-in)

Only ASAA authenticated routes and the SSO paths of the other products need it. Local development otherwise works with each product's own login.

```powershell
cd C:\ASAA\Configuration
Copy-Item identity\.env.example identity\.env      # set the values yourself in identity\.env
pwsh identity\scripts\start.ps1 -Wait
pwsh identity\scripts\create-demo-user.ps1         # local demo user from identity/.env
```

The local demo user is temporary test data defined in `identity/.env`. Do not reuse a real password for it and do not write its credentials anywhere else.

## 5. Common failures and fixes

| Symptom | Likely cause | Fix |
|---|---|---|
| `node` or `npm` not found | PATH not refreshed, or `fnm` not initialised | reopen PowerShell; run `fnm env --use-on-cd \| Out-String \| Invoke-Expression` or add it to your profile |
| Templates `npm ci` fails on engines | Node is not 24 | `fnm use 24.16.0` |
| `initdb` not found (Templates) | PostgreSQL `bin` not on PATH | add it, reopen PowerShell, retry `npm run db:local -- init` |
| `npm run setup:api` fails (ASAA) | Python missing or older than 3.11 | install Python 3.12 and re-run |
| Authenticated ASAA routes return unauthorized | the API fails closed without identity settings | start Keycloak, then restart `npm run dev`, or set the `ASAA_AP_JWT_*` variables |
| Docker cannot start Keycloak | Docker Desktop not running, or port 8280 busy | start Docker Desktop; `netstat -ano \| findstr :8280` |
| `identity/.env does not exist` | not created yet | copy from `identity/.env.example` and fill in yourself |
| Port already in use (5173, 5000, 4000, 8001, 3000) | another process | `netstat -ano \| findstr :<port>`; stop the owner process or change the documented port variable |
| Governance commands report "commit does not exist" | sibling clones not found | set `$env:ASAA_WORKSPACE_ROOT = 'C:\ASAA'` (or your workspace folder) |
| `gh` cannot create a pull request | not authenticated or no access | `gh auth status`; ask the owner for access, never share tokens |
| Windows `EPERM` on a Prisma or Node binary | a running process holds the file, or antivirus scan | stop Node processes, retry; do not disable security tooling |

## 6. VS Code

Recommended: the ESLint, Prettier, Python and PowerShell extensions. Open the repository folder you are working on, not the whole workspace, so each project's own ESLint, TypeScript and Prettier configuration applies. The JARVIS "JARVIS Learn" extension is optional and only sends redacted learning episodes to your own local JARVIS after you set an ingest key.

## 7. Verify your setup

Run the organization checks; they need nothing but Node and Git:

```powershell setup
cd C:\ASAA\organization
node scripts/validate-governance.mjs
node --test scripts/*.test.mjs
```

Then run the checks of the repository you picked (table above). If the first run fails, the troubleshooting section of that repository's profile is the next stop; if it is still unclear, ask in the pull request or to the project owner with the exact command and output (without secrets).
