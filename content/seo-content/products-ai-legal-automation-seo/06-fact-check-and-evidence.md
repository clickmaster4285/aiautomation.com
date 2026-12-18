# 06 · Fact check and evidence

Every fact was opened on its source on 9 December 2026. "Secondary" means the primary page could not be opened and the quote came from a publication quoting it. Re-check the vendor rows before 1 March 2027.

| # | Claim on the page | Source | Confidence |
|---|---|---|---|
| 1 | Clio Manage API uses OAuth 2.0 | https://docs.developers.clio.com/api-docs/clio-manage/authorization/ — "Clio implements the OAuth 2.0 specification." | High |
| 2 | Clio webhooks: one model each (matter, contact, task, document, calendar_entry, bill, clio_payments_payment and others); matters also have opened, pended and closed events | https://docs.developers.clio.com/guides/clio-manage/webhooks/ — "Each webhook subscribes to a single model." | High |
| 3 | Clio webhooks expire: 3 days by default, 31 days at most | Same page — "defaults to 3 days after creation" / "The maximum is 31 days." (An older v4 support article says 30; the current guide is used.) | High |
| 4 | Clio API default rate limit of 50 requests per minute at peak; 429 with Retry-After | https://docs.developers.clio.com/api-docs/clio-manage/rate-limits/ | High |
| 5 | Clio Grow is intake and CRM, with intake forms and follow-up on unsigned agreements | https://www.clio.com/grow/ — "Grow AI sends intake forms and follows up on unsigned agreements." | High |
| 6 | Clio Work follows Clio Manage permissions | https://www.clio.com/work/ — "Clio Work inherits your Clio Manage permissions" | High |
| 7 | MyCase Open API only on Advanced tier; credentials issued to an account admin | https://supportcenter.mycase.com/en/articles/9370198-open-api (23 Sep 2026) | High |
| 8 | PracticePanther: request API access first; OAuth 2 | https://support.practicepanther.com/en/articles/479897-practicepanther-api (30 Sep 2026) | High |
| 9 | Smokeball REST API; access via registration of interest | https://docs.smokeball.com/docs/api-docs/1e13a13124aee-introduction | High |
| 10 | Actionstep and LEAP publish REST APIs | https://docs.actionstep.com/ ; https://developer.leap.build/ | High |
| 11 | NetDocuments and iManage Work have Microsoft Power Platform connectors with call limits | https://learn.microsoft.com/en-us/connectors/netdocuments/ (100 calls per 60 s) ; https://learn.microsoft.com/en-us/connectors/imanagework/ | High |
| 12 | Word "Populate a Microsoft Word template" is Premium; rich text, date picker and check box not supported; cannot be used under an MFA conditional access policy | https://learn.microsoft.com/en-us/connectors/wordonlinebusiness/ (updated 5 Nov 2026) | High |
| 13 | HotDocs Advance has a web API | https://help.hotdocs.com/advance/cloud/current/admin/API_Overview.htm | High |
| 14 | DocuSign Connect posts to a listener on subscribed events, e.g. envelope complete | https://developers.docusign.com/platform/webhooks/connect/ | High |
| 15 | Acrobat Sign webhooks | https://developer.adobe.com/acrobat-sign/docs/overview/acrobat_sign_events/ | High |
| 16 | Microsoft Copilot only surfaces data users can already view | https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy | High |
| 17 | LawPay says it connects trust and operating accounts so earned and unearned funds are not commingled | https://www.lawpay.com/llm-info/ (vendor's own claim; attributed) | Medium |
| 18 | Rule 1.18: duties to prospective clients; reasonable measures to avoid more information than needed | https://businesslawtoday.org/?p=26496 (ABA publication quoting the rule) | High (secondary) |
| 19 | Opinion 510 (March 2024): limit information to what is necessary; warn the lawyer has not agreed to act | https://www.abajournal.com/web/article/no-more-questions-aba-formal-opinion-delves-into-reasonable-measures-to-prevent-law-firm-conflicts | High (secondary) |
| 20 | Opinion 512 (July 2024): informed consent before client information goes into a self-learning GAI tool; hourly billing for actual time | https://thebarexaminer.ncbex.org/article/fall-2024/generative-artificial-intelligence-tools/ | Secondary: re-check on americanbar.org by hand |
| 21 | California guidance approved 14 May 2026: no agentic AI sending client information out on its own without safeguards and human review | https://www.calbar.ca.gov/Portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf | High |
| 22 | SRA Code for Firms 6.3: keep client affairs confidential | https://www.sra.org.uk/solicitors/standards-regulations/code-conduct-firms/ (version from 11 Apr 2025) | High |
| 23 | SRA Transparency Rules: publish cost information for listed services (conveyancing, uncontested probate, some employment and immigration work, etc.) | https://www.sra.org.uk/solicitors/standards-regulations/transparency-rules/ | High |
| 24 | GDPR Art. 28: processors with sufficient guarantees, written contract | https://gdpr-info.eu/art-28-gdpr/ (regulation text mirror) | High |
| 25 | Ayinde v Haringey [2025] EWHC 1383 (Admin), 6 June 2025, para 6: free GAI tools "are not capable of conducting reliable legal research" | https://caselaw.nationalarchives.gov.uk/ewhc/admin/2025/1383 | High |
| 26 | FBI IC3 2025: 24,768 BEC complaints, $3,046,598,558 losses; August 2025 case of an email impersonating attorneys, wire of over $449,000 later frozen | https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf | High |
| 27 | FBI PSA 8 Oct 2024: counterfeit check scam where the firm deposits a check into its client trust account and wires the value on | https://www.ic3.gov/PSA/2024/PSA241008 | High |

## Left out (source could not be opened or claim not verifiable)

- Clio Duo, and its reported rename (clio.com 403).
- Filevine API (docs 404 / 403).
- ABA Model Rules 1.5, 1.15 and 5.3 text (americanbar.org 403).
- Florida Bar Opinion 24-1 text (floridabar.org 403).
- "Clio is one of the most widely used systems": removed, no source.
- All competitor statistics (Harvey, monday, Smokeball).
- Mata v. Avianca: verified (S.D.N.Y. order of 22 June 2023, $5,000) but not used; it belongs to the industry page.
