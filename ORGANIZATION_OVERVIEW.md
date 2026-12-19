# Organization overview

## Purpose

ASAA1229 is the GitHub organization for the ASAA ecosystem. Its organization identity is ASAA (decision DEC-ORG-002) and every project is classified Professional unless the owner declares it Personal (DEC-ORG-003). Source: `governance/registry/organization.json`.

## Registered repositories

The authoritative project list is `governance/registry/projects.json`. It registers six repositories:

| Repository | Kind | Responsibilities (registry) | Profile |
|---|---|---|---|
| organization | shared foundation | governance, repository inventory, ownership, risk and dependency, progress tracking, compliance, traceability, change control | [profile](projects/organization/README.md) |
| Configuration | shared foundation | policy, dependency approval, data locality, environment configuration, identity configuration | [profile](projects/Configuration/README.md) |
| ASAA | product | enterprise platform, identity lifecycle, workforce, finance workflows, reporting, ecosystem events | [profile](projects/ASAA/README.md) |
| JARVIS | product | assistant, agent automation, voice, device sessions, AI gateway, CI artifact interfaces | [profile](projects/JARVIS/README.md) |
| Templates | product | template authoring, generation, export, environment snapshot, CI artifact connectors | [profile](projects/Templates/README.md) |
| Portfolio | product | profiles, media storage, AI introduction chat, publishing | [profile](projects/Portfolio/README.md) |

The GitHub organization also has a `cloud` repository. It is **not** in the registry yet, so the governance engine does not inventory, score or report it. Adding it needs a registry change through a pull request into `new` (pending work ORG-PW-01 in [docs/PENDING_WORK_REGISTER.md](docs/PENDING_WORK_REGISTER.md)).

## Operating model in brief

Routine work goes to `new` by pull request; `dev` and `main` are protected and change only through owner-authorized promotion pull requests (`new` to `dev`, `dev` to `main`). Zero cost is the default (DEC-ORG-005). Monitoring and reports are not implementation authorization (DEC-ORG-006). Details: [operating model](organization/OPERATING_MODEL.md) and [policies](governance/POLICIES.md).
