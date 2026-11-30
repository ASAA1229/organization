# Project profiles

Six repositories, one profile each. Every profile follows the same template so you can compare projects and pick one.

| Project | Kind | What it is | Stack | Profile |
|---|---|---|---|---|
| ASAA | Product | Enterprise operating platform: governance, people, finance, workforce workflows; ecosystem event hub | React/Vite + FastAPI | [ASAA](ASAA/README.md) |
| JARVIS | Product | Local-first personal AI assistant: chat, voice, HUD, guarded automation, memory, companion devices, IDE and browser extensions | TypeScript/Node.js, Ollama, Android | [JARVIS](JARVIS/README.md) |
| Templates | Product | Private internal platform for governed software templates and project generation | React/Vite + Express/Prisma/PostgreSQL | [Templates](Templates/README.md) |
| Portfolio | Product | Multi-profile cinematic portfolio with an owner-only admin CMS | TanStack Start, Workers-style runtime | [Portfolio](Portfolio/README.md) |
| Configuration | Shared foundation | Policy checks, dependency approval, data locality, local Keycloak identity | Node.js checks, PowerShell, Keycloak | [Configuration](Configuration/README.md) |
| organization | Shared foundation | Documentation, governance registry, evidence-derived progress, change control | Markdown, JSON, Node.js | [Organization](Organization/README.md) |

Cross-project view: [../architecture/ECOSYSTEM_ARCHITECTURE.md](../architecture/ECOSYSTEM_ARCHITECTURE.md), [../architecture/PROJECT_INTEGRATIONS.md](../architecture/PROJECT_INTEGRATIONS.md), [../reports/PROJECT_STATUS.md](../reports/PROJECT_STATUS.md).

## The common profile template

Each `README.md` has the same sections so nothing is hidden or missing:

1. Objectives
2. Scope and exclusions
3. Functionalities, modules and features
4. Technology stack and architecture
5. Epics and sub-epics (the product's own IDs)
6. APIs and integrations
7. Constraints that matter when you contribute
8. Completed, ongoing and pending (from evidence: `governance.mjs progress` and open and merged pull requests)
9. Local setup and run (commands verified to exist in the repository's `package.json` or scripts)
10. FAQ and troubleshooting
11. Sources

## How to read the status in a profile

- A profile quotes counts from [../reports/PROJECT_STATUS.md](../reports/PROJECT_STATUS.md), generated from the governance tooling on a stated date. Those counts are development status: IMPLEMENTED means the implementing commit is on `new`. No project has a test, acceptance or release record, so nothing is "tested", "accepted" or "released".
- Epic states are quoted from each product repository's own register on its own date. They are not upgraded here.
- Each product repository's `docs/PROJECT_STATUS.md` is authoritative for its maturity and its GO or NO-GO decision. If it disagrees with a profile here, fix the profile.
- Anything not checked is marked "unverified".

## Choosing a project

See [../onboarding/FRESHER_GUIDE.md](../onboarding/FRESHER_GUIDE.md), section "Choosing a project", for a decision table by skill and by toolchain.
