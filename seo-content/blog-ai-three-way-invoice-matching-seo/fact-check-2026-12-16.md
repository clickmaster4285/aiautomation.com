# Fact check: AI three-way invoice matching (content/blog/ai-three-way-invoice-matching.ts)

Checked 2026-12-16 by an independent pass. Every primary source was downloaded again (curl, IPv4) and searched in its own text; PDFs were converted with `pdftotext`. The evidence file (06-evidence.md) was not relied on.

- gao.gov refused curl ("Access Denied"). The PDF was fetched with the web-fetch tool instead, saved locally and extracted with `pdftotext`. The GAO quote was checked against that text (page 66). It is the May 2025 edition, GAO-25-107721.
- All other sources loaded directly: Microsoft Learn (6 pages), SAP Learning, Oracle (3 pages), NetSuite, the WA SAO PDF and blog, NIST AI 600-1, OWASP LLM09:2025 and the AAAI-22 paper.

## Claims table

| # | Claim in article | Source | Verdict | Fix |
|---|---|---|---|---|
| 1 | Intro: invoice for 200 cartons, PO 200, 170 received, 120 already billed; "Matching the invoice total to the PO total would pay for 30 cartons nobody has received." | Illustrative (internal arithmetic) | **Wrong** | If the invoice is for 200 cartons and 120 were already billed, paying it pays for 150 cartons more than were received and not yet billed: 120 billed twice plus 30 not received. The "30 cartons" figure only works if the invoice is for the remaining 80 cartons, which is the case in the partial-deliveries table. See Fix 1. |
| 2 | Oracle, three-way: "purchase order, receipt, and invoice quantities must match within tolerance before the corresponding invoice can be paid." | ORACLE_LEVELS (Implementing Procurement 26D, Match Approval Level Options) | Verified | Verbatim. Only the first letter's case differs. |
| 3 | WA SAO calls the three-way match "a standard industry best practice" | WA_SAO_GUIDE p. 6 | Verified | Verbatim ("This is a standard industry best practice."). |
| 4 | Four-way: Oracle describes it as PO, receipt, "accepted quantities from inspection" and invoice quantities | ORACLE_LEVELS | Verified | None. |
| 5 | D365 Finance matching policy can be set by legal entity, vendor, item, or item and vendor | D365_SETUP | Verified | The page gives the hierarchy "Item and vendor, Item, Vendor, Legal entity". |
| 6 | IBM researchers, deployed AP system; "Glycerine white distilled 12%" and "Vinegar white distilled 12%" score as highly similar on word fragments alone | AAAI_IBM (Tater et al., AAAI-22, p. 12409) | Verified | Authors are from IBM Research and IBM Services. The paper says the system is deployed in production. It says fuzzy matching on TF-IDF bi-grams and tri-grams "returns a high score (> 0.7) because of a high number of matching bi-grams". The paraphrase is faithful. |
| 7 | Line pairing table: 12 cases × 10 boxes = 120 | Illustrative, labeled "invented items and codes" | Verified (arithmetic) | None. |
| 8 | BC: conversion between units "can lead to rounding issues" | BC_UOM | Verified | Verbatim fragment, used in its original context (Qty. per Unit of Measure). |
| 9 | D365: "the legal entity default price tolerance is set to zero percent" | D365_SETUP | Verified | Verbatim. |
| 10 | Oracle: "If an active tolerance doesn't have a value, then infinite variance is allowed." | ORACLE_TOLERANCES | Verified | Verbatim. |
| 11 | Tolerance table (hypothetical 1% price policy): $20.15 vs $20.00 passes; $21.00 is "5% over"; 45 received vs 50 invoiced = 5 units over | Illustrative, labeled hypothetical | Verified (arithmetic) | $20.15 is 0.75% over, so it passes. $21.00 is exactly 5.0% over. 50 − 45 = 5. |
| 12 | D365: if validation is set to "Allow with warning", the invoice can still be posted | D365_SETUP | Partly | The quote and its meaning are right: "If set to Allow with warning ... However, you can post the invoice." But the setting is the **Post invoice with discrepancies** parameter, not "validation". See Fix 4. |
| 13 | Oracle Payables: when a variance exceeds tolerance, "you can't pay the invoice until the hold is released." | ORACLE_TOLERANCES | Verified | Verbatim. The source's example is "if the billed amount of an item exceeds a tolerance, a hold is placed on the invoice", so the paraphrase is faithful. |
| 14 | Partial-deliveries table: 120 / 0 / 120; 120 / 120 / 0; 170 / 120 / 50; invoice 2 for 80 vs 50 available; 200 / 120 / 80 then matched | Illustrative | Verified (arithmetic) | All balances are correct. Optional: the last row shows the balance before invoice 2 is consumed. You could add "; 80 consumed". |
| 15 | "...including the 120 already paid for" | Internal consistency | Partly | The table only shows the 120 as invoiced and matched. Nothing says they were paid, and the article's own point is that a match is not payment. See Fix 2. |
| 16 | BC can build an invoice from receipt lines "received but not invoiced" | BC_COMBINE | Verified | Get Receipt Lines uses receipts posted "as received but not invoiced". Get Order Lines lists "order lines that are received but not invoiced". |
| 17 | NetSuite: "item receipts that have been partially received are not supported." | NETSUITE_3WM (Limitations) | Verified | Verbatim. The page also says the workflow is part of the NetSuite Approvals Workflow SuiteApp "that must be installed". The article does not claim it is native, so this is fine. |
| 18 | NIST: confabulation is "the production of confidently stated but erroneous or false content" | NIST_GAI (AI 600-1, July 2024, sec. 2) | Verified | Verbatim. NIST says nothing about arithmetic, and the article does not claim it does. |
| 19 | OWASP: overreliance "occurs when users place excessive trust in LLM-generated content" | OWASP_LLM09 | Verified | Verbatim. The sentence goes on: "failing to verify its accuracy." |
| 20 | BC Payables Agent: warnings "come from deterministic Business Central validations"; "the agent never posts the invoice." | BC_AGENT | Verified | Both verbatim and from this page. The page also says Payables Agent "can propose purchase order matches", which supports "the agent proposes PO matches". |
| 21 | GAO: separating authorizing, processing, reviewing and handling assets "so that no one individual controls all key aspects of a transaction or event." | GAO_GREEN_BOOK (GAO-25-107721, p. 66, Segregation of duties) | Verified; paraphrase slightly compressed | Checked against the PDF from the web-fetch tool, since curl was blocked. The quoted part is verbatim. The linked paraphrase leaves out "recording" (the source says "processing and recording them"). See Fix 6 (optional). |
| 22 | WA SAO guide: most software flags the same invoice number and date for a supplier, "but this may vary by software program"; recommends standardizing invoice number entry | WA_SAO_GUIDE p. 19 (Appendix B) and p. 5 | Verified | The source reads: "Most programs report an exception when the same invoice number and date is entered for a vendor, but this may vary by software program." The p. 5 bullet is "Standardize invoice number entry". |
| 23 | WA SAO blog: most software only detects a duplicate within the same vendor number | WA_SAO_BLOG (Feb 24, 2022) | Verified (paraphrase) | The source says "most software controls will only detect a duplicate **invoice number** within the same vendor number". Optional tightening in Fix 7. |
| 24 | Hose example: 100 × $42.00 = $4,200; 60 + 38 = 98; 98 × $42.00 = $4,116; overbilled $84 (2 × $42); $85 freight | Illustrative, labeled invented | Verified (arithmetic) | All correct. |
| 25 | "Extraction is step 3 of 16" | Internal | Verified | The list has 16 steps and extraction is step 3. |
| 26 | Key takeaway: "Some ERPs default to zero." FAQ: "some systems default to zero" | D365_SETUP | Verified | D365 Finance's default price tolerance is 0%. No universal tolerance number appears anywhere; the 1% figure is labeled hypothetical. |
| 27 | Key takeaway: "A high match rate that approves wrong invoices is worse than useless." | Internal consistency | Partly | Says a match "approves" invoices. That contradicts the article's thesis that a match is evidence, not approval. See Fix 3. |
| 28 | Figure alt text: "...from a supplier invoice to an approved, matched invoice" | Internal consistency | Partly | "Approved" could be read as approved for payment. See Fix 5 (optional; check that it fits the image). |
| 29 | Metrics: false matches are "the metric vendors rarely mention" | None | Unverifiable | No source for a claim about what vendors mention. See Fix 8. |
| 30 | Implication that a match authorizes payment | Whole article | Verified (none found) | The intro, FAQ and rules table all keep payment release separate. Only the wording in rows 27 and 28 slips. |
| 31 | Claim that every ERP has native three-way matching | Whole article | Verified (none found) | The article says "ERPs track this in different ways" and "Some tools have limits". |
| 32 | Unlabeled examples presented as real | Whole article | Verified (none found) | The line pairing, tolerance, partial-delivery, exception and hose tables are all captioned "Illustrative", "hypothetical" or "invented". |
| 33 | US spelling | Whole article | Verified | No British spellings found (organization, summarizing, standardize, judgment). |
| 34 | Sources list: D365_OVERVIEW, D365_POLICIES, SAP_VARIANCES and ORACLE_HOLDS | Sources list | **Not relied on** | Each constant appears only in its definition and in the sources list. The body never cites them. The pages exist and match their labels: D365 overview lists two-way, three-way, invoice totals and charges matching; SAP Learning covers tolerance keys and payment blocks; Oracle Types of Holds covers matching holds. See Fix 9. |
| 35 | Source label "Washington State Auditor's Office, Accounts Payable Guide (2021)" | WA_SAO_GUIDE | Verified | The cover says "First edition, November 2021". The URL folder is 2023-05; that is only the upload path. |
| 36 | Source label GAO-25-107721 | GAO_GREEN_BOOK | Verified | May 2025; supersedes GAO-14-704G. Optional: add "(2025)" to the label. |

## Required fixes (exact replacement text)

1. **Intro arithmetic (required).** Replace the first intro paragraph:
   - Old: `A supplier invoice arrives for 200 cartons. The purchase order says 200 cartons at the agreed price, so it looks fine. But only 170 cartons have been received, and 120 of those were already billed on an earlier invoice. Matching the invoice total to the PO total would pay for 30 cartons nobody has received.`
   - New: `A supplier invoice arrives for 80 cartons, the balance of a 200-carton purchase order, at the agreed price. Checked against the purchase order alone, it looks fine. But only 170 cartons have been received, and 120 of those were already billed on an earlier invoice, so just 50 are received and not yet billed. Approving this invoice on the PO alone would pay for 30 cartons nobody has received.`
   - This matches the partial-deliveries table, where invoice 2 is for 80 cartons against 50 available.

2. **"already paid for" (required).** In the partial-deliveries section:
   - Old: `Without that running balance, invoice 2 could be matched against all 170 cartons received, including the 120 already paid for.`
   - New: `Without that running balance, invoice 2 could be matched against all 170 cartons received, including the 120 already invoiced.`

3. **Key takeaway wording (required).**
   - Old: `Measure false matches as well as match rate. A high match rate that approves wrong invoices is worse than useless.`
   - New: `Measure false matches as well as match rate. A high match rate that passes wrong invoices is worse than useless.`

4. **D365 setting name (required).**
   - Old: `In Dynamics 365 Finance, if validation is set to [“Allow with warning”](' + D365_SETUP + '), the invoice can still be posted.`
   - New: `In Dynamics 365 Finance, if the Post invoice with discrepancies setting is [“Allow with warning”](' + D365_SETUP + '), the invoice can still be posted.`

5. **Figure alt text (recommended).**
   - Old: `...six gates from a supplier invoice to an approved, matched invoice, each with its exit path:...`
   - New: `...six gates from a supplier invoice to a matched invoice ready for approval and posting, each with its exit path:...`
   - Use this only if the image's final box does not say "approved". If it does, keep the alt text faithful to the image.

6. **GAO paraphrase (optional, accuracy).**
   - Old: `describes separating [authorizing, processing, reviewing and handling assets](...)`
   - New: `describes separating [authorizing, processing and recording, reviewing, and handling related assets](...)`

7. **WA SAO blog paraphrase (optional, accuracy).**
   - Old: `[most software only detects a duplicate within the same vendor number](...)`
   - New: `[most software only detects a duplicate invoice number within the same vendor number](...)`

8. **Unsupported claim about vendors (required).**
   - Old: `Sample matched invoices every month to estimate false matches; it is the metric vendors rarely mention and the one that matters most.`
   - New: `Sample matched invoices every month to estimate false matches; it is the easiest metric to overlook and the one that matters most.`

9. **Sources not relied on (required: pick one).** Either remove these four entries from `sources` (and their constants), or cite them in the body. Suggested citations if you keep them:
   - SAP_VARIANCES: after the Oracle hold sentence, add: `In SAP S/4HANA, an invoice blocked for a variance must be released [in a separate step before it can be cleared for payment](' + SAP_VARIANCES + ').` The SAP Learning page says: "You must release a blocked invoice in a separate step before it can be cleared for payment." This sentence was confirmed verbatim on the page in this run. The Oracle Types of Holds text "Quantity billed is more than [quantity received (1 plus % tolerance)]" was also confirmed.
   - ORACLE_HOLDS: in the exceptions section, add: `Oracle Payables, for example, places a [quantity received hold](' + ORACLE_HOLDS + ') when the quantity billed exceeds the quantity received plus tolerance.`
   - D365_OVERVIEW: in the two-way vs three-way section, after the first sentence, add: `Dynamics 365 Finance also documents [invoice totals and charges matching](' + D365_OVERVIEW + ') alongside two-way and three-way.`
   - D365_POLICIES: no natural place in the body. Remove it.

10. **Optional table clarity.** Partial-deliveries table, last row outcome:
    - Old: `Invoice 2 re-checked and matched`
    - New: `Invoice 2 re-checked and matched; 80 consumed`
