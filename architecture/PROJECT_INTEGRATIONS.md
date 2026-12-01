# Project Integrations Register

## Purpose

For each cross-project integration the organization cares about, this register records whether a consumer and an implementation actually exist on each repository's `origin/new`, with the file paths that show it. It records code presence and tests only. It does not record that an integration was run live or accepted: no live cross-project run and no owner acceptance exist for any row.

Evidence base, read 2026-11-30 and re-read 2026-12-01 (heads unchanged) from `origin/new`: organization `41cefc4`, ASAA `5b934f1`, JARVIS `9e28ac9`, Templates `a770600`, Portfolio `c43783b`, Configuration `b161b9d`. Paths below are relative to the repository named in each cell. How to re-verify: `git -C ..\<Repo> show origin/new:<path>`.

## Status legend

| Status | Meaning |
|---|---|
| implemented | A consumer and an implementation both exist on `new`, each with tests; not run live and not accepted |
| partial | One side is missing, or the two sides do not meet on the same contract path |
| not implemented | Neither side exists |
| not required | No integration is intended between the two projects |

## Summary

| Integration | Status | One-line reason |
|---|---|---|
| ASAA and JARVIS | implemented | JARVIS produces `asaa.event.v1` events and ASAA ingests them; ASAA probes the JARVIS manifest |
| ASAA and Templates | implemented | Templates produces events through a durable outbox and ASAA ingests them; ASAA probes the Templates manifest |
| ASAA and Configuration | partial | Shared Keycloak realm is defined and consumed; Configuration's employee/department sync calls ASAA paths that ASAA does not serve on `new`; the fix is Configuration open PR #39 (not merged) |
| JARVIS and Portfolio | implemented | Portfolio calls the JARVIS OpenAI-compatible site gateway; both sides have contract tests |
| Templates and Configuration | partial | Templates single sign-on uses a client defined in Configuration's realm and Configuration's checks read Templates' defaults; the Configuration platform itself has no Templates link |

## Code-level integration versus live validation

Every row in this register is a code-level integration: both sides exist on `new` with tests against fakes or mocks. No row has been validated live, that is, a real instance of one project exchanging data with a real instance of the other. The cross-repository live test harness is ORG-T03 and is owned by a separate integration task; it is not part of this register.

| Integration | Code-level | Live-validated | What blocks live validation |
|---|---|---|---|
| ASAA and JARVIS | yes (events, manifest) | no | Both sides are off unless `ASAA_EVENTS_*` is configured; no live run recorded |
| ASAA and Templates | yes (outbox, manifest) | no | Same; no live run recorded |
| ASAA and Configuration, identity realm | yes (realm clients, Keycloak adapter) | no | ASAA tests use fakes; the realm is not recorded as started with ASAA against it |
| ASAA and Configuration, employee sync | no on `new` (paths ASAA does not serve); fix in open PR #39 | no | PR #39 is not merged; a dedicated reader client is needed (see below) |
| JARVIS and Portfolio | yes (gateway and consumer) | no | Each suite uses its own mock of the other side |
| Templates and Configuration | yes (SSO client, policy checks) | no | SSO is optional and tested against fakes |
| Portfolio to ASAA events, Templates to JARVIS, sign-in against the shared realm | yes | no | Optional and disabled by default |

## ASAA and JARVIS: implemented

| Side | Path | What it does |
|---|---|---|
| JARVIS producer | `src/integration/asaaEvents.ts` | Builds `asaa.event.v1` envelopes (`jarvis.task.completed`, `jarvis.task.failed`, `jarvis.security.device-revoked`, `jarvis.security.audit-integrity-failed`), encrypted outbox with retry and dead letter, POST to `/api/v1/integration/events`; inactive unless `ASAA_EVENTS_URL`, `ASAA_EVENTS_TOKEN` and `ASAA_ORG_ID` are all set |
| JARVIS manifest | `src/integration/serviceManifest.ts` | Serves the service manifest read by ASAA |
| ASAA consumer | `apps/ap-api/src/asaa_integration/events.py` | Ingest route `/api/v1/integration/events`: envelope validation, producer binding by token `azp`, severity policy, idempotency on (organization, envelope id) |
| ASAA consumer | `apps/ap-api/src/asaa_integration/ecosystem.py` | `GET /api/v1/operations/ecosystem` probes the `jarvis` and `jarvis-ai-gateway` services listed in `contracts/ecosystem/v1/ecosystem-registry.json` |
| ASAA alerts | `apps/ap-api/src/asaa_integration/alerts.py` | Raises notifications for critical events such as `jarvis.security.audit-integrity-failed` |
| JARVIS tests | `test/asaa_events.test.ts`, `test/asaa_events_client_credentials.test.ts`, `test/service_manifest.test.ts` | Producer behaviour |
| ASAA tests | `apps/ap-api/tests/test_integration_events.py`, `test_ecosystem_contract_consumers.py`, `test_ecosystem_status.py` | Ingest and contract consumption (PR 37) |

Gaps: no run of a real JARVIS against a real ASAA is recorded. Both sides are off unless configured. The producer comment cites `contracts/ecosystem/v1` while JARVIS holds its copy under `contracts/asaa-ecosystem/v1`; ASAA holds `contracts/ecosystem/v1`. The schema copies are compared by the organization governance report; see [event envelope schema copies](#event-envelope-schema-copies).

## ASAA and Templates: implemented

| Side | Path | What it does |
|---|---|---|
| Templates producer | `apps/api/src/modules/integration/events.ts` | Writes events to the `AsaaEventOutbox` table (`apps/api/prisma/schema.prisma`) and delivers them in the background; inactive unless `ASAA_EVENTS_URL`, `ASAA_ORG_ID` and credentials are set |
| Templates manifest | `apps/api/src/modules/integration/manifest.ts` | Service manifest |
| Templates config | `apps/api/src/config/env.ts` | `ASAA_EVENTS_*` settings, static token or client credentials |
| ASAA consumer | `apps/ap-api/src/asaa_integration/events.py`, `ecosystem.py` | Same ingest route and ecosystem probe; project `TEMPLATES` and type prefix `templates.` are accepted |
| Templates tests | `apps/api/test/asaa-events.test.ts`, `service-manifest.test.ts` | Producer and manifest |
| ASAA tests | `apps/ap-api/tests/test_integration_events.py`, `test_seed_ecosystem_projects.py` | Ingest and seeded project records |

Gaps: no live run; ASAA does not consume anything else from Templates and Templates does not read ASAA data.

## ASAA and Configuration: partial

Two separate links exist; one is complete on both sides and one is not.

| Link | Consumer | Implementation | Status |
|---|---|---|---|
| Shared identity realm | ASAA `apps/ap-api/src/asaa_identity/keycloak.py`, `apps/ap-api/src/asaa_ap/config.py` | Configuration `identity/realm/asaa-realm.json` defines clients `asaa-api`, `asaa-api-docs`, `asaa-portal` and `asaa-identity-sync` | implemented in code; ASAA tests use fakes (`tests/fake_keycloak.py`, `test_keycloak_provider.py`); live realm flow not recorded |
| Employees and departments read | Configuration `platform/server/asaa-client.mjs`, `platform/server/services/asaa-sync.mjs` (read-only GET of `/api/v1/employees` and `/api/v1/departments`) | ASAA serves `/api/v1/hr/employees` (`apps/ap-api/src/asaa_people/api.py`); no route at `/api/v1/employees` or `/api/v1/departments` was found among the routers under `apps/ap-api/src` | not implemented on the ASAA side; Configuration's client is disabled unless `ASAA_API_BASE_URL` and `ASAA_SERVICE_TOKEN` are set |

Gap to close: either ASAA adds the two read endpoints or Configuration's client is pointed at the paths ASAA serves.

Corrected consumer paths, in Configuration open PR #39 (`feat/asaa-client-real-api`, head `6a5527f`, base `new`, not merged): `platform/server/asaa-client.mjs` is repointed to ASAA `GET /api/v1/hr/employees` (paged, bare array), `GET /api/v1/hr/employees/{id}/employment-records` (the record in force supplies the department) and `GET /api/v1/administration/units?unit_type=Department` (a department is an organization unit). The permissions are `hr:employee:read` and `organization:structure:read`; ASAA has both routes on `new` (`apps/ap-api/src/asaa_people/api.py`, `apps/ap-api/src/asaa_governance/administration.py`). Until PR #39 is merged, the `new` branch of Configuration still calls the unserved paths and the status above stays partial. A dedicated ASAA reader client must be provisioned for the sync; creating one is an owner action.

## JARVIS and Portfolio: implemented

| Side | Path | What it does |
|---|---|---|
| Portfolio consumer | `src/lib/ai-provider.ts`, `src/routes/api/chat.ts`, `src/lib/ai-chat-errors.ts` | `resolveAiProvider` prefers JARVIS when `JARVIS_AI_URL` and `JARVIS_AI_KEY` (`jrv_` key format) are set, requires https for remote hosts, falls back to offline answers |
| JARVIS implementation | `src/gateway/siteAiGateway.ts`, `src/gateway/siteClientStore.ts`, `src/gateway/siteKeysCli.ts` | Separate listener exposing `GET /v1/health`, `GET /v1/models`, `POST /v1/chat/completions` with per-site Bearer keys; text generation only, no owner memory injected |
| Portfolio tests | `src/test/jarvis-mock-server.test.ts`, `src/test/chat-gateway-contract.test.ts`, `src/lib/ai-provider.test.ts` | Consumer against a mock gateway |
| JARVIS tests | `test/gateway_portfolio_contract.test.ts` (PR 107), `test/site_ai_gateway.test.ts`, `test/gateway_request_id.test.ts` | Gateway side of the contract |

Gaps: both suites test against their own mock of the other side; no run of Portfolio against a running JARVIS is recorded.

## Templates and Configuration: partial

| Link | Evidence | Status |
|---|---|---|
| Single sign-on through the shared realm | Templates `apps/api/src/modules/auth/oidc.ts`, `apps/api/src/modules/auth/sso.ts`, settings `TEMPLATES_OIDC_*` in `apps/api/src/config/env.ts`, test `apps/api/test/sso.test.ts`; Configuration `identity/realm/asaa-realm.json` defines clients `templates-web` and `templates-events` and the `templates-owner` / `templates-member` roles | implemented in code; optional, off unless configured; tested against fakes |
| Policy checks reading Templates | Configuration `checks/check-data-locality.mjs` reads Templates `apps/api/src/config/env.ts` for loopback defaults (`OLLAMA_URL`, `JARVIS_AI_URL`) | implemented; runs in Configuration CI when a Templates clone is present (unverified in CI) |
| Environment expectations | Configuration `environments/base.json` lists `"Templates": { "expect": [] }`: no OIDC issuer equality check for Templates, unlike ASAA, JARVIS and Portfolio | not implemented |
| Registry | `governance/registry/dependencies.json` `DEP-IDENTITY` listed consumers asaa, jarvis and portfolio, not templates | registry gap closed in this pull request (not yet merged): Templates is now a consumer with evidence `apps/api/src/modules/auth/oidc.ts` |
| Configuration endpoint platform (`platform/`, `agent/windows/`) and Templates | no reference in either direction | not required |

## Other integrations present in code

These are outside the five requested rows and are listed only because the code exists.

| Integration | Consumer | Implementation | Tests |
|---|---|---|---|
| Portfolio to ASAA events | ASAA `events.py` accepts `PORTFOLIO` | Portfolio `src/lib/asaa-events.ts`, `src/lib/service-manifest.ts` | Portfolio `src/test/asaa-events.test.ts`, `asaa-events-credentials.test.ts` |
| Templates to JARVIS mini-features | Templates `apps/api/src/integrations/jarvis.ts`, `apps/api/src/modules/ai/jarvis.ts` (disabled unless `JARVIS_FEATURES_ENABLED=true`) | JARVIS `/v1/chat/completions` gateway | Templates `apps/api/test/ai.test.ts` |
| JARVIS and Portfolio sign-in against the shared realm | JARVIS `src/identity/ssoOidc.ts`; Portfolio `src/lib/admin-sso.ts` | Configuration realm clients `jarvis-companion`, `portfolio-admin` | JARVIS `test/sso_oidc.test.ts`; Portfolio `src/test/admin-sso.test.ts` |

## Event envelope schema copies

The `asaa.event.v1` envelope schema exists in four repositories (found with `git grep` on each `origin/new`). The authoritative file is ASAA `contracts/ecosystem/v1/event-envelope.schema.json`: ASAA owns the ingest route and its tests validate against this file, and `governance/registry/contracts.json` (`event-envelope.v1`) names it canonical.

| Repository | Path | Bytes | Relation to the authoritative file |
|---|---|---|---|
| ASAA | `contracts/ecosystem/v1/event-envelope.schema.json` | 1850 | authoritative (sha256 prefix `ed51db32f86a61cc`) |
| JARVIS | `contracts/asaa-ecosystem/v1/event-envelope.schema.json` | 1850 | byte-identical |
| Portfolio | `contracts/asaa-ecosystem/v1/event-envelope.schema.json` | 1850 | byte-identical |
| Templates | `contracts/asaa-ecosystem/v1/event-envelope.schema.json` | 1894 | semantically identical, formatted differently |

The only differences in Templates are layout: the `source` property (pattern `^[a-z][a-z0-9-]{1,39}$`, description "Producing service id (same as service-manifest.service)") and the `subject` property (`maxLength` 200, description "Resource the event is about, producer-scoped id, e.g. generation/<uuid>") are written across several lines instead of one. Parsed JSON is deep-equal to the ASAA file, so no property, type, pattern, limit or required field differs. The organization governance report compares copies after parsing (`scripts/lib/contracts.mjs`), so formatting differences do not fail it. Which copy wins if they ever diverge: the ASAA file. Checked 2026-12-01; the sibling repositories do not themselves check that their copy matches ASAA.

## Registry cross-check

`governance/registry/dependencies.json` lists ten dependencies (see the [dependency register](../reports/DEPENDENCY_REGISTER.md)). Changes in this pull request, which is not merged: `DEP-IDENTITY` now includes Templates as a consumer, and `DEP-CONFIG-ASAA-SYNC` (provider asaa, consumer configuration, status planned) records Configuration reading ASAA employees and departments, pending Configuration open PR #39. The registry marks `DEP-EVENTS`, `DEP-AI-GATEWAY` and `DEP-JARVIS-TEMPLATES` as `active-in-code`, which matches the code presence recorded here.

## Related

- [Ecosystem architecture](ECOSYSTEM_ARCHITECTURE.md), [shared data architecture](SHARED_DATA_ARCHITECTURE.md) and the longer [integrations and dependencies](../docs/architecture/INTEGRATIONS_AND_DEPENDENCIES.md).
- Requirement-level progress for the integration dimension: [Project status](../reports/PROJECT_STATUS.md).
