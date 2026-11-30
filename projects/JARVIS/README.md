# JARVIS project profile

| | |
|---|---|
| Repository | [ASAA1229/JARVIS](https://github.com/ASAA1229/JARVIS) (local folder `JARVIS`) |
| Kind and classification | Product, Professional |
| Stack | TypeScript on Node.js 24 (modular monolith), Ollama for local models, browser HUD and Studio, Android companion (Gradle project), VS Code extension, browser extension |
| Release decision (product repository) | **NOT ACCEPTED / NO-GO**. Authoritative record: `docs/PROJECT_STATUS.md` and `docs/RELEASE_READINESS.md` in the JARVIS repository |
| Facts verified against | `origin/new`, 2026-11-29 |

## 1. Objectives

A local-first personal AI operating assistant: conversational AI, voice, a desktop HUD, guarded application control, multi-step workflows, encrypted personal memory and separately enrolled companion devices, evolving toward a cross-platform personal AI operating system. It is not an unrestricted remote-control tool: capabilities depend on the operating system, available APIs, permissions and owner authorization.

## 2. Scope and exclusions

**In scope:** chat and agents (Ollama with `llama3.2:latest` by default, versioned prompts, replaceable providers); voice and HUD (text, push-to-talk, consent-aware lifecycle, optional local wake word, speech recognition and Piper output); desktop automation on the Windows host adapter; tasks and workflows with approvals, checkpoints and cancellation; memory and learning (bounded context, encrypted long-term memory, owner-reviewed learning candidates); companion devices; owner tools (data-only plugins, versioned workflows, developer-assistant drafts, an isolated website AI gateway); release integrity (provenance, SHA-256 inventories, offline customer verification).

**Constraints recorded as requirements:** wake phrase "Hey Jarvis"; hybrid local/cloud with zero ongoing cost by default; no continuous cloud audio upload; per-device sessions; QR pairing plus authenticator; high autonomy with approval gates; **payment apps are excluded from automation**; preserve existing implementation and continue incrementally.

**Not implemented or not accepted:** iOS is not implemented. macOS and Linux desktop adapters exist behind a fail-closed contract but are implemented-not-tested (mocked runner, no hardware). Android build and two-phone acceptance, target-Windows voice and automation acceptance, and exact-head release validation need separate evidence. Source presence is not release readiness.

## 3. Functionalities, modules and features

Source modules under `src/`: `core`, `server`, `conversation`, `ai`, `planner`, `workflows`, `scheduler`, `capabilities`, `policy`, `audit`, `crypto`, `stores`, `memory`, `learning`, `evaluation`, `voice`, `platform`, `adapters`, `android`, `companion`, `peers`, `sync`, `browser`, `developer`, `workspace`, `studio` (HUD and Studio UI), `gateway` (site AI gateway), `identity`, `integration`, `events`, `plugins`, `release`, `resources`, `verification`, `ops`, `config`.

Other deliverables in the repository: `android-app/` (Gradle project), `browser-extension/` (Chromium and Firefox builds), `vscode-extension/` ("JARVIS Learn"), `contracts/asaa-ecosystem/` (copies of the shared contracts), `schemas/`, `compatibility/`, `deploy/local`, `perf/`, `scripts/` (release integrity, workstation preflight, owner recovery, wake-word setup, offline evaluation).

Open pull requests on `new` as of 2026-11-29 (not merged, so not counted as evidence): #98 language layer (auto-correct, terminology, JSON to English, Studio tools), #99 trusted research engine, knowledge graph and approval-based learning, #100 JARVIS for VS Code (IDE key scope, chat, slash commands, agent mode).

## 4. Technology stack and architecture

- TypeScript, `tsx` to run, `tsc` to build and type-check; Node test runner for tests; Playwright core for browser smoke; dependencies `@mediapipe/tasks-vision`, `otpauth`, `qrcode`.
- Local server bound to loopback on port 3000 (`PORT`). A second, isolated site AI gateway starts only when `JARVIS_SITE_GATEWAY_PORT` is set.
- Per-device sessions, scoped approvals, encrypted checkpoints and audit; owner-control material and keys stay local and are never committed.
- CI and artifacts: `Jenkinsfile`, `.github/workflows`; release pipeline interfaces with mocks (`src/release/releasePipeline.ts`); live Jenkins/Nexus disabled (Nexus paid and paused).

## 5. Epics and sub-epics

Epic IDs from the product register (`docs/EPIC_REGISTER.md`, reconciled 2026-11-14/15; not upgraded here).

| Epic | Name | Candidate sub-epics | Recorded state |
|---|---|---|---|
| JAR-E01 | Core runtime and agent architecture | lifecycle, configuration, event bus, agent prompts and schemas, task context, memory boundaries | Partially complete |
| JAR-E02 | Workflow orchestration and DAG | DAG schema, dependencies, retries, cancellation, checkpoints | Complete and verified locally; merged PRs #61, #63, #64, #65 |
| JAR-E03 | Capability catalogue and safe tools | registry, permissions, sandboxing, allowlists, audit | Complete and verified locally |
| JAR-E04 | Windows desktop and developer automation | app control, files, terminal, IDE, developer workflows | Partially complete |
| JAR-E05 | Android and per-device sessions | enrollment, pairing, notifications, session isolation | Blocked by external dependency (Android toolchain) |
| JAR-E06 | Voice, wake word, audio privacy | local wake word, STT and TTS, capture indicator, interruption | Partially complete; not verified end to end |
| JAR-E07 | Local and cloud AI and providers | local model selection, routing, keys, quotas | Complete and verified locally |
| JAR-E08 | Security, trust, human approval | risk tiers, confirmations, deny rules, payment exclusion, emergency stop | Complete and verified locally; fail-closed |
| JAR-E09 | CI/CD, Jenkins and Nexus | pipeline triggers, artifacts, credentials, rollback | Partially complete; Jenkins/Nexus integration disabled |
| JAR-E10 | Monitoring, audit, recovery, operations | health checks, audit trail, telemetry, backup and recovery | Partially complete |

## 6. APIs and integrations

- **Own HTTP API and HUD:** `http://127.0.0.1:3000/`. Service manifest at `/.well-known/asaa-service`. Echoes `X-Request-ID`.
- **Provides:** the site AI gateway (OpenAI chat-completions subset: `GET /v1/health`, `POST /v1/chat/completions`, site key required), consumed optionally by Portfolio and Templates. Site keys: `npm run site-key`. Browser keys: `npm run browser-key`; ingest keys for the VS Code extension: `npm run ingest-key`.
- **Consumes:** Ollama at `OLLAMA_URL` (default `http://localhost:11434`); Keycloak (`jarvis-companion` client, optional SSO for device enrollment); ASAA event ingestion through the `jarvis-events` service account (`src/integration/asaaEvents.ts`).
- **Owns data domain:** devices (pairings, sessions, approvals), which stays in JARVIS.
- Details: [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md).

## 7. Constraints that matter when you contribute

Never weaken an approval gate, the payment-app exclusion or the loopback binding. Never log audio or personal memory content. Keep the main API on loopback. Tests that need hardware (microphone, two Android phones) are separate real-world acceptance tasks; do not claim them from a mocked run.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 48. **Implemented and integrated on `new`:** 25. **In progress:** 20. **Blocked:** 3 (two external, one owner). **Tested, accepted, released:** 0 each.
- **Blocked, external:** Android command and device-session integration (`E:D4.7`, `E2:D4.10`): the Android build is unverified because the development machine lacks a Gradle wrapper, Android SDK and working JDK; definite source errors were fixed.
- **Blocked, owner:** live Jenkins/Nexus scope and credentials (`E2:D4.11`); Nexus is paused by owner decision.
- **Product-side gates:** exact-head CI, Windows host and voice acceptance, Android two-phone acceptance, live Jenkins/artifact lifecycle evidence. The product records an observed passing `new` CI run on 2026-11-20 and no `dev`/`main` runs at that time.

## 9. Local setup and run

Requirements: Node.js 24, npm, Git, Ollama, Windows 11 for the current desktop adapter. Commands are from the repository README and `package.json` on `new`.

```powershell
cd JARVIS
git switch new
ollama pull llama3.2:latest
Copy-Item .env.example .env
node scripts/configure-owner-token.mjs
npm ci
npm run build
npm run lint             # tsc --noEmit
npm test
npm run test:browser
npm run test:ollama      # needs Ollama running
npm start                # http://127.0.0.1:3000/
```

Other commands: `npm run build:browser-extension` (outputs `browser-extension/dist/chromium` and `dist/firefox`); `npm run test:desktop` (Windows desktop acceptance); `npm run owner-recovery`; `npm run perf`; `npm run eval`. VS Code extension: `cd vscode-extension; npm install; npm test; npm run package` (uses `vsce`). Android: `android-app/` is a Gradle project; the build is unverified here, and it needs a JDK, Android SDK and Gradle.

Core settings in `.env` (names only): `OLLAMA_URL`, `OLLAMA_MODEL`, `OLLAMA_TIMEOUT`, `JARVIS_EMBED_MODEL`, optional `JARVIS_SITE_GATEWAY_PORT`, `JARVIS_OIDC_*`, `ASAA_EVENTS_*`. See `.env.example` for the full list. Protect `.env`, owner-control material, keys and runtime data.

## 10. FAQ and troubleshooting

- **`npm run test:ollama` fails.** Start Ollama and pull `llama3.2:latest`; `nomic-embed-text` is used for embeddings (`JARVIS_EMBED_MODEL`).
- **`JARVIS_SITE_GATEWAY_PORT must be a free TCP port different from PORT`.** Choose a free port other than the main one (3100 is the ecosystem convention).
- **Do I need a microphone or phone to contribute?** No. Voice and Android acceptance are separate real-world tasks; most work is testable with the Node test suite.
- **Can I add a feature that pays or controls payment apps?** No. Payment apps are excluded.
- **A key was shown once and I lost it.** Browser and site keys are shown once; create a new one rather than looking for the old value.

## 11. Sources

JARVIS `README.md`, `package.json`, `.env.example`, `docs/EPIC_REGISTER.md`, `docs/PROJECT_STATUS.md`, `vscode-extension/`, `browser-extension/README.md`; open pull requests via `gh pr list`; organization `reports/PROJECT_STATUS.md`.
