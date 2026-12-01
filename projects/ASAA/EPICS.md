# ASAA Epics

Evidence: `ASAA1229/ASAA` `origin/new` at `5b934f1` (2026-11-30). The repository's own epic register is the source of truth: `docs/EPIC_REGISTER.md` and `docs/EPIC_STATUS.md` in that repository. The table groups the merged pull requests by area; status words as in [Features](FEATURES.md).

| Area | Merged pull requests | Status |
|---|---|---|
| Identity, scoped authorization, demo organization, security fixes | 27, 29, 31 | Merged; provider activation Pending |
| HR, payroll rules, leave, workforce sync, AR adjustments | 25 | Merged |
| Ecosystem events (retry outbox, delegation expiry), integration review | 20, 23, 37 | Merged; no live cross-project run |
| Developer experience (single-command start, demo data) | 30, 32 | Merged |
| Banking dummy mode, procurement close, engagement time | 34, 35 | Merged; banking Partial |
| Reports and readiness alert | 36 | Merged |
| PostgreSQL migration and integration tests | 7, 38 | Merged; production provisioning Pending |

Task-level status: [task register](../../docs/registers/TASK_REGISTER.md).

Current monitoring reference — 2026-12-02: ASAA progress estimate 47.9%; main monitoring/Web/API/PostgreSQL CI passed, dev Organization gates failed. This aggregate estimate does not upgrade individual epic acceptance. See the [ASAA epic status register](https://github.com/ASAA1229/ASAA/blob/new/docs/EPIC_STATUS.md) and [organization monitoring report](../../reports/ORGANIZATION_MONITORING_2026-12-02.md).
