# Organization overview

## Purpose

ASAA1229 is the GitHub organization for the ASAA ecosystem. Its organization identity is ASAA (decision DEC-ORG-002) and every project is classified Professional unless the owner declares it Personal (DEC-ORG-003). Source: `governance/registry/organization.json`.

## Registered repositories

The authoritative project list is `governance/registry/projects.json`. It registers five repositories:

| Repository | Kind | Responsibilities (registry) | Profile |
|---|---|---|---|
| organization | shared foundation | governance, repository inventory, ownership, risk and dependency, progress tracking, compliance, traceability, change control | [profile](projects/organization/README.md) |
| Configuration | shared foundation | policy, dependency approval, data locality, environment configuration, identity configuration | [profile](projects/Configuration/README.md) |
| ASAA | product | enterprise platform, identity lifecycle, workforce, finance workflows, reporting, ecosystem events | [profile](projects/ASAA/README.md) |
| JARVIS | product | assistant, agent automation, voice, device sessions, AI gateway, CI artifact interfaces | [profile](projects/JARVIS/README.md) |
| cloud | shared foundation | cloud control plane, resource catalogue and lifecycle, identity and access, audit and quotas, provider abstraction, observability, local simulator | none yet |

## Changes

- Portfolio removed from the organisation on 2026-12-20 by owner directive.
- Templates terminated on 2026-12-30 by owner directive. Its closed records are in `governance/evidence/retired/templates.json`.

## Operating model in brief

Routine work goes to `new` by pull request; `dev` and `main` are protected and change only through owner-authorized promotion pull requests (`new` to `dev`, `dev` to `main`). Zero cost is the default (DEC-ORG-005). Monitoring and reports are not implementation authorization (DEC-ORG-006). Details: [operating model](organization/OPERATING_MODEL.md) and [policies](governance/POLICIES.md).
