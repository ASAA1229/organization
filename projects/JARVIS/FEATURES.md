# JARVIS Features

Evidence: `ASAA1229/JARVIS` `origin/new` at `9e28ac9` (2026-11-30). Status words: Merged (code on `new`, tests cited), Partial, Pending, NOT_YET_AVAILABLE. Nothing here is accepted or released; the repository README records NO-GO.

| Feature | Status | Evidence |
|---|---|---|
| Chat, planner and agents over Ollama | Merged | `src/core`, `src/ai/ollamaProvider.ts` |
| Multi-LLM providers, task routing, fallback, cost control, monitoring | Merged (PR 97) | `src/ai/`, `/api/llm/*` |
| Approvals, queues, bulk approval with undo | Merged (PR 103) | `src/approvals/` |
| Memory layers with encrypted storage and backup/migrate endpoints | Merged (PR 103) | `src/memory/layers/`, `src/storage/` |
| Advanced RAG (hybrid retrieval, chunking, adapters for local, Chroma, Milvus, Pinecone, Qdrant, Weaviate) | Merged (PR 104); external stores not exercised live | `src/rag/` |
| Language layer: auto-correct, terminology, JSON to English | Merged (PR 98) | `src/language/` |
| Trusted research engine, knowledge graph, approval-based learning | Merged (PR 99) | `src/research/`, `src/knowledge/` |
| JARVIS Studio: owner chat, Code view, training, model builder | Merged (PRs 89, 90, 95) | `src/studio/` |
| JARVIS Learn and VS Code extension | Merged (PRs 91, 94, 100); extension tests not in CI | `vscode-extension/` |
| Browser extension and Learn/Assist editions | Merged (PRs 96, 101) | `browser-extension/`, `src/browser/` |
| Site AI gateway for websites | Merged | `src/gateway/` |
| ASAA event producer and service manifest | Merged, disabled by default | `src/integration/` |
| Workflow DAG executor with approvals and checkpoints | Merged; crash/restart acceptance Pending | `src/workflows/` |
| Android companion | Partial: debug APK builds in CI; device acceptance Pending | `android-app/` |
| Windows desktop automation | Partial: adapter merged, mocked tests only; target-machine acceptance Pending | `src/adapters/` |
| macOS and Linux adapters | Partial: mocked runner, no hardware | `src/platform/` |
| Jenkins REST provider and local artifact repository | Merged (PR 106), disabled by default; live use NOT_YET_AVAILABLE | `ci/jenkins`, `src/release/` |
| iOS | Not implemented | none |
