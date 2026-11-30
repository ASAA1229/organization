# Decisions

## Purpose

How decisions are recorded in the ASAA1229 organization and where the current ones are. The decision log itself is [reports/DECISION_REGISTER.md](../reports/DECISION_REGISTER.md); this page defines what counts as a decision and how to add one.

## What is recorded

- Material choices about scope, architecture, branching, security, data handling, cost and release.
- Owner directives that change what may be built, tested or deployed. A directive is recorded with its date and the scope it changes.
- Not recorded: routine implementation choices that stay inside a repository's own design documents.

## How to add a decision

1. Open a pull request into `new` that adds one row to the register with an ID, date, decision, status and caveat.
2. State what the decision does not authorize. A baseline, report or audit never authorizes code, merge, deploy, purchase or release; only the owner does (see [change control](../docs/policies/BRANCHING_AND_CHANGE_CONTROL.md)).
3. If the decision changes a project boundary, update that project's profile under [projects/](../projects/README.md) in the same pull request.

## Current standing decisions

| Topic | Decision | Source |
|---|---|---|
| Branches | Work branch, pull request into `new`; `dev` and `main` only through an owner-authorized promotion PR | [Branching and change control](../docs/policies/BRANCHING_AND_CHANGE_CONTROL.md) |
| Cost | Zero cost until the owner approves a paid tool, service or AI with a cost case | [Security, privacy and data policy](../docs/policies/SECURITY_PRIVACY_AND_DATA_POLICY.md) |
| Status wording | Lifecycle states, never "done"; evidence decides the state | [Engineering standards](../docs/engineering/ENGINEERING_STANDARDS.md) |
| Identity | Organization name is ASAA; classification is Professional unless the owner declares a project Personal | [Decision register](../reports/DECISION_REGISTER.md) |
