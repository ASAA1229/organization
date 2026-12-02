# ASAA1229 Organization Monitoring Report

**Assessment date:** 2026-12-02  
**Assessment window:** 08:24–08:26 IST  
**Scope:** All six repositories under ASAA1229  
**Branching rule:** documentation-only work on each repository's designated `new` branch  
**Release posture:** all five product repositories remain **NO-GO**; the organization repository is a documentation/governance repository, not a product release.

## Executive summary

| Repository | Progress | Current exact-head CI / workflow posture | Release / acceptance |
|---|---:|---|---|
| ASAA | **47.9%** | Main application checks passed; dev Organization gates failed. Current new head has no observed run. | NO-GO — production identity, security, UAT, recovery and operations remain open |
| JARVIS | **65.0%** | JARVIS CI passed on pre-refresh new head; documentation-refresh run on final new head is IN_PROGRESS. Dev Organization gates failed. | NO-GO — physical Windows and Android acceptance remain open |
| Portfolio | **55.6%** | Current new CI failed high/critical dependency-vulnerability gate; E2E and browser audit skipped. The same failure recurred on the documentation-refresh head. | NO-GO — vulnerability, hosted storage, CMS/profile, accessibility and owner gates remain open |
| Templates | **73.3%** | Current new CI failed high/critical dependency audit; container/static-security and generated-project jobs passed. Documentation-refresh CI is IN_PROGRESS. | NO-GO — isolation, accessibility, native Linux/AIX, operations and owner gates remain open |
| Configuration | **50.0%** | Organization Policy CI failed on current new and again on the documentation-refresh head. Platform CI on the current head is NOT TESTED. | NO-GO — policy approval and endpoint/identity operational gates remain open |
| organization | **62.5%** | Governance CI failed Markdown lint on the pre-refresh head; governance and cross-project report jobs passed. Documentation-refresh CI is IN_PROGRESS. | Governance documentation remains in progress; not a product release |

**Organization-wide progress indicator: 59.1%**, the equal-weight arithmetic mean of the six repository estimates. It is a workstream progress indicator, not release readiness, production maturity or owner acceptance. The earlier same-day estimate of 60.0% used a less explicit 68.0% organization-repository score and is superseded by the consistent breakdown below. The earlier report `ORGANIZATION_MONITORING_2026-12-02.md` is preserved as history.

## Scoring method

All six repository estimates use the same evidence-weighted workstream scale:

- **1.00** — complete and verified within the defined epic/workstream scope.
- **0.75** — implementation exists, but integration or acceptance is incomplete.
- **0.50** — partial implementation or foundational assets exist.
- **0.25** — planned/partial scope with limited evidence; used conservatively for ASAA's shared-ecosystem epic.
- **0.00** — planned, not started, pending, or externally blocked.

Repository progress = sum of workstream credits ÷ number of tracked epics/workstreams × 100. A scoped workstream score does not imply production operation, owner acceptance or release readiness.

| Repository | Evidence-backed calculation | Result |
|---|---|---:|
| ASAA | 11 partial × 0.50 + 1 planned/partial × 0.25; ÷ 12 epics | **47.9%** |
| JARVIS | 4 complete/verified × 1.00 + 5 partial × 0.50 + 1 externally blocked × 0.00; ÷ 10 epics | **65.0%** |
| Portfolio | 4 implemented × 0.75 + 4 partial × 0.50 + 1 pending × 0.00; ÷ 9 epics | **55.6%** |
| Templates | 8 complete locally × 1.00 + 6 partial × 0.50 + 1 externally blocked × 0.00; ÷ 15 RG workstreams | **73.3%** |
| Configuration | 6 partial/asset-present × 0.50; ÷ 6 workstreams | **50.0%** |
| organization | 5 implemented but not fully integrated/accepted × 0.75 + 5 partial × 0.50; ÷ 10 governance domains | **62.5%** |

For the organization repository, the ten domains are charter/operating model, governance/decision rights, policies/change control, engineering standards, architecture/integration, requirements baseline, project portfolio mapping, onboarding, risk/decision registers, and reporting/documentation automation. No domain is counted complete/accepted; Markdown lint currently fails and cross-repository integration is not verified.

## Repository inventory and branch heads

All six repositories are public, unarchived and use `main` as the default branch. The five standard branches exist in every repository. The following heads were observed before this monitoring refresh's documentation-only commits:

| Repository | `main` | `dev` | `new` (pre-refresh) | `fix` | `test` |
|---|---|---|---|---|---|
| ASAA | `0775d5de4b646c4b2476270e08e305bc5b44cd93` | `0905e9e8a790e1e018379605573819de5030058e` | `b536d79914546e8e78e5e4ad977f0b6861a80199` | `0ae8621ee3eed3fcb19053a68a5e36d7e713f5ae` | `0ae8621ee3eed3fcb19053a68a5e36d7e713f5ae` |
| JARVIS | `9874151b48865ea693b1d0aa80b7300efb3b42f8` | `35f2a195f86ba74c2ecc707d602ca3ddff40fe8e` | `597ea7237c0602b52ba9fe6bbca693183e2d4884` | `09f336896dcea929dcec0762fcb0e6157051dcaa` | `09f336896dcea929dcec0762fcb0e6157051dcaa` |
| Portfolio | `ed497af83e4235521835f6077323821bcf9cc47a` | `907e6423bc9bc9aabc079572d761cf6a0d821add` | `063ae42d4ab34f2ca13a9d7f8a5b85cbc5a9ad66` | `5aa4fa5e44d3b422bf901fe229b90b7295d772fe` | `5aa4fa5e44d3b422bf901fe229b90b7295d772fe` |
| Templates | `07ec33bf69739abbbd24db906b4b7c65b3e6c75e` | `088bfe3d293be1bf6cbd2c975aa1512ff61752c6` | `32177eb19287fe74abfd2a80c59288639325eeb0` | `45ece0e63eceea2144d4f663d619525cb6682e72` | `45ece0e63eceea2144d4f663d619525cb6682e72` |
| Configuration | `8e90c01cda16ca77edcb563540c45d87b1806c02` | `2a00892d2a0760dff821dbcdd5661bab441e98e3` | `1c752658e9ae76c7bdf7578ce4576ed30d5ea1c3` | `c6056aeaa19b09bc2be504dee9585ced667b47fa` | `c6056aeaa19b09bc2be504dee9585ced667b47fa` |
| organization | `29b81e52cb19aabb5637954558836323f27bd771` | `7c612df3dcbfd929f905533b8f090a9f8a81d723` | `7cf03ba0ae5e536bc96153e59328409ce366a857` | `ba45950edf8983f50281d3ff61d1c987af58f125` | `ba45950edf8983f50281d3ff61d1c987af58f125` |

### Latest main-branch commit evidence

| Repository | Main head | Commit date (UTC) | Subject |
|---|---|---|---|
| ASAA | `0775d5de4b646c4b2476270e08e305bc5b44cd93` | 2026-12-01 19:35:18 | Merge PR #45 from dev |
| JARVIS | `9874151b48865ea693b1d0aa80b7300efb3b42f8` | 2026-12-01 19:31:17 | Merge PR #120 from dev |
| Portfolio | `ed497af83e4235521835f6077323821bcf9cc47a` | 2026-12-01 19:32:55 | Merge PR #55 from dev |
| Templates | `07ec33bf69739abbbd24db906b4b7c65b3e6c75e` | 2026-11-24 17:30:13 | Merge PR #21 from dev |
| Configuration | `8e90c01cda16ca77edcb563540c45d87b1806c02` | 2026-11-24 17:34:07 | Merge PR #17 from dev |
| organization | `29b81e52cb19aabb5637954558836323f27bd771` | 2026-11-24 17:32:24 | Merge PR #16 from dev |

The `new` heads at the start of this run were documentation commits from 2026-12-01 around 19:56–19:57 UTC. No branch promotion was performed by this monitoring pass.

## Open issues and pull requests

Organization-scoped GitHub searches returned **0 open issues** and **0 open pull requests** across the six repositories at the assessment time. This does not imply that all work is complete; remaining work is tracked in the project registers and workflow evidence.

## Branch protection and change control

Current branch listings report `protected: true` for `main`, `dev` and `new` in each repository (18/30 standard branch refs), and `protected: false` for `fix` and `test` in each repository (12/30).

The last detailed protection readback in `governance/BRANCH_PROTECTION_STATUS.md` is dated 2026-12-01. It records that the 18 protections block force pushes and deletion, but require **no pull-request reviews**, **no status checks**, have **no push restrictions**, and do **not** enforce rules for administrators. A fresh protection-details API read returned HTTP 403 for all six repositories, so these detailed settings are not re-verified in this pass. The current protected flag must not be mistaken for full review/check enforcement.

**Risk: HIGH.** Owner-approved strict branch policy is not fully evidenced by the current settings. Do not change repository settings in this task. Required promotion sequence remains working branches → `new` → `dev` → `main`. The owner controls promotion timing; this is not an engineering blocker.

## GitHub Actions evidence and failed jobs

Workflow results are scoped to their exact branch and SHA. Runs on older commits are historical evidence only; a green job on an older SHA does not prove the current head. Runs triggered by this documentation refresh are identified separately below.

| Repository | Branch / SHA | Run ID and result | Job-level evidence |
|---|---|---|---|
| ASAA | `main` / `0775d5de4b646c4b2476270e08e305bc5b44cd93` | 46728025408, 46728025118, 46728024987, 46728024815 — **all success** | Monitoring rules, Web CI, API quality and PostgreSQL integration passed |
| ASAA | `dev` / `0905e9e8a790e1e018379605573819de5030058e` | 46727993228, 46727993209, 46727993169, 46727993168 — **success**; 46727994941 — **failure** | Application checks passed; Organization gates failed in Change control / Evaluate pull request and Organization policy / Cross-repository policy checks |
| ASAA | older `new` / `4551096a0c63497ee34b3f294fc9333976008827` | 46727900069, 46727900110, 46727900086, 46727899748 — **success**; 46727900916 — **failure** | Application checks passed; Organization gates failed. Current pre-refresh head `b536d799...` had no observed run (**NOT TESTED**) |
| JARVIS | pre-refresh `new` / `597ea7237c0602b52ba9fe6bbca693183e2d4884` | 46732068574 — **success** | JARVIS CI passed. Organization gates on this exact head were NOT TESTED |
| JARVIS | `dev` / `35f2a195f86ba74c2ecc707d602ca3ddff40fe8e` | 46727175562 — **failure** | Change control / Evaluate pull request and Organization policy / Cross-repository policy checks failed |
| JARVIS | older `new` / `f5e26a6a5b5e277e0768d618ce3cfed8a26010f4` | 46727054347 — **success**; 46727055043 — **failure** | Product CI passed; Organization gates failed on that older SHA |
| Portfolio | current pre-refresh `new` / `063ae42d4ab34f2ca13a9d7f8a5b85cbc5a9ad66` | 46732077182 — **failure** | Verify job failed at “Dependency vulnerability gate (high or critical fails)”; E2E and browser-audit were skipped |
| Portfolio | older `new` / `fa0207427703e8b73c72488e5ddfeda641ce7635` | 46727432419, 46727432179 — **success**; 46727433273 — **failure** | Portfolio CI/Artifact Integrity and Verify portfolio passed; Organization gates failed |
| Portfolio | `dev` / `907e6423bc9bc9aabc079572d761cf6a0d821add` | 46727468244 — **success**; 46727543577 — **failure** | Verify portfolio passed; Organization gates failed |
| Templates | current pre-refresh `new` / `32177eb19287fe74abfd2a80c59288639325eeb0` | 46732088764 — **failure** | Container build/static security and generated-project install/build passed; format/lint/typecheck/test/build job failed at high/critical dependency audit |
| Templates | older `new` / `1e3fafa763ea501908a942c193ec037d156266fc` | 46723386539 — **success** | CI passed on that older SHA only |
| Configuration | current pre-refresh `new` / `1c752658e9ae76c7bdf7578ce4576ed30d5ea1c3` | 46732096979 — **failure** | Cross-repository policy and configuration checks failed at “Run cross-repository policy checks”; exact findings NOT VERIFIED |
| Configuration | older `new` / `dced340a46fa12c079bfa85e6f4936fd34095e3f` | 46725459681 — **failure**; 46725459263 — **failure** | Platform CI failed at dependency approval/container-image verification; Organization Policy CI failed. Other listed platform jobs passed on that older SHA. Current-head Platform CI is NOT TESTED |
| organization | current pre-refresh `new` / `7cf03ba0ae5e536bc96153e59328409ce366a857` | 46732258431 — **failure** | Markdown lint failed; governance and cross-project health-report jobs passed; change-control was skipped. Exact lint file/diagnostic NOT VERIFIED |

### Documentation-refresh workflow runs

The documentation-only commits below triggered new CI runs. Their outcomes are separate from the pre-refresh evidence above.

| Repository | Final `new` head after documentation updates | Run ID | State at last check |
|---|---|---:|---|
| ASAA | `a3cbff78974493d982d2b8c1f998f371f6fd29fe` | No new run observed | **NOT TESTED** |
| JARVIS | `b9642ec96869e72ecd73d2258725ccd845e6b40d` | 46798481767 | **IN_PROGRESS** |
| Portfolio | `43b332e4a251f9a6132ce730264dd7517d9f0068` | 46798524528 | **FAILURE** — dependency vulnerability gate; E2E/browser audit skipped |
| Templates | `ceb0df17a24f1e9a25f4179011e6fcdc5c9e743f` | 46798576128 | **IN_PROGRESS** |
| Configuration | `edf8a2140d6bff538fb61ae35e88bda06216a160` | 46798632372 | **FAILURE** — cross-repository policy check |
| organization | `09294ecc96c75fbbdce8a24f2c8320d6c27a463e` | 46798763710 | **IN_PROGRESS** |

The current Portfolio refresh run 46798524528 again failed at the high/critical dependency-vulnerability gate; E2E and browser-audit were skipped. The current Configuration refresh run 46798632372 again failed at “Run cross-repository policy checks”. JARVIS, Templates and organization were still in progress at the last check. No success is inferred for in-progress or missing runs.

### Configuration policy evidence limitation

The stored `reports/policy-check-current.json` was generated 2026-11-27 (blob `ed1ec90247cb09b9921a7a2bb7837d4d48716814`). It contains five approval findings (three warnings and two informational), with a pass gate at that generation time. The 2026-11-25 report records 197/197 approved/current. These are historical and do not override the 2026-12-01 and 2026-12-02 failed current-head policy workflows. Detailed current workflow logs were not available; exact current policy findings are **NOT VERIFIED**.

## Project status, pending work and release readiness

### ASAA — 47.9%, NO-GO

- **Development:** 11 partial epics and one planned/partial shared-ecosystem epic; project remains a broad enterprise operating platform with incomplete business domains.
- **Testing:** main application/API/Web/PostgreSQL checks passed; dev application checks passed. Organization gates failed on dev and on older new SHA. Current post-refresh new head has no run.
- **DevOps/integration:** deployment rehearsal on an older commit is not current production evidence. Production database/hosting, identity-provider/MFA lifecycle, tenant/record isolation, independent security, business workflow UAT, approved RPO/RTO, production restore, monitoring and named operations remain open.
- **Next work:** diagnose change-control/policy failures; run checks on current new head; close production identity, authorization, UAT, security and recovery evidence.

### JARVIS — 65.0%, NO-GO

- **Development:** four locally verified epics, five partial and one externally blocked.
- **Testing:** JARVIS CI passed on pre-refresh new SHA; the current documentation-refresh run was still in progress. Dev Organization gates failed.
- **DevOps/integration:** physical MSI Windows voice/microphone/wake-word/Notepad acceptance; both Android phones' enrollment/session/authenticator/recovery; real-platform adapter validation; DAG crash/restart acceptance; live Jenkins/artifact lifecycle and owner acceptance remain open.
- **Next work:** diagnose dev Organization gates; complete physical Windows and Android validation; verify operational recovery and Jenkins integration. Nexus is intentionally paused and is not a blocker.

### Portfolio — 55.6%, NO-GO

- **Development:** four implemented, four partial and one pending epic.
- **Testing:** current new CI failed the high/critical dependency-vulnerability gate; E2E and browser audit were skipped. Older passing runs are not current-head proof.
- **DevOps/integration:** hosted R2/storage, profile/CMS and admin upload lifecycle, JARVIS gateway, manual accessibility, INP/performance, deployment, monitoring, backup/restore, rollback and owner acceptance remain open.
- **Next work:** obtain full vulnerability advisory details and remediate through separately authorized dependency work; rerun full CI; close hosted storage, profile/content, accessibility/performance and release gates. Portfolio administrator-role decisions are settled, not blockers.

### Templates — 73.3%, NO-GO

- **Development:** eight RG workstreams complete locally, six partial, one externally blocked.
- **Testing:** current new CI failed high/critical dependency audit; container/static-security and generated-project install/build jobs passed. Documentation-refresh CI was still in progress.
- **DevOps/integration:** live isolated execution/resource/network/filesystem controls, manual screen-reader review, native Linux/AIX Environment Snapshot with TXT/JSON and CMM ICG/ACQ/ISS output, backup/restore, monitoring, rollback and owner acceptance remain open.
- **Next work:** retrieve audit findings and rerun exact-head CI; validate live isolation and native host behavior. Jenkins is in use; paid Nexus is paused and is not a blocker.

### Configuration — 50.0%, NO-GO

- **Development:** six workstreams remain partial/asset-present; none is counted complete.
- **Testing:** Organization Policy CI failed on the current head and again on the documentation-refresh head. Platform CI on the current head is NOT TESTED; its last observed run on older SHA failed dependency approval.
- **DevOps/integration:** exact dependency and approval delta, immutable image references, endpoint-agent/device enrollment, authenticator/MFA recovery, signed policy distribution, package provenance/install/update/rollback, audit integrity and backup/restore need current verification.
- **Next work:** diagnose current policy CI from full logs; review approval-record conflicts/missing references and dependency/image delta; preserve IIP-1/IIP-3 and do not silently refresh the snapshot.

### organization — 62.5%, documentation/governance in progress

- **Development:** charter, operating model, governance, policies, engineering standards, requirements, architecture, portfolio profiles, onboarding, registers and documentation tooling exist; cross-project integration and named risk/dependency owners remain incomplete.
- **Testing/DevOps:** current governance CI failed Markdown lint on pre-refresh head; governance and cross-project report jobs passed. Documentation-refresh CI was still in progress. The exact Markdown lint diagnostic is NOT VERIFIED.
- **Next work:** retrieve failed-job logs and correct Markdown-only formatting; keep project profiles, requirements, risk registers and progress reports synchronized; establish cross-project integration evidence and named governance owners.

## Organization-wide critical risks and controls

1. **Branch enforcement is incomplete (HIGH):** 18/30 standard refs show protected flags; fix/test are unprotected. The detailed readback indicates no required reviews/status checks and no administrator enforcement. Do not claim strict PR/check enforcement.
2. **Dependency security gates are failing (HIGH):** Portfolio and Templates current new CI fail high/critical dependency audit. Advisory details are NOT VERIFIED; preserve the gates.
3. **Configuration policy gate is failing (HIGH):** current Organization Policy CI fails; exact current findings are NOT VERIFIED. Do not weaken dependency approval or immutable image pinning.
4. **Cross-repository change control is failing (HIGH):** ASAA and JARVIS dev Organization gates failed in change-control and cross-repository policy jobs. Diagnose exact policy output before treating these as application defects.
5. **Organization docs CI is failing (MEDIUM):** Markdown lint failed on the current pre-refresh head; exact file/diagnostic is NOT VERIFIED.
6. **Product release acceptance remains incomplete (CRITICAL):** physical devices, hosted/runtime integrations, independent security, recovery/rollback, business UAT and owner acceptance remain open across the product portfolio.

## Operating decisions preserved

- Branch promotion timing is controlled by the owner and is not a blocker. No promotion was performed.
- Jenkins is in use.
- Paid Nexus integration is intentionally paused and is not a blocker.
- Zero-cost/local-first and dummy-data constraints remain in force where applicable.
- No paid service was activated; no secrets or sensitive values were read or changed.

## Documentation-only execution record

The following documentation-only updates were committed on the designated `new` branches. All changed paths in these updates are Markdown; no source code, configuration code, scripts, workflows, tests, dependencies, secrets, binaries or other implementation files were changed.

| Repository | Final documentation commit on `new` | Markdown updates |
|---|---|---|
| ASAA | `a3cbff78974493d982d2b8c1f998f371f6fd29fe` | `docs/PROJECT_STATUS.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md`, `docs/RELEASE_READINESS.md` |
| JARVIS | `b9642ec96869e72ecd73d2258725ccd845e6b40d` | `docs/PROJECT_STATUS.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md`, `docs/RELEASE_READINESS.md` |
| Portfolio | `43b332e4a251f9a6132ce730264dd7517d9f0068` | `docs/PROJECT_STATUS.md`, `EPIC_STATUS.md`, `PENDING_WORK_REGISTER.md`, `docs/RELEASE_READINESS.md` |
| Templates | `ceb0df17a24f1e9a25f4179011e6fcdc5c9e743f` | `docs/PROJECT_STATUS.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md`, new `docs/RELEASE_READINESS.md` |
| Configuration | `edf8a2140d6bff538fb61ae35e88bda06216a160` | `docs/PROJECT_STATUS.md`, `docs/EPIC_STATUS.md`, `docs/PENDING_WORK_REGISTER.md`, new `docs/RELEASE_READINESS.md` |
| organization | `09294ecc96c75fbbdce8a24f2c8320d6c27a463e` before this report commit | `README.md`, `reports/ORGANIZATION_STATUS.md`, `reports/PROJECT_STATUS.md`, `docs/portfolio/PROJECT_PORTFOLIO.md`, `governance/BRANCH_PROTECTION_STATUS.md`, `reports/RISK_AND_DEPENDENCY_REGISTER.md` |

The earlier same-day report remains unchanged for historical traceability. No PRs were opened, no branches were promoted, no repository settings were changed, and no deployment or release action was taken.

## Monitoring limitations and next cycle

- This is a point-in-time snapshot. In-progress workflow runs must be checked again before claiming success.
- Current Organization gates/policy failure logs and dependency advisory details were not accessible; the affected findings are marked **NOT VERIFIED**.
- Branch-protection details returned HTTP 403; the current protected flags and last detailed 2026-12-01 readback are reported separately.
- A missing exact-head workflow is **NOT TESTED**, not PASS.
- Continue to preserve historical reports and recalculate percentages only when epic/workstream classifications or their supporting evidence change.

## Post-refresh CI reconciliation — 2026-12-02 08:28 IST

A second poll completed some documentation-refresh workflows after the table above was captured:

| Repository | Final documentation head | Run ID | Final/last observed result |
|---|---|---:|---|
| ASAA | `a3cbff78974493d982d2b8c1f998f371f6fd29fe` | No run observed | **NOT TESTED** |
| JARVIS | `b9642ec96869e72ecd73d2258725ccd845e6b40d` | 46798481767 | **SUCCESS** |
| Portfolio | `43b332e4a251f9a6132ce730264dd7517d9f0068` | 46798524528 | **FAILURE** — high/critical dependency-vulnerability gate; E2E and browser-audit skipped |
| Templates | `ceb0df17a24f1e9a25f4179011e6fcdc5c9e743f` | 46798576128 | **FAILURE** — high/critical dependency audit; container/static-security and generated-project jobs passed |
| Configuration | `edf8a2140d6bff538fb61ae35e88bda06216a160` | 46798632372 | **FAILURE** — cross-repository policy-check step |
| organization | `2891cf07fc329edf6d6ac36b24de2e53f5706492` | 46798994370 | **IN_PROGRESS** at last poll; governance job passed, Markdown lint and cross-project health-report jobs still running, change-control skipped |

The JARVIS documentation-refresh CI pass does not change its 65.0% progress or close physical-device/acceptance gates. Portfolio, Templates and Configuration failures confirm that the security/policy gates remain open on the final documentation heads; the exact vulnerability advisory IDs and Configuration policy findings remain NOT VERIFIED. The organization run is still in progress, so no final conclusion is recorded for it. The report's own latest commit is also awaiting any newly triggered workflow evidence.

## Organization workflow completion — 2026-12-02

Documentation-refresh run 46798994370 on `organization:new` head `2891cf07fc329edf6d6ac36b24de2e53f5706492` completed with **FAILURE**. The governance job and cross-project health/risk report job passed; Markdown lint failed; change-control was skipped. The exact lint diagnostic remains NOT VERIFIED because the job log output was unavailable.

The final report reconciliation commit is `7222129752b831d7e41218c692c40134a9d76eb2`. No workflow run for that exact report commit was observed at the last check (**NOT TESTED**). This does not change the organization repository's 62.5% documentation/governance estimate; Markdown validation remains a partial domain, not a completed gate.
