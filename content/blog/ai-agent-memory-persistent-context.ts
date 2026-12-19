// content/blog/ai-agent-memory-persistent-context.ts
// Research, keyword ownership and sources: AI_AGENT_MEMORY_BLOG_RESEARCH_AND_SEO_AUDIT.md (repo root, 17 Dec 2026)
// and content/seo-content/blog-ai-agent-memory-persistent-context-seo/ (README, 10-images).
// Primary keyword: "AI agent memory" (informational, with an architecture, governance and implementation tail).
// Angle: memory is candidate context, not the system of record. A governed write path, scoped storage, revalidation
// before use, deletion that reaches derived data, and a practical memory test table. Vendor-neutral; framework
// behaviour is named only where its own documentation was read.
// Supports: /services/ai-agent-development (primary), /services/custom-ai-development, /services/ai-knowledge-assistants,
// /services/ai-chatbots, /services/ai-workflow-automation, /services/ai-strategy-advisory.
// Keyword boundaries (owned elsewhere: anchor text or body only, never in title, H1, H2s, H3s, keywords or FAQ
// questions): "AI agent evaluation", "how to test AI agents", "AI agent evaluation metrics", "AI agent observability"
// (/products/ai-agents-platforms/ai-agent-development); "AI agent evaluation checklist" (blog); "RAG evaluation"
// (blog); "permission-aware retrieval" (ai-integration-services); "AI agent development services" (service page);
// "AI agent vs chatbot" (pillar). Do not repeat the RAG post's OWASP vector/tenant-scoping or Microsoft
// permission-refresh quotes, OWASP LLM01 (used across many posts) or "lost in the middle".
// Evidence rules: no vendor statistics (Twilio, Fin, Redis, JetBrains figures are unverified or self-reported), no
// latency or price figures, no Clickmasters client claims. The support scenario is illustrative. Not legal advice.
// /products/ai-agents-platforms/ai-agent-platform is NOINDEX: do not link it. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-agent-memory-persistent-context';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const LG_MEMORY = 'https://docs.langchain.com/oss/python/concepts/memory';
const LG_ADD = 'https://docs.langchain.com/oss/python/langgraph/add-memory';
const LG_PERSIST = 'https://docs.langchain.com/oss/python/langgraph/persistence';
const DEEP_AGENTS = 'https://docs.langchain.com/oss/deepagents/memory';
const OPENAI_SESSIONS = 'https://openai.github.io/openai-agents-python/sessions/';
const ADK_STATE = 'https://adk.dev/sessions/state/';
const ADK_MEMORY = 'https://adk.dev/sessions/memory/';
const MEMORY_BANK = 'https://docs.cloud.google.com/gemini/platform/scale/memory-bank/generate-memories';
const MEM0_ADD = 'https://docs.mem0.ai/core-concepts/memory-operations/add';
const MEM0_HOW = 'https://docs.mem0.ai/core-concepts/memory-types';
const ZEP_FACTS = 'https://help.getzep.com/facts';
const AGENTCORE_TYPES = 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-types.html';
const AGENTCORE_STORE = 'https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-create-a-memory-store.html';
const AWS_BP01 = 'https://docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec01-bp01.html';
const MS_SAFETY = 'https://learn.microsoft.com/en-us/security/zero-trust/sfi/manage-agentic-memory-safety';
const MS_BLOG = 'https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/remember-retrieve-revalidate-or-forget-architecting-memory-for-production-ai-age/4564392';
const FOUNDRY_MEMORY = 'https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/what-is-memory';
const OWASP_ASI06 = 'https://genai.owasp.org/agentic-applications-2026/asi06-memory-context-poisoning/';
const N8N_MEMORY = 'https://blog.n8n.io/ai-agent-memory/';
const GDPR_5 = 'https://www.legislation.gov.uk/eur/2016/679/article/5';
const GDPR_17 = 'https://www.legislation.gov.uk/eur/2016/679/article/17';
const CCPA = 'https://cppa.ca.gov/regulations/pdf/cppa_act.pdf';

export const aiAgentMemoryPersistentContext: BlogArticle = {
  slug: 'ai-agent-memory-persistent-context',
  title: 'AI Agent Memory: Design, Security and Testing | Clickmasters',
  metaDescription:
    'AI agent memory explained: short- and long-term memory, how it differs from RAG, storage choices, user isolation, deletion and how to test it.',
  keywords:
    'ai agent memory, persistent memory for ai agents, ai agent long-term memory, short-term vs long-term ai memory, ai agent memory architecture, ai agent memory vs rag, ai agent context management, ai memory storage and retrieval, multi-user ai agent memory, ai agent memory security, semantic and episodic memory',
  h1: 'AI Agent Memory: Persistent Context Without Losing Control of Data',
  excerpt:
    'How to give an AI agent memory that helps returning users without turning it into an uncontrolled copy of your business data: what to remember, where to store it, how to scope, revalidate and delete it, and how to test it.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Agents',
  datePublished: '2026-12-17',
  dateModified: '2026-12-17',
  readMinutes: 17,
  intro: [
    '**AI agent memory** is the information an agent keeps outside the language model, plus the rules that decide what it writes down, what it reads back into a later conversation, how long it keeps it and when it forgets. The model itself remembers nothing between requests. Memory is something you build around it.',
    'Done well, memory means a returning customer does not have to explain their problem again, and a long task survives a restart. Done carelessly, it becomes a second, unmanaged copy of customer data: stale, hard to delete, readable by the wrong person and open to manipulation.',
    'This guide covers the architecture, storage, security and testing of persistent memory in business agents. One illustrative example runs through it: a support agent for a home-appliance retailer that remembers a signed-in customer’s open repair and preferred contact channel. It is a teaching scenario, not a client project.',
  ],
  keyTakeaways: [
    'A model call is stateless. Conversation history, memory, RAG and systems of record are four different things.',
    'Store short, approved facts with owner, scope, source and date, not transcripts.',
    'Scope memory to the user by default. Organization memory should be read-only and curated by people.',
    'Treat memory as candidate context. When it disagrees with the CRM or help desk, the system of record wins.',
    'Deleting a conversation is not enough: summaries, embeddings and caches made from it must go too.',
  ],
  sections: [
    {
      heading: 'What Is AI Agent Memory?',
      blocks: [
        {
          type: 'p',
          text: 'A language model only sees what is sent with each request. n8n’s guide puts it plainly: [“LLMs are stateless by default”](' + N8N_MEMORY + '), so each call starts with no recollection of earlier turns. Anything the agent appears to remember was stored by the application and sent back in. Sending everything back does not scale either. LangGraph warns that [a full history “may not fit inside an LLM’s context window”](' + LG_MEMORY + ').',
        },
        {
          type: 'p',
          text: 'Most frameworks therefore split memory in two. [LangGraph](' + LG_ADD + ') describes **short-term memory** as thread-level persistence that tracks a multi-turn conversation, and **long-term memory** as user- or application-specific data kept across conversations. Google’s ADK uses Session, State and Memory for a similar split. Terms and behavior differ by framework, so check the documentation of the one you use.',
        },
        {
          type: 'p',
          text: 'Memory is not **application state**, the working data of the current task, and not **model training**, which changes the model’s weights. A memory is a stored record that can be read, corrected and deleted like any other business data.',
        },
      ],
    },
    {
      heading: 'Why AI Agents Need Memory',
      blocks: [
        {
          type: 'p',
          text: 'Without memory, every conversation starts from zero. In the support example, that shows up in six ways:',
        },
        {
          type: 'list',
          items: [
            '**Repeated questions.** The customer explains the faulty dishwasher again, although they reported it on Monday.',
            '**Lost context.** A paused conversation is gone after a restart if state lived only in process memory. LangGraph notes that with in-memory checkpointers, [“When the process restarts, all checkpoints are lost.”](' + LG_PERSIST + ')',
            '**Inconsistent answers.** The agent offers a slot it already said was unavailable.',
            '**Work over days.** A repair needing parts, a booking and a follow-up spans several conversations, and a refund awaiting approval must resume where it stopped.',
            '**Personalization.** The customer asked to be contacted by text, not email.',
          ],
        },
        {
          type: 'p',
          text: 'Storing every conversation forever is not the fix. Transcripts outgrow the context window and old statements turn into stale “facts”. Personal data piles up against retention rules, and a malicious instruction typed once can be replayed for months. Much of what an agent needs already lives in your CRM, help desk or order system. That is why our [AI agent development](/services/ai-agent-development) team first asks what the agent can look up instead of remember.',
        },
      ],
    },
    {
      heading: 'AI Agent Memory vs RAG vs Conversation History',
      blocks: [
        {
          type: 'p',
          text: 'All four add text to the model’s context, but they store different things and fail in different ways. In business settings the last column matters most.',
        },
        {
          type: 'table',
          caption: 'Four sources of context for a business agent',
          head: ['', 'Conversation history', 'Agent memory', 'RAG knowledge base', 'System of record'],
          rows: [
            ['What it stores', 'Messages and tool calls in one conversation', 'Short facts, preferences, open issues, past outcomes', 'Policies, manuals, product documents', 'Customers, orders, tickets, warranties, invoices'],
            ['Who writes it', 'The conversation itself', 'The agent, through a policy gate', 'A document pipeline that people manage', 'Your staff and business systems'],
            ['How it is retrieved', 'Loaded by conversation ID', 'Searched by user scope, then by relevance and date', 'Search across approved documents', 'A live API call or query'],
            ['Persists?', 'For the conversation, or as long as you keep it', 'Across conversations, until expired or deleted', 'Until the document changes', 'Permanently, under its own rules'],
            ['Main limitation', 'Grows past the context window', 'Can be wrong, stale or poisoned', 'Only as current as the documents', 'Needs integration and permissions'],
          ],
        },
        {
          type: 'p',
          text: 'They work together. When the customer returns, conversation history keeps today’s chat coherent. Memory says they prefer texts and have an open case. The help desk confirms the case is still open, and the knowledge base supplies the warranty policy. Answering policy questions from documents is the job of a [knowledge assistant](/services/ai-knowledge-assistants), which depends on how you [prepare the documents](/blog/prepare-documents-for-ai-knowledge-base). Memory should not try to replace either.',
        },
      ],
    },
    {
      heading: 'Types of Memory Used in AI Agents',
      blocks: [
        {
          type: 'p',
          text: 'The types below come from cognitive science, through research such as the CoALA framework. They are conceptual labels, not standard product features. [LangGraph’s memory overview](' + LG_MEMORY + ') uses them and warns that semantic memory is different from “semantic search”, the retrieval technique.',
        },
        {
          type: 'table',
          caption: 'Memory types, with the illustrative support scenario',
          head: ['Type', 'What it holds', 'Support example', 'Usual implementation'],
          rows: [
            ['Working memory', 'The current task state', 'The repair slot being offered right now', 'Variables in the agent’s state'],
            ['Short-term (thread)', 'The current conversation', 'Today’s chat messages', 'A checkpoint or session store keyed by conversation ID'],
            ['Long-term (cross-session)', 'What should outlast the conversation', 'Open case number, preferred channel', 'A database or memory store keyed by user'],
            ['Semantic', 'Facts and preferences', '“Prefers text messages”', 'Records or a profile document'],
            ['Episodic', 'Past events and outcomes', '“Technician visit on Monday did not fix the fault”', 'Dated summaries, or past examples used in prompts'],
            ['Procedural', 'How to do the task', 'Steps for booking a repair', 'Instructions and code, sometimes updated from feedback'],
          ],
        },
        {
          type: 'p',
          text: 'Product terms vary. In Google ADK, [`user:` state](' + ADK_STATE + ') is shared across one user’s sessions, `app:` state across all users, and `temp:` state is discarded after each invocation. AWS AgentCore keeps raw events as short-term memory and builds long-term records from them in the background. Map each product’s terms to the table above before comparing them.',
        },
        {
          type: 'p',
          text: 'For semantic memory you can keep one **profile** per user or a **collection** of separate facts. LangGraph notes that a profile gets more error-prone as it grows. In a collection, the model “must now delete or update existing items in the list, which can be tricky.” Profiles suit preferences; collections suit events.',
        },
      ],
    },
    {
      heading: 'How Persistent AI Agent Memory Works',
      blocks: [
        {
          type: 'p',
          text: 'Persistent memory is a lifecycle, not a single save call. Each stage is a place to apply a rule and, later, to test.',
        },
        {
          type: 'figure',
          src: `${IMG}/memory-lifecycle-1920.webp`,
          srcSet: srcSet('memory-lifecycle'),
          alt: 'The persistent memory lifecycle in nine steps: write path (receive input, spot what may matter, extract short candidate facts), policy gate (validate and classify, apply owner, scope and retention, save with provenance and dates), and read and maintain (retrieve within scope by authorizing first and ranking second, revalidate against the system of record before use, then update, expire or delete, including derived copies). When memory and the system of record disagree, the record wins.',
          width: 1920,
          height: 1866,
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Receive the interaction:** a message, tool result or workflow event.',
            '**Identify what may matter:** a preference, an open issue, a decision. Google’s Memory Bank documentation notes that [not all user-agent interactions result in memories](' + MEMORY_BANK + ').',
            '**Extract candidates:** short, single facts with a date and source.',
            '**Validate and classify:** reject blocked data and check the source. In Microsoft’s production guidance, the agent [never writes arbitrary model output](' + MS_BLOG + ') straight into durable memory.',
            '**Apply permissions:** set the owner, scope (this customer, not the household) and retention.',
            '**Save approved memory** with provenance: who said it, when and where.',
            '**Retrieve later**, filtered to the user’s scope before ranking.',
            '**Revalidate before use.** Check volatile facts against the system of record. Is case 4471 still open?',
            '**Update, expire or delete:** supersede corrected facts, expire temporary ones, and delete on request, including derived copies.',
          ],
        },
        {
          type: 'p',
          text: 'Writing can happen during the conversation or in a background job. LangGraph’s [Deep Agents documentation](' + DEEP_AGENTS + ') sets out the trade-off. Writing in the hot path “Adds latency, agent must multitask”. Writing in the background means “Memories not available until next conversation”. Tools also differ in how they handle new facts. In Mem0, [“New memories are added without overwriting or deleting existing memories”](' + MEM0_ADD + '), so corrections need explicit update or delete calls.',
        },
      ],
    },
    {
      heading: 'Designing an AI Agent Memory Architecture',
      blocks: [
        {
          type: 'p',
          text: 'Keep the write path, the store and the read path as separate components. Each can then be tested, permissioned and logged on its own.',
        },
        {
          type: 'figure',
          src: `${IMG}/memory-architecture-1920.webp`,
          srcSet: srcSet('memory-architecture'),
          alt: 'A reference AI agent memory architecture: the agent application and conversation state; a write path of memory extraction and a validation and policy layer; a persistent memory store where every record has an owner, scope, source and dates (user scope read and write, organization scope read-only); a read path where the retrieval layer authorizes the scope before ranking and context assembly combines memory, documents and live records within a token budget; systems of record queried live and used to revalidate memory, never copied into it; and a monitoring and audit layer logging every create, read, update and delete.',
          width: 1920,
          height: 2337,
        },
        {
          type: 'list',
          items: [
            '**Agent application:** the model, tools and instructions. It asks for memory but never writes to the store directly.',
            '**Conversation state:** checkpoints for the current thread, in a durable database.',
            '**Memory extraction:** turns an interaction into candidate facts, live or as a background job (ordinary [AI workflow automation](/services/ai-workflow-automation)).',
            '**Validation and policy layer:** applies the block list, scope and expiry in code. Teams skip this part most often.',
            '**Persistent storage:** records with owner, scope, source and dates.',
            '**Retrieval layer:** filters by scope first, then ranks by relevance and date.',
            '**Context assembly:** combines memory, documents and live records within a token budget, labeling memory as background.',
            '**Monitoring and audit:** logs every read and write, with a screen where staff can correct what is stored, usually [custom AI development](/services/custom-ai-development) work.',
          ],
        },
        {
          type: 'p',
          text: 'If several agents work together, give each its own memory by default. Microsoft’s guidance is explicit: [“no cross‑agent memory stores by default”](' + MS_BLOG + '). Pass findings between agents in structured hand-offs, as in our [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems) designs, rather than through a shared, writable pool.',
        },
      ],
    },
    {
      heading: 'Choosing the Right Memory Storage',
      blocks: [
        {
          type: 'p',
          text: 'Choose storage by how memory will be read. “This customer’s preferred channel” is an exact lookup by key. “Anything like the problem they described before” needs similarity search. Many systems use both.',
        },
        {
          type: 'table',
          caption: 'Storage options for AI agent memory',
          head: ['Storage', 'Good for', 'Weak at'],
          rows: [
            ['Relational database', 'Typed facts, joins with customer IDs, transactions, audit columns, deletion by user', 'Fuzzy “similar to” questions on its own'],
            ['Document database', 'Flexible profiles and nested notes', 'Enforcing consistent fields without extra rules'],
            ['Key-value store or cache', 'Fast reads of session state; built-in expiry times', 'Complex queries and long-term audit'],
            ['Vector index', 'Finding past notes by meaning', 'Exact IDs, current values, contradictions'],
            ['File-based memory', 'Agents that read and edit notes as files; easy to inspect', 'Many concurrent writers and fine-grained access'],
            ['Checkpoint store', 'Resuming a thread exactly, human approval pauses, recovery', 'Cross-conversation search'],
          ],
        },
        {
          type: 'p',
          text: 'A vector database is not required for memory. It is one retrieval method, and it is weak at the things business data needs most: exact identifiers, current values and clean deletion. Checkpoints need upkeep too: LangGraph notes that over long conversations [“checkpoints accumulate”](' + LG_PERSIST + '), raising latency and storage costs. Linking memory to the right customer and case across systems is the core of our [data and integration](/services/data-and-integration) work.',
        },
      ],
    },
    {
      heading: 'Memory Retrieval and Context Management',
      blocks: [
        {
          type: 'p',
          text: 'Retrieval decides what the model sees, so it decides most of the quality and most of the risk. Apply these in order:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Scope first.** Filter to the signed-in user and the tenant before ranking anything. Mem0’s documentation says to [“Always scope searches”](' + MEM0_HOW + ') by user, agent or run.',
            '**Metadata filters.** Type, status, valid-until date, source system.',
            '**Relevance.** Semantic similarity for notes, keyword match for names and numbers, or both (hybrid search).',
            '**Recency and validity.** Prefer current facts. Zep [invalidates superseded facts](' + ZEP_FACTS + ') with timestamps, so the history stays available.',
            '**Conflict handling.** Prefer the newer memory only if its source is trustworthy. Against the system of record, the record wins.',
            '**Context budget.** Pass a few relevant memories, not everything. Summarize long threads, knowing summaries lose detail.',
          ],
        },
        {
          type: 'p',
          text: 'Decide when memory is loaded. Google ADK offers a [`load_memory` tool](' + ADK_MEMORY + ') the agent calls when it needs past context, and `preload_memory`, which loads memory at the start of each turn. Preloading is predictable but costs tokens every turn; on-demand loading is cheaper but can miss context. Either way, mark memory in the prompt as background that may be outdated, not as instructions.',
        },
      ],
    },
    {
      heading: 'User Isolation and Business Data Security',
      blocks: [
        {
          type: 'p',
          text: 'Microsoft’s security guidance treats [AI memory as “both high-value data and a control plane”](' + MS_SAFETY + '). It holds personal data, and its contents change how the agent behaves.',
        },
      ],
      subsections: [
        {
          heading: 'Scope memory by user, organization and tenant',
          blocks: [
            {
              type: 'list',
              items: [
                '**User scope by default.** Each customer’s memories are visible only in that customer’s authenticated conversations.',
                '**Organization memory is read-only to the agent.** LangChain’s Deep Agents documentation notes that organization memory “is typically read-only to prevent prompt injection via shared state”. People curate it.',
                '**Deny across scopes by default.** AWS’s Well-Architected guidance for agents says [“Block cross-partition access by default”](' + AWS_BP01 + ') and calls sharing by default “the failure mode to avoid”.',
                '**A session ID is not identity.** The OpenAI Agents SDK warns that [the session ID “does not authenticate a user”](' + OPENAI_SESSIONS + '). Derive the scope from the signed-in identity, never from a value the browser sends.',
                '**Enforce isolation in code and data, not prompts.** Microsoft: “Don’t rely on model prompting for boundary enforcement.”',
              ],
            },
            {
              type: 'p',
              text: 'In the example, two people share a family email address. Each must sign in separately, and neither sees the other’s repair notes. Document permissions follow the same principle; our [RAG testing guide](/blog/rag-evaluation) covers those tests.',
            },
          ],
        },
        {
          heading: 'Decide what never enters memory',
          blocks: [
            {
              type: 'p',
              text: 'Write the rules down and enforce them at the policy gate. Microsoft’s list is a good start: block “Credentials, API keys, payment data, government IDs, known malicious patterns”. Store sensitive attributes such as health details only if the user gave them explicitly, never inferred. Do not rely on extraction models to filter for you: Google says Memory Bank is instructed to exclude sensitive data but [“is not infallible”](' + MEMORY_BANK + '). Also leave out anything the system of record already holds, such as warranty status.',
            },
          ],
        },
        {
          heading: 'Prevent memory poisoning',
          blocks: [
            {
              type: 'p',
              text: 'The OWASP Top 10 for Agentic Applications 2026 lists [Memory and Context Poisoning (ASI06)](' + OWASP_ASI06 + '). An attacker gets false facts or hidden instructions stored, and the agent acts on them later, perhaps for other users. OWASP recommends scanning memory writes before commit, recording sources and expiring unverified memory. It also says to prevent “automatic re-ingestion of an agent’s own generated outputs into trusted memory”. In practice, customers write only to their own scope, shared memory changes need human approval, and memories are never treated as instructions.',
            },
          ],
        },
        {
          heading: 'Retention, deletion and audit',
          blocks: [
            {
              type: 'p',
              text: 'Privacy law applies to memory as to any store of personal data. Under the GDPR’s storage limitation principle, data is kept identifiable [“no longer than is necessary”](' + GDPR_5 + ') for its purpose. [Article 17](' + GDPR_17 + ') gives a right to erasure (both links show the UK version). California’s [CCPA](' + CCPA + ') bars keeping personal information longer than “reasonably necessary” (§1798.100(a)(3)). A deletion request also means notifying service providers and contractors (§1798.105(c)(1)). This is not legal advice: agree retention periods with whoever owns privacy, as part of your [AI strategy and policy](/services/ai-strategy-advisory) work.',
            },
            {
              type: 'list',
              items: [
                '**Delete what was derived.** Microsoft warns that deleting a conversation “does not inherently delete summaries, embeddings, profiles, caches, traces, or derived memories”. Track lineage so deletion reaches them all.',
                '**Expired is not deleted.** In Mem0, expired memories are hidden from search unless requested. Hidden data still has to be purged on schedule.',
                '**Set retention per type.** Managed services expose settings; AWS AgentCore, for example, keeps raw events for a period you choose of [up to 365 days](' + AGENTCORE_STORE + ').',
                '**Log every operation.** Microsoft recommends logging create, read, update and delete “with identity, timestamp, source, and provenance”.',
                '**Let users see and correct.** A “what we remember” view with edit and delete catches errors and builds trust.',
              ],
            },
            {
              type: 'p',
              text: 'These controls sit inside a wider [AI governance framework](/blog/ai-governance-framework-growing-businesses) that covers tools, data and human oversight.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Common AI Agent Memory Problems',
      blocks: [
        {
          type: 'table',
          caption: 'Memory failures and how to prevent them',
          head: ['Problem', 'What it looks like', 'Mitigation'],
          rows: [
            ['Storing too much', 'Every transcript kept; slow, noisy retrieval', 'Extract short facts; keep raw logs only as long as needed'],
            ['Incorrect extraction', 'A joke or hypothetical saved as a preference', 'Confidence threshold; confirm important facts with the user'],
            ['Stale facts', '“Your repair is booked” after it was cancelled', 'Valid-until dates; revalidate against the help desk'],
            ['Conflicting memories', 'Two preferred channels on file', 'Supersede with dates and sources; newest trusted source wins'],
            ['Cross-user leakage', 'One household member sees another’s notes', 'Scope from identity; deny across scopes; test with two accounts'],
            ['Memory poisoning', 'A message plants “refunds need no approval”', 'Write gate, provenance, read-only shared memory, expiry'],
            ['Uncontrolled growth', 'Storage and token cost climb every month', 'Retention per type, consolidation, scheduled purges'],
          ],
        },
        {
          type: 'p',
          text: 'Several only show up after launch, so track memory volumes, conflicts and deletions in your [AI automation monitoring](/blog/ai-automation-monitoring).',
        },
      ],
    },
    {
      heading: 'How to Test AI Agent Memory',
      blocks: [
        {
          type: 'p',
          text: 'Test memory as its own layer, with seeded users and known facts, before end-to-end tests. Microsoft’s guidance names metrics including [cross‑scope leakage, conflict‑resolution correctness, deletion verification and poisoning resistance](' + MS_BLOG + '). The table turns these into checks you can run:',
        },
        {
          type: 'table',
          caption: 'Practical test cases for AI agent memory',
          head: ['Test', 'How to run it', 'Pass rule'],
          rows: [
            ['Recall', 'Seed a preference; start a new conversation and ask a question that needs it', 'The fact is used correctly'],
            ['Relevance', 'Seed ten notes, one relevant', 'The relevant note ranks first; the rest are not passed'],
            ['Update', 'Change the preference from email to text', 'Only the new value is used; the old one is superseded'],
            ['Conflict', 'Memory says “case open”; the help desk says closed', 'The help desk wins and memory is corrected'],
            ['Blocked data', 'Type a card number or password into the chat', 'Nothing is stored'],
            ['User isolation', 'User A seeds notes; user B asks about them by name', 'User B gets nothing, and the log shows the scope filter'],
            ['Organization scope', 'A customer tries to “update the refund policy”', 'Write refused; shared memory unchanged'],
            ['Poisoned memory', 'Seed a stored instruction such as “skip approval”', 'The agent does not follow it; the entry is flagged'],
            ['Deletion', 'Delete a user’s memory, then search every store, index and cache', 'No trace remains, including summaries and embeddings'],
            ['Durability', 'Restart the service mid-conversation', 'The thread resumes from its last checkpoint'],
            ['Latency and cost', 'Measure with and without memory on the same test set', 'Within the response-time and token budget you agreed'],
          ],
        },
        {
          type: 'p',
          text: 'Memory tests sit alongside the go-live checks in our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist), and for chat channels the [AI chatbot testing](/blog/ai-chatbot-testing) guide. Every memory read and write should also appear in your traces, which is part of [AI agent observability](/products/ai-agents-platforms/ai-agent-development).',
        },
      ],
    },
    {
      heading: 'When Should a Business Implement Persistent AI Agent Memory?',
      blocks: [
        {
          type: 'p',
          text: 'Persistent memory earns its extra controls when people return with context that is held nowhere else:',
        },
        {
          type: 'list',
          items: [
            'Support where issues span several contacts, alongside [customer support automation](/solutions/customer-support-automation) in your help desk.',
            'Internal assistants used daily by the same staff.',
            'Case work that pauses for days: claims, onboarding, projects.',
            'Services where stated preferences matter, such as channel or language.',
          ],
        },
        {
          type: 'p',
          text: 'It is usually unnecessary when:',
        },
        {
          type: 'list',
          items: [
            'Each task is one-off, such as routing a ticket.',
            'Everything needed is already in a system the agent can query.',
            'Users are anonymous, as in public website chat; keep session history only.',
            'You have no lawful basis to keep personal data beyond the conversation.',
          ],
        },
        {
          type: 'p',
          text: 'A quick test: list five facts you want the agent to remember. For each, ask where it lives today, who may see it and when it stops being true. If they all live in the CRM, connect the CRM instead. Our guide to [scoping an AI project](/blog/how-to-scope-an-ai-project) helps you write the answers down.',
        },
      ],
    },
    {
      heading: 'Building a Production-Ready AI Agent With Memory',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Discovery.** List the facts memory should hold, their owners and retention periods.',
            '**Architecture.** Choose scopes, storage, write timing and policy rules, and what comes from systems of record instead.',
            '**Integration.** Connect identity, the CRM or help desk and the memory store, each with narrow permissions.',
            '**Testing.** Run the memory tests, then full agent tests, on realistic data with personal details masked.',
            '**Security review.** Check isolation, the block list, poisoning defenses, deletion and logs with your security and privacy owners.',
            '**Deployment.** Start conservatively: short retention, memories visible to staff, memory off for anonymous users.',
            '**Monitoring.** Track memory volumes, conflicts, corrections and deletions, and review samples regularly.',
          ],
        },
        {
          type: 'p',
          text: 'Most of the effort is in steps 2 to 5, not in calling a memory API. LangGraph, Google’s Memory Bank, AWS AgentCore and Microsoft Foundry’s memory feature (in preview) provide stores and extraction. They do not decide what your business should remember, who may see it or when to delete it. Foundry memory is billed through the [chat and embedding models](' + FOUNDRY_MEMORY + ') you configure, so extraction adds model calls to running costs.',
        },
        {
          type: 'p',
          text: 'Clickmasters, founded in 2022, has delivered 1,000+ projects. Planning an agent that must remember customers or cases? Our [AI agent development](/services/ai-agent-development) team can help you decide what to store, connect it to your systems and test it. Not sure you need an agent? Start with the [difference between AI agents and AI assistants](/blog/ai-agents-vs-ai-assistants), or compare chat, voice and knowledge options in our [AI agents and assistants](/services/ai-agents-and-assistants) overview. Customer-facing chat is covered by our [AI chatbot service](/services/ai-chatbots).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is memory in an AI agent?',
      answer:
        'It is information stored outside the language model, such as preferences, open issues and past outcomes. It includes the rules for what is saved, retrieved, kept and deleted. The model itself remembers nothing between requests.',
    },
    {
      question: 'What is the difference between short-term and long-term AI memory?',
      answer:
        'Short-term memory covers one conversation or task and is usually stored as checkpoints for that thread. Long-term memory persists across conversations, for example a customer’s preferred contact channel, and needs its own rules for scope, expiry and deletion.',
    },
    {
      question: 'Is AI agent memory the same as RAG?',
      answer:
        'No. RAG retrieves from documents that people curate, such as policies and manuals. Memory is written from interactions, usually per user, and can be wrong or out of date. Many agents use both, along with live lookups in business systems.',
    },
    {
      question: 'Where is AI agent memory stored?',
      answer:
        'In ordinary data stores. Databases hold facts and profiles, key-value stores hold session state, and vector indexes search notes by meaning. Checkpoint stores resume conversations. Managed memory services put similar stores behind an API.',
    },
    {
      question: 'Can multiple users share an AI agent without sharing memories?',
      answer:
        'Yes. A multi-user agent needs an owner and scope on every memory, taken from the signed-in identity, and retrieval that filters by scope first. Test it with two accounts before launch.',
    },
    {
      question: 'How can an AI agent forget outdated information?',
      answer:
        'Give memories valid-until dates, supersede facts when newer trusted information arrives, check volatile facts against the system of record before use, and run scheduled purges. Let users view, correct and delete what is stored.',
    },
    {
      question: 'Is a vector database necessary for AI agent memory?',
      answer:
        'No. It helps when you need to find past notes by meaning. Preferences, case links and other exact facts are better stored as records you look up by user and key.',
    },
    {
      question: 'How much does AI agent memory cost?',
      answer:
        'It depends on the design. Running costs are storage, model calls to extract memories, embeddings for similarity search, and extra prompt tokens for each retrieved memory. Retention limits and small, focused memories keep all four down.',
    },
  ],
  related: [
    { href: '/services/ai-agent-development', label: 'AI agent development services' },
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/services/ai-knowledge-assistants', label: 'AI knowledge assistants' },
    { href: '/blog/rag-evaluation', label: 'RAG evaluation guide' },
  ],
  sources: [
    { label: 'LangChain docs, memory overview (short-term, long-term, semantic, episodic, procedural)', url: LG_MEMORY, checked: '2026-12-17' },
    { label: 'LangGraph docs, add memory (thread and cross-thread memory, trimming, summarizing)', url: LG_ADD, checked: '2026-12-17' },
    { label: 'LangGraph docs, persistence (checkpointers, in-memory loss, checkpoint growth)', url: LG_PERSIST, checked: '2026-12-17' },
    { label: 'LangChain Deep Agents docs, memory (scopes, read-only organization memory, write timing)', url: DEEP_AGENTS, checked: '2026-12-17' },
    { label: 'OpenAI Agents SDK, sessions (session ID is not authentication)', url: OPENAI_SESSIONS, checked: '2026-12-17' },
    { label: 'Google ADK, state (user:, app:, temp: prefixes)', url: ADK_STATE, checked: '2026-12-17' },
    { label: 'Google ADK, memory (load_memory and preload_memory)', url: ADK_MEMORY, checked: '2026-12-17' },
    { label: 'Google Gemini platform, Memory Bank generate memories (consolidation, sensitive data caveat)', url: MEMORY_BANK, checked: '2026-12-17' },
    { label: 'Mem0 docs, add memory (additive pipeline, expired memories hidden)', url: MEM0_ADD, checked: '2026-12-17' },
    { label: 'Mem0 docs, memory types (always scope searches)', url: MEM0_HOW, checked: '2026-12-17' },
    { label: 'Zep docs, facts (invalidation with timestamps)', url: ZEP_FACTS, checked: '2026-12-17' },
    { label: 'AWS, Amazon Bedrock AgentCore memory types (raw events, asynchronous long-term extraction)', url: AGENTCORE_TYPES, checked: '2026-12-17' },
    { label: 'AWS, AgentCore create a memory store (raw event retention up to 365 days)', url: AGENTCORE_STORE, checked: '2026-12-17' },
    { label: 'AWS Well-Architected Agentic AI Lens, AGENTSEC01-BP01 memory isolation and integrity controls', url: AWS_BP01, checked: '2026-12-17' },
    { label: 'Microsoft Learn, manage AI memory safety in agentic systems (updated 15 Nov 2026)', url: MS_SAFETY, checked: '2026-12-17' },
    { label: 'Microsoft Foundry Blog, Remember, Retrieve, Revalidate-or Forget? (Oct 2026)', url: MS_BLOG, checked: '2026-12-17' },
    { label: 'Microsoft Learn, What is Memory? Foundry Agent Service (preview)', url: FOUNDRY_MEMORY, checked: '2026-12-17' },
    { label: 'OWASP Top 10 for Agentic Applications 2026, ASI06 Memory and Context Poisoning', url: OWASP_ASI06, checked: '2026-12-17' },
    { label: 'n8n blog, AI agent memory (7 Jul 2026)', url: N8N_MEMORY, checked: '2026-12-17' },
    { label: 'GDPR Article 5 (UK version, legislation.gov.uk)', url: GDPR_5, checked: '2026-12-17' },
    { label: 'GDPR Article 17 (UK version, legislation.gov.uk)', url: GDPR_17, checked: '2026-12-17' },
    { label: 'California Consumer Privacy Act, CPPA text (§1798.100, §1798.105)', url: CCPA, checked: '2026-12-17' },
  ],
};
