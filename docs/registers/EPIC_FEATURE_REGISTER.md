# Epic and Feature Register

Rollup of each repository's own epic register (the source of truth) at the `origin/new` commit shown. Wording is the repository's, shortened. "Local" evidence is not CI evidence. No epic below has an acceptance or release record in `governance/evidence/evidence.json`, so none is Accepted or Released. Task-level status for all 286 registered tasks: [TASK_REGISTER.md](TASK_REGISTER.md). Cross-project tables: [GENERATED_REGISTRY_TABLES.md](GENERATED_REGISTRY_TABLES.md).

Status vocabulary: Completed (implemented, local evidence cited), Partial, Pending, Blocked, NOT_YET_AVAILABLE.

## Configuration (`f5612e7`)

See [Configuration features](../../projects/Configuration/FEATURES.md). Completed (merged to `new`, local tests): policy checks, environments, Keycloak realm with TOTP policy, core libraries, Windows agent, backend API, MFA lifecycle, web admin and portal, endpoint architecture. Partial: identity acceptance. Pending: live Keycloak end-to-end, production hardening. NOT_YET_AVAILABLE: Windows enforcement and real-device evidence.

## ASAA (`5b934f1`, source `docs/EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Governance and organization administration | Partial |
| E02 Identity, authentication, authorization | Partial; real provider Pending |
| E03 People and workforce lifecycle | Partial; provider sync Pending |
| E04 Payroll, leave, timesheets, expenses | Partial |
| E05 Supplier, procurement and AP | Partial |
| E06 AR, customer and commercial | Partial |
| E07 Project, product and service delivery | Pending (planned, unverified) |
| E08 Analytics and reporting | Partial |
| E09 Security, privacy, audit | Partial |
| E10 CI/CD, release, operations | Partial |
| E11 Backup, recovery, continuity | Partial; RPO/RTO approval Pending |
| E12 Shared ecosystem and data integration | Pending / partial; contracts pending |

## JARVIS (`682d32b`, source `docs/EPIC_REGISTER.md`)

| Epic | Status (repository wording) |
|---|---|
| E01 Core runtime and agents | Partial |
| E02 Workflow orchestration (DAG) | Complete and verified locally |
| E03 Capability catalogue and safe tools | Complete and verified locally |
| E04 Windows desktop and developer automation | Partial |
| E05 Android and per-device sessions | Blocked by external dependency |
| E06 Voice, wake word, audio privacy | Partial |
| E07 Local and cloud AI providers | Complete and verified locally |
| E08 Security, trust, human approval | Complete and verified locally |
| E09 CI/CD, Jenkins, Nexus | Partial; live providers disabled |
| E10 Monitoring, audit, recovery | Partial |

## Templates (`a770600`, source `docs/EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Platform foundation | Completed locally; one coordinator re-run of validate failed at API typecheck (recorded in the repository register) |
| E02 Access, roles, governance | Completed locally |
| E03 Taxonomy and sectors | Partial (25 demo packages) |
| E04 Catalog and lifecycle | Completed locally |
| E05 Visual builder and source configuration | Partial |
| E06 Workspaces and versioning | Completed locally |
| E07 AI-assisted creation | Pending (target scope) |
| E08 ZIP, GitHub, deployment pathways | Partial (ZIP only; Git hand-off and deployment not authorized) |
| E09 QA, security, documentation | Completed locally |
| E10 Offline Linux/AIX snapshot | In development |
| E11 Operations, monitoring, connectors | Partial; live Jenkins/Nexus Pending |

## Portfolio (`c43783b`, source `EPIC_REGISTER.md`)

| Epic | Status |
|---|---|
| E01 Build stability | Completed locally; Vitest suite flaky per repository |
| E02 Four profiles and content architecture | Completed locally |
| E03 Cinematic UI, navigation, responsive | Completed locally |
| E04 Profile content and career sections | Completed locally; owner factual review Pending |
| E05 Resume manager | Partial; hosted storage untested |
| E06 Image and media manager | Partial; hosted storage untested |
| E07 AI intro, chat, voice | Partial; real JARVIS gateway untested |
| E08 Accessibility, security, performance | Partial; INP above target per repository |
| E09 QA, publishing, release | Pending; release status NO-GO |

## organization

Governance engine, registry, validation and change control: 39 of 55 tasks IMPLEMENTED and integrated on `new` per the [task register](TASK_REGISTER.md); none tested, accepted or released by evidence record. Docs quality CI (lint and links) added in this change set.

## Staleness

Repository registers carry 2026-11-14 to 2026-11-27 dates. Re-read them before quoting status; this page is a rollup, not fresh test evidence.

Current monitoring reference — 2026-12-02: organization documentation/governance readiness estimate 68.0%; governance CI passed on new. Product project estimates and outstanding gates are maintained in the [current monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-02.md). The organization repository is documentation/governance-only, not a product-code repository.

## Monitoring rollup — 2026-12-04

The organization rollup was rechecked against each repository's current `new` head and exact-head workflow evidence. The progress method is 1.00 for complete, 0.75 for implemented but not fully integrated/accepted, 0.50 for partial and 0.00 for planned/pending/blocked. Current scores remain ASAA 47.9%, JARVIS 65.0%, Portfolio 55.6%, Templates 73.3%, Configuration 50.0% and organization 62.5%; the six-repository equal-weight mean is 59.1%. No epic classification changed.

Current source heads and CI/security findings are in the [2026-12-04 organization monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-04_0838IST.md). JARVIS and organization passed exact-head CI; Portfolio and Templates failed high-severity dependency gates; Configuration failed dependency approval; ASAA exact-head CI is NOT TESTED. Local implementation completion is not acceptance or release evidence.

## Monitoring rollup — 2026-12-05 08:34 IST

The current weighted epic/workstream scores remain ASAA 47.9%, JARVIS 65.0%, Portfolio 55.6%, Templates 73.3%, Configuration 50.0% and organization 62.5%; equal-weight six-repository mean **59.1%**. Method: complete 1.00, implemented but not fully integrated/accepted 0.75, partial 0.50, planned/partial 0.25, pending/not started/externally blocked 0.00. No epic classification changed.

Latest exact-head evidence: JARVIS CI PASS (47257366494); organization governance/Markdown/link/cross-project report PASS (47257864635; change-control skipped); Portfolio CI FAIL at high-severity ws audit (47257404591); Templates CI FAIL at high-severity minimatch audit (47257441267); Configuration policy CI FAIL (47257477863); ASAA current new head NOT TESTED. Local implementation completion is not acceptance or release evidence.

See the [2026-12-05 organization monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-05_0834IST.md) for exact SHAs, branch heads, workflow IDs, job results, risks and remaining work.

## Monitoring rollup — 2026-12-06 08:36 IST

The current weighted epic/workstream scores remain ASAA 47.9%, JARVIS 65.0%, Portfolio 55.6%, Templates 73.3%, Configuration 50.0% and organization 62.5%; equal-weight six-repository mean **59.1%**. Method: complete 1.00, implemented but not fully integrated/accepted 0.75, partial 0.50, planned/partial 0.25, pending/not started/externally blocked 0.00. No development, testing, integration or acceptance classification changed.

Current evidence: JARVIS exact-head CI 47257366494 passed with extension-host skipped; Portfolio exact-head CI 47257404591 failed high-severity `ws` audit; Templates exact-head CI 47257441267 failed high-severity `minimatch` audit while container/static-security and generated-project jobs passed; Configuration exact-head policy CI 47257477863 failed dependency approval; ASAA exact-head CI is NOT TESTED; organization governance CI 47471397380 passed with change-control skipped. The new product documentation-head runs were still pending/in progress at last poll; see the [2026-12-06 monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-06_0836IST.md).

No epic is accepted or released by aggregate progress or CI alone. Preserve all repository-owned epic IDs and acceptance states.

## Monitoring rollup — 2026-12-07 08:53 IST

The current weighted epic/workstream scores remain ASAA **47.9%**, JARVIS **65.0%**, Portfolio **55.6%**, Templates **73.3%**, Configuration **50.0%** and organization **62.5%**; equal-weight six-repository mean **59.1%**. Method: complete 1.00; implemented but not fully integrated/accepted 0.75; partial 0.50; planned/partial 0.25; pending/not started/externally blocked 0.00. No development, testing, integration or acceptance classification changed.

Current exact-head evidence: ASAA `new` `d661c120f787bc2c380ba31426061484014e9401` NOT TESTED; JARVIS `a4d6862aab9034583cb07b1fcfab468ecc5bc217` CI PASS (47602147913; extension-host skipped); Portfolio `c99a6e8fe0f8787ceb813baed16e209814c36e78` CI FAIL (47601784807, high-severity `ws` audit); Templates `1217d7e6740ae7d76d951634253eac1fee844477` CI FAIL (47601809076, high-severity `minimatch` audit); Configuration `8fc06eb5dcfe8a10a347922df417d6b1dcfc496c` policy FAIL (47601842135; Platform CI NOT TESTED); organization `10eff38d660bcc98f48997a523ff6dea63df99d1` governance PASS (47602171791; Change control skipped).

No epic below is Accepted or Released by aggregate progress or CI alone. Preserve repository-owned epic IDs and owner-acceptance states. See [the 2026-12-07 monitoring report](https://github.com/ASAA1229/organization/blob/new/reports/ORGANIZATION_MONITORING_2026-12-07_0853IST.md) for the full evidence and remaining work.

## Monitoring rollup — 2026-12-08 08:40 IST

The current weighted epic/workstream scores remain ASAA **47.9%**, JARVIS **65.0%**, Portfolio **55.6%**, Templates **73.3%**, Configuration **50.0%** and organization **62.5%**; equal-weight six-repository mean **59.1%**. Method: complete 1.00; implemented but not fully integrated/accepted 0.75; partial 0.50; planned/partial 0.25; pending/not started/externally blocked 0.00. Denominators are 12 ASAA epics, 10 JARVIS epics, 9 Portfolio epics, 15 Templates workstreams, 6 Configuration workstreams and 10 organization governance domains. No implementation classification changed.

JARVIS exact assessed new head 581fafd95a2a434e06418215a48cfb7bda1a28a0 passed CI run 47743346979: validation, Android build and VS Code extension unit tests passed; extension-host skipped. The five Markdown status/epic/pending/release updates advanced JARVIS new to 49e4cb8309f73a806b2eb92daf802468a229b5f4; docs-head run 47976894906 was IN PROGRESS at last poll. Product progress remains 65.0%; no JARVIS epic state is promoted by CI alone.

Other exact-head evidence: ASAA CI NOT TESTED; Portfolio run 47743350628 failed the high-severity ws audit; Templates run 47743355588 failed the high-severity minimatch audit while generated-project/container checks passed; Configuration run 47743360768 failed dependency approval and Platform CI is NOT TESTED; organization run 47743738843 passed governance/Markdown/link/cross-project jobs with change-control skipped.

No epic is Accepted or Released by aggregate progress or CI alone. All five product repositories remain NO-GO. See [the 2026-12-08 monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-08_0840IST.md) for full SHAs, run/job IDs, security findings and remaining work.

## Final post-update workflow poll — 2026-12-08 08:40 IST

The JARVIS documentation-head workflow run [47976894906](https://github.com/ASAA1229/JARVIS/actions/runs/47976894906) on exact new head 49e4cb8309f73a806b2eb92daf802468a229b5f4 completed **SUCCESS**. VS Code extension job 147176382417, validation job 147176382733 and Android build job 147176383094 passed; extension-host job 147176383744 was **SKIPPED**. This supersedes the earlier in-progress poll for that run. The subsequent five-file Markdown-only JARVIS update advanced new to  b0fae9407a6795432ee6eaa90907a35b9a29c505; its new CI run 47977352189 was **QUEUED** at the last poll and is not assumed successful. The assessed product head 581fafd95a2a434e06418215a48cfb7bda1a28a0 remains the source of the completed application-evidence run 47743346979. JARVIS weighted epic progress remains **65.0%**; no development, device, integration or owner-acceptance state changed.

The organization report/status refresh on new head 6c55c98d0f81b11f9d0e7cb4a9e94a4c4d987eda completed Organization governance CI run [47977263956](https://github.com/ASAA1229/organization/actions/runs/47977263956) with **SUCCESS**. Governance job 147177623356, Markdown/link job 147177623421 and cross-project health/risk job 147177783196 passed; change-control job 147177625103 was **SKIPPED**. The current monitoring-report update is the resulting documentation commit; its own triggered run is not assumed until returned.

Both the JARVIS and organization comparisons contain Markdown paths only. No implementation files, workflow definitions, tests, dependencies, secrets or repository settings were changed. All five product repositories remain NO-GO; organization-wide progress remains **59.1%**.

## Monitoring evidence update — 2026-12-09 08:55 IST

No epic development, integration, acceptance or release classification changed in this monitoring pass. Exact-head CI verification improved for ASAA and JARVIS only: ASAA `new` head `d6f12e65ec91e2d8b3c21a66458880886bd936bc` passed runs 48165267182, 48165267501 and 48165267170; JARVIS `new` head `b0fae9407a6795432ee6eaa90907a35b9a29c505` passed run 47977352189, with extension-host skipped. Portfolio, Templates and Configuration remain at failed exact-head security/policy gates. Organization CI run 47977538152 failed Markdown lint while governance and cross-project health/risk passed. Do not promote any epic to accepted/released based solely on CI.

## Monitoring correction — JARVIS security gate, 2026-12-09 08:55 IST

The earlier note that JARVIS exact-head CI was green is superseded for current release-gate status by run [48221046049](https://github.com/ASAA1229/JARVIS/actions/runs/48221046049) on JARVIS `new` head `8ad5e3aac8959c98b4a0a9dcc54f0fd3345b0a63`. Validation job 148021039592 failed `npm audit --audit-level=moderate` with one CRITICAL `mongodb` finding (GHSA-qmhq-mh7j-xr7c and GHSA-77w5-j825-v4qm); the suggested forced update to mongodb 7.10.0 is breaking and was not applied. VS Code extension passed, extension-host was skipped, and Android build was still in progress at the last poll. Earlier JARVIS run 47977352189 passed on previous `new` head `b0fae9407a6795432ee6eaa90907a35b9a29c505`; preserve it as historical evidence, but do not use it to clear the current security gate. JARVIS remains 65.0% and NO-GO.

No JARVIS epic implementation or acceptance classification changes; progress remains 65.0%. The security gate is not a progress credit.

## Monitoring rollup — 2026-12-10 08:17 IST

The current evidence-weighted epic/workstream scores remain ASAA **47.9%**, JARVIS **65.0%**, Portfolio **55.6%**, Templates **73.3%**, Configuration **50.0%**, and organization **62.5%**; equal-weight six-repository mean **59.1%**. Method: complete 1.00; implemented but not fully integrated/accepted 0.75; partial 0.50; planned/partial 0.25; pending/not started/externally blocked 0.00. Denominators are 12 ASAA epics, 10 JARVIS epics, 9 Portfolio epics, 15 Templates workstreams, 6 Configuration workstreams and 10 organization governance domains. No implementation, integration or acceptance classification changed.

Current verification: ASAA API/Web/PostgreSQL passed on ancestor application SHA `d6f12e65ec91e2d8b3c21a66458880886bd936bc`; current docs head is NOT TESTED. JARVIS current code-bearing head `a00112996a522751cffeba3e17ae8c92385d73ca` failed run 48360300568 at one critical MongoDB dependency finding; Android and extension passed, extension-host skipped. Portfolio and Templates remain failed at high-severity dependency audits; Configuration remains failed at dependency approval, with Platform CI NOT TESTED. Organization governance run 48221634588 passed with change-control skipped.

No epic is Accepted or Released by aggregate progress or CI alone. Preserve all repository-owned epic IDs and owner-acceptance states. All five product repositories remain NO-GO. See [the 2026-12-10 monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-10_0817IST.md) for full branch SHAs, run/job IDs, risks and remaining work.

## Final post-update workflow poll — 2026-12-10 08:17 IST

The JARVIS final documentation-head run [48459731363](https://github.com/ASAA1229/JARVIS/actions/runs/48459731363) on exact `new` SHA `75bdfda5b27cd7ec7a01748b4b26d43d6336dcfe` has now completed **FAILURE** (updated 2026-12-10 02:52:40 UTC). Android build job `148856773462` passed; VS Code extension job `148856773906` passed; validation job `148856773905` failed at the dependency security audit; extension-host job `148856775755` was skipped. This confirms the same critical MongoDB advisory pair (GHSA-qmhq-mh7j-xr7c, GHSA-77w5-j825-v4qm) on the final JARVIS documentation head. The earlier IN PROGRESS statement in the dated report is superseded by this terminal result. JARVIS remains 65.0%; release remains NO-GO.

The organization report commit `f3eee9e94f0b32d77e8ff822ae1f271cb37764f7` was verified to contain only `reports/ORGANIZATION_MONITORING_2026-12-10_0817IST.md`. No push workflow was returned for that exact report head: **NOT TESTED**. The subsequent monitoring addenda are Markdown-only. No implementation files or repository settings were modified.

## Monitoring rollup — 2026-12-11 08:16 IST

Current evidence-weighted progress remains ASAA **47.9%**, JARVIS **65.0%**, Portfolio **55.6%**, Templates **73.3%**, Configuration **50.0%**, organization governance **62.5%**; equal-weight organization mean **59.1%**. Denominators and status weights remain 12 ASAA epics, 10 JARVIS epics, 9 Portfolio epics, 15 Templates workstreams, 6 Configuration workstreams and 10 governance domains; complete 1.00, implemented but not fully integrated/accepted 0.75, partial 0.50, planned/partial 0.25, pending/not started/externally blocked 0.00.

JARVIS `new` now contains a pre-existing PostgreSQL persistence / persistent app-launch approval implementation increment (commit `fe06424fb50bb60ea5c00a6f13c258677666283c`, head `012fe700605b0a3c2b0b7297364e6d3ae106281d)). Its CI run 48628263779 fails the critical MongoDB audit before TypeScript/build/test steps; the new persistence tests are therefore **NOT TESTED** on this head. Do not promote any epic to Accepted or Released from source presence or partial CI.

Current product CI: ASAA exact head **NOT TESTED**; JARVIS **FAIL** at critical MongoDB audit; Portfolio **FAIL** at high `ws` audit; Templates **FAIL** at high `minimatch` audit; Configuration **FAIL** at dependency approval (Platform CI NOT TESTED). Organization run 48460078724 failed Markdown lint while governance and cross-project reporting passed; change-control skipped.

No epic acceptance/release classification changed. All five product repositories remain NO-GO. See [the 2026-12-11 organization monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-11_0816IST.md) for exact branch heads, workflow/job IDs, risks and remaining work.

## Progress correction — 2026-12-11 08:16 IST

Templates TMP-E01 Platform foundation/modular API is reclassified PARTIAL after exact-head CI run 48701525611 failed the production container build with seven TypeScript TS2339 `projectId` errors in `src/modules/requirements/requirements.ts`. The dependency audit also failed; generated-project build passed but does not override the failed container build. Templates progress is **70.0%** (7 complete, 7 partial, 1 externally blocked / 15).

Updated evidence-weighted portfolio: ASAA **47.9%**, JARVIS **65.0%**, Portfolio **55.6%**, Templates **70.0%**, Configuration **50.0%**, organization **62.5%**; equal-weight mean **58.5%**. This supersedes the 59.1% rollup. No other epic classification changed. JARVIS PostgreSQL persistence tests remain NOT TESTED because its validation job failed the critical MongoDB audit before tests.

## Latest exact-head reconciliation — 2026-12-11 08:16 IST

The latest documentation-head runs remain branch-specific: JARVIS 48702446381 has a failed critical MongoDB audit with Android still in progress; Portfolio 48702484121 is in progress; Templates 48702527263 is in progress with the previous exact-head run confirming audit and container build failures; Configuration 48702569041 is in progress with the previous exact-head policy run failing dependency approval; ASAA exact-head CI is NOT TESTED. The organization run 48702115312 passed governance but failed relative-link validation because the new monitoring report had not yet been created; the report is created in this monitoring refresh.

Templates TMP-E01 remains PARTIAL; its weighted score is **70.0%**. Updated organization-wide progress is **58.5%**. No product epic is Accepted or Released; all five product repositories remain NO-GO.
