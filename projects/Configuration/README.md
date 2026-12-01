# Configuration — Profile

Evidence base: `ASAA1229/Configuration` `origin/new` at `f5612e7` (2026-11-30). Anything not cited here is Pending.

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
| Testing | Fresh-clone run on 2026-11-30: policy gate PASS, `checks/test` 30 of 30, `platform/test/core` 30 of 30, `platform/test/server` 91 of 91, `platform/test/web` 76 pass, 7 skipped, 0 fail; local only |
| DevOps | `ASAA Organization Policy CI` succeeded on `f5612e7` (cancelled run on prior head `bcf2482`); no deployment pipeline |
| Release | Not release-ready; owner acceptance not recorded |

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
