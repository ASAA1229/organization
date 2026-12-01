# Open Questions and Validation Register

Unknowns are deliberately visible. Do not replace them with guesses.

## Resolution status (ORG-D08, 2026-12-01)

Every entry below is either resolved with evidence (a path, commit, PR or check result), or recorded as an unresolved owner decision, or recorded as awaiting external validation (a physical device, live system or the owner's own acceptance). Nothing is checked on an unverified statement. Evidence paths are relative to this repository unless a repository is named; sibling evidence is on that repository's `origin/new` as read 2026-11-30 and 2026-12-01.

Legend: `[x]` resolved with evidence; `[ ] OWNER` unresolved owner decision; `[ ] EXTERNAL` awaiting validation that only a device, a live system or the owner can supply.

## Organization

- [ ] OWNER: Confirm legal entity status, jurisdiction, registration, and formal company structure. No record states these; requires the owner and professional review.
- [ ] OWNER: Confirm organization chart, named role holders, delegation, backups, and approval limits. `governance/registry/organization.json` records one holder (role `organization-owner`); every other role has `holder: null`. See the owner assignment status in [the risk register](RISK_AND_DEPENDENCY_REGISTER.md#owner-assignment-status).
- [ ] OWNER: Confirm external-facing mission, vision, and service descriptions. Internal wording exists in `docs/organization/CHARTER.md`; external wording is not approved.
- [ ] OWNER: Confirm reporting cadence, KPI definitions, and audience. A local dashboard exists (`scripts/dashboard.mjs`, ORG-D03 tested) and a weekly evidence refresh workflow was added (`.github/workflows/docs-refresh.yml`, ORG-O06); the KPI definitions and audience are not decided.
- [ ] OWNER: Confirm commercial, client, contracting, invoicing, tax, and support policies with appropriate professional review.

## Governance and policy

- [ ] OWNER: Ratify each policy, policy owner, approver, effective date, and review period. Policies are drafts under `docs/policies/`; ratification is not recorded.
- [ ] OWNER: Define data classification, retention, deletion, and privacy request procedures.
- [ ] OWNER: Define incident severity, response time targets, notification, and escalation.
- [ ] OWNER: Define risk appetite and formal exception process.
- [x] Verify GitHub branch protection/rulesets across every repository. Verified 2026-12-01 with `gh api repos/ASAA1229/<repo>/branches/<branch>/protection` and `/rulesets` for ASAA, Configuration, JARVIS, Templates, Portfolio and organization: all 18 branches (`new`, `dev`, `main`) had no protection and no rulesets. A minimal rule (no force pushes, no deletion; no required reviews or status checks) was then applied to all 18 and read back; see [Branch protection](../governance/BRANCH_PROTECTION_STATUS.md). Whether to require reviews, status checks or pull-request-only merges remains an OWNER decision, because the owner merges manually.

## Master requirements

- [ ] OWNER: Reconcile original question and answer records from all five rounds / 50 sets / 1,000 questions. The source records are not in any repository (`governance/registry/requirements-progress.json`, `requirementSource`).
- [ ] OWNER: Map every normalized requirement to its exact source question(s). Depends on the previous item.
- [ ] OWNER: Resolve duplicate, conflicting, conditional, and ambiguous statements.
- [ ] OWNER: Confirm project applicability and shared capability ownership. Shared contracts are registered in `governance/registry/contracts.json`; capability owners are not named.
- [ ] OWNER: Assign named accountable owners and approvers. See ORG-D07 in [the risk register](RISK_AND_DEPENDENCY_REGISTER.md#owner-assignment-status).
- [x] Add measurable acceptance criteria, tests, evidence, priorities, dependencies, estimates and target dates, for the 178 tracked requirements: each has a dimension, weight, state and evidence strings, validated by `node scripts/docs/progress.mjs --verify` (178 records). Estimates and target dates are not recorded and remain an OWNER decision.

## ASAA project

- [x] Confirm whether workforce, payroll, procurement, finance, vendor and customer operations belong in the ASAA product. They are implemented in the ASAA repository on `new` (`projects/ASAA/FEATURES.md`: Accounts Payable, Accounts Receivable, HR, payroll rules, timesheets, banking in dummy mode); the owner directive of 2026-11-25 allows dummy-data development ([owner decisions](#owner-decisions-completed--2026-11-25)). Real banking integration still needs explicit owner authorization.
- [x] Verify current architecture, modules, APIs, database, deployment, tests and security posture. Architecture, modules, APIs, database, tests: `projects/ASAA/README.md` and `ARCHITECTURE.md` verified against ASAA `origin/new` at `5b934f1` (React/Vite, FastAPI, SQLAlchemy/Alembic, 32 migrations, 56 test modules); CI green on that head (`reports/PROJECT_STATUS.md`, CI evidence table). Deployment and security posture: no production deployment exists; security testing beyond repository CI is EXTERNAL.
- [ ] EXTERNAL: Revalidate historical production NO-GO gates and record current evidence. Production provisioning, TLS, capacity, external identity activation and owner UAT are not done; the owner decides GO.

## Portfolio project

- [x] Verify current source branch, framework, deployment, profile data ownership and admin access. `projects/Portfolio/README.md` against Portfolio `origin/new` at `c43783b`; Cloudflare deployment is dry-run only. Owner full admin, restricted other admins and profile-owner control are recorded in [owner decisions](#owner-decisions-completed--2026-11-25).
- [ ] OWNER: Confirm consent and content rights for each profile.
- [ ] EXTERNAL: Verify resume/media upload security, storage, retention and deletion. Validation tests merged (`projects/Portfolio/README.md`, status by dimension); hosted R2 storage is untested and retention is an OWNER decision.
- [ ] EXTERNAL: Verify AI provider, key handling, cost limits and privacy settings. Budget and gateway code exist (`DEP-AI-GATEWAY`, `src/lib/ai-provider.ts`), tested against a mock JARVIS only.
- [ ] EXTERNAL: Re-run test, accessibility, performance and UAT checks. CI green on `c43783b`; manual accessibility review, INP above target and UAT are open (Portfolio profile, known limitations).

## JARVIS project

- [x] Inventory existing implementation and merged changes before planning new work. `projects/JARVIS/README.md` and `FEATURES.md` against JARVIS `origin/new` at `9e28ac9`; PRs 61 and 65 confirmed merged on 2026-11-14.
- [ ] EXTERNAL: Verify actual wake-word behavior on target laptop and privacy indicators. Physical device validation by the owner; no run recorded.
- [ ] EXTERNAL: Verify both Android devices, pairing, session isolation and recovery. Two-phone revocation tests exist; physical device acceptance is the owner's.
- [ ] EXTERNAL: Verify local/cloud routing, no continuous cloud audio upload, provider cost and failure behavior. Router and cost control tests exist (`test/provider_router.test.ts`); live provider behavior is not validated.
- [ ] EXTERNAL: Verify payment-app exclusion and high-risk action approvals. Code and tests exist (`android-app/app/src/main/java/com/jarvis/companion/PaymentExclusion.kt`, `test/approval_lifecycle.test.ts`); device acceptance is the owner's.
- [x] Confirm Jenkins/Nexus activation status. Jenkins REST provider is disabled by default with a local artifact repository; Nexus is paused (`projects/JARVIS/README.md`, known limitations). Activation needs owner approval.

## Templates project

- [x] Verify current build, tests, security scans, migrations and runtime. `CI` workflow succeeded on `a770600` (dependency audit, migrate, validate, smoke, certification, E2E; run id in `reports/PROJECT_STATUS.md`).
- [ ] EXTERNAL: Confirm employee/management-only access and role matrix. `templates-owner` and `templates-member` roles exist in Configuration's realm; complete endpoint-level authorization verification is open (Templates profile).
- [ ] EXTERNAL: Verify template catalog, builder, versioning, collaboration, exports and deployment paths. Features are on `new` (`projects/Templates/README.md`); deployment is not authorized and certification is open.
- [x] Confirm JARVIS mini-feature boundaries and AI privacy/cost controls. `DEP-JARVIS-TEMPLATES`: disabled by default (`JARVIS_FEATURES_ENABLED=false`), Templates works without JARVIS (`apps/api/src/integrations/jarvis.ts`).
- [ ] EXTERNAL: Verify offline Linux/AIX environment snapshot behavior, TXT/JSON outputs, no-network constraint, and CMM ICG/ACQ/ISS mapping. Native AIX run is not recorded.

## Evidence rule

Each completed validation item must link to a dated source: commit, PR, test run, deployment, screenshot, signed acceptance, policy setting, or other verifiable record. A checkbox should not be checked based solely on an unverified statement.

## Owner decisions completed — 2026-11-25

The following questions are no longer owner blockers; implement or verify them within existing scope:
- ASAA supplier/banking workflows may be developed with dummy data; real banking integration waits for explicit authorization/investment.
- JARVIS Android phones are available; inspect the local development environment and set up free tooling where possible. Physical device acceptance remains a validation task.
- Jenkins/Nexus strategy: support local Jenkins/artifact storage, GitHub Actions/free alternatives and a hybrid path; keep live/paid Nexus integrations optional and non-blocking.
- Portfolio access: owner full admin; other admins restricted; profile owners manage their own profile.
- ASAA backups: automated local backups, configurable retention, documented RPO/RTO and restore testing. Numeric business targets are not yet confirmed.
- Authentication: local-first, optional free external identity providers.
- Security: RBAC/least privilege, secure authentication/session/password handling, audit, encryption, secrets management and automated security tests.
- Organization monitoring: central dashboard/reporting for all six repositories, including status, evidence, risks, dependencies, ownership and checkpoints.
- Quality: all applicable tests/checks with documented results; no unresolved critical failures before feature completion.
- Environment/configuration: every project maintains `.env.example`; missing values are identified and requested only when needed; actual secrets never enter Git.
- Data: dummy data by default until real data is authorized. Owner has local PostgreSQL and MongoDB Compass; use existing services and request connection details only when required.
- Database organization: shared infrastructure, separate project databases plus shared organizational databases. Shared domains include identity/users/roles, organization/departments, projects/ownership, audit, common configuration/assets and reference data.
- Cross-project data access: centralized APIs/services by default; direct database access only when technically justified.

## Owner decisions still open or actions requiring owner participation

- Legal entity, jurisdiction, registration and formal company structure.
- Named role holders, organization chart, delegated authority and approval limits.
- Final policy ratification/effective dates and formal incident/risk appetite commitments.
- Numeric business RPO/RTO commitments if they must be approved as organizational targets.
- Credentials, account registrations, permissions and identity verification when a concrete integration requires them.
- Physical-device acceptance and user acceptance where only the owner can perform the test.
- Paid spending, any move beyond zero cost, PR promotion into `dev`/`main`, and production release approval.

The owner is not required to answer all open items before development continues. Request only the one decision needed for the next genuinely blocked task. Continue other work.
