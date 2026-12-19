# Security questionnaire article: primary-source fact sheet

Compiled 19 Dec 2026. Every quote comes from a page opened through WebFetch, or from a PDF that was downloaded and then extracted with pdftotext. Search-engine snippets are never counted as verification. Some quotes went through WebFetch's summariser, so check exact wording again before quoting at length.

Status key: VERIFIED = opened a primary page that says it. PARTIAL = part of the fact verified, or the only source is secondary or dated. NOT VERIFIED = the primary source could not be opened.

---

## 1. CSA CAIQ v4 / v4.1 and STAR Level 1

- https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4-1 (released 01/27/2026)
  - "offers an industry-accepted way to document what security controls exist in IaaS, PaaS, and SaaS services"
  - questions help ascertain "compliance to the Cloud Controls Matrix (CCM)"
  - "The STAR Level 1: Security Questionnaire (CAIQ v4.1) is what individuals will need to use to submit to the STAR Registry."
- https://cloudsecurityalliance.org/artifacts/star-level-1-security-questionnaire-caiq-v4 (page date 01/27/2026)
  - "a set of Yes/No questions a cloud consumer and cloud auditor may wish to ask"
  - the page says it "includes all the necessary features of CAIQ v4.1"
- https://cloudsecurityalliance.org/artifacts/cloud-controls-matrix-v4-1 (01/27/2026)
  - CCM v4.1: "207 controls across 17 security domains"
  - CAIQ "provides a set of "yes/no" questions to assess security controls"
- https://cloudsecurityalliance.org/star/
  - Level 1: "Self-assessment. Submit the CAIQ directly, or submit it through Valid-AI-ted for automated scoring and a Valid-AI-ted badge."
  - Level 2: "Third-party audit." "Certification (ISO/IEC 27001), Attestation (SOC 2), or C-STAR ... each combined with a CAIQ submission."
- https://cloudsecurityalliance.org/blog/2021/06/07/caiq-v4-released-changes-from-v3-1-to-v4 (published 06/07/2021)
  - "the number of questions 261 (compared to the 310 of the V3.1)"

Status:
- VERIFIED: what CAIQ is, the Yes/No format, the link to CCM, STAR Level 1 being a self-assessment, and CCM v4.1 having 207 controls in 17 domains.
- PARTIAL: the question count. 261 is the 2021 v4.0 figure. No opened page gives a v4.1 count.
- NOT VERIFIED: the spreadsheet format. None of the opened pages says "spreadsheet" or "xlsx". A search snippet mentioned "the spreadsheet that contains both the CAIQ and CCM", but I did not open a page that says it.

Safe wording: "CSA's CAIQ is a set of yes/no questions tied to the Cloud Controls Matrix (207 controls across 17 domains in CCM v4.1). Submitting a CAIQ to the STAR Registry is a STAR Level 1 self-assessment." Leave out a question count, or write "261 questions in the v4.0 release (2021)".

---

## 2. Shared Assessments SIG

- https://sharedassessments.org/about-sig/ (no page date; footer © 2026)
  - "standardizes the initial assessment of vendors and other third parties"; "functions as a questionnaire management tool"
  - Lite: "designed to provide a broad, but high-level understanding" (126 risk control questions)
  - Core: "designed to assess third parties that store or manage highly sensitive or regulated information" (855 risk control questions)
  - "not free to download and requires agreement with terms and conditions"; "freely available to all members of Shared Assessments in good standing"; also available by annual subscription
  - "span 19 risk domains"; refers to "The 2023 Standardized Information Gathering (SIG) Questionnaire"; "updated at least annually"
- These pages were blocked by a Microsoft Entra sign-in wall and could not be read: /sig/, /sig-faq/, /sig-ev/, /blog/2025-sig/.

Status:
- VERIFIED from about-sig: what the SIG is, Lite vs Core, and that it is licensed or member-only.
- PARTIAL: the domain count and the question counts. The opened page describes the 2023 edition (19 domains). Search snippets say the 2025 edition has 21 domains and SIG Lite has 128 questions, but I could not open those pages. The figures change between editions.

Safe wording: "The SIG from Shared Assessments is a licensed questionnaire (free to members, otherwise by subscription). It comes in a high-level Lite version and a more detailed Core version for third parties that handle sensitive or regulated data, and it is updated at least once a year." Leave out the domain and question counts.

---

## 3. EDUCAUSE HECVAT

- https://www.educause.edu/hecvat, https://www.educause.edu/higher-education-community-vendor-assessment-toolkit, the FAQ subpage, and https://er.educause.edu/articles/2025/2/hecvat-4-better-than-ever all returned HTTP 403.
- Search snippets only, not opened: "Current version: 4.1.6"; HECVAT 4 launched in early 2025; the separate Full, Lite and On-Prem versions were combined into one workbook; questions marked with an asterisk give a "lite" review; privacy and AI questions were added.

Status: NOT VERIFIED. No EDUCAUSE page could be opened.

Safe wording, if the article uses it at all: "EDUCAUSE's HECVAT is a vendor assessment toolkit that higher-education institutions use." Do not give a version number or a Lite/Full structure unless someone opens educause.edu in a browser first.

---

## 4. AICPA SOC 2 / SOC 3

- https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-3
  - SOC 3 reports are "considered general use reports and can be freely distributed"; they "do not provide the same level of detail" as SOC 2
- https://www.aicpa-cima.com/cpe-learning/publication/soc-2-reporting-on-an-examination-of-controls-at-a-service-organization-relevant-to-security-availability-processing-integrity-confidentiality-or-privacy
  - "customers and business partners often request a SOC 2 report from the service organization."
- https://www.aicpa-cima.com/resources/download/illustrative-service-auditors-soc-2-r-type-2-report (page date 20 Sep 2022)
  - the illustrative "SOC 2® type 2 examination meets the reporting requirements of SSAE-21". The PDF itself was not opened.
- https://www.journalofaccountancy.com/newsletters/2016/jun/3-face-of-soc.html (AICPA's Journal of Accountancy, 13 Jun 2016, archived, may be out of date)
  - SOC 2 is "Similar to SOC 1 in that a type 1 or type 2 report is available"
  - In the SOC 1 section, type 1 covers design "as of a specified date" and type 2 covers operating effectiveness "throughout a specified period"
  - Use of a SOC 2 report "generally" is restricted
  - SOC 3: "The use and distribution of the report is NOT restricted."
- The AICPA SOC 2/SOC 3 FAQ (https://www.aicpa-cima.com/resources/article/read-the-latest-faqs-for-soc-2-r-and-soc-3-r-examinations) requires a login.

Status:
- VERIFIED: SOC 3 is general use and can be freely distributed, and customers request SOC 2 reports.
- PARTIAL: Type 1 being a point in time and Type 2 a period, and SOC 2 being restricted use. The only source is an archived 2016 AICPA journal article, and its date wording appears in the SOC 1 section. No opened page mentions NDAs.

Safe wording: "A SOC 3 report is general use and can be shared freely. A SOC 2 report has more detail, and its use is generally restricted, so companies usually share it with specific customers instead of publishing it. A Type 1 report looks at control design as of a date. A Type 2 report also tests whether controls operated effectively over a period." Do not say NDAs are required. Say "often shared under NDA" only as common practice, without a citation.

---

## 5. ISO/IEC 27001 (scope, SoA, 3-year cycle)

- iso.org (/standard/27001, /isoiec-27001-information-security.html, and the OBP preview) all returned HTTP 403. I found no reachable source for IAF or ISO/IEC 17021-1.
- Secondary source: https://cloudsecurityalliance.org/blog/2025/08/21/a-breakdown-of-the-iso-27001-certification-process (Jenelle Tamura, Schellman; published by CSA 08/21/2025)
  - The SoA is "a statement of applicability that notes which of the control activities within Annex A" apply
  - "Your ISO 27001 certification is valid for 3 years."
  - The auditor "must return on an annual basis during the two calendar years following certification"

Status: PARTIAL. The facts are confirmed only by a certification-body practitioner article republished by CSA. No iso.org, ISO/IEC 17021-1 or IAF text was opened.

Safe wording: "An ISO/IEC 27001 certificate applies to a defined scope. The Statement of Applicability records which Annex A controls the organisation applies. Certification usually runs on a three-year cycle with annual surveillance audits." Cite the CSA/Schellman article if a link is needed. Do not quote clause text.

---

## 6. OWASP Top 10 for LLM Applications 2025

- https://genai.owasp.org/llmrisk/llm01-prompt-injection/
  - "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways."
  - "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."
- https://genai.owasp.org/llmrisk/llm092025-misinformation/
  - "Misinformation occurs when LLMs produce false or misleading information that appears credible."
  - Hallucination: the model "generates content that seems accurate but is fabricated"
  - "Overreliance occurs when users place excessive trust in LLM-generated content, failing to verify its accuracy."

Status: VERIFIED.

Safe wording: "OWASP lists prompt injection as LLM01:2025, including indirect injection through files the model reads, such as an uploaded questionnaire. It lists misinformation as LLM09:2025, which covers hallucination and overreliance on unverified output."

---

## 7. NIST AI 600-1 (Generative AI Profile, July 2024)

- https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (cover date July 2024; text extracted locally)
  - "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as "hallucinations" or "fabrications") by which users may be misled or deceived."
  - "Human-AI Configuration: Arrangements of or interactions between a human and an AI system which can result in the human inappropriately anthropomorphizing GAI systems or experiencing algorithmic aversion, automation bias, over-reliance, or emotional entanglement with GAI systems."
  - MS-2.5-003: "Review and verify sources and citations in GAI system outputs during pre-deployment risk measurement and ongoing monitoring activities." (tagged Confabulation)
  - MP-2.3-003: "Deploy and document fact-checking techniques to verify the accuracy and veracity of information generated by GAI systems, especially when the information comes from multiple (or unknown) sources."
  - MS-2.5-005: verify "that fine-tuning or retrieval-augmented generation data is grounded."

Status: VERIFIED.

Safe wording: "NIST's Generative AI Profile (AI 600-1) names confabulation, 'confidently stated but erroneous or false content', as a core generative AI risk. It recommends reviewing and verifying the sources and citations in AI output."

---

## 8. Excel data validation (dropdown answers)

- https://support.microsoft.com/en-us/office/apply-data-validation-to-cells-29fecbcc-d1b9-42c1-9d76-eff3ce5f7249
  - "Use data validation to restrict the type of data or the values that users enter into a cell, like a dropdown list."
  - The List option lets users "pick data from the drop-down list"

Status: VERIFIED for how Excel works. PARTIAL for the claim that questionnaires use it, since no source says questionnaires commonly use dropdowns.

Safe wording: "Many questionnaire spreadsheets use Excel data validation to limit answers to a dropdown list, such as Yes / No / N/A. Automation has to write a value the list accepts, not free text." Phrase the questionnaire part as an observation, not a statistic.

---

## 9. FTC / SEC: misrepresenting security

- FTC Prepared Statement, "Data Breach on the Rise", Senate HSGAC, April 2, 2014 (Chairwoman Ramirez): https://www.ftc.gov/system/files/documents/public_statements/296011/140402datasecurity.pdf (text extracted locally)
  - "A company acts deceptively if it makes materially misleading statements or omissions. Using its deception authority, the Commission has settled more than 30 matters challenging companies' express and implied claims about the security they provide for consumers' personal data."
- SEC Litigation Release No. 26423, November 20, 2025: https://www.sec.gov/enforcement-litigation/litigation-releases/lr-26423
  - The SEC and the defendants (SolarWinds and CISO Timothy G. Brown) filed a joint stipulation to dismiss, "with prejudice, the Commission's ongoing civil enforcement action"; the decision was "in the exercise of its discretion" and "does not necessarily reflect the Commission's position on any other case."
- SEC Commissioners Peirce/Uyeda statement, Oct 22, 2024: https://www.sec.gov/newsroom/speeches-statements/peirce-uyeda-statement-solarwinds-102224
  - "The court recently dismissed most of the claims the Commission brought against SolarWinds. SEC v. SolarWinds Corp., 2024 WL 3461952 (S.D.N.Y. July 18, 2024)."

Status:
- FTC: VERIFIED, but the statement is from 2014 and concerns consumers' personal data, not B2B questionnaires.
- SolarWinds: VERIFIED that the case was dismissed with prejudice on 20 Nov 2025. Not opened: the July 2024 order's finding that claims about the Security Statement survived. Do not state it.

Safe wording: "US regulators have treated false security claims as a legal issue. The FTC has said that making materially misleading statements about security can be deceptive under Section 5 of the FTC Act. The SEC's case against SolarWinds over its security disclosures was dismissed with prejudice in November 2025." Do not say SolarWinds created liability for questionnaire answers. Call it "a reason to keep answers tied to evidence" and avoid giving legal advice.

---

## 10. Vendor product facts (what each vendor says)

**Drata**: https://drata.com/products/ai-questionnaire-assistance (no date; © 2026)
- "SMEs input answers to common questions into the Knowledge Base and upload relevant documentation to Trust Center."
- "Retain control over the sources AI will leverage to determine answers—including controls, policies, and past responses."
- "Users can then approve, edit, or reject these answers, ensuring accuracy and compliance with security standards."
- "support for multiple document formats and browsers". No formats are named.
- The page does not mention citations or confidence scores. It mentions "AI accuracy" and "AI completion rate" dashboards.
- Status: VERIFIED (what the vendor says).

**Vanta**: https://help.vanta.com/en/articles/11345451-completing-spreadsheet-and-document-questionnaires (updated 4 Mar 2026)
- Spreadsheets: "supported file types: .csv or .xlsx"; documents: "supported file types: .pdf or .docx"
- "Click References to see which parts of your knowledge base created the answer."
- "Before marking the questionnaire as complete, all answers must be marked as approved."
- "Only approved answers will be imported back into the answer library for future use."
- The page does not mention a confidence indicator.

**Vanta**: https://help.vanta.com/en/articles/11345465-managing-your-knowledge-base (updated 10 Nov 2026)
- "the knowledge base is where you manage the source information that powers Questionnaire Automation"; "the answer library is for Q&A pairs"
- "Files must be CSV or XLSX and under 50 MB." (answer library import)
- "We'll flag policies with a banner when a newer version exists". This does not apply to audit reports or pen tests.
- Status: VERIFIED (what the vendor says).

**Conveyor**: https://docs.conveyor.com/docs/everything-ai (updated 10 Nov 2026)
- "Every answer cites its sources and explains its reasoning, so reviewers can verify it quickly."
- Green = "exact match from a past, already-approved answer"; Blue = high confidence, grounded; Yellow = lower confidence, needs review
- "A person should review it before anyone outside your team sees it."
- Vendor-reported accuracy: 90%+ "typically", and a 0.1% hallucination rate with a strong library. These are the vendor's own numbers and were not independently checked.
- Status: VERIFIED (what the vendor says). Do not repeat the accuracy figures as fact.

**Loopio**: not checked.

Safe wording: "Vendors describe the same pattern: a library of approved answers, AI drafts with references to source documents, and a person who approves the answers. Vanta's help centre says every answer must be approved before a questionnaire is complete, and that only approved answers go back into the library. Conveyor's docs tag answers by confidence and send lower-confidence ones to a reviewer." Attribute each point to the vendor.
