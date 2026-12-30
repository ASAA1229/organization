# organization — ASAA Organization Knowledge and Governance — Project Status

**Review date:** 2026-12-14
**Reporting window:** 2026-12-13 00:00–23:59 Asia/Kolkata
**Working branch:** new
**Evidence head before this documentation update:** 3e4b8eb6d356ce5d5554607e3dd45ad1e1f68a05

## Testing status — 2026-12-30

This is the current status. Older sections below are kept as history. Results come from the organization-wide test audit of 2026-12-29 and the CI runs named here.

| Measure | Result |
|---|---|
| Release on `main` | `48ad4f06` (2026-12-29); later commits change documentation only |
| Live on | Nothing to deploy; workflows only |
| Automated tests | 89 passed, 0 failed, 1 skipped |
| Coverage | Lines 84% (measured before the newest tests) |
| CI | Governance CI 52563269603, UptimeRobot report 52554686575: all passed |
| Features | No capability register; see the five epics below |

### Releases on `main`

| Repository | Release | Date | Tests at the release | Runs on |
|---|---|---|---|---|
| ASAA | `8921aaa2` | 2026-12-30 | 1,409 passed, 97 skipped | Render, Vercel |
| cloud | `7196fe27` | 2026-12-30 | 186 passed, 0 skipped | Render, Vercel |
| JARVIS | `8bae7430` | 2026-12-30 | 1,318 passed, 2 skipped | Oracle server |
| Configuration | `5a0a065b` | 2026-12-30 | 434 passed, 66 skipped in Platform CI | Oracle server, Vercel |
| organization | `48ad4f06` | 2026-12-29 | 89 passed, 1 skipped | Nothing to deploy |

Templates was terminated by the owner on 2026-12-30 and is no longer listed here. The audit table below is from the day before and still includes it.

No test failed. These counts come from different runs than the audit below, so the two tables should not be compared row by row.

### Test audit of 2026-12-29, all six repositories

| Repository | Tests passed | Skipped | Required checks passed | Still open |
|---|---:|---:|---:|---|
| ASAA | 1,138 | 29 | 8 of 10 | signed-in workflows, code scanning |
| JARVIS | 1,299 | 3 | 8 of 10 | end-to-end device runs, signed-in acceptance |
| Templates | 577 | 2 | 8 of 10 | signed-in acceptance, code scanning |
| Configuration | 473 | 47 | 6 of 10 | live identity tests, code scanning, load, employee portal |
| cloud | 142 | 5 | 8 of 10 | signed-in acceptance, load |
| organization | 89 | 1 | 4 of 5 | code scanning |
| **Total** | **3,718** | **87** | **42 of 55** | 10 pending, 3 blocked, 0 failed |

A blocked check needs the owner to sign in. Details are in `docs/PROJECT_STATUS.md` of each repository. This table is about testing, not about how much of each product is built.

### Finalised

On `main`, covered by checks, and confirmed working where it runs.

- UptimeRobot report runs from `main` and checks a service directly before calling it down.
- Registry, governance data and Markdown checks pass on `main`.
- cloud is in the project registry, which now lists the five active repositories.

### Implemented and tested

On `main` with passing automated tests. Not yet confirmed by use on the live system.

- Health probe and UptimeRobot report scripts.
- Two high-severity advisories in the Markdown linter are fixed.

### Implemented, testing pending

- Owner review of the evidence records.
- Four low-severity advisories that have no fix yet.
- Dependabot alerts and code scanning: both are off, an owner setting.

### Not implemented or not complete

- Risk owners, scoring and dates in the risk register.
- Shared ecosystem registry copies in ASAA, JARVIS, Configuration and cloud still list Templates.
- Configuration's identity realm still has the two Templates clients.

## Purpose and boundary

This is the organization knowledge and governance repository, not a product coding project. It owns the organization/project catalogue, policies, ownership and change-control registers, onboarding documentation, cross-project health and reporting. Governance scripts and tests are assessed only as controls for those responsibilities, not as a product application.

## Progress

**Current evidence-based progress: 45.0%** across five governance epics.

Scoring: VERIFIED COMPLETE = 1.00; IMPLEMENTED BUT NOT VERIFIED = 0.75; PARTIALLY COMPLETE = 0.50; NOT STARTED = 0; BLOCKED = 0. Each registered epic is equally weighted.

Calculation: (3 × 0.50 + 0 + 0.75) / 5 = 45.0%. The old 22% estimate is historical and not comparable.

## Component status

| Epic | State | Evidence / remaining acceptance |
|---|---|---|
| ORG-EPIC-01 — Organization overview and operating model | PARTIALLY COMPLETE | Governance registry and RACI structures exist; named owners and decision records remain incomplete. |
| ORG-EPIC-02 — Project knowledge catalogue | PARTIALLY COMPLETE | Registry covers five repositories but omits cloud; project-specific overviews/onboarding references are incomplete. |
| ORG-EPIC-03 — Fresher and contributor onboarding | NOT STARTED | No complete onboarding path was present in the current Markdown inventory. |
| ORG-EPIC-04 — Policies, standards and governance | PARTIALLY COMPLETE | Change-control rules and policy registries exist; promotion authorization failures and incomplete risk ownership remain. |
| ORG-EPIC-05 — Organization-wide monitoring and reporting | IMPLEMENTED BUT NOT VERIFIED | Governance, registry, docs and cross-project report jobs pass; registry/progress data are stale and not owner-accepted. |

## Previous-day activity — 13 December

- GitHub activity: 10 commits on new; 6 merged PRs (#32–#37).
- PRs #32–#37 merged for governance baseline, registry and branch synchronization/promotion.
- Merge commit on new: 3e4b8eb6d356ce5d5554607e3dd45ad1e1f68a05 (PR #36, dev to new synchronization).
- PR #35 change-control run 49024012117 failed: new-to-dev promotion lacked owner-authorized-promotion and the PR body omitted required sections. The PR was subsequently merged; this is recorded as a governance-control exception, not as monitor-authorized promotion.
- No issue was open. PR #38 was opened after the reporting window and remains open.

## CI and governance evidence

- Documentation validation run 49024012135 — PASS: Markdown formatting, links/anchors, references, generated status and onboarding checks.
- Governance CI run 49024008078 — PASS on the new branch evidence head.
- Cross-project health/risk report job in run 49024012117 — PASS.
- The overall run 49024012117 failed only in Change control / Evaluate pull request due to the PR #35 authorization/body findings.
- Current open PR #38 (dashboard mobile layout and non-blocking report builds) has governance run 49158892474 — PASS. This does not constitute merge or owner acceptance.

## Registry and governance gaps

- governance/registry/projects.json currently lists five repositories and omits cloud (Portfolio removed on 2026-12-20 by owner directive).
- governance/registry/requirements-progress.json has asOf 2026-11-30 and covers five repositories; its baseline percentages are historical planning estimates.
- governance/evidence/evidence.json records reviewed tasks as development-agent evidence, not owner-reviewed acceptance.
- governance/registry/risks.json has missing probability, impact, due date, residual risk and/or owner fields.
- governance/registry/change-control.json requires owner-authorized-promotion and complete PR body sections; PR #35 did not satisfy these controls.
- governance/registry/dependencies.json still marks Configuration-to-ASAA sync and CI artifact integration as planned; live contract evidence needs reconciliation.

These JSON registries are not modified by this documentation-only update. Their remediation remains owner/governance work.

## Current-state snapshot

- Repository: public, unarchived; default branch main.
- Standard branches present: fix, test, new, dev, main.
- Open issues: 0. Open PR: #38, head 6f25c81163cdd1206ae8f13b85a3a29c7e21e344, base new. GitHub releases: none.
- Governance/docs validation passes on the inspected new head; current PR #38 governance CI passes.
- No software deployment is applicable to this governance/documentation repository. Jenkins execution: NOT VERIFIED.

## Highest-impact remaining work

1. Add cloud to the authoritative project catalogue and refresh six-project progress data through an authorized registry change.
2. Reconcile requirements-progress to the current evidence and six-repository scope.
3. Complete contributor/fresher onboarding and project overview pages.
4. Assign accountable owners and complete risk probability/impact/due-date/residual-risk fields.
5. Enforce owner-authorized promotion and complete PR change-control sections before future promotions.
6. Review open PR #38 and verify branch protection settings through an authorized owner/admin readback.

No governance registry JSON, scripts, workflows or implementation files were changed. Branch promotion remains owner-controlled. Paid Nexus integration remains paused and is not a blocker.

## Monitoring addendum — 2026-12-15

**Previous-day window:** 2026-12-14 00:00–23:59 Asia/Kolkata. PR #38 (`fix-dashboard-mobile-ui` → `new`) was opened at 01:50 IST with commit `6f25c81163cdd1206ae8f13b85a3a29c7e21e344` (4 files; responsive dashboard/mobile layout and non-blocking report builds). Governance run 49158892474 passed. New-branch governance run 49205901604 initially failed Markdown lint because `docs/PROJECT_STATUS.md:60` had one trailing space (MD009); later runs 49205916923 and 49206033841 passed. Cross-project health/risk reporting passed in the failed-run matrix; governance validation itself passed. No issue changes or merges were found.

**Current-state snapshot (2026-12-15 08:17 IST):** PR #38 remains open. Scheduled main-branch refresh run 49369804803 passed at 00:43 IST today. Progress remains 45.0%; governance scope, registry, ownership, onboarding and change-control acceptance states are unchanged. Cloud remains absent from the six-entry project registry and requirements-progress data remains stale.

## Monitoring addendum — 2026-12-16

**Reporting window:** 2026-12-15 00:00–23:59 Asia/Kolkata. The scheduled main-branch refresh run 49369804803 passed at 00:43 IST. Eight documentation-only commits advanced `new` to `d0c2037ee67aed8f70109aaba03603485b13551a`; comparison confirms only the four authoritative Markdown tracking files changed. Initial documentation runs failed Markdown lint with MD012 at `docs/RELEASE_READINESS.md:23`; the spacing was corrected and final governance CI run 49450316111 passed at 08:22–08:23 IST. Markdown lint/link checks, governance tests, data-model/registry validation and cross-project health/risk reporting passed; change-control was skipped on the push run.

The same workflow's `npm ci` audit summary reported **6 vulnerabilities (3 low, 1 moderate, 2 high)**. Package-level advisory details were not emitted in the job log; remediation status is NOT VERIFIED and requires a full `npm audit` review. No issue or PR changed. PR #38 remains open and unchanged. The registry still covers six projects and omits cloud; requirements-progress remains dated 2026-11-30. The 45.0% score and five governance-epic states remain unchanged.

**Current-state snapshot (2026-12-16 08:50 IST):** This repository remains documentation/governance only; no software deployment is applicable. No GitHub release is recorded. Owner/risk completeness, seven-project registry reconciliation, onboarding and authorized change control remain open.

## Update — 2026-12-19

PR #38 (`fix-dashboard-mobile-ui`, responsive dashboard and non-blocking report builds) was merged into `new` as `2e6046e` on 2026-12-17. On 2026-12-19 the owner lifted the documentation freeze (`scripts/docs/config.json` `freeze.active: false`, `liftedOn: 2026-12-19`) and asked for documentation to be synchronized with code. The `fix-docs-sync` pull request restores the required documents (README, overview, `organization/`, `onboarding/`, `architecture/`, `governance/*.md`, `reports/`, `projects/`) rewritten against the current registry and code, and regenerates the status documents with the tooling. Until it is merged and reviewed, the epic states and the 45.0% score above are unchanged.

- Registry still lists six repositories; `cloud` is not registered. `requirements-progress.json` is still dated 2026-11-30.
- `npm audit` on 2026-12-19: 6 vulnerabilities (3 low, 1 moderate, 2 high), all through the development dependency `markdownlint-cli2` 0.18.1 (`markdown-it` advisories). The fix offered is `markdownlint-cli2` 0.25.0, a major upgrade; not applied (dependency changes need owner approval). The tool only runs in CI and locally on repository Markdown.
- Governance report run locally on 2026-12-19: gate fail, 3 errors, all Portfolio contract drift.

## Monitoring addendum — 2026-12-19 (reporting window 2026-12-18)

- No qualifying commit, PR/issue change, merge, release or Actions run occurred within the 2026-12-18 reporting window. Current `new` head `2e6046ec` contains PR #38's dashboard/report-build change merged on 2026-12-17 at 01:52 IST; it is not promoted to main. PR #38 is no longer open. New-head governance CI #297 / run 49895990549 passed on 2026-12-17 at 01:52 IST. Main head `7082006e` remains unchanged; its latest scheduled refresh #1 / run 49369804803 was 2026-12-15 at 00:43 IST.
- Governance data remains stale: `projects.json` lists six projects and omits cloud; `requirements-progress.json` is as of 2026-11-30 and contains six repositories; `risks.json` has 10 records with required owner/scoring/date fields missing; `dependencies.json` has 10 entries, all planned, and omits cloud.
- The latest install log on new-head governance CI #297 reported 6 npm vulnerabilities (3 low, 1 moderate, 2 high); package-level advisory triage is NOT VERIFIED. Overall remains 45.0%; this repository is documentation/governance, not a coding-project progress score.

## Monitoring addendum — 2026-12-20 (reporting window 2026-12-19)

- Previous-day governance/documentation activity: 12 commits; PR #39 (documentation freeze lifted and code/docs sync) merged at 13:57 IST, PR #40 (new → dev) merged at 15:14 IST, and PR #41 (dev → main) merged at 15:14 IST. No issue activity, GitHub release, or software deployment occurred.
- Actions window: 15 runs — 4 governance CI successes, 9 governance CI failures, and 2 documentation-check failures. Main-head governance CI #50472317053 passed on SHA `2c540d4016`. New-head governance CI #50472252618 failed Change control on SHA `a284290a78`; Documentation checks #50472252569 failed because `reports/DEVELOPMENT_CHECKPOINTS.md` is stale. Dev-head governance CI #50472302186 also failed Change control and Documentation checks #50472302141 failed the same generated-report check.
- Current snapshot: main `2c540d4016`, dev `a8c7094da8`, new `a284290a78`. Exact `fix` and `test` branches are absent; main/dev/new branch protection flags are true, but detailed classic rules remain NOT VERIFIED (GitHub integration 403; repository rulesets empty).
- Progress remains 45.0%; epic states unchanged. Governance promotion/publication remains NO-GO.
- Scope correction required: the authoritative registry still has six project entries and omits cloud. Portfolio remains an included project by owner instruction, but GitHub currently resolves it to `Guda-Abhishek/Portfolio`, outside the ASAA1229 organization. The registry must be reconciled to all seven monitored projects and the five Vercel projects through an owner-authorized JSON change; this monitor did not edit registry JSON.
- Highest-priority remediation: regenerate the generated checkpoint report with `node scripts/docs/generate-status.mjs`, rerun documentation/governance CI, reconcile the project/Vercel registry, complete risk owner/scoring/date fields, and require owner authorization plus complete PR body sections before any promotion.

## Evidence refinement — 2026-12-20 (branch protection inspection)

- Across ASAA, JARVIS, Templates, Portfolio, organization and Configuration, the GitHub branch-detail API reports `protected=true` on main/dev/new but `required_status_checks.enforcement_level=off` with empty `contexts`/`checks`. Repository rulesets are empty. The full classic branch-protection endpoint returns 403 to this integration, so required review count, admin enforcement and push restrictions remain NOT VERIFIED.
- cloud’s exact fix/test/new/dev/main branches are all `protected=false`; no repository rulesets exist. This is a confirmed fail-closed CI/review enforcement gap, not just a missing status report.

## Monitoring addendum — report date 2026-12-20

**Reporting window:** 2026-12-20 00:00–23:59 IST. **Current snapshot:** 2026-12-21 08:11 IST.

### Repository activity

- Eight Markdown-only commits advanced `new` during the window, updating the four authoritative tracking files between 08:25 and 08:30 IST. Commit SHAs: `e4e3f45f950d2401dff6a395581832d9faeb7fdb`, `1f8c4eb8d883571ef5cbb51c58e8f2acb48f1c00`, `3373d685fc8482a11294f2a1cc974cef7061d985`, `9e97eb0fe5e7e2af5d8958116a5cadb4a00d1a02`, `acc573474f76001147abf474eb579bff7b14fb76`, `a23214e294d411438db930391edd62c2072fd366`, `e876d8a8387f9eb04e67b6f6693492d17340068c`, `7f7376be4b8a9d883868c35720f3ba3785b94558`.
- No PR merge, issue change, GitHub release, or software deployment occurred within the window.

### Six-repository current progress snapshot

| Repository | Evidence-based progress |
|---|---:|
| ASAA | 55.0% |
| JARVIS | 54.2% |
| Templates | 65.0% |
| organization | 45.0% |
| Configuration | 54.2% |
| cloud | 37.6% normalized across 95 requirements |

The cloud headline's older 38.1%/86-row figure is a stale count; the generated traceability matrix contains 95 rows and the normalized result is 37.6%. This is a denominator correction, not an implementation regression.

### Current governance and platform evidence

- Current organization heads: main `2a00031b0dd2c2f25b5bc8994f59edc6141f4893`, dev `d2c4379020b866f50276a5227667c1be3e1880d2`, new `704a167503e1df9fbbb5aea61f0eb6a573017907`.
- Main governance CI #50672551699 failed registry validation: risks ORG-R05 and ORG-R07 reference unknown dependency `DEP-AI-GATEWAY`. New/dev governance runs #50672491540 and #50672534916 failed; detailed root cause for dev is NOT VERIFIED.
- Documentation checks #50672491518 (new) and #50672534832 (dev) failed because `reports/PROJECT_STATUS.md` and `reports/DEVELOPMENT_CHECKPOINTS.md` are stale. Markdown formatting, links, registry consistency and onboarding checks passed in the new run.
- Current PR #44, governance baseline repair, is open on `new` at head `167a85d9c6619fa7d9a074cc90ab952b2cd8a6ad`; Documentation checks #50674751993 and governance CI #50674752065 passed. At the pre-update snapshot it was mergeable/clean; after the monitoring documentation commit advanced the base, current mergeability is NOT VERIFIED (API reports unknown). Owner review/merge remains pending.
- The authoritative project registry still lacks cloud; requirements-progress remains dated 2026-11-30; dependency and risk ownership/scoring fields remain incomplete. JSON registries were not changed under this Markdown-only monitoring write scope.
- Vercel team access is available for five projects; deployment metadata was inspected. Runtime/function and end-to-end HTTP acceptance remain NOT VERIFIED. Render dashboard/service access is unavailable; current service deployment/runtime evidence remains NOT VERIFIED.
