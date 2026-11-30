# Governance and decision rights

Governance makes authority, accountability, scope and evidence explicit. It should enable delivery, not add process for its own sake. Policies are in [governance/POLICIES.md](../governance/POLICIES.md), decisions in [governance/DECISIONS.md](../governance/DECISIONS.md), standards in [governance/STANDARDS.md](../governance/STANDARDS.md).

## Decision domains

| Domain | Examples | Required record |
|---|---|---|
| Organization strategy | Mission, portfolio direction, classification, risk appetite | Owner decision |
| Product scope | Personas, features, exclusions, success measures | POC, scope, requirements |
| Architecture | Boundaries, technology, integrations, data ownership | Architecture decision record |
| Security and privacy | Data classification, access, threat controls, exceptions | Security and privacy review |
| Delivery | Priority, milestone, acceptance criteria | Roadmap, backlog |
| Release | Production readiness, rollout, rollback | Release approval |
| Cost | Paid services, subscriptions, infrastructure | Cost approval |
| Data | Collection, retention, sharing, deletion | Data owner decision |

## Authority rules

- The organization owner holds final authority over organization-wide policy, portfolio direction, paid commitments, branch promotion timing and release permission unless explicitly delegated.
- Project owners manage scope and delivery inside approved policy.
- Technical leads recommend; they do not authorize scope expansion, paid services or production release.
- A security or privacy concern can block progress until mitigated or explicitly accepted by the authorized owner.
- Do not self-approve a high-risk change when independent review is available.
- Organization monitoring, baselines and reports never authorize code changes, merges, deployments, purchases or releases (decision DEC-ORG-006).

## Approval gates

Applicable gates are risk-based and recorded: requirement and scope; architecture and dependency review; security, privacy and data review; cost approval; code review and automated checks; QA and integration evidence; acceptance by an authorized role holder; release and rollback approval.

## Decision records

Each material decision records ID, date, context, options, decision and rationale, scope, risks, approver, evidence, review date and status (Proposed, Approved, Rejected, Superseded, Withdrawn). The template is in [governance/DECISIONS.md](../governance/DECISIONS.md).

## Machine-enforced controls

- `.github/workflows/governance-ci.yml` runs repository validation, governance tests and the registry model check, and produces a cross-project health report.
- `.github/workflows/change-control.yml` evaluates pull requests: routine pull requests must target `new`; only `new` to `dev` and `dev` to `main` are allowed promotions; a promotion needs the `owner-authorized-promotion` label; the body must carry the required sections. The rules are in [governance/registry/change-control.json](../governance/registry/change-control.json).
- Acceptance records require a role holder with an accepting role; release records require a commit on `main`. See `node scripts/governance.mjs evidence`.

## Baseline status

The Master Requirements Baseline v1.0 (approved 2026-11-14, [governance/REQUIREMENTS_BASELINE.md](../governance/REQUIREMENTS_BASELINE.md)) is a planning and governance baseline. It grants no implementation, test, deployment, merge, purchase or release authority.
