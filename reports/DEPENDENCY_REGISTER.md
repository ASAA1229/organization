# Dependency register

**Derived:** 2026-11-29 from [governance/registry/dependencies.json](../governance/registry/dependencies.json), [contracts.json](../governance/registry/contracts.json), [risks.json](../governance/registry/risks.json), [identity.json](../governance/registry/identity.json) and [shared-tooling.json](../governance/registry/shared-tooling.json). The registry is the source of truth; edit the JSON (through the governance tooling owner), not this file, then regenerate.  
**Status meanings:** `active-in-code` means the integration is evidenced by code in the listed files on `new`; `candidate` means no code or contract exists yet. Neither means tested, accepted or released.

## Dependencies

| ID | Provider | Consumers | Contract | Owner | Status | Fallback | Failure impact |
|---|---|---|---|---|---|---|---|
| DEP-POLICY-GATE | Configuration | ASAA, JARVIS, Templates, Portfolio | asaa.configuration.policy-report.v1 (checks/check-all.mjs --json) | project-owner | active-in-code | none | unapproved dependencies or data-locality violations reach project branches |
| DEP-IDENTITY | Configuration | ASAA, JARVIS, Portfolio | OIDC issuer http://127.0.0.1:8280/realms/asaa (identity/realm/asaa-realm.json) | architecture-security | active-in-code | none | single sign-on unavailable across products |
| DEP-EVENTS | ASAA | JARVIS, Templates, Portfolio | asaa.event.v1 envelope POSTed to /api/v1/integration/events (contracts/*/v1/event-envelope.schema.json) | architecture-security | active-in-code | applications keep their own audit store | ecosystem audit trail incomplete |
| DEP-SERVICE-MANIFEST | organization | ASAA, JARVIS, Templates, Portfolio | asaa.service-manifest v1 served at /.well-known/asaa-service | architecture-security | active-in-code | none | status aggregation cannot discover services |
| DEP-AI-GATEWAY | JARVIS | Portfolio | openai-chat-completions-subset (JARVIS /v1), optional and disabled by default | security-ai-owner | active-in-code | offline answers | AI introduction and chat fall back to offline answers |
| DEP-JARVIS-TEMPLATES | JARVIS | Templates | JARVIS mini-features (summarize, classify, review-assist) through a disabled-by-default client: GET /v1/health, POST /v1/chat/completions with the site key (JARVIS_FEATURES_ENABLED=false by default) | security-ai-owner | active-in-code | Templates works without JARVIS | AI-assisted template features unavailable |
| DEP-SHARED-ASSETS | organization | Portfolio, Templates | Storage, rights, access, retention for shared assets/media | unassigned | candidate | none | inconsistent asset rights and retention |
| DEP-CI-ARTIFACTS | organization | ASAA, JARVIS, Templates, Portfolio | Pipeline conventions, credentials, artifact provenance. Provider interfaces with mock implementations exist; live Jenkins/Nexus stay disabled until owner approval | unassigned | active-in-code | GitHub Actions only | artifact provenance not uniform |
| DEP-GOVERNANCE-REPORT | organization | Configuration, ASAA, JARVIS, Templates, Portfolio | asaa.governance.report.v1 (scripts/governance.mjs report --json) | project-owner | active-in-code | none | no aggregated health and risk view |

### Evidence per dependency

- **DEP-POLICY-GATE**: Configuration `checks/check-all.mjs`
- **DEP-IDENTITY**: Configuration `identity/realm/asaa-realm.json`; ASAA `apps/ap-api/src/asaa_identity/keycloak.py`; JARVIS `src/identity/ssoOidc.ts`; Portfolio `src/lib/oidc.ts`
- **DEP-EVENTS**: ASAA `contracts/ecosystem/v1/event-envelope.schema.json`; ASAA `apps/ap-api/src/asaa_integration/events.py`; JARVIS `src/integration/asaaEvents.ts`; Templates `apps/api/src/modules/integration/events.ts`; Portfolio `src/lib/asaa-events.ts`
- **DEP-SERVICE-MANIFEST**: ASAA `contracts/ecosystem/v1/service-manifest.schema.json`; ASAA `apps/ap-api/src/asaa_integration/manifest.py`; JARVIS `src/integration/serviceManifest.ts`; Templates `apps/api/src/modules/integration/manifest.ts`; Portfolio `src/lib/service-manifest.ts`
- **DEP-AI-GATEWAY**: Portfolio `src/lib/ai-provider.ts`
- **DEP-JARVIS-TEMPLATES**: Templates `apps/api/src/integrations/jarvis.ts`
- **DEP-SHARED-ASSETS**: no code evidence (candidate)
- **DEP-CI-ARTIFACTS**: JARVIS `src/release/releasePipeline.ts`; Templates `apps/api/src/modules/connectors/connectors.ts`
- **DEP-GOVERNANCE-REPORT**: organization `scripts/governance.mjs`

## Contracts

| Contract | Provider | Canonical file | Copies in |
|---|---|---|---|
| ecosystem-registry.v1 | ASAA | ASAA `contracts/ecosystem/v1/ecosystem-registry.json` | JARVIS, Templates, Portfolio |
| event-envelope.v1 | ASAA | ASAA `contracts/ecosystem/v1/event-envelope.schema.json` | JARVIS, Templates, Portfolio |
| service-manifest.v1 | ASAA | ASAA `contracts/ecosystem/v1/service-manifest.schema.json` | JARVIS, Templates, Portfolio |
| ai-gateway.v1 | JARVIS | JARVIS `src/gateway/siteAiGateway.ts` | none |
| correlation-header.v1 | ASAA | ASAA `contracts/ecosystem/v1/ecosystem-registry.json` | implemented in ASAA, JARVIS, Templates, Portfolio |
| configuration-policy-report.v1 | Configuration | Configuration `checks/check-all.mjs` | none |
| configuration-environment.v1 | Configuration | Configuration `policy/schemas/environment.schema.json` | none |
| governance-report.v1 | organization | organization `scripts/lib/report.mjs` | none |
| oidc-issuer | Configuration | Configuration `environments/base.json` | none |

The shared schemas (`ecosystem-registry.v1`, `event-envelope.v1`, `service-manifest.v1`) are canonical in ASAA under `contracts/ecosystem/v1/` and copied into the other three products under `contracts/asaa-ecosystem/v1/`. `node scripts/governance.mjs contracts` reports presence and copy drift.

## Identity clients (realm `asaa`)

| Client | Project | Kind | Project setting that names it |
|---|---|---|---|
| asaa-portal | ASAA | user-login | `.env.example` key `VITE_OIDC_CLIENT_ID` |
| asaa-api-docs | ASAA | user-login | `apps/ap-api/.env.example` key `ASAA_AP_DOCS_OIDC_CLIENT_ID` |
| asaa-api | ASAA | api-audience | `apps/ap-api/.env.example` key `ASAA_AP_JWT_AUDIENCE` |
| asaa-identity-sync | ASAA | service-account | `apps/ap-api/.env.example` key `ASAA_IDENTITY_KEYCLOAK_CLIENT_ID` |
| jarvis-companion | JARVIS | user-login | `.env.example` key `JARVIS_OIDC_CLIENT_ID` |
| jarvis-events | JARVIS | service-account | `.env.example` key `ASAA_EVENTS_CLIENT_ID` |
| templates-web | Templates | user-login | `apps/api/.env.example` key `TEMPLATES_OIDC_CLIENT_ID` |
| templates-events | Templates | service-account | `apps/api/.env.example` key `ASAA_EVENTS_CLIENT_ID` |
| portfolio-admin | Portfolio | user-login | `.env.example` key `PORTFOLIO_OIDC_CLIENT_ID` |
| portfolio-events | Portfolio | service-account | `.env.example` key `ASAA_EVENTS_CLIENT_ID` |

## Shared release tooling copies

Scripts copied between repositories and diverged into project-specific variants. Whether to consolidate them is an open owner and architecture decision (`consolidationDecision` is null).

| Tool | Path | Present in |
|---|---|---|
| sbom-verify | `scripts/sbom-verify.mjs` | ASAA, JARVIS, Templates, Portfolio |
| artifact-integrity | `scripts/artifact-integrity.mjs` | JARVIS, Portfolio |
| customer-release-verifier | `scripts/customer-release-verifier.mjs` | JARVIS, Portfolio |
| release-index | `scripts/release-index.mjs` | JARVIS, Portfolio |
| release-disposition | `scripts/release-disposition.mjs` | JARVIS, Portfolio |
| policy-signature | `scripts/policy-signature.mjs` | JARVIS, Portfolio |
| on-site-change-detection | `scripts/on-site-change-detection.mjs` | JARVIS, Portfolio |
| check-package-manager | `scripts/check-package-manager.mjs` | Templates, Portfolio |

## Risks linked to dependencies

The organization risk register is in the registry; scoring, dates and most mitigations are not yet filled in (probability and impact are null for every risk), so no risk score is stated here.

| Risk | Description | Category | Owner | Status | Related dependencies |
|---|---|---|---|---|---|
| ORG-R01 | Requirements are broad but not fully normalized or traceable | requirements | To assign | open | none |
| ORG-R02 | Project scope boundaries are ambiguous, especially ASAA enterprise platform vs broader operations vision | scope | organization-owner | open | none |
| ORG-R03 | Status may be overstated without current evidence | governance | project-owner | open | none |
| ORG-R04 | Branch protection may exist only as written policy | change-control | repository-admin | open | none |
| ORG-R05 | Shared capabilities may create coupling or data leakage | architecture-security | architecture-security | open | DEP-IDENTITY, DEP-EVENTS, DEP-AI-GATEWAY, DEP-SHARED-ASSETS |
| ORG-R06 | Zero-cost constraint may conflict with hosting/provider requirements | cost | organization-owner | open | none |
| ORG-R07 | AI integrations may expose private data or incur usage cost | ai-privacy | security-ai-owner | open | DEP-AI-GATEWAY, DEP-JARVIS-TEMPLATES |
| ORG-R08 | Insufficient UAT/operational evidence | quality | project-owner | open | none |
| ORG-R09 | Backup/recovery targets are undefined | operations | operations-data-owner | open | none |
| ORG-R10 | Named owners and delegation are incomplete | governance | organization-owner | open | none |

## Integration order and cycles

Run `node scripts/governance.mjs graph` (JSON, or `--format dot`) for the project dependency graph and integration order, and `node scripts/governance.mjs risks` for dependency readiness and cycle detection.
