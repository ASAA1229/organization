# Epic and Feature Register

Rollup of each repository's own epic register (the source of truth) at the `origin/new` commit shown. Wording is the repository's, shortened. "Local" evidence is not CI evidence. No epic below has an acceptance or release record in `governance/evidence/evidence.json`, so none is Accepted or Released. Task-level status for all 286 registered tasks: [TASK_REGISTER.md](TASK_REGISTER.md). Cross-project tables: [GENERATED_REGISTRY_TABLES.md](GENERATED_REGISTRY_TABLES.md).

Status vocabulary: Completed (implemented, local evidence cited), Partial, Pending, Blocked, NOT_YET_AVAILABLE.

## Configuration (`bfaa1b1`)

See [Configuration features](../../projects/Configuration/FEATURES.md). Completed foundation: policy checks, environments, Keycloak realm with TOTP policy, core libraries, Windows agent. Partial: identity acceptance. Pending: backend API (branch `feature/cfg-backend`), web portal (branch `feature/cfg-web`), employee MFA onboarding, device management console, production hardening.

## ASAA (`2025125`, source `docs/EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Governance and organization administration | Partial |
| E02 Identity, authentication, authorization | Partial; real provider Pending |
| E03 People and workforce lifecycle | Partial; provider sync Pending |
| E04 Payroll, leave, timesheets, expenses | Partial |
| E05 Supplier, procurement and AP | Partial |
| E06 AR, customer and commercial | Partial |
| E07 Project, product and service delivery | Pending (planned, unverified) |
| E08 Analytics and reporting | Partial |
| E09 Security, privacy, audit | Partial |
| E10 CI/CD, release, operations | Partial |
| E11 Backup, recovery, continuity | Partial; RPO/RTO approval Pending |
| E12 Shared ecosystem and data integration | Pending / partial; contracts pending |

## JARVIS (`634663c`, source `docs/EPIC_REGISTER.md`)

| Epic | Status (repository wording) |
|---|---|
| E01 Core runtime and agents | Partial |
| E02 Workflow orchestration (DAG) | Complete and verified locally |
| E03 Capability catalogue and safe tools | Complete and verified locally |
| E04 Windows desktop and developer automation | Partial |
| E05 Android and per-device sessions | Blocked by external dependency |
| E06 Voice, wake word, audio privacy | Partial |
| E07 Local and cloud AI providers | Complete and verified locally |
| E08 Security, trust, human approval | Complete and verified locally |
| E09 CI/CD, Jenkins, Nexus | Partial; live providers disabled |
| E10 Monitoring, audit, recovery | Partial |

## Templates (`515e5ce`, source `docs/EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Platform foundation | Completed locally; one coordinator re-run of validate failed at API typecheck (recorded in the repository register) |
| E02 Access, roles, governance | Completed locally |
| E03 Taxonomy and sectors | Partial (25 demo packages) |
| E04 Catalog and lifecycle | Completed locally |
| E05 Visual builder and source configuration | Partial |
| E06 Workspaces and versioning | Completed locally |
| E07 AI-assisted creation | Pending (target scope) |
| E08 ZIP, GitHub, deployment pathways | Partial (ZIP only; Git hand-off and deployment not authorized) |
| E09 QA, security, documentation | Completed locally |
| E10 Offline Linux/AIX snapshot | In development |
| E11 Operations, monitoring, connectors | Partial; live Jenkins/Nexus Pending |

## Portfolio (`8da0b90`, source `EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Build stability | Completed locally; Vitest suite flaky per repository |
| E02 Four profiles and content architecture | Completed locally |
| E03 Cinematic UI, navigation, responsive | Completed locally |
| E04 Profile content and career sections | Completed locally; owner factual review Pending |
| E05 Resume manager | Partial; hosted storage untested |
| E06 Image and media manager | Partial; hosted storage untested |
| E07 AI intro, chat, voice | Partial; real JARVIS gateway untested |
| E08 Accessibility, security, performance | Partial; INP above target per repository |
| E09 QA, publishing, release | Pending; release status NO-GO |

## organization

Governance engine, registry, validation and change control: 39 of 55 tasks IMPLEMENTED and integrated on `new` per the [task register](TASK_REGISTER.md); none tested, accepted or released by evidence record. Docs quality CI (lint and links) added in this change set.

## Staleness

Repository registers carry 2026-11-14 to 2026-11-27 dates. Re-read them before quoting status; this page is a rollup, not fresh test evidence.
