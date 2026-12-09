# 06 · Fact check and evidence

Re-verified from scratch on 9 December 2026. Every row was checked on the primary page named, opened directly: no search snippets, nothing carried from other packages. Billing is stated as basis only; no prices are used. Re-verify vendor rows before **1 March 2027**.

| # | Claim on the page | Primary source opened | Source date | Verdict |
|---|---|---|---|---|
| 1 | Azure Document Intelligence bills per page analysed; prebuilt models (invoices, receipts) and custom models | azure.microsoft.com/pricing/details/ai-document-intelligence ("billed by pages analyzed"; "Prebuilt models extract information to a defined schema") | current | Confirmed |
| 2 | Azure analyses every page unless a page range is sent; free tier of 500 pages a month | same page ("all pages are analyzed unless a page range is specified"; "0 - 500 pages free per month") | current | Confirmed (free tier excludes premium features; not material) |
| 3 | Google Document AI bills per page; custom processors also billed for hosting by the hour | cloud.google.com/document-ai/pricing (per 1,000 pages; "With custom processors, you pay for hosting and prediction", hosting per hour) | current | Confirmed |
| 4 | Amazon Textract bills per page; prebuilt AnalyzeExpense for invoices and receipts; custom adapters trained on samples | aws.amazon.com/textract/pricing ("You pay only for the pages you process"); docs.aws.amazon.com/textract invoices-receipts and how-it-works-analyzing ("training the adapter on the annotated samples") | current | Confirmed. Copy changed to "custom models or adapters", since Textract's custom option is adapters |
| 5 | Language models bill by text processed | Not opened in this check. The billing unit (tokens) is how every major model API is priced; no figure is stated on the page | — | Not re-verified; low risk, unit only |
| 6 | AI Builder moving to Copilot Credits; add-on and seeded credits reached end of life 1 Nov 2026; existing credits honoured to contract end | learn.microsoft.com/ai-builder/endofaibcredits ("progressive end of AI Builder credits"; "Existing seeded AI Builder credits will be honored through to end of contract term") | updated 2 Oct 2026 | **Corrected.** Old copy said credits simply "reach end of life on 1 November 2026". Same fix applied to /products/ai-workflow-business-process-automation and /solutions/ai-workflow-automation |
| 7 | Accounting systems include invoice-reading agents, e.g. Business Central Payables Agent (drafts, does not post) | learn.microsoft.com/dynamics365/business-central/payables-agent ("The agent doesn't post either document type") | updated 4 Dec 2026 | Confirmed |
| 8 | OWASP Top 10 for LLM Applications 2025: prompt injection is LLM01; includes indirect injection via files and websites; no known fool-proof prevention | genai.owasp.org/llmrisk/llm01-prompt-injection ("it is unclear if there are fool-proof methods of prevention") | 2025 list | Confirmed |
| 9 | OpenAI: API data not used for training since 1 Mar 2023 unless opted in; abuse-monitoring logs kept up to 30 days by default | developers.openai.com/api/docs/guides/your-data; openai.com/enterprise-privacy | updated 8 Jan 2026 | Confirmed |
| 10 | Anthropic commercial terms: may not train models on customer content from its services | anthropic.com/legal/commercial-terms, section B ("Anthropic may not train models on Customer Content from Services") | effective 17 Jun 2025 | Confirmed (previously only fragments) |
| 11 | GDPR: a processor acting for you needs a processor agreement | Regulation (EU) 2016/679 Art. 28(3), official Publications Office text ("governed by a contract or other legal act") | 2016 | Confirmed |
| 12 | US healthcare: a vendor handling PHI needs a business associate agreement | eCFR 45 CFR 160.103 (definition) and 164.502(e) ("written contract or other written agreement") | eCFR 1 Dec 2026 | Confirmed on the regulation (HHS.gov blocked automated access) |
| 13 | E-invoicing mandates across Europe make structured invoices more common | See products-ai-finance-accounting-seo/06 (re-verified 9 Dec 2026, rows on Belgium, Poland, France, Germany, UK) | 2026 | Confirmed with that re-check |

## Company claims

Process statements already on the site (audit, gates, build in client accounts, client pays usage, handover, self-hosted n8n option, review of uncertain fields). New ones are listed as [CONFIRM] in 08.

## Claims deliberately not used

| Claim | Reason |
|---|---|
| Per-page prices for Azure, Google and AWS | No-price rule; Azure rates did not render |
| Gartner Magic Quadrant for IDP placements | Vendor-published; not checked on gartner.com |
| Amazon Bedrock Data Automation billing | Not found in search |
| Any accuracy percentage for OCR or LLM extraction | No neutral source; site rule forbids accuracy figures |
| "LLM confidence scores are uncalibrated" as a research claim | Stated as our practice ("not relied on"), not as a cited finding |
