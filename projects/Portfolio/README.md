# Portfolio project profile

| | |
|---|---|
| Repository | [ASAA1229/Portfolio](https://github.com/ASAA1229/Portfolio) (local folder `portfolio`, lower case) |
| Kind and classification | Product, Professional |
| Stack | TanStack Start + Vite + React/TypeScript, Cloudflare Workers-style runtime (`wrangler.jsonc`), R2 storage binding, Vitest, Playwright |
| Release decision (product repository) | **NOT ACCEPTED / NO-GO**. Authoritative record: `docs/PROJECT_STATUS.md` and `docs/RELEASE_READINESS.md` in the Portfolio repository |
| Facts verified against | `origin/new`, 2026-11-29 |

## 1. Objectives

A cinematic, streaming-service-inspired, multi-profile portfolio and an owner-managed content platform for four people. Visitors see profile-specific skills, projects, experience, certifications, education and contact pages; the owner and permitted administrators manage content, images and resumes without source-code edits.

## 2. Scope and exclusions

**In scope:** four profile experiences with shared navigation and design language; home, about, skills, projects and project details, experience, education, certifications, contact, privacy; an owner-only Admin CMS (content, images, resumes, personas, backups, audit, publication history); publishing approved content and resources to the right profile while drafts and private originals stay private; profile-grounded AI introduction and chat through the owner's JARVIS gateway; SEO, sitemap and robots, release integrity, controlled operational recovery.

**Exclusions and decisions:** each profile is isolated; each profile owner manages only their own profile and permitted content; the owner has full administrator access and other administrators are restricted (owner decision, treated as settled); it is not a multi-tenant SaaS; no paid AI or infrastructure without owner approval (the paid OpenAI fallback is off by default); resumes are private and never stored in `public/`; Lovable history and integration constraints are preserved. Profile consent and content rights for each profile are an open validation item (see [../../reports/OPEN_QUESTIONS_AND_VALIDATION.md](../../reports/OPEN_QUESTIONS_AND_VALIDATION.md)). This profile deliberately uses route names, not personal names or details.

## 3. Functionalities, modules and features

**Public routes** (`src/routes`): `/` (the first profile), `/people/ammu`, `/people/bava`, `/people/sai` (with the alias `/people/darling`), plus `about`, `skills`, `projects` and project detail, `experience`, `education`, `certifications`, `contact`, `portfolio`, `profiles`, `privacy`, and `people/$person/...` sections.

**Admin CMS routes:** `admin/login`, `admin/content`, `admin/images`, `admin/resumes`, `admin/personas`, `admin/backup`, `admin/audit` and the admin index.

**Library modules** (`src/lib`): profile storage and templates, CMS content, published content and SEO, resume extraction, mapping and publish history, image and resource lifecycle, admin authentication and optional SSO (`oidc.ts`, `admin-sso.ts`), login limiter, AI provider, chat, usage limits and knowledge, ASAA events and service manifest, release integrity helpers (policy signature, release disposition, customer release verifier).

**Scripts:** `audit:images`, `check:budget` (bundle budget), `check:browser`, `deploy:dry-run`, `release:local`, and the `local:*` family for a local production-style deployment.

## 4. Technology stack and architecture

- TanStack Start with Vite (via the Lovable Vite TanStack config), React, Radix UI components with a shadcn configuration (`components.json`), and `@hookform/resolvers` for forms.
- Runtime target: Cloudflare Workers-style (`wrangler.jsonc`, `nodejs_compat`), with a private R2 bucket binding `RESUME_BUCKET` for resumes; a local disk bucket emulation exists for local use (`src/lib/local-disk-bucket.ts`).
- Node.js `>=24`, npm 11.13 (`packageManager`). Tests: Vitest (unit and integration), `node --test` for the on-site change detection script, Playwright E2E, axe checks.
- Server-side secrets only: admin password and session secret, AI keys and OIDC client secret are never exposed to the browser (never use `VITE_*` for secrets).
- Visual direction (design context, not proof any screen is complete): dark interface with a red accent, profile selection and the section navigation above.

## 5. Epics and sub-epics

Epic IDs from the product register (`EPIC_REGISTER.md`, reconciled 2026-11-14/15).

| Epic | Name | Candidate sub-epics | Recorded state |
|---|---|---|---|
| PORT-E01 | Build stability and engineering foundation | environment, dependencies, CI, error handling | Implemented locally; Vitest suite recorded as flaky at that date |
| PORT-E02 | Four profiles and content architecture | schema, routing, data isolation, validation | Implemented |
| PORT-E03 | Cinematic UI, navigation, responsive | design system, layout, loading and error states | Implemented |
| PORT-E04 | Profile content and career sections | section CRUD, ordering, metadata, preview and publish | Implemented (all person fields CMS-managed); factual review pending |
| PORT-E05 | Resume manager and document processing | upload, validation, versioning, privacy, rollback | Partial; hosted R2 not tested |
| PORT-E06 | Image and media manager, galleries | upload, storage, gallery, optimization | Partial; hosted R2 not tested |
| PORT-E07 | AI intro, chat and voice | provider abstraction, secrets, prompts, rate and cost controls, safe fallback | Partial; real JARVIS gateway untested |
| PORT-E08 | Accessibility, security, performance | axe, security matrix, performance budgets | Source hardening; INP over the 200 ms target at that date |
| PORT-E09 | QA, publishing, release | environment configuration, hosting, analytics, UAT, rollback | Pending |

## 6. APIs and integrations

- **Own server routes** under `src/routes/api` and `src/server.ts`; service manifest `/.well-known/asaa-service`; `X-Request-ID` echoed.
- **Consumes:** Keycloak (`portfolio-admin` client; optional Admin SSO when `PORTFOLIO_OIDC_ISSUER`, `_CLIENT_ID` and `_CLIENT_SECRET` are set; can require a role and an MFA claim); the JARVIS site AI gateway (`JARVIS_AI_URL`, `JARVIS_AI_KEY`, optional); ASAA event ingestion through `portfolio-events` (`ASAA_EVENTS_URL` and a token or client credentials; never sends content).
- **Owns data domain:** profiles, media and resumes, isolated per profile.
- Details: [../../architecture/PROJECT_INTEGRATIONS.md](../../architecture/PROJECT_INTEGRATIONS.md).

## 7. Constraints that matter when you contribute

Preserve profile isolation and consent. Never commit resumes or secrets. Do not convert it into a multi-tenant product. Keep `/.well-known/asaa-service` free of secrets. Check `ASSET-LICENSES.md` before adding any asset.

## 8. Completed, ongoing and pending (from evidence)

Source: [../../reports/PROJECT_STATUS.md](../../reports/PROJECT_STATUS.md), generated 2026-11-29 by `node scripts/governance.mjs progress`.

- **Tasks tracked:** 44. **Implemented and integrated on `new`:** 24. **In progress:** 9. **Not started:** 9 (the Phase D plan items `D4.1` to `D4.9`: shared profile-data architecture, four profile workflows, profile switching, admin image management, resume upload, hosted R2, secure retrieval, AI introduction, AI chat; later phases carry related implemented tasks). **Blocked (owner):** 1 (`E2:D6.2` profile-scoped administration, which the owner's later decision describes as settled, so the record needs refreshing). **Deferred to testing:** 1 (`E:D6.11`, source-level performance and resource gaps). **Tested, accepted, released:** 0 each.
- **Product-side gates:** hosted CI and staging run, hosted R2 acceptance, manual accessibility review, INP at or under 200 ms, runtime and upload-security acceptance, owner sign-off.

## 9. Local setup and run

Requirements: Node.js 24 or newer, npm, Git. Commands are from the README and `package.json` on `new`.

```powershell
cd portfolio
git switch new
npm ci
Copy-Item .env.example .env.local
npm run dev          # open the local URL printed by the dev server
```

Checks: `npm run verify` (package-manager check, typecheck, lint, tests, build, bundle budget). Individually: `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run check:budget`, `npm run test:e2e` (builds then runs Playwright). Local production-style run: `npm run local:init`, `local:deploy`, `local:start`, `local:status`, `local:smoke`, `local:stop`, `local:rollback`. Dry-run of a Cloudflare deploy: `npm run deploy:dry-run` (does not deploy).

`.env.local` names (placeholders in `.env.example`): `JARVIS_AI_URL`, `JARVIS_AI_KEY`, `VITE_SITE_URL`, `OPENAI_API_KEY` (optional, paid fallback also needs `PORTFOLIO_AI_ALLOW_PAID_FALLBACK=true`), `PORTFOLIO_ADMIN_PASSWORD`, `PORTFOLIO_ADMIN_SESSION_SECRET`, `PORTFOLIO_OIDC_*`, `ASAA_EVENTS_*`. Generate the session secret locally, for example with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Never commit `.env.local`.

## 10. FAQ and troubleshooting

- **The Admin will not log in.** Set `PORTFOLIO_ADMIN_PASSWORD` and `PORTFOLIO_ADMIN_SESSION_SECRET` in `.env.local` (server-side, no `VITE_` prefix). SSO needs all three OIDC values and a reachable issuer; loopback `http` is allowed, otherwise `https`.
- **AI chat says unavailable.** That is the safe default when no provider is configured; the UI may show profile-grounded offline answers. Start JARVIS with its site gateway and set `JARVIS_AI_URL` and `JARVIS_AI_KEY`.
- **A Vitest timeout in the image or resume lifecycle tests.** The product recorded this suite as flaky; rerun once, and report a repeat as a defect rather than skipping the test.
- **The README says validation is paused.** That sentence in the product README is dated 2026-11-13. The owner's later execution baseline (2026-11-27) says automated testing and local verification should proceed. Treat the README line as stale and confirm with the owner before relying on either; flagged as a discrepancy in the PR.
- **Why is the repository folder lower case?** The registry records `localDir: portfolio` for the slug `ASAA1229/Portfolio`; Windows is case-insensitive but scripts use the registered name.

## 11. Sources

Portfolio `README.md`, `package.json`, `wrangler.jsonc`, `.env.example`, `EPIC_REGISTER.md`, `src/routes`, `src/lib`; organization `reports/PROJECT_STATUS.md`.
