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

## Exclusions

Per-profile consent and isolation rules apply (organization project rules); drafts and private originals never publish. Paid AI fallback needs explicit opt-in. The repository README states the current release status is NO-GO.

## Status

Baseline 68 percent (Phase D prompt, unmeasured). Task-level status: [task register](../../docs/registers/TASK_REGISTER.md). Setup: [Portfolio setup](../../onboarding/PROJECT_SETUP_AND_FAQ.md#portfolio).

## Corrected statements

Earlier text of this profile (2026-11-27) said: about 61 percent complete, with media storage, a Gemini AI gateway and usage analytics for the ecosystem. The repository is a profile website whose AI chat uses the JARVIS gateway. Those statements had no cited evidence and are superseded.
