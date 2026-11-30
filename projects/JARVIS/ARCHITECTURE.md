# JARVIS Architecture

Evidence base: `ASAA1229/JARVIS` `origin/new` at `9e28ac9` (2026-11-30); read from `package.json`, `src/` and the repository README. This page replaces an earlier description (Python/FastAPI, React, Kafka) that no file on `new` supports.

## Shape

Node.js 24 / TypeScript modular monolith (`package.json`, `tsconfig.json`), run with `tsx`; main server in `src/server/server.ts`, bound to loopback. No Python service and no message broker exist in `src/`.

```text
HUD / Studio (src/studio, browser) ------\
VS Code extension (vscode-extension) -----+--> main server (src/server) --> policy gateway + approvals --> adapters (Windows primary)
Browser extension (browser-extension) ---/            |
Android companion (android-app) ----------------------+--> planner, workflows (DAG), scheduler
                                                      +--> AI layer: provider router --> Ollama (default) or configured providers
                                                      +--> memory layers, RAG, knowledge graph, research engine, language layer
                                                      +--> storage: encrypted SQLite repository + encrypted JSON files
Websites --> site AI gateway (separate listener, OpenAI-compatible /v1, per-site keys, text only)
Main server --> ASAA event outbox (disabled unless configured) --> ASAA /api/v1/integration/events
```

## Layers

| Layer | Path | Notes |
|---|---|---|
| Server and routes | `src/server` | Route modules per area (approvals, browser, ide, knowledge, language, learning, memory layers, models, owner panels, rag, research, studio, workspace) |
| AI providers | `src/ai` | Ollama provider, provider router with circuit breaker, cost catalog, metrics |
| Memory and retrieval | `src/memory`, `src/rag`, `src/knowledge`, `src/research` | Layers, hybrid retrieval, vector-store adapters, graph, source-scored research |
| Policy and approvals | `src/policy`, `src/approvals`, `src/capabilities` | Fail-closed gateway; approvals queued and auditable |
| Storage | `src/storage`, `src/memory/encryptedJsonFile.ts` | `node:sqlite` with AES-256-GCM record bodies; external SQL backends declared, not implemented |
| Surfaces | `src/studio`, `src/ide`, `src/browser`, `src/companion`, `src/voice` | Owner and device facing |
| Integration | `src/integration`, `src/gateway`, `contracts/asaa-ecosystem` | ASAA events, service manifest, site gateway |
| Release | `src/release`, `schemas`, `deploy/local` | Provenance, SBOM, bundle signing, local install |

Boundaries: payment functions are excluded, cloud audio is not used, and the site gateway cannot reach device APIs, planner, personal memory, tools or desktop adapters. See the [JARVIS profile](README.md) and the [integration register](../../architecture/PROJECT_INTEGRATIONS.md).
