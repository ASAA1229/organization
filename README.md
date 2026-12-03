# ASAA1229 Organization Repository

This repository houses the central knowledge base, governance artifacts, onboarding material and documentation for the ASAA1229 ecosystem. It is **documentation-only**: no application code resides here (the Node scripts are governance and docs tooling).

- Start at the [documentation index](docs/INDEX.md).
- Per-project profiles: [projects/](projects/README.md).
- Architecture: [docs/architecture/](docs/architecture/ECOSYSTEM_ARCHITECTURE.md).
- Onboarding: [onboarding/](onboarding/FRESHER_GUIDE.md).
- Registry and validation: `governance/registry/`, run `npm run validate` and `npm run docs:check`.
- Cross-project integrations: [architecture/PROJECT_INTEGRATIONS.md](architecture/PROJECT_INTEGRATIONS.md); progress: [reports/PROJECT_STATUS.md](reports/PROJECT_STATUS.md); standards and decisions: [governance/STANDARDS.md](governance/STANDARDS.md), [governance/DECISIONS.md](governance/DECISIONS.md); status and dependencies: [reports/ORGANIZATION_STATUS.md](reports/ORGANIZATION_STATUS.md), [reports/DEPENDENCY_REGISTER.md](reports/DEPENDENCY_REGISTER.md), [reports/DEVELOPMENT_CHECKPOINTS.md](reports/DEVELOPMENT_CHECKPOINTS.md); development process: [onboarding/DEVELOPMENT_WORKFLOW.md](onboarding/DEVELOPMENT_WORKFLOW.md); structure: [organization/](organization/STRUCTURE.md).

## Live organization monitoring — 2026-12-02

**Organization portfolio progress indicator: 60.0%.** Current project estimates: ASAA 47.9%, JARVIS 65.0%, Portfolio 55.6%, Templates 73.3%, Configuration 50.0%; organization documentation/governance readiness is estimated at 68.0%. These are evidence-based progress estimates, not release-readiness percentages.

The latest inventory confirms six public, unarchived repositories with five standard branches each. Latest workflow evidence and pending work are maintained in [Organization Monitoring Report](reports/ORGANIZATION_MONITORING_2026-12-02.md). The report is a point-in-time snapshot, not continuous background monitoring. The repository's governance CI passed on new head `bbe28cd0` (run 46718320587).

Configuration is included in the organization portfolio. Jenkins is in use; paid Nexus remains intentionally paused and is not a blocker. Branch promotion remains owner-controlled: working branches → `new` → `dev` → `main`.

## Current monitoring snapshot — 2026-12-02

The latest organization-wide evidence report is [ASAA1229 Organization Monitoring — 2026-12-02 08:24 IST](reports/ORGANIZATION_MONITORING_2026-12-02_0824IST.md). It supersedes the earlier same-day 08:00 snapshot while preserving that report as history. It records current branch heads, workflow IDs and failures, branch-protection limitations, weighted project progress, remaining work and release posture.


## Current organization monitoring — 2026-12-03

**Organization-wide progress indicator: 59.1%.** Repository estimates remain ASAA 47.9%, JARVIS 65.0%, Portfolio 55.6%, Templates 73.3%, Configuration 50.0% and organization 62.5%; none changed from the 2026-12-02 weighted baseline.

The latest [ASAA1229 Organization Monitoring Report — 2026-12-03 08:36 IST](reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md) records exact branch heads, commit SHAs, workflow run IDs, security findings, failed jobs, remaining work and release posture. Portfolio and Templates dependency audits and Configuration policy checks remain failing; ASAA current-head CI is NOT TESTED; organization Markdown lint failed. JARVIS documentation-head run 47025612957 passed; Templates documentation-head run 47025719454 failed its high/critical dependency audit.

All five product repositories remain NO-GO. Jenkins is in use; paid Nexus remains intentionally paused and is not a blocker. Branch promotion timing remains owner-controlled and is not a blocker. Historical monitoring reports are preserved.


JARVIS documentation-head CI has now passed (run 47025612957); Templates documentation-head CI has failed (run 47025719454). See the [current monitoring report](reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
