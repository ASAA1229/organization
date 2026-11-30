# Freshers Guide

## Welcome

Welcome to ASAA1229. This guide takes a new developer from repository access to a first contribution.

## 1. Understand the organization

Read [ORGANIZATION_OVERVIEW.md](../ORGANIZATION_OVERVIEW.md), then the [operating model](../docs/organization/OPERATING_MODEL.md) and the [documentation index](../docs/INDEX.md). The organization has six repositories: four products (ASAA, JARVIS, Templates, Portfolio) and two shared foundations (organization, Configuration).

## 2. Choose a project

| If you like | Start with | Stack |
|---|---|---|
| Enterprise workflows, APIs | [ASAA](../projects/ASAA/README.md) | React, Vite, Python API, PostgreSQL |
| AI assistants, automation, TypeScript | [JARVIS](../projects/JARVIS/README.md) | Node 24, TypeScript, Android |
| Internal developer tooling | [Templates](../projects/Templates/README.md) | React, Express, Prisma, PostgreSQL |
| Front-end, content, design | [Portfolio](../projects/Portfolio/README.md) | React, TanStack, Vite |
| Identity, security, endpoints | [Configuration](../projects/Configuration/README.md) | Node, Keycloak, .NET agent |
| Docs, governance, reporting | [organization](../projects/organization/README.md) | Markdown, Node scripts |

Assignment: the project owner assigns your project and first task. Ask in your onboarding channel; do not start unassigned work. Roles are listed in [ownership](../docs/governance/OWNERSHIP.md).

## 3. Navigate the repositories

Each repo has `README.md` (run instructions), `docs/` (architecture, requirements, epics), `contracts/` (cross-project interfaces), `ci/` and `Jenkinsfile` (delivery), and tests next to source. The cross-project overview is in the organization repo: `projects/` profiles, `docs/registers/` registers, `governance/registry/` data.

## 4. Set up

Follow [Developer Setup](DEVELOPER_SETUP.md) and [Project setup and FAQ](PROJECT_SETUP_AND_FAQ.md).

## 5. Contribute

Follow the [Contribution Guide](CONTRIBUTION_GUIDE.md): branch from `new`, PR to `new`; promotion to `dev` and `main` needs owner approval.

## Next steps

- Set up your workstation: [Developer setup](DEVELOPER_SETUP.md).
- Learn the day-to-day process: [Development workflow](DEVELOPMENT_WORKFLOW.md).
- Make your first change: [Contribution guide](CONTRIBUTION_GUIDE.md).
- Project commands and troubleshooting: [Project setup and FAQ](PROJECT_SETUP_AND_FAQ.md).
