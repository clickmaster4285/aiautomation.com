Research date: 19 Dec 2026

# Evidence file: AI supplier quote comparison automation

Method: every quote below was read on the page with WebFetch on 19 Dec 2026. WebFetch passes pages through a summarizing model that will not return quotes longer than about 125 characters, so long sentences come back as short fragments. Only text inside double quotes counts as verbatim. Notes in plain text are my summaries and must not be quoted in the article. Before publishing, spot-check any quote you use against the live page.

## Load failures

| URL | Result | What was done |
|---|---|---|
| https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/af9ef57f504840d2b81be8667206d485/797eb65334e6b54ce10000000a174cb4.html | JS-only shell, no content ("SAP Help Portal \| SAP Online Help") | Used server-rendered SAP help pages instead (sections 6 and 7) |
| https://www.fbi.gov/how-we-can-help-you/scams-and-safety/common-frauds-and-scams/business-email-compromise | HTTP 403 | Used ic3.gov pages instead (sections 14-16) |
| https://docs.oracle.com/en/cloud/saas/procurement/25a/oaprc/requirement-properties.html | Redirected to the "Oracle Procurement 26D - Get Started" landing page | Not used. The knockout-score definition could not be read on a primary page |
| https://docs.oracle.com/en/cloud/saas/procurement/25a/oaprc/negotiation-requirement-responses-scoring.html | Redirected to the same landing page | Used the 25C "Requirement Scores" page instead (section 4) |
| https://learn.microsoft.com/en-us/power-platform/architecture/reference-architectures/ai-document-processing | Served "Overview of AI Builder" instead, with nothing on validation or human review | Not used |
| https://www.fa.ufl.edu/directives/supplier-discounts/ | 301 redirect to cfo.ufl.edu, which was then fetched (section 21) | The page states different terms (see section 21) |
| https://www.acquisition.gov/far/13.106-1 paragraph (a) in full | Fetch tool would not return it verbatim, only a summary plus one fragment | Only the fragment is used (section 9) |

## 1. Oracle: Terminology for Sourcing

- URL: https://docs.oracle.com/en/cloud/saas/procurement/25d/fainp/src-terminology.html
- Title: Terminology for Sourcing
- Version: 25D (from the URL). No date on the page.

1. "A document that specifies the details of a negotiation with potential suppliers for the goods and services the buying organization wants to buy." (Supplier Negotiation). Definition of the buyer's solicitation document.
2. "The negotiation document, such as request for information (RFI), request for quote (RFQ), or Auction, is created and stored as a draft until it's approved and published." (Supplier Negotiation). RFQ, RFI and auction are all negotiation types, and the RFQ is approved before release.
3. "The negotiation is then managed through collaboration, supplier responses, evaluation, and the award process to create purchasing documents." (Supplier Negotiation). The lifecycle runs RFQ, responses, evaluation, award, then purchase document.
4. "A document that's prepared and submitted by the suppliers and contains their offers, bids, or quotes for the goods and services in the negotiation document." (Supplier Negotiation Responses). Definition of a supplier response or quote.
5. "The response includes pricing, and answers to negotiation requirements, supporting documents as attachments, and negotiated terms." (Supplier Negotiation Responses). A quote is more than a price. It also carries answers, attachments and terms.
6. "While in draft status, suppliers can input response header details like Response Valid Until, Response Type, Reference Number, Note to Buyer, and Attachments directly or via surrogacy." (Draft Supplier Negotiation Responses). Quote validity ("Response Valid Until") is a standard header field. "Surrogacy" means the buyer enters a response on the supplier's behalf.

## 2. Oracle: Negotiation Types

- URL: https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/negotiation-types.html
- Title: Negotiation Types (Using Procurement)
- Version: 26D (from the URL). No date on the page.

1. "The available negotiation types are as follows: Request for information (RFI), request for quotation (RFQ), and auction." (Negotiation Types). Lists the three negotiation types.
2. "RFIs are used to qualify suppliers and their goods and services for subsequent procurement activities." (RFI). Distinguishes the RFI from the RFQ.
3. "Therefore, RFIs typically don't make reference to item price or quantity." (RFI). An RFI does not carry price.
4. "RFQ is a document that an organization submits to one or more potential suppliers eliciting quotations for a product or service." (RFQ). Core RFQ definition.
5. "RFQs enable buyers to collect quotes from suppliers for complex and hard to define items or services, such as made-to-order manufacturing or construction projects." (RFQ). Typical RFQ use cases.
6. "The RFQ process is generally the longest of the negotiation processes." (RFQ). The RFQ cycle is long, which explains why automation helps.
7. "After the suppliers have submitted an initial round of proposals (quotes), the buyer has the power to fine tune the RFQ and initiate detailed negotiations, as necessary. This process may go through multiple rounds of negotiations and quotes." (RFQ). Supports multi-round RFQs and the need for version control on revised quotes.
8. "RFQs can be blind (buyer can see the quotes during the RFQ, but suppliers can't) or sealed (neither buyer nor suppliers can see the quotes until the RFQ is closed and the quotes are unsealed), so suppliers can never see each other's quotes while the negotiation is in progress." (RFQ). Defines blind and sealed RFQs, and supports keeping competitor quotes confidential.
9. "Auctions enable buyers to solicit bids for goods and services that are clearly defined, such as office furniture or memory chips." (Auction). Contrasts the auction (clearly defined goods) with the RFQ.
10. Feature matrix row: "Two-stage RFQ" is "Supported" for RFQ only. (Table). A two-stage RFQ exists, meaning technical evaluation comes before commercial evaluation. The page does not define it.

Note: this page does not describe how responses are compared or awarded.

## 3. Microsoft Dynamics 365 SCM: Requests for quotation (RFQs) overview

- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/request-quotations
- Title: Requests for quotation (RFQs) overview - Supply Chain Management | Dynamics 365
- Updated: 2026-09-01 (page metadata)

1. "Organizations issue RFQs when they want to receive competitive offers from several vendors for the items or services that they must purchase." (Intro). Purpose of an RFQ.
2. "In an RFQ, you ask vendors to provide the prices and delivery times for the item quantities that you specify." (Intro). What an RFQ asks for.
3. "You can also ask vendors to specify whether there are any incidental charges, such as shipping costs, or any discounts for large orders or early payment of the vendor invoice." (Intro). Freight, volume discounts and early-payment discounts belong in the comparison, which supports normalization.
4. "If you must amend an RFQ after you send it, you can resend the RFQ to vendors when you've finished by using the two amendment actions: Create and Finalize." (Intro). Amendments are formal, versioned events.
5. "If a second iteration of a reply from a vendor is required, select **Return** on the **Request for quotation** page." (Intro). Second-round quotes. Markdown bold is from the page.
6. "If you added scoring criteria to your RFQ case, the RFQ will have a scoring panel where you can enter the scores." (Intro). Non-price scoring.
7. "On the **Compare replies** page, you can also compare other reply data, such as the line price, receipt date, and total price." (Intro). Comparison fields are line price, receipt date and total.
8. "After you choose a bid or bid lines, you can accept all or some lines and reject the rest." (Intro). Line-level and split awards.
9. "This process helps prevent the situation where vendors bid on an outdated RFQ case while their bid is in progress." (Amending an RFQ case). The risk of a supplier quoting against an outdated RFQ version.
10. "After you've identified the best bid, such as the bid that offers the best total price, you accept the bid." (Accepting and rejecting bids). Award is a person's action, based on total price.
11. "You can accept some lines in a bid and reject others. You can also accept lines from different vendors." (Accepting and rejecting bids). Split award across suppliers.
12. "On the reply, you can add a reason code to explain why you accepted or rejected a bid." (Accepting and rejecting bids). Recorded award rationale.
13. "The reply (bid) has to be submitted in order to be registered as received, and only then it can be further processed as accepted or rejected." (Receiving and registering RFQ replies). Formal receipt status before evaluation.
14. "Solicitation type, which might default a specific scoring method to the RFQ case." and "Delivery information and payment terms." (Setting up RFQ functionality). Payment terms and delivery terms are RFQ header defaults.
15. "Scoring methods consist of a set of criteria that can be used when you score bids." (Setting up RFQ functionality). Definition of a scoring method.
16. "The completion of the questionnaire is a mandatory task before the bid can be submitted." (Creating and sending an RFQ). Mandatory compliance answers.

## 4. Microsoft Dynamics 365 SCM: Enter and compare RFQ bids and award contracts

- URL: https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/tasks/enter-compare-rfq-bids-award-contracts
- Title: Enter and compare RFQ bids and award contracts - Supply Chain Management | Dynamics 365
- Updated: 2026-09-01 (page metadata)

1. "This article explains how to enter replies to a request for quotation (RFQ), score and compare bids, and then award the contract to one of the vendors." (Intro). The enter, score, compare and award sequence.
2. "You can save the bid at any time and do additional processing later, provided that the expiration date and time haven't passed." (Enter a reply as a vendor). RFQ deadline and expiration.
3. "After the bid is submitted, you can recall it at any time before the expiration date and time. When a bid is recalled, it isn't treated as submitted." (Enter a reply as a vendor). Quote versioning and withdrawal.
4. "**Quantity** – The quantity that the vendor quoted. This quantity might not equal the quantity that is specified in the RFQ." (Compare the replies). Quoted quantity can differ from requested quantity. This is a reason for a quantity-mismatch exception.
5. "**Net amount** – The price that the vendor quoted for the items on the line, minus any discounts." (Compare the replies). Net of discounts, which supports normalization.
6. "**Deviation** – The number of days by which the receipt date on the bid header or line differs from the requested receipt date on the RFQ header or line." (Compare the replies). Lead-time deviation as a comparison column.
7. "You can compare the lines by sorting the grid so that comparable lines are next to each other." (Compare the replies). Line-by-line comparison.
8. "If alternate lines are present, you can accept either the original bid line or its alternate, but not both." (Reject a bid). Alternates and substitutes need their own handling.
9. "Select **Parameters**, and then, in the **Reason reject** field, enter or select your reason for rejecting the bid. The reason is stored in the reply." (Reject a bid). Documented rejection reason.
10. "When you select **OK**, a purchase order is generated based on the lines that are included in the RFQ acceptance." (Accept a bid). Award triggers the PO. This is the boundary with downstream PO and requisition topics.

## 5. Oracle: Requirement Scores

- URL: https://docs.oracle.com/en/cloud/saas/procurement/25c/oaprc/requirement-scores.html
- Title: Requirement Scores
- Version: 25C (from the URL). No date on the page.

1. "Additionally, the negotiation author can set a weight for the requirement" (fragment). Weighted criteria.
2. "the result multiplied by the weight of the Requirement" (fragment). How a weighted score is calculated.
3. "The weighted scores are rolled up to the response level" (fragment). Total weighted score per supplier.
4. "the response from the supplier is for information only and is not used to determine awards" (fragment, refers to score method None). Some answers are informational only.
5. "Requirements can be scored automatically" (fragment). Automatic scoring of defined answer values.
6. "scores can be manually viewed by an evaluator who determines a score value" (fragment). Human evaluator scoring.
7. "The category manager can then use the requirement scores and response prices to compare supplier responses" (fragment). Award uses both price and non-price scores.

Knockout score: this page does not mention it, and the pages that would have been the source failed to load. See "Deliberately not used".

## 6. Oracle: Use Scoring Requirements

- URL: https://docs.oracle.com/en/cloud/saas/procurement/25c/oaprc/use-scoring-requirements.html
- Title: Use Scoring Requirements
- Version: 25C. No date on the page.

1. "The negotiation has ended, and June has closed it for responding." (worked example). Scoring happens after the response window closes.
2. "She continues evaluating the responses to make her award decisions." (worked example). A person makes the award.
3. "Scorers can download the scoring spreadsheet and score offline for themselves or others in the scoring team" (fragment). Team scoring.

## 7. SAP Help (ECC 4.6C): Comparing Quotations

- URL: https://help.sap.com/saphelp_46C/helpdata/EN/75/ee0c9255c811d189900000e8322d00/content.htm
- Title: Comparing Quotations
- Version: SAP R/3 4.6C (legacy, from the URL). Describe it as long-standing ERP behavior, not as current S/4HANA UI.

1. "The comparison list ranks the quotations by item from lowest to highest price." The SAP price comparison list ranks quotes by price per item.
2. "If possible, each quotation should have pricing data for the same item." Quotes must be like-for-like before comparison.
3. "Only then is the correct interpretation of the mean and total values possible." A mismatched item basis makes totals misleading.
4. "You should therefore make certain that up-to-date exchange rates are defined in your system." Currency conversion depends on current rates. (The page also converts foreign-currency quotes into company-code currency. That point was summarized by the tool, not quoted.)
5. "You can compare the quotations within the list with a sample quotation." Benchmark against a reference quote.
6. "The system displays the percentage deviation between each quotation in the list and the sample quotation." Percent deviation from a benchmark.
7. "The price comparison list displays the price per item in the base unit stored in the material master record." Normalize to a base unit of measure.
8. "A market price can apply to a material or a material group." Market price as a reference.
9. Tool summary, not verbatim: cash discounts, delivery costs and the effective price can be included in the comparison price. Do not quote. This supports the idea of comparing landed or effective price.

## 8. SAP Help (Simple Finance 1.9 doc set): Comparing Quotations

- URL: https://help.sap.com/doc/saphelp_sfin100/1.9/en-US/91/7eb65334e6b54ce10000000a174cb4/content.htm
- Title: Comparing Quotations - SAP Documentation
- Version: not stated on the page. "saphelp_sfin100/1.9" is in the URL. Its document ID matches the JS-only S/4HANA URL in the brief (…797eb65334e6b54ce10000000a174cb4), so it is probably the same topic.

1. "The comparison list ranks the quotations by item from lowest to highest price." Same as 7.1, in a newer doc set.
2. "You should therefore make certain that up-to-date exchange rates are defined in your system." Same as 7.4.
3. "The price comparison list displays the price per item in the base unit stored in the material master record." Same as 7.7.
4. "You can compare the prices from all quotations received as a result of a competitive bidding process" (fragment). Purpose of the list.
5. "The market price is the basis for appraising the vendor's price level for a material" (fragment). Market price as a benchmark.

## 9. FAR 13.106-1 Soliciting competition

- URL: https://www.acquisition.gov/far/13.106-1
- Title: 13.106-1 Soliciting competition.
- Effective: 03/13/2026 (FAC 2026-01)

1. "shall notify potential quoters or offerors of the basis on which award will be made" (fragment of (a)(2)). Tell suppliers up front how quotes will be evaluated. The tool's summary says this means price alone or price and other factors. Check the exact wording on the page before quoting it.
2. "Solicitations are not required to state the relative importance assigned to each evaluation factor and subfactor, nor are they required to include subfactors." ((a)(2)). Federal simplified acquisition does not require weights to be published. Use only as context, since a private business sets its own rules.

## 10. FAR 13.106-2 Evaluation of quotations or offers

- URL: https://www.acquisition.gov/far/13.106-2
- Title: 13.106-2 Evaluation of quotations or offers.
- Effective: 03/13/2026

1. "The contracting officer shall evaluate quotations or offers-" "(i) In an impartial manner; and" "(ii) Inclusive of transportation charges from the shipping point of the supplier to the delivery destination." ((a)(1)). Evaluate impartially and include freight to destination. This strongly supports freight normalization.
2. "Quotations or offers shall be evaluated on the basis established in the solicitation." ((a)(2)). Evaluate against criteria set before the quotes arrive.
3. "All quotations or offers shall be considered" ((a)(3), followed on the page by "(see paragraph (b) of this subsection)"). Every quote received is considered.
4. "If using price and other factors, ensure that quotations or offers can be evaluated in an efficient and minimally burdensome fashion." ((b)(3), joined from two fragments on adjacent lines). Keep evaluation proportionate.
5. "Formal evaluation plans and establishing a competitive range, conducting discussions, and scoring quotations or offers are not required." ((b)(3), joined fragments). Lightweight evaluation is acceptable for simplified purchases.
6. "Contracting offices may conduct comparative evaluations of offers." ((b)(3)). Side-by-side comparison is an accepted method.
7. "(A) The contracting officer's knowledge of and previous experience with the supply or service being acquired;" and "(B) Customer surveys, and past performance questionnaire replies;" ((b)(3)(ii)). Past performance can come from experience. It does not need a database.

## 11. FAR 13.106-3 Award and documentation

- URL: https://www.acquisition.gov/far/13.106-3
- Title: 13.106-3 Award and documentation.
- Effective: 03/13/2026

1. "Before making award, the contracting officer must determine that the proposed price is fair and reasonable." ((a)). Price reasonableness check before award.
2. "Whenever possible, base price reasonableness on competitive quotations or offers." ((a)). Competitive quotes are the basis for judging price.
3. "Keep documentation to a minimum." ((b)). Documentation should be proportionate.
4. "limit written records of solicitations or offers to notes or abstracts to show prices" (fragment, (b)). An abstract of quotes is the record, the federal equivalent of a comparison matrix.

## 12. FAR 15.208 Submission, modification, revision, and withdrawal of proposals

- URL: https://www.acquisition.gov/far/15.208
- Title: 15.208 Submission, modification, revision, and withdrawal of proposals.
- Effective: 03/13/2026

1. "Offerors are responsible for submitting proposals, and any revisions, and modifications," "by the time specified in the solicitation" ((a), two fragments). Deadline responsibility sits with the supplier.
2. "after the exact time specified for receipt of proposals is "late" and will not be considered" ((b)(1), fragment). Definition of a late submission.
3. "will not be considered unless it is received before award is made" ((b)(1), fragment). Exceptions exist, so the deadline rule needs a policy decision. FAR Part 15 covers negotiated contracting, not small-business practice. Use only as an analogy.

## 13. FAR 52.212-1 Instructions to Offerors, Commercial Products and Commercial Services

- URL: https://www.acquisition.gov/far/52.212-1
- Title: 52.212-1 Instructions to Offerors—Commercial Products and Commercial Services.
- Effective: 03/13/2026

1. "Submit signed and dated offers to the office specified in this solicitation" "at or before the exact time specified in this solicitation." ((b)). Exact receipt time.
2. "If no time is specified in the solicitation, the time for receipt is 4:30 p.m., local time," ((f), fragment). Default deadline time. This shows why the RFQ should state a time zone and time.
3. "Offers may be withdrawn by written notice received at any time before the exact time set for receipt of offers." ((f)). Withdrawal before the deadline.
4. "The offeror agrees to hold the prices in its offer firm for 30 calendar days from the date specified for receipt of offers" "unless another time period is specified in an addendum to the solicitation." ((c)). Offer validity period. A quote's validity window matters at award.

## 14. FBI IC3 PSA I-091124-PSA: Business Email Compromise, The $55 Billion Scam

- URL: https://www.ic3.gov/PSA/2024/PSA240911
- Title: Business Email Compromise: The $55 Billion Scam
- Date: September 11, 2024

1. "Business Email Compromise/Email Account Compromise (BEC) is a sophisticated scam that targets both businesses" "and individuals who perform legitimate transfer-of-funds requests." (definition, two fragments). BEC definition.
2. "Use secondary channels and/or two-factor authentication to verify requests for changes in account information." (protection tips). Verify changes to bank details out of band.

The tool did not return the dollar figure in the body text, only in the title. Use the title as the source if you mention the figure.

## 15. FBI IC3: BEC crime information page

- URL: https://www.ic3.gov/CrimeInfo/BEC
- Title: BEC - Internet Crime Complaint Center (IC3)
- Date: none shown

1. "Use secondary channels or two-factor authentication to verify requests for changes in account information" (tip). Same advice as 14.2.
2. "Verify the email address used to send emails, especially when using a mobile or handheld device" (tip). Check sender domains on quote emails.

Note: the tool reported that this page has no wording about calling a known phone number.

## 16. FBI IC3 PSA I-032423-PSA: BEC Tactics Used to Facilitate the Acquisition of Commodities and Defrauding Vendors

- URL: https://www.ic3.gov/PSA/2023/PSA230324
- Title: Business Email Compromise Tactics Used to Facilitate the Acquisition of Commodities and Defrauding Vendors
- Date: March 24, 2023

1. "impersonate the email domains of legitimate U.S.-based companies using spoofed email domain addresses." (scheme, fragment). Spoofed domains in procurement email.
2. "Directly calling a business's main phone line to confirm the identity and employment status of the email originator" with "rather than calling numbers provided via email contact" (recommendation, fragments). This is the primary-source wording for calling a known number rather than one supplied in the email. The PSA is about fake buyers defrauding vendors, so apply it by analogy.
3. "Ensuring the email domain address is associated with the business it claims to be from." (recommendation). Domain check.
4. "Do not click on any links provided in emails, instead, type in the URL/domain of the source directly." (recommendation). Portal links in RFQ emails.

## 17. Federal Reserve H.10 Foreign Exchange Rates (current)

- URL: https://www.federalreserve.gov/releases/h10/current/
- Title: Federal Reserve Board - Foreign Exchange Rates - H.10 - December 14, 2026
- Date: release dated December 14, 2026. Weekly columns Dec. 7-11. "Last Update: December 14, 2026."

1. "* U.S. dollars per currency unit." (footnote). Watch the quote direction (USD per unit versus units per USD), a common conversion error.
2. "ND = No data for this date." (footnote). Rates are tied to dates.

## 18. Federal Reserve H.10 About page

- URL: https://www.federalreserve.gov/releases/h10/about.htm
- Title: The Fed - Foreign Exchange Rates - H.10 - February 06, 2023

1. "The data are noon buying rates in New York for cable transfers payable in the listed currencies." A published rate is a specific rate type at a specific time.
2. "certified by the Federal Reserve Bank of New York for customs purposes." (fragment). Its official purpose.
3. "are updated weekly on Mondays at 4:15 p.m." (fragment). Update timing. The comparison should record the rate date and source.

## 19. ECB Euro foreign exchange reference rates

- URL: https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
- Title: Euro foreign exchange reference rates
- Date of rates shown: 18 December 2026

1. "The reference rates are published for information purposes only." Reference rates are not transaction rates.
2. "usually updated at around 16:00 CET every working day." (fragment). Daily timing.
3. "normally takes place around 14:10 CET." (fragment, concertation procedure). The rate is a snapshot taken at a set time.

## 20. NIST Unit Conversion

- URL: https://www.nist.gov/pml/owm/metric-si/unit-conversion
- Title: Unit Conversion
- Date: Created January 13, 2010; Updated February 6, 2026

1. "Unit conversion is a multi-step process that involves multiplication or division by a numerical factor" (fragment). Unit-of-measure normalization.
2. "Use EXACT conversion factors whenever available." Use exact factors.
3. "Do not round any quantities used within the calculation." and "Only round the final calculated quantity." Rounding rule for normalized unit prices.
4. "provides several convenient conversion factor tables for length, area, volume (dry and liquid measure), and mass" (fragment, refers to NIST Handbook 44). Source for US customary conversion tables.
5. "is an essential source when exact unit conversion factors are needed." (fragment, refers to NIST SP 811). Point readers to SP 811.

Note: pack-size conversions such as box of 12 or case of 24 are supplier-specific and are not covered by NIST. Do not attribute them to NIST.

## 21. Payment terms: Texas A&M Disbursement Manual and University of Florida

- URL: https://disbursement.tamu.edu/purchase/general/payment-dates/discount-due/index.html
- Title: Discount Due Date | Disbursement Manual

1. "If the vendor's payment terms are 2% 10 net 30, we have to make the payment within 10 days of the invoice date" (fragment). Primary .edu wording for "2% 10 net 30". The rest of the page (full amount due within 30 days of the invoice date, no discount) was summarized by the tool, not quoted.

- URL: https://cfo.ufl.edu/procedures-training-resources/payments/supplier-discounts-procedures/
- Title: Supplier Discounts | CFO Division. No date beyond "Copyright © 2026".

2. "The optional supplier terms are 2% 10, which means if payment is made in myUFL within 10 days, a 2% discount may be taken." Explains the discount notation.
3. "Otherwise, total payment is due in 40 days." Net days vary by organization. Use this only to show that terms must be read rather than assumed. It does not support a "net 30" claim.

## 22. ICC Incoterms rules

- URL: https://iccwbo.org/business-solutions/incoterms-rules/
- Title: Incoterms® rules - ICC - International Chamber of Commerce

1. "defining key responsibilities, costs and risks of buyers and sellers in B2B contracts for the sale of goods." (fragment). Incoterms allocate cost and risk. Two quotes on different Incoterms are not price-comparable until freight, insurance and risk are adjusted.
2. "Incoterms® 2020 is the latest edition of the rules." Current edition. Write "Incoterms® 2020" with the registered mark as ICC does.

## 23. Microsoft Learn: Document analysis with confidence, grounding, and labeled samples (Content Understanding)

- URL: https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/document/analyzer-improvement
- Title: Document analysis with confidence, grounding, and labeled samples - Foundry Tools
- Updated: 2026-10-19 (page metadata). APIs mentioned: 2025-11-01 GA, 2026-06-01-preview.

1. "For high-quality automation, you often need to know what was extracted, where it came from, whether it matches your intent, and how reliable the extraction is." (Intro). The four questions for each extracted field.
2. "Need to **automate workflows**, but only when the extraction meets an accuracy threshold that is required for the business application." (Intro). The threshold is set by the business application.
3. "When seeing lower than expected confidence scores, validate the results quickly by reviewing the specific location in the document." (Intro). Low confidence leads to a source-location review.
4. "Every field can include a confidence score between 0 and 1 that indicates how certain the analyzer is about the result. Use this value to automate high-confidence results and route low-confidence results for human review." (Confidence scoring). Confidence-based routing.
5. "Rejecting or flagging extractions below a certain threshold for manual intervention, enhancing decision-making accuracy." (Why confidence scores matter). Flag below the threshold.
6. "Grounding ensures that every field, answer, or classification includes a reference to its original location in the document. This includes source information (page number and spatial coordinates) and spans (offset and length)." (Grounding). What an evidence reference contains.
7. "In enterprise workflows, accuracy isn't enough; you also need traceability." (Why grounding matters). Evidence references in the comparison matrix.
8. "Supporting efficient human-in-the-loop validation by identifying the page, section, and content that provided the field value." (Why grounding matters). The reviewer jumps to the source.
9. "Evaluate extraction quality before and after training to confirm that the samples improve results." (Improve analyzer training). Measure against labeled samples.
10. "For example, if invoices from a new vendor produce a low confidence score or incorrect **Amount due** value, add a representative invoice and correct its labeled values." (Improve analyzer training). New supplier formats lower confidence. The same logic applies to quotes from a new supplier.
11. "Labeled samples don't correct text recognition problems. For example, if the letter `l` is recognized as the digit `1`, labeling the value as the letter `l` doesn't improve extraction quality." (Limitations). OCR errors in numbers need validation rules.
12. "**Confidence scores** help you automate, because human review is needed only when confidence is low." (A complete workflow). Microsoft's framing. Pair it with 25.2-25.5 so it does not overclaim.

## 24. Microsoft Learn: Interpret and improve model accuracy and confidence scores (Document Intelligence)

- URL: https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence
- Title: Interpret and improve model accuracy and confidence scores - Foundry Tools
- Updated: 2026-10-19 (page metadata). Applies to doc-intel 2.1-4.0.

1. "A confidence score indicates probability by measuring the degree of statistical certainty that the extracted result is detected correctly." (Intro). Definition of a confidence score.
2. "Currently, not all document fields return a confidence score." (Confidence scores). Some fields have no score.
3. "Field confidence indicates an estimated probability between 0 and 1 that the prediction is correct. For example, a confidence value of 0.95 (95%) indicates that the prediction is likely correct 19 out of 20 times." (Confidence scores). What 0.95 means: about 1 error in 20, not certainty.
4. "For scenarios where accuracy is critical, confidence can be used to determine whether to automatically accept the prediction or flag it for human review." (Confidence scores). Accept or review routing.
5. "The confidence of the read results doesn't affect the confidence of the key/value extraction results, so you should check both." (Improve confidence scores). OCR confidence and field confidence are separate.
6. "Consider incorporating human review into your workflows." (Improve confidence scores). Human review.
7. "It's best to target a score of 80% or higher. For more sensitive cases, like financial or medical records, we recommend a score of close to 100%." (Accuracy scores for custom models). Targets depend on the use case. Note that this refers to training accuracy for custom template models, not runtime confidence.
8. "Keep in mind that a document set can look similar when viewed by humans but appear dissimilar to an AI model." (Ensure high model accuracy). Supplier quote layouts vary.
9. "A correctly predicted cell that belongs to a row with other possible misses would have high cell confidence, but the row's confidence should be low." (Table, row, and cell confidence). Line-item tables need row-level checks.
10. "Regardless of the type of table, the expectation for merged cells is that they should have lower confidence values." (Table, row, and cell confidence). Merged cells in quote tables.
11. "Expect the cell confidence to be high and row confidence to be potentially lower than rows that aren't split." (Table, row, and cell confidence). Multi-page quotes with split rows.

## 25. Microsoft Foundry blog: From extraction to action, Using grounding and confidence to build reliable document workflows

- URL: https://devblogs.microsoft.com/foundry/content-understanding-confidence-grounding-hitl/
- Authors: Joe Filcik and Colin Murphy. Date: October 14, 2026.
- Status: a Microsoft first-party engineering blog, not product documentation. Use it as supporting evidence, and prefer sections 23 and 24 when a doc says the same thing.

1. "A threshold that works well for a policy number may be a poor choice for a handwritten address or a table row." Thresholds are set per field.
2. "Choose thresholds against human-checked examples and explicit business targets." Calibrate thresholds on a labeled set.
3. "Calibrate on real, representative production documents with human-verified answers." Use a real labeled test set.
4. "Synthetic or unrepresentative examples are not a substitute for production calibration data." Do not calibrate on made-up quotes.
5. "Results on the calibration set can be too optimistic." Validate on held-out documents.
6. "It isn’t the language model reporting how sure it feels." What confidence is not.
7. "LLMs are notoriously overconfident about their own answers." Do not ask an LLM to self-rate.
8. "confidence-score distributions alone cannot establish correctness." Confidence is not proof.
9. "Show evidence with the result, so a reviewer doesn’t have to search the document for the source." Evidence references in the review UI.
10. "That result didn’t come from a single magic confidence score threshold." No universal threshold.

## 26. Microsoft Learn: AI Builder, Interpret confidence score for tables and table cells

- URL: https://learn.microsoft.com/en-us/ai-builder/interpret-confidence-score
- Title: Interpret confidence score for tables and table cells
- Updated: 2026-01-15 (page metadata)

1. "Higher scores indicate greater confidence, and lower scores suggest uncertainty. These scores help prioritize reliable outputs, guide human review, and improve accuracy in applications like data extraction, validation, and automated reporting." (Intro). Power Automate context.
2. "Currently, we don't provide a confidence score for an entire table; however, we do offer confidence scores for individual cells." (FAQ). Table-level limits in AI Builder.
3. "Is it possible to get a confidence score for rows in a table?" / "We don't provide this information." (FAQ). AI Builder has no row-level score, unlike Document Intelligence (24.9). Name the tool when you describe this capability.

## Deliberately not used

- **Oracle "knockout score" definition** (a minimum score a response must meet to be shortlisted for award): it appeared only in search-result summaries. The Oracle pages that should hold it redirected to a landing page, and the 25C Requirement Scores page does not mention it. Do not state it as an Oracle fact unless it is re-verified on a page that loads.
- **Oracle team-score averaging and the "8.33" weighted-score example**: search summary only.
- **SAP S/4HANA ME49 transaction and menu path**: from an SAP PRESS blog via search summary. This is not primary and was not read.
- **SAP "foreign currency quotations translated into company code currency", "cash discounts and delivery costs in effective price", and "save to info record"**: tool summaries of the SAP 4.6C page, not verbatim. Describe them only loosely, or re-verify first.
- **FAR 13.106-1(a)(2) full wording on "price alone or price and other factors" and "best value"**: summary only. Only the short fragment in 9.1 is verbatim.
- **"Call the vendor at a known phone number on file before changing bank details"**: no fetched IC3 page says this in these words. IC3 says "secondary channels" (14.2, 15.1), and the 2023 PSA says to call the main phone line rather than numbers in the email (16.2). Bank and m365.fm pages say it, but they are not primary.
- **IC3 2025 BEC loss figures ($3.05 billion, 24,768 complaints)**: search summary pointing to a third-party-hosted PDF, not read on ic3.gov. Do not use.
- **The $55 billion figure**: it is in the PSA title (14). The underlying period and definition were not read, so use the title only.
- **"Net 30" as a standard US term**: no primary source. UF says total payment is due in 40 days (21.3). Use only the TAMU wording.
- **Any recommended confidence threshold value** (for example 0.75 or 0.8 as a runtime cutoff): only blogs and third-party tutorials give these. The Microsoft 80% figure (24.7) is a training-accuracy target for custom models, not a runtime threshold.
- **US sales tax being quoted separately**: skipped as instructed. No primary source was sought.
- **Power Platform AI document processing reference architecture** (human review queue): the page redirected, so nothing from it was used.
- **Federal Reserve H.10 "noon buying rates" on the current release page**: that wording is on the About page dated February 06, 2023 (18), not on the current release. Cite the About page.

## Re-check by the main session (19 Dec 2026, raw HTML with curl)

Every quote used in the article was matched verbatim against the raw page. All matched except one:
- Foundry blog: "Choose thresholds against human-checked examples and explicit business targets." is **not** on the page in those words, so it was not used. The blog is not cited in the article.
- FAR 13.106-2(a)(2) matched once a link tag inside "solicitation ." was allowed for.
The independent fact-check (fact-check-2026-12-19.md) found 0 wrong and 0 not found across 35 checks.
