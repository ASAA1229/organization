# Configuration — Profile

Evidence base: `ASAA1229/Configuration` `origin/new` at `bfaa1b1` (2026-11-30). Anything not cited here is Pending.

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
| Backend service API | In progress on branch `feature/cfg-backend` (`a9b7233`), not on `new` | branch head only |
| Web admin and company app portal | In progress on branch `feature/cfg-web` (`089ead0`), not on `new` | branch head only |
| Identity DevOps | Branch `feature/cfg-identity-devops` at `bfaa1b1` (same commit as `new` at last fetch) | branch head only |
| Employee onboarding with Google Authenticator enrolment end to end | Pending | no merged evidence |
| Device enrolment and management console | Pending | no merged evidence |

## Modules

`checks/` (policy gate), `policy/` (data-locality, install-import, approved-dependency, audit policies), `environments/`, `identity/` (Keycloak), `platform/core/` (domain libraries), `agent/windows/` (.NET service, `CfgAgent`), `docs/` (requirements, epics, status).

## Exclusions and constraints

- Public repository: no secrets, live `.env` files, exported realm secrets, user data or private infrastructure details.
- External identity providers stay disabled until individually configured and approved (current data-locality policy); local login is the baseline.
- Zero cost until the owner approves otherwise. Local-first; service binds on loopback.
- Not a general application runtime. TOTP configuration does not imply identity is accepted for production use.
- Dependency additions need an owner approval record; never refresh the approved snapshot silently.

## Source-of-truth docs in the repository

`docs/PROJECT_REQUIREMENTS.md`, `docs/EPIC_REGISTER.md`, `docs/EPIC_STATUS.md`, `docs/PROJECT_STATUS.md`. The repository `README.md` and these docs predate the endpoint-management scope in places; where they differ, the newer product scope (this page) governs and the difference is tracked in [the reconciliation log](../../docs/INDEX.md#reconciliation-log).

## Setup and run

See [Configuration setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#configuration).
