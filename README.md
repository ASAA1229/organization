# ASAA1229 organization repository

## Purpose

This repository is the governance engine and knowledge base of the ASAA1229 GitHub organization. It holds the cross-project registry, the governance and documentation validators, their tests, the CI workflows that run them, a local read-only dashboard, and the organization documentation. It contains no product application code; the Node scripts are governance and documentation tooling (Node standard library only, plus `markdownlint-cli2` as a development dependency).

Documentation was removed on 2026-12-12 under an owner-declared documentation freeze and restored on 2026-12-19 when the owner lifted it. The freeze record is kept in `scripts/docs/config.json` (`freeze.active` is `false`).

## Repository layout

See [organization/STRUCTURE.md](organization/STRUCTURE.md) for the full directory map. In short:

| Path | What it holds |
|---|---|
| `governance/registry/*.json` | Cross-project registry: organization, projects, dependencies, contracts, risks, backlog, identity, data domains, shared tooling, change control, requirement progress |
| `governance/evidence/evidence.json` | Recorded task evidence (development, test, acceptance, release) |
| `scripts/` | Governance CLI (`governance.mjs`), repository validation, dashboard, register generator, link checker |
| `scripts/docs/` | Documentation validators, status and progress generators, changelog, backup |
| `scripts/*.test.mjs`, `test/docs/` | Tests (`node --test`) |
| `.github/workflows/` | CI: governance, documentation checks, reusable change control, scheduled evidence refresh |
| `dashboard.html` | Browser view served by `npm run dashboard` |
| `docs/`, `onboarding/`, `organization/`, `architecture/`, `governance/*.md`, `projects/`, `reports/` | Documentation |

## Commands

Requires Node.js 24 (the version CI uses). Run `npm ci` once.

| Command | What it does |
|---|---|
| `npm run validate` | Repository validation, governance tests, data-model check |
| `npm test` | Governance tests only (`scripts/*.test.mjs`) |
| `npm run validate:registry` | Registry tests and data-model check |
| `npm run lint:md` | markdownlint over all Markdown |
| `npm run check:links` | Relative link and anchor check |
| `npm run docs:check` | `lint:md` and `check:links` |
| `npm run docs:validate` | All documentation checks (format, references, links, consistency, onboarding) |
| `npm run docs:test` | Documentation tooling tests (`test/docs/*.test.mjs`) |
| `npm run docs:status` / `docs:status:check` | Regenerate / check the generated status documents |
| `npm run docs:progress` | Requirement-based progress model |
| `npm run docs:setup` | Static check of setup blocks in onboarding docs |
| `npm run register:generate` | Regenerate `docs/registers/GENERATED_REGISTRY_TABLES.md` from the registry |
| `npm run dashboard` | Local dashboard at `http://127.0.0.1:4177/` (loopback only) |
| `node scripts/governance.mjs <command>` | Governance CLI; the command list is in the file header and in [organization/GOVERNANCE.md](organization/GOVERNANCE.md) |

## Documentation map

- Organization: [overview](ORGANIZATION_OVERVIEW.md), [structure](organization/STRUCTURE.md), [operating model](organization/OPERATING_MODEL.md), [governance engine](organization/GOVERNANCE.md).
- Onboarding: [fresher guide](onboarding/FRESHER_GUIDE.md), [developer setup](onboarding/DEVELOPER_SETUP.md), [contribution guide](onboarding/CONTRIBUTION_GUIDE.md), [development workflow](onboarding/DEVELOPMENT_WORKFLOW.md).
- Architecture: [ecosystem](architecture/ECOSYSTEM_ARCHITECTURE.md), [shared data](architecture/SHARED_DATA_ARCHITECTURE.md), [project integrations](architecture/PROJECT_INTEGRATIONS.md).
- Governance: [policies](governance/POLICIES.md), [decisions](governance/DECISIONS.md), [standards](governance/STANDARDS.md).
- Reports: [organization status](reports/ORGANIZATION_STATUS.md), [project status](reports/PROJECT_STATUS.md), [dependency register](reports/DEPENDENCY_REGISTER.md), [development checkpoints](reports/DEVELOPMENT_CHECKPOINTS.md), [generated registry tables](docs/registers/GENERATED_REGISTRY_TABLES.md).
- Project profiles: [projects/](projects/README.md).
- Monitoring registers for this repository: [project status](docs/PROJECT_STATUS.md), [epic register](docs/EPIC_REGISTER.md), [epic status](docs/EPIC_STATUS.md), [pending work](docs/PENDING_WORK_REGISTER.md), [release readiness](docs/RELEASE_READINESS.md).
