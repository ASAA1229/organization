# Decision register

One record per material decision. Do not infer approval from a proposal. IDs DEC-ORG-002 to DEC-ORG-006 are also modelled in [registry/organization.json](registry/organization.json). The owner-decision rows (DEC-OWN) summarize the 2026-11-27 execution baseline, whose full text is kept in [../reports/history/OWNER_DECISIONS_AND_EXECUTION_BASELINE_2026-11-27.md](../reports/history/OWNER_DECISIONS_AND_EXECUTION_BASELINE_2026-11-27.md).

## Organization decisions

| ID | Date | Decision | Status | Scope / caveat |
|---|---|---|---|---|
| ADR-ORG-001 | 2026-11-14 | Master Requirements Baseline v1.0 accepted as planning and governance baseline | Approved | Does not authorize implementation, testing, repository changes, deployment, paid services, merges or releases |
| DEC-ORG-002 | Current baseline | Use ASAA as the organization identity | Approved direction | Do not reintroduce a former name unless the owner does |
| DEC-ORG-003 | Current baseline | Personal classification only when the owner explicitly declares it; otherwise Professional | Approved direction | Personal work is unpaid and limited to close friends or family |
| DEC-ORG-004 | Current baseline | Routine work targets `new`; `dev` and `main` are protected | Required policy | Enforcement is checked by `governance.mjs checkpoints` and change-control CI |
| DEC-ORG-005 | Current baseline | Zero-cost default until the owner explicitly changes it | Approved direction | Paid commitment needs explicit approval |
| DEC-ORG-006 | Current baseline | Organization monitoring is not implementation authorization | Approved direction | Project-specific authorization required |
| DEC-ORG-007 | 2026-11-14 | This repository is the organization-wide reports, descriptions, governance and policy home | Approved, implemented | Reconciled into the canonical structure on 2026-11-29 (ORG-DOC) |

## Owner decisions, 2026-11-25 and 2026-11-27 (summary)

| ID | Decision | Affects |
|---|---|---|
| DEC-OWN-01 | Operating cost ceiling is zero (INR) until the owner authorizes investment; prefer free, open-source, local tooling; unavailable services get interfaces, mocks and dummy data and are marked `NOT_YET_AVAILABLE` | All |
| DEC-OWN-02 | Hybrid data architecture: centralized local database infrastructure with domain-separated schemas and separate databases only where isolation, security, scale or workload justifies it; PostgreSQL for relational data, MongoDB only for a justified document workload | All data owners |
| DEC-OWN-03 | Cross-project access goes through centralized identity and versioned APIs; direct database access is exceptional, documented and least-privilege | All |
| DEC-OWN-04 | Every project keeps a complete `.env.example` with placeholders; real values only in private local files or an approved secret store | All |
| DEC-OWN-05 | Branch promotion timing is entirely the owner's; it is not a blocker and nobody promotes on the owner's behalf | All |
| DEC-OWN-06 | Jenkins is in use; Nexus is paid and intentionally paused and is not a blocker | ASAA, JARVIS, Templates, Portfolio |
| DEC-OWN-07 | Centralized ASAA identity with local login and optional individually configured SSO providers; HR-driven joiner, mover and leaver lifecycle with immediate revocation | ASAA, Configuration |
| DEC-OWN-08 | ASAA: complete supplier, procurement and banking workflows with adapters built but real banking disabled until owner activation (MFA, separate transaction approval, emergency disable, audit); dummy and real data strictly separated | ASAA |
| DEC-OWN-09 | ASAA HR policy: five-day week, 12 holidays a year, two sick days a month, nine-hour shifts including lunch, two-month probation, quarterly reviews, 15-day default notice; India is the initial jurisdiction, configurable | ASAA |
| DEC-OWN-10 | Local access by default, VPN for remote access, selectively exposed public services; deployment stays local until the business is ready | ASAA, all |
| DEC-OWN-11 | JARVIS: payment apps excluded; high-impact actions need explicit approval; Android tooling is free; physical voice and two-phone acceptance remain real-world tasks | JARVIS |
| DEC-OWN-12 | Templates stays internal to authorized management and employees; untrusted code is isolated from the trusted API process | Templates |
| DEC-OWN-13 | Portfolio: owner is full administrator, other administrators restricted, each profile owner manages only their own profile; not a multi-tenant SaaS; no paid AI or infrastructure without approval | Portfolio |
| DEC-OWN-14 | Configuration repository stays public; secrets and sensitive infrastructure details stay protected; policy checks stay local-first and secret-free | Configuration |
| DEC-OWN-15 | Production release is approved by the owner; no production release is implied by a green local test or CI run | All |

## Decision template

### DEC-ID: short title

- Date:
- Status: Proposed, Approved, Rejected, Superseded or Withdrawn
- Decision owner and approver:
- Context:
- Options considered:
- Decision:
- Rationale:
- Affected projects:
- Security, privacy and cost impact:
- Risks and mitigations:
- Evidence:
- Review trigger or date:

## Decisions still open

Tracked in [../reports/OPEN_QUESTIONS_AND_VALIDATION.md](../reports/OPEN_QUESTIONS_AND_VALIDATION.md) and, for consolidation of copied release scripts, in [registry/shared-tooling.json](registry/shared-tooling.json) (`consolidationDecision` is null).
