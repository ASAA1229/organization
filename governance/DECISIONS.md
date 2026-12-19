# Decisions

## Purpose

How decisions are recorded in the ASAA1229 organization and which ones stand today.

## What is recorded

- Material choices about scope, architecture, branching, security, data handling, cost and release.
- Owner directives that change what may be built, tested, documented or deployed, with their date and scope.
- Not recorded here: routine implementation choices that stay inside one repository's own design documents.

## Where decisions live

Standing organization decisions are in `governance/registry/organization.json` (`decisions`), so tooling can read them. This page mirrors them and adds owner directives that have no registry field yet.

## How to add a decision

1. Open a pull request into `new` that adds the decision to `organization.json` (with an id and status) and to the table below.
2. State what the decision does not authorize. A report or baseline never authorizes code, merge, deploy, purchase or release.
3. If the decision changes a project boundary, update that project's profile under [projects/](../projects/README.md) in the same pull request.

## Standing decisions

| ID | Decision | Status |
|---|---|---|
| DEC-ORG-002 | Use ASAA as current organization identity | approved direction |
| DEC-ORG-003 | Personal classification only when the owner explicitly declares a project personal; otherwise Professional | approved direction |
| DEC-ORG-004 | Routine work targets `new`; `dev` and `main` are protected | required policy |
| DEC-ORG-005 | Zero-cost default until the owner explicitly changes it | approved direction |
| DEC-ORG-006 | Organization monitoring is not implementation authorization | approved direction |

## Owner directives without a registry entry

| Date | Directive | Where it is recorded |
|---|---|---|
| 2026-12-12 | Documentation freeze: Markdown documentation removed across the organization until after V1 stabilization | `scripts/docs/config.json` `freeze` (`since`) |
| 2026-12-19 | Documentation freeze lifted; documentation to be synchronized with code in all repositories | `scripts/docs/config.json` `freeze` (`active: false`, `liftedOn`) |

Open decisions recorded as `null` in the registry: shared-tooling consolidation (`shared-tooling.json` `consolidationDecision`), data-domain owners, classification and retention (`data-domains.json`), named role holders (`organization.json` roles).
