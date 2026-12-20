# Project integrations register

## Purpose

For each cross-project integration, this register records what the registry says and what the code on each repository's `origin/new` shows. It records code presence and contract drift only. No integration has a recorded live cross-project run or owner acceptance.

Evidence base: registry on this branch, plus sibling clones fetched on 2026-12-19 (`origin/new` heads: Configuration `a4b61a6`, ASAA `e34aaf1`, JARVIS `922575a`, Templates `c69bfad`). Re-verify with `node scripts/governance.mjs contracts` and `git -C ..\<Repo> show origin/new:<path>`.

## Registered dependencies

The full table with owners and fallbacks is generated in [docs/registers/GENERATED_REGISTRY_TABLES.md](../docs/registers/GENERATED_REGISTRY_TABLES.md).

| Integration | Registry id and status | Code on `new` (2026-12-19) |
|---|---|---|
| Configuration policy gate to products | DEP-POLICY-GATE, active-in-code | Every product repository runs the shared `Organization gates` workflow |
| Configuration identity realm to products | DEP-IDENTITY, active-in-code | Realm clients listed in `governance/registry/identity.json`; sign-in is optional or disabled by default in the products |
| Products to ASAA events | DEP-EVENTS, active-in-code | Producers in JARVIS and Templates; ingestion in ASAA `apps/ap-api` |
| Service manifest | DEP-SERVICE-MANIFEST, active-in-code | Contract copies in JARVIS and Templates match ASAA |
| JARVIS mini-features to Templates | DEP-JARVIS-TEMPLATES, active-in-code | Client disabled by default (`JARVIS_FEATURES_ENABLED=false`) |
| ASAA employee and department sync to Configuration | DEP-CONFIG-ASAA-SYNC, planned | Configuration `platform/server/asaa-client.mjs` now calls `GET /api/v1/hr/employees`, `/api/v1/hr/employees/{id}/employment-records` and `/api/v1/administration/units`; ASAA `apps/ap-api` declares routers under `/api/v1/hr` and `/api/v1/administration`. The registry text still says the paths do not meet "until PR #39 is merged"; the registry entry needs an authorized update. No live run |
| Governance report | DEP-GOVERNANCE-REPORT, active-in-code | `node scripts/governance.mjs report` in this repository |
| CI artifacts | DEP-CI-ARTIFACTS, planned | No cross-project contract registered |
| Shared assets | DEP-SHARED-ASSETS, candidate | Nothing registered |

## Contract drift

`node scripts/governance.mjs contracts` reports no contract drift for the registered repositories: the JARVIS and Templates copies under `contracts/asaa-ecosystem/v1/` match the canonical files in ASAA `contracts/ecosystem/v1/`. (The three drift errors reported on 2026-12-19 were all in Portfolio, which was removed from the organisation on 2026-12-20.)

## Not registered

The `cloud` repository has no registry entry, so none of its integrations appear here.
