# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 11 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (34 entries).

## Notes

- Not stated (blocked or unverified on 11 Dec 2026): QuickBooks API details (developer.intuit.com renders no text), Xero and Salesforce limit figures, n8n NetSuite community nodes, Google Form Parser table limits and parser version retirements (summarised fetch only), Textract Insights launch date and its relation to Bedrock Data Automation, Airtable image-file rules (contradictory).
- OpenAI, Google, n8n, Make, Zapier and Airtable quotes came through a summarising fetch; only short phrases from them are quoted on the page ("can still contain mistakes", "always validate values in your application"). Recheck on the live pages if any wording is challenged.
- Google FAQ rich results: Search Central changelog says the feature "will no longer appear in Google Search starting May 7, 2026" and its documentation was removed on 15 June 2026. FAQPage JSON-LD is left in place (site-wide component, harmless) but will not produce a rich result.
- The JSON sample, the purchase order walkthrough and "Example Kitchens Ltd" are illustrations, labelled on the page.
- Overlap with sibling pages after the rewrite: 8.8–9.8% (8-word shingles), below earlier batches.

## Appendix A · Vendor facts

# LLM APIs for data extraction: structured outputs, PDF input, data use

Note: all pages fetched 11 Dec 2026. None of the doc pages showed a "last updated" date unless stated. The quotes came through a fetch tool that summarises pages, so the wording is verbatim as returned. Re-check against the live page before you quote it on the site.

## 1. OpenAI API

Docs moved: platform.openai.com/docs/* now 301-redirects to developers.openai.com/api/docs/* (see section 5).

**Structured Outputs**: "Structured Outputs" guide, OpenAI, https://developers.openai.com/api/docs/guides/structured-outputs
- What it guarantees: Structured Outputs "constrains completed, non-refusal model output to your supplied JSON Schema."
- How it differs from JSON mode: "JSON mode is a more basic version of the Structured Outputs feature." / "JSON mode will not guarantee the output matches any specific schema, only that it is valid and parses without errors." / "only Structured Outputs ensure schema adherence." OpenAI recommends "always using Structured Outputs instead of JSON mode when possible."
- Correct format does not mean correct values: "Structured Outputs can still contain mistakes." Also: "which can result in hallucinations if the input is completely unrelated to the schema." Your application "still needs to ... validate any business rules that the schema does not express."
- Edge cases: "the model might not generate a valid response that matches the provided JSON schema" (paraphrase of the surrounding text: for example on a refusal or when the max-tokens limit is hit). "OpenAI models may occasionally refuse to fulfill the request for safety reasons." Refusals are "programmatically detectable" through a `refusal` field.
- Schema limits:
  - "Structured Outputs supports a subset of the JSON Schema language."
  - "A schema may have up to 5000 object properties total, with up to 10 levels of nesting."
  - "A schema may have up to 1000 enum values across all enum properties."
  - "total string length of all property names, definition names, enum values, and const values cannot exceed 120,000 characters."
  - Keywords that are not supported: "allOf, not, dependentRequired, dependentSchemas, if, then, else"
  - "To use Structured Outputs, all fields or function parameters must be specified as required."
  - "we require developers to set additionalProperties: false to opt into Structured Outputs."
  - "Use an object at the root of your schema."

**PDF and file input**: "File inputs" guide, OpenAI, https://developers.openai.com/api/docs/guides/pdf-files
- "File input support depends on the API endpoint." (paraphrase: the Responses API accepts many file types; Chat Completions accepts PDFs only)
- "For PDF files, the API extracts both text and page images and sends both to models that accept image inputs." (paraphrase: files that are not PDFs get text extraction only)
- "A single request can include more than one file, but each file must be under 50 MB." (paraphrase: the combined limit per request is also 50 MB)
- "PDF parsing with text and page images requires a model that accepts image inputs."
- The page gives no page-count limit.

**API data use**: "Your data" guide, OpenAI, https://developers.openai.com/api/docs/guides/your-data
- "data sent to the OpenAI API is not used to train or improve OpenAI models" (paraphrase: unless you explicitly opt in to share data)
- "By default, abuse monitoring logs are generated for all API feature usage and retained for up to 30 days." (paraphrase: they can be kept longer where the law requires it or to prevent harm)
- Zero Data Retention: "Currently, these controls are subject to prior approval by OpenAI and acceptance of additional requirements." (paraphrase: you request it through sales; some endpoints such as Conversations, Assistants, Files and Fine-tuning are outside ZDR)
- "Modified Abuse Monitoring excludes customer content from abuse monitoring logs across all API endpoints." (also needs approval)

## 2. Anthropic Claude API

**Structured outputs**: "Structured outputs", Anthropic, https://platform.claude.com/docs/en/build-with-claude/structured-outputs (page metadata: `status: stable`, so it is no longer beta)
- "Structured outputs constrain Claude's responses to follow a specific schema, ensuring valid, parseable output for downstream processing."
- "Structured outputs guarantee schema-compliant responses through constrained decoding" ("Always valid: No JSON parsing errors"; "Type safe: Guaranteed field types and required fields").
- There are two modes. JSON outputs use `output_config.format`, described as "Get Claude's response in a specific JSON format, for example to extract data from images or text..." Strict tool use uses `strict: true` and will "Guarantee schema validation on tool names and inputs."
- "Structured outputs are available on every model and eligible for HIPAA readiness."
- Invalid outputs: "Although structured outputs guarantee schema compliance in most cases, there are scenarios where the output might not match your schema", namely refusals (`stop_reason: "refusal"`) and `max_tokens` truncation ("The output might be incomplete and not match your schema.").
- Enum casing: "Structured outputs don't guarantee the capitalization of string `enum` and `const` values".
- Not supported (selection from the page's list): "Recursive schemas", "`oneOf` (use `anyOf` instead)", "External `$ref`", "Numerical constraints (such as `minimum`, `maximum`, `multipleOf`)", "String constraints (`minLength`, `maxLength`)". "If you use an unsupported feature, you'll receive a 400 error with details."
- Explicit limits: 20 strict tools per request, 24 optional parameters, 16 parameters with union types. There is also a "compilation timeout of 180 seconds".
- Incompatible with Citations: "The API returns a 400 error if citations are enabled with `output_config.format`."
- Data retention: "Your prompts and Claude's outputs are not stored. Only the JSON schema is cached, for up to 24 hours since last use." Also: "PHI must not be included in JSON schema definitions."
- Value accuracy: the page does not claim that values are factually correct. No explicit "can hallucinate" sentence was found on this page.

**PDF support**: "PDF support", Anthropic, https://platform.claude.com/docs/en/build-with-claude/pdf-support (status: stable)
- "Maximum request size | 128 MB on the first-party Claude API (varies by platform...)"
- "Maximum pages per request | 600 (100 when the request's context window is under 1M tokens)"
- "Dense PDFs (many small-font pages, complex tables, or heavy graphics) can fill the context window before reaching the page limit."
- "Because Claude receives an image of each page, you can ask for insights on visual elements of a PDF, such as charts, diagrams, and other non-textual content."

**Commercial data use**: "Is my data used for model training?", Anthropic Privacy Center, https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training (dated August 18, 2026)
- "By default, we will not use your inputs or outputs from our commercial products" to train its models (paraphrase of the rest: commercial products include the Anthropic API and Claude for Work; your data can be used if you send feedback or opt in).

**Retention**: "API and data retention", Anthropic, https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
- "Retained data is never used for model training without your express permission."
- "Conversation content (your prompts and Claude's outputs) is not retained by default; the exception is Covered Models, which require 30-day retention."
- Legacy ZDR: "Anthropic does not store customer prompts or responses at rest after the API response is returned. To request ZDR for your organization, contact the Anthropic sales team."
- "Even with ZDR or HIPAA arrangements in place, Anthropic may retain data where required by law or where it has been flagged... Anthropic may retain inputs and outputs for up to 2 years."
- Batch processing and the Files API are not eligible for ZDR (Batch: "29-day retention").

## 3. Google Gemini API

Docs moved: ai.google.dev/gemini-api/docs/* now 301-redirects to aistudio.google.com/docs/* (see section 5).

**Structured output**: "Structured output", Google, https://aistudio.google.com/docs/structured-output
- "Gemini's structured output mode supports a subset of the JSON Schema specification."
- "While output is syntactically correct JSON, always validate values in your application."
- (paraphrase) `minItems`/`maxItems` are enforced. `minLength`, `maxLength`, `uniqueItems` and `minProperties` are not enforced and are stripped. Very large or deeply nested schemas can be rejected with `400 INVALID_ARGUMENT`.
- (paraphrase) The current API shape is `response_format` with `mime_type: application/json` and a `schema` field. The fetched page did not mention the older `responseSchema` / `responseJsonSchema` names, so do not name those fields on the page.

**Document understanding**: "Document processing", Google, https://aistudio.google.com/docs/document-processing
- "up to 1,000 PDF pages or up to 2,000 Office and OpenDocument pages or slides."
- "Up to 50 MB per file, 1,000 pages per PDF..."
- "Gemini renders PDF and Office pages to 2-megapixel images (288 DPI) while preserving aspect ratio."
- "Uploaded files are stored for 48 hours." (Files API)

**Free vs paid data use**: "Gemini API Additional Terms of Service", Google, https://aistudio.google.com/docs/terms ("Effective March 23, 2026")
- Unpaid Services: content is used "to provide, improve, and develop Google products and services and machine learning technologies." Also: "human reviewers may read, annotate, and process your API input and output." And: "Do not submit sensitive, confidential, or personal information to the Unpaid Services."
- Paid Services: "Google doesn't use your prompts ... or responses to improve our products." Also: "Google logs prompts and responses for a limited period of time, solely for detecting and preventing violations of the" Prohibited Use Policy.

## 4. Correctness caveats and prompt injection

- OpenAI: "Structured Outputs can still contain mistakes." / "...can result in hallucinations if the input is completely unrelated to the schema." (structured-outputs guide, above)
- Google: "While output is syntactically correct JSON, always validate values in your application." (structured-output page, above)
- Anthropic: the page guarantees schema compliance only. It warns that enum casing is not guaranteed and that refusals and truncation can break the schema. It makes no correctness claim.

**OWASP**: "LLM01:2025 Prompt Injection", OWASP Gen AI Security Project, https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (Top 10 for LLM Applications, 2025 list)
- "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways."
- "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."
- Mitigations: use "deterministic code to validate adherence to these formats" (expected output formats); "Implement human-in-the-loop controls for privileged operations to prevent unauthorized actions."; "Separate and clearly denote untrusted content to limit its influence on user prompts."

## 5. Renamed, moved or retired (2025–2026)

1. **OpenAI Assistants API was shut down on 26 Aug 2026.** The deprecations page (https://developers.openai.com/api/docs/deprecations) lists Notice date "Aug 26, 2025", Shutdown date "Aug 26, 2026", Replacement "Responses API and Conversations API". Do not recommend Assistants or file_search via Assistants.
2. **OpenAI docs domain:** platform.openai.com/docs/* now 301-redirects to developers.openai.com/api/docs/*. Update any links.
3. **Gemini docs domain:** ai.google.dev/gemini-api/docs/* (and /terms) now 301-redirects to aistudio.google.com/docs/*. The structured output API shape is now `response_format` + `schema`, so older `responseSchema` snippets may be outdated.
4. **Anthropic structured outputs are now GA (stable).** "The `output_format` parameter has moved to `output_config.format`, and beta headers are no longer required. The `output_format` parameter is deprecated." The old beta header was `structured-outputs-2025-11-13`.
5. **Anthropic domains:** docs are at platform.claude.com and the privacy center is at privacy.claude.com (privacy.anthropic.com redirects there).
6. **Anthropic retention changes:** "Covered Models" (Claude Fable/Mythos 5.x) require 30-day retention and are not available under Legacy ZDR unless authorized. A new "Enterprise Frontier Safeguards (EFS ZDR)" arrangement is in beta.
7. **Gemini API terms** effective March 23, 2026.

## Blocked/failed loads
- None blocked. Only 301 redirects, which were followed to the new domains.
- I did not read the second half of the OpenAI structured-outputs page from 0 to 100k characters for a last-updated date. No dates were shown on the OpenAI or Google doc pages.


Researched 11 Dec 2026

Notes on method:
- All pages were fetched on 11 Dec 2026 through a fetch tool that turns pages into markdown. AWS and Microsoft Learn pages came back as raw page text, so quotes from them are exact.
- For Google, n8n, Zapier, Airtable and Make, the tool returned a summary with quoted sentences. Text inside "quotes" is what the tool reported as verbatim. Anything else is marked (paraphrase). Re-open the page before using a quote word for word on the site.
- No prices are included.

---

## 1. Google Cloud Document AI

Source: "Processor list", Google Cloud, https://docs.cloud.google.com/document-ai/docs/processors-list. No last-updated date is shown. A processor version ID on the page reads `pretrained-layout-parser-v3.5-2026-07-09`. The old URL cloud.google.com/document-ai/docs/... now 301-redirects to docs.cloud.google.com.

1. **Form Parser:** "Extract general key-value pairs (entity and checkbox), tables, and generic entities from documents in addition to OCR text." Form Parser v1.0 is labelled "Legacy version. For best quality and full feature set, use the Form Parser v2.0."
2. **Layout Parser:** "Extracts document content elements (text, tables, and lists) and creates context-aware chunks." It also says "This parser supports PDF, HTML, DOCX, PPTX, and XLSX/XLSM files."
3. **Custom Extractor (generative AI):** "Extract fields from documents using generative AI or custom models". Limits on the generative option: "Only the English language is officially supported." and "Region availability is in the `US`, `EU`, `northamerica-northeast1` and `asia-southeast1`."
4. **Invoice Parser:** "The invoice Parser extracts both header and line item fields."
5. **Expense Parser:** "Extract text and values from expense documents such as expense date, supplier name, total amount, and currency."
6. **Bank Statement Parser (it exists):** "Extract from bank statements including name, account, transactions, etc." The v3.0 version "assumes that the input file contains a single bank statement."
7. **Retirements (flag):**
   - Expense Parser v1.4: "Discontinued in the United States (US) and European Union (EU) starting April 30, 2025."
   - Invoice Parser v1.2: "Deprecation is planned soon."

Source: "Form Parser", https://docs.cloud.google.com/document-ai/docs/form-parser. No date shown.

8. "Form Parser extracts key-value pairs (KVPs), tables, selection marks (like checkboxes), generic fields, and text".
   - (paraphrase) Only simple tables are supported. Cells that span rows or columns are not.
   - (paraphrase) Radio buttons are not supported.
   - "Form Parser 2.0 supports over 200 languages."

Source: "Custom extractor overview", https://docs.cloud.google.com/document-ai/docs/custom-extractor-overview. No date shown.

9. **Training methods:** the page lists "Fine tune and foundation model (generative AI)" as a training method. It says "foundation models typically require fewer training documents".
10. **Confidence per field:** "The confidence score communicates how strongly your model associates each entity with the predicted value." and "This allows users to set triggers for manual review of individual entities when the value is low." (paraphrase) Scores run from 0 to 1.
    - The page does not name Gemini.

---

## 2. Azure AI Document Intelligence: now "Azure Document Intelligence in Foundry Tools"

Source: "What Is Azure Document Intelligence in Foundry Tools?", Microsoft Learn, https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview, updated_at 2026-12-04.

11. **Rename (flag):**
    - The current product name is "Azure Document Intelligence in Foundry Tools". The service is described as "a cloud-based [Foundry Tools] service that you can use to build intelligent document processing solutions."
    - The rename chain is Form Recognizer → Azure AI Document Intelligence → "Azure Document Intelligence in Foundry Tools".
    - Some Studio and SDK links still use formrecognizer.appliedai.azure.com and azure.ai.formrecognizer.
12. **Unified with Content Understanding (flag):**
    - "Azure Document Intelligence and Content Understanding is unified as a single platform for analyzing documents, images, audio, and video."
    - "Azure Document Intelligence provides high-accuracy and reliable deterministic extraction from structured documents."
    - "Azure Content Understanding offers LLM-powered analyzers for complex, unstructured, and multimodal content."
13. **What it does:** "Azure Document Intelligence applies optical character recognition (OCR) based on machine learning along with document understanding technologies to extract text, tables, structure, and key/value pairs from documents."
14. **Prebuilt models (v4.0), "Financial services and legal" table:**
    - "Bank statement | Extract account information and details from bank statements."
    - "Check | Extract relevant information from checks."
    - "Contract | Extract agreement and party details."
    - "Credit card | Extract payment card information."
    - "Invoice | Extract customer and vendor details."
    - "Pay stub | Extract pay stub details."
    - "Receipt | Extract sales transaction details."
    - Layout: "Layout | Extract text, tables, and document structure."
    - There is also a "Unified US tax" model.
15. **Custom models:**
    - "Custom models are trained by using your labeled datasets to extract distinct data from forms and documents that are specific to your use cases. You can combine standalone custom models to create composed models."
    - Types: "Custom neural | Extract data from mixed-type documents.", "Custom template | Extract data from static layouts.", "Custom composed | Extract data by using a collection of models."
    - Classification: "Custom classifiers identify document types before invoking an extraction model."
16. **Normalisation:** "For prebuilt models such as **prebuilt-invoice** or **prebuilt-receipt**, field schemas are defined and maintained by Microsoft. Common fields are mapped to specific types—for example, **InvoiceDate** is returned as a **date** type and **SubTotal** as a **currency** type—so normalization happens automatically without any configuration."
17. **Version retirements (flag), from the "Version support and retirement" table:**
    - v4.0 (2024-11-30): "GA — current"
    - v3.0 (2022-08-31): "GA — retiring | March 30, 2029 (announced March 30, 2026)"
    - v2.1: "GA — retiring | September 15, 2027 (announced September 15, 2024)"
    - "To avoid production disruption, migrate to v4.0 before the retirement dates in the preceding table."

Source: "Interpret and improve model accuracy and confidence scores", Microsoft Learn, https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence, updated_at 2026-10-19.

18. **Confidence scores:**
    - "Document Intelligence analysis results return an estimated confidence for predicted words, key-value pairs, selection marks, regions, and signatures. Currently, not all document fields return a confidence score."
    - "Field confidence indicates an estimated probability between 0 and 1 that the prediction is correct. For example, a confidence value of 0.95 (95%) indicates that the prediction is likely correct 19 out of 20 times. For scenarios where accuracy is critical, confidence can be used to determine whether to automatically accept the prediction or flag it for human review."
    - "Confidence scores for tables, table rows, and table cells are available starting with the **2024-11-30 (GA)** API version for **custom models**."
    - On training accuracy: "It's best to target a score of 80% or higher. For more sensitive cases, like financial or medical records, we recommend a score of close to 100%."

Source: "What is Azure Content Understanding in Foundry Tools?", Microsoft Learn, https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview, updated_at 2026-12-04.

19. **What it is:** "It uses generative AI to process and ingest many types of content, including documents, images, videos, and audio, into a user-defined output format."
20. **Field extraction:** "Define a schema to extract, classify, or generate field values with no complex prompt engineering."
    - Confidence: "Provides reliability estimates from 0 to 1 for each extracted field value."
    - Grounding: "Identifies the specific regions in the content where each value was extracted or generated."
    - Both are "Enabled using the `estimateFieldSourceAndConfidence` setting in document analyzers."
21. **Versions:** "Use API version `2025-11-01` (GA) for production workloads, and use API version `2026-06-01-preview` to evaluate new capabilities announced in the Build 2026 wave."
    - Agentic mode is preview only.
    - It requires a Microsoft Foundry resource: "you bring your own deployments of supported generative models".

---

## 3. Amazon Textract (now split into Core and Insights) and Bedrock Data Automation

Source: "What is Amazon Textract?", AWS docs, https://docs.aws.amazon.com/textract/latest/dg/what-is.html. No date shown.

22. **New structure (flag):**
    - "It is available as Amazon Textract Core and Amazon Textract Insights, a generative AI capability."
    - "Forms, Queries, and Custom Queries are available in Amazon Textract Core only."
    - "Amazon Textract Insights is currently available only in the US East (N. Virginia) and US West (Oregon) AWS Regions."
23. **Core:** "Amazon Textract Core detects and extracts printed text, handwriting, forms, tables, and layout information from images and scans of documents. It also includes specialized processing for invoices and receipts, identity documents, and mortgage loan packages."

Source: "AnalyzeDocument" API reference, https://docs.aws.amazon.com/textract/latest/dg/API_AnalyzeDocument.html

24. **FeatureTypes:** "Add TABLES to the list to return information about the tables that are detected in the input document. Add FORMS to return detected form data. Add SIGNATURES to return the locations of detected signatures. Add LAYOUT to the list to return information about the layout of the document."
    - "Valid Values: `TABLES | FORMS | QUERIES | SIGNATURES | LAYOUT`"
    - Queries: "A QUERY_RESULT Block object contains the answer to the query and an ID that connects it to the query asked. This Block also contains a confidence score."
    - Every Block in the response has a `Confidence` field.
25. **A2I human review in maintenance mode (flag):** "A2I entered maintenance mode in July 2026 and no longer accepts new customers. If your account is not an existing A2I customer, requests fail with an `InvalidParameterException`."
    - This affects `HumanLoopConfig`, the built-in human-review option.

Source: "Analyzing invoices and receipts", https://docs.aws.amazon.com/textract/latest/dg/invoices-receipts.html

26. **AnalyzeExpense:**
    - "Amazon Textract Core extracts relevant data such as vendor and receiver contact information from almost any invoice or receipt without the need for any templates or configuration."
    - It "maps relationships between field names in different documents such as bill number, invoice number, receipt number, outputting standard taxonomy as `INVOICE_RECEIPT_ID`."
    - Standard line-item fields include `ITEM`, `QUANTITY`, `PRICE`, `UNIT_PRICE` and `PRODUCT_CODE`.
    - "The confidence score associated with each piece of data detected on the document, represented as `Confidence`"
    - "The entire row of individual line items purchased, represented as `EXPENSE_ROW`"

Source: "Amazon Textract Core", https://docs.aws.amazon.com/textract/latest/dg/amazon-textract-core.md

27. **AnalyzeLending:** "Upload and process mortgage loan packages, through automatic routing of the document pages to the appropriate Amazon Textract analysis operations using the Analyze Lending workflow."
    - "Use Custom Queries to customize the pretrained Queries feature using your data to support your downstream processing needs."

Source: "Amazon Textract Insights", https://docs.aws.amazon.com/textract/latest/dg/amazon-textract-insights.md

28. **Insights:**
    - "A single asynchronous API call can split a multi-document file, classify each document, extract structured data against a schema, generate LLM-ready output, and detect or redact sensitive data."
    - Custom extraction covers "exactly the fields you define in a blueprint, such as the employer ID on a W-2 or the line items on an invoice. Each field comes with a confidence score."
    - "Built-in safeguards such as bounding boxes and per-field confidence scores help you check where each value came from and decide which results need human review."
    - "Amazon Textract Insights is currently available through the API only, with plans to expand to the Amazon Textract console in the future."
    - Launch date UNVERIFIED. The AWS blog "Announcing Amazon Textract Insights: Verifiable generative AI for documents" exists, but its body and date did not load.

Source: "Transform unstructured data into meaningful insights using Amazon Bedrock Data Automation", https://docs.aws.amazon.com/bedrock/latest/userguide/bda.html

29. **BDA:**
    - "BDA uses generative AI to automate the transformation of multi-modal data into structured formats".
    - Document processing: it automates IDP "without the need to orchestrate complex document processing tasks like classification, extraction, normalization, or validation."
    - "With built-in safeguards, such as visual grounding and confidence scores".
    - The BDA page does not mention Textract Insights. How the two relate (overlap, successor, or separate products) is UNVERIFIED. Present them as two separate AWS options.

---

## 4. Workflow platforms

### n8n

Source: "Extract From File", n8n Docs, https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.extractfromfile/

30. **Operations:** "Extract From CSV", "Extract From HTML", "Extract From JSON", "Extract From ICS", "Extract From ODS", "Extract From PDF", "Extract From RTF", "Extract From Text File", "Extract From XLS", "Extract From XLSX", "Move File to Base64 String".
    - The PDF operation is described as "Extract fields from Portable Document Format files".
    - **No OCR is stated.** The page does not say it reads scanned or image PDFs. Do not claim built-in OCR.

Source: "Information Extractor", n8n Docs, https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.information-extractor/

31. **What it does:** "Use the Information Extractor node to extract structured information from incoming data."
32. **Schema Type options:**
    - "From Attribute Descriptions"
    - "Generate From JSON Example" ("Input an example JSON object to automatically generate the schema.")
    - "Define using JSON Schema" ("Manually input the JSON schema.")
    - The fetched text did not state that a chat-model sub-node is required. It is a LangChain root node, but that requirement is UNVERIFIED.

### Make

Source: "Make AI Content Extractor", Make Apps Documentation, https://apps.make.com/Twfdcm7QGCp_9QKZ3GGrY. The fetch summarised this page, so all points are (paraphrase).

33. **Modules:**
    - "Extract text from a document": PDF, JPEG/JPG, PNG, BMP, TIFF, HEIF, DOCX, XLSX, PPTX, HTML. Best for tables and multi-column layouts.
    - "Extract information from an invoice": vendor name, line items, totals, tax, due date.
    - "Extract information from a receipt".
    - "Extract text from an image": not intended for tables.
    - Limits: up to 2,000 pages for PDF and TIFF, 500 MB maximum file size. Password-locked PDFs must be unlocked first.

Source: "JSON", https://apps.make.com/json

34. **Parse JSON:** "The Parse JSON module will identify the JSON structure from your provided JSON." A data structure "describes how the JSON data is organized" and "enables mapping individual JSON items to other modules in your scenario".

### Zapier

Source: "Set up your Email Parser account in Zapier", Zapier Help Center, https://help.zapier.com/hc/en-us/articles/8496306000269-Set-up-your-Email-Parser-account-in-Zapier. Updated 1 Dec 2026.

35. **Email Parser:**
    - "Email Parser by Zapier allows you to send emails to your custom "@robot.zapier.com" address and extract any data."
    - "It works based on templates that you create which teaches the parser how to recognize patterns in your emails."
    - "Email Parser only accepts 15 templates."

Source: "Use AI by Zapier to analyze and return data", https://help.zapier.com/hc/en-us/articles/8496342944013-Use-AI-by-Zapier-to-analyze-and-return-data. Updated 28 Oct 2026. The fetch summarised this page, so points are (paraphrase) unless quoted.

36. **Structured output:**
    - You add named output fields, each with a field type, and an optional "Is this output field required?" checkbox.
    - The "Return a list of results" setting returns line items as an array of objects.
    - If no output fields are set, the step returns one combined output.
37. **Files:**
    - Uploaded knowledge sources accept .DOCX, .TXT, .ODT, .PPTX, .MD and .PDF up to 100 MB.
    - For PDFs it "Works best with documents created or exported as PDFs", that is, not scanned files.
    - It cannot extract from websites or URLs.

### Airtable

Source: "Using Airtable AI in fields", Airtable Support, https://support.airtable.com/articles/8052242094-using-airtable-ai-in-fields. The page said "Last updated 10 days ago", so about 1 Dec 2026. Points are (paraphrase) unless quoted.

38. **Field agents:**
    - "Field agents are AI-powered fields in Airtable".
    - The "Analyze attachment" field agent creates a document extractor with editable boilerplate instructions.
    - Formats: PDF, DOCX, PPTX, XLSX, plus JPG, PNG, TIFF, BMP and WEBP.
    - "A new field agent runs only when you trigger it." Automatic runs need "Run automatically" turned on.
39. **Limits:**
    - Documents must fit the model's context window.
    - Images embedded inside attachments are not processed. Extraction is text only.
    - AI in fields is available on paid plans.
    - The fetch reported both of these about image files, which contradict each other, so this point is UNVERIFIED: "To analyze image files (PNG, JPG, and WebP), an admin needs to enable Airtable Labs first" (Business and Enterprise Scale), and that these formats are available by default on Free and Team.
    - An older search snippet says table row and column structure in PDFs "isn't always preserved". It was not seen in the current fetch, so it is UNVERIFIED.

---

## 5. Renames and retirements, 2025–2026 (most valuable)

- **Azure:** Form Recognizer → Azure AI Document Intelligence → **"Azure Document Intelligence in Foundry Tools"**. It is now "unified" with **Azure Content Understanding in Foundry Tools** (generative AI, GA API 2025-11-01, preview 2026-06-01). API v3.0 retires 30 Mar 2029 (announced 30 Mar 2026). v2.1 retires 15 Sep 2027.
- **AWS:** Textract is now presented as **Amazon Textract Core** plus **Amazon Textract Insights**, a generative AI, blueprint-based service. Insights is API only and runs in us-east-1 and us-west-2. Its launch date is UNVERIFIED.
- **AWS:** Amazon Augmented AI (A2I), Textract's built-in human review, entered maintenance mode in July 2026 and takes no new customers.
- **Google:** Expense Parser v1.4 has been discontinued in the US and EU since 30 Apr 2025. Invoice Parser v1.2 deprecation is "planned soon". Form Parser v1.0 is "Legacy". Docs moved to the docs.cloud.google.com domain.

## Blocked/failed loads

- https://help.zapier.com/hc/en-us/articles/8496234003469-... returned 404 (old Email Parser article URL). The setup article above was used instead.
- AWS blog "Announcing Amazon Textract Insights…": the body and date did not load. Not retried.
- Google Document AI pages show no last-updated dates.
- Make's Parse JSON page has no one-sentence module description.


## Appendix B · Rules

Researched 11 Dec 2026

# Integrations facts for "AI data extraction software" guide (delivery into business systems)

All quotes verbatim unless marked "(paraphrase)". Pages fetched 11 Dec 2026. Fetch tool returns extracted text, so where a quote says "(extracted)" it came through a summariser and should be spot-checked before publishing.

---

## 1. APIs for writing records

### Salesforce (developer.salesforce.com blocked: 403; help.salesforce.com renders nothing; Trailhead used)
- **Trailhead, "Use Bulk API 2.0" (module API Basics), Salesforce** — https://trailhead.salesforce.com/content/learn/modules/api_basics/api_basics_bulk — no date shown
  - "Bulk API is based on REST principles and is optimized for working with large sets of data."
  - "you use Bulk API to add thousands or millions of records"
  - "SOAP and REST API use synchronous requests and are optimized for real-time client applications" ... "when the data sets contain hundreds of thousands of records, they're less practical"
- **Trailhead, API Basics overview unit, Salesforce** — https://trailhead.salesforce.com/content/learn/modules/api_basics/api_basics_overview
  - REST API: "you can create, read, update, and delete (CRUD) records"
  - Limits: "Total limits cap the number of calls made within a rolling 24-hour period."
  - "Total limits vary by org edition and license type, including any add-on licenses you purchase."
  - Safe wording: Salesforce caps API calls in a rolling 24-hour window, and the cap depends on edition and licences. Do not state a number.

### HubSpot
- **"Understanding the CRM APIs", HubSpot Developers** — https://developers.hubspot.com/docs/api/crm/understanding-the-crm — no date shown
  - "To manage this data, HubSpot accounts include objects, which represent types of relationships or processes."
  - "You use the object APIs to create and manage an object's records."
- **"CRM API | Imports", HubSpot Developers** — https://developers.hubspot.com/docs/api/crm/imports
  - "Imports are used to populate a HubSpot account with object data that can be used with the sales, marketing, and service tools."
- **"API usage guidelines and limits", HubSpot Developers** — https://developers.hubspot.com/docs/api/usage-details — no date shown
  - "The burst limit, detailed in the *Per 10 seconds* column below, applies individually per app."
  - "The daily limit, detailed in the *Per day* column below, is shared across all apps within the same HubSpot account."
  - Table, privately distributed apps (extracted): Free and Starter: 100 per app per 10 s, 250,000 per account per day. Professional: 190 per 10 s, 625,000 per day. Enterprise: 190 per 10 s, 1,000,000 per day. (These are usage limits, not prices.)

### QuickBooks Online (Intuit developer docs are client-rendered; every fetch returned only "Intuit Developer". BLOCKED)
- Bill/Invoice/PurchaseOrder entities are at developer.intuit.com/app/developer/qbo/docs/api/accounting/all-entities/{bill|invoice|purchaseorder} but could not be read. UNVERIFIED from primary.
- Indirect evidence only: Zapier's QuickBooks Online app has "Create Bill", "Create Invoice" and "Create Purchase Order" actions (see section 2), which shows the API supports creating them, but don't cite Zapier as the Intuit source.

### Xero (developer.xero.com is client-rendered; page text empty. Used Xero's official OpenAPI spec)
- **Xero-OpenAPI, xero_accounting.yaml (spec version 21.0.0), XeroAPI official GitHub org** — https://raw.githubusercontent.com/XeroAPI/Xero-OpenAPI/master/xero_accounting.yaml
  - Invoices endpoint operation summaries: "Creates one or more sales invoices or purchase bills"; "Updates or creates one or more sales invoices or purchase bills"
  - Attachments: "Creates an attachment for a specific invoice or purchase bill by filename"
  - Bank transactions: "Creates one or more spent or received money transaction"; "Creates an attachment for a specific bank transaction by filename"
  - Invoice Type enum includes ACCPAY (bill) and ACCREC (sales invoice) (paraphrase).
  - Safe wording: in Xero, bills and sales invoices go through the same Invoices endpoint; files can be attached to invoices, bills and bank transactions.
- Xero rate limits page (https://developer.xero.com/documentation/guides/oauth2/limits/): BLOCKED, no figures verified. Don't state Xero limits.

### Oracle NetSuite SuiteTalk REST
- **"Overview of SuiteTalk REST Web Services", Oracle NetSuite Help** — https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_1540391670.html — no date shown
  - "NetSuite REST web services provide an integration channel that extends the capabilities of SuiteTalk. REST web services provide a REST-based interface for interacting with NetSuite."
  - "Use CRUD (create, read, update, delete) operations to manage NetSuite records and move between records."
- **"Creating a Record Instance", Oracle NetSuite Help** — https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1545141395.html
  - "In REST web services, you can create a new record using the POST HTTP method. The POST method expects a request body (a JSON object) that conforms to the record's metadata schema and contains values for at least each mandatory field of the given record type."
  - A successful create returns HTTP 204 with the new record's URL in the Location header (paraphrase).

---

## 2. Native connectors in workflow platforms

### n8n (docs.n8n.io built-in app node pages)
| System | Built-in node? | URL | What it writes (extracted) |
|---|---|---|---|
| Salesforce | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.salesforce/ | Account, Contact, Lead, Opportunity, Case, Task, Attachment, Custom Object: create (plus upsert for several) |
| HubSpot | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.hubspot/ | Contact (upsert), Company, Deal, Engagement, Ticket (create) |
| QuickBooks Online | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.quickbooks/ | Bill, Invoice, Customer, Vendor, Estimate, Payment, Employee: create. **No Purchase Order resource**; "Purchase" is Get/Get All only |
| Xero | YES, but narrow | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.xero/ | Only Contact and Invoice (create, get, get all, update). Page points to the "HTTP Request node, for operations the Xero node doesn't support" |
| NetSuite | **NO built-in node** | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.netsuite/ returns: "The URL `builtin/app-nodes/n8n-nodes-base.netsuite` does not exist." | Community nodes exist (e.g. `n8n-nodes-netsuite-rest`, announced on community.n8n.io as a verified community node). Forum source, so UNVERIFIED as primary. Safe wording: "no built-in node; use the HTTP Request node or a community node" |
| Airtable | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.airtable/ | create/append records |
| Postgres | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.postgres/ | "Insert: Inserts rows in a table."; Insert or Update |
| MySQL | YES | https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.mysql/ | Insert, Insert or Update |

Standard opening line on every n8n node page, e.g.: "Use the Salesforce node to automate work in Salesforce, and integrate Salesforce with other applications."

### Make (make.com/en/integrations/...)
| System | App exists? | URL | Notes (extracted) |
|---|---|---|---|
| Salesforce | YES | https://www.make.com/en/integrations/salesforce | "Create a record", "Create or update a record", "Bulk create records (advanced)" |
| HubSpot CRM | YES (verified) | https://www.make.com/en/integrations/hubspotcrm | Page showed triggers only; create modules not visible, so don't name them |
| QuickBooks | YES | https://www.make.com/en/integrations/quickbooks | "Create a Bill" visible; invoice/PO modules not visible on the page (74 actions, only 7 shown) |
| Xero | YES | https://www.make.com/en/integrations/xero | Triggers visible (e.g. "Watch Invoices", "Watch Bank Transactions"); 12 actions listed but not named |
| NetSuite | YES | https://www.make.com/en/integrations/netsuite | "Create or Update a Record", "Create a Custom Record", "Attach a File" |
| Airtable | YES (verified) | https://www.make.com/en/integrations/airtable | "Create a record": "Creates a new record in Airtable." |
| PostgreSQL | YES (verified) | https://www.make.com/en/integrations/postgres | "Insert row into a table" |
| MySQL | YES | https://www.make.com/en/integrations/mysql | "Insert row into a table" |

### Zapier (zapier.com/apps/.../integrations)
| System | App exists? | URL | Create actions (extracted) |
|---|---|---|---|
| Salesforce | YES | https://zapier.com/apps/salesforce/integrations | "Create Record": "Creates a new record of a specified Salesforce object." Premium status not stated on page |
| HubSpot | YES | https://zapier.com/apps/hubspot/integrations | Create Company, Contact, Deal, Ticket, CRM Object, Custom Object |
| QuickBooks Online | YES | https://zapier.com/apps/quickbooks/integrations | Create Bill (Item Based / Account Based), Create Invoice, Create Purchase Order |
| Xero | YES | https://zapier.com/apps/xero/integrations | Create Bill, Create Sales Invoice |
| NetSuite | YES | https://zapier.com/apps/netsuite/integrations | Page: "NetSuite is a cloud-based ERP that provides accounting services, financial management, CRM..."; 3 triggers, 11 actions, 7 queries (extracted). Premium/beta not stated |
| Airtable | YES | https://zapier.com/apps/airtable/integrations | "Create Record": "Creates a new record with auto-populating fields." |
| PostgreSQL | YES | https://zapier.com/apps/postgresql/integrations | "New Row": "Adds a new row." |
| MySQL | YES | https://zapier.com/apps/mysql/integrations | "New Row": "Adds a new row." |

Summary: every system has an app on Make and Zapier. n8n has built-in nodes for all except **NetSuite**. Coverage differs by connector (n8n Xero: contacts and invoices only; n8n QuickBooks: no purchase orders). Safe page wording: "native connectors cover common objects; anything else falls back to the vendor API through an HTTP request step."

---

## 3. Webhooks
- **n8n "Webhook" node docs** — https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/
  - "Use the Webhook node to create webhooks, which can receive data from apps and services when an event occurs."
  - "It's a trigger node, which means it can start an n8n workflow."
- **Make Help Center, "Webhooks"** — https://help.make.com/webhooks (redirected from make.com/en/help/tools/webhooks) — date shown: February 3, 2025
  - "Custom webhooks allow you to create a URL to which you can send any data."
  - Webhooks "create a URL that you can call from an external app or service, or from another scenario."
- **Zapier Help, "Trigger Classic Zaps from webhooks"** — https://help.zapier.com/hc/en-us/articles/8496288690317-Trigger-Zaps-from-webhooks — last updated December 01, 2026
  - "It works by giving you a unique URL that your trigger app can make POST requests to."
  - Plan availability (icons, so paraphrase): not available on Free; available on Professional, Team and Enterprise.
  - RECENT: the article title now says "Classic Zaps", which suggests Zapier is distinguishing classic Zaps from newer products. Don't over-read it.

---

## 4. RPA for systems without APIs (Microsoft Power Automate)
- **"Power Automate for desktop", Microsoft Learn training** — https://learn.microsoft.com/en-us/training/modules/robotic-process-automation/2-pad — updated 2026-10-27
  - "Power Automate for desktop flows are for automation where no connector or API is available to use. Many legacy applications don't have a method for accessing their data or functionality except through their user interface."
  - "Power Automate for desktop flows use robotic process automation (RPA) techniques to automate user actions on these legacy applications."
  - "Power Automate for desktop flows are a valid way to perform integrations and automation when no other alternative is available, or when developing an integration would be expensive and time-consuming."
  - "You will also need Premium licensing to interact with the Power Automate cloud portal."
- **"Introduction to desktop flows", Microsoft Learn** — https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction — updated 2026-08-24
  - "It allows you to automate both legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders. You can interact with the machine by using application UI elements, images, or coordinates."
  - Mentions "an employee of a large enterprise who automates data entry on an ERP system".

---

## 5. Google FAQ rich results (MAJOR RECENT CHANGE)
- **"Changes to HowTo and FAQ rich results", Google Search Central Blog** — https://developers.google.com/search/blog/2023/08/howto-faq-changes — August 8, 2023
  - FAQ "rich results will only be shown for well-known, authoritative government and health websites."
- **Google Search Central, "Latest Google Search Documentation Updates" (changelog)** — https://developers.google.com/search/updates (the old FAQPage doc URL https://developers.google.com/search/docs/appearance/structured-data/faqpage now serves this changelog text instead of the FAQ doc)
  - May 8, 2026, "Deprecating the FAQ rich result feature". What: "Added a deprecation notice to the FAQ rich result documentation." Why: "This feature will no longer appear in Google Search starting May 7, 2026."
  - June 15, 2026, "Removing documentation for the FAQ rich result feature". What: "Removed documentation for the FAQ rich result feature." Why: "The FAQ rich result feature is no longer shown in Google Search results..."
  - Implication: as of Dec 2026, FAQ rich results are gone for all sites, including government and health. FAQPage markup gives no rich result. Any page copy or schema that promises FAQ rich results is out of date.

---

## Blocked/failed loads
- developer.salesforce.com (Bulk API 2.0 intro): 403. A curl attempt was denied by the permission system and not retried.
- help.salesforce.com: page did not render (CSS error shell)
- developer.intuit.com (Bill entity, REST API features): client-rendered, no content. QuickBooks API facts UNVERIFIED
- developer.xero.com (rate limits, invoices doc): client-rendered, no content. Xero rate limits UNVERIFIED
- docs.n8n.io/integrations/builtin/app-nodes/ index: no list rendered (used the individual node pages instead)
- n8n.io/integrations/netsuite/: 404
- help.make.com/xero: 404
