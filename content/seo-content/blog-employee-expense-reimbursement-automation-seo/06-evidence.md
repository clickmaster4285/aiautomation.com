# Evidence: /blog/employee-expense-reimbursement-automation

Every source was fetched with curl on 22 December 2026 and its text was checked against the article's wording. Quotes are verbatim.

| Claim in article | Source | Verbatim text |
|---|---|---|
| Accountable plan has three requirements | 26 CFR 1.62-2(c)(1), https://www.law.cornell.edu/cfr/text/26/1.62-2 | "an arrangement that meets the requirements of paragraphs (d) ( business connection, (e) ( substantiation ), and (f) (returning amounts in excess of expenses)" |
| 60-day safe harbor | 26 CFR 1.62-2(g)(2)(i) | "an expense substantiated to the payor within 60 days after it is paid or incurred ... will be treated as having occurred within a reasonable period of time" |
| Accountable-plan payments aren't wages | IRS Pub 15, https://www.irs.gov/publications/p15 | "Amounts paid under an accountable plan aren’t wages and aren’t subject to income, social security, Medicare, and FUTA taxes." |
| Nonaccountable payments are wages | IRS Pub 15 | "Payments to your employee for travel and other necessary expenses of your business under a nonaccountable plan are wages" |
| Specify the reimbursement in a combined payment | IRS Pub 15 | "If a single payment includes both wages and an expense reimbursement, you must specify the amount of the reimbursement." |
| Hotel and restaurant receipt contents | IRS Pub 463, https://www.irs.gov/publications/p463 | "Separate amounts for charges such as lodging, meals, and telephone calls." / "The number of people served." |
| Free and clear wages; tools example | 29 CFR 531.35, https://www.law.cornell.edu/cfr/text/29/531.35 | "unless they are paid finally and unconditionally or “free and clear.”" / "cuts into the minimum or overtime wages required to be paid him under the Act" |
| GSA per diem rates | https://www.gsa.gov/travel/plan-book/per-diem-rates | Page title: "Look up per diem rates for federal travel" |
| Textract standard fields | https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html | Field list includes VENDOR_NAME, INVOICE_RECEIPT_DATE, INVOICE_RECEIPT_ID, TOTAL, TAX, GRATUITY; "bill number, invoice number, receipt number, outputting standard taxonomy as INVOICE_RECEIPT_ID" |
| Textract line items | https://docs.aws.amazon.com/textract/latest/dg/expensedocuments.html | "The AnalyzeExpense API also detects ITEM , QUANTITY , and PRICE within line items as normalized fields." |
| Oracle duplicate detection | https://docs.oracle.com/en/cloud/saas/financials/26d/fawde/detection-of-duplicate-expenses.html | "The algorithm checks for all the expenses created by an employee in the last six months and detects duplicate expenses based on the expense fields, such as amount, date, currency, expense type, merchant, and so on." |
| Separation of duty | https://csrc.nist.gov/glossary/term/separation_of_duty | "the person authorizing a paycheck should not also be the one who can prepare them" |
| Idempotent retries | https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/ | "On receiving the request, the service first checks to see if it has seen this identifier before." |

## Deliberately not used

- GBTA processing-cost and error figures, ACFE fraud figures and vendor "save up to 80%" claims: their primary sources were not opened.
- State reimbursement statutes such as California's: leginfo.legislature.ca.gov blocks automated fetches. The article says only that state laws can add requirements.
- DOL fact sheets (403), Nacha return codes (404), Gusto help (403), and the Microsoft Dynamics 365 expense pages (404 at the tried URLs).
- Oracle 25B duplicate page: it now redirects to a shell page, so the 26D URL is cited instead.
- The Pub 463 "amount, date, place, and essential character" quote and the NIST "no user should be given enough privileges" quote are not reused, because the corporate card post already quotes them.

## Illustrative content

The Denver consultancy, its policy limits ($200 a night, $500 manager-only threshold), the claim ID EXP-3317 and every amount are invented and labeled as such. The arithmetic was checked: $567.00 + $98.66 = $665.66; $665.66 + $42.50 = $708.16; $708.16 + $48.30 = $756.46. The approval-matrix thresholds are labeled illustrative.
