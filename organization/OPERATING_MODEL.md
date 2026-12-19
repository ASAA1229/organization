# Operating model

## Purpose

How the ASAA1229 organization works: branches, promotion, roles and standing decisions. Every statement here is read from `governance/registry/organization.json` and `governance/registry/change-control.json`; when they change, update this page in the same pull request.

## Branches and promotion

- Standard branches in every repository: `main`, `dev`, `new`, `fix`, `test`.
- Routine pull requests target `new`.
- `dev` and `main` are protected. They change only through promotion pull requests `new` to `dev` and `dev` to `main`.
- A promotion pull request needs the `owner-authorized-promotion` label.
- Never force-push or rewrite published history; `dev` and `main` change only through merge commits of reviewed pull requests.
- Because a branch named `fix` exists, a branch named `fix/<topic>` cannot be created (Git cannot hold both refs). Use `fix-<topic>`.

## Roles

| Role id | Title | Holder |
|---|---|---|
| organization-owner | Organization owner | ASAA1229 owner |
| project-owner | Project owner | unassigned |
| repository-admin | Repository administrator | unassigned |
| architecture-security | Architecture and security | unassigned |
| security-ai-owner | Security / AI owner | unassigned |
| operations-data-owner | Operations and data owner | unassigned |

Each project's RACI is in `governance/registry/projects.json`; the organization owner is accountable for every project. `node scripts/governance.mjs ownership` prints the RACI with holders.

## Standing decisions

| ID | Decision | Status |
|---|---|---|
| DEC-ORG-002 | Use ASAA as current organization identity | approved direction |
| DEC-ORG-003 | Personal classification only when the owner explicitly declares a project personal; otherwise Professional | approved direction |
| DEC-ORG-004 | Routine work targets `new`; `dev` and `main` are protected | required policy |
| DEC-ORG-005 | Zero-cost default until the owner explicitly changes it | approved direction |
| DEC-ORG-006 | Organization monitoring is not implementation authorization | approved direction |

More context and how to record a decision: [governance/DECISIONS.md](../governance/DECISIONS.md).
