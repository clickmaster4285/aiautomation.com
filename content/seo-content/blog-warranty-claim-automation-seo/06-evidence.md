# 06 - Evidence: warranty claim automation (US)

Date checked: 19 Dec 2026, for every row.

**How the text was captured**
- **Direct**: I downloaded the raw page HTML with curl, stripped the tags and read the sentence myself. The quote is copied exactly. Curly quotes may be normalised, and whitespace was collapsed.
- **Summarizer**: the page could only be read through the WebFetch summarizer, which caps quotes at 125 characters. The text in quote marks is what the summarizer returned. Before publishing, open the page and check the full sentence.

Legal caveat: eCFR (ecfr.gov) redirected automated requests to `unblock.federalregister.gov`. The CFR text below comes from the Cornell LII mirror of the current CFR. Each section's amendment note there reads "as amended at 80 FR 42721/42722, July 20, 2015". Link to ecfr.gov in the article if you prefer, but the wording should match.

## A. US federal warranty law (Magnuson-Moss, FTC rules)

| ID | Exact quote | URL | Capture | Confidence |
|---|---|---|---|---|
| A1a | "First, the Act does not require any business to provide a written warranty." | https://www.ftc.gov/business-guidance/resources/businesspersons-guide-federal-warranty-law | Summarizer (ftc.gov blocks curl) | Medium |
| A1b | "The Act covers only warranties on consumer products." | same FTC guide | Summarizer | Medium |
| A1c | "Nothing in this chapter (other than paragraph (3) of this subsection) shall be deemed to authorize the Commission to prescribe the duration of written warranties given or to require that a consumer product or any of its components be warranted." (15 U.S.C. 2302(b)(2)) | https://www.law.cornell.edu/uscode/text/15/2302 | Direct | High |
| A2a | "Section 103 of the Act, 15 U.S.C. 2303, provides that written warranties on consumer products manufactured after July 4, 1975, and actually costing the consumer more than $10, excluding tax, must be designated either "Full (statement of duration) Warranty" or "Limited Warranty"." (16 CFR 700.6(a)) | https://www.law.cornell.edu/cfr/text/16/700.6 | Direct | High |
| A2b | "The titling requirement, established by the Act, applies to all written warranties on consumer products costing more than $10." | FTC guide | Summarizer | Medium |
| A2c | FTC guide: "the disclosure and pre-sale availability requirements, established by FTC Rules," ... "apply to all written warranties on consumer products costing more than $15." (two summarizer fragments of one sentence) | FTC guide | Summarizer | Medium |
| A2d | "The regulations in this part establish requirements for warrantors for disclosing the terms and conditions of written warranties on consumer products actually costing the consumer more than $15.00." (16 CFR 701.2) | https://www.law.cornell.edu/cfr/text/16/701.2 | Direct | High |
| A3a | "Section 102(c), 15 U.S.C. 2302(c), prohibits tying arrangements that condition coverage under a written warranty on the consumer's use of an article or service identified by brand, trade, or corporate name unless that article or service is provided without charge to the consumer." (16 CFR 700.10(a)) | https://www.law.cornell.edu/cfr/text/16/700.10 | Direct | High |
| A3b | "No warrantor may condition the continued validity of a warranty on the use of only authorized repair service and/or authorized replacement parts for non-warranty service and maintenance (other than an article of service provided without charge under the warranty or unless the warrantor has obtained a waiver pursuant to section 102(c) of the Act, 15 U.S.C. 2302(c))." (700.10(c)) | same | Direct | High |
| A3c | "...a warrantor cannot, as a matter of law, avoid liability under a written warranty where a defect is unrelated to the use by a consumer of "unauthorized" articles or service." (700.10(c), sentence fragment) | same | Direct | High |
| A3d | "This does not preclude a warrantor from expressly excluding liability for defects or damage caused by "unauthorized" articles or service; nor does it preclude the warrantor from denying liability where the warrantor can demonstrate that the defect or damage was so caused." (700.10(c)) | same | Direct | High |
| A3e | "Generally, tie-in sales provisions aren't allowed." / "However, a warrantor can require a consumer to use select items or services if they're provided free of charge" (sentence continues with the waiver exception) | FTC guide | Summarizer | Medium |
| A4a | "(5) A step-by-step explanation of the procedure which the consumer should follow in order to obtain performance of any warranty obligation, including the persons or class of persons authorized to perform warranty obligations. This includes the name(s) of the warrantor(s), together with: The mailing address(es) of the warrantor(s), and/or the name or title and the address of any employee or department of the warrantor responsible for the performance of warranty obligations, and/or a telephone number which consumers may use without charge to obtain information on warranty performance;" (16 CFR 701.3(a)(5)) | https://www.law.cornell.edu/cfr/text/16/701.3 | Direct | High |
| A4b | "(2) A clear description and identification of products, or parts, or characteristics, or components or properties covered by and where necessary for clarification, excluded from the warranty;" and "(3) A statement of what the warrantor will do in the event of a defect, malfunction or failure to conform with the written warranty, including the items or services the warrantor will pay for or provide, and, where necessary for clarification, those which the warrantor will not pay for or provide;" (701.3(a)(2)-(3)) | same | Direct | High |
| A4c | "(4) The point in time or event on which the warranty term commences, if different from the purchase date, and the time period or other measurement of warranty duration;" (701.3(a)(4)) | same | Direct | High |
| A4d | "A requirement that the consumer return a warranty registration card or a similar notice as a condition of performance under a full warranty is an unreasonable duty." (16 CFR 700.7(b)) | https://www.law.cornell.edu/cfr/text/16/700.7 | Direct | High |
| A4e | "...a warrantor offering a full warranty may not impose on consumers any duty other than notification of a defect as a condition of securing remedy of the defect or malfunction, unless such additional duty can be demonstrated by the warrantor to be reasonable." (700.7(a), fragment) | same | Direct | High |
| A4f | "This does not prohibit the use of such registration cards where a warrantor suggests use of the card as one possible means of proof of the date the product was purchased." and "Any such suggestion to the consumer must include notice that failure to return the card will not affect rights under the warranty, so long as the consumer can show in a reasonable manner the date the product was purchased." (700.7(c)) | same | Direct | High |
| A4g | "Requiring customers to return a registration card is an unreasonable duty that is not allowed in a full warranty" | FTC guide | Summarizer | Medium |
| A4h | Limited-warranty example in the FTC guide: "In order to be eligible for service under this warranty you MUST return the warranty registration card" | FTC guide | Summarizer | Medium |
| A4i | "Because this type of warranty leads the consumer to believe that proof of purchase is not needed so long as he or she owns the product a duty to furnish documentary proof may not be reasonably imposed on the consumer under this type of warranty." (16 CFR 700.6(b), "for as long as you own" full warranties only) | https://www.law.cornell.edu/cfr/text/16/700.6 | Direct | High |
| A5a | "The following requirements apply to consumer products actually costing the consumer more than $15.00:" ... "the seller of a consumer product with a written warranty shall make a text of the warranty readily available for examination by the prospective buyer by:" (16 CFR 702.3, fragments) | https://www.law.cornell.edu/cfr/text/16/702.3 | Direct | High |
| A5b | "As an alternative method of compliance with paragraph (b)(1) of this section, a warrantor may provide the warranty terms in an accessible digital format on the warrantor's Internet Web site." (702.3(b)(2)) | same | Direct | High |
| A5c | "Written warranties must be available for customers to read before buying." | FTC guide | Summarizer | Medium |
| A6a | "The warrantor shall not incorporate into the terms of a written warranty a Mechanism that fails to comply with the requirements contained in §§ 703.3 through 703.8 of this part." (16 CFR 703.2(a)) | https://www.law.cornell.edu/cfr/text/16/703.2 | Direct | High |
| A6b | "(6) Information respecting the availability of any informal dispute settlement mechanism elected by the warrantor in compliance with part 703 of this subchapter;" (701.3(a)(6)) | https://www.law.cornell.edu/cfr/text/16/701.3 | Direct | High |
| A6c | "The Act allows warranties to include a provision that requires customers to try to resolve warranty disputes" (summarizer fragment; the guide limits this to Magnuson-Moss claims, with the mechanism used before going to court) | FTC guide | Summarizer | Medium |

Usage notes for the writer:
- Threshold wording that holds up: titling as "Full" or "Limited" applies above $10 (statute, 700.6). Disclosure (701) and pre-sale availability (702) apply above $15. Both FTC rules were amended in 2015 (80 FR 42710 ff.).
- Do not say third-party parts "can never" void a warranty. 700.10(c) lets a warrantor exclude damage caused by unauthorized parts or service, and deny a claim where it can show that cause. For automation, this means the rejection reason needs evidence attached, not only "non-OEM part detected".
- Magnuson-Moss covers consumer products. B2B equipment warranties are mostly governed by contract and the UCC; I did not research those here.

## B. Warranty claim concepts in ERP and service platforms (official docs)

| ID | Exact quote | URL | Capture | Confidence |
|---|---|---|---|---|
| B7a | "The scenario supported by solution process Warranty Claim Management - Customer Claim Processing (63Y) enables you to create a warranty claim for a reimbursement request of a customer, based on a performed repair." | https://learning.sap.com/courses/implementing-in-house-service-processes-in-sap-s-4hana-cloud-public-edition-service/introducing-warranty-claim-management-customer-claim-processing_c00bb4f5-ed2c-4092-a68a-e69b6e43d8d3 | Direct | High |
| B7b | "In this scenario, you create a claim, validate it for completeness and eligibility for reimbursement, and determine the correct prices for material, labor activities, and so on." | same | Direct | High |
| B7c | "Keep transparency on requested and approved (reimbursement) amounts of a customer claim with the concept of using multiple versions of a claim." | same | Direct | High |
| B7d | "The scenario supported by solution process Warranty Claim Management - Supplier Recovery Processing (5HR) enables you to create a warranty claim that can then be forwarded to the respective supplier for a reimbursement." | https://learning.sap.com/courses/implementing-in-house-service-processes-in-sap-s-4hana-cloud-public-edition-service/introducing-warranty-claim-management-supplier-recovery-processing_f276f5b3-cfb9-4115-aab0-0c938b8ee9c1 | Direct | High |
| B7e | Key process flow (5HR): "Create, validate, and adjust claims. Set parts return relevance and check the execution. Send a claim to a supplier. Maintain the supplier's response to a claim. Post a claim. Reverse the posting of a claim (if needed). Reject, cancel, and close claims (if needed)." | same | Direct | High |
| B8a | "To process a return of a product or customer asset, create a return merchandise authorization (RMA) and then an RMA receipt. In addition, if the return goes to a vendor, create a return to vendor (RTV)." | https://learn.microsoft.com/en-us/dynamics365/field-service/process-return (ms.date 2026-07-07) | Direct | High |
| B8b | "Substatus: If you want an RMA substatus, select or create one. Examples of substatuses include exchange, repair, retire, and upgrade." | same | Direct | High |
| B8c | "Create RTV: The product is sent back to the supplier or manufacturer. Indicate the vendor in the Vendor field." | same | Direct | High |
| B9 | Not verified. Salesforce `WarrantyTerm` and `AssetWarranty` object pages returned **HTTP 403** to WebFetch, and auto mode blocked a direct download. Search snippets say WarrantyTerm covers labor, parts and expenses for product issues, and AssetWarranty holds per-asset warranty terms. Neither was read on the page. | https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_warrantyterm.htm | Not verified | n/a |
| B10a | "If the product fails, the distributor provides and pays for the service. The distributor then creates a claim to the manufacturer to recover some or all of the service cost." (Oracle JD Edwards EnterpriseOne 9.2) | https://docs.oracle.com/en/applications/jd-edwards/customer-relationship/9.2/eoasm/warranty-claims-and-supplier-recovery-claims.html | Direct | High |
| B10b | "Supplier recovery claims are claims made by the manufacturer to the supplier for reimbursement for the warranty-related costs that are associated with a warranty claim or work order when the cause of the defect was a supplied part." | same | Direct | High |
| B10c | "Features include the assessment, approval, or rejection of claims, as well as the generation of supplier recovery claims from warranty claims." | same | Direct | High |

## C. Integration reliability

| ID | Exact quote | URL | Capture | Confidence |
|---|---|---|---|---|
| C11a | "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice." | https://docs.stripe.com/api/idempotent_requests | Direct | High |
| C11b | "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request." | same | Direct | High |
| C12a | "Webhook endpoints might occasionally receive the same event more than once." and "You can guard against duplicated event receipts by logging the event IDs you've processed, and then not processing already-logged events." | https://docs.stripe.com/webhooks | Direct | High |
| C12b | "Shopify minimizes duplicate deliveries, but your app might receive the same webhook more than once, for example after a network timeout or a retry." | https://shopify.dev/docs/apps/build/webhooks/verify-deliveries (the `/ignore-duplicates` path redirects here) | Direct | High |

## D. AI limits

| ID | Exact quote | URL | Capture | Confidence |
|---|---|---|---|---|
| D13a | "Wherever possible, we recommend having a human review outputs before they are used in practice." | https://developers.openai.com/api/docs/guides/safety-best-practices (platform.openai.com URL redirects here) | Direct | High |
| D13b | "Even the most advanced language models, such as Claude, can sometimes generate text that is factually incorrect or inconsistent with the given context." | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Direct | High |

## Could not verify

1. **Salesforce WarrantyTerm / AssetWarranty** (B9): HTTP 403 on developer.salesforce.com, and no other way to read the pages was allowed. Do not cite field names or descriptions unless someone reads the pages in a browser first.
2. **SAP help.sap.com** (ERP 6.0 LO-WTY pages): the pages load through JavaScript and the fetch returned an empty shell. Use the SAP Learning pages (B7) instead. They are SAP's own official training content.
3. **eCFR (ecfr.gov)**: blocked automated access. The CFR text was taken from the Cornell LII mirror (B-grade source for linking, same text).
4. **FTC Businessperson's Guide** full sentences: ftc.gov blocks curl, and the summarizer returned only fragments of up to 125 characters (rows A1a, A1b, A2b, A2c, A3e, A4g, A4h, A5c, A6c). The CFR rows carry the same points at high confidence. If you quote the FTC guide, check the sentence in a browser first.
5. **Microsoft Dynamics 365 asset warranty tracking**: there is no separate Microsoft page on asset or warranty tracking. Only the RMA/RTV page (B8) was verified.
6. ServiceNow warranty docs: not attempted. Oracle JD Edwards was used instead.
