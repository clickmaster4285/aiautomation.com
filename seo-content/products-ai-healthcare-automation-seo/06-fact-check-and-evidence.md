# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (25 entries).

## Notes

- CFR text from govinfo 2024 annual edition (ecfr.gov blocked).
- Not stated (blocked or unverified): HHS FAQs on reminders and email, DCB0129/DCB0160, NHS ambient scribe guidance, 1 Oct 2025 GP start date, Texas/Utah/California AI disclosure laws, athenahealth and SimplePractice features, Make/n8n BAA positions.
- Section 1557 rule described "as published in 2024"; current enforcement status not checked.
- GMS contract quoted from the August 2025 version; the 2026/27 version (PRN02537_i) was not read.
- Tebra plan names (Engage, Patient Experience, Billing) not repeated on the page; "on some plans" used.

## Appendix A · Vendor facts
Researched 10 December 2026. All quotes come through WebFetch. The fetch tool caps each quote at about 125 characters, so some long sentences are split into fragments, and each fragment is verbatim.
Legend: [VERBATIM] = exact quote from the page. [PARAPHRASE] = the page says this, but the exact wording was not captured. [UNVERIFIED] = not confirmed on a primary vendor page.

---------------------------------------------------------------------
## 1. US PM/EHR systems

### Tebra (formerly Kareo): best public docs, used as the main US example

**Online booking**: "Online Booking with Practice Growth", Tebra Help Center, updated 06/22/2023
https://helpme.tebra.com/Practice_Growth/Digital_Form/Online_Booking_with_Practice_Growth
- [VERBATIM] "All appointments are considered “requests” until confirmed by your office staff."
- [VERBATIM] patients "receive appointment confirmation and reminders via text/SMS and/or email."
- [PARAPHRASE] Staff confirm by "taking action on the request in your Practice Portal" or through the email notification. Auto-confirmation can be set up through the Customer Success Manager.

**Appointment reminders**: "Appointment Reminder Messages", Tebra Help Center, updated 01/08/2026
https://helpme.tebra.com/Platform/Patient_Communications/Pre-Visit_Messages/Appointment_Reminder_Messages
- [VERBATIM] "Patients receives the appointment reminder via email, text message, and phone call." (the grammar error is on the page)
- [VERBATIM] "the reminder is set to send 4 days before the appointment." [PARAPHRASE] Practices can choose 1 to 6 days. A follow-up for unconfirmed appointments is off by default and can be set to 1 to 3 days.
- [VERBATIM] "Patients are prompted to confirm the appointment in the message."
- [PARAPHRASE] Opt-out: reminders follow the patient's automated communication preferences on the Demographics Profile tab. This page does not describe a patient-side opt-out.
- Opt-out by SMS keyword: [UNVERIFIED, search snippet only, not fetched] Tebra's "Standardized Messaging Opt-Outs FAQs" (https://helpme.tebra.com/Practice_Growth/Text_Messaging/Standardized_Messaging_Opt-Outs_FAQs) says patients reply STOP and START, and that staff cannot resubscribe a patient who opted out because of A2P rules.

**Self-service cancel/reschedule from reminders**: "Configure Patient Appointment Management", Tebra Help Center, updated 05/07/2026
https://helpme.tebra.com/Platform/Practice_Settings/Scheduling_Widget/Configure_Patient_Appointment_Management
- [VERBATIM] "Enable reschedule appointments to allow patients to reschedule their appointments from an appointment reminder."
- [VERBATIM] "By default, patients can reschedule their appointment up to 48 hours before their scheduled appointment." (other options: "24 hours in advance" or "72 hours in advance")
- [VERBATIM] "Available for Engage or Patient Experience subscribers."
- [VERBATIM] "This feature is not available for Group Appointments"

**Insurance eligibility**: "Check Patient Insurance Eligibility", Tebra Help Center, updated 12/24/2025
https://helpme.tebra.com/Platform/Dashboard/Check_Patient_Insurance_Eligibility
- [VERBATIM] "Real-time insurance eligibility checks enable the practice to confirm a patient has valid insurance coverage"
- [VERBATIM] "Best practice is to check eligibility 1–3 days before the patient appointment."
- [VERBATIM] "Verified patient eligibility displays with a green icon and the date eligibility was checked."
- [VERBATIM] "Available for Billing subscribers."
- [PARAPHRASE] The page does not describe automatic batch checks. Checks are run by staff.

**AI notes and staff review**: "Release Notes May 2026", Tebra Help Center, updated 05/20/2026
https://helpme.tebra.com/Tebra_Release_Notes/Release_Notes/Release_Notes_May_2026
- [VERBATIM] "Custom AI Notes extends Tebra’s AI Note Assist to work with any note type in your practice"
- [VERBATIM] "The provider can review, edit applicable sections, and add note sections"
- [VERBATIM] base AI instructions "prohibit creating structure or content that is not supported by the transcript"
- [VERBATIM] "Patients can cancel or reschedule appointments directly from SMS or email appointment reminders"
- [VERBATIM] "The practice can review the tentative appointment to confirm the request"
- [VERBATIM] AI review replies: "Edit the response, if necessary."

**AI inbox (message tagging)**: "AI Message Tagging FAQs", Tebra Help Center, updated 06/10/2026
https://helpme.tebra.com/Platform/Practice_Settings/AI_Messaging/AI_Message_Tagging_FAQs
- [VERBATIM] "The messages are tagged by the AI as the messages are coming in."
- [VERBATIM] "Messages can only have up to three tags per conversation."
- [VERBATIM] "Standard tags cannot be customized at this time."
- [PARAPHRASE] The page does not say that the AI replies to patients. Staff can add or remove tags by hand.

**Waitlist**: no Tebra waitlist article was found in the Platform help index.

### Jane App: waitlist example
"Setting Up Your Wait List Notifications", Jane App guide, no updated date shown (© 2026)
https://jane.app/guide/setting-up-your-wait-list-notifications
- [VERBATIM] "the Wait List Notifications feature is only available on the Thrive Plan" (also the Legacy Base and Legacy Insurance plans)
- [VERBATIM] Jane will "hold cancelled, deleted, no showed or moved appointment spots" for matching wait-listed clients
- [VERBATIM] Jane will "hold a spot exclusively for Wait List clients" during the Exclusive Access period
- [VERBATIM] "If the appointment starts in less than 24 hours, Jane gives you 15 minutes of admin buffer time." (2 hours if the appointment is more than 24 hours away [PARAPHRASE])
- [VERBATIM] "SMS availability varies by region and is offered in select locations."
- [PARAPHRASE] Email notifications are on by default for clients. SMS is added client by client.
- [UNVERIFIED] Jane's group/class waitlist exclusion and reminder channels appeared in search snippets only.

### athenahealth (athenaOne): the site blocked automated fetches (HTTP 403)
- 403 on https://www.athenahealth.com/developer-portal, https://www.athenahealth.com/resources/blog/work-inside-simple-patient-requests and https://docs.athenahealth.com/api/guides/base-fhir-urls. No further athenahealth pages were tried.
- [UNVERIFIED, search snippets only] Ambient notes: the clinician "reviews, edits, and signs". An AI patient assistant escalates emergencies. Virtual front-desk voice is described as "on the way" and designed to "escalate more complex ones to staff". "over 800 API endpoints". FHIR R4 production base https://api.platform.athenahealth.com/fhir/r4. None of this was verified on a fetched page, so do not publish it without checking.

### SimplePractice: blocked
- https://support.simplepractice.com/... returned HTTP 403. No retry, no workaround.

### DrChrono, eClinicalWorks: not researched (time). No facts.

---------------------------------------------------------------------
## 2. UK

### Accurx
**Self-Book**: "Self-Book: An overview of how to send booking links to patients", Accurx Support, dated September 15, 2026
https://support.accurx.com/en/articles/768769-self-book-an-overview-of-how-to-send-booking-links-to-patients
- [VERBATIM] "Self-Book aims to save the healthcare team's time by reducing the manual steps involved"
- [VERBATIM] "Invited patients will be able to choose a time slot and day that they are available"
- [VERBATIM] "Patients are automatically booked into one of the chosen appointment slots in EMIS, SystmOne or Vision."
- [VERBATIM] on availability windows under 7 days: "the link expiry timeframe will also reduce to match."

**Patient Triage / total triage**: "Patient Triage: Total Triage", Accurx Support, dated August 27, 2026
https://support.accurx.com/en/articles/768550-patient-triage-total-triage
- [VERBATIM] "Patient Triage is Accurx’s online consultation tool."
- [VERBATIM] "Total triage is a General Practice workflow where every patient contacting a practice first provides some information"
- [VERBATIM] "Using Reception Flow, you can create Patient Triage requests on behalf of your patients"

**Patient Triage form content and AI**: "Patient Triage: What information do patients submit?", Accurx Support, dated October 30, 2026
https://support.accurx.com/en/articles/4246197-patient-triage-what-information-do-patients-submit
- [VERBATIM] "Patients must declare that they have no 'red flag' medical symptoms before they can continue."
- [VERBATIM] "There are separate emergency warning signs for Adults and Children."
- [VERBATIM] "For admin or routine care requests, patients are asked to select a type."
- [VERBATIM] "If your practice has Smart Triage Questions switched on," / "patients describing a health problem may also answer a short set of AI-generated follow-up questions before they submit."
- [VERBATIM] "Their answers come into your inbox alongside the rest of the request."
- [PARAPHRASE] The page does not mention staff review of AI output. The request goes to the inbox and is handled by staff.

### EMIS / TPP SystmOne online booking
- No public vendor doc was fetched. The Accurx quote above confirms that Self-Book writes into EMIS, SystmOne or Vision.

### NHS England / DHSC: online consultation in core hours
- NHS England long-read pages came back empty: https://www.england.nhs.uk/long-read/changes-to-the-gp-contract-in-2025-26/, https://www.england.nhs.uk/long-read/online-consultations-frequently-asked-questions/ and https://www.england.nhs.uk/long-read/assessment-of-general-practice-compliance-1-october-contractual-changes/. These pages may load content with JavaScript, so nothing was quoted from them.
- **GOV.UK press release** (primary government source): "Almost every GP now offers online access for patients", DHSC / NHS England on GOV.UK, published 3 December 2025
  https://www.gov.uk/government/news/almost-every-gp-now-offers-online-access-for-patients
  - [VERBATIM fragment] "online consultation requests open during work hours (8am to 6.30pm)."
  - [VERBATIM fragment] online consultation tool "switched on for the duration of core hours" (for non-urgent requests under the contract regulations [PARAPHRASE])
  - [PARAPHRASE] 98.7% of practices confirmed compliance. 5,981 of 6,207 practices (96.4%) responded.
- [UNVERIFIED, search snippets only] The requirement started on **1 October 2025**. It covers non-urgent appointment requests, medication queries and admin requests. For 2026/27 the tool must not limit the number of requests. The start date is not stated on the GOV.UK page, so check the NHS England FAQ in a browser before stating it.

---------------------------------------------------------------------
## 3. API / FHIR

**Epic on FHIR**: "Home - Epic on FHIR", Epic
https://fhir.epic.com/
- [VERBATIM] "Epic on FHIR is a free resource for developers who create apps for use by patients and healthcare organizations."
- [VERBATIM] "any health system, hospital, or clinic that uses Epic's comprehensive health record system can connect"

**open.epic**: Open@Epic
https://open.epic.com/
- [VERBATIM] "over 750 no-cost APIs and interfaces"
- [VERBATIM] for "anyone looking to connect a healthcare app or service to providers using Epic software."

**HL7 FHIR Appointment**: "Appointment - FHIR v4.0.1", HL7
https://hl7.org/fhir/R4/appointment.html
- [VERBATIM] "Appointment resources are used to provide information about a planned meeting that may be in the future or past."
- [VERBATIM] "Just because a time is indicated as available doesn't guarantee that an appointment can be made."
- [VERBATIM] slot element: "The slots from the participants' schedules that will be filled by the appointment."

**HL7 FHIR Schedule**: "Schedule", FHIR R4 v4.0.1, HL7
https://hl7.org/fhir/R4/schedule.html
- [VERBATIM] "A container for slots of time that may be available for booking appointments."
- [VERBATIM] "The schedule does not provide any information about actual appointments."

**Tebra / athenahealth API**: athenahealth docs were blocked (see above). The Tebra API was not researched.

---------------------------------------------------------------------
## 4. AI phone / voice front desk

**Tebra AI Voice Assistant**: "AI Voice Assistant FAQs", Tebra Help Center, updated 10/14/2026
https://helpme.tebra.com/Platform/Practice_Settings/AI_Voice_Assistant/AI_Voice_Assistant_FAQs
- [VERBATIM] "Call handling 24/7, when lines are busy, or after hours."
- [VERBATIM] "Book, reschedule, and cancel using real calendar availability."
- [VERBATIM] "Calls will be transferred to your staff using a number you provide, just like a receptionist would."
- [VERBATIM] "If a caller mentions an emergency or urgent situation, the assistant immediately stops and transfers the call to your backup transfer number."
- [VERBATIM] greeting "directs medical emergencies to 911."
- [VERBATIM] "By design, the AI first offers what it can help with when a caller asks for a person, then transfers if they ask again."
- [VERBATIM] "If a caller wants a person immediately, they will have to say so twice."
- [VERBATIM] the front desk receives the transfer and "the front desk phone rings like any other call."
- Cannot do [VERBATIM]: "Route calls to specific departments (all escalations go to one backup transfer line per location)." / "Handle multiple requests on a single call (e.g., booking an appointment and requesting a refill on the same call)." / "Make outbound calls or reminders" / "Answer billing questions or process payments" / "Verify insurance coverage or benefits" / "Provide call recordings or transcripts to practices" / "Screen patients with custom questions"

**athenahealth voice**: [UNVERIFIED] Blocked. Search snippets describe virtual front-desk voice as upcoming, with escalation to staff.

---------------------------------------------------------------------
## 5. Workflow platforms and HIPAA / BAA

**Zapier**: "Data Privacy Overview", Zapier, no date shown
https://zapier.com/legal/data-privacy
- [VERBATIM] "The use of regulated healthcare and medical data including Protected Health Information (PHI) under HIPAA isn't supported" / "on Zapier."
- [VERBATIM] "Zapier also can't sign business associate agreements (BAAs) or equivalent agreements for handling PHI" / "or other similar information."

**Make**: no official trust/legal page found
- https://www.make.com/en/trust-center returned 404.
- [UNVERIFIED, not a legal page] On the Make Community forum (https://community.make.com/t/sign-baa-for-hipaa-compliance/62960, 3 Dec 2024), user "Michaela-Inactive" (role not shown) wrote: "we are currently concentrating on other certificates (such as SOC 2)". The same post says Make has ISO 27001 and is evaluating demand for HIPAA [PARAPHRASE]. Do not state Make's BAA position as fact. Describe it as "Make does not publish a HIPAA/BAA offering".

**n8n**: no official trust/legal page found
- [UNVERIFIED, community forum, not a legal page] "BAA Agreement for N8N cloud", community.n8n.io, 19 Jan 2026, poster "achamm" (staff voice, role not shown)
  https://community.n8n.io/t/baa-agreement-for-n8n-cloud/219805
  "Currently, n8n does not offer a Business Associate Agreement (BAA) for HIPAA compliance."

**Microsoft Power Automate**: "Health Insurance Portability and Accountability Act (HIPAA) & HITECH Act - Microsoft Compliance", Microsoft Learn, updated 2026-09-11
https://learn.microsoft.com/en-us/compliance/regulatory/offering-hipaa-hitech
- [VERBATIM] "Microsoft enters into Business Associate Agreements with its covered entity and business associate customers."
- [VERBATIM] in-scope list: "Power Automate cloud service either as a standalone service or as included in an Office 365 or Dynamics 365 branded plan or suite"
- [VERBATIM] "The Microsoft HIPAA Business Associate Agreement ... is available through the Microsoft Online Services Data Protection Addendum by default to all customers who are covered entities or business associates under HIPAA."
- [VERBATIM] "However, using Microsoft services doesn't on its own achieve HIPAA compliance."
- [UNVERIFIED] Power Automate Desktop is reportedly not listed in scope (Microsoft Q&A forum only).

**OpenAI**: "Getting a Business Associate Agreement for the OpenAI API", OpenAI Help Center, date not shown
https://help.openai.com/en/articles/8660679-how-can-i-get-a-business-associate-agreement-baa-with-openai
- [VERBATIM] "An enterprise agreement is not required to sign a BAA for API services."
- [VERBATIM] "Self-serve enrollment requires an established history of API usage."
- [VERBATIM] "If you still need to request a BAA, email baa@openai.com."
- [VERBATIM] "Accepting a BAA and enabling HIPAA compliance support do not, by themselves, make your application HIPAA compliant."

**Anthropic**: "Business Associate Agreements (BAA) for Commercial Customers", Claude Help Center, date not shown
https://support.claude.com/en/articles/8114513-business-associate-agreements-baa-for-commercial-customers
- [VERBATIM fragment] Anthropic provides a BAA covering "our HIPAA-ready services" [PARAPHRASE: for example the first-party API, Claude in Microsoft Foundry, or Enterprise plans. It applies only to the organization that accepted it and excludes some features such as Claude Console, Cowork in the cloud and beta features. Enterprise Primary Owners accept it under "Data and privacy". API customers sign and then contact their Anthropic contact or Sales.]
- Note: Anthropic's Commercial Terms (https://www.anthropic.com/legal/commercial-terms, effective Jun 17, 2025) do not mention HIPAA or BAAs.

**Google Cloud**: HIPAA compliance on Google Cloud, Google Cloud Documentation, last updated 2026-11-11
https://docs.cloud.google.com/docs/security/compliance/hipaa
- [VERBATIM] "Google enters into Business Associate Agreements as necessary under HIPAA."
- [VERBATIM] "ultimately you are responsible for evaluating your own HIPAA compliance."
- [PARAPHRASE] Customers review and accept the BAA through the privacy compliance page. It covers only the listed products.
- https://cloud.google.com/security/compliance/hipaa-compliance gave a truncated page (title only).
- [UNVERIFIED] Vertex AI generative AI coverage was seen only in a search snippet of an Assured Workloads page.

---------------------------------------------------------------------
## Failures / blocks (not retried)
- support.simplepractice.com: 403
- athenahealth.com and docs.athenahealth.com: 403
- england.nhs.uk long-reads: empty content
- make.com/en/trust-center: 404
- cloud.google.com/security/compliance/hipaa-compliance: truncated


## Appendix B · Rules

# Rules for automating medical front-office admin (research date 10 Dec 2026)

Status labels:
- VERIFIED: quote read on the primary source by fetch in this session.
- UNVERIFIED: from a web-search summary of a primary page that could not be fetched. Do not publish as a quote until checked by hand.

## Access log (blocked or failed sources; not retried)
- hhs.gov: HTTP 403 on every page (HIPAA FAQs, BA page, cloud page, online tracking page).
- ecfr.gov: redirects to unblock.federalregister.gov (bot block). CFR text was taken from **govinfo.gov annual CFR, 2024 edition** (official GPO). It shows the rule as of the 2024 edition, not "current" eCFR.
- england.nhs.uk HTML "long-read" and "publication" pages: fetched but came back empty (no content). england.nhs.uk PDFs work.
- digital.nhs.uk (DCB0129/DCB0160 pages): HTTP 403.
- transform.england.nhs.uk: DNS failure.
- capitol.texas.gov and le.utah.gov: connection refused.
- Skipped by instruction: ico.org.uk, americanbar.org, ilga.gov, leginfo.legislature.ca.gov.

---

## 1. HIPAA (US)

### 1a. Minimum necessary, 45 CFR 164.502(b)(1). VERIFIED
> "When using or disclosing protected health information or when requesting protected health information from another covered entity or business associate, a covered entity or business associate must make reasonable efforts to limit protected health information to the minimum necessary to accomplish the intended purpose of the use, disclosure, or request."
- Title: 45 CFR 164.502, Uses and disclosures of protected health information: General rules
- Publisher: U.S. Government Publishing Office (govinfo), Code of Federal Regulations, 2024 edition
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec164-502.xml
- Note: the fetch tool returned this in segments. The joins are as quoted; check the exact wording against the source before publishing.

### 1b. Disclosure to business associates, 45 CFR 164.502(e)(1)(i). VERIFIED
> "A covered entity may disclose protected health information to a business associate and may allow a business associate to create, receive, maintain, or transmit protected health information on its behalf, if the covered entity obtains satisfactory assurance that the business associate will appropriately safeguard the information."
- Same source and URL as 1a.

### 1c. Business associate definition, 45 CFR 160.103. VERIFIED (partial)
> "Except as provided in paragraph (4) of this definition, business associate means, with respect to a covered entity" ... "On behalf of such covered entity or of an organized health care arrangement" ...
> (3)(i) "A Health Information Organization, E-prescribing Gateway, or other person that provides data transmission services" ...
> (3)(iii) "A subcontractor that creates, receives, maintains, or transmits protected health information"
- Title: 45 CFR 160.103, Definitions
- Publisher: GPO govinfo, CFR 2024 edition
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec160-103.xml
- Use: an automation vendor, SaaS or AI provider that handles PHI for a practice is a business associate. It needs a BAA under 164.502(e) and 164.504(e). The 164.504(e) text was not fetched.

### 1d. Treatment / operations use without authorization, 45 CFR 164.506(c)(1). VERIFIED
> "A covered entity may use or disclose protected health information for its own treatment, payment, or health care operations."
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec164-506.xml (GPO, CFR 2024)

### 1e. Confidential communications, 45 CFR 164.522(b)(1)(i). VERIFIED
> "A covered health care provider must permit individuals to request and must accommodate reasonable requests by individuals to receive communications of protected health information from the covered health care provider by alternative means or at alternative locations."
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec164-522.xml (GPO, CFR 2024)
- Use: this is the legal basis for honouring a patient's preference for text or email.

### 1f. HHS FAQ: appointment reminders. UNVERIFIED (hhs.gov 403)
- Search summary of HHS FAQ 198 says: "appointment reminders are considered part of treatment of an individual and, therefore, can be made without an authorization". It also says to limit what is left on answering machines (name, number, what is needed to confirm).
- Title: "May physician's offices or pharmacists leave messages for patients at their homes ... to remind them of appointments ...?"
- Publisher: HHS OCR
- URL: https://www.hhs.gov/hipaa/for-professionals/faq/198/may-health-care-providers-leave-messages/index.html

### 1g. HHS FAQ: email with patients / unencrypted email. UNVERIFIED (hhs.gov 403)
- Search summary of the HHS FAQ says: the Privacy Rule does not prohibit unencrypted email for treatment communications, with reasonable safeguards. If a patient prefers unencrypted email, the provider may warn the patient of the risks and let the patient decide.
- Title: "Does the HIPAA Privacy Rule permit health care providers to use e-mail to discuss health issues and treatment with their patients?"
- URL: https://www.hhs.gov/hipaa/for-professionals/faq/does-hipaa-permit-health-care-providers-to-use-email-to-discuss-health-issues-with-patients/index.html
- Related (UNVERIFIED): right of access guidance. A patient may request PHI by unencrypted email after a brief warning of the risk. https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/access/index.html
- No official HHS FAQ on SMS texting was found. Only an HHS idea-forum post, which is not guidance. Do not cite it.

### 1h. HHS sample BAA provisions page / cloud computing guidance. NOT RETRIEVED (hhs.gov 403)
- https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html
- https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html
- Known content (UNVERIFIED, from memory, not a source): a CSP that creates, receives, maintains or transmits ePHI is a business associate, even if it holds only encrypted data without the key. Verify by hand before use.

## 2. HHS online tracking technologies guidance. UNVERIFIED (hhs.gov 403)
- Title: "Use of Online Tracking Technologies by HIPAA Covered Entities and Business Associates"
- Publisher: HHS OCR
- URL: https://www.hhs.gov/hipaa/for-professionals/privacy/guidance/hipaa-online-tracking/index.html
- Search summary of the current page:
  - On June 20, 2024 the N.D. Tex. (Am. Hosp. Ass'n v. Becerra, No. 4:23-cv-1110) declared unlawful and vacated part of the guidance. The vacated part is guidance that HIPAA is triggered where tracking connects "(1) an individual's IP address with (2) a visit to a[n] [unauthenticated public webpage] addressing specific health conditions or healthcare providers."
  - HHS says it is "evaluating its next steps".
  - The rest of the guidance stands. Tracking on user-authenticated pages (patient portals, booking flows behind login) must only use or disclose PHI in line with the Privacy Rule, which in practice means a BAA with the tracking vendor or no PHI sent.
- Safe copy line: "Trackers on logged-in patient pages are still covered by HIPAA. The 2024 court ruling only narrowed the guidance for public, unauthenticated pages."

## 3. US AI / decision-support rules

### 3a. Section 1557 rule, 45 CFR 92.210 (nondiscrimination in patient care decision support tools). VERIFIED
- (a) "A covered entity must not discriminate on the basis of race, color, national origin, sex, age, or disability in its health programs or activities through the use of patient care decision support tools." The text after "disability" was paraphrased by the tool, so verify the exact tail before publishing.
- (b) "A covered entity has an ongoing duty to make reasonable efforts to identify uses of patient care decision support tools" in its health programs or activities that use input variables or factors measuring race, color, national origin, sex, age, or disability.
- (c) For each identified tool it must "make reasonable efforts to mitigate the risk of discrimination resulting from the tool's use".
- Definition, 45 CFR 92.4. VERIFIED: "Patient care decision support tool" means "any automated or non-automated tool, mechanism, method, technology, or combination thereof used by a covered entity to support clinical decision-making in its health programs or activities."
- Dates, 45 CFR 92.1(b). VERIFIED: "The regulations in this part are effective beginning July 5, 2024, unless otherwise provided in the following schedule:". The schedule gives 92.210(b) and (c) "Within 300 days of July 5, 2024". That works out to 1 May 2025, which is our calculation, not the CFR's words.
- URLs (GPO, CFR 2024 ed.):
  - https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol1/xml/CFR-2024-title45-vol1-sec92-210.xml
  - https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol1/xml/CFR-2024-title45-vol1-sec92-4.xml
  - https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol1/xml/CFR-2024-title45-vol1-sec92-1.xml
- Relevance: this covers clinical decision-making tools. Pure front-office admin (reminders, scheduling) is not clinical decision support. AI triage or symptom routing could fall within it.
- Caveat (UNVERIFIED): parts of the 2024 Section 1557 rule have been subject to litigation and stays (mostly the gender-identity provisions). The current enforcement status of 92.210 was not checked.

### 3b. ONC HTI-1 (certified health IT, decision support interventions)
- 45 CFR 170.102. VERIFIED (GPO CFR 2024 ed.): "Predictive Decision Support Intervention or Predictive DSI" means "technology that supports decision-making based on algorithms or models that derive relationships from training data and then produces an output that results in prediction, classification, recommendation, evaluation, or analysis."
  - URL: https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec170-102.xml
- ONC HTI-1 overview page. VERIFIED: the rule "Establishes first of its kind transparency requirements for the artificial intelligence (AI)" and other predictive algorithms in certified health IT, so that users can "access a consistent, baseline set of information about the algorithms they use."
  - Title: "Health Data, Technology, and Interoperability: Certification Program Updates, Algorithm Transparency, and Information Sharing (HTI-1) Final Rule"
  - Publisher: ASTP/ONC (HHS), healthit.gov. Last Updated: November 7, 2025
  - URL: https://www.healthit.gov/topic/laws-regulation-and-policy/health-data-technology-and-interoperability-certification-program
- UNVERIFIED: the DSI certification criterion is 45 CFR 170.315(b)(11), with a compliance date of 31 Dec 2024 for developers. A later ONC deregulatory proposal (HTI-5, around late 2025) may propose cutting the DSI source-attribute requirements. Status not checked.
- Relevance: HTI-1 binds certified EHR developers, not practices or automation vendors.

## 4. UK

### 4a. UK GDPR Article 9 (special category, health data). VERIFIED
- 9(1): "Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person's sex life or sexual orientation shall be prohibited."
- 9(2)(h): "processing is necessary for the purposes of preventive or occupational medicine, for the assessment of the working capacity of the employee, medical diagnosis, the provision of health or social care or treatment or the management of health or social care systems and services on the basis of domestic law or pursuant to contract with a health professional and subject to the conditions and safeguards referred to in paragraph 3;"
- Title: Regulation (EU) 2016/679 (UK GDPR), Article 9
- Publisher: legislation.gov.uk (The National Archives). Latest available (revised) version. The newest point-in-time version listed is 05/02/2026.
- URL: https://www.legislation.gov.uk/eur/2016/679/article/9
- Note: the fetch tool returned this in segments, joined here.

### 4b. NHS GP contract (GMS) 2025/26: online consultation tool, online booking, record access. VERIFIED
- Source: Standard General Medical Services Contract, NHS England, publication reference PRN02054_i, Version 1.0. "First published: 21 August 20205" is a typo in the source for 2025. Prepared by Hill Dickinson on behalf of NHS England.
- URL: https://www.england.nhs.uk/wp-content/uploads/2025/08/PRN02054i-standard-general-medical-services-contract-august-2025.pdf
- Clause 7.5.1: "The Contractor must take steps to ensure that all of the following means of contacting the Contractor are available for patients throughout core hours: (a) by attending the Contractor's practice premises; (b) by telephone; and (c) through the practice's online consultation tool ..."
- Core hours (definitions): "the period beginning at 8.00am and ending at 6.30pm on any day from Monday to Friday except Good Friday, Christmas Day or bank holidays"
- 16.5ZD.1: "A Contractor must offer and promote an online consultation tool to its registered patients."
- 16.5ZD.2: an online consultation tool is an online facility through which a patient "may, in writing in electronic form, seek advice or information related to the patient's health or make a clinical or administrative request" and "which does not require the response to be given by the Contractor in real time."
- 16.5ZE (secure electronic communications): the contractor must "offer and promote to its registered patients a relevant electronic communication method".
- 16.5.1(a): the contractor must offer the facility to "book, view, amend, cancel and print appointments online".
- 16.5ZA.1(a): provide online access to information entered on the record on or after the relevant date (the "prospective medical record").
- UNVERIFIED (from search summary; england.nhs.uk long-read returned empty): the core-hours online consultation requirement applies from 1 October 2025, and the tool must at least cover non-urgent appointment requests, medication queries and admin requests, with safeguards against urgent requests. Page: "Changes to the GP Contract in 2025/26", https://www.england.nhs.uk/long-read/changes-to-the-gp-contract-in-2025-26/
- Note: a 2026/27 GMS contract exists (PRN02537_i, July 2026, https://www.england.nhs.uk/wp-content/uploads/2026/07/PRN02537i-standard-general-medical-services-contract-26-27.pdf). It was not read. Check it before quoting "current" contract terms.

### 4c. DCB0129 / DCB0160 clinical risk management. UNVERIFIED (digital.nhs.uk 403; england.nhs.uk pages empty)
- From the search summary of NHS England's "Digital clinical safety assurance" page (https://www.england.nhs.uk/long-read/digital-clinical-safety-assurance/) and "National review of clinical risk management standards DCB0129 and DCB0160: supporting information" (https://www.england.nhs.uk/long-read/national-review-of-clinical-risk-management-standardsdcb0129-and-dcb0160-supporting-information/):
  - DCB0129 applies to manufacturers of health IT systems. DCB0160 applies to health and care organisations that deploy and use them. Both are mandatory information standards under section 250 of the Health and Social Care Act 2012.
  - Both need a named Clinical Safety Officer, who must be a suitably qualified, registered clinician. They also need a clinical risk management process, a hazard log and a clinical safety case report before go-live.
  - Current versions are DCB0129 v4.2 and DCB0160 v3.2 (2018). NHS England ran a national review in 2025 that flagged AI governance as a gap. The outcome had not been published per the search results.
- Standards pages (403, not read):
  - https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0129-clinical-risk-management-its-application-in-the-manufacture-of-health-it-systems
  - https://digital.nhs.uk/data-and-information/information-standards/governance/latest-activity/standards-and-collections/dcb0160-clinical-risk-management-its-application-in-the-deployment-and-use-of-health-it-systems

### 4d. NHS England guidance on AI-enabled ambient scribing / AVT. UNVERIFIED (page returned empty)
- Title: "Guidance on the use of AI-enabled ambient scribing products in health and care settings"
- Publisher: NHS England. First published April 2025; now on a second version per the search summary.
- URL: https://www.england.nhs.uk/long-read/guidance-on-the-use-of-ai-enabled-ambient-scribing-products-in-health-and-care-settings/
- Key requirements per the search summary (verify before quoting):
  - Comply with DCB0129 (supplier) and DCB0160 (deployer). Complete a DPIA.
  - Patients must be told at the start of a session that a scribe is in use and be able to object.
  - Clinicians must review every output before it enters the record.
  - Suppliers should be on the NHS England AVT supplier registry. Pilots are limited to 4 months and must not bypass compliance.
  - Accuracy can vary with accents, dialects and speech disorders.
- Related (UNVERIFIED): "Medical device regulation for ambient voice technology products", https://www.england.nhs.uk/long-read/medical-device-regulation-for-ambient-voice-technology-products/. Per the summary, the MHRA position is that AVT used only to transcribe or summarise is not a medical device. AVT that supports diagnosis or treatment remains regulated.

## 5. FDA: administrative software is not a device. VERIFIED
- Statute as quoted by FDA. FD&C Act 520(o)(1)(A), added by 21st Century Cures Act section 3060: the device definition "shall not include a software function that is intended for administrative support of a health care facility, including the processing and maintenance of financial records, claims or billing information, appointment schedules, business analytics, information about patient populations, admissions, practice and inventory management, analysis of historical claims data to predict future utilization or cost-effectiveness, determination of health benefit eligibility, population health management, and laboratory workflow."
- Title: "Step 2: Is the Software Function Intended For Administrative Support of a Health Care Facility?"
- Publisher: FDA, Digital Health Center of Excellence (Digital Health Policy Navigator). Content current as of 09/27/2022.
- URL: https://www.fda.gov/medical-devices/digital-health-center-excellence/step-2-software-function-intended-administrative-support-health-care-facility
- Related. VERIFIED: FDA "Clinical Decision Support Software: Guidance for Industry and Food and Drug Administration Staff" is dated January 2026, content current as of 01/29/2026. It covers the 520(o)(1)(E) Non-Device CDS criteria, not admin software. https://www.fda.gov/regulatory-information/search-fda-guidance-documents/clinical-decision-support-software
- Related, not read: "Changes to Existing Medical Software Policies Resulting from Section 3060 of the 21st Century Cures Act" (2019), PDF at https://www.fda.gov/media/109622/download
- Use: scheduling, reminders and billing automation fall in the 520(o)(1)(A) exclusion. AI that triages symptoms or suggests clinical actions may not, and must be assessed under the CDS criteria.

## 6. US state laws on AI disclosure in patient communications. NOT VERIFIED
- Texas (capitol.texas.gov refused connection). Candidates to check by hand:
  - HB 149 (89th Leg., 2025, Texas Responsible AI Governance Act), with health care AI disclosure. Believed effective 1 Jan 2026.
  - SB 1188 (2025), covering practitioner use of AI and disclosure to patients.
- Utah (le.utah.gov refused connection). Candidate: Utah Code 13-72 (AI Policy Act, SB 149 2024, amended 2025 by SB 226). It requires regulated occupations, including licensed health care, to disclose generative AI use. As amended, disclosure is limited to "high-risk" interactions.
- California AB 3030 (2024): requires a disclaimer on GenAI-written patient clinical communications unless a licensed provider reviews them. Skipped because leginfo is blocked by instruction.
- All of the above are from memory or background only. Do not publish any of them until checked on the official legislature site.
