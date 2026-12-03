# Configuration — Profile

Evidence base: `ASAA1229/Configuration` `origin/new` at `b161b9d` (2026-11-30). Anything not cited here is Pending.

## Purpose

Configuration is becoming the enterprise endpoint-management platform for ASAA: employee identity with Google Authenticator (TOTP) multi-factor sign-in, device management, a Windows endpoint agent, security enforcement and a company application portal. The policy, dependency-approval, data-locality and Keycloak identity assets that existed first are the **foundation** of that platform, not the finished product.

## Functionality by capability

| Capability | State | Evidence |
|---|---|---|
| Policy and dependency-approval checks (read-only Node checks) | Implemented foundation | `checks/check-all.mjs`, `checks/lib/approvals.mjs` |
| Data-locality, secret-reference and drift checks | Implemented foundation | `checks/check-data-locality.mjs`, `check-secret-references.mjs`, `check-drift.mjs` |
| Environment profiles (base, ci, local, local-prod) | Implemented foundation | `environments/*.json` |
| Local Keycloak identity (loopback Compose, realm, user scripts, TOTP policy and required action) | Implemented foundation; production acceptance unverified | `identity/docker-compose.yml`, `identity/realm/asaa-realm.json` (otpPolicyType totp, 6 digits, 30 s, CONFIGURE_TOTP), `identity/scripts/` |
| Core domain libraries: policy engine, app catalog, packages, rollout, audit | Merged to `new` (PR 21, `d10a881`); acceptance unverified | `platform/core/*.mjs`, `platform/test/core/` |
| Windows endpoint agent service (inventory, compliance checks, app policy, device-key request signing, tamper detection, update, IPC) | Merged to `new` (PR 22, `bfaa1b1`); end-to-end device acceptance unverified | `agent/windows/src/CfgAgent/`, `agent/windows/tests/` |
| Backend service API (`platform/server`, Node standard library, SQLite, hash-chained audit, signed device requests) | Merged to `new` (PRs 23, 26, 27); local tests only; production acceptance unverified | `platform/server/`, `platform/contracts/openapi.v1.json`, `platform/test/server/` |
| TOTP MFA, recovery and reset, employee onboard/offboard, idle-session expiry, package revocation | Merged to `new` (PR 27, `94e4725`); local tests only; real Keycloak and authenticator enrolment not exercised | `platform/server/`, `platform/test/server/` |
| Web admin and company app portal (static, served by the backend) with MFA enrolment and recovery, onboarding and offboarding, session and package revoke | Merged to `new` (PRs 24, 28); browser and device acceptance unverified | `platform/web/admin`, `platform/web/portal`, `platform/test/web/` |
| Agent-to-backend employee workflow end to end (real .NET agent dry-run against the real backend) and web client aligned with the backend contract | Merged to `new` (PRs 29, 30); the E2E test was not re-run in this snapshot | `platform/test/e2e/workflow.test.mjs`, `platform/test/web/real-backend.test.mjs` |
| Endpoint architecture and machine-readable contract | Merged to `new` (PR 25) | `docs/ARCHITECTURE-endpoint.md`, `platform/contracts/architecture.v1.json` |
| Identity DevOps (real Keycloak integration, startup and backup acceptance) | Pending: no merged evidence | none |
| Employee onboarding with Google Authenticator enrolment against a live Keycloak, end to end | Pending: code and local tests exist, no live end-to-end evidence | none |
| Windows enforcement (AppLocker/WDAC), real-device enrolment and performance, real code-signing certificate | NOT_YET_AVAILABLE (needs a test laptop and owner approval) | `docs/ARCHITECTURE-endpoint.md` |

## Modules

`checks/` (policy gate), `policy/` (data-locality, install-import, approved-dependency, audit policies), `environments/`, `identity/` (Keycloak), `platform/core/` (domain libraries), `platform/server/` (backend), `platform/web/` (admin and portal), `platform/contracts/`, `api/`, `agent/windows/` (.NET service, `CfgAgent`), `docs/` (requirements, epics, status).

## Status by dimension

| Dimension | State |
|---|---|
| Development | Foundation, core libraries, Windows agent, backend, MFA lifecycle, web admin and portal merged to `new`; enforcement and live identity integration not built or not exercised |
| Testing | Local run on 2026-11-30 at `b161b9d`: `platform/test/server` plus `platform/test/core` 121 pass, 0 fail; `platform/test/web` 79 pass, 7 skipped, 0 fail; earlier fresh-clone run: policy gate PASS, `checks/test` 30 of 30. Platform tests are not in CI |
| DevOps | `ASAA Organization Policy CI` (policy checks only) succeeded on `new`; no CI for the platform tests or the .NET agent; no deployment pipeline |
| Release | Not release-ready; owner acceptance not recorded |

## APIs and integrations

- Backend API (`platform/server`, default `http://127.0.0.1:8443/api/v1`, loopback): `me` and MFA, `agent` (enroll, status, policy, report, events, packages, update), `admin` (employees and lifecycle, departments, devices, applications, packages, policies, overrides, monitoring, reports, audit, identity actions), `portal` (catalog, install requests, history). Contract: `platform/contracts/openapi.v1.json` (regenerate with `npm run openapi` in `platform/`).
- Read-only Configuration service API for policy data: `api/config-service.openapi.json`, `checks/service.mjs`.
- Keycloak: user JWTs are verified against `KEYCLOAK_ISSUER` / `KEYCLOAK_JWKS_URL` (`platform/server/keycloak.mjs`); the realm in `identity/realm/asaa-realm.json` defines the clients for ASAA, JARVIS, Templates and Portfolio.
- ASAA: `platform/server/asaa-client.mjs` reads `/api/v1/employees` and `/api/v1/departments` (GET only) behind `/admin/asaa/*`; disabled unless `ASAA_API_BASE_URL` and `ASAA_SERVICE_TOKEN` are set, and ASAA does not serve those paths on `new`. Per-integration status: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md).

## Database and storage

Backend: SQLite through `node:sqlite` with ordered SQL migrations (`platform/server/migrations/001_init.sql`, `002_mfa_revocation.sql`), default under `platform/server/.data` (git-ignored); `npm run db:migrate`, `db:backup` and `db:restore` in `platform/`. Package artifacts and signing keys are files (`PACKAGE_STORE_DIR`, `SIGNING_KEY_PATH`). Keycloak runs from `identity/docker-compose.yml` with its own local data. Policy and approval records are JSON under `policy/`.

## Setup

```powershell setup repo=Configuration
node checks/check-all.mjs
node --test checks/test/compose.test.mjs
cd platform
npm test
```

No package install is needed (Node 24 or newer, standard library only). The .NET agent builds with `agent/windows/build.ps1` (needs the .NET SDK) and installs only on a test machine you own. More: [Configuration setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#configuration).

## Testing

- Policy: `node checks/check-all.mjs` and `node --test checks/test/*.test.mjs`; this is what `ASAA Organization Policy CI` runs on `new`.
- Platform (not run by CI): `npm test` in `platform/` (server and core), `node --test platform/test/web/*.test.mjs`, `platform/test/e2e/workflow.test.mjs`. A local run on 2026-11-30 at `b161b9d` gave 121 passing and 0 failing for server plus core, and 79 passing, 7 skipped, 0 failing for web.
- Agent: `agent/windows/tests/CfgAgent.Tests` (.NET); not built or run in this snapshot.

## Known limitations

- CI covers the policy checks only; the platform tests, web tests and the .NET agent build are not in CI.
- No live Keycloak flow with a real authenticator, no real-device enrollment, no Windows enforcement (AppLocker/WDAC) and no code-signing certificate (NOT_YET_AVAILABLE).
- The ASAA employee/department sync has no matching ASAA endpoint yet.

## Exclusions and constraints

- Public repository: no secrets, live `.env` files, exported realm secrets, user data or private infrastructure details.
- External identity providers stay disabled until individually configured and approved (current data-locality policy); local login is the baseline.
- Zero cost until the owner approves otherwise. Local-first; service binds on loopback.
- Not a general application runtime (the backend is the endpoint-platform API only). TOTP configuration does not imply identity is accepted for production use.
- Dependency additions need an owner approval record; never refresh the approved snapshot silently.

## Source-of-truth docs in the repository

`docs/PROJECT_REQUIREMENTS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PROJECT_STATUS.md`. The repository `README.md` and these docs predate the endpoint-management scope in places; where they differ, the newer product scope (this page) governs and the difference is tracked in [the reconciliation log](../../docs/INDEX.md#reconciliation-log).

## Setup and run

See [Configuration setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#configuration).

## Current monitoring — 2026-12-02

**Weighted epic progress: 50.0%.** New head `dced340a`: Platform CI and Organization Policy CI failed at dependency approval (46725459681, 46725459263); other platform build/test, E2E, static analysis, migration, identity, web/core and deployment-file jobs passed. Resolve the exact dependency/image findings without weakening policy. Release remains NO-GO. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
