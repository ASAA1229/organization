# Organization Overview

ASAA1229 is a six-repository ecosystem. Its mission is a unified, secure and extensible foundation for internal enterprise software delivery, with shared governance and consistent shared infrastructure.

- **Goal**: Enable rapid onboarding, clear separation of concerns, and consistent shared infrastructure.
- **Scope**: Documentation, governance, onboarding, architecture, and cross-repo references.

## The six repositories

| Repository | Role | Profile |
|---|---|---|
| organization | Governance, registry, documentation | [profile](projects/organization/README.md) |
| Configuration | Enterprise endpoint-management platform (identity with Google Authenticator TOTP, devices, Windows agent, enforcement, app portal); its policy and Keycloak assets are the foundation | [profile](projects/Configuration/README.md) |
| ASAA | Enterprise operating platform (HR, finance, workflows) | [profile](projects/ASAA/README.md) |
| JARVIS | Local-first personal AI assistant with Android companion | [profile](projects/JARVIS/README.md) |
| Templates | Internal software-template platform | [profile](projects/Templates/README.md) |
| Portfolio | Multi-profile portfolio website and CMS | [profile](projects/Portfolio/README.md) |

## Operating model in brief

Routine work branches from `new` and returns by pull request to `new`; promotion to `dev` and `main` needs explicit owner authorization. Status claims cite repository evidence; otherwise they read Pending or NOT_YET_AVAILABLE. Zero cost is the default. Details: [operating model](docs/organization/OPERATING_MODEL.md), [ownership](docs/governance/OWNERSHIP.md), [documentation index](docs/INDEX.md).

## Correction

Earlier text of this overview mentioned a native Windows desktop client and Android and iOS applications. Repository evidence shows an Android companion in JARVIS and a Windows endpoint agent in Configuration; no iOS application exists.
