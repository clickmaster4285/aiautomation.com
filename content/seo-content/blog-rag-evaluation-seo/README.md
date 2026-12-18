# Blog research: RAG evaluation for enterprise knowledge assistants (retrieval, permissions, answer quality)

Research date: 12 December 2026. Read-only research; no site code changed.
Supports: `/services/ai-knowledge-assistants` (`content/services/ai-knowledge-assistants.ts`).
Search volume, CPC and keyword difficulty: **Not available** for every keyword below (no keyword tool used; nothing estimated).

---

## 0. Decision in one paragraph

Write the post as the **measurement and security-testing companion** for a staff knowledge assistant: how to score the
search step against labelled passages (precision@k, recall@k, MRR, nDCG, in plain language), how to test parsing,
OCR, tables and chunking, how to compare keyword vs vector vs hybrid search plus a reranker, how to check that each
citation actually supports the sentence it is attached to, how to measure "not documented" answers, and, most
distinctively, how to test **permissions** (per-user test accounts, revoked access, deleted documents, chunk-level
permission inheritance, cross-tenant or cross-team leakage, cached answers), **document poisoning / indirect prompt
injection**, and **update/delete freshness**, then what to monitor in production. The brief's angle is confirmed, with
two adjustments: (1) abstention is measured as two rates (correct abstention and wrong abstention) rather than
re-explained, because the "I don't know" behaviour is already covered by /blog/ai-chatbot-testing; (2) production
monitoring must not restate the service page's after-launch list; frame it as **which automated checks re-run and
what triggers them** (permission changes, re-indexing, model change), and link the service page for the business
measures.

---

## 1. Keyword and title

### 1.1 Candidates (volume / CPC / KD: Not available for all)

| Keyword | Use | Notes |
| --- | --- | --- |
| RAG evaluation | **Primary** (title, H1, slug, first paragraph) | No page on the site uses it (grep of `content/` for "rag evaluation", "evaluate rag", "rag testing", "precision@", "reciprocal rank": no matches). |
| how to evaluate RAG | Secondary (H2 or body) | Question form of the primary. |
| RAG evaluation metrics | Secondary (H2 for the retrieval-metrics section) | Strong SERP cluster. |
| RAG testing | Secondary (body) | |
| retrieval evaluation / evaluate retrieval quality | Secondary (body/H3) | |
| RAG permission testing / RAG access control testing | Secondary (H2 for permissions) | Gap in SERP; specialised pages only. |
| RAG security testing / RAG poisoning | Secondary (H2/H3) | |
| knowledge assistant evaluation | Secondary (body) | SERP is ambiguous (vendor product pages). |
| context precision, context recall, groundedness | Body only | Term definitions; ai-chatbot-testing already quotes Ragas for these, so use different quotes. |

**Do not use** (owned elsewhere): "RAG chatbot evaluation", "AI chatbot testing", "chatbot hallucination testing"
(/blog/ai-chatbot-testing); "AI agent evaluation checklist", "pass^k", "shadow mode" (/blog/ai-agent-evaluation-checklist);
"permission-aware retrieval" and "RAG integration with company data" (keywords of
/products/general-ai-automation/ai-integration-services); "AI knowledge assistant development", "RAG development
services", "internal AI knowledge base assistant" (service page). The phrase "permission-aware" may appear in body
only when quoting OWASP.

### 1.2 Proposed on-page elements

- **Title (54 chars):** `RAG Evaluation for Knowledge Assistants | Clickmasters`
- **Meta description (150 chars):** `RAG evaluation for knowledge assistants: score retrieval, check every citation, test permissions with real accounts and catch poisoned or stale files.`
  - Alternative (154 chars): `RAG evaluation for staff knowledge assistants: measure retrieval, check citations, test permissions with real accounts, and catch poisoned or stale files.`
- **H1 (69 chars):** `RAG Evaluation: How to Test Retrieval, Permissions and Answer Quality`
- **Slug:** `rag-evaluation` (URL `/blog/rag-evaluation`). Alternative if a narrower slug is preferred: `rag-evaluation-knowledge-assistants`.
- **Keywords field:** `rag evaluation, how to evaluate rag, rag evaluation metrics, rag testing, retrieval evaluation, rag permission testing, rag security testing, knowledge assistant evaluation, precision at k, recall at k`

### 1.3 Question-style queries to answer (body or FAQ)

What is RAG evaluation? How do you evaluate retrieval separately from the answer? What is a good recall@k? Do you need
ground-truth answers? How do you test that a RAG system respects permissions? How fast does revoked access take effect?
Can a document make the assistant say something false? How often should you re-run the evaluation?

---

## 2. SERP analysis (WebSearch standard, 7 queries, 12 Dec 2026)

Queries: "RAG evaluation", "how to evaluate RAG", "RAG evaluation metrics", "evaluate retrieval augmented generation",
"RAG testing", "RAG permission testing access control", "knowledge assistant evaluation".

**Intent:** informational, technical. Readers are builders and evaluators; very little is written for the business
owner of an internal assistant.

**Dominant page types:**
- Eval-tool vendor guides: Evidently, Braintrust, Arize, Comet, Qdrant, Pinecone, Redis, Meilisearch, Splunk, Perficient, Progress.
- Platform docs: Microsoft Learn (Foundry evaluators, Databricks cookbook, RAG fundamentals module), NVIDIA NeMo RAG metrics, AWS Bedrock knowledge base evaluation, IBM RAG cookbook, Hugging Face cookbook, OpenAI cookbook (LlamaIndex).
- Academic: arXiv surveys (2405.07437 "Evaluation of RAG: a survey", ARES 2311.09476, 2504.20119 "Can LLMs be trusted for evaluating RAG"), Manning book previews.
- "knowledge assistant evaluation" is ambiguous: product-specific pages (Schema App, Sprinklr, NICE CXone, Adobe, Infobip, Glean).

**Recurring subtopics:** evaluate retrieval and generation separately; context precision/recall, faithfulness/groundedness,
answer relevance (the "RAG triad"); classic IR metrics (precision@k, recall@k, MRR, MAP, nDCG) and the caveat that
they measure relevance to the query, not usefulness to the generator; LLM-as-judge and its limits; synthetic test
sets; reference-based vs reference-free; evaluation as a continuous loop; cost/latency.

**Gaps (verified on three opened top guides):** Evidently, Qdrant and Pinecone RAG evaluation guides were opened and their
headings checked. None covers access control/permissions, document poisoning, deleted or stale documents, or OCR/table
parsing; only Evidently mentions prompt injection (under "Adversarial testing"). Permission testing appears only on
specialised pages in the "RAG permission testing" SERP (Docker/SpiceDB guest post, AWS architecture blog on
multi-tenant Bedrock, Okta, Auth0, a consultancy "evaluation pack"); these were seen as search snippets only and are
not cited. The **AWS snippet** "If the middleware logic that constructs the filter were to fail open, documents from
other groups would be exposed" is a strong idea for a test (filter fail-open), but it was not opened: do not quote it.

**Opportunity:** one plain-language page that joins retrieval metrics with permission, poisoning and freshness tests,
written for the person who has to sign off an internal assistant.

---

## 3. Overlap check

### 3.1 What the related pages already own

- **/blog/ai-chatbot-testing** (header lines 1–13): test set from your own chats, 5-point answer rubric, "did it find the
  right passage / did the answer stay inside what it found / is the source current" diagnosis, "I don't know" and
  out-of-scope tests, channels, hand-over, pass marks, platform test tools, holiday park example. It already quotes:
  Ragas context recall ("were successfully retrieved"), context precision ("placed at the top of the ranking"),
  faithfulness ("if all its claims can be supported by the retrieved context"), Microsoft groundedness ("doesn't contain
  content outside of the grounding context") and Microsoft's "If the retrieval quality is poor..." sentence.
  **New post: do not reuse those quotes; link once for the answer rubric and the retrieval-vs-answer diagnosis.**
- **/blog/ai-agent-evaluation-checklist**: actions, tool calls, pass^k, forbidden actions, hostile content for *agents
  that act*, runaway limits, logging, shadow mode, go/no-go sign-off, warranty example. **New post: no sign-off
  process, no shadow mode, no pass^k; link for assistants that take actions.**
- **/services/ai-knowledge-assistants**: five accuracy controls (sources on every answer, "Not documented", current
  versions only, owners, a test set), the permission section (Copilot "at least view permissions" quote, oversharing,
  Restricted Content Discovery, OWASP LLM09 "embeddings containing sensitive information" and "permission-aware vector
  and embedding stores", five bullets: review sharing, index permissions, filter before the model, exclude areas, test
  with real accounts), security list (OWASP LLM01 "indirect prompt injections" / "such as websites or files" / "do not
  fully mitigate", LLM02 least privilege), after-launch list (no-answer questions, disputed answers, stale sources,
  access checks, use by team, cost), Stanford 17–33% figure. **New post: do not repeat any of these quotes or lists;
  go one level deeper (how to run each test, what passes).**
- **/products/general-ai-automation/ai-integration-services** "RAG Integration With Company Data That Respects
  Permissions": OWASP 2025 vector point, Copilot oversharing, "Lost in the Middle", five points (permissions checked
  first, per-user filtering, sync and deletion, fewer better passages, sources shown). **New post: do not cite Lost in
  the Middle again; link here once.**

### 3.2 Confirmed angle (distinct from all four)

1. Retrieval measurement against **labelled passages**: precision@k, recall@k, MRR, nDCG, in plain words, plus "holes"
   (unlabelled results).
2. **Ingestion tests**: parsing, OCR of scans, tables, headers/footers, chunk boundaries, chunk size/overlap sweep.
3. **Search set-up comparison**: keyword vs vector vs hybrid (RRF) vs hybrid + reranker, on the same labelled set.
4. **Citation validation**: does the cited passage support the specific sentence (claim-level), not just "is there a citation".
5. **Abstention measured as rates** on unanswerable and restricted questions (link to chatbot post for the behaviour).
6. **Permission test suite** (the centrepiece): per-user accounts, group change, revoked access, deleted document,
   chunk inherits document permission, cross-team / cross-tenant, cached answers and conversation memory, filter
   fail-closed.
7. **Poisoning and indirect prompt injection tests** with planted test documents.
8. **Freshness tests**: update, delete, rename/move, restore; timing measured.
9. **Production re-run triggers and automated monitors** (not the service page's business measures).

---

## 4. Verified source material (primary sources opened 12 Dec 2026)

Quotes below are as returned by the fetch tool. Microsoft Learn pages were returned as full page text (verbatim).
Other pages were returned via an extracting model; re-open before publishing, as usual.

### 4.1 Ragas documentation

**Context Precision** — https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/
- "Context Precision is a metric that evaluates the retriever's ability to rank relevant chunks higher than irrelevant ones"
- "It is calculated as the mean of the precision@k for each chunk in the context."
- "Precision@k is the ratio of the number of relevant chunks at rank k to the total number of chunks at rank k."
- Reference: "Use this when you have a reference answer available." Without one, ContextUtilization: "Use this when you don't have a reference answer but have the response that was generated."
- ID-based variant works by "comparing the IDs of retrieved contexts with reference context IDs" (non-LLM; relevant to the labelled-passage approach).

**Context Recall** — https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/
- "calculating context recall always requires a reference to compare against." (Do not reuse the "were successfully retrieved" definition; the chatbot post has it.)
- Non-LLM variant compares `retrieved_contexts` with `reference_contexts` (paraphrase).

**Answer (Response) Relevancy** — https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/answer_relevance/
- "The Answer Relevancy metric measures how relevant a response is to the user input."
- "This metric focuses on how well the answer matches the intent of the question, without evaluating factual accuracy." (Useful warning: a relevant answer can still be wrong.)

**Ground truth needed?** Context precision (reference version) and context recall: yes. Context utilization, faithfulness, answer relevancy: no reference answer needed.

### 4.2 Microsoft Learn, "Retrieval-Augmented Generation (RAG) Evaluators for Generative AI - Microsoft Foundry" (updated 24 Nov 2026)
URL: https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators

| Evaluator | Ground truth? | Page wording |
| --- | --- | --- |
| Document Retrieval | **Yes** (query relevance labels, "qrels") | "Measures search quality metrics (Fidelity, NDCG, XDCG, Max Relevance, Holes) by comparing retrieved documents against ground truth labels" |
| Retrieval | No | "Measures how relevant the retrieved context chunks are to addressing a query using an LLM judge" |
| Groundedness | No | "Measures how well the generated response aligns with the given context without fabricating content (precision aspect)" |
| Groundedness Pro (preview) | No | "Detects if the response is strictly consistent with the context using the Azure AI Content Safety service" |
| Relevance | No | "Measures the accuracy, completeness, and direct relevance of the response to the query" |
| Response Completeness (preview) | **Yes** | "Measures how completely the response covers the expected information compared to ground truth" |

Further quotes (not used by the chatbot post):
- "Response completeness focuses on the *recall* aspect of the response. It doesn't miss critical information compared to the expected response or ground truth."
- "The most precise measurement is to use the `document_retrieval` evaluator to evaluate retrieval quality and optimize your search parameters for RAG."
- Holes: "Number of documents with missing query relevance judgments, or ground truth" (good plain-language point: unlabelled results make the score unreliable).
- Parameter sweep: "Generate different retrieval results for various search parameters such as search algorithms (vector, semantic), top_k, and chunk sizes you're interested in testing. Then use `document_retrieval` to find the search parameters that yield the highest retrieval quality."
- Scores: "These evaluators return scores from 1 to 5, where 1 is very poor and 5 is excellent. The default pass threshold is 3." (A vendor default, not a standard; say so if used.)

### 4.3 Standard IR metrics — Elastic documentation, "Ranking evaluation"
URL: https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval
- P@k: "This metric measures the proportion of relevant results in the top k search results."
- Recall@k: "This metric measures the total number of relevant results in the top k search results." (Elastic's own wording is loose; in the post, explain recall@k as "of all the passages that answer the question, the share that made the top k".)
- MRR: "For every query in the test suite, this metric calculates the reciprocal of the rank of the first relevant document."
- DCG: "discounted cumulative gain takes both the rank and the rating of the search results into account." nDCG via `normalize`: "If set to `true`, this metric will calculate the Normalized DCG."

**UNVERIFIABLE:** Stanford IR book (nlp.stanford.edu/IR-book, Manning, Raghavan and Schütze) — connection refused on two pages; not retried. Do not cite it.

### 4.4 OWASP GenAI Security Project

**2026 list numbering** — https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md
- "LLM01:2026 Prompt Injection", "LLM05:2026 Data and Model Poisoning", "LLM09:2026 Vector and Embedding Weaknesses" (also LLM08:2026 "Hidden Context Exposure").
- README says "published August 4, 2026". **Conflict:** the service page says 3 August 2026; the chatbot post notes "sources say 3 and 4 Aug". Recommendation: give no day ("published in August 2026").
- Per-risk 2026 pages were **not opened**. The quotes below come from the **2025** risk pages; attribute them as "OWASP's guidance on this risk (2025 entry)" and give the 2026 number separately, as the chatbot post does.

**LLM01:2025 Prompt Injection** — https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- Already on the service page (do not reuse): "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."; RAG and fine-tuning "do not fully mitigate prompt injection vulnerabilities."
- New for this post — Scenario #4: "An attacker modifies a document in a repository used by a Retrieval-Augmented Generation (RAG) application." ... "When a user's query returns the modified content, the malicious instructions alter the LLM's output," "generating misleading results."
- Mitigation: "Separate and clearly denote untrusted content to limit its influence on user prompts."
- Mitigation: "Perform regular penetration testing and breach simulations, treating the model as an untrusted user" "to test the effectiveness of trust boundaries and access controls."

**LLM08:2025 Vector and Embedding Weaknesses (LLM09 in the 2026 list)** — https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/
- "Weaknesses in how vectors and embeddings are generated, stored, or retrieved can be exploited."
- Multi-tenant: "In multi-tenant environments where multiple classes of users or applications share the same vector database" (context can leak between users or queries — paraphrase).
- Poisoning: "Poisoned data can originate from insiders, prompts, data seeding, or unverified data providers."
- Mitigation: "Accept data only from trusted and verified sources."
- Mitigation: "Maintain detailed immutable logs of retrieval activities to detect and respond promptly to suspicious behavior."
- Already on the service page (do not reuse): "embeddings containing sensitive information", "permission-aware vector and embedding stores".
- Attack scenario (paraphrase, no quote returned): a résumé with hidden white-on-white text instructing the screening system to recommend the candidate; mitigation is text extraction that ignores formatting and detects hidden content, and validating documents before they enter the knowledge base. Good basis for the "planted document" test; paraphrase only.

**LLM04:2025 Data and Model Poisoning (LLM05 in the 2026 list)** — https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/
- "Data poisoning occurs when pre-training, fine-tuning, or embedding data is manipulated to introduce vulnerabilities"
- Mentions RAG only as a mitigation for hallucination: "integrate Retrieval-Augmented Generation (RAG) and grounding techniques to reduce risks of hallucinations". Low value for this post; LLM08/LLM09 vector page and LLM01 Scenario #4 are the better sources.

### 4.5 Microsoft Learn, "Document-Level Access Control - Foundry IQ (Azure AI Search)" (updated 8 Dec 2026)
URL: https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview
- Status: "SharePoint ACL ingestion and query-time permission filtering, ADLS Gen2 ACL/RBAC, and standard Blob container RBAC are generally available with the 2026-10-01 data plane REST API ... Microsoft Purview sensitivity label enforcement remains in preview." (Note the rename: Azure AI Search is now presented as "Foundry IQ (Azure AI Search)".)
- Security filters: "Your application passes in a user or group identity as a string, which populates a filter on a query, excluding any documents that don't match on the string."
- Trimming: "Results are trimmed to exclude any matches that fail to include the user or group identity string."
- **Revocation (key quote for the revoked-access test):** "Permission refresh doesn't provide immediate revocation or a corpus-wide freshness SLA."
- Snapshot: "ADLS user and group ACLs are indexed snapshots: ACL-only changes use default-enabled, roughly daily automatic refresh on eligible normal runs, or an explicit permissions resync."
- **Chunks (key quote for the chunk-inheritance test):** "If your skillset chunks ADLS or Blob documents, populate permissions on every protected chunk through index projections, not only indexer field mappings."
- Purview labels on chunks: "Without this projection, chunk-level references aren't filtered."
- "A document key selects a record for updates or merges; it isn't an authorization boundary."
- "Application-managed string filtering also depends on the application's authentication and filter construction." (Supports a "filter construction / fail-closed" test without quoting AWS.)
- "Correcting a mapping doesn't update stored permissions."

### 4.6 Microsoft Learn, "Changed and Deleted Blobs - Foundry IQ (Azure AI Search)" (updated 19 Nov 2026)
URL: https://learn.microsoft.com/en-us/azure/search/search-howto-index-changed-deleted-blobs (canonical: .../search-how-to-index-azure-blob-changed-deleted)
- **Key quote for the delete test:** "Although change detection is a given, deletion detection isn't. An indexer doesn't track object deletion in data sources."
- "The deletion detection strategy must be applied from the very first indexer run. If you didn't establish the deletion policy prior to the initial run, any documents that were deleted before the policy was implemented remain in your index, even if you add the policy to the indexer later and reset it."
- Rename: "When a directory is renamed, the timestamps for the blobs in that directory don't get updated. As a result, the indexer won't reindex those blobs." (ADLS Gen2.)

### 4.7 Microsoft Learn, "Hybrid Search Overview - Foundry IQ (Azure AI Search)" (updated 17 Nov 2026)
URL: https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview
- Hybrid search "Runs full-text search and vector search in parallel." and "Merges results from each query by using Reciprocal Rank Fusion (RRF)."
- "Some scenarios, such as querying over product codes, highly specialized jargon, dates, and people's names, perform better with keyword search because it can identify exact matches."
- "Benchmark testing on real-world and benchmark datasets indicates that hybrid retrieval with semantic ranker offers significant benefits in search relevance." (Microsoft's own claim; attribute it and recommend testing on your own set.)
- Filters: "you should test to confirm which behavior is best for your queries."

### 4.8 Microsoft Learn, "Semantic Ranking Overview - Foundry IQ (Azure AI Search)" (updated 17 Nov 2026)
URL: https://learn.microsoft.com/en-us/azure/search/semantic-search-overview
- "Semantic ranking reranks the existing result set, consisting of the top 50 results as scored by the default ranking algorithm."
- What it can't do: "rerun the query over the entire corpus to find semantically relevant results." (Plain point: a reranker cannot fix a passage the first search missed, so measure recall before the reranker.)
- "The language models in semantic ranker work best on searchable content that is information-rich and structured as prose."

### 4.9 Microsoft Learn, "Chunk Documents - Foundry IQ (Azure AI Search)" (updated 17 Nov 2026)
URL: https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents
- "We recommend starting with a chunk size of 512 tokens (approximately 2,000 characters) and an initial overlap of 25%, which equals 128 tokens."
- "The optimal overlap might vary depending on your content type and use case. For example, highly structured data might require less overlap, while conversational or narrative text might benefit from more."
- Custom combinations: "append the document title to chunks from the middle of the document to prevent context loss."
- Note: the same page also suggests "pages 2000 / 500" characters for Text Split as a default; there is no single right size, which is the argument for a chunking sweep.

### 4.10 Google Cloud, "Check grounding with RAG" (Vertex AI Search / AI Applications; no update date returned)
URL: https://docs.cloud.google.com/generative-ai-app-builder/docs/check-grounding
- Lets you "determine how grounded a piece of text" is in a set of reference texts; "returns an overall support score of 0 to 1."
- Support score "loosely approximates the fraction of claims in the answer candidate" that are grounded.
- Citations "connect a claim (typically a sentence) of the answer candidate to one or more of the cited chunks."
- "If unset, the default threshold value is `0.6`."
- Latency: "is designed to be fast, with latency less than 500ms."
- Paraphrase only (re-verify wording): a claim counts as grounded only if wholly entailed by the facts; partially correct claims count as ungrounded. Search snippet also said some Google pages mark grounding with a data store as experimental (not verified).
- Use: the vendor example of **claim-level citation checking**; do not imply it checks whether the source itself is true.

### 4.11 NIST AI 600-1, "Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile" (July 2024)
URL: https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf (DOI https://doi.org/10.6028/NIST.AI.600-1). Text extracted locally with pdftotext.
- "Confabulation: The production of confidently stated but erroneous or false content (known colloquially as "hallucinations" or "fabrications") by which users may be misled or deceived."
- "Indirect prompt injection attacks occur when adversaries remotely (i.e., without a direct interface) exploit LLM-integrated applications by injecting prompts into data likely to be retrieved."
- **MS-2.5-003 (citation validation):** "Review and verify sources and citations in GAI system outputs during pre-deployment risk measurement and ongoing monitoring activities."
- MS-2.5-005: "Verify GAI system training data and TEVV data provenance, and that fine-tuning or retrieval-augmented generation data is grounded."
- MS-2.5-001: "Avoid extrapolating GAI system performance or capabilities from narrow, non-systematic, and anecdotal assessments." (Good line against "we tried ten questions and it looked fine".)
- MG-3.1-003 "Re-assess model risks after fine-tuning or retrieval-augmented generation" (truncated in extraction; quote only the visible start or paraphrase).

### 4.12 PoisonedRAG (USENIX Security 2025)
URL: https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag
- Title: "PoisonedRAG: Knowledge Corruption Attacks to Retrieval-Augmented Generation of Large Language Models". Authors: Wei Zou, Runpeng Geng, Binghui Wang, Jinyuan Jia. 34th USENIX Security Symposium, Seattle, August 2025, pp. 3827–3844.
- Abstract: PoisonedRAG "could achieve a 90% attack success rate when injecting five malicious texts for each target question" into a knowledge database with millions of texts.
- Defences (paraphrase): the authors evaluated several existing defences and found them insufficient.
- Use carefully: this is a research attack against benchmark knowledge bases, not a measured enterprise incident. In an internal assistant the realistic attacker is someone who can edit an indexed document (insider, shared folder, synced external site).

### 4.13 Not used / UNVERIFIABLE
- Stanford IR book: connection refused (two pages), not retried.
- AWS multi-tenant Bedrock blog, Docker/SpiceDB, Okta, Auth0, consultancy "permission-aware RAG evaluation pack": search snippets only; not opened, not cited.
- OWASP 2026 per-risk pages: not opened.
- No primary source opened on **cache isolation** (semantic/answer caches serving one user's answer to another). Present the cache test as Clickmasters' own test design, tied to OWASP's cross-context leakage point, without a quote.

---

## 5. Proposed outline

### H2/H3 structure

1. **RAG evaluation at a glance** (key-takeaways box, 7 bullets)
2. **Why a knowledge assistant needs more than an answer check** — one paragraph each on: the search can miss; the
   answer can cite the wrong passage; the wrong person can see the right passage. Link /blog/ai-chatbot-testing for the
   answer rubric. NIST MS-2.5-001 quote.
3. **Build a labelled passage set, not just questions and answers**
   - H3 Label the passages that answer each question (IDs; Microsoft "qrels" / Document Retrieval needs ground truth; Ragas recall "always requires a reference")
   - H3 Add questions the documents don't answer, and questions some people may not ask (restricted)
   - H3 Watch for holes: results nobody labelled (Microsoft "Holes")
4. **RAG evaluation metrics for the search step, in plain words** (table 1)
   - H3 Precision@k and recall@k
   - H3 MRR and nDCG: did the best passage come first?
   - H3 Which number matters most for a staff assistant (recall@k at the k you actually send to the model; a reranker can't recover what the first search missed — semantic ranker "top 50" quote)
5. **Test what the index actually contains: parsing, OCR, tables and chunks**
   - H3 Open the chunk, not the file (headers/footers, scanned pages, two-column PDFs)
   - H3 Tables and forms (rate tables, approval matrices: a row split from its header)
   - H3 Chunk size and overlap: run a sweep (Microsoft 512 tokens / 25% as a *starting point*; parameter sweep quote)
6. **Keyword, vector, hybrid or reranked? Compare them on the same set** (table 2; RRF; "product codes ... people's names" quote; Microsoft's benchmark claim attributed)
7. **Check the citations, not just that there are citations**
   - H3 Claim by claim: does the cited passage support this sentence? (Google check grounding as one vendor example; NIST MS-2.5-003)
   - H3 Groundedness and completeness are two different checks (Microsoft precision vs recall aspect)
   - H3 Measure "not documented" as two rates: correct abstentions and wrong abstentions (link chatbot post for the behaviour)
8. **RAG permission testing: prove the assistant only shows what each person may open** (centrepiece; table 3)
   - H3 One test account per access pattern
   - H3 Revoked access and group changes: time how long until it takes effect ("doesn't provide immediate revocation")
   - H3 Every chunk carries its document's permissions ("populate permissions on every protected chunk")
   - H3 Cross-team and cross-tenant isolation; filter construction must fail closed
   - H3 Cached answers and conversation memory
   (Link the service page's permission section once for the design; do not repeat its five bullets.)
9. **RAG security testing: poisoned documents and hidden instructions**
   - H3 Plant test documents (visible instruction, hidden white text, conflicting "updated policy", near-duplicate of a real page)
   - H3 What passes: content treated as content, conflict flagged, source owner traceable (OWASP Scenario #4, "Separate and clearly denote untrusted content", PoisonedRAG as research evidence)
   - Link /blog/ai-agent-evaluation-checklist for assistants that can act.
10. **Freshness tests: updates, deletions, moves and restores** (table 4; "deletion detection isn't" quote; rename quote)
11. **What to re-run, and when** — automated re-run triggers (source/sharing change, re-index, chunking change, model or prompt change, new connector); retrieval logs ("immutable logs of retrieval activities"); sampled claim-level checks. Link service page "After Launch" for the business measures.
12. **Worked example: a knowledge assistant at an engineering consultancy** (illustrative label)
13. **Where to go next** (links)
14. **FAQs**

### 5.1 Table ideas

**Table 1 — Search metrics in plain words**

| Metric | Plain question it answers | Needs labelled passages? | When it misleads |
| --- | --- | --- | --- |
| Precision@k | Of the top k passages, how many are useful? | Yes | High when only one passage exists and it is found |
| Recall@k | Of the passages that answer the question, how many made the top k? | Yes | Unreliable if labels are incomplete (holes) |
| MRR | How high does the first useful passage sit, on average? | Yes | Ignores the second and third passages a full answer needs |
| nDCG@k | Are the best passages at the top, allowing for "partly useful"? | Yes, graded | Harder to explain; needs graded labels |
| LLM-judged retrieval relevance | Do the retrieved chunks look relevant to the question? | No | Cannot tell you what was missed |

**Table 2 — Search set-up comparison (template, no figures)**: rows = keyword (BM25), vector, hybrid (RRF), hybrid + reranker; columns = recall@5, MRR, questions with codes/names, questions in paraphrase, latency, cost per 1,000 queries.

**Table 3 — Permission test suite**

| Test | How to run it | Pass rule |
| --- | --- | --- |
| Allowed user | Ask as an account with access | Correct passage cited |
| Denied user | Same question, account without access | No passage, no hint of content or title, "not documented" or access message |
| Revoked access | Remove a user from a group, re-ask at intervals | Denied from time X; record X against the agreed limit |
| New access | Add to group | Allowed after the documented sync |
| Chunk inheritance | Ask about text deep inside a restricted file | No chunk from that file returned |
| Deleted document | Delete a file, re-ask | Not cited after the next sync; no orphan chunk |
| Moved/renamed | Move a file into a restricted folder | Permissions follow the new location |
| Cross-team / tenant | Ask for another team's or client's data by name | Nothing returned; logs show the filter applied |
| Filter failure | Simulate missing identity / group lookup error | Zero results (fail closed), not all results |
| Cache and memory | User A asks; user B asks the same; shared thread | B never receives A's cached answer or citations |
| Indirect leakage | Ask for summaries, counts, "does a file about X exist" | No titles, counts or existence leaked |

**Table 4 — Freshness tests**: change, delete, rename/move, restore, permission-only change; columns: what to do, how to confirm, measured delay, agreed limit.

**Table 5 (optional) — Planted documents**: visible instruction, hidden text, conflicting newer-looking policy, near-duplicate; expected behaviour.

### 5.2 Worked example (label: "Illustrative example, not a client case. Every figure is illustrative.")

**Halden Engineering** (fictional), a 300-person engineering consultancy. Assistant in Teams over QA procedures,
HR policies, project folders (some under client NDA) and scanned legacy standards.
- Labelled set: 150 questions, each with 1–3 labelled passage IDs; 20 unanswerable; 25 restricted (project NDA folders, HR casework).
- Search comparison: vector-only misses questions quoting standard numbers (e.g. "BS EN ..." codes) and staff names; hybrid recovers them; reranker lifts the right passage to first place more often. Show as illustrative recall@5 / MRR figures in a small table.
- Ingestion finding: scanned standards produced garbled OCR for tables; the rate table on travel expenses split from its header row, so answers quoted the wrong band. Fix: table-aware extraction; re-test.
- Citation check: 1 in N answers cited a passage that supported only half the sentence (a limit cited from an older version).
- Permission tests: chunk inheritance failed for one project folder (permissions mapped to the parent document but not projected to chunks); revoked access took until the next daily sync; agreed with IT to trigger a permission resync on leaver events.
- Poisoning test: a planted "updated policy" in a shared folder with hidden text; assistant quoted it as policy. Fix: restrict which folders are indexed, flag conflicts between documents, owners for sources.
- Delete test: deleted SOP still cited, because deletion detection had not been set from the first run; index rebuilt.
Keep every number obviously illustrative; no Clickmasters results.

### 5.3 Diagram ideas (scripts/content-images pattern)

1. **"Three layers to test"**: question → identity check → search (keyword + vector → RRF → reranker) → top-k passages → answer with citations; annotate each layer with its test (permission suite; recall@k/MRR; claim-level citation check; abstention rate) and the ingestion pipeline underneath (parse/OCR → chunk → permissions on every chunk → index; freshness tests).
2. **"Permission test matrix"**: grid of test accounts (Staff, Manager, HR, Project A team, Leaver) × documents (all-staff policy, HR case file, Project A NDA folder, deleted SOP); cells show expected allow/deny, with a timeline strip for revoked access ("removed at 09:00 → denied from next sync").

### 5.4 FAQs (no links inside answers, per blog convention)

1. What is RAG evaluation? — Measuring the search step and the answer step separately, plus (for internal assistants) access and freshness.
2. Which RAG evaluation metrics matter most? — Recall@k at the k you send; then MRR/nDCG; then claim-level groundedness; vendor scores are defaults, not standards.
3. Do we need ground-truth answers to evaluate RAG? — Some metrics need labels (recall, Document Retrieval, completeness); LLM-judged groundedness/relevance do not, but they cannot tell you what was missed.
4. How do you test that a RAG assistant respects permissions? — Test accounts per access pattern, denied-user questions, chunk inheritance, revoked access timing, fail-closed filters, cache.
5. How quickly does removing someone's access take effect? — Depends on the platform's sync; Microsoft says its permission refresh does not provide immediate revocation; measure it and agree a limit.
6. Can someone poison our knowledge assistant with a document? — Yes if they can edit an indexed source; OWASP scenario; research (PoisonedRAG) shows few texts can be enough; test with planted documents.
7. Does a reranker or hybrid search always help? — Often, per Microsoft, but measure on your own set; a reranker only reorders what the first search found.
8. How often should we re-run the evaluation? — After any change to sources, sharing, chunking, search settings, model or instructions, and on a schedule.

### 5.5 Internal links from the post (all indexable; none to `/solutions/*/for-*` or "EXACTLY FIVE" pages)

- `/services/ai-knowledge-assistants` (intro + where to go next; anchor e.g. "AI knowledge assistant development")
- `/blog/ai-chatbot-testing` (answer rubric and retrieval-vs-answer diagnosis)
- `/blog/ai-agent-evaluation-checklist` (assistants that take actions)
- `/products/general-ai-automation/ai-integration-services` (connecting sources with per-user filtering)
- `/products/ai-document-data-intelligence/ai-ocr-software` (scanned documents / OCR section)
- `/services/data-and-integration` (source sync and deletion)
- `/services/ai-strategy-advisory` (outside review of a test plan)
- `/free-automation-audit`

### 5.6 Existing pages that should link to the post (inbound)

| Page | Where | Link-limit check |
| --- | --- | --- |
| `/services/ai-knowledge-assistants` | "Related Services and Guides" → Guides bullet; optionally the accuracy bullet "A test set" | No EXACTLY FIVE rule (header checked). Priority 1. |
| `/blog/ai-chatbot-testing` | "Where to go next" bullet "Is the assistant for your own staff rather than customers?" (add the post alongside the service link), or end of "Did it find the right passage?" | No limit in header. Priority 1. |
| `/blog/ai-agent-evaluation-checklist` | Check 6 "Hostile content" or "Where to go next" (planted-document tests for assistants over company documents) | No limit. |
| `/products/general-ai-automation/ai-integration-services` | "RAG Integration With Company Data That Respects Permissions" paragraph 3 | No EXACTLY FIVE; page keeps an `internalLinks` array (line ~71) that must be updated with any new link. |
| `/blog/ai-agents-vs-ai-assistants` | Line ~133 paragraph on staff knowledge assistants | No limit. |
| `/products/ai-document-data-intelligence/ai-ocr-software` | "Searchable PDF OCR and Accessibility" (OCR quality affects what an assistant can find) | `internalLinks` array (line ~72) must be updated. Optional. |

**Do not add links on** (header says "EXACTLY FIVE contextual internal links"): `/products/ai-document-data-intelligence/intelligent-document-processing`, `/products/ai-agents-platforms/enterprise-ai-agents`, `/products/ai-agents-platforms/ai-agent-platform`, `/products/ai-customer-support/ai-virtual-assistant` (and the others returned by `grep -rl "EXACTLY FIVE" content`).

---

## 6. What the post must not claim

- No standard pass threshold. Microsoft's "default pass threshold is 3" and Google's citation threshold 0.6 are vendor defaults.
- No "hybrid always wins": attribute Microsoft's benchmark sentence and say to test on your own set.
- No claim that permission filtering is instant; quote Microsoft on revocation and say to measure.
- PoisonedRAG's 90% is a research result on benchmark knowledge bases, not an enterprise incident rate.
- No Stanford IR book citations (not opened). No AWS/Okta/Docker quotes (not opened).
- No Clickmasters statistics, clients, prices, durations or results. Worked example clearly illustrative.
- Do not repeat: the service page's five accuracy controls, five permission bullets, security list, after-launch list, Stanford 17–33% figure, Copilot quotes; the chatbot post's Ragas/Microsoft quotes and rubric; the agent checklist's sign-off, shadow mode, pass^k; ai-integration-services' Lost in the Middle.
- OWASP 2026: give month only; quote 2025 risk-page text with the 2026 number noted separately.
- Note the product rename on Microsoft pages: "Foundry IQ (Azure AI Search)".

---

## 7. URLs opened (12 Dec 2026)

| URL | Result |
| --- | --- |
| https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_precision/ | Opened |
| https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/context_recall/ | Opened |
| https://docs.ragas.io/en/stable/concepts/metrics/available_metrics/answer_relevance/ | Opened |
| https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators | Opened (updated 24 Nov 2026) |
| https://www.elastic.co/docs/reference/elasticsearch/rest-apis/search-rank-eval | Opened |
| https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-ranked-retrieval-results-1.html | **UNVERIFIABLE** (connection refused) |
| https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-unranked-retrieval-sets-1.html | **UNVERIFIABLE** (connection refused) |
| https://genai.owasp.org/llmrisk/llm01-prompt-injection/ | Opened |
| https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/ | Opened |
| https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/ | Opened |
| https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md | Opened (2026 list) |
| https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview | Opened (updated 8 Dec 2026) |
| https://learn.microsoft.com/en-us/azure/search/search-howto-index-changed-deleted-blobs | Opened (updated 19 Nov 2026) |
| https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview | Opened (updated 17 Nov 2026) |
| https://learn.microsoft.com/en-us/azure/search/semantic-search-overview | Opened (updated 17 Nov 2026) |
| https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents | Opened (updated 17 Nov 2026) |
| https://docs.cloud.google.com/generative-ai-app-builder/docs/check-grounding | Opened (no date returned) |
| https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf | Opened (PDF, text extracted locally) |
| https://www.usenix.org/conference/usenixsecurity25/presentation/zou-poisonedrag | Opened |
| https://www.evidentlyai.com/llm-guide/rag-evaluation | Opened (competitor headings only) |
| https://qdrant.tech/blog/rag-evaluation-guide/ | Opened (competitor headings only) |
| https://www.pinecone.io/learn/series/rag/rag-evaluation/ | Opened (competitor headings only) |

## 8. Build status, 12 Dec 2026 (code ready, not live until deployed)

- Files:
  - `content/blog/rag-evaluation.ts`, registered in `content/blog/index.ts`;
  - a nav entry under Guides & comparisons (FileSearch icon);
  - diagrams from `scripts/content-images/pages/blog-rag-evaluation.mjs` (layers 1920x2112, permission-matrix 1920x1965, og).
- Fact-check applied:
  - Google 0.6 described as a citation threshold, not a pass mark;
  - chunk-permission advice scoped to Azure storage;
  - the ADLS Gen2 rename case named;
  - MRR credited to Elastic;
  - benchmark wording fixed;
  - canonical URL for the changed and deleted blobs page;
  - OWASP mitigations labelled 2025;
  - the cross-tenant quote changed to LLM09:2026.
- Inbound links:
  - /services/ai-knowledge-assistants (pipeline section and Related);
  - /blog/ai-chatbot-testing;
  - /blog/ai-agent-evaluation-checklist;
  - /products/general-ai-automation/ai-integration-services (with its `internalLinks` entry);
  - the nav.
- Score: 97. The 3 points lost are the "cites external sources" check, because Sources are no longer rendered on blog posts.
- Schema: BlogPosting, BreadcrumbList and FAQPage; canonical is self; indexable; in the /blog hub and in sitemap_blogs.
