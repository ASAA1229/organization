# Ecosystem architecture

## Purpose

How the registered ASAA1229 repositories relate to each other, as recorded in `governance/registry/` (`projects.json`, `dependencies.json`, `contracts.json`). `node scripts/governance.mjs graph --format dot` renders the same graph.

## Building blocks

- **Shared foundations.** Configuration provides policy checks, dependency approval, data-locality rules, environment profiles and the Keycloak identity realm. organization provides the registry, the governance report and change control.
- **Products.** ASAA (enterprise platform and the ecosystem event sink), JARVIS (assistant and the AI gateway), Templates (template platform), Portfolio (profiles and publishing).
- **Not registered.** The `cloud` repository is outside the graph until it is added to `projects.json`.

## Provider and consumer map

| Provider | Provides | Consumers | Registry status |
|---|---|---|---|
| Configuration | Policy gate report (`checks/check-all.mjs --json`) | ASAA, JARVIS, Templates, Portfolio | active-in-code |
| Configuration | OIDC issuer (realm `asaa`, `identity/realm/asaa-realm.json`) | ASAA, JARVIS, Portfolio, Templates | active-in-code |
| ASAA | `asaa.event.v1` event ingestion at `/api/v1/integration/events` | JARVIS, Templates, Portfolio | active-in-code |
| organization | Service manifest and ecosystem registry contracts (`/.well-known/asaa-service`) | ASAA, JARVIS, Templates, Portfolio | active-in-code |
| JARVIS | OpenAI-compatible gateway subset (`/v1`), disabled by default | Portfolio, Templates | active-in-code |
| organization | Governance report (`asaa.governance.report.v1`) | all registered repositories | active-in-code |
| ASAA | Employee and department read API for Configuration | Configuration | planned |
| organization | CI artifact conventions | ASAA, JARVIS, Templates, Portfolio | planned |
| organization | Shared assets and media rules | Portfolio, Templates | candidate |

`active-in-code` means code exists on both sides; it does not mean the integration was run live or accepted. Detail per integration: [project integrations](PROJECT_INTEGRATIONS.md). Data ownership: [shared data architecture](SHARED_DATA_ARCHITECTURE.md).

## Contracts

`contracts.json` registers nine contracts: `ecosystem-registry.v1`, `event-envelope.v1`, `service-manifest.v1`, `correlation-header.v1` (canonical in ASAA), `ai-gateway.v1` (JARVIS), `configuration-policy-report.v1`, `configuration-environment.v1`, `oidc-issuer` (Configuration) and `governance-report.v1` (organization). `node scripts/governance.mjs contracts` checks that each canonical file exists and that copies match it.
