# 06 Evidence: Duplicate invoice detection automation

Date checked for every source: 2026-12-16.
Rules: quotes are verbatim from the page as fetched. Items marked **NOT VERIFIED** were not confirmed on a primary source and must not be stated as fact in the article. No statistics are carried in from memory or from secondary pages.

---

## 1. SAP Concur Invoice: "Is Duplicate" audit rule

**Requested URL (did not render):** https://help.sap.com/docs/concur-invoice/concur-invoice-professional-edition-administration-guides/is-duplicate
Result: the page is rendered client-side, so the fetch returned no body. Content was instead read from SAP Help Portal's own page-content service for the topics below.

### 1a. Custom Audit Rules (Concur Invoice Standard Edition Administration Guides, version 2026_03)
- URL: https://help.sap.com/docs/CONCUR_INVOICE/a6206255684440caa35c329b87b4945c/8b57f55470891014bbdd65f9448c9095.html?locale=en-US&state=PRODUCTION&version=2026_03
- Title: "Custom Audit Rules", section "Is Duplicate (for Invoices)"
- Quotes:
  - "Use the Is Duplicate check option to create audit rules that allow the system to alert you when two or more invoices may be identical."
  - "The check performs three tasks: Is the vendor the same for the invoices (Invoice checks this by comparing the parent vendor record.) Are the invoice numbers identical for the invoices Are the invoice statuses ( Canceled , Deleted , or Voided ) identical for the invoices"
  - "If the result of these checks is True , an exception is generated and appears in both the payment header and on the Requests Ready For Processing page."
- Configurability: the three checks are fixed as documented; the admin decides whether to build a custom audit rule that uses "Is Duplicate" as a condition. The page does not document a setting to change the three compared fields. Amount and invoice date are NOT listed among the three checks.

### 1b. Custom Audit Rules (Professional Edition, version 2026_02)
- URL: https://help.sap.com/docs/CONCUR_INVOICE/5d4d01ab28704a4fbfa543f20b66966c/8b296b2d70891014bbdd65f9448c9095.html?locale=en-US&state=PRODUCTION&version=2026_02
- Finding: "Is Duplicate" appears in the list of request-header fields available to audit rule conditions (listed between "Is Assigned" and "Is Emergency Check Run"). This page does not describe what Is Duplicate compares. Treat the Standard Edition text (1a) as the documented behavior; do not claim Professional Edition behaves identically.

### 1c. Configure Compliance Rules (Standard Edition, version 2026_12, dated 2026-12-11 in SAP search)
- URL: https://help.sap.com/docs/CONCUR_INVOICE/a6206255684440caa35c329b87b4945c/e61a8fa412ee463c9030a476fa3e87e7.html?locale=en-US&state=PRODUCTION&version=2026_12
- Title: "Configure Compliance Rules"
- Quotes:
  - "Check if Invoice has a duplicate invoice number."
  - "Concur Invoice will reference existing invoice numbers to determine if the invoice being submitted finds a match, then either prevents the request from being submitted or displays a warning message to the user."
  - "This rule is triggered when users save or create the invoice on the Unassigned Invoices and My Invoices pages."
- Configurability: "Select (enable) or clear (disable) the checkbox for the desired feature." Block vs warn is a choice.

**NOT VERIFIED:** SAP Concur community posts claiming the check also uses invoice date and "sometimes" total amount, and that it cannot be limited to a date range. Community only; do not state.

---

## 2. Microsoft Dynamics 365 Finance and Business Central

### 2a. Dynamics 365 Finance: Vendor invoices overview
- URL: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoices-overview
- Title: "Vendor invoices overview - Finance | Dynamics 365 | Microsoft Learn" (updated_at 2026-09-01)
- Quotes:
  - "Invoice contains the same invoice number as another posted invoice. The user who submitted the invoice receives an alert that an invoice was found that has a duplicate number."
  - "The user can correct the duplicate number before they resubmit the invoice to the workflow system."
  - "The alert is shown if the **Check the invoice number used** parameter in Accounts payable is set to **Reject duplicate**."
  - "This feature is available if the **Prohibit submission to workflow when the invoice number already exists on a posted invoice, and your system isn't set up to accept duplicate invoice numbers** parameter on the **Feature management** page is turned on."
- Note: the parameter name verified is "Check the invoice number used" (not "Check for invoice numbers used"). The current Learn page does NOT state the scope (same vendor? fiscal year?).

- **NOT VERIFIED (current D365 Finance):** the full option list of "Check the invoice number used" and its scope. The requested URL https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-parameters returned 404. An archived AX 2012 TechNet wiki (not opened by me; seen only in a search snippet) describes "Reject duplicates" as forbidding the same invoice number from the same vendor. Do not state the scope for current D365 Finance. Do not mention a fiscal-year scope.

### 2b. Business Central: Enter External Document Numbers
- URL: https://learn.microsoft.com/en-ca/dynamics365/business-central/across-enter-external-document-numbers (canonical: https://learn.microsoft.com/en-us/dynamics365/business-central/across-enter-external-document-numbers)
- Title: "Enter External Document Numbers - Business Central | Microsoft Learn" (updated_at 2026-11-10)
- Quotes:
  - "When you post a purchase invoice or credit memo with an external document number, Business Central checks vendor ledger entries for the same external document number, document type, and pay-to vendor."
  - "A matching entry that isn't reversed prevents posting."
  - "For a purchase invoice, use the **Vendor Invoice No.** field."
- Scope: same external document number + document type + pay-to vendor, against posted vendor ledger entries, at posting. No fiscal-year scope is mentioned.

### 2c. Business Central: External Document Numbers on Purchase Documents
- URL: https://learn.microsoft.com/en-us/dynamics365/business-central/purchasing-ext-doc-no
- Title: "External Document Numbers on Purchase Documents - Business Central | Microsoft Learn" (updated_at 2026-11-16)
- Quotes:
  - "The **Ext. Doc. No. Mandatory** field in the **Purchases & Payables Setup** page specifies whether it's mandatory to enter an external document number"
  - "If you select this field, you can't post an invoice, a credit memo, or the type of general journal line described earlier without an external document number."
  - "A value in **Vendor Order No.** doesn't satisfy this requirement."
- Implication (our wording, not Microsoft's): the posting check in 2b can only work when the vendor invoice number is entered; making the field mandatory closes that gap.

**Do not use:** a search-engine summary claimed "Business Central does not check if these external document numbers are unique." That phrase came from a third-party blog and appears to refer to sales documents; Microsoft's own page (2b) documents a purchase-side check.

---

## 3. Oracle Payables

### 3a. Oracle Fusion Cloud Financials 25D: additional duplicate check
- URL: https://docs.oracle.com/en/cloud/saas/financials/25d/fappp/how-can-i-find-duplicate-invoices-without-considering-the.html
- Title (as listed by search engine and page heading): "How can I find duplicate invoices without considering the invoice number as the only check?"
- Quotes:
  - "When the duplicate invoice check feature is enabled, it performs checks based on the combination of the supplier, invoice type, amount, currency, and date."
  - "This check includes all the invoices received and processed from a supplier."
  - "To use this feature you must create and enable the following:" "Lookup Type: ADD_DUPLICATE_INV_CHECK" "Lookup Code: DUPLICATE_INVOICE_CHECK"
- Use: good evidence that a major ERP offers a check that does NOT rely only on invoice number, and that it is opt-in.

### 3b. Oracle Payables (legacy Oracle Applications Release 11 help, older product)
- URL: https://docs.oracle.com/cd/A60725_05/html/comnls/us/ap/duplinv.htm
- Title: "Identifying Duplicate Invoices"
- Quotes:
  - "Although Payables prevents you from entering an invoice with exactly the same invoice number for the same supplier, you may have entered the same invoice twice with different supplier names, or invoice numbers with different case (abc123 and ABC123)."
  - "You can periodically audit your invoices to prevent duplicate payments of the same invoice."
  - "This reports lists invoices alphabetically by supplier, and includes invoices with invoice numbers that match within a character length you specify and matching invoice dates within a date range you specify."
- Caveat: legacy documentation. Use only to illustrate the classic near-duplicate patterns (case, different supplier record), framed as "Oracle's own legacy Payables help notes...". Do not present as current Fusion behavior.

**NOT VERIFIED:** Fusion standard (always-on) duplicate check fields (business unit + supplier + invoice number, per a third-party blog); My Oracle Support notes on case sensitivity (Doc ID 2013566.1) and concurrent saves (Doc ID 2094877.1) — login-gated, not opened.

---

## 4. QuickBooks Online and Xero

### 4a. QuickBooks Online — NOT VERIFIED on an official Intuit help article
- Only community content found. Opened: https://quickbooks.intuit.com/learn-support/en-us/other-questions/is-there-a-way-to-set-up-an-alert-for-duplicate-bill-entry/00/1103530
  - Community member reply (JasroV, not labeled QuickBooks Team, 21 June 2022): path Gear > Account and settings > Advanced > Other preferences; label "Warn me when I enter a bill number that's already been used for that vendor".
- Status: community-sourced. If mentioned at all, say "QuickBooks Online has a preference that warns when a bill number has already been used for the same vendor" only after the writer confirms in an Intuit help article; otherwise omit.

### 4b. Xero — NOT VERIFIED on Xero Central
- Xero Central article not found/opened. Third-party pages and product-ideas posts say Xero compares contact, reference and amount; users on https://productideas.xero.com/forums/967139-purchase-orders-bills-inventory/suggestions/49409297-bills-option-to-customise-or-turn-off-duplicate report a "Duplicate Bill Review" with false flags on recurring bills and deleted bills. User reports only. Do not state Xero's matching fields.

---

## 5. Public-sector definitions and auditor practice (different from the WA SAO quotes used elsewhere)

### 5a. US law: duplicate payment is a type of improper payment
- URL: https://www.law.cornell.edu/uscode/text/31/3351
- Title: "31 U.S. Code § 3351 - Definitions" (Payment Integrity Information Act definitions)
- Quotes:
  - "improper payment" "means any payment that should not have been made or that was made in an incorrect amount" "including an overpayment or underpayment, under a statutory, contractual, administrative, or other legally applicable requirement"
  - (4)(B) includes "(iii) any duplicate payment;"

### 5b. UK National Fraud Initiative: additional public services
- URL: https://www.gov.uk/guidance/national-fraud-initiative-additional-public-services
- Title: "National Fraud Initiative: additional public services" (last updated 13 November 2025)
- Quotes:
  - "trade creditor payment screening (suppliers of goods and services)" ... "developed a range of tests to identify duplicate payments."
  - "The NFI can help you identify duplicate payments and incorrect VAT payments that can be recovered," "caused by incorrect supplier invoices, input errors, and VAT miscalculations."
  - "The reasons for this are wide-ranging, from human error to poor processes," "controls that can be overridden, and the fact that accounting systems can only carry out basic checks."
  - "For example, we may identify multiple occurrences of the same trade creditor with different reference numbers" "or differently spelled organisation names."
  - "Screening is carried out every 2 years (with data submission usually in October)."

### 5c. UK National Fraud Initiative: private sector
- Requested URL: https://www.gov.uk/guidance/national-fraud-initiative-private-sector-services (content returned titled "National Fraud Initiative: private sector data specifications and non-public sector organisations", last updated 1 October 2026; also at https://www.gov.uk/guidance/national-fraud-initiative-private-sector-data-specifications-and-non-public-sector-organisations)
- Quotes:
  - "duplicate payments – where you may have paid for the same goods or services more than once"
  - "duplicate creditors – where you may have creditors set up more than once on your system," "leading to inefficiency and duplicate payments"
  - "instances where an employee and creditor are linked by the same bank account or the same address"
  - "data matching can help strengthen internal control arrangements"

**NOT VERIFIED / not used:** NFI 2022–2024 report creditor figures (search snippet only); any GAO report on duplicate payments (none opened); PaymentAccuracy.gov page (not opened; 5a is the statutory source instead).

---

## 6. Text similarity basics

### 6a. NIST DADS: Levenshtein distance
- URL: https://xlinux.nist.gov/dads/HTML/Levenshtein.html
- Title: "Levenshtein distance" (NIST Dictionary of Algorithms and Data Structures; entry modified 15 May 2019; from CRC-A)
- Quotes:
  - "The smallest number of insertions, deletions, and substitutions required to change one string or tree into another."
  - "A Θ(m × n) algorithm to compute the distance between strings, where m and n are the lengths of the strings."

### 6b. NIST DADS: edit distance
- URL: https://xlinux.nist.gov/dads/HTML/editDistance.html
- Quote: "See Levenshtein distance."

### 6c. Jaccard / token similarity — NOT VERIFIED
- https://xlinux.nist.gov/dads/HTML/jaccard.html returned 404. No authoritative source opened. Explain token overlap in our own words without attributing a definition, or omit.

---

## 7. Document hashing: NIST FIPS 180-4

- URL: https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf
- Title: "FIPS PUB 180-4, Secure Hash Standard (SHS)", August 2015
- Quotes:
  - Abstract: "This standard specifies hash algorithms that can be used to generate digests of messages. The digests are used to detect whether messages have been changed since the digests were generated."
  - Explanation: "This Standard specifies secure hash algorithms - SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA-512/224 and SHA-512/256 - for computing a condensed representation of electronic data (message)."
  - "Any change to a message will, with a very high probability, result in a different message digest."
- Use: a matching file hash identifies a byte-identical file (the same PDF forwarded twice). The "any change" sentence is why a hash cannot catch a re-scanned, re-exported or re-sent invoice with different bytes; near-duplicate matching on extracted fields is still needed. (Second sentence is our inference from the standard, not a NIST statement about invoices.)

---

## 8. Bank-detail change / payment-redirection controls

### 8a. FBI IC3 PSA I-040620-PSA (6 April 2020)
- URL: https://www.ic3.gov/media/2020/200406.aspx
- Title: FBI/IC3 PSA on BEC scams exploiting cloud-based email services
- Quote: "Verify all payment changes and transactions in person or via a known telephone number."

### 8b. FBI IC3 PSA I-091124-PSA, "Business Email Compromise: The $55 Billion Scam" (11 September 2024)
- URL: https://www.ic3.gov/PSA/2024/PSA240911
- Quote: "Use secondary channels and/or two-factor authentication to verify requests for changes in account information."
- Do NOT use the "$55 billion" headline figure as a statistic in the article.

### 8c. FBI IC3 PSA I-032423-PSA (24 March 2023)
- URL: https://www.ic3.gov/PSA/2023/PSA230324
- Title: "Business Email Compromise Tactics Used to Facilitate the Acquisition of Commodities and Defrauding Vendors"
- Quote: "Directly calling a business's main phone line to confirm the identity and employment status of the email originator" ... "rather than calling numbers provided via email contact"

**NOT VERIFIED:** Action Fraud mandate fraud page (https://www.actionfraud.police.uk/a-z-of-fraud/mandate-fraud returned 403); NCSC BEC guidance (https://www.ncsc.gov.uk/guidance/business-email-compromise returned 404); "two parties sign off" IC3 recommendation (search snippet only).

---

## 9. Segregation of duties: GAO Green Book

- URL: https://www.gao.gov/assets/gao-14-704g.pdf
- Title: "Standards for Internal Control in the Federal Government" (GAO-14-704G, September 2014 edition). Note: GAO has since issued a revised Green Book; if citing, say "GAO-14-704G" explicitly.
- Quotes (page 50):
  - 10.12: "Management considers segregation of duties in designing control activity responsibilities so that incompatible duties are segregated and, where such segregation is not practical, designs alternative control activities to address the risk."
  - 10.13: "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system. Management considers the need to separate control activities related to authority, custody, and accounting of operations to achieve adequate segregation of duties."
  - 10.13 (cont.): "Management addresses this risk through segregation of duties, but cannot absolutely prevent it because of the risk of collusion, where two or more employees act together to commit fraud."
  - 10.14: "If segregation of duties is not practical within an operational process because of limited personnel or other factors, management designs alternative control activities to address the risk of fraud, waste, or abuse in the operational process."

COSO: NOT VERIFIED (not opened).

---

## 10. Idempotency for retries: AWS Builders' Library

- URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- Title: "Making retries safe with idempotent APIs" (Malcolm Featonby)
- Quote: "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects."

---

## Claims we can safely make

| Claim | Source | Quote |
|---|---|---|
| A duplicate payment counts as an improper payment under US federal law. | 31 U.S.C. 3351 | "(iii) any duplicate payment;" |
| SAP Concur Invoice's Is Duplicate audit check compares vendor (parent vendor record), invoice number and invoice status. | SAP Help, Custom Audit Rules (Standard Ed.) | "Is the vendor the same ... Are the invoice numbers identical ... Are the invoice statuses ... identical" |
| Concur Invoice can block or warn on a duplicate invoice number. | SAP Help, Configure Compliance Rules | "either prevents the request from being submitted or displays a warning message to the user" |
| Business Central blocks posting a purchase invoice whose vendor invoice number, document type and pay-to vendor match an unreversed posted entry. | Microsoft Learn, Enter External Document Numbers | "checks vendor ledger entries for the same external document number, document type, and pay-to vendor" / "A matching entry that isn't reversed prevents posting." |
| Business Central can make the vendor invoice number mandatory before posting. | Microsoft Learn, purchasing-ext-doc-no | "you can't post an invoice ... without an external document number" |
| D365 Finance can stop workflow submission when the invoice number already exists on a posted invoice, when "Check the invoice number used" is set to Reject duplicate. | Microsoft Learn, Vendor invoices overview | "The alert is shown if the Check the invoice number used parameter in Accounts payable is set to Reject duplicate." |
| Oracle Fusion offers an opt-in check on supplier, invoice type, amount, currency and date, beyond invoice number alone. | Oracle docs 25D | "checks based on the combination of the supplier, invoice type, amount, currency, and date" |
| Exact-number checks miss case variants and duplicate supplier records (illustration from legacy Oracle help). | Oracle Payables legacy help | "different supplier names, or invoice numbers with different case (abc123 and ABC123)" |
| Public auditors say accounting systems only do basic checks and duplicates arise from input errors and duplicate supplier records. | UK NFI guidance | "accounting systems can only carry out basic checks" / "multiple occurrences of the same trade creditor with different reference numbers" |
| Duplicate supplier records lead to duplicate payments. | UK NFI private sector | "creditors set up more than once on your system," "leading to inefficiency and duplicate payments" |
| Edit distance = minimum insertions, deletions, substitutions. | NIST DADS | "The smallest number of insertions, deletions, and substitutions required to change one string or tree into another." |
| A file hash detects any change; it only identifies identical copies. | NIST FIPS 180-4 | "Any change to a message will, with a very high probability, result in a different message digest." |
| Verify bank-detail changes through a known number, not one in the email. | FBI IC3 PSAs 2020, 2023 | "Verify all payment changes and transactions in person or via a known telephone number." |
| Segregation of duties reduces but cannot fully prevent fraud (collusion). | GAO-14-704G 10.13 | "cannot absolutely prevent it because of the risk of collusion" |
| Retries of payment/posting calls should be idempotent. | AWS Builders' Library | "retransmitted or retried with no additional side effects" |

## Do not claim

- Any duplicate-payment rate (e.g. "0.1%–0.5% of payments", "1–2% of spend") or "industry average" — no primary source verified.
- Average loss per duplicate, total market losses, or recovery percentages / recovery-audit yields.
- NFI 2022–2024 creditor payment outcome figures (search snippet only, not opened).
- FBI IC3 loss totals (the "$55 Billion" PSA title or 2025 Internet Crime Report figures) — other page uses IC3 report figures; not needed here.
- The scope of D365 Finance's "Check the invoice number used" (same vendor? fiscal year?) — not documented on the current page opened.
- Any fiscal-year scope for Business Central or D365 duplicate checks.
- QuickBooks Online and Xero duplicate-bill matching fields or behavior — community/third-party only.
- Oracle Fusion's always-on standard duplicate check fields; My Oracle Support note contents.
- That SAP Concur's Is Duplicate compares amount or invoice date.
- Any Jaccard definition attributed to NIST; any COSO quote; Action Fraud or NCSC quotes.
- The Washington SAO quotes already used on another page ("most software flags the same invoice number and date..."); do not reuse here.
