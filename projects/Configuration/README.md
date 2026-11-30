# Configuration project profile

| | |
|---|---|
| Repository | [ASAA1229/Configuration](https://github.com/ASAA1229/Configuration) (local folder `Configuration`; public by owner decision) |
| Kind and classification | Shared foundation, Professional |
| Stack | Dependency-free Node.js checks (built-in modules only), PowerShell 7 scripts, Keycloak 26 in Docker Compose, JSON policy and schemas |
| Status | No separate release decision. Authoritative record: `docs/PROJECT_STATUS.md` in the Configuration repository |
| Facts verified against | `origin/new` and open pull requests, 2026-11-29 |

## 1. Objectives

The version-controlled policy and local-environment configuration home of the ecosystem: the machine-local identity deployment, the security and data-locality policies, the owner-approved dependency baseline, and read-only checks that validate the other repositories against those policies. It also provides the shared identity foundation (realm `asaa`) all products sign in through.

## 2. Scope and exclusions

**In scope:**

- Identity configuration: the local Keycloak realm definition, loopback-only Compose file and PowerShell lifecycle and user-management scripts.
- Data locality: personal and employee data stays on the owner's laptop, services bind to loopback, external AI and speech services and external identity providers stay disabled unless the owner changes the policy. Latest decision: local authentication first, optional free external providers individually configured and approved.
- Dependency governance: an approved npm, Python and Docker snapshot, approval records, checks that reject unapproved additions and unpinned images.
- Policy validation: read-only checks that report pass or fail without printing secret values.
- Environment profiles (`environments/base.json`, `ci.json`, `local.json`, `local-prod.json`) validated by schemas.

**Exclusions:** it is not an application runtime and not a place for live `.env` files, credentials, tokens, private employee records or production exports. It does not give projects unrestricted access to each other's data. Running TOTP and local realm operation does not mean identity is accepted for production use.

## 3. Functionalities, modules and features

| Path | Responsibility |
|---|---|
| `checks/check-all.mjs` and `check-*.mjs` | Aggregate and individual checks: schemas, data locality, dependency approval, secret references, drift. Emits `asaa.configuration.policy-report.v1` |
| `checks/lib/`, `checks/api.mjs`, `checks/config-cli.mjs` | Shared libraries (approvals, compose parsing, Docker references, environments, inventory, history, schema) and a configuration API and CLI |
| `checks/test/` | Unit tests (`compose.test.mjs`, `dependency-approval.test.mjs`) |
| `policy/` | `data-locality-policy.json`, `install-import-policy.json`, `approved-dependencies.json`, `audit-policy.json`, `approval-requests.json`, `install-import-approvals.json`, `history/ledger.json`, and JSON schemas under `policy/schemas/` |
| `environments/` | Base, CI, local and local-production overlays; the base file records the issuer and expected per-project settings |
| `identity/` | `docker-compose.yml`, `realm/asaa-realm.json`, `.env.example`, and scripts: `start`, `stop`, `status`, `apply-realm`, `export-realm`, `create-user`, `create-demo-user`, `backup-data`, `harden-master` |
| `reports/` | Policy status reports and the latest `policy-check-current.json` |
| `docs/` | Project requirements, epic register, epic status, project status |

## 4. Technology stack and architecture

- Checks run on Node.js with built-in modules only; no `npm install`. Version-stamped, secret-free output.
- Keycloak 26.8.1 pinned by digest in `identity/docker-compose.yml`, `start-dev` mode with file storage under the git-ignored `identity/data`, published only on `127.0.0.1:8280`, realm imported on first start, telemetry off.
- Policy is data (JSON validated by schema); a change ledger records history so drift is detectable.
- The realm defines clients per product (see [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md)): ASAA `asaa-portal`, `asaa-api-docs`, `asaa-api`, `asaa-identity-sync`; JARVIS `jarvis-companion`, `jarvis-events`; Templates `templates-web`, `templates-events`; Portfolio `portfolio-admin`, `portfolio-events`.

## 5. Epics and sub-epics

From the product register `docs/EPIC_REGISTER.md` (updated 2026-11-27).

| Epic | Scope | Sub-epics | Recorded evidence |
|---|---|---|---|
| CFG-E01 | Configuration schemas and environment profiles | schemas, overlays, validation tooling | Tooling exists; full acceptance not assessed |
| CFG-E02 | Dependency approval and inventory governance | approval records, snapshot, inventory, immutable images | 2026-11-25 policy run reported 197 approved and 197 current (history, not re-verified here) |
| CFG-E03 | Secret references and safe handling | secret-reference checks, examples | Checks exist |
| CFG-E04 | Data locality and drift controls | locality check, drift ledger | Checks exist |
| CFG-E05 | Central identity and SSO configuration | realm, local scripts, compose, optional providers | Assets exist; provider and device acceptance unverified |
| CFG-E06 | Audit history, diagnostics, policy evidence | history ledger, reports, diagnostics | Assets exist; operational review unverified |

## 6. APIs and integrations

- **Provides:** OIDC issuer `http://127.0.0.1:8280/realms/asaa`; the policy report (`node checks/check-all.mjs --json`) consumed by the governance tooling and project CI; `configuration-environment.v1` schema.
- **Owns data domains:** identities (users and service identities) and dependency and policy records.
- **Consumes:** reads the other repositories (read-only) to inventory dependencies and environment files.
- Details: [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md).

## 7. Constraints that matter when you contribute

Never add a dependency, image, tool or bulk import without an owner approval record; never refresh the approved snapshot silently and never weaken a check (IIP-3) to make it pass. Pin Docker images to an exact reference, not a variable tag. Never commit `identity/.env`, realm exports containing secrets, or user data. Because the repository is public, treat every file as published.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 30. **Implemented and integrated on `new`:** 17. **In progress:** 12. **Blocked (owner):** 1 (`E2:D1.8`, three outstanding approval-record warnings that need owner decisions). **Tested, accepted, released:** 0 each.
- **Merged on `new`:** the policy foundation (PR #9), mutable-image bypass fixes and a version-stamped policy report (PR #12), change-ledger drift coverage (PR #13), a Swagger sign-in client and local demo user (PR #15), a demo user labelled TEMPORARY / TEST DATA (PR #18), the JARVIS Learn dev-dependency request (PR #19) and the 2026-11-24 approval and snapshot refresh (PR #20). Promotion pull requests to `dev` and `main` were merged earlier (#10, #11, #14, #16, #17); the checkpoint report shows 9 commits on `new` not yet on `dev`.
- **In flight, not on `new`:** open PR #21 (`feature/cfg-core`) adds core domain libraries under `platform/core/**` (policy engine and versioning, application catalog, signed packages, staged rollout, hash-chained audit log, with tests under `platform/test/core/**`; the PR description states 30 passing, which was not re-run for this profile). Local worktrees for further platform work exist on this machine with uncommitted changes (agent with a .NET project under `agent/windows`, backend, web, and identity and DevOps scripts such as emergency access and employee lifecycle). None of that is on `new` and none is evidence; treat it as unverified work in progress.
- **Pending:** a fresh policy run on the exact head; verification of identity start-up, local login, optional-provider-disabled behavior, backup and restore; production acceptance of identity is not claimed.

## 9. Local setup and run

Requirements: Node.js 24 (no packages to install), PowerShell 7, Docker Desktop for the identity server.

```powershell
cd Configuration
git switch new
node checks/check-all.mjs                      # full read-only policy run (reads the sibling repositories; can take minutes)
node --test checks/test/compose.test.mjs       # unit test
```

Identity server (loopback only):

```powershell
Copy-Item identity/.env.example identity/.env  # then set the values yourself in identity/.env (git-ignored)
pwsh identity/scripts/start.ps1 -Wait          # Keycloak on http://127.0.0.1:8280, realm asaa
pwsh identity/scripts/status.ps1
pwsh identity/scripts/create-demo-user.ps1     # creates the local demo user from identity/.env
pwsh identity/scripts/stop.ps1
```

`start.ps1` refuses to start without a value for the bootstrap admin password in `identity/.env` and never prints it. The bootstrap admin is temporary: run `harden-master.ps1` after the first start to create a named admin. Client secrets are generated by Keycloak on first import; read them in the admin console (realm `asaa`, Clients, Credentials) and place them only in the consuming project's private `.env`.

## 10. FAQ and troubleshooting

- **`identity/.env does not exist`.** Copy `identity/.env.example` to `identity/.env` and fill in the values yourself. Never commit it.
- **The dependency approval check fails.** A new package, image or tool needs an owner approval record. Do not edit the snapshot to silence it; do not loosen the check. Mutable image tags (variables) are findings by design.
- **Keycloak does not come up.** Docker Desktop must be running; port 8280 must be free; check `status.ps1`. The first start imports the realm, which takes a while (`-TimeoutSec` defaults to 180).
- **What is the demo account?** The local demo user from `identity/.env`, labelled TEMPORARY / TEST DATA. Never reuse a real credential for it.
- **Why does the policy run take so long?** It inventories every sibling repository. Use the unit tests for a quick loop.

## 11. Sources

Configuration `README.md`, `docs/EPIC_REGISTER.md`, `docs/PROJECT_STATUS.md`, `identity/docker-compose.yml`, `identity/scripts/start.ps1`, `environments/base.json`, `checks/`; pull requests via `gh pr list -R ASAA1229/Configuration`; organization `reports/PROJECT_STATUS.md`.
