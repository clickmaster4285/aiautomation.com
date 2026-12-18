# Fact check: duplicate-invoice-detection-automation (16 Dec 2026)

Independent check of `content/blog/duplicate-invoice-detection-automation.ts` against primary sources, fetched 16 Dec 2026. The article was not edited.

## Verified

| Claim in article | Source | Result |
|---|---|---|
| "any duplicate payment" counts as an improper payment; definition applies to federal agencies | 31 U.S.C. 3351(4)(B), Cornell LII | Verbatim. Listed under 3351(4)(B). |
| NFI: "accounting systems can only carry out basic checks" | GOV.UK NFI additional public services, trade creditor screening | Verbatim. Context: why duplicate payments and incorrect VAT payments happen. |
| NFI: "multiple occurrences of the same trade creditor with different reference numbers" | Same page | Verbatim. |
| NFI "matches public-sector payment data" | Same page | Fair. The page is for public bodies (central government, housing associations, academies) that submit payroll and trade creditor data. |
| Business Central "checks vendor ledger entries for the same external document number, document type, and pay-to vendor"; an unreversed match prevents posting | Microsoft Learn, Enter External Document Numbers (updated 2026-11-10) | Verbatim. The source says "isn't reversed". The article's "is not reversed" sits outside the quotation marks, so it is fine. |
| D365 Finance alert and stop to workflow submission when "Check the invoice number used" = "Reject duplicate" | Microsoft Learn, Vendor invoices overview (updated 2026-09-01) | Correct. The source adds two conditions: the match is against a **posted** invoice, and a Feature management switch must be on (see Optional). |
| Oracle Fusion optional check on "the combination of the supplier, invoice type, amount, currency, and date" | Oracle Fusion 25D page | Verbatim. Opt-in through lookup type ADD_DUPLICATE_INV_CHECK. |
| Oracle legacy help: different supplier names, different case "abc123 and ABC123" | Oracle Payables duplinv.htm | Faithful. The source says "(abc123 and ABC123)". |
| NIST Levenshtein: "the smallest number of insertions, deletions, and substitutions required to change one string" into another | NIST DADS | Verbatim, truncated. The source continues "one string or tree into another". Putting "into another" outside the quote is acceptable. |
| FIPS 180-4: "any change to a message will, with a very high probability, result in a different message digest" | FIPS 180-4 PDF, Explanation section | Verbatim (the source capitalizes "Any" at the start of its sentence). |
| FBI IC3: "Verify all payment changes and transactions in person or via a known telephone number." | IC3 PSA I-040620, 6 April 2020 ("Cyber Criminals Conduct Business Email Compromise through Exploitation of Cloud-Based Email Services...") | Verbatim, in the 2020 PSA. |
| AWS idempotency paraphrase (not in quotation marks) | AWS Builders' Library | Broadly supported. The source says: "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects". It also says a retry gets a response with "the same meaning as the first response". |
| GAO-14-704G quote "cannot absolutely prevent it because of the risk of collusion" | GAO-14-704G, para 10.13 | Words are verbatim, but "it" has a different referent in the source (see Required fix 1). |
| Example math: $4,821.50 - $4,812.50 = $9.00; 9 / 4,812.50 = 0.187%, so "about 0.19%" | Arithmetic | Correct. |
| "two digits swapped" | 4,8**12**.50 vs 4,8**21**.50 | Correct: an adjacent transposition. A $9.00 difference fits a transposition, since transposition differences are multiples of 9. |
| INV-20417 vs INV-204l7 one edit after normalization | Normalization rules in article (strip "INV", ignore case) | Correct: "20417" vs "204l7" is one substitution. |
| 3 March vs 5 March = "2 days apart"; within 7-day window | Arithmetic | Correct. |
| Scoring table: 30+25+20+15+10 = 100; 0.19% is within 0.5% | Arithmetic | Correct. |
| Free audit callout: "30-minute call, no obligation" | app/free-automation-audit/page.tsx | Matches the site. |
| No Clickmasters client results or claimed third-party integrations | Whole article | None found. "Our AI agent development work builds agents like this" describes the service, not results. |
| No statistics without a source | Whole article | None found. Weights and thresholds are labeled as examples. |

## Required fixes

1. **GAO quote: "it" has a different referent in the source.** In para 10.13, "it" means the risk of **management override**, and the subject is management, not segregation of duties. The article applies the quote to risk in general and grammatically makes "it" (separation of duties) the subject.
   - Current: `The US Government Accountability Office’s internal control standards note that it “cannot absolutely prevent it because of the risk of collusion”`
   - Replace: `The US Government Accountability Office’s internal control standards say management uses segregation of duties against override risk but “cannot absolutely prevent it because of the risk of collusion”`

2. **Example intro conflicts with the table.** The intro says the invoices arrive four days apart, but the invoice dates are 2 days apart. Arrival and invoice dates can legitimately differ, but nothing in the example says so.
   - Current: `Two invoices arrive four days apart:`
   - Replace: `Two invoices arrive through different channels:`

3. **British date format in the example table** (US English).
   - Current: `'3 March 2026', '5 March 2026'`
   - Replace: `'March 3, 2026', 'March 5, 2026'`
   - Also in sources: `public service announcement (6 April 2020)` should be `public service announcement (April 6, 2020)`

4. **British spelling "cancelled"** (line 181). The article uses "canceled" elsewhere, on line 225.
   - Current: `'Received, approved, posted, cancelled', 'Cancelled records still need checking'`
   - Replace: `'Received, approved, posted, canceled', 'Canceled records still need checking'`

5. **"Three points" conflicts with the workflow table, figure and FAQ.** Step 4, the figure alt text and the OCR FAQ all send low-confidence fields to a person before matching, which is a fourth stop.
   - Current: `The system must stop and wait for a person at three points. The first is a supplier it cannot resolve with confidence. The second is any flagged pair. The third is a flagged invoice whose payment details differ from the supplier master.`
   - Replace: `The system must stop and wait for a person at four points: low-confidence extracted fields, a supplier it cannot resolve with confidence, any flagged pair, and a flagged invoice whose payment details differ from the supplier master.`

6. **Unsupported "most" (overstatement), body.**
   - Current: `Small differences let most repeat invoices slip past.`
   - Replace: `Small differences are what let repeat invoices slip past.`
   - Current: `Most duplicates are honest mistakes.`
   - Replace: `Many duplicates are honest mistakes.`
   - Current: `Most accounting systems have a basic duplicate check, and it helps.`
   - Replace: `Many accounting systems have a basic duplicate check, and it helps.`

7. **Unsupported "most" (overstatement), FAQ.**
   - Current: `Most come from ordinary process gaps rather than bad intent.`
   - Replace: `Many come from ordinary process gaps rather than bad intent.`

8. **Implied observation with no evidence.**
   - Current: `Monitor mode is the step teams most often skip.`
   - Replace: `Monitor mode is an easy step to skip.`

9. **FAQ "At least twice" lists what reads as three points.**
   - Current: `At least twice: when the invoice is received, before approval, and again on the proposed payment batch, just before release.`
   - Replace: `At least twice: at intake, before approval, and again on the proposed payment batch, just before release.`

## Optional improvements

- **D365 Finance scope.** Make it more precise: `Dynamics 365 Finance can show an alert and stop workflow submission when the invoice number already exists on a posted invoice and “Check the invoice number used” is set to “Reject duplicate” (a Feature management switch must also be on)`.
- **AWS paraphrase.** Stay closer to the source: `An idempotent request can be retried with no additional side effects`.
- **IC3 attribution.** "The FBI's guidance on payment fraud" is accurate, but the PSA is specifically a business email compromise warning. Consider `The FBI’s 2020 warning on business email compromise advises:`.
- **GAO edition.** The article correctly labels the 2014 edition. GAO has since published a revised Green Book (2025 revision), so consider citing the current edition if para 10.13 wording is unchanged. Check before switching.
- **Exact-duplicate definition.** The categories table defines an exact duplicate as matching on supplier, reference, **date** and amount. Workflow step 8 and the figure use supplier, number and amount only. Align them, for example by dropping "date" from the category or adding it to step 8.
- **FAQ on fields.** It calls "currency and amounts" among the strongest, but the body table calls currency "Required context". This is a minor wording difference, not a conflict.
- **SAP Concur nuance.** Per the evidence notes, the vendor comparison uses the **parent vendor record**, and the status check concerns Canceled/Deleted/Voided states. The current summary ("vendor, invoice number and invoice status") is accurate at this level of detail.

## Unverifiable

- **SAP Help, Concur Invoice Standard Edition Custom Audit Rules (Is Duplicate).** The page renders client-side, and WebFetch returned only "SAP Help Portal | SAP Online Help". I could not independently confirm the three checks (vendor, invoice number, invoice status). The research file 06-evidence.md records verbatim text from SAP's page-content service, and the article's wording matches that record. Recommend a manual browser check before publishing.
