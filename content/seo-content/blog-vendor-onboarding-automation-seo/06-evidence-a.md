# 06 Evidence A: primary-source quotes for vendor onboarding automation

Collected 2026-12-16. Pages were fetched with WebFetch. Three PDFs (OFAC Framework, GAO Green Book, UC Berkeley certificate guide) were fetched as binary and their text was extracted locally with pypdf, so those quotes are taken straight from the document text.

**Quote-length note:** the HTML fetch tool returns verbatim excerpts capped at about 125 characters. Where a sentence was cut, it is marked "(excerpt)" or "...". Do not join two excerpts into one quoted sentence unless this file shows the joined form.

**Labels:**
- VERBATIM: exact wording, safe to quote.
- PARAPHRASE ONLY: do not quote. This means the wording came only from search-result summaries and the page itself was not read.

---

## 1. IRS Form W-9 and backup withholding

### 1a. About Form W-9 (irs.gov)
- URL: https://www.irs.gov/forms-pubs/about-form-w-9
- Last updated: "Page Last Reviewed or Updated: 27-Jun-2026"
- VERBATIM (lead sentence, returned in two parts): "Use Form W-9 to provide your correct Taxpayer Identification Number (TIN) to the person who is required to file" + "an information return with the IRS to report, for example:" (a bulleted list follows).
- Safe to use as: the IRS's own one-line purpose of Form W-9. A payee gives its TIN to a payer who must file an information return. Cite it as written for the payee ("your correct TIN").

### 1b. Instructions for the Requester of Form W-9 (03/2024)
- URL: https://www.irs.gov/instructions/iw9
- Header: "Revised: 03/2024". Footer: "Page Last Reviewed or Updated: 30-Apr-2026"
- VERBATIM: "A properly completed and signed Form W-9 can be relied upon to avoid backup withholding to a payee."
- VERBATIM: "If you don't collect backup withholding from affected payees as required, you may become liable for any uncollected amount."
- VERBATIM (excerpt): "A payor must deduct, withhold, and deposit with IRS 24% of reportable payments" ... "made to that payee until the cause of the backup withholding is remedied." The page lists a payee who "fails to furnish a taxpayer identification number (TIN)" as one cause.
- Not found: the fetched HTML had no "Purpose of Form" section or "Failure to furnish TIN" penalty section. It points to "Purpose of Form on Form W-9". Do not quote a penalty amount from this source.
- Safe to use as: the reason the payer cares. With no valid TIN, backup withholding applies at 24%, and a payer who fails to withhold can be liable for the amount.

### 1c. Backup withholding (irs.gov)
- URL: https://www.irs.gov/businesses/small-businesses-self-employed/backup-withholding
- Last updated: "Page Last Reviewed or Updated: 10-Oct-2026"
- VERBATIM: "There are situations when the payer is required to withhold at the current rate of 24 percent."
- VERBATIM: "This is known as Backup Withholding (BWH) and may be required:"
- VERBATIM (one listed case): "because you failed to provide a correct taxpayer identification number (TIN) to the payer"
- VERBATIM: "This 24 percent tax is taken from any future payments to ensure the IRS receives the tax due on this income."
- Safe to use as: the current rate (24%) and the missing or incorrect TIN trigger. This page does not describe the IRS "B notice" (IRS notifies payer of incorrect TIN), so do not cite it for that.

## 2. IRS TIN Matching
- URL: https://www.irs.gov/tax-professionals/taxpayer-identification-number-tin-matching
- Last updated: "Page Last Reviewed or Updated: 10-Aug-2026"
- VERBATIM (heading "Who can use this service"): "TIN Matching is only for payers and their authorized agents that submit information returns."
- VERBATIM: "Validate TIN and name combinations before submitting an information return."
- VERBATIM: "Payers are added to the database if they filed Forms 1099 within the last 2 years."
- VERBATIM: "Interactive or bulk options are available."
- Not stated on the page: per-request limits (do not quote numbers).
- Safe to use as: TIN Matching is limited to payers and their agents that file information returns. It checks a name and TIN combination. It is not a business-legitimacy check.

## 3. IRS Forms W-8BEN-E and W-8BEN
### 3a. About Form W-8 BEN-E
- URL: https://www.irs.gov/forms-pubs/about-form-w-8-ben-e
- Last updated: "Page Last Reviewed or Updated: 25-Oct-2026"
- VERBATIM: "Form W-8 BEN-E is used by foreign entities to document their status for purposes of chapter 3 and chapter 4" + "as well as other code provisions."
### 3b. About Form W-8 BEN
- URL: https://www.irs.gov/forms-pubs/about-form-w-8-ben
- Last updated: "Page Last Reviewed or Updated: 02-Oct-2026"
- VERBATIM: "Give Form W-8 BEN to the withholding agent or payer if you are a foreign person" + "and you are the beneficial owner of an amount subject to withholding."
- Safe to use as: foreign suppliers give a W-8 form, not a W-9. W-8BEN-E is for entities and W-8BEN is for individuals (foreign persons who are beneficial owners). Do not give tax advice beyond this.

## 4. OFAC sanctions
### 4a. OFAC FAQs (Basic Information on OFAC and Sanctions)
- URL: https://ofac.treasury.gov/faqs/topic/1501
- Date: none recorded.
- FAQ 11 VERBATIM (excerpt): "All U.S. persons must comply with OFAC sanctions, including all U.S. citizens and permanent residents" ... "all individuals and entities within the United States, and all U.S. incorporated entities and their foreign branches."
- FAQ 9 VERBATIM (excerpt): "Blocking immediately imposes an across-the-board prohibition against transfers or dealings of any kind"
- FAQ 91 VERBATIM: "Additionally, U.S. persons are generally prohibited from dealing with the individuals and entities on the SDN List."
- Safe to use as: who must comply, and the general ban on dealing with SDNs. Keep the word "generally".

### 4b. Sanctions List Search tool
- URL: https://sanctionssearch.ofac.treas.gov/
- VERBATIM: "uses approximate string matching to identify possible matches between word or character strings"
- VERBATIM: "Sanctions List Search will detect certain misspellings or other incorrectly entered text"
- VERBATIM: "OFAC does not provide recommendations with regard to the appropriateness of any specific confidence rating."
- VERBATIM: "use of Sanctions List Search is not a substitute for undertaking appropriate due diligence."
- The page also says the tool returns "near, or proximate, matches".
- Safe to use as: the free official tool uses fuzzy matching. Possible matches need human review. A search alone is not due diligence.

### 4c. A Framework for OFAC Compliance Commitments (May 2019)
- URL: https://ofac.treasury.gov/media/16331/download (PDF, 12 pages). The text was extracted locally from the official PDF. Published May 2, 2019 (per OFAC Recent Actions, via search result).
- VERBATIM (p.1, intro): "OFAC strongly encourages organizations subject to U.S. jurisdiction, as well as foreign entities that conduct business in or with the United States, U.S. persons, or using U.S.-origin goods or services, to employ a risk-based approach to sanctions compliance by developing, implementing, and routinely updating a sanctions compliance program (SCP)."
- VERBATIM (p.1): "...each program should be predicated on and incorporate at least five essential components of compliance: (1) management commitment; (2) risk assessment; (3) internal controls; (4) testing and auditing; and (5) training."
- VERBATIM (Risk Assessment section): "While there is no "one-size-fits all" risk assessment, the exercise should generally consist of a holistic review of the organization from top-to-bottom and assess its touchpoints to the outside world."
- VERBATIM (Risk Assessment section): "For example, an organization's SCP may conduct an assessment of the following: (i) customers, supply chain, intermediaries, and counter-parties; (ii) the products and services it offers, ... and (iii) the geographic locations of the organization, as well as its customers, supply chain, intermediaries, and counter-parties."
- VERBATIM (p.4): "The purpose of a risk assessment is to identify inherent risks in order to inform risk-based decisions and controls."
- VERBATIM (Appendix, root cause VI "Sanctions Screening Software or Filter Faults"): "Many organizations conduct screening of their customers, supply chain, intermediaries, counter-parties, commercial and financial documents, and transactions in order to identify OFAC-prohibited locations, parties, or dealings."
- VERBATIM (same section): "...organizations have failed to update their sanctions screening software to incorporate updates to the SDN List or SSI List..."
- VERBATIM (Appendix VII): "One of the fundamental components of an effective OFAC risk assessment and SCP is conducting due diligence on an organization's customers, supply chain, intermediaries, and counter-parties."
- Safe to use as: OFAC's own framing that a sanctions program is risk-based and covers suppliers and the supply chain. It also names stale screening lists as a known failure, which supports re-screening existing vendors after list updates. Note that this is guidance, not a regulation.

## 5. Bank-detail change and vendor impersonation (BEC) verification advice
### 5a. FBI.gov BEC page
- URL: https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise
- FAILED: HTTP 403. Not retried, per the rules. The wording in search summaries ("previously known numbers, not the numbers provided in the e-mail request") is PARAPHRASE ONLY: do not quote.

### 5b. FBI IC3 Public Service Announcement (US substitute)
- URL: https://www.ic3.gov/PSA/2020/PSA200406
- Alert number "I-040620-PSA", dated "April 6, 2020". Title: "Cyber Criminals Conduct Business Email Compromise through Exploitation of Cloud-Based Email Services, Costing US Businesses More Than $2 Billion"
- VERBATIM: "Verify all payment changes and transactions in person or via a known telephone number."
- Safe to use as: the FBI's own advice to confirm payment changes outside email through a known contact. Do not use the dollar figure in the title, because loss statistics are excluded.

### 5c. UK NCSC, Cyber Security Toolkit for Boards (non-US)
- URL: https://www.ncsc.gov.uk/collection/board-toolkit/principle-e-assurance-and-oversight/implementing-effective-cyber-security-measures
- Dates: "Published 30 March 2023; Reviewed 8 April 2025"
- Section: "Defend against someone inside your network", charity case study, "Lessons learned/further actions"
- VERBATIM: "Bank detail for new and updated suppliers to be verified by a phone call"
- VERBATIM: "If making a payment online and bank details don't match, phone and check with the payee that the details are correct"
- Safe to use as: the UK government cyber agency's lesson from a case study: verify new and changed supplier bank details by phone. Describe it as a case-study lesson, not as formal standalone guidance.

### 5d. Australian Cyber Security Centre (cyber.gov.au)
- The HTML page timed out and the PDF returned HTTP 403. Not retried again. Search-summary wording ("call the sender ... Do not use the contact details you have been sent") is PARAPHRASE ONLY: do not quote.

## 6. UK Confirmation of Payee (Pay.UK)
- URL: https://www.wearepay.uk/what-we-do/overlay-services/confirmation-of-payee/faqs/
- Date: none shown (footer "Copyright ©Pay.UK 2026").
- "What is Confirmation of Payee?" VERBATIM: "Confirmation of Payee is an account name checking service designed to help reduce misdirected payments"
- VERBATIM: "provides greater assurance that payments are being sent and collected from the intended account holder"
- "How does Confirmation of Payee work?" VERBATIM (excerpt): a PSP "will be able to check the name, sort code, account number". Secondary reference data and account type are also checked where applicable.
- Outcomes VERBATIM:
  - Match: "If the customer has used the correct account name, they will receive confirmation that the details match"
  - Close match: "If the customer had used a similar name to the account holder"
  - No match: "they will be told that the details do not match"
  - Unavailable: "This occurs when it is not possible to check the name"
- "What payment types are covered...?" VERBATIM: "can be offered to CHAPS, Faster Payments and Bacs payments (debit and credit)"
- "Will payments that are already set up be checked...?" VERBATIM: "Payments to existing recipients and standing orders may not be checked using Confirmation of Payee"
- Limits VERBATIM: "it does not automatically guarantee that a fraudulent payment will be detected". Under "Will Confirmation of Payee stop fraud?": "is not a silver bullet to eradicate fraud"
- Safe to use as: CoP checks the name entered against the account name for UK payments. It is a strong control when vendor bank details are added or changed, but it does not guarantee fraud detection, and existing payees may not be re-checked.

## 7. EU VIES VAT number validation
- European Commission VIES FAQ (https://ec.europa.eu/taxation_customs/vies/faq.html?locale=en) loaded as a JavaScript shell with no text. taxation-customs.ec.europa.eu returned HTTP 403. Not used.
- Alternative official EU page that loaded: **Your Europe (europa.eu)**: https://europa.eu/youreurope/business/taxation/vat/check-vat-number-vies/index_en.htm
- Date: "Last checked: 18/06/2026"
- VERBATIM: "VIES (VAT Information Exchange System) is a search engine (not a database) owned by the European Commission."
- VERBATIM: "The data is retrieved from national VAT databases when a search is made from the VIES tool."
- VERBATIM: "EU VAT information exists (valid) or it doesn't exist (invalid)."
- VERBATIM (an invalid-result reason): "the VAT number has not been activated for intra-EU transactions"
- VERBATIM: "Due to data protection, the national authorities will not supply the name and address corresponding to a VAT number."
- VERBATIM: "The system is sometimes not available due to the need to back-up the national databases."
- VERBATIM: "The European Commission cannot accept responsibility for the accuracy of the information in VIES on the web."
- PARAPHRASE ONLY (Commission VIES FAQ, from search summary only, do not quote): validity can be confirmed only for the current day; a valid number is only one element of evidence for the intra-EU VAT exemption; a consultation number can be kept as proof of the check.
- Safe to use as: VIES returns valid or invalid for an EU VAT number from national databases. It may not show name or address, it can be unavailable, and an invalid result can simply mean the number is not activated for intra-EU trade.

## 8. UK Companies House
### 8a. Searching the Companies House register (GOV.UK)
- URL: https://www.gov.uk/guidance/search-the-companies-house-register
- Date: "Last updated: 9 June 2026"
- VERBATIM ("Disclaimer"): "Companies House cannot take any responsibility for the consequences of errors or omissions."
- VERBATIM: "This may mean that occasional inaccuracies occur which we correct as soon as they are drawn to our attention."
- VERBATIM: "This means a close review of each document during registration is not always possible."
- VERBATIM ("Company accounts"): "When Companies House examines accounts it only makes basic checks on them."
- PARAPHRASE ONLY: the older disclaimer wording "We do not have the statutory power or capability to verify the accuracy of the information that companies send to us" appeared only in search summaries of resources.companieshouse.gov.uk and was not fetched. Do not quote it.

### 8b. Companies House blog, "Then and now: The impact of the ECCT Act on Companies House"
- URL: https://companieshouse.blog.gov.uk/2025/10/08/then-and-now-the-impact-of-the-economic-crime-and-corporate-transparency-act-on-companies-house/
- Date: 8 October 2025
- VERBATIM (excerpt): "We generally accepted documents sent to us and placed them on the public register with limited verification"
- VERBATIM: "We can now query or reject filings if the information provided appears to be incomplete, inaccurate or misleading."
- VERBATIM: "Directors and PSCs will now need to verify their identity"

### 8c. GOV.UK news: "Companies House confirms identity verification rollout from 18 November 2025"
- URL: https://www.gov.uk/government/news/companies-house-confirms-identity-verification-rollout-from-18-november-2025
- Published: "5 August 2025"
- VERBATIM: "from Tuesday 18 November 2025, legal requirements for directors and people with significant control"
- VERBATIM: "new directors will need to verify their identity"; "existing PSCs will need to verify their identity"
- VERBATIM: existing directors must confirm verification "during a 12-month transition period."
- VERBATIM (purpose): "giving more assurance about who is setting up, running and controlling companies in the UK"
- Safe to use as: since 18 Nov 2025, identity verification is being phased in for directors and PSCs, which verifies people's identity. The register still holds filed information, Companies House applies only basic checks to accounts, and it admits occasional inaccuracies. A Companies House record confirms a company is registered. It does not prove that the person emailing you represents it or that its bank details are genuine.

## 9. Certificates of insurance
- Source: UC Berkeley Office of Risk Services, "CERTIFICATE OF INSURANCE GUIDELINES For Suppliers, Independent Contractors, Consultants, and/or Other Service Providers", dated October 2016.
- URL: https://live-magnes-wp.pantheon.berkeley.edu/wp-content/uploads/2021/08/05_UCB_Certificate_Insurance_info.pdf (text extracted from the PDF)
- VERBATIM (the annotated sample certificate reproduces the standard ACORD-style header; the form number is not named in the document): "THIS CERTIFICATE IS ISSUED AS A MATTER OF INFORMATION ONLY AND CONFERS NO RIGHTS UPON THE CERTIFICATE HOLDER. THIS CERTIFICATE DOES NOT AMEND, EXTEND OR ALTER THE COVERAGE AFFORDED BY THE POLICIES BELOW."
- VERBATIM (guidance): "The Policy Effective Date and Policy Expiration Date should cover the entire term of the contract. If the term of work/services goes beyond one or more Policy Expiration Dates, the Insured will have to send you a new Certificate of Insurance showing the coverage has been renewed."
- VERBATIM: "The Insurance Limits should match the limits stated in the contract."
- VERBATIM: "Review the Insured information (top left of form). It should be the same as the name of the supplier."
- Safe to use as: certificate text says it is information only and confers no rights. It supports tracking expiry dates and checking the insured name and limits. Attribute the quote to the sample certificate in UC Berkeley's guide, not to ACORD directly, because ACORD's own text was not fetched. The "October 2016" date is old, so present it as a long-standing standard wording.
- Other university pages (ASU, Liberty) were seen only in search summaries, so they are PARAPHRASE ONLY.

## 10. Segregation of duties: GAO Green Book
- Source: GAO, "Standards for Internal Control in the Federal Government", GAO-25-107721, May 2025. It supersedes GAO-14-704G (Sept 2014) and takes effect beginning FY2026 (per GAO-26-109325 supplement / search).
- URL: https://www.gao.gov/assets/gao-25-107721.pdf (131 pages, text extracted from the PDF)
- Principle 10, "Design Control Activities", para 10.01 VERBATIM: "Management should design control activities to mitigate risks to achieving the entity's objectives to acceptable levels."
- Principle 10, Table 1 common control activity categories (approx. p.66) VERBATIM: "Segregation of duties - Management divides or segregates key duties and responsibilities among different people to reduce the risk of error, misuse, or fraud. This includes separating the responsibilities for authorizing transactions, processing and recording them, reviewing the transactions, and handling any related assets so that no one individual controls all key aspects of a transaction or event."
- Para 10.21 (p.73, "Segregation of Duties") VERBATIM: "Management considers segregation of duties in designing control activities so that incompatible duties are segregated. Where such segregation is not practical, management designs alternative control activities to mitigate the risk."
- Para 10.22 VERBATIM: "Segregation of duties helps prevent fraud, waste, and abuse in the internal control system. Management considers the need to separate control activities related to authority, custody, and accounting of operations to achieve adequate segregation of duties within the entity's business processes. Segregation of duties can mitigate the risk of management override. ... Management mitigates this risk through segregation of duties but cannot absolutely prevent it because of the risk of collusion, where two or more employees act together to commit fraud, waste, or abuse."
- Para 10.23 VERBATIM: "If segregation of duties is not practical within a business process because of limited personnel or other factors, management designs alternative control activities to mitigate the risk of fraud, waste, or abuse in the business process."
- Safe to use as: the authoritative definition of segregation of duties. Whoever creates or changes a vendor record should not also approve it and pay it. Note that it is written for federal entities but widely used as a reference. Include the collusion caveat.

---

## Strongest quotable claims (14)
1. IRS: "Use Form W-9 to provide your correct Taxpayer Identification Number (TIN) to the person who is required to file an information return with the IRS..." (About Form W-9, 27-Jun-2026)
2. IRS: "There are situations when the payer is required to withhold at the current rate of 24 percent." Failing "to provide a correct taxpayer identification number (TIN) to the payer" is a listed trigger. (Backup withholding, 10-Oct-2026)
3. IRS: "If you don't collect backup withholding from affected payees as required, you may become liable for any uncollected amount." (W-9 requester instructions, 03/2024)
4. IRS: "TIN Matching is only for payers and their authorized agents that submit information returns." / "Validate TIN and name combinations before submitting an information return."
5. IRS: "Form W-8 BEN-E is used by foreign entities to document their status for purposes of chapter 3 and chapter 4 as well as other code provisions."
6. OFAC FAQ 91: "U.S. persons are generally prohibited from dealing with the individuals and entities on the SDN List."
7. OFAC Sanctions List Search: "use of Sanctions List Search is not a substitute for undertaking appropriate due diligence."
8. OFAC Framework (2019): a risk assessment may cover "(i) customers, supply chain, intermediaries, and counter-parties..."
9. OFAC Framework: organizations "have failed to update their sanctions screening software to incorporate updates to the SDN List or SSI List..."
10. FBI IC3 (I-040620-PSA): "Verify all payment changes and transactions in person or via a known telephone number."
11. UK NCSC: "Bank detail for new and updated suppliers to be verified by a phone call"
12. Pay.UK: CoP "is an account name checking service designed to help reduce misdirected payments" but "does not automatically guarantee that a fraudulent payment will be detected."
13. Your Europe: "VIES ... is a search engine (not a database)" and "The data is retrieved from national VAT databases."
14. GAO Green Book 10.21/Table 1: segregate duties "so that no one individual controls all key aspects of a transaction or event", with the collusion limit in 10.22.

(Also usable: Companies House "We can now query or reject filings if the information provided appears to be incomplete, inaccurate or misleading" (8 Oct 2025). The certificate header "ISSUED AS A MATTER OF INFORMATION ONLY AND CONFERS NO RIGHTS UPON THE CERTIFICATE HOLDER" (via UC Berkeley guide).)

## Claims the writer must NOT make
- That a TIN Matching "match" proves a vendor is a legitimate, operating or trustworthy business. It checks only a name and TIN combination. It also does not verify bank details or ownership.
- That anyone can use TIN Matching. It is only for payers and their authorized agents that file information returns.
- That a collected W-9 by itself makes a vendor "verified", or that W-9 data is checked by the IRS when collected.
- That a W-9 is the right form for foreign suppliers. They use W-8BEN or W-8BEN-E.
- That an OFAC Sanctions List Search with no hits clears a vendor or satisfies sanctions compliance. OFAC says it is "not a substitute for undertaking appropriate due diligence".
- That OFAC sets a required fuzzy-match threshold. OFAC says it gives no recommendation on confidence ratings.
- That the OFAC Framework is a legal requirement. It is guidance that "strongly encourages" a risk-based program.
- That a certificate of insurance proves coverage is in force or gives the holder rights. It states it "CONFERS NO RIGHTS" and "DOES NOT AMEND, EXTEND OR ALTER THE COVERAGE".
- That OCR or document extraction proves a document (W-9, certificate, bank letter) is authentic. Extraction reads what is on the page and does not authenticate it. No source here says otherwise.
- That Confirmation of Payee stops fraud, works outside UK payments, or re-checks existing payees. Pay.UK says it "is not a silver bullet" and existing payees "may not be checked".
- That a valid VIES result confirms the vendor's name, address or legitimacy. Name and address may not be supplied, and the Commission disclaims accuracy.
- That Companies House verifies the accuracy of everything on the register, or that a listed company is legitimate. Identity verification covers directors' and PSCs' identities only (from 18 Nov 2025, with a 12-month transition).
- That email confirmation of a bank change is adequate. Every source here says to verify outside the email channel using known contact details.
- Any loss statistics (FBI/IC3 dollar figures), which are excluded for this page. Do not reuse the "$2 Billion" figure from the IC3 PSA title.
- Quotes taken from the FBI.gov BEC page, the ACSC page, the EC VIES FAQ, or the older Companies House "do not have the statutory power" disclaimer. These were not fetched and are paraphrase only.

## Source load log
| # | Source | Result |
|---|---|---|
| 1 | irs.gov About W-9, iw9 instructions, backup withholding | Loaded |
| 2 | irs.gov TIN Matching | Loaded |
| 3 | irs.gov About W-8BEN-E, W-8BEN | Loaded |
| 4 | ofac.treasury.gov FAQs, Sanctions List Search, Framework PDF | Loaded (PDF via local text extraction) |
| 5 | fbi.gov BEC page | FAILED 403, not retried |
| 5 | ic3.gov PSA200406 | Loaded (US substitute) |
| 5 | ncsc.gov.uk Board Toolkit | Loaded |
| 5 | cyber.gov.au BEC page / PDF | FAILED (timeout, then 403) |
| 6 | wearepay.uk CoP FAQs | Loaded |
| 7 | ec.europa.eu VIES FAQ | No content (JS app); taxation-customs.ec.europa.eu 403 |
| 7 | europa.eu Your Europe VIES page | Loaded (substitute) |
| 8 | gov.uk search register guidance, GOV.UK news 5 Aug 2025, Companies House blog 8 Oct 2025 | Loaded |
| 9 | UC Berkeley Risk Services COI guide PDF | Loaded (local text extraction); ACORD's own site not fetched |
| 10 | gao.gov GAO-25-107721 PDF | Loaded (local text extraction) |
