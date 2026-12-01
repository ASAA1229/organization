# Branch Protection Status

ORG-O04. Read and changed 2026-12-01 with the GitHub CLI as the repository administrator account (admin permission confirmed on all six repositories).

## Before

`gh api repos/ASAA1229/<repo>/branches/<branch>/protection` returned "Branch not protected" (HTTP 404), `gh api repos/ASAA1229/<repo>/rulesets` returned an empty list, and the branch `protected` flag was false, for each of `new`, `dev` and `main` in ASAA, Configuration, JARVIS, Templates, Portfolio and organization: 18 branches, none protected. This matches the policy gap recorded as risk ORG-R04.

## Change made

A minimal classic branch protection was applied with `PUT repos/ASAA1229/<repo>/branches/<branch>/protection` to all 18 branches:

| Setting | Value |
|---|---|
| Force pushes | blocked |
| Branch deletion | blocked |
| Required pull request reviews | none |
| Required status checks | none |
| Restrictions on who can push | none |
| Enforce for administrators | off |

The response was read back for every branch: force pushes false, deletions false, no required reviews, no required status checks. Nothing else was changed. Because no review or status check is required and administrators are not bound, the owner's manual merges and direct pushes work as before; only history rewriting and deleting these three branches are now refused.

## Owner decisions that remain

- Require pull requests, reviews or passing status checks on `new`, `dev` or `main`. Not applied on purpose: it would change how the owner merges.
- Restrict promotion paths (only `new` into `dev`, only `dev` into `main`) as written in the branching policy; needs rulesets or required checks.
- Enforce rules for administrators.

To undo the change: `gh api -X DELETE repos/ASAA1229/<repo>/branches/<branch>/protection`.
