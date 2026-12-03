# Portfolio — Profile

Evidence base: `ASAA1229/Portfolio` `origin/new` at `c43783b` (2026-11-30).

## Purpose

A multi-profile, cinematic portfolio website and owner-managed content platform for four profiles (Abhishek, Amulya, Anjini, Sai).

## Status by dimension

| Dimension | State |
|---|---|
| Development | Since the previous profile, merged to `new`: tested image upload validation and key helpers, JARVIS mock-server and admin CMS authorization/isolation tests, Person/ProfilePage JSON-LD and image dimensions, verified restore, health endpoint, structured logging, env check and Cloudflare config checks |
| Testing | Repository tests only; fresh-clone result in [Developer Setup](../../onboarding/DEVELOPER_SETUP.md); hosted storage and real JARVIS gateway untested |
| DevOps | `Portfolio CI and Artifact Integrity` succeeded on `c43783b`; Cloudflare deployment is dry-run only |
| Release | Not release-ready; owner acceptance not recorded |

## Modules

| Path | Responsibility |
|---|---|
| `src/` | React / TanStack (Vite) application: public profile experiences and owner Admin CMS |
| `e2e/`, `scripts/` | Playwright tests, release, local-production, budget and audit scripts |
| `wrangler.jsonc` | Cloudflare deployment configuration (dry-run scripts only) |
| `contracts/`, `docs/`, `ci/`, `Jenkinsfile` | Ecosystem contract copy, documents and delivery |

## Functionality

Four profile routes, Admin CMS (content, images, resumes, backups, audit, publication history), SEO and release integrity, profile-grounded AI chat through the JARVIS gateway (paid fallback disabled by default).

## APIs and integrations

- TanStack Start (React) application with server route `src/routes/api/chat.ts` for AI chat; public routes for profiles, projects, skills, experience and contact; owner Admin CMS under `/admin` (content, images, resumes, personas, backup, audit).
- JARVIS: `src/lib/ai-provider.ts` resolves the provider from server-side `JARVIS_AI_URL` and `JARVIS_AI_KEY`; a paid OpenAI fallback needs `OPENAI_API_KEY` and `PORTFOLIO_AI_ALLOW_PAID_FALLBACK=true` and is off by default; without a provider the UI shows profile-grounded offline answers.
- ASAA: `src/lib/asaa-events.ts` produces events (client credentials supported) and `src/lib/service-manifest.ts` serves the manifest; admin sign-in can use the shared realm (`src/lib/admin-sso.ts`). All off unless configured. Status per integration: [project integration register](../../architecture/PROJECT_INTEGRATIONS.md).

## Database and storage

No relational database. Content, images and resumes are stored in a private Cloudflare R2 bucket (binding `RESUME_BUCKET`, `wrangler.jsonc`), with a storage adapter, lock and recovery code in `src/lib/storage-*.ts`; local tests use Miniflare and a local-disk bucket. Backups: `src/lib/admin-backup.ts`. AI chat transcripts are not stored; only usage counters.

## Setup

```powershell setup repo=Portfolio
npm install
npm run verify
```

Then copy `.env.example` to `.env.local` and run `npm run dev`. Needs Node 24. More: [Portfolio setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#portfolio).

## Testing

- `npm run verify` (package-manager check, typecheck, lint, Vitest, build, bundle budget); `npm run test:e2e` (Playwright, 4 specs in `e2e/`); `npm run check:browser` (browser audit).
- About 60 test files under `src/test` and `src/lib`.
- CI (`Portfolio CI and Artifact Integrity` on `new`): package-manager check, dependency audit, SBOM, typecheck, lint, tests, build, budget, E2E and browser audit.

## Known limitations

- The repository README records release status NO-GO; the Vitest suite was described as flaky on 2026-11-14.
- INP is above its 200 ms target; no manual accessibility review; no hosted R2 acceptance or staging deployment is recorded.
- The JARVIS and ASAA links are tested against mocks only.

## Exclusions

Per-profile consent and isolation rules apply (organization project rules); drafts and private originals never publish. Paid AI fallback needs explicit opt-in. The repository README states the current release status is NO-GO.

## Status

Baseline 68 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [Portfolio setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#portfolio).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 61 percent complete, with media storage, a Gemini AI gateway and usage analytics for the ecosystem. The repository is a profile website whose AI chat uses the JARVIS gateway. Those statements had no cited evidence and are superseded.

## Current monitoring — 2026-12-02

**Weighted epic progress: 55.6%.** Portfolio CI/artifact integrity and Verify portfolio passed on new head `fa020742` (46727432419, 46727432179); Organization gates failed (46727433273). Hosted storage, profile/CMS acceptance, accessibility/performance and owner release approval remain open. Release remains NO-GO. See [current organization report](../../reports/ORGANIZATION_MONITORING_2026-12-03_0836IST.md).
