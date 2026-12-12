# AI Knowledge Assistants: Research Round 2 (12 December 2026)

Page: `content/services/ai-knowledge-assistants.ts` (live at /services/ai-knowledge-assistants). Read-only research; no site code changed.
Earlier rounds: files 02, 03, 05, 06 in this folder.

Rules followed: primary sources only for facts; quotes are exact as returned by the fetch; "updated" dates are the page's `updated_at` / "Last updated" where shown. No search volume, difficulty or ranking data was available in this round: **Not available** for every keyword.

---

## 0. Summary of corrections needed

| # | Page claim | Status | Fix |
|---|---|---|---|
| 1 | Copilot privacy quote "updated November 2026" | IMPRECISE (date) | Quote is verbatim, but the page was updated **9 December 2026** and its canonical URL is now `learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy`. Microsoft now titles it "Data, Privacy, and Security for Microsoft Copilot" (product renamed "Microsoft Copilot"). Change to "updated December 2026". |
| 2 | Stanford study: "each hallucinate between 17% and 33% of the time" attributed to the **Journal of Empirical Legal Studies 2025** | WRONG attribution of wording | The "between 17% and 33%" wording is in the **arXiv preprint v1 (30 May 2024)** abstract. The published JELS version (22 J. Empirical Legal Stud. 216 (2025)), per Stanford Law's publication page, says the tools "each hallucinate more than 17% of the time". Either cite the published paper with "more than 17%" or cite the 2024 preprint with "between 17% and 33%". Do not mix. |
| 3 | OWASP 2026: quotes "embeddings containing sensitive information" and "permission-aware vector and embedding stores" attributed to the 2026 LLM09 guidance | WRONG edition | LLM09:2026 numbering is **correct**, but both quotes come from **LLM08:2025**. The 2026 LLM09 page does not use "permission-aware vector and embedding stores". Use 2026 wording (see section 4), e.g. "Apply access control at the chunk level: a mostly-public document can contain a confidential paragraph." |
| 4 | OWASP LLM01 "indirect prompt injections" ... "such as websites or files"; RAG "do not fully mitigate" | IMPRECISE (2025 edition) | Verbatim in **LLM01:2025**. The **LLM01:2026** page has neither phrase. Since the page names the 2026 list, either label these quotes "2025 edition" or switch to the 2026 wording. |
| 5 | OWASP LLM02 "principle of least privilege" | IMPRECISE (2025 edition) | Verbatim in **LLM02:2025** only. LLM02:2026 does not contain "least privilege"; it has stronger RAG-specific lines: "Cosine similarity does not respect ACLs." and "Authorize before retrieval, because post-generation filtering cannot undo a chunk already supplied to the model." |
| 6 | Microsoft 365 Copilot Business $21 | VERIFIED with caveat | $21.00 is the list price on yearly billing; a promotional $18.00 runs **1 July to 31 December 2026** (first year, annual commitment); monthly billing is $25.20. $21 is correct from 1 January 2027. |
| 7 | Notion AI on Business, "$20 per seat a month billed monthly" | IMPRECISE / partly UNVERIFIABLE | Pricing page shows "$20 per seat/month" for Business with a toggle "Save up to 20% with yearly"; the fetch could not confirm which billing period the $20 belongs to. Notion AI is included on Business as monthly credits (1,500 Standard + 500 Select per seat). Note: **Enterprise Search (Beta) is listed only for Enterprise**, not Business. Suggest "from $20 per seat a month" and check the toggle by hand. |
| 8 | Google Workspace Business Standard $14 | VERIFIED with caveat | $14.00 list (annual view). New-customer intro offer $12.60 (first 20 users, 26 Dec 2026 to 26 Dec 2027). |

Everything else in task 3 is VERIFIED (details in section 3).

---

## 1. SERP review (WebSearch, standard mode, 12 Dec 2026)

Search volume / KD / positions: **Not available** for all queries.

| Query | Intent | Dominant page types | Recurring topics | Belongs on |
|---|---|---|---|---|
| AI knowledge assistant | Informational / commercial mix | Vendor product pages (Dell, Easy8, Razor, BigDataBoutique), glossaries (Docsie, Atlan, item.com), app-store listings, Deloitte case study, Glean listicle | Answers from own documents, citations, RAG, connectors, "only as good as the documentation" | **This page** (head term) |
| AI knowledge assistant development | Commercial / how-to | HubSpot "AI knowledge base" guide (many URL variants), Dell vendor pages, practitioner posts | RAG explained, embeddings, chunking, sources (PDFs, Docs, Notion), citations, permissions | **This page**; how-to angle suits a blog post |
| enterprise AI knowledge assistant | Commercial | Sponsored articles (TechRepublic, eWeek), Dell, Domo, Glean, Atlan | Permission-aware access, audit trails, governance, data quality, narrow pilot first | **This page** |
| internal AI assistant | Informational (case studies) | Company case studies (AskIBM, ElasticGPT, Cisco, Spotify AiKA), Upwork listing, how-to guides | Governed sources, permission-aware retrieval, evaluation, ownership | **This page** (mention as synonym); case-study angle for blog |
| RAG development services | Commercial (agency) | 30+ agency service pages (N-iX, PixelPlex, Kanerika, SCAND, Miquido, Ksolves, ITRex, Appinventiv...) | End-to-end scope, SharePoint/PDF/scanned docs, citations + permissions, 6-12 week pilots, no public prices | **This page** as secondary keyword (or /services/custom-ai-development if site wants a generic RAG page; avoid creating a third competing page) |
| custom RAG chatbot development | Transactional (freelance) | Almost all Fiverr gigs | LangChain/LlamaIndex, vector DBs, embed widget, Slack/Teams, "no zero-hallucination guarantee" | Split: internal-staff use -> this page; website/customer bot -> **/services/ai-chatbots** |
| internal knowledge base AI | Informational | HubSpot blog only | Policies/SOPs/onboarding, stale content = wrong answers, maintenance owner, credit-based pricing creep | **This page** (secondary), or blog |
| AI enterprise search | Informational / category | Vendor guides (Glean, Notion, Box, Slack, ClickUp, monday, Bloomfire, IBM, Kore.ai) | Keyword -> semantic, unified access, permissions respected, governance | Category term owned by platforms; mention on this page only as comparison, not as a target |
| SharePoint AI assistant | Navigational / product | Microsoft Support (Copilot in SharePoint, SharePoint agents), PnP samples, Drupal module, TechTarget | Built-in SharePoint agents respect permissions; Copilot licence needed | **This page** (Copilot-vs-custom section); consider an FAQ "Can it answer from SharePoint?" |
| Slack AI knowledge assistant | Navigational / product | slack.com Slackbot pages, Slack Marketplace apps (Chat Aid), TechCrunch | Slackbot inherits permissions; enterprise search; Slack AI add-on | **This page** (channel section). Not /services/ai-agent-development |

Notes:
- No query surfaced a page that combines Copilot/Gemini/platform comparison, permission-sync caveats and a named test set. That remains the page's differentiator.
- "RAG development services" SERP is pure agency pages; the existing page can rank as a secondary intent only if "RAG" appears in H2/FAQ and the scope list (it currently appears once, in body).
- Multi-step action agents are not what these SERPs show; keep them on /services/ai-agent-development.

---

## 2. Competitor table (primary pages fetched 12 Dec 2026; no marketing claims copied)

| | Glean | Guru | Coveo (Workplace/Knowledge plan) | Kanerika (RAG agency) | N-iX (RAG agency) |
|---|---|---|---|---|---|
| Connectors | "275+ app connectors" (glean.com/product/assistant) | "100+ enterprise tools", incl. Slack, Teams, Salesforce, Zendesk, Confluence, SharePoint; MCP delivery | "Native & Universal Connectors"; Salesforce, SAP, Shopify, ServiceNow named; can index cloud + on-premise | SharePoint, file shares, PDFs, scanned docs; Salesforce, ServiceNow, SAP via API; Fabric, Synapse, SQL Server | SharePoint, contracts, data warehouses, ERP, CRM, on-prem DBs, DMS |
| Permission-aware retrieval (their wording) | "permissions-enforced enterprise search"; connector docs: enforces "all user access permissions at query time" (GitHub Server connector) | "inherited from your existing systems and enforced in real time"; SSO, SCIM, RBAC | "Document-level Security & Permissions"; docs: "Coveo secures your content by replicating the repository item permission system" (docs.coveo.com/en/1779) | "source permissions intact"; RBAC in retrieval layer; every retrieval logged | Identity validated before retrieval; "source-level filtering", role-based and metadata-aware controls |
| Citations | "cited insights" (data analysis context) | "Every answer includes citations and audit trails." | Generative Answering is an add-on; page does not mention citations | "Show citations on every answer" | "many implementations provide clickable citations" (not universal) |
| Verification / freshness | Not described on product page; crawl schedules per connector (e.g. GitHub Server incremental 1 hour, full 28 days) | Card verification; intervals "Does not expire" or 30/60/90 days, 6 months, 1 year (help.getguru.com, updated ~3 Dec 2026) | "knowledge hub management" | Test set of real questions before go-live; drift alerts | Groundedness scoring, hallucination monitoring, human-in-the-loop |
| Admin | SSO, MFA, OAuth (deployment doc) | Centralised policy enforcement, audit logs | SSO, RBAC | RBAC, audit trails, data masking, PII redaction pre-ingestion | AD/SSO |
| Analytics | Not on product page | "usage signals", audit logs | Dashboards, search insights, data export, Snowflake reader | Accuracy, latency, retrieval monitoring | Latency, cost-per-query |
| Deployment | Glean Hosted (GCP; GCP and AWS regions) or Customer Hosted (formerly Cloud-Prem) in customer GCP/AWS; single tenant | SaaS | Cloud SaaS; HIPAA Cloud add-on; multi-region add-on | Cloud or on-prem; inside customer Azure tenant with private endpoints | Azure, AWS, GCP or hybrid |
| Public pricing | None; "Get a demo" only | None; custom pricing, "not just a per-seat tool" | None; "Request Pricing"; Workplace priced per seat, 100k queries/month per unit | None; 4-6 week advisory then pilot | None; PoC ~7 weeks; pilot 6-12 weeks |

**Gaps the page can fill (competitors don't publish):**
1. Honest description of **permission-sync lag** (deletions and permission changes are not instant). No competitor page states this; Microsoft's own docs do (section 5).
2. **Unsupported permission types** (e.g. "Anyone" / org-wide sharing links not carried into Azure AI Search ACL ingestion). No competitor mentions it.
3. **Chunk-level** access control (OWASP 2026) rather than document-level only.
4. Public price bands. No competitor in the set publishes any.
5. A **named owner + verification interval** per topic (only Guru does this, as product feature). The page already has "named owner"; adding a review interval (e.g. quarterly) would match Guru's strongest feature without software lock-in.
6. Agencies all promise "test set" / evaluation; the page has it. Kanerika's "test set of real questions with known answers" is near-identical: make ours specific (number of questions, who writes them, pass bar).

---

## 3. Re-verification of third-party facts on the page

| Claim on page | Status | Exact quote | Source / updated |
|---|---|---|---|
| Copilot "only surfaces organizational data to which individual users have at least view permissions" | VERIFIED (date on page IMPRECISE) | "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions." | https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (canonical /copilot/plan/microsoft-365-copilot-privacy), updated 2026-12-09 |
| "Overshared or poorly governed content can affect Copilot results and increase risk." | VERIFIED | "Microsoft Copilot operates within existing permissions and access controls. Overshared or poorly governed content can affect Copilot results and increase risk." | https://learn.microsoft.com/en-us/copilot/plan/security-microsoft-copilot, updated 2026-11-03 |
| Restricted Content Discovery "a temporary governance control" / "doesn't change existing permissions" | VERIFIED | "Restricted Content Discovery is designed as a temporary governance control that gives organizations time to review and right-size access while continuing their Copilot deployment." / "Restricted Content Discovery doesn't change existing permissions." Also useful: "For sites with more than 500,000 items, an update to Restricted Content Discovery could take more than a week to fully process" | https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery, updated 2026-10-31 |
| Copilot "aren't guaranteed to be 100% factual" | VERIFIED | "The responses that generative AI produces aren't guaranteed to be 100% factual." | Copilot privacy page above, updated 2026-12-09 |
| Copilot data "aren't used to train foundation LLMs" | VERIFIED | "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot." | Copilot privacy page above |
| Purview retention for Copilot interactions | VERIFIED | "Admins can also use Microsoft Purview to set retention policies for the data related to chat interactions with Copilot." | Copilot privacy page above |
| Microsoft 365 Copilot $30 enterprise | VERIFIED | "$30.00" user/month, "paid yearly", "Annual subscription—auto renews" | https://www.microsoft.com/en-us/microsoft-365-copilot/enterprise (fetched 12 Dec 2026) |
| Copilot Business $21 | VERIFIED (caveat) | "Originally starting from $21.00 now starting from $18.00" (yearly; promo 1 Jul-31 Dec 2026); monthly $25.20 | https://www.microsoft.com/en-us/microsoft-365-copilot/pricing |
| Copilot Studio $200 per 25,000 credits | VERIFIED | "priced at $200.00/pack/month"; "capacity packs of 25,000 Copilot Credits each" | https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio |
| Google Workspace Business Standard $14 annual + Gemini | VERIFIED (caveat) | Business Standard "$14.00" (annual view); "Gemini AI assistant in Gmail, Docs, Meet, and more". Intro offer $12.60 for new customers. | https://workspace.google.com/pricing |
| Business Starter Gemini scope | VERIFIED | Starter: "Gemini AI assistant in Gmail" and "Chat with AI in Gemini"; Gemini in Docs, Sheets, Slides, Drive, Meet, Chat marked not supported | same |
| Notion AI on Business, $20 monthly | IMPRECISE | "$20 per seat/month"; toggle "Save up to 20% with yearly"; "Every Business and Enterprise seat comes with two types of monthly credits." Billing period of the $20 not confirmable by fetch. Enterprise Search (Beta) listed under Enterprise only. | https://www.notion.com/pricing |
| Slack enterprise search only on Enterprise+ | VERIFIED | "Search across connected apps, databases, and systems with enterprise search." marked included only for Enterprise+ | https://slack.com/pricing |
| Glean pricing demo-only | VERIFIED | No prices, no plan names; only "Get a demo" | https://www.glean.com/pricing |
| Stanford legal RAG "each hallucinate between 17% and 33% of the time" (JELS 2025) | WRONG (wording/edition mismatch) | Preprint: "...each hallucinate between 17% and 33% of the time." (arXiv 2405.20362v1, 30 May 2024). Published: "each hallucinate more than 17% of the time" (Stanford Law publication page for 22 J. Empirical Legal Stud. 216 (2025)). The published PDF on nlp.stanford.edu was UNVERIFIABLE (connection refused). | https://arxiv.org/abs/2405.20362 ; https://law.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools |
| OpenAI API no training since 1 Mar 2023 | VERIFIED | "As of March 1, 2023, data sent to the OpenAI API is not used to train or improve OpenAI models." | https://developers.openai.com/api/docs/guides/your-data (no date shown); also openai.com/enterprise-privacy, updated 8 Jan 2026 |
| OpenAI 30-day retention | VERIFIED | "By default, abuse monitoring logs are generated for all API feature usage and retained for up to 30 days." / "OpenAI may securely retain API inputs and outputs for up to 30 days to provide the services and to identify abuse." | same two pages |
| Anthropic commercial terms no training | VERIFIED | "Anthropic may not train models on Customer Content from Services." | https://www.anthropic.com/legal/commercial-terms, effective 17 Jun 2025 |
| Anthropic 30-day retention | VERIFIED (source is privacy centre, not commercial terms) | "we automatically delete inputs and outputs on our backend within 30 days of receipt or generation." Exceptions: longer-retention services (e.g. Files API), agreement, Usage Policy enforcement, law. | https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data, updated 1 Jul 2026 |
| Slack API terms effective 10 Oct 2025; LLM training ban; persistent index restriction | VERIFIED | "Effective: October 10, 2025"; "If you offer your Application for use by others outside your organization" ... "you may not: (A) use API Data to train a large language model"; "you may not create persistent copies, archives, indexes, or long-term data stores of other organizations' API Data" (Data Access API / Real-Time Search API, as third-party provider). The page's framing ("framed around third-party apps") is accurate. | https://slack.com/terms-of-service/api |

---

## 4. OWASP

### Numbering (VERIFIED)
2026 list (https://genai.owasp.org/top-10-for-llm-applications-2026/ ; resource page dated **3 August 2026**: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ ; GitHub README says "published August 4, 2026"):

LLM01 Prompt Injection; LLM02 Sensitive Information Disclosure; LLM03 Excessive Agency; LLM04 Supply Chain; LLM05 Data and Model Poisoning; LLM06 Unbounded Consumption; LLM07 Misinformation; LLM08 Hidden Context Exposure (new); **LLM09 Vector and Embedding Weaknesses**; LLM10 Improper Output Handling.
(2025: Vector and Embedding Weaknesses was LLM08:2025.)

"Published 3 August 2026" is supported by genai.owasp.org; note the one-day discrepancy with GitHub.

### LLM09:2026 Vector and Embedding Weaknesses (https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/ ; no publish date on page)
- Chunk-level ACL: "Apply access control at the chunk level: a mostly-public document can contain a confidential paragraph."
- Tenant scoping: "Enforce tenant scoping inside the index query, not as a post-retrieval filter, and validate it server-side."
- Separation: "For high-sensitivity workloads, use physically separated indexes per tenant or trust zone."
- Cross-tenant leakage mechanism: "similarity search frequently runs across the full index before access control is applied at the application layer."
- "A client-supplied scope is a suggestion, not a control."
- Membership leakage: "Membership information can itself be sensitive even when content remains protected."
- Embedding inversion: "Stored embeddings can be inverted to recover source text." Backups/shared embeddings "should be treated as equivalent to a leak of the underlying documents."
- Poisoning: attacker "can craft content whose embedding lands close to a target query"; "Published attacks reliably achieve high success rates with a handful of poisoned documents."
- Deletion: "Delete embeddings within a bounded time when the source document is deleted, and verify with reconciliation audits."
- Model change: "When rotating the embedding model, re-embed the corpus rather than mixing old and new vectors."

### LLM02:2026 Sensitive Information Disclosure (https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/)
- "Cosine similarity does not respect ACLs."
- "Authorize before retrieval, because post-generation filtering cannot undo a chunk already supplied to the model."
- Fragment: "oversharing upstream: unscoped drives, legacy permissions, and knowledge bases feed RAG with sensitive data"; "retrieval-layer authorization is widely under-implemented."
- Cache: "segregation of high-sensitivity tenants on dedicated prefix caches, and partitioned KV caches under co-tenancy"; "Wu et al. (2025) demonstrated prompt leakage through KV-cache sharing in multi-tenant serving."
- Does NOT contain "least privilege".

### LLM01:2026 Prompt Injection (https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
- Fragment: "The model ingests content from an external source (a web page, a document, an email, a tool response," ... "The user did not supply or see those instructions."
- Does NOT contain "indirect prompt injections ... such as websites or files" or "do not fully mitigate".

### LLM08:2026 Hidden Context Exposure
- Covers "the unauthorized extraction, inference, or reconstruction of hidden, non-user-facing system instructions", including "retrieved policy text (from RAG knowledge bases, configuration stores, or user-profile services)".

### 2025 quotes currently on the page (verbatim, 2025 edition)
- LLM01:2025: "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files." ; "...research shows that they do not fully mitigate prompt injection vulnerabilities." (https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
- LLM02:2025: "Limit access to sensitive data based on the principle of least privilege." (https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/)
- LLM08:2025: "Inadequate or misaligned access controls can lead to unauthorized access to embeddings containing sensitive information." ; "Implement fine-grained access controls and permission-aware vector and embedding stores." (https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/)

---

## 5. Permission-aware retrieval: primary docs

### Azure AI Search (now branded "Foundry IQ (Azure AI Search)")
Document-level access overview, updated 2026-12-08: https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview
- GA status: "SharePoint ACL ingestion and query-time permission filtering, ADLS Gen2 ACL/RBAC, and standard Blob container RBAC are generally available with the 2026-10-01 data plane REST API. Push ACL ingestion is also generally available. Microsoft Purview sensitivity label enforcement remains in preview."
- Security filters: "Your application passes in a user or group identity as a string, which populates a filter on a query, excluding any documents that don't match on the string."
- "Permission refresh doesn't provide immediate revocation or a corpus-wide freshness SLA."
- ADLS: "ACL-only changes use default-enabled, roughly daily automatic refresh on eligible normal runs, or an explicit permissions resync."

Security filter pattern, updated 2026-11-26: https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search
- "There's no authentication or authorization through the security principal. The principal is just a string, used in a filter expression, to include or exclude a document from the search results."

SharePoint ACL ingestion, updated 2026-12-11: https://learn.microsoft.com/en-us/azure/search/search-indexer-sharepoint-access-control-lists
- "Source permission changes reach the index through permission synchronization, not through queries."
- Not supported: "Shareable links scoped to "Anyone" or "People in your organization," and sharing-link expiration enforcement."; external/guest users not supported; "Tenants with Microsoft Entra Conditional Access enabled aren't supported."; "Microsoft Entra groups nested within SharePoint site groups aren't supported at this time."; "The Azure portal doesn't support this feature."
- Schedule: "The minimum interval is five minutes." / "The interval isn't a completion deadline or a permission-revocation service-level agreement (SLA)."
- "Schedules, reset, reset-docs, and permissions resync aren't immediate-freshness controls."
- Deletions: "The connector detects source deletions on subsequent runs."
- Site/library/list/drive-root permission changes are "Not covered by the folder update path" and need permissions resync.

### Google (Agent Search, formerly Vertex AI Search)
https://docs.cloud.google.com/generative-ai-app-builder/docs/data-source-access-control (no date shown; page now says "Agent Search")
- "Access control for your data sources in Agent Search limits the data that users can view in your search app's results."
- "Access control is available for Cloud Storage, BigQuery, Google Drive, and all third-party data sources."
- Requires "your organization's identity provider configured in Google Cloud". Access control must be chosen when creating the data store; cannot be toggled later.
- Sync/propagation timing: not documented on this page (UNVERIFIABLE).

### Microsoft 365 Copilot connectors (formerly Graph connectors)
https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items, updated 2025-08-06
- "The access control list (ACL) is used to specify whether the given roles are granted or denied access to view items in Microsoft experiences."
- "The accessType value deny takes precedence over grant."
- Sync: "Event-based ... We recommend that you use this sync interval for dynamic or sensitive data such as item status." / "Scheduled: Pushes item updates at regular intervals (every N minutes)."
- Copilot privacy page: "Data from Graph connectors can be returned in Microsoft Copilot responses if the user has permission to access that information."

### Prompt / semantic cache leakage
- Anthropic (https://platform.claude.com/docs/en/build-with-claude/prompt-caching): "Different organizations never share caches, even if they use identical prompts." ; "On the Claude API, Claude Platform on AWS, and Microsoft Foundry, caches are also isolated between workspaces." ; "By default, the cache has a 5-minute lifetime."
- OpenAI (https://developers.openai.com/api/docs/guides/prompt-caching): "Caches are not shared across organizations and cannot be reused across regional processing boundaries"
- OWASP LLM02:2026 (above): dedicated prefix caches / partitioned KV caches.
- No primary vendor doc found on **application-level semantic caches** keyed by query text; guidance there is academic (arXiv 2409.20002, 2602.19844) only. Recommendation for copy: "if answers are cached, the cache is keyed per user permission set" stated as our practice, not as a cited fact.

---

## 6. Retrieval techniques (one primary source each)

| Technique | Quote | Source |
|---|---|---|
| Hybrid search + RRF | "Hybrid search is a single query request configured for both full-text and vector queries." ... "Runs full-text search and vector search in parallel." "Merges results from each query by using Reciprocal Rank Fusion (RRF)." Also: "Some scenarios, such as querying over product codes, highly specialized jargon, dates, and people's names, perform better with keyword search because it can identify exact matches." | https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview, updated 2026-11-17 |
| Semantic reranking | "it always adds secondary ranking over an initial result set that was scored using BM25 or Reciprocal Rank Fusion (RRF)." ; "Semantic ranking reranks the existing result set, consisting of the top 50 results as scored by the default ranking algorithm." ; "A knowledge base, online documentation, or documents that contain descriptive content see the most gains from semantic ranker capabilities." | https://learn.microsoft.com/en-us/azure/search/semantic-search-overview, updated 2026-11-17 |
| Chunking with overlap | "We recommend starting with a chunk size of 512 tokens (approximately 2,000 characters) and an initial overlap of 25%, which equals 128 tokens." Also: "append the document title to chunks from the middle of the document to prevent context loss." | https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents, updated 2026-11-17 |
| OCR in ingestion | "The optical character recognition (OCR) skill recognizes printed and handwritten text in image files." ; "Images can be standalone files or embedded images in a PDF or other files." Note: OCR is moving to Document Intelligence Read; billing change "Sometime after November 5, 2026". | https://learn.microsoft.com/en-us/azure/search/cognitive-search-skill-ocr, updated 2026-11-19 |

Caution: ACL ingestion supports only "standard or default document parsing" or Content Understanding extraction; specialised parsing modes (json, csv, markdown, text) aren't supported with document-level permissions (overview page). Worth one line on the page: permission-aware indexing limits some parsing choices.

---

## 7. Repo grep: "90+", "40+", "500+", "Trusted by" (content/, components/, app/, lib/)

| File:line | Hit | Note |
|---|---|---|
| content/services/ai-workflow-automation-service.ts:20 | `{ label: 'PROJECTS', value: '500+' }` | **Live unapproved stat** (same "500+ projects" that was removed elsewhere as never approved). Flag for removal. |
| content/services/ai-strategy-advisory.ts:9 | comment: old "500+ projects / 120+ clients" stats removed | comment only |
| content/services/custom-ai-development.ts:10 | same comment | comment only |
| content/case-studies/clickmasters-ai-lead-response-case-study.ts:895 | "A suite of 40+ test scenarios re-run before every change" | case-study fact, not a trust stat; confirm with owner |
| components/cms/CmsLogosSection.tsx:5 | comment: `"Trusted by" strip (CMS "logos")` | component exists; check whether any page renders it with unapproved logos |
| "90+" | no hits | |

No hits in ai-knowledge-assistants.ts.

---

## 8. Inbound links to /services/ai-knowledge-assistants

Files in content/ linking to the path (count of occurrences, incl. link-list entries):

- Blog: ai-agents-vs-ai-assistants (2), ai-chatbot-testing (2)
- Industries: finance-accounting (1), law-firms (1), marketing-agencies (1), professional-services (2), saas (1)
- Products parents: ai-agents-platforms (2), ai-customer-support (2), ai-document-data-intelligence (2), ai-hr-recruitment (2)
- Products children: ai-agent-development (2), **ai-agent-platform (2, EXACTLY FIVE)**, **multi-agent-systems (2, EXACTLY FIVE)**, ai-chatbot-software (2), ai-customer-support-software (2), **ai-contract-analysis (2, EXACTLY FIVE)**, ai-document-processing-software (2), ai-ocr-software (2), ai-shopping-assistant (2), ai-employee-management-software (2), ai-hr-automation (2), ai-integration-services (3), ai-powered-business-software (2), enterprise-ai-automation-solutions (2), ai-education-automation (2), ai-legal-automation (2)
- Services: ai-agent-development (2), ai-agents-and-assistants (5), ai-automation (1), ai-chatbot-automation (6), ai-strategy-advisory (1), ai-voice-agents (2), custom-ai-development (3), data-and-integration (1)
- Solutions hubs: ai-agents (1), ai-chatbots (2), customer-support-automation (2)
- Self: ai-knowledge-assistants (3)

The "noindex" matches in some of these files are header comments about not linking to noindexed /solutions/*/for-* pages; none of the listed files appears to be noindexed itself.

**EXACTLY FIVE files** (do not add or remove links there without swapping one): 
- content/products/ai-agents-platforms/ai-agent-platform.ts (line 20 header; link at line 105)
- content/products/ai-agents-platforms/multi-agent-systems.ts (line 18; link at line 190)
- content/products/ai-document-data-intelligence/ai-contract-analysis.ts (line 17; link at line 168)

Site-wide: also in components/landingPage/Footer.tsx, components/landingPage/navConfig.ts, app/sitemap_utils.ts, lib/inline-links-core.ts (auto-links "knowledge assistant", "knowledge base", "internal knowledge"), lib/link-graph.ts (lines 55, 74), lib/internal-links.ts line 264 (outbound related products from this page: ai-virtual-assistant, ai-customer-support-software, ai-document-processing-software).

---

## UNVERIFIABLE items this round
- Published JELS PDF text (nlp.stanford.edu connection refused); relied on Stanford Law publication page for published wording.
- Notion: which billing period the $20 Business price applies to.
- Google Agent Search: ACL change propagation timing.
- Glean permissions doc (docs.glean.com/security/permissions 404); Guru `verifying-cards` URL 404 (used `verifying-and-unverifying-cards` instead).
