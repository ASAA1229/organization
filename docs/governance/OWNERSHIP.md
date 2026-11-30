# Governance and Ownership

Source: `governance/registry/organization.json` and `projects.json`. Policies: [Governance](GOVERNANCE.md), [Policy index](../policies/POLICY_INDEX.md), [Branching and change control](../policies/BRANCHING_AND_CHANGE_CONTROL.md).

## Roles

| Role | Named holder |
|---|---|
| Organization owner | ASAA1229 owner (accountable for every project) |
| Project owner | Not assigned |
| Repository administrator | Not assigned |
| Architecture and security | Not assigned |
| Security / AI owner | Not assigned |
| Operations and data owner | Not assigned |

Unassigned roles are tracked as risk ORG-R10 and reported as OWNER-UNASSIGNED findings by the governance report.

## Project ownership (RACI)

| Project | Accountable | Responsible | Consulted |
|---|---|---|---|
| Configuration | organization owner | project owner | architecture and security |
| organization | organization owner | project owner | architecture and security |
| ASAA | organization owner | project owner | architecture and security; operations and data owner |
| JARVIS | organization owner | project owner | security / AI owner |
| Templates | organization owner | project owner | architecture and security |
| Portfolio | organization owner | project owner | security / AI owner |

## Decision rights

- Routine work targets `new`; `dev` and `main` are protected; promotion needs explicit owner authorization.
- Baselines and reports never authorize code, merge, deploy, purchase or release.
- Zero cost by default; paid tools, services or AI need explicit owner approval with a cost case.
- Dependency additions need an owner approval record (Configuration policy).
