# Technology Stack

Each row cites repository files on `origin/new` (commits in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md)). The organization does not mandate one stack; each project chooses (see [ecosystem architecture](ECOSYSTEM_ARCHITECTURE.md)).

| Repository | Languages and runtime | Frameworks and data | Test and quality tooling | Evidence |
|---|---|---|---|---|
| organization | Node.js 24 ES modules | JSON registry, GitHub Actions | `node --test`, markdownlint-cli2, local link checker | `package.json`, `scripts/` |
| Configuration | Node.js (built-ins only), PowerShell, C# / .NET | Keycloak (Docker Compose), JSON policies | `node --test`, .NET test harness | `checks/`, `identity/`, `agent/windows/` |
| ASAA | JavaScript (React 18, Vite), Python 3.11+ | FastAPI service, Alembic, PostgreSQL 16 | ESLint, Vitest, Playwright, axe-core, pytest | `package.json`, `apps/ap-api/pyproject.toml` |
| JARVIS | TypeScript on Node 24, Android (native), browser and VS Code extensions | Ollama (`llama3.2:latest`), MediaPipe, encrypted local storage | `tsc`, `node --test` with tsx, Playwright core | `package.json` |
| Templates | TypeScript, Node 24 / npm 11 workspaces | React + Vite, Express, Prisma, PostgreSQL, Zod | ESLint, Prettier, Vitest/e2e via workspaces | `package.json`, `.nvmrc` |
| Portfolio | TypeScript, Node 24 | React, TanStack (via Lovable Vite config), Radix UI, Cloudflare Wrangler | Vitest, Playwright, ESLint, Prettier | `package.json`, `wrangler.jsonc` |

Delivery tooling: GitHub Actions and Jenkinsfiles. Hosting is local-first; deployment configs (Netlify, Vercel, Render, Cloudflare) exist in some repos but live deployment needs owner authorization.
