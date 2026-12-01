# Configuration — Epics, Features and Tasks

Status words: Completed (merged to `new`, evidence cited), Partial, Pending, NOT_YET_AVAILABLE. Nothing here is "accepted" or "released": no acceptance or release record exists in `governance/evidence/evidence.json` for Configuration.

| Epic | Features | Status | Evidence |
|---|---|---|---|
| CFG-E01..E04 policy foundation (schemas, dependency approval, secrets, locality, drift) | `checks/*`, `environments/*` | Completed foundation; fresh run on current head Pending | Configuration `docs/EPIC_REGISTER.md` (2026-11-25 run is dated evidence) |
| CFG-E05 identity | Keycloak realm, TOTP policy, scripts | Partial: startup, local login, backup/restore verification Pending | `identity/` at `b161b9d` |
| Platform core | policy engine, catalog, packages, rollout, audit | Completed (merged, local tests) | PR 21 |
| Windows endpoint agent | inventory, compliance, app policy, signing, tamper, update | Completed (merged), device acceptance Pending | `dc6c3b2`, PR 22 |
| Backend API | device, policy, package, audit services; signed contract fixtures; emergency overrides | Completed (merged, local tests) | PRs 23, 26, 27 |
| Web admin and portal | admin console, company app portal, MFA enrolment and recovery | Completed (merged, local tests; browser acceptance Pending) | PRs 24, 28 |
| Employee MFA lifecycle | TOTP, recovery and reset, onboard/offboard, idle expiry, package revocation | Completed in code (merged, local tests); live Keycloak and authenticator end-to-end Pending | PRs 27, 28 |
| Employee workflow E2E and web/backend contract alignment | real .NET agent dry-run against the real backend; web tests against the real backend | Completed (merged); E2E not re-run in the 2026-11-30 snapshot | PRs 29, 30 |
| Endpoint architecture | architecture doc and contract | Completed | PR 25 |
| Production hardening | backup/restore, operations runbook | Pending | none |

Evidence head `b161b9d` (2026-11-30). Development, testing, DevOps and release are tracked separately in the [profile](README.md#status-by-dimension). Task-level status for the 30 registered Configuration tasks: [task register](../../docs/registers/TASK_REGISTER.md).
