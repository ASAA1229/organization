# Dependency register

## Purpose

Cross-project dependencies recorded in `governance/registry/dependencies.json`. The complete table (provider, consumers, status, owner, contracts, fallback) is generated from the registry in [docs/registers/GENERATED_REGISTRY_TABLES.md](../docs/registers/GENERATED_REGISTRY_TABLES.md); what the code shows for each one is in the [project integrations register](../architecture/PROJECT_INTEGRATIONS.md).

## Summary (registry, 2026-12-19)

| Status | Dependencies |
|---|---|
| active-in-code | DEP-POLICY-GATE, DEP-IDENTITY, DEP-EVENTS, DEP-SERVICE-MANIFEST, DEP-AI-GATEWAY, DEP-JARVIS-TEMPLATES, DEP-GOVERNANCE-REPORT |
| planned | DEP-CONFIG-ASAA-SYNC, DEP-CI-ARTIFACTS |
| candidate | DEP-SHARED-ASSETS |

## Notes

- Registry status is a statement about code presence, not acceptance.
- DEP-CONFIG-ASAA-SYNC, DEP-CI-ARTIFACTS and DEP-SHARED-ASSETS have no owner in the registry.
- DEP-CONFIG-ASAA-SYNC: the registry text predates the Configuration change that repointed the client to ASAA's `/api/v1/hr` and `/api/v1/administration` paths; see the [integrations register](../architecture/PROJECT_INTEGRATIONS.md#registered-dependencies). Its status stays `planned` until the registry is updated by pull request.
- Risks linked to dependencies: `governance/registry/risks.json`, printed by `node scripts/governance.mjs risks`.
- To change a dependency, edit the registry JSON, run `npm run validate` and regenerate the tables with `npm run register:generate`.
