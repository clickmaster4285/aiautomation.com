# 06 · Fact check and evidence

Every third-party fact on the page was checked on its primary page on 10 December 2026 (vendor docs, legislation, regulators). Verbatim quotes, URLs and page dates are in the two appendices below (copied from the research notes). Sources shown on the page: content/products/sources.ts (43 entries).

## Facts used on the page

| # | Claim on the page | Source |
|---|---|---|
| 1 | Azure Document Intelligence is now "Azure Document Intelligence in Foundry Tools" | Microsoft Learn overview |
| 2 | Custom classifier splitMode none / perPage / auto; v4.0 does not split by default | Microsoft Learn custom classifier |
| 3 | Field confidence 0.95 = likely correct 19 of 20; not all fields return a score | Microsoft Learn accuracy and confidence |
| 4 | Content Understanding GA with API 2025-11-01; classify and split in one call; no training set; up to 200 categories; page is the smallest unit | Microsoft Learn whats-new and classifier |
| 5 | Google custom splitter predicts pages and classes, does not cut the file; human review after prediction and before split; threshold from historical error rates | Google Cloud custom splitter |
| 6 | Google Document AI Human in the Loop deprecated 16 January 2024 | Google Cloud deprecations |
| 7 | Amazon A2I no longer open to new customers | AWS A2I with Textract |
| 8 | Bedrock Data Automation splitting off by default; files up to 3,000 pages; documents up to 20 pages | AWS BDA splitting |
| 9 | AI Builder add-ons and included credits end of life 1 Nov 2026; existing included credits honoured to end of term; features continue on Copilot Credits | Microsoft Learn end of AI Builder credits |
| 10 | Power Automate approval types incl. everyone must approve, first to respond, custom responses, sequential; $1,000 invoice pre-approval example | Microsoft Learn approvals pages |
| 11 | Document processing for Microsoft 365: two models × five pages = ten pages; ≤10 autofill columns per library; files ≤65 pages recommended | Microsoft Learn PAYG and autofill |
| 12 | Purview retention labels auto-applied on sensitive info, keywords or trainable classifiers | Microsoft Learn Purview |
| 13 | UiPath Validation Station and Action Center; ABBYY multi-stage Manual Review; Rossum default threshold 0.8 and its warning | UiPath, ABBYY, Rossum docs |
| 14 | Box Automate replaces Box Relay; routes tasks between people, AI agents and systems | Box support |
| 15 | n8n Gmail send and wait for approval; Slack respond inside Slack; Zapier Human in the Loop approve or change data | n8n docs, Zapier help |
| 16 | Azure DI REST API v2.1 end of support 15 Sep 2027; v3.0 30 Mar 2029 | Microsoft Learn whats-new |
| 17 | IRS 3 / 6 / 7 years; employment tax 4 years | IRS "How long should I keep records?" |
| 18 | IRS electronic storage: accurate and complete transfer (Rev. Proc. 97-22) | IRB 1997-13 |
| 19 | HMRC: companies 6 years from end of FY; self-employed 5 years after 31 Jan; VAT 6 years; scanned image may replace invoice; typed data is not a copy; C79 original | GOV.UK, VAT Notice 700/21 s.6 |
| 20 | I-9: 3 years after hire or 1 year after end, whichever later; electronic storage with audit trail | 8 CFR 274a.2, USCIS |
| 21 | UK right to work copies: employment + 2 years | GOV.UK |
| 22 | ESIGN 7001(a); exceptions incl. wills and family law (7003) | 15 USC 7001, 7003 |
| 23 | eIDAS Art 25(1) and (2); unchanged by Reg 2024/1183 | OJ texts |
| 24 | UK ECA 2000 s.7 admissible in evidence | legislation.gov.uk |
| 25 | GDPR Art 5(1)(c) and (e) | GDPR OJ text |
| 26 | CCPA: not retain longer than reasonably necessary | CPPA statute PDF (current to 1 Jan 2025) |
| 27 | FTC Safeguards Rule covers non-bank financial institutions incl. tax preparers; disposal ≤2 years after last use, with exceptions | 16 CFR 314 |
| 28 | GDPR Art 22(1); UK Arts 22A–22D in force 5 Feb 2026; 22B special-category restriction; 22C safeguards | GDPR OJ text, legislation.gov.uk, S.I. 2026/82 |

## Deliberately not used

- Any ICO quote (ico.org.uk blocked both fetch methods).
- GDPR Art 30(5) 250-employee exemption (an EU simplification act may have changed it; not checked).
- CCPA amendments after 1 Jan 2025 (leginfo blocked).
- A shutdown date for Google Human in the Loop (none published).
- Power Automate document automation toolkit (all Learn pages return 404).
- SharePoint Syntex / Premium rename history (no page states it).
- n8n "Download Attachments" trigger option (not on current docs).
- UiPath trainable splitter release status (not in the quoted text).
- Every statistic seen in the search results (02 lists them as "claims seen").
- All third-party prices (billing bases only).

Note: the eCFR (16 CFR 314) link was opened through eCFR's own API during research; sources.ts says eCFR blocks automated checks, so open it by hand once to confirm the link.

---

# Appendix A · Vendor research notes


Checked 10 Dec 2026. Only primary vendor domains were used. All pages were fetched with curl. Raw text is in `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/docproc/raw/` (one .txt file per row source). No row needed WebFetch, so no row is marked [WF].
The quotes are verbatim. The only change is whitespace: the HTML-to-text step put a space before punctuation after inline code or links, and those spaces were removed. Prices were left out on purpose, and only the billing basis is recorded.
Date column: for Microsoft Learn this is `ms.date` (the page's own article date); for Google it is the "Last updated" footer; for Zendesk-based help centers (Zapier, Box support) it is the article `updated_at`; for Mintlify-based docs (ABBYY, Box dev) it is `dateModified`; for UiPath it is `lastPublishDate`; for n8n it is the relative "Last updated" footer. AWS doc pages show no date.

---

## 1. Azure AI Document Intelligence (Microsoft Learn)

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Microsoft | Current name ("in Foundry Tools") | "Azure Document Intelligence in Foundry Tools is a cloud-based Foundry Tools service that you can use to build intelligent document processing solutions." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview?view=doc-intel-4.0.0 | ms.date 2026-12-03 |
| Microsoft | Unified with Content Understanding | "Azure Document Intelligence and Content Understanding is unified as a single platform for analyzing documents, images, audio, and video." | same overview URL | ms.date 2026-12-03 |
| Microsoft | Unified experience (what's new) | "Azure Document Intelligence and Content Understanding are now unified as a single platform for analyzing documents, images, audio, and video. Use prebuilt analyzers and a no-code approach to extract structured data or create custom solutions for your business." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/whats-new | ms.date 2026-12-03 |
| Microsoft | **RETIRING API versions** | "Document Intelligence REST API v2.1 reaches end of support on September 15, 2027." / "Document Intelligence REST API 2022-08-31 v3.0 reaches end of support on March 30, 2029." (The overview table lists v4.0 (2024-11-30) as "GA — current" and v3.1 as "GA — previous", with "No announced date" for either.) | whats-new URL above; table on overview URL | ms.date 2026-12-03 |
| Microsoft | Custom classifier splitting (splitMode) | "The analyze operation now includes a splitMode property that gives you granular control over the splitting behavior." "To treat the entire input file as a single document for classification set the splitMode to none. When you do so, the service returns just one class for the entire input file." "To classify each page of the input file, set the splitMode to perPage. The service attempts to classify each page as an individual document." "Set the splitMode to auto and the service identifies the documents and associated page ranges." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/train/custom-classifier?view=doc-intel-4.0.0 | ms.date 2026-08-15 |
| Microsoft | Splitting is no longer on by default in v4.0 | "The v4.0 2024-11-30 (GA) API, custom classification model doesn't split documents by default during the analyzing process." "If your input file contains multiple documents, you need to enable splitting by setting the splitMode to auto." | same classifier URL | ms.date 2026-08-15 |
| Microsoft | Classifier confidence / threshold | "To set the threshold for your application, use the confidence score from the response." The sample response gives each document a `"confidence": 0.97`, and the page says: "The response contains the identified documents with the associated page ranges in the documents section of the response." | same classifier URL | ms.date 2026-08-15 |
| Microsoft | Confidence-based routing to extraction | "Call the classification model based on the document class. This step allows for a confidence-based check before invoking the extraction model analysis." | same classifier URL | ms.date 2026-08-15 |
| Microsoft | Field confidence and human review | "Field confidence indicates an estimated probability between 0 and 1 that the prediction is correct. For example, a confidence value of 0.95 (95%) indicates that the prediction is likely correct 19 out of 20 times. For scenarios where accuracy is critical, confidence can be used to determine whether to automatically accept the prediction or flag it for human review." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence?view=doc-intel-4.0.0 | ms.date 2026-04-08 |
| Microsoft | Confidence levels returned | "Document type confidence score", "Field level confidence : Each labeled field extracted has an associated confidence score.", "Word confidence score", "Selection mark confidence score"; plus "Confidence scores for tables, table rows, and table cells are available starting with the 2024-11-30 (GA) API version for custom models." | same accuracy-confidence URL | ms.date 2026-04-08 |
| Microsoft | Caveat: not every field has a confidence score | "Currently, not all document fields return a confidence score." | same accuracy-confidence URL | ms.date 2026-04-08 |
| Microsoft | Human review guidance | "Consider incorporating human review into your workflows." / "You can also add a human review stage to validate for more critical automation workflows." | same accuracy-confidence URL | ms.date 2026-04-08 |

## 2. Azure Content Understanding (Microsoft Learn)

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Microsoft | What it is | "Azure Content Understanding in Foundry Tools is a Foundry Tool that's available as part of the Microsoft Foundry Resource in the Azure portal. It uses generative AI to process and ingest many types of content, including documents, images, videos, and audio, into a user-defined output format." | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview | ms.date 2026-10-29 |
| Microsoft | Confidence scores / reducing review | "Content Understanding accelerates time to value by enabling straight-through processing of unstructured data with confidence scores, minimizing manual review, and reducing operational costs." | same overview URL | ms.date 2026-10-29 |
| Microsoft | **GA status** | "Content Understanding is now a Generally Available (GA) service with the release of the 2025-11-01 API version." | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/whats-new | ms.date 2026-12-03 |
| Microsoft | GA vs preview API | "Use API version 2025-11-01 (GA) for production workloads, and use API version 2026-06-01-preview to evaluate new capabilities announced in the Build 2026 wave." | overview URL | ms.date 2026-10-29 |
| Microsoft | Classification + splitting in the analyzer | "Content Understanding lets you implement classification and splitting as part of the analyzer operation request. You can perform content classification and content extraction as part of a single API call." "The global concept of analyzer now includes the concept of contentCategories and enableSegment to classify and split the input data you process within your application." | https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/classifier | ms.date 2026-07-09 |
| Microsoft | Classify + segment use case | "Classify and segment : Classifies and segments a single input file that might have multiple types or instances of documents concatenated. For example, a loan application package that contains a loan application form, pay slip, and bank statement." | same classifier URL | ms.date 2026-07-09 |
| Microsoft | Splitting switch | "To treat the entire input file as multiple documents combined together for classification, set enableSegment to true. When you do so, the service returns categories for the segments within the input file automatically." | same classifier URL | ms.date 2026-07-09 |
| Microsoft | No training set; page is the minimum unit | "Content Understanding classification doesn't require a training dataset. You can define up to 200 category names and descriptions within the analyze operation." / "The minimum unit for classification of documents is a single page. Intra-page classification isn't supported." | same classifier URL | ms.date 2026-07-09 |

## 3. Google Cloud Document AI

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Google | **HITL DEPRECATED** (the old /docs/hitl URL now redirects to the deprecations page) | The deprecations table lists "Human in the Loop (HITL)" with deprecated date "January 16, 2024", and "Document AI Warehouse" with the same date. The policy text says: "After a service, feature, or product is officially deprecated, it continues to be available for at least the period of time defined in the Terms of Service. After this period of time, the service is scheduled for shutdown." | https://docs.cloud.google.com/document-ai/docs/deprecation (redirect from https://cloud.google.com/document-ai/docs/hitl) | Last updated 2026-12-08 UTC |
| Google | Custom splitter | "Custom splitter is designed to be used to split composite documents (documents made up of multiple classes) into a number of single class documents by identifying each logical document." | https://cloud.google.com/document-ai/docs/custom-splitter | Last updated 2026-12-08 UTC |
| Google | Splitter predicts; it does not cut the file | "Note: The custom splitter only predicts the pages that make up various documents within the composite file and the class of each identified document. In the Document AI Toolbox SDK, there is code to physically separate out each identified logical document." | same splitter URL | 2026-12-08 |
| Google | Human review / confidence threshold guidance | "a best practice is to always have a human review step after the splitting prediction but before the actual file split." "Use confidence scores in the prediction to decide whether to bypass human review (if high enough). That confidence score threshold should be determined based on historical data about error rates at given confidence scores." | same splitter URL | 2026-12-08 |
| Google | Splitter versions | "Version 1.5 supports confidence scores." "pretrained-splitter-v1.5-2025-07-14 GA model powered by the Gemini 2.5 Flash LLM. This pre-trained model can be used without prior training. It supports zero-shot splitting and classification." | same splitter URL | 2026-12-08 |
| Google | Custom classifier | "Use custom classifier to classify documents. Build it from the ground up with your own documents and custom classes. Its generative AI aspect allows few-shot learning and fine-tuning." / "For best performance of confidence scores, use them with fine-tuned models." | https://cloud.google.com/document-ai/docs/custom-classifier | 2026-12-08 |
| Google | **Classifier version DEPRECATED** | The deprecations table lists "Custom Classifier" model "pretrained-foundation-model-v1.4-2025-05-16" with deprecated date "March 31, 2026". (Custom Extractor foundation-model versions v1.0 to v1.4 are also listed as deprecated, with dates from April 9, 2025 to March 31, 2026.) | https://docs.cloud.google.com/document-ai/docs/deprecation | 2026-12-08 |
| Google | Custom extractor | "Custom extractor extracts entities from documents of a particular type." | https://cloud.google.com/document-ai/docs/custom-extractor-overview | 2026-12-08 |
| Google | Extractor confidence / manual review | "The confidence score communicates how strongly your model associates each entity with the predicted value. The value is between zero and one, the closer it is to one, the higher the model's confidence that the value corresponds to the entity. This allows users to set triggers for manual review of individual entities when the value is low." | same extractor URL | 2026-12-08 |
| Google | Billing basis (pages, tiered per 1,000) | Pricing example: "You sent 100 pages to Form Parser in your monthly billing cycle." with the calculation "(... / 1,000 pages) * (100 pages)". Custom splitter, custom classifier and custom extractor are each priced in volume tiers ("0 count to 1,000,000 count", "1,000,000 count and above"). Also: "You are not billed for failed requests (4xx or 5xx response codes)." | https://cloud.google.com/document-ai/pricing | no date shown |

## 4. AWS (Textract, A2I, Bedrock Data Automation)

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| AWS | Textract analysis (now called "Textract Core" in docs) | "Amazon Textract Core analysis operations return 5 categories of document extraction — text, forms, tables, query responses, and signatures." | https://docs.aws.amazon.com/textract/latest/dg/how-it-works-analyzing.html | none shown |
| AWS | Analyze Lending: split + classify | "Analyze Lending is a document processing API for mortgage documents. With Analyze Lending, you can automatically extract, classify, and validate information in mortgage-related documents. Analyze Lending receives a loan document and then splits it into pages, classifying them according to the type of document." / "Note that Analyze Lending document analysis is for asynchronous processing only." | https://docs.aws.amazon.com/textract/latest/dg/lending-document-classification-extraction.html | none shown |
| AWS | **A2I CLOSED TO NEW CUSTOMERS** | "Amazon SageMaker A2I is no longer open to new customers. Existing customers can continue to use the service as normal. AWS continues to invest in security and availability improvements for A2I, but we do not plan to introduce new features." | https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-use-augmented-ai-a2i-human-review-loops.html (same notice on a2i-textract-task-type.html) | none shown |
| AWS | A2I + Textract activation conditions | "Amazon A2I directly integrates with Amazon Textract's AnalyzeDocument API operation." / "Initiate a human review for specific form keys based on the form key confidence score." / "Initiate a human review when specific form keys are missing." | https://docs.aws.amazon.com/sagemaker/latest/dg/a2i-textract-task-type.html | none shown |
| AWS | Bedrock Data Automation (BDA) | "BDA enables you to automate intelligent document processing (IDP) workflows at scale without the need to orchestrate complex document processing tasks like classification, extraction, normalization, or validation." / "With built-in safeguards, such as visual grounding and confidence scores, BDA helps you improve the accuracy and trustworthiness of the extracted insights" | https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html | none shown |
| AWS | BDA splitting | "When enabled, splitting allows BDA to take a PDF containing multiple logical documents and split it into separate documents for processing." / "BDA automatic splitting supports files with up to 3000 pages, and supports individual documents of up to 20 pages each." / "The option to split documents is off by default, but can be toggled on when using the API." / "documents that are split will be matched to the closest blueprint." | https://docs.aws.amazon.com/bedrock/latest/userguide/bda-document-splitting.html | none shown |
| AWS | BDA blueprints | "Blueprints are artifacts that you can use to configure your file processing business logic. Each blueprint consists of a list of field names that you can extract, the data format in which you want the response for the field to be extracted ... as well as natural language context for each field that you can use to specify data normalization and validation rules." | https://docs.aws.amazon.com/bedrock/latest/userguide/bda-blueprint-info.html | none shown |
| AWS | Billing basis: Textract | Pricing table columns: "Per 1,000 Pages", tiers "First million pages in a month" / "Over 1 million pages in a month" | https://aws.amazon.com/textract/pricing/ | none shown |
| AWS | Billing basis: BDA | Documents are priced ".../page" for both "Standard Output" and "Custom Output (includes Standard Output)". | https://aws.amazon.com/bedrock/pricing/ | none shown |

## 5. Microsoft Power Automate / AI Builder

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Microsoft | Document processing (custom) model | "Document processing lets you read and save information from standard documents such as invoices or tax documents." / "Train your model and define the information to be extracted from your documents. You only need five documents to get started." | https://learn.microsoft.com/en-us/ai-builder/form-processing-model-overview | ms.date 2026-01-14 |
| Microsoft | Invoice processing prebuilt | "The invoice processing prebuilt AI model extracts key invoice data to help automate the processing of invoices. The invoice processing model is optimized to recognize common invoice elements like invoice ID, invoice date, amount due, and more." | https://learn.microsoft.com/en-us/ai-builder/prebuilt-invoice-processing | ms.date 2026-01-14 |
| Microsoft | **END OF AI BUILDER CREDITS** (announcement) | "In October 2025, Microsoft announced a progressive end of AI Builder credits." / "The progressive end of AI Builder credits doesn't impact AI Builder features; they continue to be supported in all contexts, using Copilot Credits." | https://learn.microsoft.com/en-us/ai-builder/endofaibcredits | ms.date 2026-10-02 |
| Microsoft | **Calendar** | "11/01/2025 End of Sales for AI Builder capacity add-ons" ... "New 'add-on' customers can't purchase AI Builder capacity add-ons." / "11/01/2026 End of Life of AI Builder capacity add-ons" / "11/01/2026 End of Life of AI Builder seeded credits" ... "Existing 'seeded' customers won't receive seeded AI Builder credits with future premium licenses. Existing seeded AI Builder credits will be honored through to end of contract term." | same endofaibcredits URL | ms.date 2026-10-02 |
| Microsoft | Licensing now | "On November 1, 2025, there are major changes to AI Builder licensing. Starting on this date, AI Builder features in Power Apps and Power Automate can consume both AI Builder credits, or Copilot Credits if there are no available AI Builder credits." / "In Copilot Studio, AI Builder features always consume Copilot Credits." / "AI Builder features in apps and flows first try to consume AI Builder credits, then if absent or exhausted, they try to consume Copilot Credits." | https://learn.microsoft.com/en-us/ai-builder/administer-licensing | ms.date 2026-09-08 |
| Microsoft | Add-on renewal cutoff | "If you're an existing customer, you can renew or get more credits in the Microsoft 365 admin center up to November 1, 2026. New customers can't purchase AI Builder capacity add-on anymore, and must purchase Copilot Credits." | https://learn.microsoft.com/en-us/ai-builder/credit-management | ms.date 2026-10-08 |
| Microsoft | Approval types | "Approve/Reject - Everyone must approve" ... "A response is needed from each approver before the flow run is completed. The actions that follow the Start and wait for an approval action run after all the approvers respond, or when a single rejection occurs." / "Approve/Reject - First to respond" ... "Approval or rejection by any approver completes the request." / "Custom Responses - Wait for all responses" / "Custom Responses - Wait for one response" / "Sequential approval" ... "Approvals are requested one at a time, in a specific order. Each approver must respond before the request moves to the next approver in the sequence." | https://learn.microsoft.com/en-us/power-automate/get-started-approvals | ms.date 2026-04-29 |
| Microsoft | Sequential approvals | "Some workflows require pre-approval before the final approver is required to sign off. For example, a company might have a sequential approval policy that requires pre-approval for invoices over $1000.00 before the Finance department can approve them." | https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals | ms.date 2026-11-16 |
| Microsoft | Parallel approvals | "In a parallel approval workflow, multiple people are required to approve items such as invoices, purchase orders, vacation requests, and others. Each person's approval is independent of all other approvers." | https://learn.microsoft.com/en-us/power-automate/parallel-modern-approvals | ms.date 2025-09-03 |
| Microsoft | Document automation toolkit | NOT VERIFIED: the former Learn URLs (`/power-automate/guidance/doc-automation/...`, `/power-automate/guidance/automation-kit/doc-automation/...`, `/power-platform/guidance/...doc-automation...`) all return 404, and the Power Automate TOC has no document-automation entry. It may have been retired or moved, but no notice was found. | (404) | n/a |

## 6. SharePoint / Microsoft 365 document processing and Purview

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Microsoft | Current naming: "Document processing for Microsoft 365" (doc set title; no "Syntex" or "SharePoint Premium" branding appears on these pages) | "Document processing for Microsoft 365 is a set of pay-as-you-go services that uses advanced content AI to provide end-to-end intelligent document processing solutions for your organization." | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/ | ms.date 2025-08-01 |
| Microsoft | Autofill columns | "Autofill columns automatically extract, summarize, or generate content from files uploaded to a SharePoint document library. By using large language models (LLMs) through generative AI, autofill columns can save metadata automatically" / "For optimal performance, we recommend adding no more than 10 columns per library and processing files no larger than 65 pages." | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/autofill-overview | ms.date 2025-08-01 |
| Microsoft | Model types | "Document processing models are powerful tools that help you identify, classify, and extract information from documents stored in SharePoint document libraries." Custom models: "Unstructured document processing", "Freeform document processing", "Structured document processing"; plus "prebuilt models". Unstructured model: "This model automatically classifies documents and extracts relevant information based on text patterns." | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/model-types-overview | ms.date 2025-08-01 |
| Microsoft | Content assembly | "Content assembly lets you automatically generate standard repetitive business documents, such as contracts, statements of work, service agreements, letters of consent, sales pitches, and correspondence." | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/content-assembly | ms.date 2025-08-01 |
| Microsoft | Billing basis (pay-as-you-go, per transaction) | "When you use pay-as-you-go services, you're billed using service meters in the Azure subscription that you specified when you set up pay-as-you-go billing." Autofill: "The number of pages processed for Word, PDF, or TIFF files; the number of sheets for Excel files; the number of slides for PowerPoint files; or the number of files for other file types. Each of these counts as one transaction." Structured/freeform/prebuilt: "The number of pages processed for PDF or image files. Each of these counts as one transaction. You won't be charged for model training. You're charged for processing whether or not there's a positive classification, or any entities extracted." Content assembly: "Each processed document counts as one transaction." | https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/syntex-pay-as-you-go-services | ms.date 2025-08-01 |
| Microsoft | Per-model page counting | "Processing is counted for each model applied. For example, if you have two models applied to a library and you upload or update a five-page document in that library, the total pages processed is 10." | same PAYG URL | ms.date 2025-08-01 |
| Microsoft | Link to AI Builder change | "In October 2025, Microsoft announced a progressive end of AI Builder credits." / "If you have AI Builder credits allocated to the environment, these credits are used first. Once the credits are exhausted, the processing transactions are charged to the meter." | same PAYG URL | ms.date 2025-08-01 |
| Microsoft | Free trial window (now past) | "Through June 2026, if you have pay-as-you-go billing set up, your organization receives a limited amount of included capacity each month for selected services, letting you try these services at no cost." | same PAYG URL | ms.date 2025-08-01 (this window ended before 10 Dec 2026) |
| Microsoft | Purview auto-apply retention labels | "You can apply retention labels to content automatically when that content doesn't already have a retention label applied and contains sensitive information, keywords or searchable properties, or a match for trainable classifiers. You can also automatically apply a retention label to cloud attachments that are stored in SharePoint or OneDrive." | https://learn.microsoft.com/en-us/purview/apply-retention-labels-automatically | ms.date 2026-02-26 |

## 7. UiPath Document Understanding / IXP

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| UiPath | Four capabilities | "To automate document processing, four fundamental capabilities are required: digitization, classification, extraction, and validation." | https://docs.uipath.com/document-understanding/automation-cloud/latest/user-guide/fundamental-capabilities | lastPublishDate 2026-12-03 |
| UiPath | Splitting / classification | "The objective of splitting is to scan the continuous pages of a document and split them into logical subdocuments." / "Note: Document splitting is only available when used with IntelligentOCR." | same URL | 2026-12-03 |
| UiPath | Validation via confidence | "In classification and extraction, software robots use the concept of confidence, which measures the level of certainty that a particular task was performed well. ... In these cases, the Document Understanding framework allows you to engage a human user to review and validate the robot's output." | same URL | 2026-12-03 |
| UiPath | Trainable splitter (still **Preview**) | "The trainable splitter uses the Helix Classifier model to split and classify multi-document packets. It detects document boundaries automatically and assigns a document type to each detected sub-document." / "The model is available only for tenants in Europe and the US." | https://docs.uipath.com/document-understanding/automation-cloud/latest/user-guide/trainable-splitter | 2026-12-03 |
| UiPath | Validation Station | "Opens the Validation Station, which enables users to review and correct document classification and automatic data extraction results." / "FieldsValidationConfidence % - Set the upper limit confidence score to be used when rendering the Validation Station." | https://docs.uipath.com/activities/other/latest/document-understanding/present-validation-station | 2026-12-03 |
| UiPath | Action Center validation | "Creates an action of type Document Validation in Action Center. The output of the Create Document Validation Action activity can be used with the Wait for Document Validation Action and Resume activity to suspend and resume orchestration workflows upon human action completion in Action Center." | https://docs.uipath.com/activities/other/latest/document-understanding/create-document-validation-action | 2026-12-03 |
| UiPath | LLM cross-check reduces validation | "Data validation : generative AI can check the output of the ML model whenever the confidence score is too low. If both the ML models (generative and specialized) have the same output, a human can skip validating that document." | https://docs.uipath.com/document-understanding/automation-cloud/latest/user-guide/key-concepts | 2026-12-03 |
| UiPath | IXP relationship | "Document Understanding will be accessible via IXP. The Document Understanding service will operate as normal without disruption" / "Document Understanding remains a standalone service in Automation Cloud™, with the same access and governance." / "Communications Mining is no longer a standalone service in Automation Cloud™. It is now a capability in the IXP service." | https://docs.uipath.com/document-understanding/automation-cloud/latest/user-guide/document-understanding-migration-to-uipath-ixp ; https://docs.uipath.com/ixp/automation-cloud/latest/overview/introduction | 2026-12-03 (DU); IXP date not extracted |

## 8. ABBYY Vantage and Rossum

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| ABBYY | Human review | "Human in the loop – Operators verify and correct low-confidence fields in Manual Review before the data moves downstream." | https://docs.abbyy.com/vantage | dateModified 2026-11-13 |
| ABBYY | Multi-stage review queue | "To optimize the document verification workflow, Manual Review can be organized into multiple stages handled by different users. ... documents flagged by rule violations or low-confidence extractions are escalated to more experienced reviewers in later stages." | https://docs.abbyy.com/vantage/documentation/runtime/manual-review/manual-review | dateModified 2026-07-08 |
| ABBYY | Classification | "In addition to Document skills, ABBYY Vantage includes Classification skills that classify input documents into types. Use them to sort documents, verify the integrity of a document set, or classify pages for downstream document assembly." | https://docs.abbyy.com/vantage/documentation/skill-catalog/built-in-skills/classification-skills | dateModified 2026-05-15 |
| Rossum | Review status | "to_review Initial extraction step is done and the annotation is waiting for user validation." / "split Annotation was split in user interface or via API and new annotations were created from it." | https://elis.rossum.ai/api/docs/openapi/guides/annotation-lifecycle/ | none shown |
| Rossum | Confidence threshold | "The value of the score_threshold (can be set on queue, or individually per datapoint in schema; default is 0.8) attribute represents the minimum score that triggers automatic validation. Note that the threshold does not correspond to the accuracy of the fields passing the threshold!" | https://elis.rossum.ai/api/docs/openapi/guides/automation/ | none shown |
| Rossum | Approvals | "Then the annotation must be approved by defined approvers in order to be moved further (confirmed or exported status)." / "The annotation is moved to rejected status if one of the assignees rejects it." | https://elis.rossum.ai/api/docs/openapi/guides/workflow-guide/ | none shown |
| Rossum | Note | knowledge-base.rossum.ai/docs/ now redirects to docs.coupa.com. The cause was not checked on a primary page and is not stated here. | — | — |

## 9. Box

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| Box | Box AI structured extraction | "Use the POST /ai/extract_structured endpoint to extract metadata using templates, field definitions, or the Enhanced Extract Agent." | https://developer.box.com/guides/box-ai/ai-tutorials/extract-metadata-structured/ | dateModified 2026-12-02 |
| Box | **Box Automate REPLACES Box Relay** | "Box Automate is the next-generation workflow automation platform that replaces Box Relay." / "Box Relay uses a linear workflow builder ... You cannot branch workflows or create conditional paths." | https://support.box.com/hc/en-us/articles/51191572681107-Differences-Between-Box-Automate-and-Box-Relay | updated 2026-05-20 |
| Box | Box Automate routing and human review | "Route tasks dynamically between people, AI agents, and systems using conditional and parallel branching" / "Organizations can also incorporate human-in-the-loop review wherever needed" / "Any agent run within an Automate workflow consumes Box AI Units." | https://support.box.com/hc/en-us/articles/50858598238611-Introducing-Box-Automate | updated 2026-05-14 |
| Box | Box Relay (legacy) | "Box Relay is a workflow automation application that enables Box power users easily to automate and accelerate business processes centered around content." | https://support.box.com/hc/en-us/articles/360044196213-Introducing-Box-Relay | updated 2024-10-19 |

## 10. n8n and Zapier

| Vendor | Fact | Verbatim quote | URL | Date on page |
|---|---|---|---|---|
| n8n | Gmail Trigger | "Message Received : The node triggers for new messages at the selected Poll Time." (The documented parameters are Poll Times, Simplify, Max Emails per Poll and filters. No "Download Attachments" option appears on this page.) | https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.gmailtrigger/ | "Last updated 1 month ago" |
| n8n | Outlook Trigger | Events: "Message Received". No attachment option appears on this page. | https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.microsoftoutlooktrigger/ | "Last updated 1 month ago" |
| n8n | Gmail send-and-wait approval | "Use this operation to send a message and wait for approval from the recipient before continuing the workflow execution." / "The Send and Wait for Approval operation is well-suited for simple approval processes. For more complex approvals, consider using the Wait node." / "Type of Approval : Choose Approve Only (default) to include only an approval button or Approve and Disapprove to also include a disapproval option." | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.gmail/message-operations/ | "Last updated 1 month ago" |
| n8n | Slack send-and-wait | "Send and Wait for Response : Send a message and wait for a response from the recipient before continuing. Approvers can also respond directly inside Slack." | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/ | "Last updated 1 month ago" |
| n8n | Wait node | "Use the Wait node pause your workflow's execution. When the workflow pauses it offloads the execution data to the database." / "On Webhook Call : The node waits until it receives an HTTP call." / "On Form Submitted : The node waits until it receives a form submission." | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/ | "Last updated 7 hours ago" (at fetch) |
| n8n | HITL for AI tool calls | "You can require human approval before an AI Agent executes a specific tool. When a tool requires human review, the workflow pauses and waits for a person to take one of the following actions: Approve ... Deny" | https://docs.n8n.io/advanced-ai/human-in-the-loop-tools/ | "Last updated 21 days ago" |
| n8n | Extract From File (PDF) | "The Extract From File node extracts data from a binary format file and converts it to JSON" / "Extract From PDF : Extract fields from Portable Document Format files." | https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile/ | "Last updated 25 days ago" |
| Zapier | Human in the Loop | "With Human in the Loop, you can pause a Zap and have a human review before your workflow continues running." / "Request Approval action: pauses the Zap run and requests that a reviewer to approve or change data you submit for review before continuing the Zap." | https://help.zapier.com/hc/en-us/articles/38838619533069-Get-more-control-over-your-workflows-with-Human-in-the-Loop | updated 2026-10-06 |
| Zapier | Plans | "Available on plans: Free Professional Team Enterprise" (for Human in the Loop in Classic Zaps) | https://help.zapier.com/hc/en-us/articles/38733184458765-Use-Human-in-the-Loop-to-pause-Classic-Zaps-pending-human-review | updated 2026-12-01 |

---

## NOT VERIFIED

1. **Google Document AI HITL shutdown date**: the deprecations page gives only the deprecated date (January 16, 2024), and its "Details" cell is empty. The archived release notes did not include the HITL deprecation entry. No shutdown date was found.
2. **Google billing unit for custom classifier/splitter/extractor**: the tiers are labelled "count". The only explicit "per 1,000 pages" wording is in the Form Parser pricing example, so "per page" for the custom processors is inferred, not stated.
3. **Power Automate "document automation toolkit"** (validation/human review step): every former Learn URL returns 404, and no replacement page or retirement notice was found.
4. **SharePoint naming history** (Syntex → SharePoint Premium → "Document processing for Microsoft 365") and "Knowledge Agent": the current Learn pages use only "Document processing for Microsoft 365". No page found states a rename, and no Knowledge Agent page was found.
5. **n8n "Download Attachments" option** on the Gmail Trigger and Outlook Trigger: it does not appear on the current trigger doc pages, nor on the Gmail message-operations page.
6. **Azure Document Intelligence billing basis**: not checked.
7. **AWS dates**: AWS doc pages show no "last updated" date, so no date could be recorded for the A2I notice.
8. **Rossum knowledge base**: it redirects to docs.coupa.com. The relationship between Rossum and Coupa was not checked on a primary page.

# Appendix B · Rules research notes


All pages accessed 10 Dec 2026. Raw text: `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/docproc/raw/`. "Date" = the date the page shows (dateModified / Last Reviewed / OJ date / currency). [WF] = WebFetch. Everything below came via curl except where it says otherwise.

## 1. GDPR (EU) 2016/679 — core principles and duties

Source: official OJ text from the EU Publications Office, `https://publications.europa.eu/resource/celex/32016R0679` (raw/gdpr_oj.txt). Cross-checked word for word against `https://www.legislation.gov.uk/eur/2016/679/article/N/adopted` ("Original (As adopted by EU)"). EUR-Lex itself returned a bot challenge.

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Art 5(1)(c) | Data minimisation | "(c) adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed ('data minimisation');" | publications.europa.eu/resource/celex/32016R0679; legislation.gov.uk/eur/2016/679/article/5/adopted | OJ L 119, 4.5.2016 |
| Art 5(1)(e) | Storage limitation | "(e) kept in a form which permits identification of data subjects for no longer than is necessary for the purposes for which the personal data are processed; personal data may be stored for longer periods insofar as the personal data will be processed solely for archiving purposes in the public interest, scientific or historical research purposes or statistical purposes in accordance with Article 89(1) subject to implementation of the appropriate technical and organisational measures required by this Regulation in order to safeguard the rights and freedoms of the data subject ('storage limitation');" | same | OJ L 119, 4.5.2016 |
| Art 30(1) | Records of processing (gist) | "Each controller and, where applicable, the controller's representative, shall maintain a record of processing activities under its responsibility." | legislation.gov.uk/eur/2016/679/article/30/adopted | OJ L 119, 4.5.2016 |
| Art 30(5) | SME carve-out (useful for SMB audience) | "The obligations referred to in paragraphs 1 and 2 shall not apply to an enterprise or an organisation employing fewer than 250 persons unless the processing it carries out is likely to result in a risk to the rights and freedoms of data subjects, the processing is not occasional, or the processing includes special categories of data as referred to in Article 9(1) or personal data relating to criminal convictions and offences referred to in Article 10." | same | OJ L 119, 4.5.2016 (original text; see NOT VERIFIED re EU Omnibus) |
| Art 32(1) | Security (gist) | "...the controller and the processor shall implement appropriate technical and organisational measures to ensure a level of security appropriate to the risk, including inter alia as appropriate: (a) the pseudonymisation and encryption of personal data; (b) the ability to ensure the ongoing confidentiality, integrity, availability and resilience of processing systems and services; (c) the ability to restore the availability and access to personal data in a timely manner in the event of a physical or technical incident; (d) a process for regularly testing, assessing and evaluating the effectiveness of technical and organisational measures..." | legislation.gov.uk/eur/2016/679/article/32/adopted | OJ L 119, 4.5.2016 |
| Art 9(1) | Special categories | "Processing of personal data revealing racial or ethnic origin, political opinions, religious or philosophical beliefs, or trade union membership, and the processing of genetic data, biometric data for the purpose of uniquely identifying a natural person, data concerning health or data concerning a natural person's sex life or sexual orientation shall be prohibited." (exceptions in 9(2), e.g. explicit consent) | legislation.gov.uk/eur/2016/679/article/9/adopted | OJ L 119, 4.5.2016 |

## 2. Automated decision-making — EU Art 22 and UK Arts 22A–22D

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| EU GDPR Art 22(1) | Right not to be subject to solely automated decisions | "1. The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her." | publications.europa.eu/resource/celex/32016R0679; legislation.gov.uk/eur/2016/679/article/22/adopted | OJ L 119, 4.5.2016 |
| UK GDPR Art 22 | Replaced. UK Art 22 now shows only dots. | Textual amendment F1: "Ch. 3 Section 4A substituted for Art. 22 (19.6.2025 for specified purposes, 5.2.2026 in so far as not already in force) by Data (Use and Access) Act 2025 (c. 18), ss. 80(1), 142(1)(2)(h); S.I. 2026/82, reg. 2(j) (with reg. 5)" | https://www.legislation.gov.uk/eur/2016/679/article/22 (also /22A, /22B, /22C) | Page says "no known outstanding effects"; accessed 10 Dec 2026 |
| UK commencement | **In force 5 Feb 2026** | "2. The following provisions of the 2025 Act, so far as not already in force, come into force on 5th February 2026— ... (j) section 80 (automated decision-making);" (The Data (Use and Access) Act 2025 (Commencement No. 6 and Transitional and Saving Provisions) Regulations 2026) | https://www.legislation.gov.uk/uksi/2026/82/regulation/2 | S.I. 2026/82 |
| UK Art 22A(1) | Definitions | "(a) a decision is based solely on automated processing if there is no meaningful human involvement in the taking of the decision, and (b) a decision is a significant decision, in relation to a data subject, if— (i) it produces a legal effect for the data subject, or (ii) it has a similarly significant effect for the data subject." | legislation.gov.uk/eur/2016/679/article/22A | as above |
| UK Art 22B(1) | Restriction now applies mainly to special-category data | "A significant decision based entirely or partly on processing described in Article 9(1) (processing of special categories of personal data) may not be taken based solely on automated processing, unless one of the following conditions is met." (22B(4) also bars it where reliance is on Art 6(1)(ea), the recognised legitimate interests basis) | legislation.gov.uk/eur/2016/679/article/22B | as above |
| UK Art 22C(1)-(2) | Safeguards required for all solely automated significant decisions | "...the controller must ensure that safeguards for the data subject's rights, freedoms and legitimate interests are in place..." "The safeguards must consist of or include measures which— (a) provide the data subject with information about decisions...; (b) enable the data subject to make representations about such decisions; (c) enable the data subject to obtain human intervention on the part of the controller in relation to such decisions; (d) enable the data subject to contest such decisions." | legislation.gov.uk/eur/2016/679/article/22C | as above |
| UK Art 22D | Regulation-making powers | Downloaded (raw/ukgdpr_22D.txt) but not quoted. Not needed for the page. | legislation.gov.uk/eur/2016/679/article/22D | — |

## 3. IRS (US) — retention and electronic records

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| General rule | Keep until period of limitations runs out | "Generally, you must keep your records that support an item of income, deduction or credit shown on your tax return until the period of limitations for that tax return runs out." | https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records | Page Last Reviewed or Updated: 30-Jun-2026 |
| 3 years | Default | "Keep records for 3 years if situations (4), (5), and (6) below do not apply to you." | same | same |
| 7 years | Bad debt / worthless securities | "Keep records for 7 years if you file a claim for a loss from worthless securities or bad debt deduction." | same | same |
| 6 years | Underreported income >25% | "Keep records for 6 years if you do not report income that you should report, and it is more than 25% of the gross income shown on your return." | same | same |
| Indefinite | No return or fraudulent return | "Keep records indefinitely if you do not file a return." / "Keep records indefinitely if you file a fraudulent return." | same | same |
| 4 years | Employment tax | "Keep employment tax records for at least 4 years after the date that the tax becomes due or is paid, whichever is later." | same | same |
| Electronic storage | Rev. Proc. 97-22, Sec. 1 | "This revenue procedure provides guidance to taxpayers that maintain books and records by using an electronic storage system that either images their hardcopy (paper) books and records, or transfers their computerized books and records, to an electronic storage media, such as an optical disk. Records maintained in an electronic storage system that complies with the requirements of this revenue procedure will constitute records within the meaning of § 6001 of the Internal Revenue Code." | https://www.irs.gov/pub/irs-irbs/irb97-13.pdf (Internal Revenue Bulletin 1997-13, p. 9) | IRB 1997-13 |
| Electronic storage | Rev. Proc. 97-22, Sec. 4.01(1) | "An electronic storage system must ensure an accurate and complete transfer of the hardcopy or computerized books and records to an electronic storage media." Sec. 3.03: use of a third party (e.g. service bureau) "does not relieve the taxpayer of the responsibilities described in this revenue procedure." | same | same |

Note: `irs.gov/pub/irs-drop/rp-97-22.pdf` returns an IRS 404. Use the IRB link above.

## 4. HMRC (UK) — record retention and digital records

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Self-employed | 5 yrs after 31 Jan deadline | "You must keep your records for at least 5 years after the 31 January submission deadline of the relevant tax year." Example: "If you sent your 2022 to 2023 tax return online by 31 January 2024, you must keep your records until at least the end of January 2029." | https://www.gov.uk/self-employed-records/how-long-to-keep-your-records | dateModified 2015-01-23 (metadata) |
| Limited company | 6 yrs from end of FY | "You must keep records for 6 years from the end of the last company financial year they relate to, or longer if: they show a transaction that covers more than one of the company's accounting periods; the company has bought something that it expects to last more than 6 years...; you sent your Company Tax Return late; HMRC has started a compliance check into your Company Tax Return" | https://www.gov.uk/running-a-limited-company/company-and-accounting-records | dateModified 2025-01-29 |
| Limited company | Penalty | "You can be fined £3,000 by HMRC or disqualified as a company director if you do not keep accounting records." | same | same |
| PAYE (employers) | 3 years | "...you need to keep them for 3 years from the end of the tax year they relate to." | https://www.gov.uk/paye-for-employers/keeping-records | dateModified 2015-02-09 |
| VAT | 6 years | "Generally, you must keep all your business records for VAT purposes for at least 6 years." | https://www.gov.uk/guidance/record-keeping-for-vat-notice-70021 (VAT Notice 700/21) | dateModified 2024-03-18 |
| VAT, scanned invoices | Scanned image can replace original | "A business has functional compatible software that scans the invoices received and puts the information in its ledger. If the image is retained and contains all the detail required for VAT purposes, the business does not need to keep the original invoice, unless it's required for another purpose." Caveat: "...there are some records that by law must be kept and preserved in their original form... For example, you must still keep a C79 (import VAT certificate) in its original form." | same, section 6 | same |
| VAT, data entry is not a copy | Keying data in is not enough | "A business receives an invoice and enters selected data from the invoice into functional compatible software. They must still keep the invoice in its original form, because the data in the functional compatible software is not a copy of the invoice." | same | same |

## 5. US ESIGN Act — 15 U.S.C. 7001

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| 7001(a) | Not denied effect solely because electronic | "(1) a signature, contract, or other record relating to such transaction may not be denied legal effect, validity, or enforceability solely because it is in electronic form; and (2) a contract relating to such transaction may not be denied legal effect, validity, or enforceability solely because an electronic signature or electronic record was used in its formation." (applies to "any transaction in or affecting interstate or foreign commerce") | https://www.law.cornell.edu/uscode/text/15/7001 | accessed 10 Dec 2026 |
| 7001(d)(1) | Electronic retention satisfies retention laws | "...that requirement is met by retaining an electronic record of the information in the contract or other record that— (A) accurately reflects the information set forth in the contract or other record; and (B) remains accessible to all persons who are entitled to access by statute, regulation, or rule of law, for the period required by such statute, regulation, or rule of law, in a form that is capable of being accurately reproduced for later reference, whether by transmission, printing, or otherwise." | same | same |
| 7003(a) | Exclusions (worth a caveat) | "The provisions of section 7001 of this title shall not apply to a contract or other record to the extent it is governed by— (1) ... wills, codicils, or testamentary trusts; (2) a State statute ... governing adoption, divorce, or other matters of family law; or (3) the Uniform Commercial Code ... other than sections 1–107 and 1–206 and Articles 2 and 2A." 7003(b) adds court documents and certain notices. | https://www.law.cornell.edu/uscode/text/15/7003 | accessed 10 Dec 2026 |
| UETA | — | Not checked (optional). | — | — |

## 6. EU eIDAS — Regulation (EU) No 910/2014, Article 25

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Art 25(1) | Non-discrimination | "1. An electronic signature shall not be denied legal effect and admissibility as evidence in legal proceedings solely on the grounds that it is in an electronic form or that it does not meet the requirements for qualified electronic signatures." | https://publications.europa.eu/resource/celex/32014R0910 (also legislation.gov.uk/eur/2014/910/article/25/adopted) | Regulation of 23 July 2014 |
| Art 25(2) | QES equals handwritten | "2. A qualified electronic signature shall have the equivalent legal effect of a handwritten signature." | same | same |
| eIDAS 2 effect | 25(1) and 25(2) unchanged; 25(3) deleted | Reg (EU) 2024/1183, Art 1(23): "in Article 25, paragraph 3 is deleted;" (old 25(3) was cross-border recognition of QES; that rule now sits in the new Art 24a list of recognised qualified services) | https://publications.europa.eu/resource/celex/32024R1183 | Regulation of 11 April 2024 |

## 7. UK Electronic Communications Act 2000, s.7

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| s.7(1) | Admissible in evidence | "(1) In any legal proceedings— (a) an electronic signature incorporated into or logically associated with a particular electronic communication or particular electronic data, and (b) the certification by any person of such a signature, shall each be admissible in evidence in relation to any question as to the authenticity of the communication or data or as to the integrity of the communication or data." | https://www.legislation.gov.uk/ukpga/2000/7/section/7 | s.7(2)(b) substituted 22.7.2016 (S.I. 2016/696); accessed 10 Dec 2026 |
| s.7(2) | Definition | "...an electronic signature is so much of anything in electronic form as— (a) is incorporated into or otherwise logically associated with any electronic communication or electronic data; and (b) purports to be used by the individual creating it to sign." | same | same |

## 8. USCIS Form I-9 — retention and electronic storage

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Retention (reg) | 3 yrs after hire or 1 yr after termination, whichever later | 8 CFR 274a.2(b)(2)(i)(A): "In the case of an employer, three years after the date of the hire or one year after the date the individual's employment is terminated, whichever is later;" | https://www.ecfr.gov/current/title-8/section-274a.2 (fetched via eCFR renderer API) | eCFR Title 8 up to date as of 2026-12-08 |
| Electronic format allowed (reg) | Paper, electronic, scanned, microfilm | 274a.2(b)(2)(i): "A paper (with original handwritten signatures), electronic (with acceptable electronic signatures ... or original paper scanned into an electronic format, or a combination of paper and electronic formats that meet the requirements of paragraphs (e), (f), and (g) of this section), or microfilm or microfiche copy of the original signed version of Form I-9 must be retained..." | same | same |
| Electronic system standards | 274a.2(e)(1) | "...in an electronic generation or storage system that includes: (i) Reasonable controls to ensure the integrity, accuracy and reliability of the electronic generation or storage system; (ii) Reasonable controls designed to prevent and detect the unauthorized or accidental creation of, addition to, alteration of, deletion of, or deterioration of an electronically completed or stored Form I-9, including the electronic signature if used;" | same | same |
| USCIS plain-English | Retention | "Federal regulations state you must retain a Form I-9 for each person you hire for three years after the date of hire, or one year after the date employment ends, whichever is later." / "You can retain Form I-9 on paper, microfilm or microfiche, or electronically." | https://www.uscis.gov/i-9-central/form-i-9-resources/handbook-for-employers-m-274/100-retaining-form-i-9 | Last Reviewed/Updated: 07/18/2023 |
| USCIS electronic storage | Audit trail etc. | "Employers may use a paper system, an electronic system or a combination of paper and electronic systems to store Form I-9." ... "Include controls to ensure an audit trail so that any alteration or change to the form since its creation is electronically stored and can be accessed by an appropriate government agency inspecting the forms." | https://www.uscis.gov/i-9-central/retain-and-store-form-i-9 | Last Reviewed/Updated: 09/18/2026 |

## 9. UK right to work checks

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| Copy retention | Employment + 2 years | "keep copies during the applicant's employment and for 2 years after they stop working for you" (plus: "make a copy that cannot be changed, for example a photocopy"; "record the date the check was made") | https://www.gov.uk/check-job-applicant-right-to-work/keep-a-record-of-the-check | dateModified 2024-10-16 |

Note: the accessible-HTML URL of the full "An employer's guide to right to work checks" returned GOV.UK "Page not found". The quote comes from the GOV.UK employer step-by-step guide.

## 10. ICO — storage limitation / retention schedules

NOT VERIFIED. ico.org.uk returned a bot challenge to curl and HTTP 403 to WebFetch. The UK GDPR statutory text is the same as EU Art 5(1)(e) above (legislation.gov.uk/eur/2016/679/article/5) and can be cited in its place.

## 11. FTC Safeguards Rule — 16 CFR Part 314

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| 314.1(b) scope | Non-bank financial institutions under FTC jurisdiction | "...those entities include, but are not limited to, mortgage lenders, 'pay day' lenders, finance companies, mortgage brokers, account servicers, check cashers, wire transferors, travel agencies operated in connection with financial services, collection agencies, credit counselors and other financial advisors, tax preparation firms, non-federally insured credit unions, investment advisors that are not required to register with the Securities and Exchange Commission, and entities acting as finders." | https://www.ecfr.gov/current/title-16/part-314 | eCFR Title 16 up to date as of 2026-12-08 |
| 314.2 | Accountants and tax preparers are covered | "An accountant or other tax preparation service that is in the business of completing income tax returns is a financial institution..." | same | same |
| 314.4(c)(6)(i) | Disposal within 2 years | "Develop, implement, and maintain procedures for the secure disposal of customer information in any format no later than two years after the last date the information is used in connection with the provision of a product or service to the customer to which it relates, unless such information is necessary for business operations or for other legitimate business purposes, is otherwise required to be retained by law or regulation, or where targeted disposal is not reasonably feasible due to the manner in which the information is maintained; and" | same | same |
| 314.4(c)(6)(ii) | Review retention | "Periodically review your data retention policy to minimize the unnecessary retention of data;" | same | same |
| 314.4(c)(3), (5) | Encryption and MFA | "Protect by encryption all customer information held or transmitted by you both in transit over external networks and at rest." / "Implement multi-factor authentication for any individual accessing any information system..." | same | same |
| 314.4(j)(1) | Breach notice to FTC | "...if the notification event involves the information of at least 500 consumers, you must notify the Federal Trade Commission as soon as possible, and no later than 30 days after discovery of the event." | same | same |
| 314.6 | Small-entity exception | "Section 314.4(b)(1), (d)(2), (h), and (i) do not apply to financial institutions that maintain customer information concerning fewer than five thousand consumers." (the disposal rule (c)(6) is NOT exempted) | same | same |

## 12. California CCPA/CPRA — Civ. Code 1798.100(a)(3)

| Topic | Fact | Verbatim quote | URL | Date |
|---|---|---|---|---|
| 1798.100(a)(3) | No retention longer than reasonably necessary | "(3) The length of time the business intends to retain each category of personal information, including sensitive personal information, or if that is not possible, the criteria used to determine that period provided that a business shall not retain a consumer's personal information or sensitive personal information for each disclosed purpose for which the personal information was collected for longer than is reasonably necessary for that disclosed purpose." | https://cppa.ca.gov/regulations/pdf/ccpa_statute.pdf (California Privacy Protection Agency, the regulator). leginfo.legislature.ca.gov: bot challenge with curl, 403 with WebFetch. | PDF header: "effective 01/01/2025 - SB 1223, AB 1008, AB 1824 update posted to cppa.ca.gov January 2025" |

Note: the duty sits inside the notice-at-collection list in (a)(3). It is a substantive limit ("a business shall not retain ... longer than is reasonably necessary"), but it is framed as part of the notice.

---

## NOT VERIFIED
1. **ICO storage-limitation / retention-schedule line**: ico.org.uk blocked (curl bot challenge; WebFetch 403). No ICO quote available.
2. **ICO statement on DUAA Art 22A–22D**: not fetched, ICO blocked. Commencement was verified on legislation.gov.uk instead (5 Feb 2026, S.I. 2026/82).
3. **Current consolidated EU GDPR**: EUR-Lex blocked. Quotes are the original OJ text. Not checked: whether any 2025–2026 EU "omnibus"/simplification act has since amended GDPR (in particular the Art 30(5) under-250 exemption). Do not state the 250 threshold as current EU law until this is checked.
4. **CCPA after 1 Jan 2025**: the CPPA PDF is current to 1 Jan 2025. Amendments from 2025–2026 to 1798.100 were not checked (leginfo blocked).
5. **UETA**: not checked (optional).
6. **IRS standalone Rev. Proc. 97-22 PDF** (irs.gov/pub/irs-drop/rp-97-22.pdf): returns 404. The text was verified in IRB 1997-13 instead. Not checked whether later guidance (e.g. Rev. Proc. 98-25 on machine-sensible records) changes any detail.
7. **HMRC general (non-VAT) statement accepting scanned records**: no gov.uk self-employed or company page found that says so. Only VAT Notice 700/21 s.6 was verified.
8. **Full UK Home Office "Employer's guide to right to work checks"**: the HTML URL tried returned 404. The 2-year rule is verified from the GOV.UK step-by-step page only.
