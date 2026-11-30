# Project status

**Generated:** 2026-11-29  
**Command:** `node scripts/governance.mjs progress` run in the organization repository against this repository plus the five sibling clones (`ASAA_WORKSPACE_ROOT` set to the folder holding them), reading git refs after `git fetch origin` in each; the integrated reference is `origin/new`. No GitHub flag, so pull request data comes from commit references only.  
**Method (from the tool):** development status comes from the latest development evidence record with verified references, else IN PROGRESS when commits cite the task id, else NOT STARTED. Lifecycle is separate: `integrated` means the implementing commit is on `origin/new`; `tested`, `accepted` and `released` need test, acceptance and release records, and there are none.

Do not edit the numbers by hand. Regenerate with the command above. Product repositories carry their own authoritative `docs/PROJECT_STATUS.md`; this report is the organization-level evidence view.

## Summary by project

| Project | Tasks | Implemented | In progress | Blocked | Deferred | Not started | Out of scope | Integrated | Tested | Accepted | Released | Baseline % (Phase D prompt) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ASAA | 56 | 24 | 21 | 8 | 0 | 2 | 1 | 24 | 0 | 0 | 0 | 64 |
| JARVIS | 48 | 25 | 20 | 3 | 0 | 0 | 0 | 25 | 0 | 0 | 0 | 76 |
| Templates | 53 | 32 | 21 | 0 | 0 | 0 | 0 | 32 | 0 | 0 | 0 | 74 |
| Portfolio | 44 | 24 | 9 | 1 | 1 | 9 | 0 | 24 | 0 | 0 | 0 | 68 |
| Configuration | 30 | 17 | 12 | 1 | 0 | 0 | 0 | 17 | 0 | 0 | 0 | 12 |
| organization | 55 | 39 | 13 | 3 | 0 | 0 | 0 | 39 | 0 | 0 | 0 | 22 |
| **Total** | 286 | 161 | 96 | 16 | 1 | 11 | 1 | 161 | 0 | 0 | 0 | |

The "Baseline %" column is the starting figure recorded in `governance/registry/projects.json` from the Phase D master development prompt. It is a historical baseline, not a measurement. Implemented is not tested: no project has a test, acceptance or release record.

## Summary by milestone

| Milestone | Title | Tasks | Implemented % (of tasks) | Lifecycle |
|---|---|---|---|---|
| D0 | Shared foundations and blockers | 25 | 0 | in-development: 25 |
| D1 | Core ASAA platform | 18 | 0 | not-started: 2, in-development: 16 |
| D2 | JARVIS | 20 | 0 | in-development: 20 |
| D3 | Templates | 21 | 0 | in-development: 21 |
| D4 | Portfolio | 18 | 0 | not-started: 9, in-development: 9 |
| E:D0 | Phase E: organization-wide integration | 12 | 92 | in-development: 1, integrated: 11 |
| E:D1 | Phase E: Configuration | 7 | 100 | integrated: 7 |
| E:D2 | Phase E: organization | 10 | 100 | integrated: 10 |
| E:D3 | Phase E: ASAA | 14 | 43 | in-development: 8, integrated: 6 |
| E:D4 | Phase E: JARVIS | 11 | 91 | in-development: 1, integrated: 10 |
| E:D5 | Phase E: Templates | 14 | 100 | integrated: 14 |
| E:D6 | Phase E: Portfolio | 12 | 92 | in-development: 1, integrated: 11 |
| E2:D0 | Phase E2: organization-wide integration | 9 | 89 | in-development: 1, integrated: 8 |
| E2:D1 | Phase E2: Configuration | 9 | 89 | in-development: 1, integrated: 8 |
| E2:D2 | Phase E2: organization | 9 | 100 | integrated: 9 |
| E2:D3 | Phase E2: ASAA | 13 | 69 | in-development: 4, integrated: 9 |
| E2:D4 | Phase E2: JARVIS | 11 | 82 | in-development: 2, integrated: 9 |
| E2:D5 | Phase E2: Templates | 12 | 100 | integrated: 12 |
| E2:D6 | Phase E2: Portfolio | 10 | 90 | in-development: 1, integrated: 9 |
| E3:D0 | Phase E3: integration and promotion | 1 | 0 | in-development: 1 |
| E3:D1 | Phase E3: shared identity configuration | 2 | 100 | integrated: 2 |
| E3:D2 | Phase E3: organization checkpoints | 1 | 100 | integrated: 1 |
| E3:D3 | Phase E3: ASAA identity and authorization | 11 | 82 | in-development: 2, integrated: 9 |
| E3:D4 | Phase E3: JARVIS authentication and local-server hardening | 6 | 100 | integrated: 6 |
| E3:D5 | Phase E3: Templates authentication and web hardening | 6 | 100 | integrated: 6 |
| E3:D6 | Phase E3: Portfolio admin access and security headers | 4 | 100 | integrated: 4 |

Milestones D0 to D4 were the Phase D development plan; their tasks show `IN PROGRESS` because commits cite the task ids but no development evidence record marks them IMPLEMENTED. Milestones E, E2 and E3 carry development evidence records.

## Tasks by project

Each list shows the task id, title and the tool's development status. "Completed" below means development status IMPLEMENTED with an integrated commit on `new`; it does not mean tested or accepted.

### ASAA

**Completed (implemented, integrated on `new`): 24**

- `E:D3.2` Identity and authorization integration at application level
- `E:D3.6` Purchase-to-pay and accounts payable workflows
- `E:D3.10` Reporting, analytics, data lineage and freshness integration
- `E:D3.11` Cross-project event and service integration
- `E:D3.13` Frontend paths for all implemented backend capabilities
- `E:D3.14` Consistent permissions, data ownership and audit handling
- `E2:D3.2` Workforce and employee lifecycle workflows
- `E2:D3.4` Attendance, shifts, holidays, leave, timesheets and expense workflows
- `E2:D3.5` Payroll workflows and required tax mechanisms
- `E2:D3.7` Accounts payable and purchase-to-pay integration
- `E2:D3.8` Accounts receivable and billing workflows
- `E2:D3.10` Reporting, analytics freshness and data-lineage integration
- `E2:D3.11` Cross-project event delivery, retry and recovery contracts
- `E2:D3.12` Permissions, audit records and organization isolation applied consistently
- `E2:D3.13` Frontend screens reconciled against backend APIs and approved workflows
- `E3:D3.16` Swagger UI sign-in through the OpenAPI bearer scheme
- `E3:D3.17` Demo organization seed for development and test
- `E3:D3.18` Security review fixes for request models, HR document references, JWT claims and CORS
- `E3:D3.19` Label identity seed records TEMPORARY / TEST DATA
- `E3:D3.20` Restore the web end-to-end receivables check
- `E3:D3.21` Scope AR adjustments, reports and payroll runs
- `E3:D3.22` One-command local run: API, Swagger and portal
- `E3:D3.23` Demo data for every portal workspace
- `E3:D3.24` Portal SSO session survives a page reload without stored tokens

**Ongoing (in progress): 21**

- `D1.1` Organization administration and governance workflows
- `D1.2` Authentication and authorization integration
- `D1.4` Employee onboarding and offboarding workflows
- `D1.5` Employee and workforce management
- `D1.7` Leave and attendance workflows
- `D1.8` Timesheet and expense management
- `D1.9` Supplier management
- `D1.10` Procurement and accounts-payable workflows
- `D1.11` Accounts-receivable and billing workflows
- `D1.12` Project, product and service-delivery module
- `D1.13` Reporting and analytics
- `D1.14` Reporting data freshness and lineage
- `D1.15` Security, privacy and audit
- `D1.16` Shared data ownership and cross-project integration interfaces
- `D1.17` Application-level backup and recovery automation
- `D1.18` Operational configuration and deployment management
- `E:D3.1` Remaining organization governance workflows
- `E:D3.4` Payroll, leave, attendance, timesheet and expense workflows
- `E:D3.7` Accounts receivable and billing lifecycle integration
- `E3:D3.14` Server-side data-scope enforcement from approved role assignments
- `E3:D3.15` Identity relationship structures and dummy identity fixtures

**Blocked: 8**

- `E:D3.3` Employee lifecycle and workforce workflows (blocker: recruitment, performance and employee-relations scope not confirmed as approved; screens remain placeholders)
- `E:D3.5` Supplier and procurement integration (blocker: supplier onboarding documents and bank-detail verification policy)
- `E:D3.8` Project and product management functionality (blocker: project/product/requirements/QA/CI-CD workspaces need requirement decisions)
- `E:D3.9` Remaining service-delivery workflows (blocker: remaining service-delivery scope needs requirement decisions)
- `E:D3.12` Backup and operational workflow integration (blocker: retry worker scheduled (bf3b186); scheduled backup needs owner backup key, destination and RPO/RTO)
- `E2:D3.3` Recruitment, performance and employee relations where approved (blocker: recruitment, performance and employee relations appear only as unapproved P2 expansion bullets)
- `E2:D3.6` Supplier and procurement workflows (blocker: supplier onboarding documents and bank-detail verification policy)
- `E2:D3.9` Project, product and service-delivery workflows (blocker: project/product/service-delivery scope decisions)

**Pending (not started or deferred): 2**

- `D1.3` Identity-provider and user-lifecycle integration interfaces
- `D1.6` Payroll workflows

**Out of scope: 1**

- `E2:D3.1` Remaining governance and authority workflows

### JARVIS

**Completed (implemented, integrated on `new`): 25**

- `E:D4.1` Command lifecycle across server, desktop, HUD and Android
- `E:D4.2` Approvals and recovery state consistency
- `E:D4.3` Cancellation, timeout, expiry and recovery handling
- `E:D4.4` Payment exclusions enforced by every tool and execution path
- `E:D4.5` Local, offline and cloud routing integration
- `E:D4.6` Planner, agent and tool execution contracts
- `E:D4.8` Retrieval and knowledge integration with approved knowledge sources
- `E:D4.9` Event synchronization and task-state consistency
- `E:D4.10` Developer automation and artifact interface architecture
- `E:D4.11` Failure handling leaves no inconsistent task or device state
- `E2:D4.1` Command lifecycle consistency across server, desktop, HUD and Android
- `E2:D4.2` Planner, tool registry and execution engine share validated tool contracts
- `E2:D4.3` Approval persistence, expiry, cancellation and recovery
- `E2:D4.4` Payment exclusions on every tool, command path and entry point
- `E2:D4.5` Device enrollment, revocation and per-device sessions
- `E2:D4.6` Approved knowledge-source registry and retrieval integration
- `E2:D4.7` Local, offline and cloud execution routing
- `E2:D4.8` Agent planning, execution, recovery and task-state synchronization
- `E2:D4.9` Developer automation interfaces and artifact workflows
- `E3:D4.12` Development-only demo login through ASAA SSO
- `E3:D4.13` Local server hardening
- `E3:D4.14` Label demo-login settings TEMPORARY / TEST DATA
- `E3:D4.15` JARVIS Studio: chat, API keys and learning
- `E3:D4.16` JARVIS Studio: Code view on approved folders
- `E3:D4.17` JARVIS Learn VS Code extension and episode ingestion

**Ongoing (in progress): 20**

- `D2.1` Core assistant, agent and desktop-module integration
- `D2.2` Remaining agent-tool integration paths
- `D2.3` Wake-word detection and voice-command handling
- `D2.4` Voice input, speech processing and response workflows
- `D2.5` Local/cloud/offline routing logic
- `D2.6` Audio privacy and data-handling safeguards
- `D2.7` Windows desktop automation workflows
- `D2.8` Application interaction and Notepad automation
- `D2.9` Android application integration
- `D2.10` Per-device session management
- `D2.11` QR pairing and authenticator workflows
- `D2.12` Session revocation and recovery
- `D2.13` Remaining recovery and device-registration paths
- `D2.14` Retrieval and knowledge-management architecture
- `D2.15` Configurable retrieval evaluation and metrics
- `D2.16` Jenkins integration interfaces
- `D2.17` Artifact publishing and retrieval interfaces
- `D2.18` Monitoring, audit and operational recovery
- `D2.19` Automation permission and human-approval controls
- `D2.20` Cross-module event and state synchronization

**Blocked: 3**

- `E:D4.7` Android command and device-session integration (blocker: Android build unverified: no Gradle wrapper, Android SDK or working JDK on the development machine)
- `E2:D4.10` Reconcile the E:D4.7 source/buildability gap (blocker: Android build needs a JDK, Android SDK and Gradle wrapper; definite source errors fixed (29dde77))
- `E2:D4.11` E:D4.10 remains blocked until the owner decision is supplied (blocker: live Jenkins/Nexus scope and credentials (E:D4.10))

### Templates

**Completed (implemented, integrated on `new`): 32**

- `E:D5.1` Authoring-to-generation workflow
- `E:D5.2` Catalog, taxonomy and sector management integration
- `E:D5.3` Visual and source-code customization workflows
- `E:D5.4` AI-assisted creation and JARVIS mini-feature integration
- `E:D5.5` Template versioning, release and lifecycle integration
- `E:D5.6` Collaboration and workspace workflows
- `E:D5.7` ZIP export and GitHub handoff integration
- `E:D5.8` Connector revocation and credential protection enforced throughout
- `E:D5.9` Isolated execution, resource control and cleanup
- `E:D5.10` Deployment-provider interfaces and authorization handling
- `E:D5.11` Generated projects have consistent structure and reusable foundations
- `E:D5.12` Env Snapshot reconciled against the approved feature scope
- `E:D5.13` Template assets, operations and delivery management integration
- `E:D5.14` Employee and management access controls consistently enforced
- `E2:D5.1` Authoring-to-generation workflow reconciled with the approved lifecycle
- `E2:D5.2` Taxonomy, sector and management workflows
- `E2:D5.3` Visual editor, source editor and generated-project customization
- `E2:D5.4` AI-assisted generation and optional JARVIS mini-features
- `E2:D5.5` Version comparison, release and lifecycle handling
- `E2:D5.6` Collaboration and workspace gaps
- `E2:D5.7` ZIP export, GitHub handoff and deployment-provider contracts
- `E2:D5.8` Secret and credential files excluded from every export and handoff path
- `E2:D5.9` Isolated execution resource, network and filesystem controls
- `E2:D5.10` Generated-project structure and template compatibility
- `E2:D5.11` Environment Snapshot reviewed against its approved scope
- `E2:D5.12` Employee and management permissions across authoring, review and delivery
- `E3:D5.13` Development-only demo account seed
- `E3:D5.14` Authentication and web server hardening
- `E3:D5.15` Label demo seed account TEMPORARY / TEST DATA
- `E3:D5.16` Post-merge review fixes (SSO auto-link, seed ownership, traversal tests, hash upgrade)
- `E3:D5.17` Apply formatting so CI format checks pass
- `E3:D5.18` Fix SSO, rate-limit and end-to-end test harness failures

**Ongoing (in progress): 21**

- `D3.1` Template authoring architecture
- `D3.2` Visual editing and configuration workflows
- `D3.3` Advanced source-code editing and configuration
- `D3.4` AI-assisted template creation
- `D3.5` JARVIS mini-features integration
- `D3.6` Template catalogue and taxonomy management
- `D3.7` Sector-specific template organization and administration
- `D3.8` Template generation and customization workflows
- `D3.9` Generated-project structure and configuration
- `D3.10` Template versioning and lifecycle management
- `D3.11` Collaboration and shared-workspace functionality
- `D3.12` ZIP export workflows
- `D3.13` GitHub repository creation and handoff interfaces
- `D3.14` Deployment workflow integrations
- `D3.15` Isolated execution and resource control
- `D3.16` Execution cancellation and cleanup
- `D3.17` Environment Snapshot feature
- `D3.18` Linux/AIX snapshot collection and output generation
- `D3.19` TXT/JSON reporting and CMM ICG/ACQ/ISS mapping
- `D3.20` Connector architecture for CI/CD and artifact systems
- `D3.21` Operational monitoring and asset management

### Portfolio

**Completed (implemented, integrated on `new`): 24**

- `E:D6.1` Integration of all four profile experiences
- `E:D6.2` Profile-specific data and content management
- `E:D6.3` Image and resume storage lifecycle integration
- `E:D6.4` AI gateway and provider integration
- `E:D6.5` AI usage accounting and budget-control integration
- `E:D6.6` JARVIS integration interface
- `E:D6.7` Admin authorization across every administrative operation
- `E:D6.8` Media and resume lifecycle handling
- `E:D6.9` Per-profile monitoring and resource usage reporting
- `E:D6.10` Publishing and content lifecycle integration
- `E:D6.12` Storage, AI and profile modules share consistent security and data boundaries
- `E2:D6.1` Four profile experiences and profile-specific content workflows
- `E2:D6.3` Image and resume lifecycle handling
- `E2:D6.4` AI usage limits and accounting consistent across storage configurations
- `E2:D6.5` AI provider and JARVIS integration contracts
- `E2:D6.6` ASAA event delivery, retry and failure handling
- `E2:D6.7` Publishing, unpublishing and content freshness
- `E2:D6.8` Monitoring and usage limits across all four profiles
- `E2:D6.9` Source-level performance and maintainability
- `E2:D6.10` Secrets and service-account credentials never exposed in responses or logs
- `E3:D6.11` Development-only demo admin login helper
- `E3:D6.12` Admin guard path normalisation and public security headers
- `E3:D6.14` CI format fixes and no personal email in tests
- `E3:D6.13` Label demo-login settings TEMPORARY / TEST DATA

**Ongoing (in progress): 9**

- `D4.10` Server-side AI gateway integration
- `D4.11` Optional JARVIS gateway integration
- `D4.12` AI usage, error-handling and rate control
- `D4.13` Rendering and interaction optimization
- `D4.14` Profile-specific administrative controls
- `D4.15` Media and asset lifecycle management
- `D4.16` Publishing and deployment workflow
- `D4.17` Application-level security and access control
- `D4.18` Monitoring, error reporting and recovery

**Blocked: 1**

- `E2:D6.2` Profile-scoped administration and authorization (blocker: per-profile admin roles need the owner role model)

**Pending (not started or deferred): 10**

- `D4.1` Shared profile-data architecture
- `D4.2` Four profile data-management workflows
- `D4.3` Profile switching and dynamic content management
- `D4.4` Administrative image management
- `D4.5` Resume upload and document management
- `D4.6` Hosted R2 storage integration
- `D4.7` Secure media and resume retrieval
- `D4.8` AI introduction functionality
- `D4.9` AI chat integration
- `E:D6.11` Source-level performance and resource-management gaps

### Configuration

**Completed (implemented, integrated on `new`): 17**

- `E:D1.1` Policy implementation reconciled with the latest approved dependency snapshot
- `E:D1.2` Dependency approval checks consume the correct approval records
- `E:D1.3` Docker image validation handles project and environment-specific references
- `E:D1.4` Mutable image references cannot bypass the immutable-reference policy
- `E:D1.5` Dependency inventory and snapshot comparison remain consistent
- `E:D1.6` Schema, environment, locality, secret-reference and drift policies consumed by relevant projects
- `E:D1.7` Configuration versioning and rollback integrated with consuming services
- `E2:D1.1` Dependency approval records reconciled with the approved inventory
- `E2:D1.2` Every project consumes the correct approved configuration and policy version
- `E2:D1.3` Environment and schema configuration contracts
- `E2:D1.4` Data-locality and secret-reference policy integration
- `E2:D1.5` Consistent configuration versioning and rollback
- `E2:D1.6` Policy history and change-ledger consistency
- `E2:D1.7` Mutable image rules not bypassable by overrides or fallbacks
- `E2:D1.9` Duplicated policy logic removed from project repositories where a shared policy applies
- `E3:D1.10` Swagger sign-in client and local demo user script
- `E3:D1.11` Label the local demo user TEMPORARY / TEST DATA

**Ongoing (in progress): 12**

- `D0.1` Dependency approval engine
- `D0.2` Immutable Docker image reference validation
- `D0.3` Dependency inventory and snapshot-difference handling
- `D0.4` Configuration schema validation
- `D0.5` Data-locality policy enforcement
- `D0.6` Environment-specific configuration handling
- `D0.7` Local Keycloak configuration and lifecycle automation
- `D0.8` Configuration versioning and rollback
- `D0.9` Configuration drift detection
- `D0.10` Policy checks integrated into project workflows
- `D0.11` Safe secret-reference handling
- `D0.12` Machine-readable policy and approval interfaces

**Blocked: 1**

- `E2:D1.8` Three outstanding owner-decision warnings resolved once decisions are supplied (blocker: REQ-20261122-8F2C2ECE: APPROVAL-2026-11-20-001 wording conflict, missing APR-INITIAL-KEYCLOAK and APR-INITIAL-DOCKER records)

### organization

**Completed (implemented, integrated on `new`): 39**

- `E:D0.1` Integrated governance implementation covers all six repositories
- `E:D0.2` Repository, branch inventory and project progress sourced from GitHub evidence
- `E:D0.3` Each implementation claim linked to a commit and its branch reachability
- `E:D0.4` Cross-project identity and service-identity contracts
- `E:D0.5` Shared API and event contracts
- `E:D0.6` Configuration and secret-reference contracts between projects
- `E:D0.7` Cross-project data ownership and synchronization boundaries
- `E:D0.8` Audit, error, monitoring and risk information consistently consumed
- `E:D0.9` Dependency and change-control enforcement across all repositories
- `E:D0.10` Monitoring distinguishes implemented, integrated, tested, accepted and released
- `E:D0.12` Organization-level status cannot be inflated by closed PRs or manual checkboxes
- `E:D2.1` GitHub inventory is the source used by organization monitoring
- `E:D2.2` Task-to-commit evidence mapping for all six repositories
- `E:D2.3` Dependency graph for the six projects
- `E:D2.4` Risk reporting reflects actual unresolved dependencies
- `E:D2.5` Organization-level progress and milestone aggregation
- `E:D2.6` Project development status derived from implementation evidence
- `E:D2.7` Shared service and API contract evidence
- `E:D2.8` Promotion rules consistently enforced by project workflows
- `E:D2.9` Governance reporting exposes missing branch protections and policy violations
- `E:D2.10` Cross-project status and reporting integration
- `E2:D0.1` Reconcile the organization backlog against all six repositories and Phase E2
- `E2:D0.2` Resolve the templates-web identity-consumer gap
- `E2:D0.3` Add or reconcile the Portfolio portfolio-events identity declaration
- `E2:D0.4` Every cross-project API and event has a producer, consumer and contract
- `E2:D0.5` Data ownership and synchronization rules reconciled with application code
- `E2:D0.6` Progress calculated from verified commit and evidence references
- `E2:D0.7` Development, testing, acceptance and release statuses kept separate
- `E2:D0.9` Clear dependency and integration order for every project
- `E2:D2.1` Identity registry and consumer declarations
- `E2:D2.2` Data-domain ownership and synchronization contracts
- `E2:D2.3` Cross-repository dependency graph and unresolved dependency reporting
- `E2:D2.4` Backlog progress from repository evidence
- `E2:D2.5` Monitoring distinguishes implemented, integrated, tested, accepted and released
- `E2:D2.6` Task IDs and evidence references reconciled across six repositories
- `E2:D2.7` Every implementation claim points to the correct commit or merged PR
- `E2:D2.8` Risk-to-dependency mapping and project exposure reporting
- `E2:D2.9` Monitoring detects missing or stale repository information
- `E3:D2.1` Organization-wide checkpoint tracking from evidence

**Ongoing (in progress): 13**

- `D0.13` Organization and project data model
- `D0.14` Repository and branch inventory management
- `D0.15` Project ownership and responsibility management
- `D0.16` Risk and dependency management engine
- `D0.17` Project progress and milestone tracking
- `D0.18` Automated governance-policy validation
- `D0.19` Repository compliance detection
- `D0.20` Secret and sensitive-file detection
- `D0.21` Cross-project status aggregation
- `D0.22` Centralized project health and risk reporting
- `D0.23` Traceability between requirements, tasks, repositories and evidence
- `D0.24` Change-control and governance enforcement logic
- `D0.25` Integration contracts for the six repositories

**Blocked: 3**

- `E:D0.11` Missing project ownership and dependency relationships where approved (blocker: role holders (project-owner etc.) and dependency owners are unassigned; owner assignment required)
- `E2:D0.8` Duplicated or conflicting implementation between repositories resolved (blocker: duplicated release/supply-chain scripts detected and tracked (organization 0fe9bb5); consolidating them is an owner/architecture decision)
- `E3:D0.1` Promote new to dev in organization, ASAA, JARVIS and Templates (blocker: promotion of new to dev needs owner-authorized promotion pull requests (organization 4, ASAA 7, JARVIS 2, Templates 4 commits pending))
