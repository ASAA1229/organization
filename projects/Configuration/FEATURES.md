# Configuration — Epics, Features and Tasks

Status words: Completed (merged to `new`, evidence cited), Partial, Pending, NOT_YET_AVAILABLE. Nothing here is "accepted" or "released": no acceptance or release record exists in `governance/evidence/evidence.json` for Configuration.

| Epic | Features | Status | Evidence |
|---|---|---|---|
| CFG-E01..E04 policy foundation (schemas, dependency approval, secrets, locality, drift) | `checks/*`, `environments/*` | Completed foundation; fresh run on current head Pending | Configuration `docs/EPIC_REGISTER.md` (2026-11-25 run is dated evidence) |
| CFG-E05 identity | Keycloak realm, TOTP policy, scripts | Partial: startup, local login, backup/restore verification Pending | `identity/` at `bfaa1b1` |
| Platform core | policy engine, catalog, packages, rollout, audit | Completed (merged) | `2fdd586`, PR 21 |
| Windows endpoint agent | inventory, compliance, app policy, signing, tamper, update | Completed (merged), device acceptance Pending | `dc6c3b2`, PR 22 |
| Backend API | device and policy services | In progress (branch only) | `feature/cfg-backend` `a9b7233` |
| Web admin and portal | admin console, company app portal | In progress (branch only) | `feature/cfg-web` `089ead0` |
| Employee MFA onboarding | Google Authenticator enrolment flow | Pending | none |
| Production hardening | backup/restore, operations runbook | Pending | none |

Task-level status for the 30 registered Configuration tasks: [task register](../../docs/registers/TASK_REGISTER.md).
