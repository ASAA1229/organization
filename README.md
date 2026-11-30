# ASAA1229 organization repository

This repository is the central knowledge base and governance home of the ASAA1229 ecosystem: what the organization is, how its six repositories fit together, how work is governed, how new people get started, and what the evidence says about progress.

It holds documentation and governance tooling only. No product code lives here.

> **Status language.** "Implemented", "tested", "accepted" and "released" are different states. Nothing in this repository promotes a status without evidence. Current status is derived from `node scripts/governance.mjs` output, see [reports/ORGANIZATION_STATUS.md](reports/ORGANIZATION_STATUS.md).

## Start here

| If you are... | Read |
|---|---|
| New to ASAA | [ORGANIZATION_OVERVIEW.md](ORGANIZATION_OVERVIEW.md), then [onboarding/FRESHER_GUIDE.md](onboarding/FRESHER_GUIDE.md) |
| Setting up a laptop | [onboarding/DEVELOPER_SETUP.md](onboarding/DEVELOPER_SETUP.md) |
| About to make your first change | [onboarding/CONTRIBUTION_GUIDE.md](onboarding/CONTRIBUTION_GUIDE.md) and [onboarding/DEVELOPMENT_WORKFLOW.md](onboarding/DEVELOPMENT_WORKFLOW.md) |
| Looking for a project | [projects/README.md](projects/README.md) |
| Looking at how the systems connect | [architecture/ECOSYSTEM_ARCHITECTURE.md](architecture/ECOSYSTEM_ARCHITECTURE.md) |
| Looking for current status | [reports/ORGANIZATION_STATUS.md](reports/ORGANIZATION_STATUS.md) |

## Map of this repository

| Path | Contents |
|---|---|
| `ORGANIZATION_OVERVIEW.md` | Identity, purpose, the six repositories, constraints |
| `organization/` | `STRUCTURE.md` (how the docs are laid out), `OPERATING_MODEL.md`, `GOVERNANCE.md`, `CHARTER.md` |
| `projects/` | One profile per repository: ASAA, JARVIS, Templates, Portfolio, Configuration, Organization |
| `onboarding/` | Fresher guide, developer setup, contribution guide, development workflow |
| `architecture/` | Ecosystem architecture, shared data architecture, project integrations |
| `governance/` | `POLICIES.md`, `DECISIONS.md`, `STANDARDS.md`, `REQUIREMENTS_BASELINE.md`, and the machine-readable `registry/` and `evidence/` |
| `reports/` | Current status, project status, dependency register, development checkpoints, open questions; dated older reports live in `reports/history/` |
| `scripts/` | Governance tooling (`governance.mjs`, `validate-governance.mjs`, dashboard) |
| `docs/` | Legacy tree, now an index plus two pointer files (see [docs/README.md](docs/README.md)) |

## Governance tooling

Requires Node.js 24 and Git. Run from the repository root. The cross-repository commands read the sibling clones of the other five repositories; set `ASAA_WORKSPACE_ROOT` to the folder that contains them if this clone is not next to them.

```powershell
node scripts/validate-governance.mjs      # structure, registry integrity, secret scan
node --test scripts/*.test.mjs            # governance unit tests
node scripts/governance.mjs model         # registry data-model integrity
node scripts/governance.mjs progress      # development status and lifecycle from evidence
node scripts/governance.mjs checkpoints   # delivery checkpoints 1-5
node scripts/governance.mjs report        # full asaa.governance.report.v1 JSON
npm run validate                          # validate + tests + model in one command
npm run dashboard                         # local governance dashboard
```

## Rules that apply to everything here

- Routine pull requests target `new`. `dev` and `main` change only through an owner-authorized promotion pull request. See [onboarding/DEVELOPMENT_WORKFLOW.md](onboarding/DEVELOPMENT_WORKFLOW.md).
- No secrets, credentials or personal data in this repository or in any report.
- Zero operating cost is the default. Paid tools, services or AI need explicit owner approval.
- Documentation describes verified facts. Anything not verified is marked "unverified".
