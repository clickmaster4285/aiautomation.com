// content/products/general-ai-automation/ai-integration-services.ts
// Copy + SEO for /products/general-ai-automation/ai-integration-services.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-integration-services-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI integration services": the work of connecting AI models to the systems a business
//   already runs. Angle: the three routes to a model (direct API, cloud platform, built-in AI), access and
//   permissions per system (least privilege, delegated vs app-only), function calling and MCP, retrieval from
//   company data with permissions carried through, writing back safely, prompt injection from business content,
//   data use and residency per provider, processor contracts, rate limits and retries, cost controls, a worked
//   example and when not to integrate. Do NOT target terms owned elsewhere: "custom AI automation software"
//   (model retirements, owning code, self-hosting), "AI-powered business software" (built-in AI features in
//   suites), "intelligent business automation" (rules/AI/people design, approvals), "AI knowledge assistants"
//   (/services/ai-knowledge-assistants, staff Q&A), "AI agent development" (agent practice).
// - Provider data terms are quoted from the provider's own page as of 10 Dec 2026 and are confirmed per project;
//   never promise them on the provider's behalf. No third-party prices, rates or token costs.
// - Integrations are conditional: where the system offers an API or integration, confirmed during discovery.
// - No statistics, percentages, testimonials, client names, certifications, compliance claims or guarantees.
//   Not legal advice. The worked example is an illustration, not a client case.
// - Third-party facts opened on 10 December 2026 (package 06 and content/products/sources.ts): MCP specification
//   2026-07-28, its authorization and security best-practice pages; OpenAI connectors and remote MCP, function
//   calling, API data use, data residency, prompt caching, Batch API; Anthropic MCP connector, tool use, training
//   policy, data residency (inference_geo), rate limits and errors, prompt caching, batches; Gemini API
//   Additional Terms (effective 23 Mar 2026); Vertex AI data governance; Microsoft Foundry data privacy; Amazon
//   Bedrock FAQs and data retention; HubSpot private apps and scopes; Microsoft Graph permissions overview;
//   OWASP LLM01/02/06/08 2025; NCSC "Prompt injection is not SQL injection" (8 Dec 2025); UK GDPR Art 28;
//   Microsoft Copilot data privacy and SharePoint oversharing guidance; "Lost in the Middle" (arXiv 2307.03172).
//   Not used: Salesforce connected-app / external client app changes (help.salesforce.com not readable), ICO
//   DPIA guidance (ico.org.uk refused automated fetches), OpenAI rate-limit wording (summary only), every cost
//   or timeline figure in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_INTEGRATION_SERVICES_PATH = '/products/general-ai-automation/ai-integration-services';

export const aiIntegrationServicesSeo: HubSeo = {
  name: 'AI Integration Services',
  path: AI_INTEGRATION_SERVICES_PATH,
  title: 'AI Integration Services for Your Systems | Clickmasters',
  description:
    'AI integration services connecting GPT, Claude or Gemini to your CRM, ERP and data: access, MCP, permission-aware retrieval, data terms, security, costs.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'AI Integration Services', path: AI_INTEGRATION_SERVICES_PATH },
  ],
};

export const aiIntegrationServicesKeywords = [
  'AI integration services',
  'AI integration for business',
  'integrate AI into existing systems',
  'LLM integration services',
  'AI API integration',
  'CRM AI integration',
  'how to connect ChatGPT to a CRM',
  'connect AI to business data',
  'RAG integration with company data',
  'permission-aware retrieval',
  'MCP integration',
  'Model Context Protocol',
  'AI integration security',
  'AI data residency',
  'controlling AI API usage costs',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Are AI Integration Services?' },
  { anchor: 'AI-powered business software', href: '/products/general-ai-automation/ai-powered-business-software', section: 'Three Routes to a Model' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'Three Routes to a Model' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Access: What the AI Can Reach in Each System' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Access: What the AI Can Reach in Each System' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'CRM AI Integration and Writing Back Safely' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'CRM AI Integration and Writing Back Safely' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'CRM AI Integration and Writing Back Safely' },
  { anchor: 'AI agent platform', href: '/products/ai-agents-platforms/ai-agent-platform', section: 'Function Calling and MCP Integration' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'Function Calling and MCP Integration' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'RAG Integration With Company Data' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'RAG Integration With Company Data' },
  { anchor: 'RAG evaluation', href: '/blog/rag-evaluation', section: 'RAG Integration With Company Data' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'AI Integration Security: Prompt Injection Through Your Own Data' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'Where Your Data Goes: Training, Retention and Residency' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Rate Limits, Retries and Costs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Rate Limits, Retries and Costs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Rate Limits, Retries and Costs' },
  { anchor: 'AI customer support software', href: '/products/ai-customer-support/ai-customer-support-software', section: 'Example: Help Desk, CRM and Policies' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'When Not to Build an Integration' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How an Integration Project Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an Integration Project Runs' },
] as const;

export const aiIntegrationServices: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 3 },

  hero: {
    badge: 'AI Integration Services',
    heading: 'AI Integration Services That Connect AI to Your Systems Safely',
    accentWords: 3,
    subheading:
      'AI integration services connect a model such as GPT, Claude or Gemini to the systems your business already runs: the CRM, help desk, ERP, shared drives and databases. The model is the easy part. The work is in access, permissions, data terms, retrieval, writing back without damage, and keeping costs and failures under control. This page covers each of those.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Steps', href: '#how-it-works' },
    image: '/images/products/ai-integration-services/og.webp',
    imageAlt:
      'AI integration services explained by Clickmasters: connecting AI models to CRM, ERP and company data with least-privilege access, MCP, permission-aware retrieval, data terms and cost controls',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Least-privilege access', 'Function calling and MCP', 'Retrieval that respects permissions', 'Write-back with checks', 'Data terms per provider', 'Costs and retries planned'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Are AI Integration Services?',
    paragraphs: [
      'AI integration services are the work of connecting AI models to business systems so the AI can read the information it needs and, where you allow it, act on it. A typical integration lets a model read a support ticket, look up the customer in the CRM, find the relevant policy in a shared drive and draft a reply in the help desk, or pull fields from a supplier’s PDF and propose an update to the ERP.',
      'People search for this in many ways: AI integration for business, LLM integration services, AI API integration, how to connect AI to business data, or simply how to integrate AI into existing systems. Underneath, the questions are the same. Which route to the model? What can it reach in each system, and with whose permissions? How does it find the right document? What happens to the data it sees? What stops it writing something wrong? And who notices when it fails?',
      'This is one part of our work on [AI automation for business](/products/general-ai-automation). It is not about the AI features vendors already build into your software, and it is not a promise that every system can be connected. That depends on what each system exposes, which we confirm in discovery.',
    ],
    problems: [
      'A pilot worked in a chat window but cannot see your real data.',
      'Nobody is sure what the AI can read or change in each system.',
      'Documents the AI finds include ones the user should not see.',
      'An email or file could carry instructions the AI might follow.',
      'It is unclear whether the provider keeps or trains on your data.',
      'Usage costs and failures surface only when someone complains.',
    ],
  },

  explainer: {
    eyebrow: 'Routes',
    heading: 'Three Routes to a Model, and When to Use Each',
    paragraphs: [
      'There are three ways to bring a model into your systems. The first is the AI already built into software you pay for: CRM assistants, help desk AI, Microsoft Copilot in Microsoft 365. It needs no integration work and inherits the vendor’s permissions, but it only works inside that product. Our page on [AI-powered business software](/products/general-ai-automation/ai-powered-business-software) covers this route.',
      'The second is AI API integration with a model provider directly: OpenAI, Anthropic or Google. This gives the most choice of models and features and the least setup. The third is reaching the same kinds of models through your cloud platform: Microsoft Foundry on Azure, Amazon Bedrock on AWS or Gemini Enterprise Agent Platform (formerly Vertex AI) on Google Cloud. It suits businesses that already run on that cloud and want the model under the same contracts, billing, network and access controls as everything else.',
      'Many integrations use the second or third route, often mixed with the first where the built-in AI already does the job. If a project needs substantial new code, such as a connector for a system with no integration, the build-and-own questions are covered on our [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software) page.',
    ],
    points: [
      { title: 'Built-in AI', description: 'No integration work, the vendor’s permissions, but limited to one product.' },
      { title: 'Direct Provider API', description: 'Widest choice of models and features; your data terms are with the AI provider.' },
      { title: 'Through Your Cloud', description: 'Models under your existing cloud contract, network and access controls.' },
      { title: 'Mixed', description: 'Built-in AI where it fits, an integration where work crosses systems.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What a Solid AI Integration Includes',
    intro:
      'These are the parts every integration has, whatever the model or system. Missing any one of them is the usual reason a pilot stalls or a live integration causes trouble.',
    items: [
      { title: 'Least-Privilege Access', description: 'A separate identity for the integration in each system, with only the permissions its task needs.' },
      { title: 'Structured Calls', description: 'The model asks for actions through defined functions with fixed inputs, which your code checks before running.' },
      { title: 'Retrieval With Permissions', description: 'Searches over company data that only return what the person asking is allowed to see.' },
      { title: 'Checked Write-Back', description: 'Updates to systems of record pass validation rules, and important ones wait for a person.' },
      { title: 'Injection Defences', description: 'Content from emails and documents treated as data, with tool access limited so a hidden instruction cannot do much.' },
      { title: 'Data Terms Recorded', description: 'Which provider, which region, what is retained and for how long, written down per project.' },
      { title: 'Retries and Limits', description: 'Rate-limit errors retried with backoff and a cap, failures sent to a person, never silently dropped.' },
      { title: 'Cost Controls', description: 'Usage limits, alerts, caching and batching where they fit, so spending is predictable.' },
      { title: 'Logs', description: 'Each call recorded with what was asked, what was returned and what was changed, stored where you control it.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How an AI Integration Fits Together',
    intro: 'The same shape whether the system is a CRM, an ERP or a help desk.',
    steps: [
      { title: 'A Trigger Arrives', description: 'A new ticket, email, form or record, or a person asks a question.' },
      { title: 'Context Is Gathered', description: 'The integration fetches the records and documents this task needs, within its permissions.' },
      { title: 'The Model Is Called', description: 'With clear instructions, the gathered context and the functions it may request.' },
      { title: 'Requests Are Checked', description: 'Any action the model asks for is validated by your code before it runs.' },
      { title: 'Results Go Back', description: 'A draft, a field update or a summary is written to the system, or held for a person.' },
      { title: 'Everything Is Logged', description: 'Input, output, actions and errors recorded for review.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What a Well-Built AI Integration Gives You',
    intro:
      'An AI that can see your real data, inside the limits you set, is far more useful than one in a separate chat window. These are the gains when the integration is done properly.',
    items: [
      { title: 'AI Where the Work Is', description: 'Drafts, summaries and suggestions appear in the tools your team already uses.' },
      { title: 'Answers From Your Data', description: 'Responses grounded in your records and documents, not the model’s general knowledge.' },
      { title: 'Known Access', description: 'A clear list of what the AI can read and change in each system.' },
      { title: 'No Surprise Exposure', description: 'Retrieval that respects who is allowed to see what.' },
      { title: 'Data Terms You Chose', description: 'Provider, region and retention decided deliberately, not by default.' },
      { title: 'Predictable Running Costs', description: 'Usage visible, capped and alerted on.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the AI Does and What Your People Keep',
    paragraphs: [
      'An integration gives the AI access to information and, sometimes, the ability to propose changes. It should not give it the final say over anything that matters. We design integrations so the AI reads, finds and drafts, and people approve what goes to customers or into records that carry consequences.',
      'Your team also keeps ownership of the integration itself: the accounts, the API keys, the permissions and the documentation. If you change provider or partner, nothing is locked inside our accounts.',
    ],
    aiDoes: [
      'Reads tickets, emails, records and documents it is allowed to see',
      'Finds the relevant policy or past case',
      'Drafts replies, notes and summaries',
      'Proposes field updates in a fixed format',
      'Flags missing or contradictory information',
    ],
    peopleDo: [
      'Decide what the AI may read and change',
      'Approve customer-facing messages where needed',
      'Approve changes to money, contracts and accounts',
      'Own the API keys, accounts and provider contracts',
      'Review logs, costs and failures',
    ],
  },

  spotlight: {
    eyebrow: 'Access',
    heading: 'Access: What the AI Can Reach in Each System',
    paragraphs: [
      'The first design question for any integration is what identity it uses in each system and what that identity can do. The safest answer is a separate identity per integration, with only the permissions its task needs, so it can be audited and switched off without affecting anyone else. This is ordinary [data and integration](/services/data-and-integration) practice, and it matters more with AI because a model can be talked into trying things.',
      'Microsoft’s Graph documentation draws the key distinction. With delegated access, an app acts on behalf of a signed-in user and can only reach what that user can reach. With app-only access, it acts with its own identity and no user. Microsoft says application permissions are highly privileged and that, from a least-privilege point of view, delegated permissions are recommended whenever they meet the need, and it advises granting the minimum permission an operation requires.',
      'Every system has its own version of this. In [HubSpot](/platforms/hubspot-automation-services), access is granted through apps with scopes, and HubSpot recommends granular scopes for more control; its documentation also says that from 26 October 2026 new legacy private apps can no longer be created, so new integrations use its current app model. We list, for each system, the identity, the scopes and why each one is needed, and you approve the list.',
    ],
    points: [
      { title: 'One Identity per Integration', description: 'Auditable, limited and switchable off without touching anyone else.' },
      { title: 'Delegated Where Possible', description: 'The AI sees only what the person using it could see.' },
      { title: 'App-Only When Needed', description: 'For background jobs, with the narrowest permissions available.' },
      { title: 'Scopes Listed and Approved', description: 'Every permission written down with the reason for it.' },
      { title: 'Keys in a Vault', description: 'API keys and secrets stored in a secrets manager, never in a document or chat.' },
    ],
  },

  extras: [
    {
      eyebrow: 'CRM',
      heading: 'CRM AI Integration and Writing Back Safely',
      accentWords: 3,
      paragraphs: [
        'A CRM AI integration is a common starting point, and the question behind it is often how to connect ChatGPT to a CRM. Reading is the easy half: the integration fetches the contact, company, deals and recent activity, and the model summarises them or drafts a follow-up. Writing back is where care is needed, because the CRM is the record your sales team and reports rely on.',
        'So write-back is narrow and checked. The model proposes changes in a fixed format, such as a stage, a next step or a note. Code checks each proposal: does the record exist, is the value allowed, is the change within limits? Notes and drafts can be written straight away. Changes to amounts, owners or stages can wait for a person. This is the same thinking as our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) work: the model proposes, rules and people decide.',
        'Many CRMs now include their own AI, and sometimes that is enough. Our page on [AI CRM software](/products/ai-sales-crm/ai-crm-software) covers what comes built in, and [CRM automation](/solutions/crm-automation) covers the workflows around it. An integration earns its place when the AI needs information from outside the CRM, or must act across several systems.',
      ],
      points: [
        { title: 'Read Broadly, Write Narrowly', description: 'Context from many fields; changes to only a few.' },
        { title: 'Proposals in a Fixed Format', description: 'The model suggests specific field values, never free-form edits.' },
        { title: 'Checks Before Writing', description: 'Record exists, value allowed, change within limits.' },
        { title: 'People for Important Fields', description: 'Amounts, owners and stages can wait for approval.' },
        { title: 'Built-in AI First', description: 'An integration only where built-in features fall short.' },
      ],
    },
    {
      eyebrow: 'Tools and MCP',
      heading: 'Function Calling and MCP Integration',
      accentWords: 2,
      paragraphs: [
        'Models act on systems through tools. OpenAI calls this function calling and Anthropic calls it tool use, and they work the same way: you describe the functions available, the model replies with a structured request to call one, and your code decides whether to run it. The model never touches the system directly. That checkpoint is where permissions, validation and approvals live.',
        'The Model Context Protocol (MCP) standardises how those tools are offered. Its specification describes it as an open protocol for connecting AI applications to external data sources and tools, and many software vendors publish MCP servers for their products. OpenAI’s API can connect to remote MCP servers and, by default, asks for approval before data is shared with one; its documentation advises using only remote MCP servers you trust. Anthropic offers an MCP connector in its API, currently in beta, for remote servers reached over HTTP.',
        'MCP integration services are convenient, and each server needs the same scrutiny as any other connection. The specification bases authorisation for HTTP servers on OAuth 2.1 and forbids a server from accepting tokens that were not issued to it. We check who runs each server, what tools it exposes, and what those tools can change, and we turn off the ones a task does not need. For agents that chain many tools together, see our pages on the [AI agent platform](/products/ai-agents-platforms/ai-agent-platform) stack and on [AI agent development](/products/ai-agents-platforms/ai-agent-development).',
      ],
      points: [
        { title: 'Your Code Runs the Tool', description: 'The model requests; your code validates and executes.' },
        { title: 'MCP Servers Vetted', description: 'Who runs it, what it exposes, what it can change.' },
        { title: 'Unneeded Tools Off', description: 'Fewer tools, fewer ways to go wrong.' },
        { title: 'OAuth Done Properly', description: 'Tokens issued for the server, scoped and stored safely.' },
        { title: 'Approvals Kept On', description: 'Provider approval prompts left on unless there is a reason to remove them.' },
      ],
    },
    {
      eyebrow: 'Retrieval',
      heading: 'RAG Integration With Company Data That Respects Permissions',
      accentWords: 4,
      paragraphs: [
        'Retrieval-augmented generation (RAG) means finding the relevant pieces of your documents or records and giving them to the model with the question. A RAG integration with company data has two hard parts: finding the right pieces, and making sure the search only returns what the person asking is allowed to see.',
        'Permissions are the part most often missed. OWASP’s 2025 list of risks for AI applications warns that inadequate or misaligned access controls on embeddings can expose sensitive information, and recommends permission-aware vector stores. Microsoft makes the same point about Copilot: it only surfaces data a user has at least view permission for, and SharePoint’s default sharing settings are the most permissive option, so Microsoft advises fixing oversharing before rollout. Permission-aware retrieval inherits whatever your permissions are, good or bad. We check them first.',
        'Finding the right pieces matters too. Research known as “Lost in the Middle” (Liu and colleagues, 2023) found that models use information best when it sits at the start or end of a long input and often miss it in the middle, so sending more documents is not the same as sending better ones. To check both parts before launch, see our guide to [RAG evaluation](/blog/rag-evaluation). For staff question-answering over policies and manuals, see our [AI knowledge assistants](/services/ai-knowledge-assistants) service; for pulling data out of documents, see [AI document and data intelligence](/products/ai-document-data-intelligence).',
      ],
      points: [
        { title: 'Permissions Checked First', description: 'Oversharing fixed in the source before anything is indexed.' },
        { title: 'Per-User Filtering', description: 'Results limited to what the person asking may see.' },
        { title: 'Sync and Deletion', description: 'Changed and deleted documents removed from the index on a schedule.' },
        { title: 'Fewer, Better Passages', description: 'Relevant pieces, ranked, rather than everything that matches.' },
        { title: 'Sources Shown', description: 'Answers link to the documents they came from, so people can check.' },
      ],
    },
    {
      eyebrow: 'Security',
      heading: 'AI Integration Security: Prompt Injection Through Your Own Data',
      accentWords: 4,
      paragraphs: [
        'The biggest AI integration security risk is not someone typing a trick into a chat box. It is instructions hidden in the content the AI reads: an email, a web form, a PDF from a supplier. OWASP calls this indirect prompt injection, where an AI accepts input from external sources such as websites or files. The UK’s National Cyber Security Centre explained in December 2025 why it is hard to fix: inside a model there is no distinction between data and instructions, so prompt injection may never be totally mitigated, and the answer is safeguards outside the model that limit what the system can do.',
        'That is how we design. The integration has only the permissions its task needs, which OWASP lists as the cure for “excessive agency”: too much functionality, too many permissions or too much autonomy. Actions that send, pay, delete or share wait for a person. Content from outside is clearly marked as data in the instructions. Outputs are checked before they go anywhere. And sensitive information such as personal data, credentials and financial details is kept out of prompts that do not need it, which OWASP lists as a risk in its own right.',
        'None of this makes an integration immune, and nobody honest will promise that. It makes a successful injection hard to turn into damage. For businesses deploying [AI agents](/products/ai-agents-platforms) that act with more independence, the same controls apply with more force.',
      ],
      points: [
        { title: 'Content Treated as Data', description: 'Emails and documents marked as material to read, not instructions to follow.' },
        { title: 'Limited Agency', description: 'Few tools, narrow permissions, no autonomy over consequential actions.' },
        { title: 'Checks Outside the Model', description: 'Deterministic rules decide what actually happens.' },
        { title: 'Sensitive Data Minimised', description: 'Only the fields a task needs are sent to the model.' },
        { title: 'Outputs Validated', description: 'Before they reach a customer, a record or another system.' },
      ],
    },
    {
      eyebrow: 'Data',
      heading: 'Where Your Data Goes: Training, Retention and AI Data Residency',
      accentWords: 3,
      paragraphs: [
        'Each provider sets its own terms, and they differ by product and plan. OpenAI says data sent to its API has not been used to train its models since 1 March 2023 unless you opt in. Anthropic says that by default it does not use inputs or outputs from its commercial products to train its models. Google’s Gemini API terms draw a sharp line: on unpaid services, Google may use what you submit to improve its products and human reviewers may read it, and it tells users not to submit sensitive, confidential or personal information; on paid services, it does not use prompts or responses to improve its products. For Gemini Enterprise Agent Platform, formerly Vertex AI, Google says it will not use your data to train or fine-tune models without your permission.',
        'Cloud routes add their own commitments. Microsoft says prompts and completions in Foundry are not available to OpenAI and are not used to train foundation models without permission. AWS says Amazon Bedrock content is not used to improve the base models and is not shared with model providers. AI data residency also varies: OpenAI offers regional options for eligible API customers, with storage and processing in Europe but storage only in the UK, while Anthropic’s inference location setting currently offers global or US-only processing.',
        'Under the UK GDPR, a business sending personal data to a provider must use a processor that gives sufficient guarantees, under a contract that sets out how the data is handled (Article 28). We record the provider, plan, region and retention for each integration and confirm them with you and, where needed, your data protection lead. Larger organisations usually fold this into wider [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions) governance. This is general information, not legal advice.',
      ],
      points: [
        { title: 'Paid Plans Only', description: 'Free AI tiers may use what you send; business data goes through paid services.' },
        { title: 'Training Terms Checked', description: 'Confirmed per provider and product, not assumed.' },
        { title: 'Region Chosen', description: 'Where processing and storage happen, decided up front where options exist.' },
        { title: 'Processor Contract', description: 'Data processing terms in place before personal data flows.' },
        { title: 'Recorded per Integration', description: 'Provider, plan, region and retention written down.' },
      ],
    },
    {
      eyebrow: 'Running It',
      heading: 'Rate Limits, Retries and Controlling AI API Usage Costs',
      accentWords: 6,
      paragraphs: [
        'Model APIs limit how fast you can call them. Anthropic’s documentation, for example, says a request over a limit gets a 429 error, that a retry-after header tells you how long to wait, and that code should otherwise use backoff and a retry limit. An integration that ignores this works in testing and fails on a busy Monday. Ours queue work, retry with increasing waits up to a cap, and send anything that still fails to a person rather than dropping it.',
        'Controlling AI API usage costs is mostly design. Send the model only what it needs. Use smaller models for simple sorting and larger ones only where quality demands it. Both OpenAI and Anthropic offer prompt caching, which reuses a shared opening section of repeated requests to cut processing time and cost, and batch processing for work that does not need an instant answer; OpenAI says its batches complete within 24 hours. Set spending limits and alerts in the provider’s console, and watch usage per integration.',
        'Workflow platforms such as [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) and [Zapier](/platforms/zapier-automation-services) carry their own usage limits and billing, on top of the model’s. We estimate both from your volumes during scoping, without quoting provider prices here, because they change.',
      ],
      points: [
        { title: 'Queue and Retry', description: 'Backoff on rate limits, a retry cap, failures to a person.' },
        { title: 'Right-Sized Models', description: 'Small models for sorting, larger ones only where needed.' },
        { title: 'Caching', description: 'Shared instructions reused across repeated calls.' },
        { title: 'Batching', description: 'Non-urgent work processed in bulk.' },
        { title: 'Limits and Alerts', description: 'Spending caps and usage alerts set from the first day.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: Help Desk, CRM and Policies',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of how we would build it, not a client case. A software reseller with about 40 staff runs its support in a help desk, its customer records in a CRM and its policies in SharePoint. Agents spend much of each ticket looking things up in three places before they can reply.',
        'The integration triggers on each new ticket. It fetches the customer from the CRM with a read-only app limited to contacts, companies and deals; searches the policy library with the requesting agent’s own permissions, so it never surfaces documents the agent cannot open; and calls a model through the company’s existing cloud account, in a region the business chose. The model drafts a reply citing the policy it used and suggests a ticket category. The draft appears as an internal note for the agent to edit and send. The category is applied only if it is on the allowed list.',
        'Nothing is written to the CRM in the first version. Usage is capped per day with an alert, failed calls retry and then flag the ticket, and every call is logged. Our page on [AI customer support software](/products/ai-customer-support/ai-customer-support-software) covers the help desk side in more depth.',
      ],
      points: [
        { title: 'Read-Only CRM Access', description: 'Contacts, companies and deals only.' },
        { title: 'Agent’s Own Permissions', description: 'Policy search limited to what that agent can open.' },
        { title: 'Region Chosen', description: 'Model called through the existing cloud account.' },
        { title: 'Draft, Not Send', description: 'Replies appear as notes for a person to edit and send.' },
        { title: 'Caps and Logs', description: 'Daily usage cap, retries, alerts and a log of every call.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Not to Build an Integration',
      accentWords: 3,
      paragraphs: [
        'If the AI built into your CRM, help desk or office suite already does what you need, an integration adds cost and upkeep for little gain. If the data the AI would rely on is out of date, duplicated or badly permissioned, fix that first; an integration will only spread the problem faster. And if the system has no API, file export or other supported route, we will say so rather than promise a connection.',
        'Integrations are also the wrong tool when the goal is an AI feature inside a product you sell to customers. That is product engineering, covered by our [custom AI development](/services/custom-ai-development) service.',
      ],
      points: [
        { title: 'Built-in AI Is Enough', description: 'Use it, and revisit when needs grow.' },
        { title: 'Data Not Ready', description: 'Clean, de-duplicate and fix permissions first.' },
        { title: 'No Supported Route', description: 'No API or export means no promise of a connection.' },
        { title: 'AI Inside Your Product', description: 'A custom development project, not an integration.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Integration Services Suit',
    items: [
      { title: 'Teams Past the Pilot', description: 'A chat-window trial worked; now the AI needs your real data.' },
      { title: 'Support and Service Teams', description: 'Answers that depend on the help desk, CRM and policy library together.' },
      { title: 'Sales Operations', description: 'CRM records summarised and follow-ups drafted from activity across systems.' },
      { title: 'Finance and Operations', description: 'Documents read and checked against the ERP before anything is posted.' },
      { title: 'Microsoft, Google or AWS Shops', description: 'Businesses that want models under their existing cloud contract, often as part of enterprise AI integration.' },
      { title: 'Data-Sensitive Businesses', description: 'Firms that need provider terms, regions and access decided deliberately.' },
    ],
  },

  integrations: {
    eyebrow: 'Systems',
    heading: 'Models, Systems and Connection Methods',
    paragraphs: [
      'We connect models from OpenAI, Anthropic and Google, directly or through Microsoft Foundry, Amazon Bedrock or Gemini Enterprise Agent Platform, to the systems below, where each system offers an API or integration, confirmed during discovery.',
      'Connections use the system’s own API, webhooks, MCP servers where they are trustworthy and fit the task, or a workflow platform in between. Older systems without an API can sometimes be reached through file exchange or screen automation, decided case by case.',
    ],
    groups: [
      { label: 'Model Providers', items: ['OpenAI', 'Anthropic', 'Google Gemini'] },
      { label: 'Cloud Platforms', items: ['Microsoft Foundry', 'Amazon Bedrock', 'Gemini Enterprise Agent Platform'] },
      { label: 'CRMs', items: ['HubSpot', 'Salesforce', 'Zoho', 'Pipedrive'] },
      { label: 'Help Desks', items: ['Zendesk', 'Freshdesk', 'Intercom'] },
      { label: 'ERPs and Back Office', items: ['ERP systems with an API', 'Accounting software', 'Order and inventory systems'] },
      { label: 'Documents and Data', items: ['SharePoint', 'Google Drive', 'SQL databases', 'Airtable'] },
      { label: 'Connection Methods', items: ['REST APIs', 'Webhooks', 'MCP', 'n8n, Make, Zapier'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for AI Integration',
    intro: 'What matters most in an AI integration company is how it handles access to your business. We design that access with the same care as the AI itself.',
    items: [
      { title: 'Permissions Before Prompts', description: 'Access is listed, minimised and approved before the first model call.' },
      { title: 'Provider-Neutral', description: 'OpenAI, Anthropic or Google, direct or through your cloud, chosen per task.' },
      { title: 'Data Terms in Writing', description: 'Provider, plan, region and retention recorded for every integration.' },
      { title: 'Yours to Keep', description: 'Integrations run in your accounts; you own them and pay usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Integration Project Runs',
    intro:
      'It starts with a [free automation audit](/free-automation-audit), where we look at the task, the systems involved and the data the AI would need. If you are still deciding where AI fits at all, our [AI strategy advisory](/services/ai-strategy-advisory) service is the better first step.',
    steps: [
      { title: 'Discovery', description: 'The consulting step: the task, the systems, their APIs and permissions, and the data the AI would need.' },
      { title: 'Design', description: 'Route to the model, identities and scopes, retrieval, write-back rules, data terms and cost limits, for your approval.' },
      { title: 'Build', description: 'Connections, functions, retrieval and checks, built in your accounts.' },
      { title: 'Test', description: 'Real examples, permission checks, injection tests and failure cases.' },
      { title: 'Launch', description: 'Read-only or draft-only first, with logging, caps and alerts on.' },
      { title: 'Monitor and Adjust', description: 'Usage, errors and outputs reviewed; access widened only when justified. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a list of the systems involved and who administers each one. Access approvals can take time, so they are worth starting early.',
  },

  cta: {
    bandHeading: 'Connect AI to the systems you rely on',
    heading: 'Plan a Safe AI Integration for One Task',
    description:
      'Book a free automation audit and we will look at one task, the systems it touches and what a safe integration would need.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Integration Services: Common Questions',
  faqSideText: 'Not sure whether you need an integration or the AI already in your tools? Book a free audit and we will tell you.',
  faqs: [
    {
      question: 'What are AI integration services?',
      answer:
        'They connect AI models such as GPT, Claude or Gemini to the systems a business already runs, such as the CRM, help desk, ERP and document stores, so the AI can read the information it needs and propose actions within limits you set.',
    },
    {
      question: 'How do you integrate AI into existing systems?',
      answer:
        'Through each system’s API or a supported connector, using a separate identity with only the permissions the task needs. The model is called with the right context and can request actions through defined functions, which code checks before running.',
    },
    {
      question: 'How do you connect ChatGPT to a CRM?',
      answer:
        'Not through the ChatGPT app, but through the OpenAI API or your cloud platform, with an app in the CRM that has limited scopes. The integration fetches records, the model summarises or drafts, and any update is checked before it is written back.',
    },
    {
      question: 'What is MCP?',
      answer:
        'The Model Context Protocol is an open standard for offering tools and data to AI applications. Many software vendors publish MCP servers. They are convenient but need vetting: who runs the server, which tools it exposes and what those tools can change.',
    },
    {
      question: 'What is RAG integration with company data?',
      answer:
        'Retrieval-augmented generation finds the relevant passages in your documents or records and gives them to the model with the question. The hard parts are finding the right passages and making sure results respect each user’s permissions.',
    },
    {
      question: 'Will the AI provider train on our data?',
      answer:
        'It depends on the provider and plan. OpenAI and Anthropic say their business APIs do not train on your data by default; Google’s Gemini API terms differ between paid and unpaid services. We confirm the terms for the specific product used.',
    },
    {
      question: 'Can our data stay in the UK or EU?',
      answer:
        'Sometimes. OpenAI offers regional options for eligible API customers: storage and processing in Europe, storage only in the UK. Anthropic’s setting currently offers global or US-only processing. Cloud platforms have their own regions. We choose a route that meets your requirement where one exists.',
    },
    {
      question: 'How do you stop prompt injection?',
      answer:
        'It cannot be fully prevented, so integrations are designed to limit the damage: narrow permissions, few tools, content treated as data, checks outside the model, and approvals for actions that send, pay, delete or share.',
    },
    {
      question: 'What does an AI integration cost to run?',
      answer:
        'Model usage, any workflow platform fees and upkeep. Costs depend on volumes, how much context each call needs and which models are used. We estimate them from your volumes during scoping and set spending limits and alerts from the first day.',
    },
    {
      question: 'How long does an AI integration project take?',
      answer:
        'It depends on how many systems are involved, how quickly access is approved, whether the AI only reads or also writes back, and how much testing the data needs. A read-only assistant over one system is far quicker than write-back across several. The timeline is set in your proposal after discovery, and launch starts read-only or draft-only.',
    },
    {
      question: 'Should we use the AI built into our CRM instead?',
      answer:
        'Often, yes. If the built-in AI does the job, it needs no integration work. An integration makes sense when the AI needs information from outside that product or must act across several systems.',
    },
    {
      question: 'What if one of our systems has no API?',
      answer:
        'We look for another supported route, such as file exchange, a database connection or screen automation. If there is none, we will say so rather than promise a connection.',
    },
    {
      question: 'Do we have to replace or rewrite our existing systems?',
      answer:
        'Usually not. An integration connects AI to the systems you already run through their APIs, webhooks or a workflow platform, so the systems stay as they are. Changes are only needed where a system has no supported way in, and then we look at file exchange, a database connection or screen automation first.',
    },
    {
      question: 'Who owns the integration?',
      answer:
        'You do. It runs in your accounts, with API keys and provider contracts in your name. You own the integration code and documentation; the models and platforms stay the providers’ products, used under their terms, and you pay usage costs directly.',
    },
  ],
};
