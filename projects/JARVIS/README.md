# JARVIS — Profile

Evidence base: `ASAA1229/JARVIS` `origin/new` at `9e28ac9` (2026-11-30).

## Purpose

A local-first personal AI operating assistant: chat and agents, voice and HUD, guarded desktop automation, workflows, encrypted memory and learning, an Android companion and owner tooling. It is not an unrestricted remote-control tool.

## Status by dimension

| Dimension | State |
|---|---|
| Development | Merged to `new` since the 2026-11-20 evidence: JARVIS Studio (owner chat, Code view, training), VS Code extension (Learn, chat, slash commands, agent mode), browser extension and Learn/Assist editions, trusted research engine and knowledge graph, language layer, advanced RAG, memory layers, approval queues, multi-LLM routing, Jenkins REST provider (disabled by default) with a local artifact repository, Portfolio chat contract test and two-phone revocation tests |
| Testing | Repository test suite only; fresh-clone result in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md); no physical device or voice acceptance |
| DevOps | `JARVIS CI` succeeded on `new` (latest completed run in the generated CI table in [Project status](../../reports/PROJECT_STATUS.md)); live Jenkins and artifact integration not enabled |
| Release | Not release-ready; owner acceptance not recorded |

## Functionality by capability

| Capability | Evidence on `new` | Verification |
|---|---|---|
| Chat, planner, agents over Ollama | `src/core`, `src/ai/ollamaProvider.ts` | Tests in CI |
| Multi-LLM providers, routing, fallback, cost control, metrics (PR 97) | `src/ai/providerRouter.ts`, `llmOrchestrator.ts`, `/api/llm/*` | `test/provider_router.test.ts`, `llm_routing.test.ts` |
| Approvals: scoped, queues, bulk with undo (PR 103) | `src/approvals/`, `src/server/approvalRoutes.ts` | `test/approval_lifecycle.test.ts`, `bulk_approval.test.ts` |
| Memory layers and encrypted storage (PR 103) | `src/memory/layers/`, `src/storage/` | `test/memory_layers.test.ts`, `storage_repository.test.ts` |
| Advanced RAG: hybrid retrieval, token chunking, vector-store adapters, unified index (PR 104) | `src/rag/` | `test/rag_core.test.ts`, `rag_stores.test.ts`; external stores not run live |
| Language layer (PR 98) | `src/language/` | `test/language_*.test.ts` |
| Trusted research engine, knowledge graph, approval-based learning (PR 99) | `src/research/`, `src/knowledge/` | `test/research_engine.test.ts`, `knowledge_graph.test.ts` |
| Studio: owner chat, Code view, training, model builder (PRs 89, 90, 95) | `src/studio/`, `src/server/studioRoutes.ts` | `test/studio.test.ts` |
| VS Code extension (PRs 91, 100) | `vscode-extension/`, `src/ide/` | extension tests exist but are not run by CI |
| Browser extension and editions (PRs 96, 101) | `browser-extension/`, `src/browser/` | `test/browser_api.test.ts`, `browser_extension.test.ts` |
| Voice and HUD, consent-aware | `src/voice/`, `src/studio/` | tests in CI; no device acceptance |
| Desktop automation adapters | `src/adapters/`, `src/platform/` | mocked runners only |
| Android companion | `android-app/`, `src/android/` | debug APK built in CI; no device run |
| Site AI gateway | `src/gateway/siteAiGateway.ts` | `test/site_ai_gateway.test.ts`, `gateway_portfolio_contract.test.ts` |

## Modules

| Path | Responsibility |
|---|---|
| `src/` | Node.js 24 / TypeScript modular monolith core: `server`, `gateway`, `ai`, `approvals`, `rag`, `memory` (with `layers`), `knowledge`, `research`, `language`, `studio`, `ide`, `browser`, `workspace`, `workflows`, `voice`, `companion`, `storage`, `integration`, `release` |
| `android-app/` | Native Android companion |
| `browser-extension/`, `vscode-extension/` | Browser extension (Learn and Assist editions) and JARVIS for VS Code |
| `contracts/`, `schemas/` | Interface contracts and schemas, including ecosystem copies |
| `scripts/`, `test/`, `tests/`, `perf/` | Tooling, tests, soak and eval |
| `deploy/`, `ci/`, `Jenkinsfile` | Delivery assets |

## APIs and integrations

- Main server (loopback, default `http://127.0.0.1:3000/`): HUD plus owner and device API under `/api/` (`approvals`, `llm`, `rag`, `research`, `knowledge`, `memory-layers`, `language`, `studio`, `workspace`, `browser`, `ide`, `learning`, `workflows`, `plugins`, `capabilities`, `enrollment`, `devices`, `android`, `documents`, `audit`).
- Site AI gateway (separate listener, OpenAI-compatible subset): `GET /v1/health`, `GET /v1/models`, `POST /v1/chat/completions` with per-site Bearer keys; text generation only. Used by Portfolio and optionally Templates.
- ASAA events: `src/integration/asaaEvents.ts` posts `asaa.event.v1` events to ASAA `/api/v1/integration/events`; inactive unless `ASAA_EVENTS_URL`, `ASAA_EVENTS_TOKEN` and `ASAA_ORG_ID` are set. Manifest in `src/integration/serviceManifest.ts`. Per-integration status: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md).
- Models: Ollama (`llama3.2:latest`) by default; multi-LLM provider router with task routing, fallback, cost control and metrics (`src/ai/`, `/api/llm/*`).

## Database and storage

- Records (memory layers, approvals, batches, learning events) are stored in SQLite through Node's built-in `node:sqlite` (`src/storage/sqliteRepository.ts`); each record body is AES-256-GCM encrypted JSON. PostgreSQL, MySQL and SQL Server backends are declared but not implemented: opening one fails with `driver_not_approved` until the owner approves a driver.
- Other personal data uses encrypted JSON files (`src/memory/encryptedJsonFile.ts`). RAG vectors use a local store by default; adapters for Chroma, Milvus, Pinecone, Qdrant and Weaviate exist in `src/rag/stores/` and have not been exercised against live services.
- Tests snapshot and verify the data directory (`scripts/check-data-dir.mjs`); do not run them against a folder holding real personal data.

## Setup

```powershell setup repo=JARVIS
npm install
npm run build
npm run lint
npm test
```

Also needed to run: Node 24, Ollama with `llama3.2:latest`, and a `.env` created from `.env.example` plus `node scripts/configure-owner-token.mjs`. Then `npm start`. More: [JARVIS setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#jarvis).

## Testing

- `npm test`: about 140 test files under `test/` plus `scripts/on-site-change-detection.test.mjs`; `npm run test:browser` (browser smoke); Python tests in `tests/` (release workflow, bundles, compatibility, environment snapshot).
- Not run by CI: `vscode-extension/test` and the extension build.
- CI (`JARVIS CI` on `new`): SBOM generation and verification, `npm audit`, lint, build, tests, browser smoke, Python tests and a debug Android APK build.
- No physical Windows voice/automation run and no Android two-phone run is recorded.

## Known limitations

- Desktop automation: Windows is the primary adapter; macOS and Linux adapters are verified with mocks only; iOS is not implemented.
- Live Jenkins and artifact lifecycle are disabled by default (NOT_YET_AVAILABLE); Nexus is paused.
- External vector-store and SQL backends are declared, not accepted; learning-quality thresholds on owner-labelled data and crash/restart acceptance of the workflow DAG are outstanding.
- The repository README states NOT ACCEPTED / NO-GO; no owner acceptance is recorded.

## Exclusions

Source presence is not release readiness. Payment functions are excluded, the wake-phrase and voice consent rules apply, and cloud audio is not used (organization project rules). macOS and Linux desktop adapters sit behind a fail-closed contract. Live CI/artifact providers stay disabled without owner approval.

## Status

Baseline 76 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [JARVIS setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#jarvis).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 61 percent complete, a voice assistant UI with web and desktop components, and events consumed by Portfolio and ASAA. Those statements had no cited evidence and are superseded by this page.

## Current monitoring — 2026-12-02

**Weighted epic progress: 65.0%.** JARVIS CI passed on new head `f5e26a6a` (46727054347), while Organization gates failed on that SHA and on dev (46727055043, 46727175562). Physical Windows voice and two Android-device acceptance remain outstanding. Release remains NO-GO. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
