# Dependency Register

## Purpose

Cross-project dependencies recorded in [governance/registry/dependencies.json](../governance/registry/dependencies.json), with the status the registry holds today. Whether each consumer and implementation exists in code is recorded, with file paths, in the [project integration register](../architecture/PROJECT_INTEGRATIONS.md). Risks are in the [risk and dependency register](RISK_AND_DEPENDENCY_REGISTER.md); the task-level view is [docs/registers/GENERATED_REGISTRY_TABLES.md](../docs/registers/GENERATED_REGISTRY_TABLES.md).

## Registered dependencies

| ID | Provider | Consumers | Registry status | Contract | Failure impact |
|---|---|---|---|---|---|
| DEP-POLICY-GATE | configuration | asaa, jarvis, templates, portfolio | active-in-code | asaa.configuration.policy-report.v1 (checks/check-all.mjs --json) | unapproved dependencies or data-locality violations reach project branches |
| DEP-IDENTITY | configuration | asaa, jarvis, portfolio, templates | active-in-code | OIDC issuer `http://127.0.0.1:8280/realms/asaa` (identity/realm/asaa-realm.json) | single sign-on unavailable across products |
| DEP-EVENTS | asaa | jarvis, templates, portfolio | active-in-code | asaa.event.v1 envelope POSTed to /api/v1/integration/events (contracts/*/v1/event-envelope.schema.json) | ecosystem audit trail incomplete |
| DEP-SERVICE-MANIFEST | organization | asaa, jarvis, templates, portfolio | active-in-code | asaa.service-manifest v1 served at /.well-known/asaa-service | status aggregation cannot discover services |
| DEP-AI-GATEWAY | jarvis | portfolio | active-in-code | openai-chat-completions-subset (JARVIS /v1), optional and disabled by default | AI introduction and chat fall back to offline answers |
| DEP-JARVIS-TEMPLATES | jarvis | templates | active-in-code | JARVIS mini-features (summarize, classify, review-assist) through a disabled-by-default client: GET /v1/health, POST /v1/chat/completions with the site key (JARVIS_FEATURES_ENABLED=false by default) | AI-assisted template features unavailable |
| DEP-CONFIG-ASAA-SYNC | asaa | configuration | planned | Read-only employee and department sync: Configuration calls ASAA paths that ASAA on `new` does not serve; Configuration open PR #39 repoints the client to `/api/v1/hr/employees`, `/api/v1/hr/employees/{id}/employment-records` and `/api/v1/administration/units` (permissions `hr:employee:read`, `organization:structure:read`); no contract registered, no live run | employee and department records are not synchronized into the Configuration endpoint platform |
| DEP-SHARED-ASSETS | organization | portfolio, templates | candidate | Storage, rights, access, retention for shared assets/media | inconsistent asset rights and retention |
| DEP-CI-ARTIFACTS | organization | asaa, jarvis, templates, portfolio | planned | Pipeline conventions, credentials, artifact provenance. Provider interfaces with mock implementations exist; live Jenkins/Nexus stay disabled until owner approval. Status planned (2026-11-30): no cross-project contract is defined yet; mock provider interfaces exist per the evidence paths but are not a registered contract | artifact provenance not uniform |
| DEP-GOVERNANCE-REPORT | organization | configuration, asaa, jarvis, templates, portfolio | active-in-code | asaa.governance.report.v1 (scripts/governance.mjs report --json) | no aggregated health and risk view |

## Notes

- Registry status is a statement about code presence, not acceptance. Acceptance needs owner sign-off ([lifecycle states](../docs/engineering/ENGINEERING_STANDARDS.md)).
- Templates reads its identity settings from the same realm (client `templates-web`). It is listed as a consumer of DEP-IDENTITY from this pull request (not merged); before it, the registry omitted it and the integration register recorded the gap.
- DEP-CONFIG-ASAA-SYNC is `planned`, not `active-in-code`: the consumer exists in Configuration but calls paths ASAA does not serve until Configuration open PR #39 is merged.
- Owners: DEP-SHARED-ASSETS, DEP-CI-ARTIFACTS and DEP-CONFIG-ASAA-SYNC have no owner in any record; see [owner assignment status](RISK_AND_DEPENDENCY_REGISTER.md#owner-assignment-status).
- To change a dependency, edit the registry JSON, run `npm run validate` and regenerate the tables with `npm run register:generate`.
