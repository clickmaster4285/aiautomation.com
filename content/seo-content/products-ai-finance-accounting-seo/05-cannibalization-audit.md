# 05 · Cannibalization audit

Checked 9 December 2026.

## Pages on the topic and the term each owns

| Page | Owns | This page |
|---|---|---|
| /industries/ai-automation-for-finance-accounting | AI automation for accounting firms, AI for accountants, practice automation | Linked in the intro for firms; firm topics (tax season, WISP, Section 7216, client onboarding) not repeated |
| /solutions/invoice-automation | invoice automation, e-invoicing automation | Linked in the intro; e-invoicing mandates summarised in one sentence only |
| /solutions/business-process-automation | business process automation; purchase-to-pay, SOX 404 detail | Linked from Controls; SOX not repeated |
| /solutions/reporting-automation, /solutions/document-automation, /solutions/crm-automation | their terms | Linked from worked example and accuracy section |
| child: ai-invoice-processing-software | AP automation, invoice processing | Linked in features intro and related grid; AP terms not in headings |
| child: ai-expense-management-software | expense management | Linked in features intro |
| child: ai-accounting-automation | AI accounting automation, reconciliation, close | Linked from the AI and people section |
| child: ai-bookkeeping-software | bookkeeping | Linked from layer 1 of the spotlight |
| child: ai-financial-automation | financial automation, AR, CRM-to-accounting | Linked from the worked example |
| /products/ai-document-data-intelligence | document AI | Linked from the accuracy section |
| /products/ai-workflow-business-process-automation | platform billing and tool choice | Not linked; this page names platforms but does not repeat billing |

## How this page is separated

- **Angle:** the finance function as a whole: three layers of software, built-in ledger AI, controls and fraud, AI accuracy with numbers, rules, which child fits.
- **Worked example:** a 45-person distributor on Xero with Stripe and HubSpot. Different from the industry page (15-person accounting firm in tax season) and the workflow parent (food manufacturer quality complaints).
- **Fraud:** the industry page covers fraud from a firm's view; this page covers the in-house control (call-back, separation of duties). Same IC3 2025 figures, consistent wording.

## Flags for the children pass (not edited)

- All five children still carry the "EXACTLY FIVE contextual internal links" header rule.
- ai-accounting-automation lists "accounting and finance automation" and "accounting automation", which collide with this page's head term; drop "accounting and finance automation" there.
- ai-financial-automation owns "financial automation"; this page keeps "finance automation". Keep the two apart in titles and H1s.
- lib/inline-links-core.ts maps "accounts payable" to ai-accounting-automation and "reconciliation" to ai-bookkeeping-software, which conflicts with ownership (AP → invoice processing; reconciliation → accounting automation). Review in the children pass.
- No child yet states the bank-detail call-back control or "automation never releases payments" in the same words; align when rewriting.
