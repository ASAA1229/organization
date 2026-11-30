# Policies

Organization-wide policies. Each policy has a status: **Baseline** (established direction), **Proposed** (needs owner ratification), or **Verification required** (written, enforcement not proven). A policy is never described as technically enforced merely because it is written down.

| Policy | Status | Summary |
|---|---|---|
| Branching and change control | Baseline; enforcement partly evidenced (see section 1) | Routine work targets `new`; `dev` and `main` are protected |
| Classification | Baseline | Personal only when the owner declares it; otherwise Professional |
| Cost and procurement | Baseline | Zero-cost default; explicit approval before any paid commitment |
| Security and privacy | Baseline principles; project controls need evidence | Least privilege, data minimization, secure defaults, auditability |
| Secrets and environment files | Baseline | Real values only in private git-ignored files or an approved secret store |
| AI and automation safety | Baseline principles; detailed risk tiers need approval | Human approval for consequential actions; local-first |
| Data governance | Proposed detailed standard | Classification, ownership, retention, deletion, sharing |
| Dependency approval | Baseline, machine-checked by Configuration | Owner approval record before adding packages, images, tools or bulk imports |
| Requirements and change governance | Baseline | Traceability, impact analysis, explicit approval |
| Documentation and reporting | Baseline | Evidence-based status, named owner, review date |
| Incident and continuity | Proposed | Severity, response, backup, recovery, lessons learned |
| People and workforce | Proposed; legal review required | Roles, access lifecycle, conduct, confidentiality |
| Client and commercial delivery | Proposed; legal and finance review required | Contract, scope, payment, acceptance, support |
| Supplier and procurement | Proposed | Due diligence, approval, access, renewal and exit |

Policy lifecycle: Draft, Review, Approved, Effective, Periodic review, Revised or Retired. Each policy names its owner, approver, effective date, scope, exceptions, review interval and enforcement evidence.

## 1. Branching and change control

**Standard branches** in every repository: `main` (release baseline), `dev` (integration), `new` (default target for routine feature, documentation and planned work), `fix` (focused defect correction), `test` (test and audit work).

**Target-branch rule.** All routine work and pull requests target `new`. Never target `dev` or `main` directly from a work branch.

**Promotion flow**

1. Work branch to `new`: normal reviewed contribution.
2. `new` to `dev`: promotion pull request after required checks and review.
3. `dev` to `main`: release pull request after acceptance, release readiness, rollback planning and owner authorization.

Only `new` to `dev` and `dev` to `main` are allowed promotions. A promotion needs explicit owner authorization recorded on the pull request (label `owner-authorized-promotion`). Promotion timing is the owner's choice; it is not an owner "blocker" and nobody promotes on the owner's behalf.

`fix` and `test` follow the project workflow but their changes ultimately enter through `new`, unless an approved incident procedure says otherwise.

**Never** force-push or rewrite published history. `dev` and `main` change only through merge commits of reviewed pull requests.

**Pull request body** carries: purpose, linked requirement or task id, scope, affected components, risk, test evidence, security and privacy, data and schema impact, rollback, documentation. Mark unverified items honestly.

**Enforcement evidence.** The rules are encoded in [registry/change-control.json](registry/change-control.json) and evaluated by `.github/workflows/change-control.yml` in this repository (`node scripts/governance.mjs pr-check`) and by project CI where present. The latest `node scripts/governance.mjs checkpoints` run reports branch protection on `dev` and `main` as "protected"; see [../reports/DEVELOPMENT_CHECKPOINTS.md](../reports/DEVELOPMENT_CHECKPOINTS.md). The 2026-11-20 audit had observed all 30 standard branch records unprotected, so the protected result is newer than that history. Native rulesets may not enforce source-to-target relationships, which is why the CI policy check exists.

## 2. Classification

Personal is used only when the owner explicitly labels a project personal (unpaid, close friends or family). Everything else is Professional. Record the classification for each project; do not infer it from subject matter or beneficiary. All six registered projects are Professional.

## 3. Cost and procurement

Operating cost ceiling is zero until the owner authorizes investment. Prefer free, open-source and existing local infrastructure. Do not activate paid hosting, subscriptions, APIs, registries or AI. A proposal for spend states purpose, amount and currency, one-time or recurring, alternatives, data and privacy implications, usage limits and an exit plan. Jenkins is in use; Nexus is paid and intentionally paused, and is not a blocker; do not request Nexus credentials.

## 4. Security, privacy and data

Principles: least privilege and need-to-know; secure defaults and defense in depth; data minimization and purpose limitation; encryption in transit and at rest where applicable; no committed credentials, tokens or private keys; auditability for privileged actions; separate development, test and production data; secure dependency and supply-chain management; defined retention, deletion, backup and recovery; privacy review before new personal data processing.

**Secrets and environment files.** Each project keeps a complete `.env.example` with variable names, purpose and safe placeholders only. Real values live only in the developer's private, git-ignored `.env` or an approved secret store. Ask the owner for a real value only when a task actually requires it. Never invent credentials. `scripts/validate-governance.mjs` scans tracked files and fails on credential material.

**Data classification (proposed taxonomy).**

| Class | Examples | Handling |
|---|---|---|
| Public | Approved public documentation | Publish after review |
| Internal | Non-public operational documentation | Organization access only |
| Confidential | Client data, business plans | Role-based access |
| Restricted | Credentials, sensitive personal data, incident details | Strong controls, minimal copies, audited handling |

The owner must approve the final taxonomy. Owner, classification, retention and correction/deletion are still undecided for most data domains; see [../architecture/SHARED_DATA_ARCHITECTURE.md](../architecture/SHARED_DATA_ARCHITECTURE.md).

**Data locality (enforced by Configuration).** Personal and employee data stays on the owner's laptop; services bind to loopback; external AI and speech services and external identity providers are disabled unless the owner changes the policy. The latest decision allows optional free external identity providers when explicitly configured, with local authentication first.

**Access lifecycle.** Grant access for a role and purpose, review privileged access periodically, remove it promptly on change or departure, avoid shared accounts.

**Incidents.** Record discovery time, affected systems and data, severity, containment, owner, evidence, root cause, corrective actions and closure. Escalate credential exposure, unauthorized access, personal-data exposure, data loss and unsafe automation immediately.

## 5. AI and automation safety

- Human approval for consequential, financial, external or irreversible actions.
- Before sending organization, client, source or personal data to an AI or third-party service, check classification, provider terms, retention and training settings, location and approval.
- No continuous cloud audio upload; voice is local-first and consent-aware (JARVIS).
- JARVIS payment apps are excluded from automation scope.
- AI providers are optional and disabled by default; a paid fallback needs explicit opt-in and owner approval.

## 6. Dependency approval

Configuration owns the approved dependency snapshot (`policy/approved-dependencies.json`) and the install and import policy. A new package, Docker image, tool or bulk import needs an owner approval record before the snapshot changes; never refresh the snapshot silently and never weaken a check to make it pass. Docker images must be pinned to an exact immutable reference.

## 7. Requirements, documentation and reporting

Use stable IDs from requirement to evidence ([STANDARDS.md](STANDARDS.md)). Report what changed, how it was verified, what remains, blockers, decisions needed and the next step. Distinguish verified fact, owner-reported context, assumption, proposal and unknown. Never report historical status as current without revalidation.

## 8. Open validation

Legal jurisdiction and privacy obligations, retention periods, residency, incident notification duties, approved providers and named data and security owners are not yet decided; they are listed in [../reports/OPEN_QUESTIONS_AND_VALIDATION.md](../reports/OPEN_QUESTIONS_AND_VALIDATION.md).
