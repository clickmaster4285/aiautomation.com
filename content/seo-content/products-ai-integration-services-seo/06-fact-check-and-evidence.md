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



## Full re-verification, 11 Dec 2026 (all 34 sources fetched fresh)

# Fact-check 11 Dec 2026

Page: `content/products/general-ai-automation/ai-integration-services.ts` (/products/general-ai-automation/ai-integration-services)
Sources: `content/products/sources.ts` lines 923–958 (34 URLs). Every source was fetched fresh on 11 Dec 2026. Earlier verdicts were not reused.

## Summary

| Verdict | Count |
|---|---|
| VERIFIED | 33 (3 with a precision note) |
| OUTDATED | 2 (both are product names) |
| WRONG | 0 |
| UNVERIFIABLE | 1 |

Main findings:
1. **Vertex AI was renamed (OUTDATED).** Google announced on 23 Apr 2026 that Vertex AI is evolving into **Gemini Enterprise Agent Platform**. The sources.ts data-governance URL now redirects to `docs.cloud.google.com/gemini/platform/resources/zero-data-retention`, a page that says "Gemini platform" and never "Vertex AI". The training commitment itself is unchanged.
2. **"Microsoft 365 Copilot" (OUTDATED name).** Both Microsoft Learn source pages now say "Microsoft Copilot" (titles and body text, updated 9 Dec 2026 and 20 Nov 2026). The Copilot privacy URL also redirects to `/en-us/copilot/plan/microsoft-365-copilot-privacy`. I could not find a primary Microsoft page that gives the rename date.
3. **Changes in 2025–2026 that the page does not mention. None makes a page sentence wrong.**
   - OpenAI data residency: the UK (`gb.api.openai.com`) offers regional **storage only, no regional processing**. This matters for the FAQ "Can our data stay in the UK or EU?".
   - Amazon Bedrock now has data-retention *modes* (none/default/aws_review). Some models (Claude Fable 5.x) require `aws_review`: prompts and outputs are kept inside AWS for up to 30 days and may be reviewed by AWS. They are still not shared with model providers.
   - Microsoft Foundry change log, 17 Nov 2026: Modified Abuse Monitoring will not be available for models released on or after 1 Nov 2026.
   - Anthropic: some 429s carry no `retry-after` header (the spend-cap 429). "Ramp limits" can also return 429s. The errors page says "limit your retries after a 429".
   - Anthropic MCP connector: the beta header is now `mcp-client-2025-11-20`, and the older `mcp-client-2025-04-04` is deprecated. It is still in beta on every platform.
   - MCP spec 2026-07-28: Dynamic Client Registration is deprecated.
   - Anthropic training article updated 18 Aug 2026. The default is unchanged.
   - Gemini API Additional Terms effective 23 Mar 2026.
   - HubSpot: legacy private apps can no longer be created as of 26 Oct 2026. The page already says this.

## Claim-by-claim

### MCP and tools

**C1.** "Its specification describes it as an open protocol for connecting AI applications to external data sources and tools" (also FAQ: "an open standard for offering tools and data to AI applications").
- Verdict: **VERIFIED** (close paraphrase: the spec says "LLM applications" and "protocol").
- Source: https://modelcontextprotocol.io/specification/latest (redirects to /specification/2026-07-28). No last-updated date shown. Spec version 2026-07-28.
- Quote: "Model Context Protocol (MCP) is an open protocol that enables seamless integration between LLM applications and external data sources and tools."

**C2.** "a growing number of systems now publish MCP servers" / FAQ "Many systems now publish MCP servers."
- Verdict: **UNVERIFIABLE.** No primary source supports a trend claim like this. Low risk, but it is unsourced. Suggest "many software vendors publish MCP servers" plus a source, or drop "growing".

**C3.** "OpenAI's API can connect to remote MCP servers"
- Verdict: **VERIFIED.**
- Source: https://developers.openai.com/api/docs/guides/tools-connectors-mcp (no date shown)
- Quote: "The Responses API works with remote MCP servers that support either the Streamable HTTP or the HTTP/SSE transport protocols."

**C4.** "and, by default, asks for approval before data is shared with one"
- Verdict: **VERIFIED.** Same source.
- Quote: "By default, OpenAI will request your approval before any data is shared with a connector or remote MCP server."

**C5.** "its documentation advises using only remote MCP servers you trust"
- Verdict: **VERIFIED.** Same source.
- Quote: "Only use remote MCP servers you trust with the Responses API."

**C6.** "Anthropic offers an MCP connector in its API, currently in beta, for remote servers reached over HTTP."
- Verdict: **VERIFIED.**
- Source: https://platform.claude.com/docs/en/agents-and-tools/mcp-connector (no date). Front matter: `status: beta`, `betaHeader: mcp-client-2025-11-20`. Beta on Claude API, Claude Platform on AWS, Claude Models on Google Cloud (Anthropic managed) and Microsoft Foundry.
- Quotes: "Claude's Model Context Protocol (MCP) connector feature allows you to connect to remote MCP servers directly from the Messages API without a separate MCP client." / "The server must be publicly exposed through HTTP (supports both Streamable HTTP and SSE transports). Local STDIO servers cannot be connected directly." / "The previous version of this feature (`mcp-client-2025-04-04`) is deprecated."
- Also: the connector is not eligible for zero data retention ("Data retained according to standard policy.").

**C7.** "The specification requires remote servers that use authorisation to follow OAuth 2.1"
- Verdict: **VERIFIED, with a precision note.** Authorisation is OPTIONAL. HTTP-based implementations "SHOULD" conform. Once authorisation is used, the MUST rules are OAuth 2.1 based: servers act as OAuth 2.1 resource servers and token handling must conform to OAuth 2.1. Safer wording: "bases authorisation for HTTP servers on OAuth 2.1".
- Source: https://modelcontextprotocol.io/specification/latest/basic/authorization (redirects to /2026-07-28/basic/authorization)
- Quotes: "Authorization is **OPTIONAL** for MCP implementations. When supported: Implementations using an HTTP-based transport **SHOULD** conform to this specification." / "Authorization servers **MUST** implement OAuth 2.1 with appropriate security measures for both confidential and public clients." / "MCP servers, acting in their role as an OAuth 2.1 resource server, **MUST** validate access tokens as described in OAuth 2.1 Section 5.2."

**C8.** "and forbids a server from accepting tokens that were not issued to it."
- Verdict: **VERIFIED.**
- Source: same authorization page, and https://modelcontextprotocol.io/specification/latest/basic/security_best_practices (now redirects to /docs/2026-07-28/tutorials/security/security_best_practices)
- Quotes: "MCP servers **MUST** validate that access tokens were issued specifically for them as the intended audience" / "MCP servers **MUST NOT** accept or transit any other tokens." / Security best practices: "MCP servers **MUST NOT** accept any tokens that were not explicitly issued for the MCP server."
- 2026 change: "Dynamic Client Registration is deprecated as of protocol version `2026-07-28`."

**C9.** "OpenAI calls this function calling and Anthropic calls it tool use, and they work the same way: you describe the functions available, the model replies with a structured request to call one, and your code decides whether to run it."
- Verdict: **VERIFIED.**
- Source (OpenAI): https://developers.openai.com/api/docs/guides/function-calling (no date). Quotes: "When we make an API request to the model with a prompt, we can include a list of tools the model could consider using." / "Tool calling is a multi-step conversation between your application and a model via the OpenAI API." The page title uses "Function calling".
- Source (Anthropic): https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview (no date). Quote: "Tool use (also called function calling) lets Claude call functions that you define or that Anthropic provides. ... It then returns a structured call that your application runs (client tools) or that Anthropic runs (server tools)."
- Note: Anthropic server tools such as web search run on Anthropic's side, so "the model never touches the system directly" holds only for client tools. That is fine in the page's context, which is your own functions.

### Access

**C10.** "With delegated access, an app acts on behalf of a signed-in user and can only reach what that user can reach. With app-only access, it acts with its own identity and no user."
- Verdict: **VERIFIED.**
- Source: https://learn.microsoft.com/en-us/graph/permissions-overview (updated_at 2026-09-04)
- Quotes: "In delegated access, the app calls Microsoft Graph on behalf of a signed-in user. In app-only access, the app calls Microsoft Graph with its own identity, without a signed-in user." / "However, the application can't access anything the signed-in user couldn't access."

**C11.** "Microsoft says application permissions are highly privileged and that, from a least-privilege point of view, delegated permissions are recommended whenever they meet the need, and it advises granting the minimum permission an operation requires."
- Verdict: **VERIFIED.** Same source.
- Quotes: "Application permissions are highly privileged because they allow applications to access and modify resources without requiring a signed-in user. From a least-privilege perspective, the delegated permission model is the recommended approach whenever it meets the application's requirements." / "Grant the app the minimum permission it needs for the operation."

**C12.** "In HubSpot, access is granted through apps with scopes, and HubSpot recommends granular scopes for more control"
- Verdict: **VERIFIED.**
- Source: https://developers.hubspot.com/docs/apps/developer-platform/build-apps/authentication/scopes (no date)
- Quote: "it's recommended that you migrate to use the corresponding new granular scopes (e.g., `workflows.all.read`) for more control"

**C13.** "its documentation also says that from 26 October 2026 new legacy private apps can no longer be created, so new integrations use its current app model."
- Verdict: **VERIFIED** (changed in 2026).
- Source: https://developers.hubspot.com/docs/apps/legacy-apps/private-apps/overview (no date)
- Quotes: "As of October 26, 2026, legacy private apps can no longer be created." / "Existing legacy apps are still supported by HubSpot, but don't have access to the latest app features."

### Retrieval

**C14.** "OWASP's 2025 list ... warns that inadequate or misaligned access controls on embeddings can expose sensitive information, and recommends permission-aware vector stores."
- Verdict: **VERIFIED.**
- Source: https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ (LLM08:2025, © 2025)
- Quotes: "Inadequate or misaligned access controls can lead to unauthorized access to embeddings containing sensitive information." / "Implement fine-grained access controls and permission-aware vector and embedding stores."

**C15.** "Microsoft makes the same point about Copilot: it only surfaces data a user has at least view permission for"
- Verdict: **VERIFIED.**
- Source: https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (redirects to /en-us/copilot/plan/microsoft-365-copilot-privacy; updated_at 2026-12-09; title "Data, Privacy, and Security for Microsoft Copilot")
- Quote: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions."

**C16.** "SharePoint's default sharing settings are the most permissive option, so Microsoft advises fixing oversharing before rollout."
- Verdict: **VERIFIED.** The first half is quoted directly. The second half is a fair paraphrase of an article written to prepare an environment before Copilot use.
- Source: https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management (updated_at 2026-11-20; title "Get ready for Microsoft Copilot with SharePoint Advanced Management")
- Quotes: "By default, SharePoint sets sharing settings to the most permissive option." / "This article describes how to prepare your environment for Copilot and agent usage" / "To help prevent accidental oversharing in Copilot and agentic experiences, adjust sharing settings for SharePoint and OneDrive."

**C17.** "Research known as 'Lost in the Middle' (Liu and colleagues, 2023) found that models use information best when it sits at the start or end of a long input and often miss it in the middle"
- Verdict: **VERIFIED.**
- Source: https://arxiv.org/abs/2307.03172 (v1 6 Jul 2023; v3 20 Nov 2023; first author Nelson F. Liu)
- Quote: "we observe that performance is often highest when relevant information occurs at the beginning or end of the input context, and significantly degrades when models must access relevant information in the middle of long contexts"

### Security

**C18.** "OWASP calls this indirect prompt injection, where an AI accepts input from external sources such as websites or files."
- Verdict: **VERIFIED.**
- Source: https://genai.owasp.org/llmrisk/llm01-prompt-injection/ (LLM01:2025)
- Quote: "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."

**C19.** "The UK's National Cyber Security Centre explained in December 2025 why it is hard to fix: inside a model there is no distinction between data and instructions, so prompt injection may never be totally mitigated, and the answer is safeguards outside the model that limit what the system can do."
- Verdict: **VERIFIED.**
- Source: https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection ("Prompt injection is not SQL injection (it may be worse)", Dave Chismon, published 8 December 2025)
- Quotes: "Under the hood of an LLM, there's no distinction made between 'data' or 'instructions'; there is only ever 'next token'." / "very possible that prompt injection attacks may never be totally mitigated in the way that SQL injection attacks can be" / "focus more on deterministic (non-LLM) safeguards that constrain the actions of the system"

**C20.** "OWASP lists as the cure for 'excessive agency': too much functionality, too many permissions or too much autonomy."
- Verdict: **VERIFIED.**
- Source: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/ (LLM06:2025)
- Quotes: "The root cause of Excessive Agency is typically one or more of:" excessive functionality, excessive permissions, excessive autonomy (these are the list items). / "Limit the permissions that LLM extensions are granted to other systems to the minimum necessary" (the fetch tool marked this line as a near-quote).

**C21.** "sensitive information such as personal data, credentials and financial details is kept out of prompts ..., which OWASP lists as a risk in its own right."
- Verdict: **VERIFIED.**
- Source: https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/ (LLM02:2025)
- Quote: sensitive information "includes personal identifiable information (PII), financial details, health records," along with confidential business data and security credentials.

### Data terms

**C22.** "OpenAI says data sent to its API has not been used to train its models since 1 March 2023 unless you opt in." (Also FAQ: "OpenAI and Anthropic say their business APIs do not train on your data by default".)
- Verdict: **VERIFIED.**
- Source: https://developers.openai.com/api/docs/guides/your-data (no date)
- Quote: "As of March 1, 2023, data sent to the OpenAI API is not used to train or improve OpenAI models (unless you explicitly opt in to share data with us)"
- Context: "abuse monitoring logs are generated for all API feature usage and retained for up to 30 days".

**C23.** "Anthropic says that by default it does not use inputs or outputs from its commercial products to train its models."
- Verdict: **VERIFIED.**
- Source: https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training (Updated 18 Aug 2026)
- Quote: "By default, we will not use your inputs or outputs from our commercial products to train our models" (exceptions: feedback or bug reports, or explicit opt-in).

**C24.** "Google's Gemini API terms ... on unpaid services, Google may use what you submit to improve its products and human reviewers may read it, and it tells users not to submit sensitive, confidential or personal information; on paid services, it does not use prompts or responses to improve its products."
- Verdict: **VERIFIED.**
- Source: https://aistudio.google.com/docs/terms (Gemini API Additional Terms of Service, effective 23 March 2026)
- Quotes: "Google uses the content you submit to the Services and any generated responses to provide, improve, and develop Google products and services" / "human reviewers may read, annotate, and process your API input and output." / "Do not submit sensitive, confidential, or personal information to the Unpaid Services." / "Google doesn't use your prompts or responses to improve our products"

**C25.** "Vertex AI says Google will not use your data to train models without your permission."
- Verdict: **OUTDATED (product name). The commitment is still VERIFIED.**
- Source: https://docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance. curl follows it to https://docs.cloud.google.com/gemini/platform/resources/zero-data-retention, which says "Gemini platform" and has no last-updated date.
- Quote: "Google won't use your data to train or fine-tune any AI/ML models without your prior permission or instruction."
- Rename source: https://cloud.google.com/blog/products/ai-machine-learning/introducing-gemini-enterprise-agent-platform (23 Apr 2026): "It's the evolution of Vertex AI, bringing the model selection, model building, and agent building capabilities that customers love, together with new features for agent integration, DevOps, orchestration, and security." / "Moving forward, all Vertex AI services and roadmap evolutions will be delivered exclusively through the Agent Platform, rather than as a standalone service".
- Correction: "Gemini Enterprise Agent Platform (formerly Vertex AI)". This applies here and wherever "Vertex AI" appears: explainer para 2, integrations paragraph, the "Cloud Platforms" group, and sources.ts (label/publisher and href).

**C26.** "Microsoft says prompts and completions in Foundry are not available to OpenAI and are not used to train foundation models without permission."
- Verdict: **VERIFIED.**
- Source: https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/data-privacy (updated_at 2026-06-05; change log entry 17 Nov 2026)
- Quotes: "are NOT available to OpenAI or other providers of Models sold by Azure." / "are NOT used to train any generative AI foundation models without your permission or instruction."
- Scope: the commitment covers "Foundry Models sold by Azure", not every model in Foundry. 2026 change: "For models made available on or after November 1, 2026, Modified Abuse Monitoring will no longer be available, beginning on a future date to be announced."

**C27.** "AWS says Amazon Bedrock content is not used to improve the base models and is not shared with model providers."
- Verdict: **VERIFIED.**
- Source: https://aws.amazon.com/bedrock/faqs/ (no date)
- Quote: "With Amazon Bedrock, your content is not used to improve the base models and is not shared with any model providers."
- Data retention page: https://docs.aws.amazon.com/bedrock/latest/userguide/data-retention.html (no date): "Amazon Bedrock does not share your content with model providers for any current mode."
- New in 2026: retention modes `none`/`default`/`aws_review`. "For models requiring `aws_review` (currently Claude Fable 5, Claude Fable 5.1, and Claude Fable 5.2): user prompts and completions are retained within the AWS boundary for up to 30 days and may be reviewed by AWS".

**C28.** "OpenAI offers regional options for eligible API customers, including Europe" (body and FAQ).
- Verdict: **VERIFIED.** UK caveat below.
- Source: https://developers.openai.com/api/docs/guides/data-residency (no date)
- Quotes: "Eligible organizations can enable data residency when creating a project in the API Platform." Europe (EEA + Switzerland, `eu.api.openai.com`) has regional storage and processing. The United Kingdom (`gb.api.openai.com`) has regional storage only, with no regional processing. "Support for regional storage does not imply support for regional processing."
- Suggest adding "(UK: storage only)" to the FAQ "Can our data stay in the UK or EU?".

**C29.** "Anthropic's inference location setting currently offers global or US-only processing." (body and FAQ)
- Verdict: **VERIFIED.**
- Source: https://platform.claude.com/docs/en/manage-claude/data-residency (no date)
- Quotes: "Inference geo: Only `"us"` and `"global"` are available." / "Workspace geo: Only `"us"` is currently available."

**C30.** "Under the UK GDPR, a business sending personal data to a provider must use a processor that gives sufficient guarantees, under a contract that sets out how the data is handled (Article 28)."
- Verdict: **VERIFIED.**
- Source: https://www.legislation.gov.uk/eur/2016/679/article/28 (latest revised. Timeline includes 20/08/2025 (DUAA 2025, Art 28(5) only) and 30/09/2026 (Art 28(8) wording only). No outstanding effects listed.)
- Quotes: "Where processing is to be carried out on behalf of a controller, the controller shall use only processors providing sufficient guarantees" / "Processing by a processor shall be governed by a contract or other legal act under [domestic law]"

### Running it

**C31.** "Anthropic's documentation ... says a request over a limit gets a 429 error, that a retry-after header tells you how long to wait, and that code should otherwise use backoff and a retry limit."
- Verdict: **VERIFIED.**
- Sources: https://platform.claude.com/docs/en/api/rate-limits and https://platform.claude.com/docs/en/api/errors (no dates)
- Quotes: "If you exceed any of the rate limits, you get a 429 error describing which rate limit was exceeded. When the response has a `retry-after` header, wait that many seconds before retrying." / "Without the SDK, follow `x-should-retry` and `retry-after` in your own code and use backoff and a retry limit."
- Nuance (2026): "A tier spend-cap 429 has no `retry-after` header and keeps failing until access resumes". Ramp limits can also return 429.

**C32.** "Both OpenAI and Anthropic offer prompt caching, which reuses a shared opening section of repeated requests to cut processing time and cost"
- Verdict: **VERIFIED.**
- OpenAI: https://developers.openai.com/api/docs/guides/prompt-caching: "Prompt caching reuses work when requests share the same prompt prefix."
- Anthropic: https://platform.claude.com/docs/en/build-with-claude/prompt-caching: "Prompt caching optimizes your API usage by letting the API resume from specific prefixes in your prompts. This significantly reduces processing time and costs for repetitive tasks or prompts with consistent elements."

**C33.** "and batch processing for work that does not need an instant answer; OpenAI says its batches complete within 24 hours."
- Verdict: **VERIFIED.**
- OpenAI: https://developers.openai.com/api/docs/guides/batch: "Each batch completes within 24 hours (and often more quickly)"
- Anthropic: https://platform.claude.com/docs/en/build-with-claude/batch-processing: "This approach is well-suited to tasks that do not require immediate responses, with most batches finishing in less than 1 hour while reducing costs by 50 percent and increasing throughput."

**C34.** "Set spending limits and alerts in the provider's console"
- Verdict: **VERIFIED for Anthropic** (spend limits). The OpenAI console was not opened.
- Source: https://platform.claude.com/docs/en/api/rate-limits: "You can also set your own spend limit below your tier's cap to control costs".

### Names

**C35.** "Microsoft Foundry on Azure, Amazon Bedrock on AWS or Vertex AI on Google Cloud" (also the integrations para, the "Cloud Platforms" group and whyUs).
- Microsoft Foundry: **VERIFIED.** Learn page title: "Data, privacy, and security for Foundry Models sold by Azure in Microsoft Foundry".
- Amazon Bedrock: **VERIFIED.**
- Vertex AI: **OUTDATED.** See C25. Now "Gemini Enterprise Agent Platform" (23 Apr 2026).

**C36.** "CRM assistants, help desk AI, Microsoft 365 Copilot."
- Verdict: **OUTDATED (naming).**
- Sources: https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy (updated 2026-12-09) and https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management (updated 2026-11-20). Both now use "Microsoft Copilot" throughout ("Data, Privacy, and Security for Microsoft Copilot"; "Get ready for Microsoft Copilot with SharePoint Advanced Management").
- I could not find a primary Microsoft page giving the exact rename date. Suggest "Microsoft Copilot (in Microsoft 365)".

## Clickmasters claims that read as business facts (need approval)
- "A CRM AI integration is the most common request we see": a frequency claim about the business.
- "Most of our integrations use the second or third route, and many mix in the first": implies a track record or volume.
- "Access is usually the longest step." (gettingStarted.note): a timeline claim.
- "Integrations run in your accounts; you own them and pay usage costs directly" / FAQ "You own the code and documentation": an ownership/IP commitment, which should match the contract terms.
- "Spending caps and usage alerts set from the first day" / "set spending limits and alerts from the first day": a delivery commitment.
- Worked example ("software reseller with about 40 staff"): correctly labelled as an illustration, not a client case. OK.
- No statistics, certifications, partnerships, prices or client names found.

## Link status (curl -L, 11 Dec 2026)
All 34 sources.ts URLs return HTTP 200. The ai-integration-services.ts file itself has no external links (internal paths only). Redirects worth updating in sources.ts:
- `modelcontextprotocol.io/specification/latest` → `/specification/2026-07-28` (expected)
- `.../latest/basic/authorization` → `/specification/2026-07-28/basic/authorization` (expected)
- `.../latest/basic/security_best_practices` → `/docs/2026-07-28/tutorials/security/security_best_practices` (moved out of /specification)
- `docs.cloud.google.com/vertex-ai/generative-ai/docs/data-governance` → `docs.cloud.google.com/gemini/platform/resources/zero-data-retention` (Vertex rename; label/publisher "Google Cloud Documentation (Vertex AI)" is outdated)
- `learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy` → `learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy`

## Blocked/failed loads
None. The Gemini Enterprise Agent Platform release-notes page loaded, but the rename sentence was not in the part I read (truncated). The rename was confirmed from Google's own Cloud blog instead.


### Applied on the page
- Vertex AI changed to Gemini Enterprise Agent Platform (formerly Vertex AI), 4 places; sources.ts entry replaced and the Google Cloud blog of 23 Apr 2026 added.
- Microsoft 365 Copilot changed to Microsoft Copilot in Microsoft 365.
- "growing number of systems publish MCP servers" (unsourced) changed to "many software vendors publish MCP servers".
- MCP OAuth wording: "bases authorisation for HTTP servers on OAuth 2.1".
- OpenAI residency: Europe gets storage and processing, the UK storage only (body and FAQ).
- Unapproved business-frequency claims softened (most common request, most of our integrations, access is the longest step).
- Moved URLs updated in sources.ts (Copilot privacy page, used by 3 pages; MCP security best practices).
