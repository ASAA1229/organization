# Policies

## Purpose

The organization policies that tooling enforces, with the registry file each one is read from. A policy here that is not in a registry file is marked as a written rule only.

## Branching and change control

Source: `governance/registry/change-control.json` (DEC-ORG-004). Enforced by `node scripts/governance.mjs pr-check`, which every repository calls through `.github/workflows/change-control.yml`.

- Routine pull requests target `new`. `dev` and `main` are protected bases.
- Allowed promotions: `new` to `dev`, `dev` to `main`. A promotion pull request needs the label `owner-authorized-promotion`.
- Forbidden: force-pushing or rewriting published history; committing directly to `dev` or `main`.
- A pull request body must contain these sections (matched by heading text): purpose, linked requirement or task, scope, affected components, risk, test evidence, security, data/schema impact, rollback, documentation.

## Secrets and credentials

Enforced by `scripts/validate-governance.mjs` and `node scripts/governance.mjs secrets` (`scripts/lib/secrets.mjs`): no tracked secret-bearing files and no credential material in tracked files. Findings print fingerprints, never values. Reviewed exceptions live in `governance/secret-scan-allowlist.json`. `.gitignore` excludes `.env` files, keys, credentials, logs, local databases and backups.

## Repository compliance

`node scripts/governance.mjs compliance` checks each registered repository against the baseline in `scripts/lib/compliance.mjs` (for example `.gitignore` present and excluding env files) and reports a compliance score. It no longer checks for a README.

## Cost

Zero cost is the default until the owner explicitly changes it (DEC-ORG-005, `governance/registry/organization.json`). Written rule; no tool enforces it.

## Authorization

Monitoring, reports and baselines are not implementation authorization (DEC-ORG-006). Only the owner authorizes merges to protected branches, promotions, deployments, purchases and releases. Written rule; promotion authorization is the part enforced by `pr-check`.
