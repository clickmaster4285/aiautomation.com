# Research round 2: /services/ai-agent-development

Checked 12 Dec 2026 against the current `content/services/ai-agent-development.ts` (rewrite of 7 Dec 2026). This builds on files 01–11 in this folder and does not repeat them. It is read-only research; no project file except this one was changed.

**Method limits.** There is no keyword tool or GSC, so search volume, CPC, difficulty and rankings are **Not available**. WebSearch is US-located and returns a result list, not a Google rank check or a SERP capture. It does not show the People Also Ask box, so the questions in 1.3 are taken from competitor FAQs and question-style results. Two fetched sites (modelcontextprotocol.io and seo.com) contained "agent instructions" blocks in their page source. They were treated as page text and ignored.

---

## 1. Keywords and intent

### 1.1 Keyword set

| Keyword | Volume / CPC / KD | What the results show (WebSearch, US, 12 Dec 2026) | Intent | Where on our page |
|---|---|---|---|---|
| **AI agent development services** (primary) | Not available | seo.com, Clutch (many pages), Salesforce, IBM, Software Testing Help, Master of Code, Moveworks, Innowise, WPBrigade, Litslink, Redwerk | Commercial / transactional: agency service pages plus a directory | Title, H1, H2s, meta, FAQ: keep |
| AI agent development company | Not available | Almost all Clutch directory pages | Commercial investigation (a directory SERP) | Body copy plus a new "how to choose a partner" block (see 7). A Clutch listing is the realistic route to rank here |
| custom AI agent development | Not available | Mixed: cost guides (Cleveroad, Neontri, Bacancy, RaftLabs), agencies | Commercial plus cost research | Hero/H1 "custom agents", route table, cost section |
| agentic AI development services | Not available | Bacancy, 10Pearls, BRG, Toptal, PixelPlex, Coherent, Netguru, Mobisoft, SPD | Commercial (agency pages) | Currently only in the keywords field and "agentic" in one paragraph. Add it once to visible body copy, e.g. the at-a-glance or "What it includes" section |
| AI agent developers | Not available | Toptal, Upwork, Contra, Fiverr, Freelancer, staffing agencies | Transactional, but for hiring individual talent, which we do not sell | Comparison section ("hire a freelancer") already serves it. Do not chase it |
| build AI agents for business | Not available | Salesforce, Microsoft, SleekFlow, Hostinger, monday.com, Wix, Cybernews | Informational how-to (vendor guides) | Not winnable as the main target. Answer it in one FAQ and link to the product process page |

### 1.2 Metadata

| Field | Current | Length | Verdict | Suggested |
|---|---|---|---|---|
| Title | AI Agent Development Services for Business \| Clickmasters | 57 | OK: keeps the exact primary phrase | Keep. Alternative: "AI Agent Development Services: Custom Agents \| Clickmasters" (59) |
| Meta | AI agent development services: custom agents that read, decide and act in your CRM, inbox and help desk, with narrow access and approval on risky steps. | 152 | OK | Optional alternative (155): "AI agent development services: custom agents that work in your CRM, inbox and ERP, with least-privilege tools, human approval on risky steps and full logs." |
| H1 | AI Agent Development Services: Custom Agents That Act Inside Your Systems, Safely | **81** | **Over the 70-character limit** | "AI Agent Development Services: Custom Agents With Human Approval" (64), or "AI Agent Development Services: Custom Agents for Your Systems" (61) |

### 1.3 Buyer questions (taken from competitor FAQs and question-style results, not a PAA capture)

These come from the FAQs of Uvik (12), Innowise (11), Teamvoy (7), Redwerk (5) and SPD (4), and from the result titles for cost and hiring queries:
- How much does AI agent development cost? *(on page)*
- How long does it take to build an AI agent? *(on page)*
- What is the difference between an AI agent, a chatbot and workflow automation? *(on page)*
- How do I choose an AI agent development company? **Missing.** Uvik has an H2 for it, and it is the natural answer for the "company" query.
- Which frameworks and tech stack do you use (LangGraph, CrewAI, AutoGen)? *(FAQ answers generically; see gap 3.3)*
- Can AI agents integrate with our existing systems? *(on page)*
- Do I need a multi-agent system? **Thin** (only a "not a fit" bullet).
- How do you keep AI agents secure (prompt injection)? *(on page)*
- Who owns the code and the IP? *(on page, but overstated; see 3.7)*
- What happens when the AI model changes or is retired? **Thin** (the testing section mentions re-runs; there is no rollback).

---

## 2. Competitors

### 2.1 Profiles (pages fetched 12 Dec 2026)

| Competitor | URL | H2 topics (in order, condensed) | Depth | Proof types | Pricing / timeline disclosure (verbatim) | CTA |
|---|---|---|---|---|---|---|
| **Uvik** | uvik.net/services/ai-agent-development-services/ | At a glance; why it matters in 2026; what you get; what services include; scope at a glance; **agent vs chatbot vs workflow**; when an agent is worth building; use cases; **production architecture**; **human-in-the-loop controls**; **evaluation and observability**; **security and permissions**; Python-first delivery; process; **tech stack**; pricing and engagement; use cases by industry; cost; **how to choose an AI agent development company**; why Uvik; when Uvik is the right fit; markets; FAQ (12); related | Long (~4–5k words) | Clutch 5.0 (38 reviews), named clients and a metric, Gartner/Deloitte statistics, tech "certifications" in the footer | "Proof of concept $15K–$40K; production agents $40K–$250K+; senior engineers $50 to $99 per hour"; "A production deployment … commonly takes two to four months" (and a conflicting "$65/hour" in the FAQ) | "Request an AI agent architecture review", "Talk to a Python AI engineer" |
| **DBB Software** | dbbsoftware.com/solutions/ai-agents-development-services | **Fetch returned 403**, so the page was not read. The search snippet mentions multi-step planning, tool actions, human hand-off "when confidence is low", routing to cheaper models, and that clients own the systems | n/a | Clutch 5.0 per search snippet | Not seen | Not seen |
| **Teamvoy** | teamvoy.com/ai-agent-development-services/ | Trusted by; what problems agents solve; validate your architecture; services we offer (design: "tool choice, planning loop, state model, human approval checkpoints"; build; **run: eval suite, monitoring, regression detection, cost control, model fallback**); why Teamvoy; success stories; how to start; how we compare; stack; "We engineer for" (HIPAA, DORA, EU AI Act, SOC 2…); FAQ (7) | Medium (~1.2–1.5k words) | Named client logos (Nasdaq, Panasonic…), Clutch 4.9 / GoodFirms / Glassdoor ratings, 3 case studies | "3-5 days" readiness audit and "2 Weeks" agent sprint (both "Fixed scope"); "six to ten weeks" for one workflow | "Request AI Assessment", "Schedule a Technical Review", "Book a 15-minute technical call" |
| **SPD Technology** | spd.tech/agentic-ai-development-services/ | What makes agentic AI different; services; solutions; readiness check; success stories; industries; benefits; outcomes; why SPD; **engagement models**; clients; FAQ (4) | Long (~2–2.5k words) | 6 case studies, named testimonials, Clutch 4.8, outcome statistics ("50% Drop", "0 Downtime"), and a claimed Anthropic partner tier (seen only in a search snippet) | No price. "tailor … to your priorities, business goals, budget, and timeline" | "Get a Quote", "Run the Readiness Check", "Create My AI Agent" |
| **seo.com** (first result for the primary term) | seo.com/ai/services/ai-agent-development/ | What's included; agents by department; why choose; business benefits; customer benefits; CTA | Short (~1–1.2k unique words, copy repeated) | Agency-wide statistics, G2/Clutch reviews; no cases | Budget form bands only ("$2,500-5,000/month" … "$50,000/month") | "Get SEO Proposal" |
| **Innowise** | innowise.com/ai/development/agents/ | Services; case studies; where agents create value; benefits; **types of agents**; why Innowise; capabilities; process; testimonials; **tech stack**; industries; FAQ (11) | Long (~3–3.5k words) | ISO 9001/27001/13485, partner badges, named testimonials, case studies, Gartner/BCG statistics | "Most AI agents take 4–12 weeks to build"; budget bands in the form | "Get AI agents", "Book a call" |
| **Redwerk** | redwerk.com/services/ai-agent-development-company/ | Services; why you need experts; **types of AI agents**; selected cases; industries; why Redwerk; technologies; FAQ (5) | Medium (~1.5k words) | 4 cases, 3 named testimonials, badges, company statistics | No figures. "Simple AI customer service agents can be ready in weeks"; enterprise "might require several months" | "Hire Us", "Contact Us", free estimate |
| Master of Code | masterofcode.com/ai-agent-development-services | **403** (also 403 in round 1), so not read | – | – | – | – |

### 2.2 Coverage matrix (Y = covered, P = partial, N = not covered)

| Topic | Uvik | Teamvoy | SPD | seo.com | Innowise | Redwerk | **Our page** |
|---|---|---|---|---|---|---|---|
| MCP | Y | P | N | N | N | P | **Y** |
| OAuth / auth scopes | P | N | N | P | P | P | **P** (separate credentials, least access; no scopes or OAuth) |
| Rate limits / retries / idempotency | P | P | N | N | N | N | **P** (retry caps only) |
| Memory / state | Y | Y | N | N | P | N | **N** |
| Orchestration | Y | Y | Y | P | Y | P | **N** |
| Guardrails / prompt injection | Y | P | P | P | P | N | **Y** |
| OWASP | Y | N | N | N | N | N | **Y** (with dated quotes; two corrections needed, see 4) |
| Evaluation / testing | Y | Y | P | P | Y | Y | **Y** |
| Monitoring / cost per task | Y | Y | P | P | P | P | **Y** |
| Model version change / rollback | P | P | P | N | N | N | **P** (re-run tests; no rollback or pinning) |
| Ownership / handover | P | N | N | N | P | N | **Y** (overstated, see 3.7) |
| Human approval / draft mode | Y | Y | N | P | P | Y | **Y** (strongest on the SERP) |
| Multi-agent | Y | N | Y | N | Y | Y | **P** (a "not a fit" bullet only) |
| RAG / knowledge | Y | Y | N | N | Y | P | **P** (a link to knowledge assistants only) |
| Voice agents | N | P | N | P | P | P | **P** (link) |
| RPA comparison | N | N | N | N | N | N | **P** (five questions plus a link) |
| Architecture section | Y | Y | N | N | P | N | **N** (the six "parts" are delivery parts, not architecture) |
| Tech stack named | Y | Y | N | N | Y | Y | **N** (FAQ: "no fixed stack") |
| How to choose a partner | Y | P | N | N | N | N | **P** (comparison table only) |
| Prices / timelines published | Y | timelines | N | budget bands | timeline | vague | **N**: owner decision; never invent |

### 2.3 Gap table

| Topic competitors cover that we lack or handle thinly | Who covers it | Action |
|---|---|---|
| Agent architecture (model, tools, memory/state, orchestration, guardrails, logging) | Uvik, Teamvoy | Add a short "How a business agent is put together" list (6 bullets) that links to /products/ai-agents-platforms/ai-agent-platform for depth (see 3.3) |
| Memory and state | Uvik, Teamvoy | One bullet: what the agent remembers between steps and between cases, and where that is stored |
| Orchestration / multi-agent | Uvik, SPD, Innowise, Redwerk | One paragraph: start with one agent; split only when roles or tools differ. Use the OpenAI guide quote (verified, see 4.10) and link to multi-agent-systems |
| Integration engineering (OAuth scopes, rate limits, validation, retries, idempotency) | Partial everywhere | Clear differentiator: a 5-bullet "Connecting the agent to your systems safely" block (see 3.2) |
| Model change and rollback | Teamvoy ("model fallback", "automated rollback"), Uvik | Add pinning, staged rollout and rollback to "After launch" (see 3.6) |
| "How to choose an AI agent development company" | Uvik | Add 6–8 questions to ask any provider. This also serves the "company" query |
| Types of agents vs other AI | Innowise, Redwerk, Uvik | A compact comparison table: chatbot / knowledge assistant (RAG) / voice agent / workflow with AI step / RPA / agent / multi-agent (see 3.1) |
| Tech stack | Uvik, Innowise, Redwerk, Teamvoy | Optional. The site only names LangChain, LlamaIndex, CrewAI, AutoGen, MCP, REST/webhooks and OpenAI/Anthropic/Google/open-source models (per product-page rules); list those or keep linking to the platform page |
| Proof (cases, ratings) | All | **Do not invent.** The only on-site case study is `/case-studies/…` (content/case-studies/clickmasters-ai-lead-response-case-study.ts), which is a lead-response / receptionist case, not an agent build. Link it only if the owner confirms it is relevant |

| Topics where we are already stronger | Notes |
|---|---|
| Permissions, approvals and limits as deliverables | No competitor has read/draft/act levels, spend and volume caps, or the "lethal trifecta" rule |
| Dated, primary-sourced security references (OWASP, MCP spec, Invariant GitHub MCP case) | Only Uvik mentions OWASP, with no quotes or dates |
| When **not** to build an agent (five questions, "not a fit") | Nobody else |
| Platform vs custom route table with dated vendor prices | Nobody else on a service page |
| Testing method (repeated runs, tool-call checks, misuse cases) with τ-bench evidence | Teamvoy and Uvik name evals but give no method |
| Running-cost drivers and cost per task after launch | Teamvoy mentions per-call budgeting only |
| Regulation (GDPR Art 22, EU AI Act, Colorado) | Teamvoy lists acronyms only |

---

## 3. Content gaps in the brief

| # | Item | Covered now? | What to add (concise, factual) |
|---|---|---|---|
| 3.1 | Agent types vs chatbot / knowledge assistant (RAG) / voice agent / workflow / RPA / multi-agent | Chatbot: FAQ 4. Workflow: strong. Knowledge, voice and RPA: links only. Multi-agent: "not a fit" bullet | A 7-row grid "Which kind of AI do you need?": chatbot (answers in conversation) → /services/ai-chatbots; knowledge assistant (answers from documents with sources, RAG) → /services/ai-knowledge-assistants; voice agent → /services/ai-voice-agents; workflow with an AI step → /services/ai-workflow-automation; RPA (works through screens where there is no API) → /services/robotic-process-automation; agent (chooses next step and uses tools) → this page; multi-agent (several agents with separate roles) → /products/ai-agents-platforms/multi-agent-systems. **Keep each cell to one line** so it does not compete with /solutions/ai-agents ("Is it really an AI agent?" table) or the vs-blogs |
| 3.2 | Tool integration: MCP, auth/OAuth scopes, rate limits, input validation, retries, idempotency | MCP: yes (spec quotes). Separate credentials: yes. Retry caps: yes. Scopes, rate limits, validation, idempotency: **no** | Five bullets: (1) **Scopes:** each tool gets its own OAuth client or API key with only the scopes it needs. If you use MCP, its authorization spec is based on OAuth 2.1, says clients "SHOULD follow the principle of least privilege by requesting only the scopes necessary", and says authorization is "OPTIONAL" for MCP implementations, so check every MCP server before connecting it. (2) **Input validation:** the agent's tool calls are checked against a schema and business rules (e.g. allowed customer IDs, value limits) before they reach your system. (3) **Rate limits:** calls are queued and backed off when a system's API limit is reached. (4) **Retries with idempotency:** writes carry a unique request key where the target API supports one, so a retry cannot create a duplicate order or payment. (5) **Errors become hand-overs:** a failed tool call goes to a person with context instead of looping. Items 2–5 are engineering practice, not third-party claims. Do not attribute them to a source. |
| 3.3 | Architecture: model, tools, memory/state, orchestration, guardrails, logging | Partial. Tools, guardrails and logging: yes. Model: FAQ only. Memory/state and orchestration: no | Six short bullets: **Model** (chosen per task; can be swapped); **Tools** (one job each); **Memory and state** (what is kept within a task, what is stored between cases, where it lives and for how long); **Orchestration** (a workflow runs the fixed steps and calls the agent for the judgment step; multi-agent only when roles differ); **Guardrails** (permissions, approvals, limits, input/output checks); **Logs** (every tool call, input, result and approval). Link "AI agent platform" for depth. The "anatomy" figure can stay |
| 3.4 | Security: prompt injection, excessive agency, least privilege | Yes, strong | Fix the OWASP wording (4.1). Optionally add OWASP's "Least-Agency" principle from the Agentic Top 10 PDF (verified, 4.2): "avoid unnecessary autonomy; deploying agentic behavior where it is not needed expands the attack surface without adding value." It ties neatly to the five questions |
| 3.5 | Testing and evaluation | Yes, strong | No change. Optional: name the "pass^k" idea (all k attempts succeed) since τ-bench is already cited |
| 3.6 | Deployment and operations: monitoring, cost per task, model version changes, rollback | Monitoring and cost per task: yes. Model change: re-run the test set. Rollback: **no** (a stop switch only) | Add to "After launch": **pinned model versions** (no silent upgrades); **versioned instructions and tool configuration**, so the previous version can be restored; **staged rollout** of a new model or prompt (approval mode first); **deprecations watched**, e.g. OpenAI's deprecations page lists Assistants API shutdown "Aug 26, 2026" and Agent Builder "Nov 30, 2026" (verified, 4.11). The route table already cites these; reuse rather than repeat |
| 3.7 | Ownership and handover (code, prompts, eval sets, logs; third-party licences limit ownership) | Yes, but **overstated**: "The agent's code or configuration, instructions, test set and logs belong to you" and FAQ "You do." | Keep the promise only if the owner confirms that contracts say so **[CONFIRM]**. Add a limit sentence: "You own what we write for you: code, instructions, test set and documentation. The AI model, the agent platform and any connectors stay under their providers' licences and terms, and providers keep their own logs under their retention policies (see Risk & compliance)." This is factual and matches 4.6/4.7 |
| 3.8 | Draft / approval mode | Yes, strongest on the SERP | No change |

---

## 4. Fact verification (all opened 12 Dec 2026 unless marked)

### 4.1 OWASP Top 10 for LLM Applications 2026 / Excessive Agency (Guardrails section)

- Page says: "The OWASP Top 10 for LLM Applications 2026, published 3 August 2026, ranks this risk third as 'Excessive Agency' (LLM03)."
- Primary sources:
  - genai.owasp.org/top-10-for-llm-applications-2026/ lists "LLM03:2026 Excessive Agency". The full 2026 list: LLM01 Prompt Injection, LLM02 Sensitive Information Disclosure, LLM03 Excessive Agency, LLM04 Supply Chain, LLM05 Data and Model Poisoning, LLM06 Unbounded Consumption, LLM07 Misinformation, LLM08 Hidden Context Exposure, LLM09 Vector and Embedding Weaknesses, LLM10 Improper Output Handling.
  - genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ gives the title "OWASP GenAI LLM Top 10 2026" and the date **August 3, 2026**.
  - Conflict: the owasp.org legacy page date of 4 Aug appeared only in a search snippet. The legacy page itself, when opened, showed no date. Keep 3 August.
- Ranking and date: **correct**. The exact title is "OWASP GenAI LLM Top 10 2026", so either use that or keep the current descriptive name.
- Quotes, checked on genai.owasp.org/llm2026/llm032026-excessive-agency/:
  - "in response to unexpected, ambiguous or manipulated outputs from an LLM": **correct**.
  - Root causes are listed as "Excessive functionality.", "Excessive permissions.", "Excessive autonomy." The page's semicolon string "excessive functionality; excessive permissions; excessive autonomy." is **2025 formatting**. Present them as a list, not a verbatim quote.
  - "Limit the tools that LLM agents are allowed to call to only the minimum necessary": **correct**.
  - "Use human-in-the-loop control to require a human to approve high-impact actions before they are taken": **correct**.
  - **WRONG:** "implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not" is the **2025 (LLM06:2025)** wording. The 2026 page reads: "**Implement authorization in logic** rather than relying on an LLM to decide if an action is allowed or not." It also says checks may be made by the tool, by an independent pre-execution policy point, or by the downstream system.
- **Corrected wording:** "…and 'implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not.'"

### 4.2 OWASP Top 10 for Agentic Applications (Risk & compliance section)

- Page says: "In December 2025 OWASP published a separate Top 10 for Agentic Applications 2026. Its first three risks are Agent Goal Hijack, Tool Misuse and Exploitation, and Identity and Privilege Abuse."
- Primary sources:
  - genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications/ gives the name "OWASP Top 10 for Agentic Applications for 2026" and the date "December 9, 2025".
  - The PDF (genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf) has the cover "OWASP Top 10 For Agentic Applications 2026 … Version 2026 December 2025".
  - The list in the PDF: ASI01 Agent Goal Hijack; ASI02 Tool Misuse and Exploitation; ASI03 Identity and Privilege Abuse; ASI04 Agentic Supply Chain Vulnerabilities; ASI05 Unexpected Code Execution (RCE); ASI06 Memory & Context Poisoning; ASI07 Insecure Inter-Agent Communication; ASI08 Cascading Failures; ASI09 Human-Agent Trust Exploitation; ASI10 Rogue Agents.
- Verdict: **correct**. The PDF writes ASI03 as "Identity & Privilege Abuse" in places and "Identity and Privilege Abuse" in the contents; either is fine.
- New usable fact: the PDF says "We expand on the concepts of Least-Privilege and Excessive Agency by citing Least-Agency. This captures our advice to organizations to avoid unnecessary autonomy; deploying agentic behavior where it is not needed expands the attack surface without adding value." (Round 1 marked "least agency" as not on OWASP's page; it is in the PDF.)

### 4.3 GDPR Article 22

- Page says: right not to be subject to a decision "based solely on automated processing" with legal or similarly significant effects, and the right to obtain human intervention.
- Primary source: EUR-Lex (eur-lex.europa.eu/eli/reg/2016/679/oj/eng) **returned an empty page**, so the gdpr-info.eu mirror was used as the fallback:
  - Art 22(1): "The data subject shall have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal effects concerning him or her or similarly significantly affects him or her."
  - Art 22(3): "…at least the right to obtain human intervention on the part of the controller, to express his or her point of view and to contest the decision."
- Verdict: **correct.** Precision: 22(3) applies to the 22(2)(a) and (c) exceptions (contract, explicit consent). The current wording is acceptable for a service page.

### 4.4 EU AI Act application dates (Art 113) and the Digital Omnibus

- Page says: "Regulation (EU) 2026/1744 postponed the high-risk obligations, so we check the current dates for each project. The transparency rules in Article 50 apply from 2 August 2026." It also cites Article 14 (human oversight, ability to stop).
- **Adopted, not just proposed.** The final adopted text is Council/Parliament document PE-CONS 30/1/26 REV 1, "Strasbourg, 8 July 2026", procedure 2025/0359(COD): "Regulation … amending Regulations (EU) 2024/1689, (EU) 2018/1139 and (EU) 2023/1230 as regards the simplification of the implementation of harmonised rules on artificial intelligence (Digital Omnibus on AI)" (data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf).
  - New Art 113, third paragraph, point (c): "Chapter III, Sections 1, 2, and 3, with the exception of Article 6(5), shall apply from: (i) 2 December 2027 as regards AI systems classified as high-risk pursuant to Article 6(2) and Annex III; and (ii) 2 August 2028 as regards AI systems classified as high-risk pursuant to Article 6(1) and Annex I".
  - New point (a): Article 5(1) points (ba) and (bb) and Article 5(1a) and (1b) apply "from 2 December 2026".
  - Article 50 transitional rule: generative systems "placed on the market before 2 August 2026 shall take the necessary steps in order to comply with Article 50(2) by 2 December 2026". Recital (40) confirms "the general date of application is 2 August 2026".
  - Article 4: "This Regulation shall enter into force on the third day following that of its publication in the Official Journal."
- Publication: EFTA EEA-Lex (efta.int/eea-lex/32026R1744) gives "OJ L, 2026/1744, 24.7.2026", act date 8 July 2026 and EU compliance date 27.07.2026, which matches the third-day rule. EUR-Lex itself returned empty pages (3 attempts on different URLs), so the OJ page was not read directly.
- Verdict: the current wording is **correct but vague**. Now that the primary text has been read, give the dates.
- **Corrected wording:** "Regulation (EU) 2026/1744 (the Digital Omnibus on AI, in force since 27 July 2026) moved the high-risk obligations to 2 December 2027 for Annex III systems and 2 August 2028 for AI in products under Annex I. The Article 50 transparency rules have applied since 2 August 2026."
- **Article 14 wording** ("designed so people can oversee them, including the ability to stop them"): **not re-opened this round**, because EUR-Lex returned an empty page for Regulation 2024/1689. It was verified on 7 Dec (file 06), but under the no-carried-facts rule mark it **UNVERIFIED – remove**, or re-check Art 14(4)(e) in a browser before publishing.
- The "hiring or credit" examples of high-risk systems: Annex III was not re-opened. Same treatment: **UNVERIFIED – remove** the examples, or re-check Annex III points 4 and 5(b).

### 4.5 Colorado SB 26-189

- Page says: "Colorado replaced its AI Act with SB 26-189 on automated decision-making technology, signed on 14 May 2026, with core obligations from 1 January 2027."
- Primary source (leg.colorado.gov/bills/sb26-189):
  - Title "Automated Decision-Making Technology"; status "Became Law"; Governor signed 05/14/2026; Session Law Chapter 131, effective 05/14/2026.
  - Summary: the act "repeals and reenacts those provisions with new requirements", referring to "Senate Bill 24-205", which "created consumer protections in interactions with artificial intelligence systems".
  - Dates in the summary: developers must, "starting January 1, 2027", give deployers documentation; the attorney general adopts disclosure rules "by January 1, 2027"; deployer notice to consumers "within 30 days after the covered ADMT makes a consequential decision"; right to cure before AG action "before January 1, 2030".
- Verdict:
  - Bill number, title and signing date: **correct**.
  - "Replaced its AI Act": acceptable. The official text says it "repeals and reenacts" SB 24-205's provisions; "AI Act" is a popular name the page itself does not use.
  - "**Core obligations from 1 January 2027**" is **imprecise**. The summary dates the developer obligations and the AG rules to 1 January 2027 and gives no single start date for deployer duties.
- **Corrected wording:** "Colorado repealed and re-enacted its 2024 AI law (SB 24-205) as SB 26-189 on automated decision-making technology, signed on 14 May 2026, with developer obligations starting 1 January 2027."

### 4.6 OpenAI API data retention

- Page says: OpenAI says API data "isn't used for training our models, unless you have explicitly opted in" and may be kept for up to 30 days to identify abuse.
- Primary sources:
  - openai.com/enterprise-privacy/ (last updated January 8, 2026): "isn't used for training our models, unless you have explicitly opted in to share your data with us"; "OpenAI may securely retain API inputs and outputs for up to 30 days to provide the services and to identify abuse"; "You can also request zero data retention (ZDR) for eligible endpoints if you have a qualifying use-case."
  - developers.openai.com/api/docs/guides/your-data (redirected from platform.openai.com): abuse monitoring logs are kept "up to 30 days". ZDR and Modified Abuse Monitoring need OpenAI approval. `/v1/responses` keeps application state for at least 30 days by default when `store` is true. Files, Assistants, vector stores, fine-tuning, batches and conversations keep data "until deleted" and are not ZDR-eligible.
- Verdict: **correct**.
- Suggested addition (precision): "…and zero data retention is available for eligible endpoints on approval. Features that store data, such as files or stored responses, keep it until deleted."

### 4.7 Anthropic API retention

- Page says: Anthropic "will not use inputs or outputs from its commercial products for training by default and deletes them within 30 days, with some exceptions."
- Primary sources:
  - privacy.claude.com/en/articles/7996868 (dated August 18, 2026): "By default, we will not use your inputs or outputs from our commercial products to train our models."
  - privacy.claude.com/en/articles/7996866 (last updated July 1, 2026): "we automatically delete inputs and outputs on our backend within 30 days of receipt or generation". Exceptions: services with longer retention under your control (e.g. Files API), a "zero data retention agreement", Usage Policy enforcement ("up to 2 years" for violations), and legal requirements.
- Verdict: **correct**. Optional: mention that a zero data retention agreement is an option.

### 4.8 Gartner, June 2025 (40% of agentic AI projects cancelled)

- Page says: "In June 2025 Gartner predicted that over 40% of agentic AI projects will be cancelled by the end of 2027, citing escalating costs, unclear business value or inadequate risk controls."
- The primary source (gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027) returned **HTTP 403**, as it did in round 1 and for the 11 Dec blog post.
- The headline and date appear in search results on gartner.com URLs, and the reasons are consistent across secondary coverage. Even so, the primary text was not opened.
- **Verdict: UNVERIFIED – remove** (or a person checks it in a browser and records the quote and date in file 06 before it stays). Note that /blog/ai-agents-vs-ai-assistants already dropped this claim for the same reason, so removing it also makes the site consistent.

### 4.9 Platform prices ("Which route" table)

| Claim on page | Primary source, checked 12 Dec 2026 | Verdict |
|---|---|---|
| "Zapier includes Agents on all plans with activity limits (400 a month on Free)" | zapier.com/pricing: Agents on Free, Pro, Team and Enterprise; "All plans include basic access, with premium add-ons available for purchase". help.zapier.com article 26559132765325 (updated October 01, 2026): Free **400** activities/month, Pro **1,500**, Enterprise custom; per run 10 (Free) / 40 (paid) | **Correct** |
| "Make says its AI Agents are available on all plans and bills in credits" | make.com/en/pricing: "Make AI Agents" marked **"Beta"**, "Build and manage AI Agents in Make with our AI Provider (all plans)"; credit-based plans (Free 1,000 credits/month; Core $9, Pro $16, Teams $29 per month at the default 10,000-credit tier) | **Correct.** Add "(in beta)". Plan prices are not on our page; do not add them |
| "n8n Cloud starts at €20 a month billed annually, with a free self-hosted Community edition" | n8n.io/pricing: Starter "20€/mo, billed annually", 2.5K executions; Pro "50€/mo, billed annually". docs.n8n.io/hosting/community-edition-features/: "Community edition: the free edition. This is what n8n runs without a license key." | **Correct** |
| Copilot Studio: "$200 a month per pack of 25,000, or pay-as-you-go", M365 Copilot users build internal agents "at no additional cost", Azure subscription required | microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio: "Copilot Credit capacity packs of 25,000 Copilot Credits each, priced at $200.00/pack/month"; pay-as-you-go meter "requires no up-front license commitment" (no per-credit rate shown); "An Azure subscription is required to use agents"; M365 Copilot licensed users build internal agents "at no additional cost" | **Correct**. Pay-as-you-go needs an Azure subscription; already implied |
| Agentforce: "$2 per conversation, or Flex Credits at $500 per 100,000 credits with each action using 20 credits, plus per-user add-ons"; models cannot be mixed | salesforce.com/agentforce/pricing/: "$ 2 … USD/Per conversation"; "$ 500 … USD/Per 100k Credits"; "Agentforce actions are 20 Flex Credits, while Agentforce Voice actions are 30 Flex Credits"; add-ons "$ 150 user / month" (Sales, Service, Field Service, Operations), Industries "$ 175"; "No. Flex Credits and Conversations will not be supported in the same org." | **Correct.** Optional: "(voice actions 30 credits)" |
| "OpenAI shut down its Assistants API on 26 August 2026 and Agent Builder on 30 November 2026" | developers.openai.com/api/docs/deprecations: Assistants API shutdown "Aug 26, 2026" (notice Aug 26, 2025; replacement "Responses API and Conversations API"); Agent Builder shutdown "Nov 30, 2026" (notice Jun 3, 2026; replacement "Agents SDK or ChatGPT Workspace Agents") | **Correct** |

Update the "(December 2026)" stamps to read "checked 12 December 2026", or leave them as is, since they are still accurate.

### 4.10 Other external claims on the page

| Claim | Primary source opened 12 Dec 2026 | Verdict |
|---|---|---|
| Anthropic "Building effective agents" (Dec 2024): "finding the simplest solution possible, and only increasing complexity when needed" | anthropic.com/engineering/building-effective-agents, "Dec 19, 2024": "we recommend finding the simplest solution possible, and only increasing complexity when needed" | **Correct** |
| OpenAI "A practical guide to building agents" (2025): "a deterministic solution may suffice" | cdn.openai.com/…/a-practical-guide-to-building-agents.pdf (PDF metadata created 7 Apr 2025): "Before committing to building an agent, validate that your use case can meet these criteria clearly. Otherwise, a deterministic solution may suffice." | **Correct**. Also usable for 3.3: "Our general recommendation is to maximize a single agent's capabilities first." |
| Lethal trifecta (Simon Willison, June 2025) | simonwillison.net/2025/Jun/16/the-lethal-trifecta/ (16th June 2025): "Access to your private data", "Exposure to untrusted content", "The ability to externally communicate" | **Correct** (the page lower-cases them; fine) |
| Invariant Labs, May 2025, GitHub MCP: a malicious public issue led an agent to leak private repo data into a public PR, with no tool compromised | invariantlabs.ai/blog/mcp-github-vulnerability (May 26, 2025): "hijack a user's agent via a malicious GitHub Issue"; "leaking it in an autonomously-created PR in the public repository"; "this is not a flaw in the GitHub MCP server code itself"; "the issue emerges even with fully trusted tools" | **Correct** |
| MCP spec: hosts "must obtain explicit user consent before invoking any tool"; "MCP itself cannot enforce these security principles at the protocol level" | modelcontextprotocol.io/specification/latest (schema 2026-07-28): "Hosts must obtain explicit user consent before invoking any tool"; "While MCP itself cannot enforce these security principles at the protocol level, implementors SHOULD: …" | **Correct** |
| τ-bench (Sierra, June 2024): "on <50% of the tasks", "quite inconsistent (pass^8 <25% in retail)" | arxiv.org/abs/2406.12045 (submitted 17 Jun 2024): "succeed on <50% of the tasks, and are quite inconsistent (pass^8 <25% in retail)". The arXiv abstract page shows no affiliation; sierra.ai/blog/benchmarking-ai-agents (June 20, 2024) says "In our new research paper, we present a new benchmark, 𝜏-bench" | **Correct** |
| MCP authorization (for the new 3.2 copy) | modelcontextprotocol.io/specification/2026-07-28/basic/authorization: "Authorization is **OPTIONAL** for MCP implementations"; based on "OAuth 2.1 IETF DRAFT"; clients "SHOULD follow the principle of least privilege by requesting only the scopes necessary"; servers "MUST NOT accept or transit any other tokens" | **Verified**, usable |

---

## 5. Internal linking

### 5.1 What exists

- **Industry agent product pages (`ai-agents-for-*`): none exist.** There is no `ai-agents-for-*` file under `content/products/` and no route to one. Industry product pages live under `content/products/industry-specific-ai-automation/` (education, healthcare, legal, logistics, real estate) and are not agent-specific.
- **/products/ai-agents-platforms** children are all indexable: ai-agent-development, ai-agent-platform, autonomous-ai-agents, enterprise-ai-agents, multi-agent-systems.
  - **ai-agent-platform, autonomous-ai-agents, enterprise-ai-agents and multi-agent-systems each say "EXACTLY FIVE contextual internal links"** and none currently links to this service page. **Do not add links on those four pages.** Inbound links from them would mean swapping out an existing link, which is not recommended.
  - The hub (/products/ai-agents-platforms) and /products/ai-agents-platforms/ai-agent-development already link here ("AI agent development services").
- **Blog posts** (`content/blog/`): all ten are indexable, with no noindex flag in the blog files: ai-agents-vs-workflow-automation, ai-agents-vs-ai-assistants, bpa-vs-rpa-vs-workflow-automation, crm-erp-integration, how-to-automate-a-business-process, how-to-automate-business-reporting, n8n-vs-zapier-vs-make, processes-suitable-for-rpa, sales-automation-vs-marketing-automation, workflow-automation-roi. The two agent posts already link here ("custom AI agent development").
- **Noindexed:** every `/solutions/*/for-*` page (lib/solution-indexing.ts; `REINDEXED_FOR_INDUSTRY_PAGES` is empty), including the 13 /solutions/ai-agents/for-* pages. **Never link to them.**
- Already linking here: /services/ai-agents-and-assistants (×5), ai-automation, ai-chatbot-automation, ai-knowledge-assistants, ai-reporting-automation, ai-strategy-advisory, ai-voice-agents, ai-workflow-automation, business-process-automation, custom-ai-development, robotic-process-automation, homepage, /solutions/ai-agents, /platforms/n8n, /products/ai-customer-support/ai-virtual-assistant, /products/general-ai-automation/end-to-end-ai-automation and both agent blog posts.

### 5.2 Suggested inbound links (6)

| From page (file) | Where | Anchor | Why |
|---|---|---|---|
| /platforms/zapier-automation-services (content/Platforms/zapier-automation-service.ts:462) | "Services:" bullet of the Related list | "AI agent development services" | Zapier Agents is in our route table; no link today |
| /platforms/make-automation-services (content/Platforms/make-automation-service.ts:522) | "Services:" bullet | "custom AI agent development" | Same; the anchor varies from the Zapier one |
| /platforms/hubspot-automation-services (content/Platforms/hubspot-automation-service.ts:416 or the 521 Services bullet) | "AI agents and credits" cost driver or Services bullet | "AI agent development" | HubSpot credits/agents are discussed with no link |
| /blog/n8n-vs-zapier-vs-make (content/blog/n8n-vs-zapier-vs-make.ts ~line 131) | Sentence "n8n or custom code is usually the better base" | "custom AI agent development" | A direct buyer step from comparison to service |
| /blog/bpa-vs-rpa-vs-workflow-automation (~line 248) | Row "consider an AI agent only for the judgement" | "AI agent development" | Judgment-step routing |
| /industries/ai-automation-for-saas (content/Industries/saas.ts:438) | Related list that already has "[AI agents](/solutions/ai-agents)" | "AI agent development services" | Industry entry point; the file is not under the five-link rule |

Check each file's header for a link-count rule before editing. None of these six showed "EXACTLY FIVE".

### 5.3 Suggested outbound links from the service page (8)

| Anchor | Target (owner of the term) | Placement | Status |
|---|---|---|---|
| AI agent development process | /products/ai-agents-platforms/ai-agent-development (owns "AI agent development" as practice) | Process section | Exists; keep |
| AI agent platform | /products/ai-agents-platforms/ai-agent-platform (owns the stack) | New architecture list (3.3) | Exists in "What it includes"; move or duplicate into architecture |
| multi-agent systems | /products/ai-agents-platforms/multi-agent-systems | New "which kind of AI" grid (3.1) | Exists in "not a fit" |
| autonomy levels | /products/ai-agents-platforms/autonomous-ai-agents (owns autonomy levels) | Guardrails "Read, draft or act" bullet | New anchor; the page is linked only in Related today |
| n8n vs Zapier vs Make | /blog/n8n-vs-zapier-vs-make | Route table "Workflow tool" row | **New** |
| AI agents vs AI assistants | /blog/ai-agents-vs-ai-assistants | Grid row for chatbot/assistant (in body, not only Related) | Exists in Related only |
| AI integration services | /products/general-ai-automation/ai-integration-services | New integration block (3.2) | **New**; check that the target is indexable (products are) |
| AI agent examples by department | /solutions/ai-agents (owns bare "AI agents" / examples) | "What we build" subheading | Exists in Related as "AI agents"; a better anchor in body |
| processes suitable for RPA | /blog/processes-suitable-for-rpa | Grid RPA row | **New**, optional |

The page already has 41 in-copy links, so add these by **replacing or relocating** Related-list links rather than growing the count much.

---

## 6. Overlap check

| Page | Owns (from file header) | Overlap with the service page | How to keep them separate |
|---|---|---|---|
| /solutions/ai-agents (content/Solutions/ai-agents.ts) | "ai agents" (bare, informational), examples, use cases, "agent vs workflow", "agent washing". The header explicitly says not to target "AI agent development (services/company)" | **No keyword cannibalisation:** different title ("AI Agents: Examples and Use Cases") and different primary. **Structural overlap:** both pages carry the same template sections ("Six Phases, Each With a Gate", "What Each Phase Delivers", "After Launch", "Three Mistakes", "What Drives the Cost", "When an AI Agent Is the Wrong Answer", a platform/billing table, a laws section with GDPR Art 22). The solutions page bills by basis; the service page gives prices | Service page keeps: prices, route choice, engagement models, ownership, guardrails as deliverables. Solutions keeps: examples, research, laws in full. When adding the 3.1 grid, keep it to one line per row and link "Is it really an AI agent?" content rather than restating it. Avoid adding more laws (e.g. UK DUAA) here; those live on the solutions page |
| /products/ai-agents-platforms/ai-agent-development | "AI agent development" as a practice: PoC, tool design, evaluation, security testing, observability, running cost, timeline, maintenance. Its header forbids targeting the service terms | Topic overlap on testing, tool design, maintenance and cost. Title "AI Agent Development Process and Testing" vs ours "AI Agent Development Services for Business". The round 1 [CONFIRM] (drop "AI agent development services" from its keywords) appears resolved: the header now names the service terms as owned here | Keep the new 3.2/3.6 blocks to **buyer-level bullets** (what you get and why), and link "AI agent development process" for the engineering detail. Do not add H2s phrased as "How to test AI agents" or "AI agent tool design"; those are the product page's H2s |

Separate issue: `content/services/index.ts:121` card description reads "Build autonomous agents for complex tasks." This conflicts with the page's and the product pages' rule that agents are never fully autonomous. Suggest: "Custom AI agents with narrow access and human approval."

---

## 7. Prioritised change list

### Must do

1. **Fix the OWASP 2026 quote.** "implement authorization in downstream systems…" is the 2025 wording. The 2026 wording is "implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not". Present the root causes as a list, not a semicolon quote. *Reason: a misquote attributed to a dated source.*
2. **Shorten the H1 to 70 characters or fewer**, e.g. "AI Agent Development Services: Custom Agents With Human Approval" (64). *Reason: the brief's limit; it is 81 now.*
3. **Remove the Gartner 40% sentence**, or have a person verify it in a browser and record it in file 06. *Reason: the primary source returned 403 three times; rule: UNVERIFIED – remove. The vs-assistants blog already omits it.*
4. **Colorado:** replace "core obligations from 1 January 2027" with "developer obligations starting 1 January 2027" and "repealed and re-enacted its 2024 AI law (SB 24-205)". *Reason: the official summary dates developer and AG duties only.*
5. **EU AI Act:**
   - State the adopted dates: 2 December 2027 for Annex III and 2 August 2028 for Annex I, Regulation (EU) 2026/1744, in force 27 July 2026.
   - Re-verify or remove the Art 14 "stop" wording and the "hiring or credit" examples, because EUR-Lex could not be read this round. *Reason: precision plus the no-carried-facts rule.*
6. **Qualify ownership** (the After-launch paragraph and the FAQ "Who owns the agent and its data?"): add that models, platforms and connectors stay under their providers' licences and terms, and that provider-side logs follow provider retention. Owner to confirm that contracts promise ownership of code, instructions, test set and logs **[CONFIRM]**. *Reason: brief item; the current claim is absolute.*

### Should do

7. **Add an integration-safety block** (3.2: scopes/OAuth, schema validation, rate limits, idempotent retries, errors become hand-overs), with the verified MCP authorization facts. *Reason: no competitor covers it fully; it is the clearest new differentiator.*
8. **Add a short architecture list** (3.3: model, tools, memory/state, orchestration, guardrails, logs) and link "AI agent platform". *Reason: Uvik and Teamvoy cover it; we have no memory/state or orchestration.*
9. **Add a "which kind of AI do you need" grid** (3.1), seven one-line rows including RAG knowledge assistant, voice, RPA and multi-agent. Use the OpenAI "maximize a single agent's capabilities first" quote for the multi-agent row. *Reason: brief item; Innowise and Redwerk have "types of agents".*
10. **Add model-change and rollback practice** to After launch (3.6: pinned versions, versioned instructions and tool config, staged rollout, restore the previous version). *Reason: brief item; Teamvoy advertises rollback.*
11. **Add "How to choose an AI agent development company"**: 6–8 questions, e.g. who owns credentials and test set, how approvals work, how tests are repeated, how cost per task is reported, what happens on a model deprecation, exit/handover. *Reason: serves the "company" query; only Uvik has it.*
12. **Use "agentic AI development services" once in visible copy.** *Reason: secondary keyword; it is only in the keywords field now.*
13. **Fix the /services index card** ("Build autonomous agents…"). *Reason: contradicts the site's accuracy rules.*
14. **Add the 6 inbound links in 5.2** and the new outbound links in 5.3 (n8n vs Zapier vs Make, AI integration services, autonomy levels). *Reason: there are no inbound links from the platform pages that sell the tools named in our route table.*

### Optional

15. Add OWASP "Least-Agency" (verified in the PDF) next to the five questions.
16. Add "(beta)" to Make AI Agents, Agentforce voice actions at 30 credits, and OpenAI ZDR / Anthropic ZDR-agreement options.
17. Change the meta to the 155-character version that mentions logs and least privilege.
18. Name the frameworks the site already uses (LangChain, LlamaIndex, CrewAI, AutoGen) in the models FAQ, to match competitors' "tech stack" sections. Do not add others.
19. Publishing price ranges or timelines is an owner decision. Competitors publish them (Uvik $15K–$250K+, Innowise 4–12 weeks, Teamvoy 6–10 weeks). Never estimate them for us.

---

## 8. URLs opened (12 Dec 2026)

| URL | Status |
|---|---|
| https://genai.owasp.org/llm-top-10/ | 200 (shows the 2025 list and a link to 2026) |
| https://genai.owasp.org/top-10-for-llm-applications-2026/ | 200 |
| https://genai.owasp.org/llm2026/llm032026-excessive-agency/ | 200 (opened twice for wording) |
| https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/ | 200 (date Aug 3, 2026) |
| https://owasp.org/www-project-top-10-for-large-language-model-applications/ | 200 (no date) |
| https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications/ | 200 (list not in HTML) |
| https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/ | 200 (list not in HTML) |
| https://genai.owasp.org/wp-content/uploads/2026/11/OWASP-Top-10-for-Agentic-Applications-2026-12.6-1-1.pdf | 200 (PDF; text extracted locally) |
| https://leg.colorado.gov/bills/sb26-189 | 200 (opened twice) |
| https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng | Empty response |
| https://gdpr-info.eu/art-22-gdpr/ | 200 (fallback) |
| https://eur-lex.europa.eu/eli/reg/2026/1744/oj?locale=en | Empty response |
| https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202601744 | Empty response |
| https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202601744 | Empty response |
| https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ:L_202401689 | Empty response |
| https://data.consilium.europa.eu/doc/document/PE-30-2026-REV-1/en/pdf | 200 (PDF; text extracted locally) |
| https://www.efta.int/eea-lex/32026R1744 | 200 |
| https://openai.com/enterprise-privacy/ | 200 |
| https://platform.openai.com/docs/guides/your-data | 301 → developers.openai.com |
| https://developers.openai.com/api/docs/guides/your-data | 200 |
| https://developers.openai.com/api/docs/deprecations | 200 |
| https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data | 200 |
| https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training | 200 |
| https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027 | **403** |
| https://zapier.com/pricing | 200 (no activity figure in the fetched text) |
| https://help.zapier.com/hc/en-us/articles/26559132765325-How-is-Zapier-Agents-usage-measured | 200 |
| https://www.make.com/en/pricing | 200 |
| https://n8n.io/pricing/ | 200 |
| https://docs.n8n.io/hosting/community-edition-features/ | 200 |
| https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio | 200 |
| https://www.salesforce.com/agentforce/pricing/ | 200 |
| https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/ | 200 |
| https://invariantlabs.ai/blog/mcp-github-vulnerability | 200 |
| https://modelcontextprotocol.io/specification/latest | 200 (contained an embedded agent-instruction block; ignored) |
| https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization | 200 (same block; ignored) |
| https://arxiv.org/abs/2406.12045 | 200 |
| https://sierra.ai/blog/benchmarking-ai-agents | 200 |
| https://www.anthropic.com/engineering/building-effective-agents | 200 |
| https://cdn.openai.com/business-guides-and-resources/a-practical-guide-to-building-agents.pdf | 200 (PDF; text extracted locally) |
| https://uvik.net/services/ai-agent-development-services/ | 200 |
| https://dbbsoftware.com/solutions/ai-agents-development-services | **403** |
| https://teamvoy.com/ai-agent-development-services/ | 200 |
| https://spd.tech/agentic-ai-development-services/ | 200 |
| https://www.seo.com/ai/services/ai-agent-development/ | 200 (contained an agent-instruction block; ignored) |
| https://innowise.com/ai/development/agents/ | 200 |
| https://masterofcode.com/ai-agent-development-services | **403** |
| https://redwerk.com/services/ai-agent-development-company/ | 200 |

WebSearch queries (US, result lists only): "AI agent development services"; "AI agent development company"; "agentic AI development services"; "custom AI agent development for business how much does it cost how long"; "hire AI agent developers"; "how to build AI agents for business"; Uvik / DBB / Teamvoy / SPD company queries; OWASP agentic and LLM 2026 queries; Regulation 2026/1744; Gartner 40%; Zapier Agents activity limit; sierra.ai τ-bench.
