# Evidence: /blog/insurance-claims-intake-automation

All sources were read on 22 December 2026:
- PDFs with curl and pdftotext.
- HTML with curl.
- The Guidewire JavaScript app rendered in headless Chrome.

Quotes are verbatim, except that straight apostrophes were changed to curly ones and one leading capital was lowercased inside a sentence.

| Claim in article | Verbatim source text | Source |
|---|---|---|
| 15-day acknowledgement in the NAIC model | "Every insurer, upon receiving notification of a claim shall, within fifteen (15) days, acknowledge the receipt of such notice unless payment is made within that period of time." | NAIC Model Regulation 902, §6A. https://content.naic.org/sites/default/files/model-law-902.pdf |
| Agent notice counts | "Notification given to an agent of an insurer shall be notification to the insurer." | Same, §6A |
| Claim file documentation | "Detailed documentation shall be contained in each claim file in order to permit reconstruction of the insurer's activities relative to each claim." / "Each relevant document within the claim file shall be noted as to date received, date processed or date mailed." | Same, §4B and §4C |
| California acknowledgement | "Upon receiving notice of claim, every insurer shall immediately, but in no event more than fifteen (15) calendar days later, do the following…: (1) acknowledge receipt of such notice…" | 10 CCR 2695.5(e). https://www.law.cornell.edu/regulations/california/10-CCR-2695.5 |
| California forms and proof of claim | "(2) provide to the claimant necessary forms, instructions, and reasonable assistance, including but not limited to, specifying the information the claimant must provide for proof of claim" | Same, (e)(2) |
| Texas acknowledgement and requests | "Not later than the 15th day or, if the insurer is an eligible surplus lines insurer, the 30th business day after the date an insurer receives notice of a claim, the insurer shall: (1) acknowledge receipt of the claim; (2) commence any investigation of the claim; and (3) request from the claimant all items, statements, and forms that the insurer reasonably believes, at that time, will be required from the claimant." | Tex. Ins. Code §542.055(a). https://texas.public.law/statutes/tex._ins._code_section_542.055 (the official statutes.capitol.texas.gov did not connect) |
| Data security measures | "(a) Place access controls on Information Systems, including controls to authenticate and permit access only to Authorized Individuals…"; "(d) Protect by encryption or other appropriate means, all Nonpublic Information while being transmitted over an external network and all Nonpublic Information stored on a laptop computer or other portable computing or storage device or media"; "(i) Include audit trails within the Information Security Program designed to detect and respond to Cybersecurity Events…"; "(k) Develop, implement, and maintain procedures for the secure disposal of Nonpublic Information in any format." | NAIC Model Law 668, §4D(2). https://content.naic.org/sites/default/files/model-law-668.pdf |
| Third-party providers | "(1) A Licensee shall exercise due diligence in selecting its Third-Party Service Provider; and (2) A Licensee shall require a Third-Party Service Provider to implement appropriate administrative, technical, and physical measures…" | Same, §4F |
| 72-hour notice | "Each Licensee shall notify the Commissioner as promptly as possible but in no event later than 72 hours from a determination that a Cybersecurity Event has occurred when either of the following criteria has been met" | Same, §6 |
| AI decisions | "Decisions subject to regulatory oversight that are made by Insurers using AI Systems must comply with the legal and regulatory standards that apply to those decisions, including unfair trade practice laws." | NAIC Model Bulletin, adopted December 4, 2023. https://content.naic.org/sites/default/files/inline-files/2023-12-4%20Model%20Bulletin_Adopted_0.pdf |
| AIS program | "…expected to develop, implement, and maintain a written program (an "AIS Program") for the responsible use of AI Systems that make, or support decisions related to regulated insurance practices." | Same |
| Guidewire FNOL | "The entire process always consists of at least two Cloud API calls to ClaimCenter: A POST /claims that creates a draft claim A POST /submit that submits the claim and promotes it to being open." / "These rules can segment the claim, assign the claim, and create and assign activities for the claim." / "You cannot create a claim without a policy" | https://docs.guidewire.com/cloud/is/202603/cloudapibf/cloudAPI/ClaimCenter/fnol/executing-fnol/c_the-FNOL-process-in-Cloud-API.html |
| Guidewire duplicates | "Cloud API assumes the transaction has already been committed, and the call is rejected." / "Duplicate requests do not return identical responses. The first request will succeed, but subsequent requests will fail. It is the responsibility of the caller application to decide how or if to handle this situation." | https://docs.guidewire.com/cloud/cc/202511/cloudapibf/cloudAPI/topics/101-Fund/07-request-headers/c_preventing-duplicate-database-transactions.html (the cc/202402 URL now returns 404) |
| ACORD loss notices | "Property Loss Notice ACORD 1 2013/01 Automobile Loss Notice ACORD 2 2013/01 General Liability Notice of Occurrence / Claim ACORD 3 2013/01" | Applied Epic ACORD form list. https://help.appliedsystems.com/Help/Epic/2023.2en-US/Accounts/Policies/ACORD_form_List.htm |
| Extraction confidence | "Some examples are a patient registration form, a tax form, or an insurance claim form." / "A confidence score is a number between 0 and 100 that indicates the probability that a given prediction is correct." / "The application should discard results below that threshold or flag situations as requiring a higher level of human scrutiny." | Amazon Textract best practices. https://docs.aws.amazon.com/textract/latest/dg/textract-best-practices.html |

## Not used

- Vendor statistics: the 10% fraud figure, cycle-time cuts, hours saved, CSAT changes, Box's ROI arithmetic.
- Search-summary claims that were not verified on the page.
- Retired or unreachable pages:
  - ACORD's own forms page (404).
  - The Guidewire cc/202402 FNOL page (404).
  - Snapsheet /claims/ (404).
- No HIPAA, GLBA or state privacy statute is quoted. The post says only that other federal and state privacy and breach rules may apply.

## Fictional

The Ohio carrier, the Dayton policyholder, INT-48213, the dates, the invoice and the routing outcome in the example are made up and labeled "Illustrative example".
