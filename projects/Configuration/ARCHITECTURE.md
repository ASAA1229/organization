# Configuration — Architecture

Evidence: `ASAA1229/Configuration` `origin/new` `bfaa1b1`. Components marked Pending are not on `new`.

```text
Employee --TOTP (Google Authenticator)--> Keycloak realm (identity/)         [foundation, local, loopback]
Windows device --> CfgAgent (agent/windows) --signed requests--> Backend API  [agent merged; backend Pending on feature/cfg-backend]
Admin / app portal (web) --> Backend API                                       [Pending on feature/cfg-web]
Backend API --> platform/core (policy, catalog, packages, rollout, audit)     [libraries merged]
checks/ + policy/ --> read-only gate over every ASAA repository                [implemented]
```

| Layer | Technology (cited) | Notes |
|---|---|---|
| Policy checks | Node.js built-ins only (`checks/`) | `node checks/check-all.mjs` |
| Core libraries | ES modules (`platform/core/*.mjs`), `node --test` | no package manifest on `new` at `bfaa1b1` |
| Identity | Keycloak via Docker Compose (`identity/docker-compose.yml`), PowerShell lifecycle scripts | TOTP policy in `asaa-realm.json` |
| Endpoint agent | C# / .NET (`agent/windows/src/CfgAgent/CfgAgent.csproj`), PowerShell install scripts | DPAPI, Ed25519 request signing, tamper and update modules |

Security principles: loopback-only services, secrets by reference, signed device requests, approval-gated dependencies. See [shared data architecture](../../docs/architecture/SHARED_DATA_ARCHITECTURE.md) and [integrations register](../../docs/architecture/INTEGRATIONS_AND_DEPENDENCIES.md).
