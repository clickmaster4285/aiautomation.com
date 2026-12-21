// content/blog/ai-assistant-connected-to-company-data.ts
// Research, keyword ownership and sources: content/seo-content/blog-ai-assistant-connected-to-company-data-seo/
// (README report and score, 02 competitors and SERP, 03 keywords, 06 evidence, 10 images).
// Uniqueness gate (21 Dec 2026): no post covers connecting one assistant to documents, CRM, ERP and databases together.
// /services/ai-knowledge-assistants owns document assistants (its own permission, freshness, testing and Copilot
// comparison sections, with prices); this post stays on structured systems, identity, live queries, actions and audit,
// links there for documents and repeats none of its prices or its property management example.
// /products/general-ai-automation/ai-integration-services owns "connect AI to business data", "AI integration for
// business", "permission-aware retrieval" and "CRM AI integration": none of them in the title, H1, H2s or keywords.
// Primary: "AI assistant connected to company data" (title, H1, slug, intro, 2 H2s, conclusion). Secondary: internal AI
// assistant, AI assistant for internal company data, AI assistant connected to CRM, AI assistant connected to ERP.
// Search volume and difficulty: unavailable (no keyword tool in session); nothing estimated.
// Facts only from primary pages read 21 Dec 2026 (see 06-evidence.md). The worked example is fictional and labeled.
// No prices: they change and the service page already carries dated ones. No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-assistant-connected-to-company-data';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const aiAssistantConnectedToCompanyData: BlogArticle = {
  slug: 'ai-assistant-connected-to-company-data',
  title: 'AI Assistant Connected to Company Data | Clickmasters',
  metaDescription:
    'How to build an AI assistant connected to company data: choose sources, query CRM and ERP live, keep each user to their own access, and log every action.',
  keywords:
    'AI assistant connected to company data, internal AI assistant, AI assistant for internal company data, AI assistant connected to CRM, AI assistant connected to ERP, how to connect an AI assistant to company data',
  h1: 'AI Assistant Connected to Company Data: Documents, CRM and ERP',
  excerpt:
    'How to give staff an AI assistant connected to company data: which systems to connect first, when to index and when to query live, how to keep each person to their own access, and how to move safely from answers to actions.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Knowledge Assistants',
  datePublished: '2026-12-21',
  dateModified: '2026-12-21',
  readMinutes: 14,
  intro: [
    'A sales rep asks a chatbot whether a customer’s order has shipped. It cannot know: the answer sits in your ERP, the account notes sit in your CRM, and the delivery policy sits in a shared folder. A general AI model only knows what it was trained on, and it has never seen your systems.',
    'An AI assistant connected to company data closes that gap. It reads from the systems you already run, answers with links to the records it used, and, once you trust it, drafts or makes changes. The model is the easy part. The real work is deciding what it may read, keeping that data current, holding each person to their own access, and controlling what it may change.',
    'This guide is for owners and operations or IT leads at small and mid-sized businesses. It covers documents briefly, because our guide on how to [prepare documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base) already does. Most of it is about the structured systems: your CRM, your ERP and your databases.',
  ],
  keyTakeaways: [
    'Start from **the questions staff actually ask**, then connect only the systems that answer them.',
    '**Index documents; query records live.** Order status, stock and balances change too often to copy.',
    'The assistant should act **as the person who asked**, never with more access than they have.',
    'Filter by permissions **before** anything reaches the model. A prompt is not a security control.',
    'Move from **read, to draft, to write** in stages, with a person approving every write at first.',
    '**Log every question, source and action**, so you can show who saw what and who changed what.',
  ],
  sections: [
    {
      heading: 'What an AI assistant connected to company data does',
      blocks: [
        {
          type: 'p',
          text: 'It answers questions from your own records instead of from general knowledge. Different questions need different systems, and the system decides how the connection works:',
        },
        {
          type: 'table',
          caption: 'Typical questions and where the answer lives',
          head: ['A question staff ask', 'Where the answer lives', 'How fresh it must be'],
          rows: [
            ['What is our policy on damaged deliveries?', 'Documents and file shares', 'Current version only'],
            ['What did we last quote this customer, and who owns the account?', 'CRM', 'Minutes'],
            ['Has order 5531 shipped, and is the account on credit hold?', 'ERP and finance', 'Live'],
            ['Which products sold below cost last month?', 'Database or data warehouse', 'As of the last load'],
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/lifecycle-1920.webp`,
          srcSet: srcSet('lifecycle'),
          alt: 'How an AI assistant connected to company data answers one question: eight stages from the signed-in user to the audit log, with documents, CRM, ERP and databases feeding retrieval through the user’s own permissions, and any write approved by a person.',
          width: 1920,
          height: 2420,
        },
        {
          type: 'p',
          text: 'Every answer follows the same path. The assistant works out who is asking, fetches only what that person may see, answers from those records with citations, and records what happened. When it is allowed to act, rules check the action and a person approves it before anything is saved. If you are still deciding between an assistant and an agent, our comparison of [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) explains the difference.',
        },
      ],
    },
    {
      heading: 'When Copilot, ChatGPT or your CRM’s own AI is enough',
      blocks: [
        {
          type: 'p',
          text: 'Check what you already pay for first. Microsoft’s [Copilot privacy page](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) says Copilot “only surfaces organizational data to which individual users have at least view permissions.” OpenAI says its [company knowledge](https://openai.com/index/introducing-company-knowledge/) feature “respects your existing company permissions, so ChatGPT only has access to what each user is already authorized to view.” Many CRMs also include an assistant that works on their own records.',
        },
        {
          type: 'p',
          text: 'Those tools are enough when most answers sit inside one suite. A custom build earns its cost when one answer needs several systems, such as an ERP order and a CRM account. It also earns it when you need live numbers from a database, rules a licensed tool cannot apply, or writes that follow your own approval rules. Our [AI knowledge assistant service](/services/ai-knowledge-assistants) compares the licensed options in more detail. If a licensed tool answers your test questions correctly, use it.',
        },
      ],
    },
    {
      heading: 'Which company data to connect first',
      blocks: [
        {
          type: 'p',
          text: 'Start with the questions, not the systems. Collect 20 to 40 real questions from the teams who will use the assistant, and mark which system answers each one. The systems that answer the most valuable questions go first. Everything else waits. An AI assistant for internal company data that reads everything on day one is harder to secure and harder to test.',
        },
      ],
      subsections: [
        {
          heading: 'Documents and file shares',
          blocks: [
            {
              type: 'p',
              text: 'Policies, procedures, contracts and product sheets are usually the first source. They need clean-up before connection: current versions only, an owner for each topic, and sharing that matches who should read them. Our [document preparation guide](/blog/prepare-documents-for-ai-knowledge-base) covers that, and our guide to [RAG evaluation](/blog/rag-evaluation) explains how to test whether the right passages are found.',
            },
          ],
        },
        {
          heading: 'Your CRM',
          blocks: [
            {
              type: 'p',
              text: 'An AI assistant connected to CRM data answers questions about accounts, contacts, deals, activities and quotes. CRMs already restrict records by owner, team or territory, and some fields, such as notes or pricing, may be more sensitive than the record itself. The assistant must respect both. Duplicate or outdated records produce confident wrong answers, so fix the worst problems first; our guide to [CRM data quality automation](/blog/crm-data-quality-automation) covers how.',
            },
          ],
        },
        {
          heading: 'Your ERP and finance data',
          blocks: [
            {
              type: 'p',
              text: 'An AI assistant connected to ERP data answers questions about orders, stock, shipments, invoices and credit status. These numbers change by the minute, so query them live rather than copying them. Let the ERP do the arithmetic: the assistant should quote the balance the ERP returns, not add up invoice lines itself. Keeping the CRM and ERP in step is a separate job, covered in our guide to [CRM and ERP integration](/blog/crm-erp-integration).',
            },
          ],
        },
        {
          heading: 'Databases and data warehouses',
          blocks: [
            {
              type: 'p',
              text: 'Reporting questions often need a database. Do not give the model free access to write SQL against production tables. Give it named, read-only queries or views, each with its own row filters, such as “sales by product for the asking rep’s region”. The model picks the query and fills in the parameters. The database runs only what you have defined.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Two ways to connect: a search index or live queries',
      blocks: [
        {
          type: 'p',
          text: 'There are two ways to give an assistant your data, and most real assistants use both:',
        },
        {
          type: 'table',
          caption: 'Search index or live query',
          head: ['', 'Search index', 'Live query'],
          rows: [
            ['How it works', 'Copies content into an index, split into passages, and searches it at question time', 'Calls the system’s API or a defined query when the question is asked'],
            ['Best for', 'Documents, help articles, long text', 'Orders, stock, balances, deal stages, anything that changes often'],
            ['Freshness', 'As fresh as the last sync', 'Current at the moment of the question'],
            ['Permissions', 'Must be copied into the index and kept in sync', 'Enforced by the source system, if the call runs as the user'],
            ['Main risk', 'Stale content, or stale permissions, in the copy', 'Slow or rate-limited APIs, and calls that return too much'],
          ],
        },
        {
          type: 'p',
          text: 'Live queries are usually exposed to the model as tools: small, named functions such as “get order status” or “list open invoices for an account”. The model decides which tool to call; your code decides what each tool can return. The [Model Context Protocol](https://modelcontextprotocol.io/docs/getting-started/intro) (MCP) is “an open-source standard for connecting AI applications to external systems”, and many tools are now offered that way. MCP standardizes the connection, not your access rules. Its [security guidance](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices) says MCP servers “MUST NOT accept any tokens that were not explicitly issued for the MCP server”, so each server still has to check who is calling and what they may see.',
        },
      ],
    },
    {
      heading: 'Permissions: each person sees only what they already can',
      blocks: [
        {
          type: 'p',
          text: 'The safest rule is simple: the assistant never shows anyone a record they could not open themselves. Microsoft’s identity documentation describes the two ways software can [connect to a system](https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview): “delegated access, acting on behalf of a signed-in user, or app-only access, acting only as the application’s own identity.” The difference matters. With [app-only access](https://learn.microsoft.com/en-us/entra/identity-platform/app-only-access-primer), “access isn’t limited to the files or operations available to any single user.”',
        },
        {
          type: 'p',
          text: 'Act as the user wherever the system allows it, so the CRM or ERP applies its own rules. Some systems only offer a single service account for integrations. Then your connector must apply the rules itself, filtering by the asker’s role, team or region before any result reaches the model.',
        },
        {
          type: 'p',
          text: 'A search index needs the same care. The [OWASP Top 10 for LLM applications](https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/) warns that “inadequate or misaligned access controls can lead to unauthorized access to embeddings containing sensitive information”, and recommends a “permission-aware vector database”. In practice, store the access rules with every passage, filter each search by the asker’s identity, and keep separate indexes where teams or clients must never mix.',
        },
        {
          type: 'p',
          text: 'Do not rely on the prompt. An instruction such as “never reveal salaries” can be ignored or worked around; a record that is never retrieved cannot leak. If you want help designing this layer, our [AI integration services](/products/general-ai-automation/ai-integration-services) cover connectors and access rules, and our [AI governance framework](/blog/ai-governance-framework-growing-businesses) sets the policies around them.',
        },
      ],
    },
    {
      heading: 'Keeping answers current: sync, deletions and permission changes',
      blocks: [
        {
          type: 'p',
          text: 'An index is a copy, and copies drift. Three kinds of change must reach it: edited content, deleted content and changed permissions. The last one matters most. If someone loses access to a folder but the index still lists them, the assistant keeps showing them its contents.',
        },
        {
          type: 'p',
          text: 'Most platforms can report changes instead of making you re-read everything. Microsoft Graph’s [delta query](https://learn.microsoft.com/en-us/graph/delta-query-overview) means “the app requests only data that changed since the last request”, and its [change notifications](https://learn.microsoft.com/en-us/graph/change-notifications-overview) alert an app when a resource is “created, updated, or deleted.” Google Drive works the same way: “Whenever a watched resource changes, the Google Drive API notifies your application,” according to its [push notification guide](https://developers.google.com/workspace/drive/api/guides/push).',
        },
        {
          type: 'list',
          items: [
            '**Sync on change where the source supports it,** and on a schedule where it does not.',
            '**Handle deletions from the first run,** not as a later fix.',
            '**Sync permissions with content,** including group membership changes.',
            '**Remove leavers on the day they leave,** by tying the assistant to your company login.',
            '**Check the copy against the source** with a regular count or sample, and alert on failed syncs.',
          ],
        },
        {
          type: 'p',
          text: 'This is integration work more than AI work. Our [data and integration services](/services/data-and-integration) build and monitor these syncs, and our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems) shows how to check that two copies still agree.',
        },
      ],
    },
    {
      heading: 'From answers to actions: read, draft, write',
      blocks: [
        {
          type: 'p',
          text: 'Integrating an AI assistant with business systems does not have to mean letting it change them. Move up one level at a time, and only when the level below has worked reliably:',
        },
        {
          type: 'table',
          caption: 'Three levels of access',
          head: ['Level', 'Example', 'Controls'],
          rows: [
            ['Read', 'Answer “has order 5531 shipped?” with a link to the order', 'The user’s own access; citations on every answer'],
            ['Draft', 'Prepare a reply email or a CRM note for the user to send or save', 'Nothing leaves until the user acts'],
            ['Write', 'Create a follow-up task or update a delivery date', 'Allowed fields and limits in code; a person approves; every write logged'],
          ],
        },
        {
          type: 'p',
          text: 'Keep some actions off the list entirely, such as changing prices, credit limits, bank details or user permissions. When the assistant starts carrying out multi-step tasks on its own, it has become an agent, and our [AI agent development](/services/ai-agent-development) service designs those with the same controls. If it must remember context between conversations, see our guide to [AI agent memory](/blog/ai-agent-memory-persistent-context).',
        },
      ],
    },
    {
      heading: 'What the audit log should record',
      blocks: [
        {
          type: 'p',
          text: 'NIST’s security controls catalog, SP 800-53, sets a useful baseline in [control AU-3](https://csrc.nist.gov/projects/cprt/catalog#/cprt/framework/version/SP_800_53_5_1_1/home?element=AU-03): audit records should show what type of event occurred, when and where, its source, its outcome, and the identity of anyone or anything involved. For an AI assistant connected to company data, that means one record per question with:',
        },
        {
          type: 'list',
          items: [
            'Who asked, when, and the identity the assistant used for each system.',
            'The question, and the sources retrieved: record IDs and document versions.',
            'Each tool called, with its parameters and result.',
            'The answer shown, and any action proposed.',
            'Who approved or rejected the action, and the outcome in the target system.',
            'The model and prompt version, so answers can be traced after a change.',
          ],
        },
        {
          type: 'p',
          text: 'Logs of questions can hold personal and confidential information, so give them the same access controls and a retention period, like any other business record.',
        },
      ],
    },
    {
      heading: 'Worked example: a food manufacturer’s sales and service team',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'This company, its systems and its numbers are invented to show the method. It is not a client case.',
        },
        {
          type: 'p',
          text: 'A specialty food manufacturer with about 70 staff sells to grocery chains and distributors. Accounts and deals are in a cloud CRM. Orders, stock, invoices and credit status are in an ERP. Product specification sheets and the delivery policy are in a shared document library. Customer service and sales spend much of the day asking each other, and finance, about order status and account holds.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**Questions.** Over two weeks the team logs 35 real questions. Most are about order status, stock and holds, so the ERP and CRM come first and documents second.',
            '**Access.** Customer service can see orders for every account but not margins. Sales reps see their own territory. Finance sees everything. The assistant runs as the signed-in user in the CRM; the ERP offers only one integration account, so the connector filters ERP results by the rep’s territory first.',
            '**Read.** A rep asks: “Can we ship 40 cases of the 12-pack to Bayside Grocers by Friday, and are they on hold?” The assistant queries the ERP for stock and open orders, checks the account in the CRM, and finds the lead-time rule in the delivery policy. It answers with links to all three.',
            '**Draft.** After a month of checked answers, the assistant drafts the reply email to the buyer. The rep edits and sends it.',
            '**Write.** Later, it may create a follow-up task in the CRM, with the rep’s approval. It can never change a credit hold or a price.',
          ],
        },
        {
          type: 'p',
          text: 'Every step is logged. When finance asks why a rep promised Friday delivery, the log shows the stock figure and policy the answer was based on.',
        },
      ],
    },
    {
      heading: 'What it costs, by component',
      blocks: [
        {
          type: 'p',
          text: 'Prices change too often to quote here, and they depend on your systems. These are the parts that drive cost:',
        },
        {
          type: 'table',
          caption: 'Cost components of an internal AI assistant',
          head: ['Component', 'What drives the cost'],
          rows: [
            ['AI model usage', 'Number of questions, length of retrieved content and the model chosen'],
            ['Search index and storage', 'Volume of documents and how often they sync'],
            ['Connectors', 'Number of systems, API quality and whether each supports per-user access'],
            ['Permission mapping', 'How many roles, territories and exceptions must be enforced'],
            ['Actions and approvals', 'Number of write actions and the checks each needs'],
            ['Testing and running', 'Building the test question set, monitoring syncs, reviewing logs and answers'],
          ],
        },
        {
          type: 'p',
          text: 'Licenses for tools you already own may cover part of this. Check each vendor’s current pricing page before you compare options.',
        },
      ],
    },
    {
      heading: 'How to build an internal AI assistant, step by step',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Collect real questions** and the system that answers each one.',
            '**Pick one team and two or three systems** for the first version.',
            '**Map access:** who may see which records and fields, in each system.',
            '**Choose index or live query** for each source, and set how changes, deletions and permissions sync.',
            '**Build read-only first,** with citations and a clear “I could not find that” answer.',
            '**Test with the question set,** including questions from users who should be refused. Our guide to [AI chatbot testing](/blog/ai-chatbot-testing) covers the method.',
            '**Add drafting, then approved writes,** one action at a time.',
            '**Review the logs and wrong answers** every week for the first months, and fix the source data.',
          ],
        },
      ],
    },
    {
      heading: 'Getting started with an AI assistant connected to company data',
      blocks: [
        {
          type: 'p',
          text: 'An AI assistant connected to company data is only as safe as its access rules and only as right as its sources. Start small, read before you write, and keep each person to their own access. The model can be swapped later; the connections and controls are what you keep.',
        },
        {
          type: 'callout',
          title: 'Plan your assistant with us',
          text: 'We offer [custom AI knowledge assistant development](/services/ai-knowledge-assistants) for answers from your documents and records. For assistants that act, we provide [AI agent development](/services/ai-agent-development). Our [data and integration services](/services/data-and-integration) cover the connections underneath. Start with a [free automation audit](/free-automation-audit) of the questions your team asks most.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'Can an AI assistant be connected to company data securely?',
      answer:
        'Yes, if it uses your company login, retrieves only what the asking person may see, filters before anything reaches the model, and logs every question and action. Security comes from those controls, not from instructions in the prompt.',
    },
    {
      question: 'Can Copilot or ChatGPT access company data?',
      answer:
        'Both can, through their own connectors, and both say they respect the permissions of the connected systems. They work well when most answers sit in the systems they connect to. A custom assistant is worth considering when answers span several systems or need live database queries or controlled writes.',
    },
    {
      question: 'How do you stop an AI assistant showing documents users should not see?',
      answer:
        'Store access rules with every indexed passage, filter each search by the user’s identity, sync permission changes, and fix overshared folders before connecting them. Test with accounts that should be refused.',
    },
    {
      question: 'Should an AI assistant copy our data or query it live?',
      answer:
        'Usually both. Documents are indexed because they are long and change slowly. Orders, stock, balances and deal stages are queried live because they change often and the source system already enforces access.',
    },
    {
      question: 'Can an AI assistant update our CRM or ERP?',
      answer:
        'It can, but start with read-only answers, then drafts, then writes approved by a person. Limit writes to named fields and actions, keep prices, credit limits and permissions off the list, and log every change.',
    },
    {
      question: 'How long does it take to build an internal AI assistant?',
      answer:
        'It depends on the number of systems, how clean the data is and how complex the access rules are. A read-only first version for one team and two or three systems is much quicker than an assistant that writes to several systems.',
    },
  ],
  related: [
    { href: '/services/ai-knowledge-assistants', label: 'AI knowledge assistant development' },
    { href: '/services/ai-agent-development', label: 'AI agent development' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/products/general-ai-automation/ai-integration-services', label: 'AI integration services' },
    { href: '/blog/prepare-documents-for-ai-knowledge-base', label: 'Prepare documents for an AI knowledge base' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Microsoft Learn: Data, privacy and security for Microsoft 365 Copilot', url: 'https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy', checked: '2026-12-21' },
    { label: 'OpenAI: Introducing company knowledge', url: 'https://openai.com/index/introducing-company-knowledge/', checked: '2026-12-21' },
    { label: 'OpenAI Help: Company knowledge in ChatGPT', url: 'https://help.openai.com/en/articles/12628342-company-knowledge-in-chatgpt', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Microsoft 365 Copilot connectors overview', url: 'https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Permissions and consent overview', url: 'https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview', checked: '2026-12-21' },
    { label: 'Microsoft Learn: App-only access primer', url: 'https://learn.microsoft.com/en-us/entra/identity-platform/app-only-access-primer', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Delta query overview (Microsoft Graph)', url: 'https://learn.microsoft.com/en-us/graph/delta-query-overview', checked: '2026-12-21' },
    { label: 'Microsoft Learn: Change notifications overview (Microsoft Graph)', url: 'https://learn.microsoft.com/en-us/graph/change-notifications-overview', checked: '2026-12-21' },
    { label: 'Google Drive API: Push notifications', url: 'https://developers.google.com/workspace/drive/api/guides/push', checked: '2026-12-21' },
    { label: 'Model Context Protocol: Introduction', url: 'https://modelcontextprotocol.io/docs/getting-started/intro', checked: '2026-12-21' },
    { label: 'Model Context Protocol: Security best practices (2026-07-28)', url: 'https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices', checked: '2026-12-21' },
    { label: 'OWASP GenAI: LLM08:2025 Vector and Embedding Weaknesses', url: 'https://genai.owasp.org/llmrisk/llm082025-vector-and-embedding-weaknesses/', checked: '2026-12-21' },
    { label: 'NIST SP 800-53 Rev. 5 (OSCAL catalog 5.2.0), AU-3 Content of Audit Records', url: 'https://raw.githubusercontent.com/usnistgov/oscal-content/main/nist.gov/SP800-53/rev5/json/NIST_SP-800-53_rev5_catalog.json', checked: '2026-12-21' },
  ],
};
