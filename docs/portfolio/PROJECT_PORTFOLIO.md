# ASAA Project Portfolio

## 1. Portfolio at a glance

| Project | Mission | Primary users | Current broad status (evidence-qualified) |
|---|---|---|---|
| ASAA | Governance and enterprise project integration platform; broader organizational operations vision needs boundary validation | Owner, managers, project leads, contributors | Planning baseline approved; production readiness is not established |
| Portfolio | Multi-profile portfolio and personal/professional presentation | Profile owners, visitors, administrators | Existing product implementation reported; current test/acceptance evidence must be rechecked |
| JARVIS | Personal AI assistant, developer assistant, and automation | Owner across Windows laptop and Android devices | Significant implementation reported; do not restart from basics; verify remaining capability and operational evidence |
| Templates | Internal reusable software template and development platform | ASAA employees, management, developers/designers | Basic platform reported as built; feature-by-feature test and acceptance status needs reconciliation |

## 2. Portfolio principles

- Each project has its own POC, scope, backlog, architecture, repository, and acceptance.
- Shared organization policies apply, but project-specific implementation decisions remain with project owners.
- Dependencies must have a provider, consumer, contract, owner, readiness, and fallback.
- Cross-project status is summarized here; source evidence remains in the project repository.
- Do not equate documentation completion with software completion.

## 3. Repository links

- [ASAA](https://github.com/ASAA1229/ASAA)
- [Portfolio](https://github.com/ASAA1229/Portfolio)
- [JARVIS](https://github.com/ASAA1229/JARVIS)
- [Templates](https://github.com/ASAA1229/Templates)

## 4. Portfolio-level work

- Reconcile project POCs and scopes with the approved master baseline.
- Confirm project/product boundaries and named owners.
- Normalize detailed epics, sub-epics, user stories, acceptance criteria, dependencies, and evidence.
- Establish a common status reporting model and review cadence.
- Verify branch protections and release gates.
- Identify shared services and avoid accidental coupling.
- Prioritize work based on value, risk, dependencies, capacity, and cost.

## 5. Detailed project references

See:
- [ASAA project profile](ASAA_PROJECT.md)
- [Portfolio project profile](PORTFOLIO_PROJECT.md)
- [JARVIS project profile](JARVIS_PROJECT.md)
- [Templates project profile](TEMPLATES_PROJECT.md)

## Current portfolio monitoring — 2026-12-02

| Project / repository | Progress estimate | Latest observed CI | Current priority |
|---|---:|---|---|
| ASAA | **47.9%** | Main monitoring, Web, API and PostgreSQL checks passed; dev Organization gates failed | Production identity, business UAT, security, recovery and operations |
| JARVIS | **65.0%** | New JARVIS CI passed; Organization gates failed | Physical Windows voice and two Android devices; governance gate |
| Portfolio | **55.6%** | New Portfolio CI, artifact integrity and portfolio verification passed; Organization gates failed | Hosted storage, CMS/profile acceptance, accessibility and performance |
| Templates | **73.3%** | New CI passed | Live isolation, manual accessibility, native Linux/AIX snapshot and operations |
| Configuration | **50.0%** | New Platform CI and Organization Policy CI failed at dependency approval | Review exact dependency/image delta and rerun policy checks |
| organization | **68.0%** | Organization governance CI passed | Keep project scope/status, onboarding and governance references current |

Progress percentages use the weighted epic/workstream method documented in [the organization monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-02.md). They are not release-readiness scores. Each project repository remains authoritative for implementation and test evidence. All five product repositories remain NO-GO for release until their specific acceptance and operational gates are satisfied; organization is a documentation/governance repository, not a software release.

The owner controls promotion timing. The required flow remains working branches → `new` → `dev` → `main`; do not skip stages. Jenkins is in use; paid Nexus is paused by cost decision and is not a blocker.

## Monitoring reconciliation — 2026-12-02

This dated table supersedes the earlier 08:00 snapshot in this file.

| Repository | Progress | Current exact-head evidence | Priority |
|---|---:|---|---|
| ASAA | **47.9%** | Main application suite passed; dev Organization gates failed; current new head NOT TESTED | Diagnose policy gate; close production identity, security, UAT and recovery |
| JARVIS | **65.0%** | JARVIS CI passed on current new head; dev Organization gates failed; current-new Organization gates NOT TESTED | Physical Windows/Android acceptance and policy-gate diagnosis |
| Portfolio | **55.6%** | Current new CI failed high/critical dependency-vulnerability gate; E2E/browser audit skipped | Resolve vulnerability findings; hosted storage, CMS/profile and release acceptance |
| Templates | **73.3%** | Current new CI failed high/critical dependency audit; container/security and generated-project jobs passed | Resolve audit findings; live isolation, accessibility and native Linux/AIX acceptance |
| Configuration | **50.0%** | Current new Organization Policy CI failed; Platform CI on current head NOT TESTED | Diagnose policy findings and review approval/image evidence without weakening policy |
| organization | **62.5%** | Current new governance CI failed Markdown lint; governance and cross-project report jobs passed | Correct documentation lint after identifying exact diagnostic; reconcile governance owners |

**Organization-wide progress indicator: 59.1%** (equal-weight mean of the six repository estimates). The scoring method and full exact-SHA evidence are in [the 2026-12-02 08:24 IST monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-02_0824IST.md). These percentages are delivery/workstream estimates, not production readiness.

All five product repositories remain **NO-GO** for release. The owner controls promotion timing; required flow remains working branches → `new` → `dev` → `main`. Jenkins is in use; paid Nexus is paused by cost decision and is not a blocker.
