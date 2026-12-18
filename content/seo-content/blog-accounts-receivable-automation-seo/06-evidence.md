# Evidence register: accounts receivable automation (checked 17 Dec 2026)

Every fact used in the article, with the primary source it came from. Anything not listed here is not stated as fact.

| Claim used | Source |
|---|---|
| CCD carries one addenda record with an 80-character free-form field; CTX up to 9,999 addenda records | https://achdevguide.nacha.org/ach-file-details |
| SEPA QR: structured creditor reference max 35 characters or unstructured remittance max 140 | EPC069-12 v3.0 (europeanpaymentscouncil.eu) |
| ACH debits can be returned after receipt; different windows for consumer and business accounts | https://www.nacha.org/micro-entries |
| DSO = (ending receivables ÷ credit sales) × days in period; Oracle example; "true DSO" uses average balance | https://docs.oracle.com/en/cloud/saas/financials/26d/faofc/days-sales-outstanding.html |
| DSO formula in Dynamics 365 Finance | https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-statistics-faq |
| CEI formula | https://docs.oracle.com/en/cloud/saas/financials/26d/faofc/collections-effectiveness-index-metrics.html |
| QuickBooks Online reminders: up to 90 days before/after due date, second and third reminders, only unpaid invoices already emailed | QBO help article L84cQjpxo |
| QuickBooks Online Match vs Categorize; suggestions for same amount 90 days before to 20 days after; grouped deposits not suggested | QBO help article L6qyw0PvP |
| QBO API requestid returns the original response for a repeated request | static.developer.intuit.com field definitions |
| Stripe bank transfers: invoice number in memo first, then oldest exact-amount invoice, then a group of five or fewer; no partial funding by default; underpayment threshold; unreconciled funds returned after 75 days | https://docs.stripe.com/invoicing/bank-transfer |
| Stripe partial payments supported, not for automatically charged subscription invoices | https://docs.stripe.com/invoicing/partial-payments |
| Stripe idempotency keys make retried POST requests safe | https://docs.stripe.com/idempotency |
| Business Central: High/Medium/Low match confidence; related party, then document numbers, then amount; low-confidence review | learn.microsoft.com BC auto-application and matching-rules pages |
| Business Central payment tolerance closes a slightly short invoice within limits you set | learn.microsoft.com BC payment tolerance page |
| NetSuite: a rule that finds two or more candidates does not auto-match | docs.oracle.com NetSuite section_160374863744 |
| Reply that needs attention pauses reminders; check status before chasing | Chargebee early-payment-reminders recipe |
| CAN-SPAM transactional messages; FTC reads the categories narrowly | https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business |
| FDCPA covers consumer debts; "debt collector" generally means collecting debts owed another | https://www.law.cornell.edu/uscode/text/15/1692a |
| UK B2B statutory interest 8% plus Bank of England base rate; fixed recovery sums | gov.uk late commercial payments pages |
| UK Commercial Payments Bill is a bill, not an Act (status 8 Dec 2026) | gov.uk factsheet + Parliament bill page |
| EU Late Payment Directive 2011/7/EU: 60-day cap unless expressly agreed and not grossly unfair (Art 3(5)) | legislation.gov.uk copy of 2011/7 |

## Not verified, therefore not used
Xero reminder and reconciliation behaviour (help pages JavaScript-only); ISO 20022 field lengths from a primary
source; X12 820; Fedwire migration exact date; CRF CEI definition; any AR benchmark (DSO averages, late-payment rates,
time savings). No Clickmasters client results exist for this workflow and none are implied.
