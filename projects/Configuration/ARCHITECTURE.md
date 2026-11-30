# Configuration — Architecture

Evidence: `ASAA1229/Configuration` `origin/new` `b161b9d` (design baseline: `docs/ARCHITECTURE-endpoint.md`, machine-readable `platform/contracts/architecture.v1.json`). Components marked Pending or NOT_YET_AVAILABLE are not built or not exercised.

```text
Employee --TOTP (Google Authenticator)--> Keycloak realm (identity/)         [foundation, local, loopback]
Windows device --> CfgAgent (agent/windows) --signed requests--> Backend API  [agent and backend merged; local tests only]
Admin / app portal (web) --> Backend API                                       [merged; static pages served by the backend]
Backend API --> platform/core (policy, catalog, packages, rollout, audit)     [merged]
checks/ + policy/ --> read-only gate over every ASAA repository                [implemented]
```

| Layer | Technology (cited) | Notes |
|---|---|---|
| Policy checks | Node.js built-ins only (`checks/`) | `node checks/check-all.mjs` |
| Core libraries | ES modules (`platform/core/*.mjs`), `node --test` | used by the backend; no dependencies |
| Identity | Keycloak via Docker Compose (`identity/docker-compose.yml`), PowerShell lifecycle scripts | TOTP policy in `asaa-realm.json` |
| Backend API | Node.js standard library only (`platform/server`, `platform/package.json`), SQLite with ordered migrations, hash-chained audit, OpenAPI in `platform/contracts/openapi.v1.json` | `cd platform; npm test` (no install step) |
| Web admin and portal | Static pages (`platform/web/admin`, `platform/web/portal`), served by the backend | Roles enforced by the backend, not the UI |
| Endpoint agent | C# / .NET (`agent/windows/src/CfgAgent/CfgAgent.csproj`), PowerShell install scripts | DPAPI, ECDSA P-256 device request signing (`Crypto/RequestSigner.cs`), Ed25519 module, tamper and update modules |

Not available: Windows enforcement (AppLocker/WDAC), real-device tests, real code-signing certificate (NOT_YET_AVAILABLE; needs a test laptop and owner approval).

Security principles: loopback-only services, secrets by reference, signed device requests, approval-gated dependencies. See [shared data architecture](../../docs/architecture/SHARED_DATA_ARCHITECTURE.md) and [integrations register](../../docs/architecture/INTEGRATIONS_AND_DEPENDENCIES.md).
