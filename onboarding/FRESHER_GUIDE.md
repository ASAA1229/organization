# Fresher guide

## Welcome

Welcome to ASAA1229. This guide takes a new developer from repository access to a first contribution.

## 1. Understand the organization

Read the [organization overview](../ORGANIZATION_OVERVIEW.md) and the [operating model](../organization/OPERATING_MODEL.md). The registry lists six repositories: four products (ASAA, JARVIS, Templates, Portfolio) and two shared foundations (organization, Configuration). A seventh repository, `cloud`, exists but is not registered yet.

## 2. Choose a project

| If you like | Start with | Main stack (from each repository on `new`) |
|---|---|---|
| Enterprise workflows, APIs | [ASAA](../projects/ASAA/README.md) | React and Vite web portal, Python API (`apps/ap-api`), PostgreSQL |
| AI assistants, automation, TypeScript | [JARVIS](../projects/JARVIS/README.md) | Node, TypeScript, Ollama, Android app |
| Internal developer tooling | [Templates](../projects/Templates/README.md) | npm workspaces, TypeScript API and web, PostgreSQL |
| Front-end, content, design | [Portfolio](../projects/Portfolio/README.md) | React, Vite, TypeScript |
| Identity, policy, endpoints | [Configuration](../projects/Configuration/README.md) | Node standard library, Keycloak, .NET Windows agent |
| Governance, reporting, docs | [organization](../projects/organization/README.md) | Node scripts, JSON registry, Markdown |

The project owner assigns your project and first task; do not start unassigned work. Roles are listed in the [operating model](../organization/OPERATING_MODEL.md#roles).

## 3. Navigate the repositories

Each product repository keeps its own status documents under `docs/` (`PROJECT_STATUS.md`, `EPIC_REGISTER.md`, `EPIC_STATUS.md`, `PENDING_WORK_REGISTER.md`, `RELEASE_READINESS.md`), cross-project interfaces under `contracts/`, and CI under `.github/workflows/`. The cross-project view is here: `projects/` profiles, `governance/registry/` data and `reports/`.

## 4. Set up

Follow [Developer setup](DEVELOPER_SETUP.md).

## 5. Contribute

Follow the [Contribution guide](CONTRIBUTION_GUIDE.md) and the [Development workflow](DEVELOPMENT_WORKFLOW.md): branch from `new`, pull request into `new`; promotion to `dev` and `main` needs owner authorization.

## Next steps

- Set up your workstation: [Developer setup](DEVELOPER_SETUP.md).
- Learn the day-to-day process: [Development workflow](DEVELOPMENT_WORKFLOW.md).
- Make your first change: [Contribution guide](CONTRIBUTION_GUIDE.md).
