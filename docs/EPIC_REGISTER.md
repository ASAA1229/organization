# Epic Register — organization — ASAA Organization Knowledge and Governance

**Evidence review:** 2026-12-14  
**Reporting window:** 2026-12-13 Asia/Kolkata  
**Evidence branch/head:** new / 3e4b8eb6d356ce5d5554607e3dd45ad1e1f68a05

## ORG-EPIC-01 — Organization overview and operating model

- **Objective:** Document organization structure, responsibilities, decision rights and operating principles.
- **State:** PARTIALLY COMPLETE
- **Evidence:** Governance registry and RACI fields exist; risk registry still has incomplete ownership and scoring.
- **Remaining:** Confirm named owners, delegation and decision records.

## ORG-EPIC-02 — Project knowledge catalogue

- **Objective:** Maintain authoritative project overviews, functionality, features, scope, architecture references and status.
- **State:** PARTIALLY COMPLETE
- **Evidence:** projects.json contains six projects and cross-project dependencies; cloud is missing from the registry.
- **Remaining:** Add cloud through an authorized registry change; complete per-project overviews and reconcile progress.

## ORG-EPIC-03 — Fresher and contributor onboarding

- **Objective:** Provide repository orientation, contribution process, access guidance and practical onboarding.
- **State:** NOT STARTED
- **Evidence:** No complete onboarding path found in the current Markdown inventory.
- **Remaining:** Create owner-approved onboarding sequence and repository contribution guides.

## ORG-EPIC-04 — Policies, standards and governance

- **Objective:** Maintain approved policies, standards, security guidance and decision records.
- **State:** PARTIALLY COMPLETE
- **Evidence:** change-control.json defines authorized promotion and required PR body sections. PR #35 run 49024012117 failed for missing owner-authorized-promotion and incomplete body sections.
- **Remaining:** Verify branch protection, owner roles, risk fields and enforcement on future PRs.

## ORG-EPIC-05 — Organization-wide monitoring and reporting

- **Objective:** Consolidate project health, epics, pending work, testing, DevOps and release readiness.
- **State:** IMPLEMENTED BUT NOT VERIFIED
- **Evidence:** Documentation run 49024012135, governance run 49024008078 and cross-project health/risk job in 49024012117 passed. Current PR #38 governance run 49158892474 passed.
- **Remaining:** Refresh stale registries to the six current repositories (add cloud), owner-review evidence and complete daily report reconciliation.

## Completion rule

The organization repository is a knowledge/governance project. Governance automation validates the registers and documentation; it is not a product application release. Use the five evidence states and keep owner approval separate from implementation.

## Update — 2026-12-19

PR #38 (`fix-dashboard-mobile-ui`, responsive dashboard and non-blocking report builds) was merged into `new` as `2e6046e` on 2026-12-17. On 2026-12-19 the owner lifted the documentation freeze (`scripts/docs/config.json` `freeze.active: false`, `liftedOn: 2026-12-19`) and asked for documentation to be synchronized with code. The documentation pull request adds an onboarding path (ORG-EPIC-03) and per-repository profiles (ORG-EPIC-02); states change only after it is merged and reviewed. ORG-EPIC-02 still needs `cloud` added to the registry.
