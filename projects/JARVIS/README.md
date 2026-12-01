# JARVIS — Profile

Evidence base: `ASAA1229/JARVIS` `origin/new` at `682d32b` (2026-11-30).

## Purpose

A local-first personal AI operating assistant: chat and agents, voice and HUD, guarded desktop automation, workflows, encrypted memory and learning, an Android companion and owner tooling. It is not an unrestricted remote-control tool.

## Status by dimension

| Dimension | State |
|---|---|
| Development | Since the previous profile, merged to `new`: Jenkins REST provider (disabled by default), free local artifact repository, fix for a test leaking `data/workflows.json` |
| Testing | Repository test suite only; fresh-clone result in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md); no physical device or voice acceptance |
| DevOps | `JARVIS CI` succeeded on `682d32b`; live Jenkins and artifact integration not enabled |
| Release | Not release-ready; owner acceptance not recorded |

## Modules

| Path | Responsibility |
|---|---|
| `src/` | Node.js 24 / TypeScript modular monolith core (gateway, release, learning, IDE, browser) |
| `android-app/` | Native Android companion |
| `browser-extension/`, `vscode-extension/` | Browser and IDE integrations |
| `contracts/`, `schemas/` | Interface contracts and schemas, including ecosystem copies |
| `scripts/`, `test/`, `tests/`, `perf/` | Tooling, tests, soak and eval |
| `deploy/`, `ci/`, `Jenkinsfile` | Delivery assets |

## Exclusions

Source presence is not release readiness. Payment functions are excluded, the wake-phrase and voice consent rules apply, and cloud audio is not used (organization project rules). macOS and Linux desktop adapters sit behind a fail-closed contract. Live CI/artifact providers stay disabled without owner approval.

## Status

Baseline 76 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [JARVIS setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#jarvis).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 61 percent complete, a voice assistant UI with web and desktop components, and events consumed by Portfolio and ASAA. Those statements had no cited evidence and are superseded by this page.
