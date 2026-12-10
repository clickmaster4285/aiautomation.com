# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (34 entries).

## Notes

- Salesforce connected-app / external client app changes could not be verified (help.salesforce.com unreadable) and are not mentioned.
- ICO DPIA guidance (403) not used; UK GDPR Art 28 quoted from legislation.gov.uk instead.
- OpenAI rate-limit wording came back only as a summary; the 429/backoff point is attributed to Anthropic’s docs.
- Vertex AI naming: the governance page mentions an "Agent Platform Administrator" role; the page keeps the name Vertex AI.
- No provider prices or token rates are given; caching and batching are described without percentages.
- Anthropic data residency offers global or US only; the page says so rather than implying an EU option.

## Appendix A · Vendor facts

Opened 10 December 2026. Some quotes came back through a summarising fetch tool; the page paraphrases.

- **MCP specification 2026-07-28**: "Model Context Protocol (MCP) is an open protocol that enables seamless integration between LLM applications and external data sources and tools." Authorization: "Authorization servers MUST implement OAuth 2.1"; "MCP servers MUST NOT accept or transit any other tokens." Security best practices: "Token passthrough is explicitly forbidden". Dynamic Client Registration deprecated in this version.
- **OpenAI connectors and MCP**: "By default, OpenAI will request your approval before any data is shared with a connector or remote MCP server." "Only use remote MCP servers you trust with the Responses API." connector_id deprecated for models released after 1 Sep 2026.
- **OpenAI function calling**: "a powerful and flexible way for OpenAI models to interface with external systems."
- **OpenAI your data**: API data "is not used to train or improve OpenAI models" since 1 March 2023 unless you opt in.
- **OpenAI data residency**: regions include US, Europe (EEA + Switzerland), Australia, Canada, Japan, India, Singapore, South Korea, UK, UAE; some storage-only; "Contact sales ... to become eligible."
- **OpenAI prompt caching**: "reuses work when requests share the same prompt prefix." **Batch**: "Each batch completes within 24 hours (and often more quickly)."
- **Anthropic MCP connector** (beta): connects to remote MCP servers from the Messages API; "Local STDIO servers cannot be connected directly."
- **Anthropic tool use**: "Tool use (also called function calling) lets Claude call functions that you define or that Anthropic provides."
- **Anthropic training** (18 Aug 2026): "By default, we will not use your inputs or outputs from our commercial products to train our models."
- **Anthropic data residency**: inference_geo "global" (default) or "us"; no EU option.
- **Anthropic rate limits**: "If you exceed any of the rate limits, you get a 429 error ... When the response has a retry-after header, wait that many seconds before retrying." Errors page: use backoff and a retry limit.
- **Anthropic prompt caching**: "significantly reduces processing time and costs for repetitive tasks". **Batches**: "a powerful, cost-effective way to asynchronously process large volumes".
- **Gemini API Additional Terms** (effective 23 Mar 2026): Unpaid Services: Google uses content "to provide, improve, and develop Google products"; "human reviewers may read, annotate, and process your API input and output"; "Do not submit sensitive, confidential, or personal information to the Unpaid Services." Paid Services: "Google doesn't use your prompts ... or responses to improve our products".
- **Vertex AI data governance**: "Google won't use your data to train or fine-tune any AI/ML models without your prior permission or instruction."
- **Microsoft Foundry data privacy** (updated 5 Jun 2026): prompts and completions "are NOT available to OpenAI" and "are NOT used to train any generative AI foundation models without your permission or instruction."
- **Amazon Bedrock FAQs**: "your content is not used to improve the base models and is not shared with any model providers."
- **HubSpot private apps**: "As of October 26, 2026, legacy private apps can no longer be created." Scopes page recommends granular scopes "for more control and transparency".
- **Microsoft Graph permissions** (updated 4 Sep 2026): "Application permissions are highly privileged ... From a least-privilege perspective, the delegated permission model is the recommended approach whenever it meets the application's requirements." "Grant the app the minimum permission it needs for the operation."
- **OWASP 2025**: LLM01 "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files." LLM02 sensitive information. LLM06 root causes "excessive functionality; excessive permissions; excessive autonomy." LLM08 "Implement fine-grained access controls and permission-aware vector and embedding stores."
- **NCSC, 8 Dec 2025**: "there's no distinction made between 'data' or 'instructions'"; "prompt injection attacks may never be totally mitigated"; "deterministic (non-LLM) safeguards that constrain the actions of the system."
- **UK GDPR Art 28(1)**: "the controller shall use only processors providing sufficient guarantees ..."; 28(3) processing "governed by a contract".
- **Microsoft Copilot privacy** (updated 9 Dec 2026): "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions." **SharePoint** (updated 20 Nov 2026): "By default, SharePoint sets sharing settings to the most permissive option."
- **Lost in the Middle** (arXiv 2307.03172): "performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle of long contexts."
- **Not verified / not used:** Salesforce external client apps (help.salesforce.com unreadable); ICO DPIA pages (403); OpenAI rate-limit wording (summary only); all cost and timeline figures from search results.

