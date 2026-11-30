# Organization status

**As of:** 2026-11-30. This is the latest organization status. Older dated reports are in [history/](history/). Numbers come from the tools named below; nothing here promotes a status without evidence.

## Headline

- Six repositories, all Professional. Every product has a substantial local implementation on `new`; **none is tested, accepted or released** per the governance evidence (0 test, 0 acceptance, 0 release records). Product repositories record their own release decisions: ASAA, JARVIS and Portfolio are NO-GO or not accepted; Templates employee rollout is NO-GO.
- Checkpoints (`node scripts/governance.mjs checkpoints`): CP-01 Blocked, CP-02 Blocked, CP-03 to CP-05 Not started. The tool defines no CP-06. Details: [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md).
- Tasks (`node scripts/governance.mjs progress`): 286 tracked; 161 implemented and integrated on `new`; 96 in progress; 16 blocked; 11 not started; 1 deferred to testing; 1 out of scope. Per project: [PROJECT_STATUS.md](PROJECT_STATUS.md).
- Policy gate: `node checks/check-all.mjs` in Configuration finished PASS on 2026-11-29 (ledger of 16 entries, chain intact, drift pass), run against the sibling clones on this machine at Configuration commit `0798287`. Earlier reports of 22 findings (2026-11-20) are superseded.
- Organization checks: `node scripts/validate-governance.mjs` passes; `governance.mjs model` reports one warning (DEP-CI-ARTIFACTS names no contract).

## Open pull requests (gh, 2026-11-29)

| Repository | Open | Notes |
|---|---|---|
| JARVIS | #98, #99, #100 | language layer, trusted research engine, JARVIS for VS Code; all to `new` |
| Configuration | #21 | `platform/core` domain libraries (policy engine, catalog, packages, rollout, audit log) to `new` |
| ASAA, Templates, Portfolio, organization | none | |

Merged pull requests to date: organization 16, ASAA 26, JARVIS 86, Templates 19, Portfolio 33, Configuration 17.

## Blockers needing the owner

From the tool's blocked tasks and checkpoint criteria:

1. Role holders and dependency owners are unassigned (`E:D0.11`); DEP-CI-ARTIFACTS has no contract or owner (CP-01).
2. Consolidating duplicated release and supply-chain scripts is an owner and architecture decision (`E2:D0.8`).
3. ASAA scope decisions: employee lifecycle beyond approved scope, supplier onboarding documents and bank-detail verification policy, project and product management and service-delivery scope, backup key, destination and RPO/RTO (`E:D3.3, D3.5, D3.8, D3.9, D3.12` and E2 equivalents).
4. Configuration approval-record wording conflict and two missing approval records (`E2:D1.8`).
5. Live Jenkins and Nexus scope (`E2:D4.11`); Nexus is paused by decision and is not a blocker.
6. Portfolio profile-scoped administration (`E2:D6.2`): the owner's 2026-11-27 baseline calls this settled, so the evidence record is probably stale.
7. Promotion of `new` to `dev` is owner-timed (`E3:D0.1`), not a blocker. Commits on `new` not yet on `dev` (checkpoint output): Configuration 9, organization 26, ASAA 3, JARVIS 11, Templates 13, Portfolio 8.

Open owner questions (legal entity, role holders, data classification and retention, ASAA product boundary, Portfolio consent) are in [OPEN_QUESTIONS_AND_VALIDATION.md](OPEN_QUESTIONS_AND_VALIDATION.md).

## External and environment gaps

- JARVIS Android build: no Gradle wrapper, Android SDK or working JDK on the development machine (`E:D4.7`, `E2:D4.10`); physical Windows voice and two-phone acceptance are real-world tasks.
- Hosted runs: no hosting target; ASAA, JARVIS and Portfolio record that `dev` and `main` had no passing runs at the 2026-11-20 audit. Not re-checked in this report.
- Configuration endpoint-agent, backend, web and identity-lifecycle work exists only as local uncommitted worktrees plus PR #21; it is not evidence.

## Discrepancies found while reconciling documentation

- Portfolio's README (dated 2026-11-13) says validation is paused; the owner baseline of 2026-11-27 says testing proceeds.
- Templates declares Node `>=24 <25`; a newer Node (such as 26) installed for other work will be refused.
- Registry source strings still cite old paths (`docs/policies/...`, `docs/architecture/...`, `reports/RISK_AND_DEPENDENCY_REGISTER.md`); pointer files were kept so those citations resolve.
- Earlier planning docs claimed a Kafka or Redis event bus, a unified gateway and a Node/Express ASAA backend; none is true on `new` and they were removed.

## How this report is maintained

Regenerate [PROJECT_STATUS.md](PROJECT_STATUS.md), [DEVELOPMENT_CHECKPOINTS.md](DEVELOPMENT_CHECKPOINTS.md) and [DEPENDENCY_REGISTER.md](DEPENDENCY_REGISTER.md) from the commands in their headers, then update this page. Move the previous version of this file to `history/ORGANIZATION_STATUS_<date>.md` with `git mv` and copy it back before editing.
