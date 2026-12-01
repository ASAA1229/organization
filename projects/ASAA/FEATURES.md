# ASAA Features

Evidence: `ASAA1229/ASAA` `origin/new` at `5b934f1` (2026-11-30). Status words: Merged (code on `new`, tests cited), Partial, Pending. Nothing here is accepted or released. This page replaces an earlier list (employee CRUD, prototype payroll) that understated what is on `new`.

| Feature | Status | Evidence |
|---|---|---|
| Accounts Payable: suppliers, purchase requests, purchase orders, PO close and short-close | Merged (PR 35) | `apps/ap-api/src/asaa_ap`, `asaa_payables`; `test_suppliers.py`, `test_purchase_requests.py` |
| Accounts Receivable: customers, invoices, receipts, adjustments, credit | Merged | `ar_api.py`, `ar_adjustments.py`, `ar_credit.py`; `test_ar.py` |
| HR: employee records, lifecycle, employment history, departments, assets | Merged | `asaa_people`; `test_people.py` |
| Onboarding and offboarding templates, assignments | Merged | `asaa_people/workflows.py`; `test_workspace_batch3.py` |
| Leave policy, requests and review | Merged (PR 25) | `leave_policy.py`; `test_leave_policy.py` |
| Attendance and shifts | Merged; no dedicated test file | `asaa_attendance` |
| Payroll rules, runs, maker-checker closure | Merged (PR 25) | `payroll_rules.py`; `test_payroll_rules.py` |
| Timesheets and expense claims | Merged | `asaa_workforce_finance`; `test_workforce_finance.py` |
| Banking (dummy mode) with payment approval workflow | Partial: no real bank connection (PR 34) | `asaa_banking`; `test_banking.py` |
| Reports: headcount, payroll summary, project status, analytics, lineage | Merged (PR 36) | `asaa_reports`; `test_operational_reports.py` |
| Master data, authority delegation, governed registers | Merged | `asaa_governance`, `asaa_registers` |
| Authorization governance, access reviews, scoped roles | Merged (PR 27) | `asaa_governance/authorization.py`, `scope.py` |
| Identity lifecycle sync (Keycloak, SCIM) | Merged; provider activation Pending | `asaa_identity` |
| Notification outbox | Merged | `asaa_notifications` |
| Ecosystem event ingest and status aggregation | Merged (PR 37) | `asaa_integration` |
| Web portal workflows | Partial: other workspaces are staged previews | `src/` |
| Employee and department read API for Configuration | Not implemented | none |
| Live bank, tax and accounting integrations | Not implemented; out of authorized scope | none |
