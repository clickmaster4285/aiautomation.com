# 06 - Evidence: /blog/customer-credit-limit-review-automation

Collected 23 Dec 2026 with curl (IPv4). Primary sources only. Quotes are verbatim from the fetched text
(HTML stripped, whitespace normalized). Competitor statistics were not used anywhere.

---

## 1. Regulation B (ECOA), 12 CFR part 1002 - VERIFIED

Fetched from the eCFR versioner API, point in time 2026-12-01 (needs `--compressed`):
`https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-12.xml?part=1002&section=1002.2` (also .9, .12).
Human pages cited in the article: https://www.ecfr.gov/current/title-12/part-1002/section-1002.2 (and .9, .12).

### 1002.2(g) Business credit
> "Business credit refers to extensions of credit primarily for business or commercial (including agricultural) purposes, but excluding extensions of credit of the types described in § 1002.3(a)-(d)."

### 1002.2(c) Adverse action
> "(1) The term means: (i) A refusal to grant credit in substantially the amount or on substantially the terms requested in an application unless the creditor makes a counteroffer ... (ii) A termination of an account or an unfavorable change in the terms of an account that does not affect all or substantially all of a class of the creditor's accounts; or (iii) A refusal to increase the amount of credit available to an applicant who has made an application for an increase."

> "(2) The term does not include: ... (ii) Any action or forbearance relating to an account taken in connection with inactivity, default, or delinquency as to that account;"

### 1002.9(a)(3)(ii) Notification to business credit applicants (trade credit, or revenue over $1 million)
> "With regard to a business that had gross revenues in excess of $1 million in its preceding fiscal year or an extension of trade credit, credit incident to a factoring agreement, or other similar types of business credit, a creditor shall: (A) Notify the applicant, within a reasonable time, orally or in writing, of the action taken; and (B) Provide a written statement of the reasons for adverse action and the ECOA notice specified in paragraph (b)(1) of this section if the applicant makes a written request for the reasons within 60 days of the creditor's notification."

(1002.9(a)(3)(i) sets different rules for businesses with gross revenues of $1 million or less, other than trade credit.)

### 1002.12(b)(5) Record retention, business credit
> "With regard to a business that had gross revenues in excess of $1 million in its preceding fiscal year, or an extension of trade credit, credit incident to a factoring agreement, or other similar types of business credit, the creditor shall retain records for at least 60 days ... after notifying the applicant of the action taken. If within that time period the applicant requests in writing the reasons for adverse action or that records be retained, the creditor shall retain records for 12 months."

1002.12(b)(2) (existing accounts): "12 months for business credit, except as provided in paragraph (b)(5)" for "Any written or recorded information concerning the adverse action".

**Safe to say:** Reg B covers business credit, including trade credit. Refusing a requested increase, or an unfavorable change to an account that does not affect a whole class of accounts, can be adverse action, unless the action relates to delinquency or default on that account. For trade credit, notice of the action is due within a reasonable time, orally or in writing, and written reasons are due if requested in writing within 60 days. Records: at least 60 days, 12 months if requested. The article says this is general information and that counsel should confirm how it applies.

---

## 2. Microsoft Dynamics 365 Finance (Credit management) - VERIFIED

### Credit limit adjustments (last updated 2026-09-01)
URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-credit-limit-adjustments
> "Credit limit adjustments let credit managers update the credit limits and expiration dates of a single customer, a group of customers, or all customers through a posting process."
> "You can review the entries, send them for approval through a workflow, and post them to customer accounts."
> "A workflow is optional."
> "Temporary credit limits override a customer's credit limit for a defined period."
> "You must enter a credit limit expiration date when you create a credit limit adjustment."

### Credit limit scenarios (last updated 2026-08-11)
URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/credit-limit-scenarios
> "In general, the system checks group credit limits before individual credit limits. The individual credit limit doesn't always override the group credit limit."
> "For example, the customer has an individual credit limit of $20,000. The customer is assigned to a customer credit group, and the group's credit limit is $15,000. In this case, the customer's effective credit limit is $15,000, because the blocking rules always check the group limit first."

### Credit holds for sales orders
URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-sales-order-credit-holds
Blocking rule types include days overdue, credit limit expired, overdue amount and credit limit used:
> "Enter the Days credit limit expired for the selected blocking rule before an order is placed on credit management hold."
> "If the value of an order increases the amount of the credit limit used above the percentage, the order is placed on hold."
> "When you select this checkbox, the exclusion rule releases the sales order without considering any other rules that can block sales orders."

### Add credit management information for a customer
URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-add-credit-mgmt-information-customer
> "In the Last review date field, enter the date when the customer's credit limit was last reviewed by a credit manager."
> "In the Next scheduled review date field, enter the date when the customer is scheduled for credit review and update."
> "If you don't set this field, the customer's credit limit doesn't expire."

### Periodic credit management tasks (last updated 2026-12-16)
URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-periodic-tasks
> "As businesses evolve and circumstances change, the credit risks for a given customer can also change. To help maintain appropriate credit limits for your customers, periodically review the criteria for each risk score and update the scores for each customer."
(Not cited in the article; supports the central argument.)

---

## 3. Oracle E-Business Suite Credit Management overview - VERIFIED

URL: https://docs.oracle.com/cd/E26401_01/doc.122/e48901/T395686T401719.htm
> "An order entry clerk places an order in Oracle Order Management that causes a customer to exceed its current credit limit."
> "Six months have passed since a customer's last credit review date, automatically initiating a periodic credit review."
> "If an automated credit review fails at any point during the process, the workflow will stop and the credit review will be routed for assignment to a credit analyst for manual processing."

---

## 4. AWS Builders' Library: Making retries safe with idempotent APIs - VERIFIED 22 Dec 2026

URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
Cited only as the source of the pattern name (retry-safe, idempotent writes). Re-checked HTTP 200 during link verification.

---

## Not used
- NACM review-frequency poll (via Resourceful Finance Pro): secondary report, sample and method not stated.
- All vendor statistics in 02 (HighRadius percentages and case-study counts).
- Allianz Trade rules of thumb (one to two billing cycles; 10% of net worth).
- FCRA rules on consumer reports about personal guarantors: not researched on a primary source, so the article says only "where lawfully available" and "confirm with counsel".
- Business Central credit limit behavior: no dedicated Learn page found in the BC table of contents; not cited.
