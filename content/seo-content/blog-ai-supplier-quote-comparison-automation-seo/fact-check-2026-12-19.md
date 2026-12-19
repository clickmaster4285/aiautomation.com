# Fact-check: ai-supplier-quote-comparison-automation (19 Dec 2026)

Article: `content/blog/ai-supplier-quote-comparison-automation.ts`.
Method: I fetched each source's raw HTML with `curl -sL` (Chrome UA). All 12 returned HTTP 200. I stripped the tags, decoded the entities, folded curly quotes to straight ones and collapsed whitespace, then searched for each quote case-insensitively. The scratch copies were saved in a temporary session folder.

## Claims table

| # | Claim in article | Source URL | Verdict | Exact page text / note |
|---|---|---|---|---|
| 1 | Oracle: RFQ is "a document that an organization submits to one or more potential suppliers eliciting quotations for a product or service." | https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/negotiation-types.html | VERIFIED | "RFQ is a document that an organization submits to one or more potential suppliers eliciting quotations for a product or service." |
| 2 | Oracle: process "may go through multiple rounds of negotiations and quotes." | same | VERIFIED | "This process may go through multiple rounds of negotiations and quotes." |
| 3 | Oracle: "The response includes pricing, and answers to negotiation requirements, supporting documents as attachments, and negotiated terms." | https://docs.oracle.com/en/cloud/saas/procurement/25d/fainp/src-terminology.html | VERIFIED | Verbatim, under "Supplier Negotiation Responses". The quote has no inline link, but the source is in the sources list. |
| 4 | SAP: "If possible, each quotation should have pricing data for the same item." | https://help.sap.com/doc/saphelp_sfin100/1.9/en-US/91/7eb65334e6b54ce10000000a174cb4/content.htm | VERIFIED | Verbatim, under Prerequisites. The page also says: "The comparison list ranks the quotations by item from lowest to highest price." |
| 5 | SAP: "make certain that up-to-date exchange rates are defined in your system." | same | VERIFIED | "You should therefore make certain that up-to-date exchange rates are defined in your system." This sits in the context of foreign-currency quotes being translated into the company-code currency, which is a fair reading. |
| 6 | SAP source label: "base unit" | same | VERIFIED | "The price comparison list displays the price per item in the base unit stored in the material master record." This appears only in the label; the article body does not claim it. |
| 7 | FAR 13.106-2 tells contracting officers to evaluate quotations "Inclusive of transportation charges from the shipping point of the supplier to the delivery destination." | https://www.acquisition.gov/far/13.106-2 | VERIFIED | "(a)(1) The contracting officer shall evaluate quotations or offers - (i) In an impartial manner; and (ii) Inclusive of transportation charges from the shipping point of the supplier to the delivery destination." Calling Part 13 "federal rules for simple purchases" is a fair plain-English version of "Simplified Acquisition Procedures". |
| 8 | FAR 13.106-2: "Quotations or offers shall be evaluated on the basis established in the solicitation." | same | VERIFIED | (a)(2), verbatim. Using it to support "set weights before opening quotes" is a reasonable reading. |
| 9 | NIST: "Use EXACT conversion factors whenever available," and "Only round the final calculated quantity." | https://www.nist.gov/pml/owm/metric-si/unit-conversion | VERIFIED | Both verbatim (Step 3, and Best Practices). |
| 10 | ECB: euro reference rates "are published for information purposes only" | https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html | VERIFIED | "The reference rates are published for information purposes only. Using the rates for transaction purposes is strongly discouraged." |
| 11 | "your bank's rate on payment day will differ" | (no source) | PARTIAL | This is reasonable, but it is not on the ECB page, and "will" is absolute. "will likely differ" is safer (optional). |
| 12 | ICC: Incoterms rules define "key responsibilities, costs and risks of buyers and sellers" | https://iccwbo.org/business-solutions/incoterms-rules/ | VERIFIED | "The Incoterms® rules are the global standard for defining key responsibilities, costs and risks of buyers and sellers in B2B contracts for the sale of goods." |
| 13 | "For imports, delivery terms decide who pays freight, insurance and duty." | (no source; ICC context) | VERIFIED (general knowledge) | Incoterms allocate costs including import clearance and duty (e.g. DDP vs DAP). This is fair. |
| 14 | Microsoft Document Intelligence: "a confidence value of 0.95 (95%) indicates that the prediction is likely correct 19 out of 20 times." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence | VERIFIED | "For example, a confidence value of 0.95 (95%) indicates that the prediction is likely correct 19 out of 20 times." |
| 15 | "it still means one wrong value in twenty" | derived from #14 | PARTIAL | The source says "likely correct 19 out of 20 times", so this is an expectation, not a guarantee. "roughly one wrong value in twenty" is more precise (optional). |
| 16 | DI: "not all document fields return a confidence score." | same | VERIFIED | "Currently, not all document fields return a confidence score." The article drops "Currently" outside the quote marks, which is acceptable. |
| 17 | DI: "a correctly predicted cell that belongs to a row with other possible misses would have high cell confidence, but the row's confidence should be low." | same | VERIFIED | Verbatim, apart from the initial capital. |
| 18 | "Microsoft's document AI guidance": "In enterprise workflows, accuracy isn't enough; you also need traceability." | not linked inline; the text is on https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/analyzer-improvement | VERIFIED (attribution loose) | The quote is verbatim on the **Content Understanding** page, under "Why grounding matters". It is NOT on the Document Intelligence page. The generic attribution is not false, but this is the first Microsoft quote in the article, and the reader cannot tell which page it comes from (optional: link it). |
| 19 | Content Understanding: "automate high-confidence results and route low-confidence results for human review." | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/analyzer-improvement | VERIFIED | "Use this value to automate high-confidence results and route low-confidence results for human review." |
| 20 | Content Understanding: every field "includes a reference to its original location in the document." | same | VERIFIED | "Grounding ensures that every field, answer, or classification includes a reference to its original location in the document." Note: the page says confidence and source are enabled through `estimateFieldSourceAndConfidence`, so grounding is not automatic (optional nuance). |
| 21 | Dynamics 365 bid comparison shows quoted quantity that "might not equal the quantity that is specified in the RFQ." | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/tasks/enter-compare-rfq-bids-award-contracts | VERIFIED | "Quantity – The quantity that the vendor quoted. This quantity might not equal the quantity that is specified in the RFQ." |
| 22 | Dynamics 365 RFQ overview: "vendors bid on an outdated RFQ case while their bid is in progress." | https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/request-quotations | VERIFIED | "This process helps prevent the situation where vendors bid on an outdated RFQ case while their bid is in progress." The context is the amendment process, which matches the article's "The RFQ is amended" bullet. |
| 23 | FBI IC3: "Use secondary channels and/or two-factor authentication to verify requests for changes in account information." | https://www.ic3.gov/PSA/2024/PSA240911 | VERIFIED | Verbatim, first item under "Recommended Prevention Tips". |
| 24 | IC3 source label: "Business Email Compromise, The $55 Billion Scam (PSA, 11 Sept 2024)" | same | VERIFIED | Title "Business Email Compromise: The $55 Billion Scam"; "Alert Number: I-091124-PSA September 11, 2024". |
| 25 | "2% 10, net 30" = 2% discount if paid within 10 days, otherwise the full amount due in 30 | (no source) | VERIFIED (meaning) | The meaning is correct. The usual US notation is "2/10, net 30" (also written "2/10 n/30"). "2% 10, net 30" is understandable but non-standard (optional). |
| 26 | "32 ECT (a box strength grade)" | (no source) | PARTIAL | ECT is the Edge Crush Test, a measure of corrugated board stacking strength; "32 ECT" is a common rating. "box strength grade" is loose but not wrong. Spelling it out is better (optional). |
| 27 | "32ECT RSC 12x10x8" as a supplier description | (no source) | VERIFIED | RSC = regular slotted container, which is standard trade shorthand. |
| 28 | US sales tax "often depends on the ship-to location and the buyer's exemptions" | (no source) | VERIFIED (general knowledge) | Most states source shipped goods to the destination, and exemption or resale certificates change what is taxable. "often" hedges this appropriately. |
| 29 | Worked example: A = 5,000 × $0.62 + $480 = $3,580 | internal | VERIFIED | 3,100 + 480 = 3,580. |
| 30 | Worked example: C = $31.50 / 50 = $0.63 per box; 100 bundles × $31.50 = $3,150, freight included | internal | VERIFIED | Correct. The 50-box minimum is compatible with 5,000. |
| 31 | Worked example: B minimum order 10,000 × $0.58 = $5,800 plus $350 freight | internal | VERIFIED (arithmetic) / assumption | The arithmetic is correct. The example assumes freight stays $350 for double the quantity, which is unstated (optional note). |
| 32 | "its minimum order would double the spend" (B) | internal | PARTIAL | Box spend doubles exactly ($2,900 to $5,800). Total spend with freight goes from $3,250 to $6,150 (1.89x), which is not quite double. "double the quantity and the box spend" is exact (optional). |
| 33 | B lowest unit price, C highest unit price and lowest delivered total | internal | VERIFIED | $0.58 < $0.62 < $0.63; $3,150 < $3,580. B would be $3,250 even at 5,000 boxes, so C is still lowest. |
| 34 | C valid 7 days vs planned award in 10 days, so it expires before award; A and B valid 30 days | internal | VERIFIED | Consistent with the callout ("stay valid for 30 days", "award in 10 days"). C's 7-day validity is itself a deviation from the RFQ's 30-day requirement; the table marks C "Compliant; expires before planned award". The article treats validity as an exception rather than a mandatory fail, which is consistent with the exceptions table. |
| 35 | Lead times 10/12/8 business days vs required 15 | internal | VERIFIED | All are within the requirement. |

Totals: 35 checks. 29 VERIFIED (including the 23 quotes and source labels: every quoted string was found verbatim), 6 PARTIAL (#11, 15, 18 attribution, 26, 31, 32 wording), 0 WRONG, 0 NOT FOUND. (#18 is counted under VERIFIED in the table because the quote itself is verbatim; it is listed as an optional attribution fix.)

## Required fixes

None. Every quoted string is verbatim on its linked or listed source, every paraphrase is a fair reading, and the worked-example arithmetic is correct and consistent with its assumptions.

## Optional fixes

1. **Traceability quote attribution (line 129).** The quote is on the Content Understanding page, not the Document Intelligence page.
   - Current: `Microsoft’s document AI guidance makes the same point about extracted data in general: "In enterprise workflows, accuracy isn’t enough; you also need traceability."`
   - Suggested: `Microsoft’s [Content Understanding documentation](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/analyzer-improvement) makes the same point about extracted data in general: "In enterprise workflows, accuracy isn’t enough; you also need traceability."` If you make this change, the later inline link with the same anchor (line 237) can become plain "The same Content Understanding documentation suggests...", which avoids a duplicate link.
2. **"double the spend" (line 195).**
   - Current: `its minimum order would double the spend`
   - Suggested: `its minimum order would double the quantity and the box spend`
3. **Confidence restatement (line 232).**
   - Current: `it still means one wrong value in twenty`
   - Suggested: `it still means roughly one wrong value in twenty`
4. **ECB sentence (line 210).**
   - Current: `and your bank’s rate on payment day will differ.`
   - Suggested: `and your bank’s rate on payment day will likely differ.`
5. **Payment-terms notation (table, line 186, and line 195).** Consider `2/10, net 30`, the standard US notation, and keep the plain-English explanation.
6. **ECT gloss (line 174).**
   - Current: `rated 32 ECT (a box strength grade)`
   - Suggested: `rated 32 ECT (edge crush test, a standard box strength rating)`
7. **B freight assumption (table, line 189).** Optionally add "(freight assumed unchanged)" after `$350 freight`.
8. **Grounding nuance (line 238).** Optionally note that Content Understanding returns source locations when the analyzer is configured for them (`estimateFieldSourceAndConfidence`).
