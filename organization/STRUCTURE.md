# Repository and documentation structure

This file defines the canonical layout of the organization repository. Each topic has exactly one canonical file; other places carry a link, not a copy.

## Layout

```text
README.md                         entry point and map
ORGANIZATION_OVERVIEW.md          identity, purpose, six repositories
organization/
  STRUCTURE.md                    this file
  OPERATING_MODEL.md              layers, cycle, cadence, roles, escalation
  GOVERNANCE.md                   decision rights, approval gates, authority rules
  CHARTER.md                      identity, vision, mission, scope boundaries
projects/
  README.md                       index and the common profile template
  ASAA/ JARVIS/ Templates/ Portfolio/ Configuration/ Organization/
                                  each holds README.md (the profile)
onboarding/
  FRESHER_GUIDE.md                introduction, project selection, repository navigation, FAQ
  DEVELOPER_SETUP.md              Windows-first tool installation and per-repository run commands
  CONTRIBUTION_GUIDE.md           standards, testing, debugging, first task
  DEVELOPMENT_WORKFLOW.md         branches, pull requests, promotion, evidence
architecture/
  ECOSYSTEM_ARCHITECTURE.md       principles, capability map, runtime topology
  SHARED_DATA_ARCHITECTURE.md     data direction, system-of-record domains
  PROJECT_INTEGRATIONS.md         contracts, APIs, events, identity clients
governance/
  POLICIES.md                     policy index, branching, security and data, AI, cost
  DECISIONS.md                    decision register
  STANDARDS.md                    lifecycle states, Definition of Ready and Done, testing
  REQUIREMENTS_BASELINE.md        approved planning baseline v1.0
  registry/*.json                 machine-readable model (tooling owns the schema)
  evidence/evidence.json          development, test, acceptance and release records
reports/
  ORGANIZATION_STATUS.md          latest organization status (hand-written, evidence-linked)
  PROJECT_STATUS.md               generated from governance.mjs progress
  DEVELOPMENT_CHECKPOINTS.md      generated from governance.mjs checkpoints
  DEPENDENCY_REGISTER.md          derived from registry/dependencies.json
  OPEN_QUESTIONS_AND_VALIDATION.md  living list of unresolved owner questions
  history/                        dated, superseded reports (read-only history)
docs/                             legacy tree: index and pointers only
scripts/                          governance tooling (not documentation)
```

## Conventions

- **One canonical file per topic.** When two files disagree, the one named above wins and the other is fixed or removed.
- **Dated reports are history.** A file whose name carries a date is a snapshot. The latest status is always `reports/ORGANIZATION_STATUS.md`. Older snapshots move to `reports/history/` with `git mv`.
- **Generated files say how they were generated.** `PROJECT_STATUS.md` and `DEVELOPMENT_CHECKPOINTS.md` state the command and the date. Regenerate them instead of editing the numbers by hand.
- **Status words.** Use the lifecycle states in [governance/STANDARDS.md](../governance/STANDARDS.md). Never write "done".
- **Verified or marked.** A fact is either checked against a repository's `new` branch (or a tool output) or it is marked "unverified".
- **No secrets, no personal data.** Describe the local demo account generically as "the local demo user from `identity/.env`".
- **Links are relative** so they work on GitHub and in a clone.

## Where project-specific truth lives

The organization repository summarizes. Each product repository is authoritative for its own code, tests, `docs/PROJECT_STATUS.md`, `docs/EPIC_REGISTER.md` and release decision. If a profile here conflicts with the product repository, the product repository wins and the profile is corrected.
