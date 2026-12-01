# Documentation Index

Start here. Evidence date 2026-11-30; repository commits are listed in [Developer Setup](../onboarding/DEVELOPER_SETUP.md).

## Canonical documents

| Need | Document |
|---|---|
| Organization intro and operating model | [Overview](../ORGANIZATION_OVERVIEW.md), [Charter](organization/CHARTER.md), [Operating model](organization/OPERATING_MODEL.md) |
| The six repositories | [Profiles](../projects/README.md) |
| Architecture | [Ecosystem](architecture/ECOSYSTEM_ARCHITECTURE.md) ([short form](../architecture/ECOSYSTEM_ARCHITECTURE.md)), [Shared data](architecture/SHARED_DATA_ARCHITECTURE.md), [Tech stack](architecture/TECH_STACK.md), [APIs and dependencies](architecture/INTEGRATIONS_AND_DEPENDENCIES.md) |
| Epics, features, tasks | [Epic and feature register](registers/EPIC_FEATURE_REGISTER.md), [Task register](registers/TASK_REGISTER.md), [Generated registry tables](registers/GENERATED_REGISTRY_TABLES.md) |
| Registry (machine-readable) | `governance/registry/*.json`, validated by `npm run validate` |
| Governance and ownership | [Ownership](governance/OWNERSHIP.md), [Governance](governance/GOVERNANCE.md), [Policies](policies/POLICY_INDEX.md) |
| Onboarding | [Fresher guide](../onboarding/FRESHER_GUIDE.md), [Developer setup](../onboarding/DEVELOPER_SETUP.md), [Project setup and FAQ](../onboarding/PROJECT_SETUP_AND_FAQ.md), [Contribution guide](../onboarding/CONTRIBUTION_GUIDE.md), [Development workflow](../onboarding/DEVELOPMENT_WORKFLOW.md) |
| Cross-project integrations | [Project integration register](../architecture/PROJECT_INTEGRATIONS.md), [Dependency register](../reports/DEPENDENCY_REGISTER.md) |
| Progress and status | [Project status](../reports/PROJECT_STATUS.md) (requirement-based percentages), [Organization status](../reports/ORGANIZATION_STATUS.md), [Development checkpoints](../reports/DEVELOPMENT_CHECKPOINTS.md), [Documentation changelog](../reports/DOCUMENTATION_CHANGELOG.md) |
| Standards and decisions | [Standards](../governance/STANDARDS.md), [Decisions](../governance/DECISIONS.md), [Policies](../governance/POLICIES.md), [Branching](policies/BRANCHING_AND_CHANGE_CONTROL.md), [Security and data](policies/SECURITY_PRIVACY_AND_DATA_POLICY.md), [Engineering standards](engineering/ENGINEERING_STANDARDS.md) |
| Organization structure | [Structure](../organization/STRUCTURE.md), [Operating model](../organization/OPERATING_MODEL.md), [Governance](../organization/GOVERNANCE.md) |
| Earlier baselines | [Audit](ORGANIZATION_BASELINE_AUDIT.md), [Owner decisions](OWNER_DECISIONS_AND_EXECUTION_BASELINE.md), [Requirements baseline](requirements/MASTER_REQUIREMENTS_BASELINE.md), [Team onboarding](onboarding/TEAM_ONBOARDING.md), [Project portfolio](portfolio/PROJECT_PORTFOLIO.md) |
| Dated status | `reports/` (history; read the date) |

## Regenerating generated docs

```powershell
node scripts/governance.mjs report --out governance-report.json   # slow: reads sibling repos
npm run register:generate -- --report governance-report.json
npm run docs:check
```

## Reconciliation log

| Date | Item | Resolution |
|---|---|---|
| 2026-11-30 | Profiles for ASAA, JARVIS, Templates, Portfolio held unevidenced percentages and wrong stacks (Node/Express ASAA, media-storage Portfolio) | Rewritten with cited evidence; old claims recorded in each profile |
| 2026-11-30 | Configuration described only as policy infrastructure | Profile added for the endpoint-management platform; foundation vs pending separated |
| 2026-11-30 | `onboarding/DEVELOPER_SETUP.md` named Node 20, mkdocs, a token file and missing commands | Rewritten from package.json and READMEs |
| 2026-11-30 | `onboarding/FRESHER_GUIDE.md` linked a missing contribution guide | Guide added |
| 2026-11-30 | "Four projects" wording in older onboarding docs | Note added: four products plus two shared-foundation repos |
| 2026-11-30 | DEP-CI-ARTIFACTS warning (active-in-code without contract) | Status set to planned; no contract invented |
| 2026-11-30 | Overview claimed native Windows client plus Android and iOS apps | Corrected; no iOS evidence in any repo |
| Open | Root `architecture/`, `organization/`, `governance/*.md` duplicate `docs/` counterparts in short form | Kept for history; docs/ versions are canonical |

## Current monitoring

- [ASAA1229 organization monitoring report — 2026-12-02](../reports/ORGANIZATION_MONITORING_2026-12-02.md)
- [Current project portfolio and progress](portfolio/PROJECT_PORTFOLIO.md)
- [Current project functionalities](../ORGANIZATION_FUNCTIONALITIES.md)
