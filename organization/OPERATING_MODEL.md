# Operating model

ASAA runs a light, product-centric model: six repositories that keep their own scope, architecture and delivery, held together by shared standards and a small set of shared services (identity, event contract, service manifest, policy checks). Decisions are recorded in [governance/DECISIONS.md](../governance/DECISIONS.md); decision rights are in [GOVERNANCE.md](GOVERNANCE.md).

## Operating layers

| Layer | Responsibility | Primary records |
|---|---|---|
| Organization | Direction, governance, portfolio priorities, policy, risk appetite | Charter, policies, decisions, organization status |
| Portfolio | Cross-project priorities, dependencies, capacity, outcomes | Dependency register, project status |
| Project / product | Scope, backlog, architecture, delivery, quality, acceptance | Each repository's POC, requirements, epic register, `docs/PROJECT_STATUS.md` |
| Engineering / platform | Shared practices, CI, security, tooling, reusable assets | Standards, pipelines, Configuration policy checks |
| Delivery / operations | Release, monitoring, support, incidents, recovery | Release records, runbooks, incident reports |

## Organization monitoring versus project execution

This repository is for visibility, coordination, governance, analysis and reporting. Implementation, testing and DevOps happen in the project repository. A report, recommendation or baseline here is **not** authorization to change a project, merge, deploy, purchase or release. Obtain explicit project-level authorization first.

## Ownership

Role holders are modelled in [governance/registry/organization.json](../governance/registry/organization.json). Only the organization owner has a named holder; project owner, repository administrator, architecture and security, security/AI owner, and operations and data owner roles are defined but unassigned. Do not invent assignments. The RACI per project is in [governance/registry/projects.json](../governance/registry/projects.json) and is printed by `node scripts/governance.mjs ownership`.

## Delivery cycle

1. Capture a need and identify the accountable project and its classification (Professional by default).
2. Define outcome, scope, exclusions and constraints.
3. Break it into epics, sub-epics, stories and tasks with acceptance criteria.
4. Assess architecture, dependencies, privacy, security, cost and operations.
5. Implement on a work branch and open a pull request to `new`.
6. Verify with review, tests and recorded evidence.
7. Obtain acceptance, then (separately) release authorization from the owner.
8. Monitor outcomes and incidents; retire with data and access handled.

Planning, implementation, testing, acceptance and release are separate stages. See [governance/STANDARDS.md](../governance/STANDARDS.md).

## Project autonomy and shared minimums

Projects choose their own technology and sequencing. Organization-wide minimums cover security, traceability, change management, branch use, evidence and reporting. An exception needs a documented decision with scope, rationale, risk, approver and review date.

## Cost principle

Operating cost is zero until the owner approves otherwise. Use free or local tooling and dummy data. For unavailable services build the interface and a mock, and mark the dependency `NOT_YET_AVAILABLE`. A paid option needs a written case: purpose, amount and currency, one-time versus recurring, alternatives, data and privacy implications, and an exit plan.

## Reporting cadence

Proposed and not yet ratified by the owner: weekly project progress, blockers and decisions needed; monthly portfolio health, dependency, cost and security trends; per release readiness evidence; on incident a timely record. Critical owner blockers are reported immediately.

## Escalation

Escalate immediately for suspected security or privacy incidents, unauthorized access, data loss, financial or legal exposure, production outage, unsafe automation, or a release that bypasses approval. For ordinary blockers record impact, owner, due date, mitigation and the decision required.
