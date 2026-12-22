# Competitor and SERP research: employee expense reimbursement

Researched 22 December 2026 with the session's US web search tool and a fetch agent. These pages were read for analysis only. No headings, wording or examples were copied.

## SERP shape

Searches: employee expense reimbursement automation; expense reimbursement workflow; how to automate employee expense reimbursements; expense report automation; how to detect duplicate employee expense claims.

- Mostly vendor pages: Rippling, Paylocity, BILL, Zoho Expense, Tipalti, Payhawk, Brex, Ramp, Navan, Emburse, Expensify, NetSuite.
- Template pages for forms and workflows: Jotform, Formester, Gravity Forms, Zoho Orchestly, an n8n workflow.
- University policies (Stanford, Ohio State, Berkeley, Indiana) and ERP documentation (Oracle JD Edwards, Workday, Intacct).
- Searchers want a mix of software and process guidance. Few results explain how to build the process across existing systems.

## Pages read (8 of 11)

Justworks and NetSuite returned 403, and Paylocity returned an empty body, so they were not used.

| Page | Coverage | Notes |
|---|---|---|
| Rippling, expense management software benefits | Receipts, GL categories, policy blocking, org-chart approvals, one line on duplicates, GL sync | Product-led; repayment has no status model |
| Brex, automated expense reporting | Required fields, OCR, AI categories, multi-level approvals with escalation | Cites GBTA. No duplicates, no payment status |
| Ramp, duplicate reimbursement claims (Q&A) | Exact, image, fuzzy and pattern matching; card-vs-claim check | Narrow, but the best on duplicates |
| Zoho, simplify reimbursement process | Policy auto-audit, payment modes | Cites ACFE 2012 |
| BILL, reimbursements product page | Mobile upload, two-step approval, ACH or payroll payout | Status labels appear only in image alt text |
| Emburse, 2026 reimbursement guide | The most complete: RACI, accountable plan, self-approval ban, KPIs | No approver delegation |
| Tipalti, expense approval process | Limits by job level, ERP sync, "payment status communication" | Gated eBook; one stat with no source |
| Expensify, duplicate detection (2016) | Exact match on date, amount and currency | Outdated and narrow |

## Gaps across the 8 pages

- 8/8 never address failed or returned reimbursement payments.
- 8/8 never address approver delegation for absences.
- 7/8 do not ban self-approval (only Emburse does).
- 7/8 do not check claims against company card charges (only Ramp does).
- 7/8 define no KPI with a formula.
- 5/8 do not separate "approved" from "paid".
- 6/8 are mainly product promotion.

## What the article does differently

- A status model with "Scheduled for payment", "Paid" (set only by the payment system) and "Payment failed".
- An approval matrix with delegation, backups, escalation and the self-approval block, tied to separation of duties.
- A check for claims already paid on a company card, shown in the worked example.
- Twelve metrics, each with a formula.
- Source-of-truth ownership for bank details, plus idempotent posting.
- US accountable-plan and wage-rule context from the regulations themselves, not from vendor summaries.
- No vendor statistics. The GBTA and ACFE figures that competitors quote were not used, because their primary sources were not opened.
