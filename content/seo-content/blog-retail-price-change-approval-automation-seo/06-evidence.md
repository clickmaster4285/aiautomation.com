# 06 - Evidence: /blog/retail-price-change-approval-automation

Collected 23 Dec 2026 with curl (IPv4). Primary sources only. Quotes are verbatim from the fetched text
(HTML or PDF text, whitespace normalized). No competitor statistics are used.

## 1. NIST Handbook 130 (2026), Section V: Examination Procedure for Price Verification - VERIFIED
URL: https://www.nist.gov/document/2026-hb-130-section-v (PDF, 32 pages, "Handbook 130 - 2026")
- Purpose: "The purpose of the procedure is to ensure that consumers are charged the correct price for the items they purchase."
- "The required accuracy is 98 % on the 100-item sample (that is, at most two errors are permitted on a 100-item sample)."
- "...the accuracy requirement for a sample must be 98 % or higher to "pass" a single inspection."
- Corrective action examples: "removal or correction of problem signs, manually changing marked prices, or communicating notice of the corrected price to all applicable stores through facsimile, e- mail, or any other appropriate medium to ensure that consumers are charged the correct price."
- "Nothing in this procedure should be construed or interpreted to redefine any state or local law..."
- **Safe to say:** NIST's model price-verification procedure, used by state and local weights-and-measures inspectors where adopted, checks the price charged at checkout against the displayed price. A sample passes at 98% accuracy or higher. Adoption and enforcement are set by each jurisdiction. The post presents this as an inspection procedure, not a permission to be 2% wrong.

## 2. FTC Guides Against Deceptive Pricing, 16 CFR 233.1 (former price comparisons) - VERIFIED
URL: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-B/part-233/section-233.1 (fetched from the versioner API, 2026-12-01)
- "If the former price is the actual, bona fide price at which the article was offered to the public on a regular basis for a reasonably substantial period of time, it provides a legitimate basis for the advertising of a price comparison."
- "If, on the other hand, the former price being advertised is not bona fide but fictitious ... the "bargain" being advertised is a false one".
- **Safe to say:** "Was $X" claims depend on the price actually offered before. A dated price history by channel and store is the evidence. The post does not interpret state law.

## 3. Oracle Retail Pricing Cloud Service: Price Change Overview (21.0) - VERIFIED
URL: https://docs.oracle.com/en/industries/retail/retail-pricing-cloud/21.0/rprpc/price-change-overview.htm
- "A change to submitted or approved status, or from approved back to worksheet, results in a conflict check."
- "When price change events are approved, they are made available in advance of their effective date to multiple downstream systems for ticketing, and to prepare selling locations for upcoming changes."
- "Normally, only one price change for an item/location on a given day is allowed to be approved; however there can be more than one if an 'emergency' price change is entered and executed by an authorized emergency user."
- "This rule ensures that price changes are created and approved with enough advance timing that stores and other impacted areas can react accordingly."
- "For example, if the setting for price event processing is 3 days, you will be prevented from creating or approving an event that occurs within 3 days, unless you have emergency security privileges."

## 4. Oracle JD Edwards EnterpriseOne Advanced Pricing: Price Approval Workflow (9.2) - VERIFIED
URL: https://docs.oracle.com/en/applications/jd-edwards/customer-relationship/9.2/eoapg/price-approval-workflow.html
- "The system does not reflect the new or changed price on orders until all designated parties approve the requested change."
- "This process enables continued use of the standing price while the changed price is awaiting approval."
- "Prices that exist in the system when you activate Require Price Approval are automatically approved."
- NOT VERIFIED: the search snippet claiming that batch price programs bypass workflow. The description.html page is a JavaScript shell, so the claim is not used.

## 5. NetSuite Effective Date Pricing SuiteApp: process flow - VERIFIED
URL: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/subsect_1514442774.html
- "To use the Effective Date Pricing SuiteApp, you start by creating a price update record."
- "If the price update or revert fails, check the Error Messages subtab in the price update record for details."
- (The overview page section_1532549506.html returned 404 to curl and is not cited.)

## 6. AWS Builders' Library: Making retries safe with idempotent APIs - VERIFIED 22 Dec 2026, re-checked by link check
URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/

## Not used
- Vendor claims in SysGenPro, PricePulse, LOGIC ERP and IDC.
- The Deloitte "Common Cents" and Levy et al. figures (secondary or dated; not fetched).
- Par POS franchise help page (one restaurant chain's help desk).
- State scanner laws (not fetched; mentioned only generically).
