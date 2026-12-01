# Templates — Profile

Evidence base: `ASAA1229/Templates` `origin/new` at `a770600` (2026-11-30).

## Purpose

A private internal platform where ASAA staff discover, review, configure and generate reusable software-project templates and engineering assets.

## Status by dimension

| Dimension | State |
|---|---|
| Development | Since the previous profile, merged to `new`: portable root filesystem probe fix in the environment snapshot (PR 23); Environment Snapshot remains in development |
| Testing | Repository tests only; fresh-clone result in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md) |
| DevOps | `CI` succeeded on `a770600`; no deployment |
| Release | Not release-ready; owner acceptance not recorded |

## Modules

| Path | Responsibility |
|---|---|
| `apps/web` | React + Vite web application (port 5000) |
| `apps/api` | Node.js + Express API with Prisma and PostgreSQL (port 4000) |
| `packages/contracts` | Shared TypeScript/Zod contracts |
| `catalog/`, `tools/` | Manifest-driven template library and tool manifest |
| `config/`, `deploy/`, `ci/`, `Jenkinsfile` | Configuration and delivery assets |

## Functionality

Authentication and roles, audit, projects and requirements, permission-aware search, private catalog, blueprints, preview and generation with provenance, local Git/environment workspace, template submission and maintainer review, 25 website demo packages.

## Exclusions

Internal only: not a public marketplace; no external organizations, public publishing, client deployment or paid services. Template certification, multi-stack generation and end-to-end MFA policy are Pending.

## Status

Baseline 74 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [Templates setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#templates).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 69 percent complete and a REST rendering service for code, document and configuration templates. Those statements had no cited evidence and are superseded by this page.
