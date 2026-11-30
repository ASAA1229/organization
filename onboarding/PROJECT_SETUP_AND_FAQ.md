# Project Setup, Run, Test, FAQ and Troubleshooting

## Purpose

Per-project install, run and test commands, with answers to common questions. Blocks tagged `powershell setup` are checked by `node scripts/docs/validate-setup.mjs`.

Lockfiles are not committed in ASAA, JARVIS, Templates and Portfolio (`package-lock.json` is git-ignored), so `npm ci` fails there with a missing-lockfile error; use `npm install`. Organization commits its lockfile, so `npm ci` works there. Commands are taken from each repository's `package.json` or README on `origin/new` (commits listed in [Developer Setup](DEVELOPER_SETUP.md)). Run from the repository root.

## organization

```powershell setup repo=organization
npm ci
npm run validate       # governance validation, all tests, registry model
npm run docs:check     # markdown lint and relative link check
npm run docs:validate  # documentation checks (format, links, references, consistency, onboarding)
npm run docs:test      # documentation tooling tests
npm run docs:status:check
npm run docs:setup     # static check of the setup blocks in this folder
```

```powershell
node scripts/docs/progress.mjs --check             # requirement-based progress section is current
node scripts/docs/progress.mjs --refresh-ci --write  # re-read CI results and regenerate reports/PROJECT_STATUS.md
npm run dashboard      # local dashboard at http://127.0.0.1:4177/
```

FAQ. Why does the report take minutes? It reads history of every sibling repository. Why is a finding about another repo not failing my PR? Cross-repo findings are reported, not blocking. Registry changes: edit `governance/registry/*.json`, then `npm run validate`.

## Configuration

```powershell setup repo=Configuration
node checks/check-all.mjs                          # read-only policy gate (built-ins only)
node --test checks/test/compose.test.mjs
cd platform
npm test                                           # backend and core tests (no install needed)
cd ..
```

```powershell
node --test platform/test/web/*.test.mjs           # web admin and portal (some tests skipped)
node --test platform/test/e2e/*.test.mjs           # agent-to-backend workflow
Copy-Item identity/.env.example identity/.env      # fill locally, never commit
./identity/scripts/start.ps1                       # local Keycloak (needs Docker)
./identity/scripts/status.ps1
cd platform ; npm start                            # backend on http://127.0.0.1:8443/api/v1 (loopback)
```

Windows agent: see `agent/windows/build.ps1` and `install.ps1`; install only on a test machine you own.

FAQ. Dependency check fails after adding a package: you need an owner approval record, do not edit the approved snapshot. TOTP: the realm requires TOTP setup at first login (Google Authenticator compatible, 6 digits, 30 s). The backend, MFA lifecycle and web portal are on `new` (local tests only; live Keycloak end to end is Pending).

## ASAA

```powershell setup repo=ASAA
npm install
npm run setup:api      # creates apps/ap-api/.venv
npm run lint
npm test               # web policy test and vitest
```

```powershell
npm run dev            # web http://localhost:5173, API http://127.0.0.1:8001 (docs at /docs)
npm run test:e2e       # Playwright
cd apps/ap-api
.venv\Scripts\python.exe -m alembic upgrade head
.venv\Scripts\python.exe -m pytest -q
```

FAQ. Port in use: stop the other process or run `npm run dev:web` and `npm run dev:api` separately. API tests need the Python environment from `setup:api`.

## JARVIS

```powershell setup repo=JARVIS
npm install
npm run build
npm run lint
npm test               # takes about 2.5 minutes
```

```powershell
ollama pull llama3.2:latest
Copy-Item .env.example .env
node scripts/configure-owner-token.mjs
npm run test:browser
npm start              # HUD at http://127.0.0.1:3000/
```

FAQ. `npm test` snapshots and verifies a data directory (`scripts/check-data-dir.mjs`); do not run tests against a data folder holding real personal data. Voice, payment and cloud-audio restrictions are policy, not options.

## Templates

```powershell setup repo=Templates
npm install
npm run db:local -- init    # private local PostgreSQL, writes apps/api/.env
npm run validate            # format, lint, typecheck, test, build
```

```powershell
npm run dev                 # web http://127.0.0.1:5000, API http://127.0.0.1:4000
npm run db:deploy
npm run smoke
```

FAQ. `initdb` not found: put the PostgreSQL bin folder on PATH. Wrong Node: use 24.x (`.nvmrc`). `npm test` (and `npm run validate`) needs the local database: API tests fail with `TEST_DATABASE_URL is not configured` until `npm run db:local -- init` has run. Port 54329 already in use (another local cluster): set `TEMPLATES_PG_PORT` to a free port before `init`. Known gap (2026-11-30 fresh-clone check): after `db:local -- init` and `npm run db:deploy`, 23 API tests in `ai.test.ts` and `asaa-events.test.ts` failed with `relation "AuditEvent" does not exist` because the separate `templates_test` database was not migrated by the documented steps; the web (26 tests) and contracts suites pass. The repository README does not document migrating the test database; this needs a Templates owner fix and is tracked as a limitation, not resolved here. The first `npm install` prints a warning about install scripts not covered by `allowScripts`; it does not stop the install.

## Portfolio

```powershell setup repo=Portfolio
npm install
npm run verify              # takes several minutes; package-manager check, typecheck, lint, tests, build, bundle budget
```

```powershell
Copy-Item .env.example .env.local
npm run dev
npm run test:e2e
```

FAQ. AI chat needs `JARVIS_AI_URL` and `JARVIS_AI_KEY` server-side; without them AI is unavailable. Paid OpenAI fallback stays off unless explicitly opted in. The repository README records release status NO-GO and a flaky Vitest suite; re-run before treating a failure as yours.

## General troubleshooting

| Symptom | Likely cause | Action |
|---|---|---|
| `EBADENGINE` or syntax errors | Wrong Node major | Install the Node version in the table above |
| Tests touch real data | Using a real `.env` | Use dummy data and a fresh clone |
| `gh pr create` targets wrong base | Missing `--base new` | Re-create with `--base new` |
| Branch tracks `new` | Created from `origin/new` without `--no-track` | `git branch --unset-upstream`, push with explicit refspec |
