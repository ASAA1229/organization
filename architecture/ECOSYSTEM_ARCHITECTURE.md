# Ecosystem architecture

**Status:** principles are baseline; the runtime topology below is verified against the repositories' `new` branches (2026-11-29). Open architecture decisions are listed at the end.

## 1. Intent

Build a coherent ecosystem without a monolith or a shared runtime. Each product stays independently understandable, buildable and deployable. Shared capabilities appear only where reuse creates clear value and ownership is defined. There is **no shared API gateway, no message broker and no shared application database** in the current implementation; earlier planning drafts that mentioned a Kafka or Redis event bus and a unified gateway were never implemented and have been removed.

## 2. Runtime topology (local)

Everything runs on the owner's machine, bound to loopback. Ports come from the ecosystem registry in ASAA (`contracts/ecosystem/v1/ecosystem-registry.json`) and each repository's run commands.

```mermaid
flowchart LR
  subgraph Config[Configuration]
    KC[Keycloak realm asaa<br/>127.0.0.1:8280]
    POL[Policy checks<br/>checks/check-all.mjs]
  end
  subgraph ASAA
    AW[Web client :5173]
    AA[FastAPI :8001<br/>events ingest]
  end
  subgraph JARVIS
    JC[Core + HUD + Studio :3000]
    JG[Site AI gateway :3100]
  end
  subgraph Templates
    TW[Web :5000]
    TA[API :4000]
  end
  PF[Portfolio<br/>Workers-style app]
  ORG[organization<br/>governance scripts]

  AW --> AA
  AW -. OIDC .-> KC
  AA -. OIDC verify / identity sync .-> KC
  JC -. OIDC .-> KC
  TA -. OIDC .-> KC
  PF -. OIDC admin .-> KC
  JC -- asaa.event.v1 --> AA
  TA -- asaa.event.v1 --> AA
  PF -- asaa.event.v1 --> AA
  PF -. optional AI .-> JG
  TA -. optional AI .-> JG
  POL --> ORG
  ORG -. reads git refs .-> ASAA
```

Local-production style deployments (`deploy/local-prod` in ASAA, Templates and Portfolio's `npm run local:*`) use the 8100 to 8300 range recorded in the registry: ASAA portal 8100 and API 8101, Templates web 8200 and API 8201, Portfolio 8300. JARVIS and the Portfolio development port are not fixed by the registry (Portfolio prints its dev URL when started).

## 3. Shared capabilities that exist today

| Capability | Provider | How it works | Status |
|---|---|---|---|
| Identity | Configuration | Keycloak 26 in Docker on `127.0.0.1:8280`, realm `asaa`, OIDC; one client per product login plus service accounts for events | Active in code; production acceptance not established |
| Event audit trail | ASAA | `asaa.event.v1` envelopes POSTed to `/api/v1/integration/events`, idempotent on `id` | Active in code |
| Service discovery | Each product | Manifest at `/.well-known/asaa-service` (`asaa.service-manifest` v1) | Active in code |
| Correlation | Each product | `X-Request-ID` accepted or generated and echoed | Implemented in all four products |
| AI gateway | JARVIS | OpenAI chat-completions subset under `/v1`, site-key protected, optional, disabled by default | Active in code |
| Policy gate | Configuration | `checks/check-all.mjs --json` emits `asaa.configuration.policy-report.v1` | Active in code |
| Governance report | organization | `scripts/governance.mjs report` emits `asaa.governance.report.v1` | Active in code |
| CI and artifacts | Per project | Jenkinsfile and GitHub Actions; live Jenkins/Nexus interfaces with mocks, Nexus paused | Candidate contract (owner undecided) |

Details of each contract, with files, are in [PROJECT_INTEGRATIONS.md](PROJECT_INTEGRATIONS.md).

## 4. Capability map (planning)

| Capability | Likely consumers | Key design question |
|---|---|---|
| Identity and authentication | ASAA, Portfolio, Templates, JARVIS | Which identities are shared and which stay device or product-local? |
| Authorization | All | Common vocabulary versus project-specific permission models |
| Security and privacy | All | Common minimum controls, local risk assessment |
| Audit and evidence | All | Event schema, retention, access |
| APIs and events | Cross-project | Versioning, ownership, retries, idempotency |
| Notifications | ASAA, JARVIS, Templates | Preferences, delivery, privacy |
| Assets and media | Portfolio, Templates, ASAA | Storage, lifecycle, rights, access (`DEP-SHARED-ASSETS` is a candidate only) |
| AI governance | JARVIS, Portfolio, Templates, ASAA | Provider policy, data controls, cost, human approval |
| CI/CD and artifacts | All | Shared standards versus separate credentials and pipelines |
| Observability | All | Common metadata, privacy, retention |
| Backup and recovery | Data-owning systems | RPO and RTO, restore tests, owner |

These are candidate shared capabilities, not a decision to centralize everything.

## 5. Design principles

- Modular boundaries and explicit ownership.
- Least-privilege service and user identities; no implicit trust between projects.
- Versioned APIs and event contracts; idempotent integrations with bounded retries.
- Separate secrets, environments and production access.
- Data stays owned by the system that creates and governs it; no duplicated master records.
- Asynchronous integration where synchronous coupling is not justified.
- Human approval for high-impact or irreversible automation.
- Observability, recovery and graceful degradation: every optional integration has a fallback (see the dependency register).

## 6. Integration contract checklist

For each integration document: provider and consumer; purpose and owner; data and classification; schema and version; authentication and authorization; consent and approval; retry, timeout, idempotency, errors; rate and cost limits; audit and monitoring; retention and deletion; test strategy and compatibility; disablement and exit plan.

## 7. Open architecture decisions

- The canonical identity approach (the `identity` registry notes it as still open) and whether SSO providers beyond the local realm are enabled.
- Event transport beyond direct HTTP POST, secrets management, observability stack and artifact registry (Nexus is paused).
- Owner, classification, retention and correction or deletion workflow for most data domains (see [SHARED_DATA_ARCHITECTURE.md](SHARED_DATA_ARCHITECTURE.md)).
- Whether to consolidate the copied release and supply-chain scripts into one shared tool.
- Ownership of shared assets and CI artifact conventions (`DEP-SHARED-ASSETS`, `DEP-CI-ARTIFACTS`).
- The ASAA product boundary for the wider organizational-operations vision.

The zero-cost default applies: no paid infrastructure is selected without owner approval.
