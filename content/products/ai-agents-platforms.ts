// content/products/ai-agents-platforms.ts
// Copy + SEO for /products/ai-agents-platforms (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Category overview of AI agents for business: the three kinds of agent a business meets (personal agents
//   staff use, agents built into licensed software, custom agents built on the business's own processes), when
//   each fits, and how to keep every agent accounted for (an agent register). Introduces the five children and
//   links to them, but does not target their primary keywords in headings.
// - Message consistent with the workflow and finance parents: fixed workflows with AI steps usually beat agents
//   for repeatable processes; agents suit open-ended tasks with a person reviewing the result.
// - Capabilities stated are the ones on the site: agents built around the client's tools, data and APIs; read a
//   request, gather information, choose the next allowed action, complete multi-step tasks and report; approval
//   before important or sensitive actions; escalation with context; narrow scope, action logs, monitoring.
// - Agents are NOT fully autonomous systems that run a business unsupervised. Multi-agent designs are scoped per
//   project, after a single agent works.
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party facts
//   (vendor agents and billing basis, analyst predictions, surveys, security statements) are dated and sourced in
//   content/seo-content/products-ai-agents-platforms-seo/06. Vendor billing is stated as basis only, never price.
// - Clickmasters is an agency that builds agents in the client's environment, not a licensable agent platform.
//   The client pays platform and AI usage costs directly and owns the agents and documentation.
//
// Keyword ownership (content/seo-content/products-ai-agents-platforms-seo/05): this page owns "AI agents for business",
// "business AI agents", "AI agents and platforms", "types of AI agents for business", "built-in AI agents in
// business software" and "AI agent register". The bare term "AI agents", examples and use cases belong to
// /solutions/ai-agents; "AI agent development services" to /services/ai-agent-development; the children own
// AI agent platform, AI agent development (process), autonomous AI agents, multi-agent systems and enterprise
// AI agents (including "AI agent governance").
//
// 18 Dec 2026 (verification brief Stage 4): the hero text is now a 57-word direct answer to "what are AI agents
// for business"; added a jobs-by-agent-type table, a cost section (factors only, no prices: none are approved)
// and a "How to choose" section; two FAQs that repeated on-page sections were replaced by cost and choosing.
// 18 Dec 2026 (roadmap AIA-01): "custom AI agents for business" in the custom-agent H2 and its first sentence; a
// criteria-based answer to "best AI agents for business" in the choosing section and FAQ (no product rankings);
// FAQs cut from 12 to 8 (kinds of agent, personal-agent safety, agent register and getting started are covered by
// on-page sections).
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks`.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_AGENTS_PLATFORMS_PATH = '/products/ai-agents-platforms';

export const aiAgentsPlatformsSeo: HubSeo = {
  name: 'AI Agents & Platforms',
  path: AI_AGENTS_PLATFORMS_PATH,
  title: 'AI Agents for Business, Built and Governed | Clickmasters',
  description:
    'AI agents for business: which jobs suit the agents your staff use, the ones in your software and custom agents, and how to keep every agent in check.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Agents & Platforms', path: AI_AGENTS_PLATFORMS_PATH },
  ],
};

export const aiAgentsPlatformsKeywords = [
  'AI agents for business',
  'best AI agents for business',
  'custom AI agents for business',
  'business AI agents',
  'AI agents and platforms',
  'types of AI agents for business',
  'built-in AI agents in business software',
  'personal AI agents at work',
  'AI agent register',
  'keeping track of AI agents',
  'what can AI agents do for a business',
  'how do AI agents work',
];

// Contextual internal links used in the copy below (targets checked against content routes, 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'What Are AI Agents for Business?' },
  { anchor: 'AI agent development services', href: '/services/ai-agent-development', section: 'What Are AI Agents for Business?' },
  { anchor: 'AI agents and assistants', href: '/services/ai-agents-and-assistants', section: 'What Are AI Agents for Business?' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'Agent, Workflow or Both?' },
  { anchor: 'AI agents vs AI assistants', href: '/blog/ai-agents-vs-ai-assistants', section: 'Agent, Workflow or Both?' },
  { anchor: 'AI workflow automation', href: '/solutions/ai-workflow-automation', section: 'Agent, Workflow or Both?' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'What Business AI Agents Can Handle' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'What Business AI Agents Can Handle' },
  { anchor: 'how much autonomy an agent should have', href: '/products/ai-agents-platforms/autonomous-ai-agents', section: 'Where AI Agents Act and Where People Decide' },
  { anchor: 'AI agent platform', href: '/products/ai-agents-platforms/ai-agent-platform', section: 'Three Kinds of AI Agent' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Personal AI Agents Your Staff Already Use' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Agents Built Into the Software You License' },
  { anchor: 'AI sales CRM', href: '/products/ai-sales-crm', section: 'Agents Built Into the Software You License' },
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'Agents Built Into the Software You License' },
  { anchor: 'our AI agent development process', href: '/products/ai-agents-platforms/ai-agent-development', section: 'When Custom AI Agents for Business Are Worth Building' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'When Custom AI Agents for Business Are Worth Building' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'When Custom AI Agents for Business Are Worth Building' },
  { anchor: 'enterprise AI agents', href: '/products/ai-agents-platforms/enterprise-ai-agents', section: 'Keep an Agent Register' },
  { anchor: 'multi-agent systems', href: '/products/ai-agents-platforms/multi-agent-systems', section: 'Match Your Agent Question to the Right Page' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'When an AI Agent Is the Wrong Answer' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Systems Business AI Agents Connect To' },
  // Added 18 Dec 2026 (keyword optimization Stage 3): links to the main service pages.
  { anchor: 'business process automation services', href: '/services/business-process-automation', section: 'Agent, Workflow or Both?' },
  { anchor: 'AI agent development services', href: '/services/ai-agent-development', section: 'When Custom AI Agents for Business Are Worth Building' },
  { anchor: 'AI workflow automation services', href: '/services/ai-workflow-automation', section: 'When an AI Agent Is the Wrong Answer' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'When an AI Agent Is the Wrong Answer' },
  // Added 18 Dec 2026 (verification brief Stage 4): use-case table, cost and choosing sections.
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'AI Agent Types Matched to Common Business Jobs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'What AI Agents for Business Cost' },
  { anchor: 'AI agent development services', href: '/services/ai-agent-development', section: 'How to Choose AI Agents for Your Business' },
] as const;

export const aiAgentsPlatforms: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'AI Agents & Platforms',
    heading: 'AI Agents for Business, With Every Agent Accounted For',
    accentWords: 4,
    subheading:
      'AI agents for business are AI systems that complete multi-step work, such as qualifying a lead, investigating a support ticket or updating records across your CRM and inbox, inside limits you set. Clickmasters helps you choose which jobs suit an agent, builds custom agents where your processes need them, and keeps every agent owned, limited and supervised.',
    primaryCta: { text: 'Book a Free AI Agent Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-agents-platforms/og.webp',
    imageAlt:
      'AI agents for business by Clickmasters: personal, built-in and custom agents, each with an owner, limits and human approval',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Personal AI agents', 'Built-in software agents', 'Custom agents', 'Agent register', 'Approvals and limits', 'Action logs'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Are AI Agents for Business?',
    paragraphs: [
      'AI agents for business are AI systems that carry a task through several steps inside limits you define. Ask one to qualify a new inbound lead and it can look the company up, check whether the contact already exists in your CRM, compare the details with your ideal customer profile, write a summary and update the record, stopping to ask before anything that matters, such as assigning the lead to a senior rep. Anthropic’s widely used definition separates the two ideas clearly: workflows are “orchestrated through predefined code paths”, while agents “dynamically direct their own processes and tool usage”. An agent chooses its next step; a workflow follows the one it was given.',
      'Most businesses now meet agents in three forms. Staff use personal agents inside their own AI tools. Software vendors build agents into the CRM, help desk and office suite you already license. And some jobs need a custom agent built on your own processes and systems. This page is the overview of all three: what each kind is good for, what it costs to run in broad terms, and how to keep track of every agent once you have several. For examples of agents by department and industry, see our [AI agents](/solutions/ai-agents) page. If you already know you want one built, see our [AI agent development services](/services/ai-agent-development), part of our wider [AI agents and assistants](/services/ai-agents-and-assistants) work.',
      'We are an automation agency, not an agent software vendor. We do not sell an agent platform or ask you to adopt one. We help you use the agents you already pay for sensibly, build custom agents in your own environment where they earn their place, and hand everything over with documentation.',
    ],
    problems: [
      'Staff paste customer details into personal AI tools because nobody has said which tools are allowed.',
      'A software vendor switched on agents, and the first sign was a credit meter on the invoice.',
      'Nobody has a list of the agents in use, what each can read or what each can change.',
      'An agent pilot impressed in a demo, but nobody owns it now that it runs every day.',
      'Rule-based automations break the moment an email or request does not fit the template.',
    ],
  },

  explainer: {
    eyebrow: 'Know the Difference',
    heading: 'Agent, Workflow or Both?',
    paragraphs: [
      'The first question is not which agent to buy but whether the job needs an agent at all. If the steps are the same every time, a fixed workflow is cheaper, faster and easier to test. If the steps are fixed but one of them involves reading an untidy email or document, a workflow with an AI step does the job: the AI reads and the rules decide. Our [AI workflow automation](/solutions/ai-workflow-automation) page covers those, and where the process runs across several teams and systems, so do our [business process automation services](/services/business-process-automation). An agent earns its place when the task is open-ended: the inputs are messy, there are several possible paths and the right next step depends on what it finds along the way.',
      'In practice the best builds combine all three ideas: fixed steps for the predictable parts, an agent for the judgment-heavy middle, and a person at every point where a mistake would be costly. Our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) goes through the difference in more detail, and [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) covers when an assistant that only answers is enough. Most of the processes we automate end up as workflows with one or two AI steps, and that is a good outcome, not a compromise.',
    ],
    points: [
      { title: 'Fixed Workflow', description: 'The same steps every time a trigger fires. Reliable and cheap, but stuck when the input does not match the rule.' },
      { title: 'Workflow With AI Steps', description: 'Fixed steps, with AI reading emails or documents into fields. The right answer for most repeatable processes.' },
      { title: 'AI Agent', description: 'Interprets the request, gathers information and picks the next allowed action across several systems.' },
      { title: 'Agent With Review', description: 'An agent prepares the work and a person approves the result. The usual shape for open-ended tasks.' },
      { title: 'Rule of Thumb', description: 'Use the simplest option that does the job, and add autonomy only when the simpler one clearly falls short.' },
    ],
  },

  features: {
    eyebrow: 'Capabilities',
    heading: 'What Business AI Agents Can Handle',
    intro:
      'Each agent is built for one clearly scoped job and given only the tools and data that job needs. These are the capabilities we combine most often, chosen per agent rather than switched on by default. Agents that answer staff questions from your documents are covered on our [AI knowledge assistants](/services/ai-knowledge-assistants) page, and agents that answer the phone on our [AI voice agent development](/services/ai-voice-agents) page.',
    items: [
      { title: 'Request Understanding', description: 'Reads emails, tickets, chat messages and form notes written in ordinary language and works out what is being asked.' },
      { title: 'Information Gathering', description: 'Looks up records in your CRM, ERP, help desk or database so it acts on current facts, not assumptions.' },
      { title: 'Answers From Your Documents', description: 'Searches your policies, manuals and past files and answers with a reference to the source it used.' },
      { title: 'Multi-Step Task Completion', description: 'Carries a task through several actions in sequence, such as checking, updating, drafting and notifying.' },
      { title: 'Record Updates', description: 'Writes notes, statuses and fields back into connected systems, but only the fields it is allowed to change.' },
      { title: 'Drafting for Review', description: 'Prepares replies, summaries and outreach drafts for a person to edit and send.' },
      { title: 'Approval Requests', description: 'Pauses before important or sensitive actions and sends the proposed step to the right person to approve.' },
      { title: 'Escalation With Context', description: 'Hands stuck cases to a person with what it tried, what it found and where it stopped.' },
      { title: 'Action Logging', description: 'Records every step the agent takes, so you can see what it did and why after the fact.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How an AI Agent Handles a Task From Request to Result',
    intro:
      'Whatever the job, a well-built agent follows the same controlled loop. The example here is a supplier email asking why an invoice has not been paid.',
    steps: [
      { title: 'Receive the Request', description: 'The email arrives in the accounts inbox and the agent is triggered to handle it.' },
      { title: 'Understand It', description: 'The agent identifies the supplier, the invoice number mentioned and the question being asked.' },
      { title: 'Gather Facts', description: 'It looks up the invoice in the accounting system and checks its status, approver and any notes.' },
      { title: 'Choose the Next Step', description: 'From the actions it is allowed to take, it picks one: draft a status reply, or chase the approver internally.' },
      { title: 'Check With a Person', description: 'Anything outside its limits, such as a disputed amount, goes to the finance team with the full trail attached.' },
      { title: 'Report the Outcome', description: 'The agent logs what it did, updates the record and leaves a short summary for the team to see.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What AI Agents Change for Your Team',
    intro:
      'The value of an agent is not that it replaces people. It is that the research, lookups and record-keeping around a decision are done before a person arrives to make it.',
    items: [
      { title: 'Prepared Work, Not Raw Inputs', description: 'Staff open a case that has already been read, researched and summarized, instead of starting from a blank inbox.' },
      { title: 'Systems That Stay Current', description: 'Agents write their findings back into the CRM or ERP as part of the task, so records do not lag behind reality.' },
      { title: 'Fewer Dead Ends', description: 'Requests that do not fit a template are interpreted rather than dropped, so less work falls through the gaps.' },
      { title: 'Consistent Handling', description: 'Every request is checked against the same information and rules, whoever happens to be on shift.' },
      { title: 'Clear Accountability', description: 'Each agent has an owner, and action logs and approval records show what it did and who signed off.' },
      { title: 'No Surprise Bills', description: 'Each agent has an expected monthly usage and a run limit, so costs are watched rather than discovered.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Guardrails and Oversight',
    heading: 'Where AI Agents Act and Where People Decide',
    paragraphs: [
      'An AI agent is not a fully autonomous system that runs your business unsupervised, and we do not build it as one. Each agent has a narrow job, a short list of actions it may take and a clear rule for when to stop and ask. Reading, looking up and drafting are usually safe to leave with the agent. Changing money, contracts, customer commitments or anything hard to undo goes to a person first. Deciding [how much autonomy an agent should have](/products/ai-agents-platforms/autonomous-ai-agents) is a choice made task by task, not once for the whole business.',
      'Those limits are enforced by the systems the agent uses, not only by instructions to the model. OWASP’s 2025 guidance on what it calls excessive agency says the same thing: give an agent only the functions and permissions it needs, require a person to approve high-impact actions, and enforce authorization in the downstream systems rather than relying on the model to police itself. So an agent that may only draft replies gets an account that cannot send them. After launch, every action is logged and the agent is reviewed, so you can see where it hesitates, where it escalates and where its instructions need tightening.',
    ],
    aiDoes: [
      'Reads and interprets incoming requests',
      'Looks up records across connected systems',
      'Answers from your documents with sources',
      'Drafts replies, notes and summaries',
      'Updates fields and statuses it is allowed to change',
      'Escalates unclear cases with full context',
    ],
    peopleDo: [
      'Define each agent’s job, tools and limits',
      'Own each agent and review what it does',
      'Approve important or sensitive actions',
      'Handle escalations and exceptions',
      'Decide which agents staff may use',
    ],
  },

  spotlight: {
    eyebrow: 'Know the Three Kinds',
    heading: 'Three Types of AI Agents for Business, and Which Jobs Suit Each',
    paragraphs: [
      'Personal agents live inside the AI tools individual staff use, such as ChatGPT, Claude, Gemini or Microsoft Copilot. They can browse, research, fill in forms and work through files on one person’s behalf, with that person watching. They are good for one-off, individual work: researching a market, preparing a meeting, tidying a spreadsheet. They are a poor fit for anything that runs every day for the business, because they belong to one person, depend on their login and leave no shared record.',
      'Built-in agents come with software you already license: agents inside your CRM, help desk, office suite or accounting system, which vendors have been adding quickly since 2025. Built-in agents are quick to switch on and already have access to that vendor’s data, but they only see that one system and they are billed on the vendor’s meter. Custom agents are built on your own processes, across several systems, with the model, rules and limits you choose. They take longer to build and need an owner, but they can do work no single vendor’s agent can reach. Our [AI agent platform](/products/ai-agents-platforms/ai-agent-platform) page explains what a custom agent is built from.',
      'Most businesses end up with all three. The useful decisions are which jobs go to which kind, what each agent may touch, and who owns it.',
    ],
    points: [
      { title: 'Personal Agents', description: 'One person’s AI tool working on their behalf, for individual, supervised, one-off tasks.' },
      { title: 'Built-In Agents', description: 'Agents inside the CRM, help desk or suite you license, working on that vendor’s data and meter.' },
      { title: 'Custom Agents', description: 'Agents built on your processes across several systems, with your rules, model and limits.' },
      { title: 'The Order', description: 'Use built-in agents where one system holds the job, and build custom only where the work crosses systems.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Jobs and Agent Types',
      heading: 'AI Agent Types Matched to Common Business Jobs',
      accentWords: 3,
      paragraphs: [
        'The table pairs jobs businesses most often hand to an agent with the kind of agent that usually fits, and with what stays with a person. It is a starting point, not a rule: the right kind depends on where the data lives and how varied the work is. For more AI agent examples by department and industry, see our [AI agents](/solutions/ai-agents) page.',
      ],
      points: [
        { title: 'Job Inside One System', description: 'Try the agent built into that software first.' },
        { title: 'Job Across Systems', description: 'A custom agent, with only the access the job needs.' },
        { title: 'Same Format Every Time', description: 'A workflow with an AI step is usually cheaper than an agent.' },
        { title: 'One Person’s Task', description: 'A personal agent, used on a business account and checked by that person.' },
      ],
      table: {
        caption: 'Common business jobs, the agent type that usually fits each, and what stays with a person',
        columns: ['Business job', 'What the agent does', 'Usual agent type', 'What stays with a person'],
        rows: [
          ['Inbound lead qualification', 'Looks up the company, checks the CRM for an existing contact, compares the details with your ideal customer profile and drafts a summary', 'Built-in CRM agent if the job stays in the CRM; custom if it needs outside sources', 'Assigning the lead to a rep and the first personal reply'],
          ['Support ticket triage', 'Reads the ticket, pulls order and account history, sets category and priority, and drafts a reply', 'Built-in help desk agent, or custom when the answer needs data from other systems', 'Refunds, exceptions and anything sent to an upset customer'],
          ['Supplier and invoice queries', 'Finds the purchase order, delivery and payment status across accounting and ERP, and drafts the answer', 'Custom agent, because the job crosses systems', 'Payments, credit notes and changes to bank details'],
          ['Order intake from email', 'Reads the order, matches products and customer, and prepares the order in the ERP for review', 'Custom agent, or a workflow with an AI step if orders arrive in a fixed format', 'Approving orders outside normal terms'],
          ['Internal knowledge questions', 'Answers staff questions from your policies and documents, and cites the source it used', 'Built-in suite assistant, or a custom knowledge assistant on your own documents', 'Policy decisions and anything the documents do not cover'],
          ['Meeting follow-up', 'Writes the summary, lists actions with owners and drafts the follow-up email', 'Personal agent for one person; built-in suite agent for a team', 'Checking the summary and sending anything to clients'],
          ['Market and account research', 'Searches the web and your files, and prepares a briefing', 'Personal agent, supervised by the person using it', 'Judging the sources and the conclusions'],
        ],
      },
    },
    {
      eyebrow: 'Personal Agents',
      heading: 'Personal AI Agents at Work: What Your Staff Already Use',
      accentWords: 3,
      paragraphs: [
        'Whether or not you have an AI policy, your staff are probably already using AI. Microsoft and LinkedIn’s 2024 Work Trend Index, published in May 2024, found that 78 percent of AI users were bringing their own AI tools to work. Since then those tools have gained agent features. OpenAI launched ChatGPT agent in July 2025, which can browse, use files and complete tasks, and which asks for permission before actions of consequence. Browser agents that click through websites on a user’s behalf followed from several vendors.',
        'The risk is not that these tools are bad. It is that an agent reading web pages and emails can be tricked by instructions hidden in them, a problem called prompt injection. OpenAI wrote in December 2025 that prompt injection, much like scams and social engineering on the web, is unlikely to ever be fully solved. The danger is greatest when one agent has access to private data, reads untrusted content and can send information out. So the controls are simple: approved tools only, on business accounts where your data is not used for training; a short list of which connections to email, drive and CRM staff may switch on; no client or personal data in personal accounts; and nothing sent, bought or deleted by an agent without the person checking first. If you need that written down as a policy, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers it.',
      ],
      points: [
        { title: 'Approved Tools', description: 'A named list of AI tools staff may use, on business accounts with training on your data switched off.' },
        { title: 'Allowed Connections', description: 'Which email, drive, calendar and CRM connections may be switched on, and for whom.' },
        { title: 'Data Rules', description: 'No client, employee or payment data in personal accounts or unapproved tools.' },
        { title: 'Check Before It Acts', description: 'Agents may research and draft; sending, buying and deleting stay with the person.' },
      ],
    },
    {
      eyebrow: 'Built-In Agents',
      heading: 'Agents Built Into the Software You License, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'The second kind arrives with your existing software, usually with its own meter. In [HubSpot](/platforms/hubspot-automation-services), all AI agents have used HubSpot Credits since 23 July 2026: the Customer Agent is charged per resolved conversation and the Prospecting Agent per lead it writes outreach for, and the Prospecting Agent can be set to send emails without review. HubSpot also lets you cap how many times each agent runs per month. Salesforce sells Agentforce per conversation, in Flex Credits per action or as per-user licences. Microsoft bills Copilot Studio agents in Copilot Credits; employee-facing use by a Microsoft 365 Copilot-licensed user, under that user’s own identity, is included, while autonomous runs are billed. Google licenses Gemini Enterprise mainly per user, with pay-as-you-go charges above pooled quotas. Help desks charge their own way, often per resolution.',
        'Two things follow. First, a built-in agent is often the cheapest way to automate a job that lives inside one system, so check what you already license before building anything. Our [AI sales CRM](/products/ai-sales-crm) and [AI customer support](/products/ai-customer-support) pages cover the CRM and help desk agents in more depth. Second, every one of these needs the same care as a custom agent: someone decides which agents are switched on, what they may do without review, what the monthly limit is and who reads the results. We keep review on for anything that speaks to customers until the agent has earned more trust.',
      ],
      points: [
        { title: 'HubSpot', description: 'Agents use HubSpot Credits since 23 July 2026; per resolved conversation or per lead; monthly run caps per agent.' },
        { title: 'Salesforce', description: 'Agentforce per conversation, Flex Credits per action, or per-user licences.' },
        { title: 'Microsoft', description: 'Copilot Studio agents in Copilot Credits; licensed users’ own employee-facing use included, autonomous runs billed.' },
        { title: 'Google', description: 'Gemini Enterprise licensed mainly per user, with pay-as-you-go above pooled quotas.' },
        { title: 'The Same Care', description: 'Owner, allowed actions, review setting and a monthly limit for every built-in agent you switch on.' },
      ],
    },
    {
      eyebrow: 'Custom Agents',
      heading: 'When Custom AI Agents for Business Are Worth Building',
      accentWords: 4,
      paragraphs: [
        'Custom AI agents for business are worth building when the job crosses systems no single vendor covers, when your rules are more specific than a built-in agent allows, when data must stay in your own environment, or when the volume makes a per-conversation or per-action meter more expensive than paying for model usage directly. A custom agent can be built on a workflow platform with agent features, such as [n8n](/platforms/n8n-automation-services), or in code with an agent framework on your own cloud account, which our [custom AI development](/services/custom-ai-development) work covers. If you want us to design and build one, see our [AI agent development services](/services/ai-agent-development).',
        'Two design choices keep a custom agent useful for years. The first is not to tie it to one model provider. Providers retire products on their own schedule: OpenAI shut down its Assistants API on 26 August 2026, so agents built on it had to be moved. We keep the model behind a layer that can be swapped, and keep a set of test cases to re-run after any change of model, prompt or tool. The second is to estimate the cost per completed task before building, since an agent may call the model many times for one task. The steps of a build, from discovery to launch, are set out in [our AI agent development process](/products/ai-agents-platforms/ai-agent-development).',
      ],
      points: [
        { title: 'Crosses Systems', description: 'The task needs data or actions in several systems that no single vendor’s agent can reach.' },
        { title: 'Your Rules', description: 'Approval points and limits more specific than a built-in agent’s settings allow.' },
        { title: 'Your Environment', description: 'Data must stay in your own cloud account, region or servers.' },
        { title: 'Swappable Model', description: 'The model can be changed without a rebuild, with test cases re-run after every change.' },
        { title: 'Cost per Task', description: 'Model and platform usage per completed task estimated before building and tracked after.' },
      ],
    },
    {
      eyebrow: 'Cost',
      heading: 'What AI Agents for Business Cost, and What Drives the Price',
      accentWords: 4,
      paragraphs: [
        'We do not publish fixed prices for AI agents, because one agent can be a built-in feature switched on with sensible limits and another a custom build across five systems. What you pay falls into three parts. Built-in agents are billed by the software vendor on its own meter, as set out above. Custom agents have a one-off cost to design, build and test, paid to us, and running costs for model usage, the platform or cloud account they run on, and monitoring. You pay platform and AI usage costs directly to the providers, so nothing is marked up inside a licence.',
        'The factors that move the cost most are the number of systems the agent must read and change, how varied the requests are, how many model calls one task needs, how many approval points and exception routes the job has, how much testing the risk calls for, any rule that data must stay in your own environment, and how much monitoring and upkeep you want us to handle after launch. We estimate the cost per completed task before anything is built, and your written quote sets out scope, deliverables, estimated usage costs and timeline. The [free automation audit](/free-automation-audit) is where that estimate starts.',
      ],
      points: [
        { title: 'Built-In Agents', description: 'The vendor’s meter: credits per action, per conversation or per resolution, or a per-seat plan.' },
        { title: 'Custom Build', description: 'A one-off fee for design, integration, testing and launch, tied to written deliverables.' },
        { title: 'Running Costs', description: 'Model usage, platform or cloud hosting and monitoring, paid directly to the providers.' },
        { title: 'Biggest Drivers', description: 'Number of systems, variety of requests, model calls per task, approvals and data rules.' },
      ],
    },
    {
      eyebrow: 'Agent Register',
      heading: 'Keep an Agent Register: Every Agent, Its Owner and Its Limits',
      accentWords: 4,
      paragraphs: [
        'Once a business has more than a handful of agents, of all three kinds, the main risk is not one agent going wrong. It is nobody knowing what is running. Keeping track of AI agents starts with a simple register, which solves most of that. For each agent it records the name, the kind, the job, the owner, what it can read, what it can change, what needs approval, what data leaves your systems, the monthly usage limit, the date of the last review and how to switch it off. For a small business a shared spreadsheet is enough. Large Microsoft customers now have a product for it: Microsoft Agent 365, generally available since 1 May 2026, is sold per user as a control plane to observe, govern and secure agents, including discovery of unregistered agents in preview.',
        'The register is also where weak agents get retired. Many agent pilots look good in a demo and then quietly cost money with no one checking whether they still earn their place. An agent with an owner, a usage limit and a review date is much easier to judge honestly: if it is not doing its job, it is switched off. Larger organizations rolling agents out across departments need more than a list, with role-based access, staged rollout and sign-off from IT and security, which is the subject of our [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) page.',
      ],
      points: [
        { title: 'What and Who', description: 'Agent name, kind, job and the named person who owns it.' },
        { title: 'What It Touches', description: 'Systems it can read, fields it can change and data that leaves your environment.' },
        { title: 'Limits', description: 'Actions that need approval, the monthly usage limit and how to switch it off.' },
        { title: 'Reviews', description: 'Date of the last review, what changed and whether the agent is still earning its place.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: An Insurance Broker Sorting Out Its Agents',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 40-person commercial insurance broker runs Microsoft 365, a broker management system and HubSpot for new business. A quick survey shows that a dozen staff use personal AI tools, some with client policy documents pasted in. HubSpot’s agents are available but unused, and a director wants one AI agent to “handle renewals”.',
        'The first step is a register and a policy. Staff get one approved AI tool on business accounts, client documents stay out of personal accounts, and nobody connects their mailbox to an agent without sign-off. Next, the built-in layer: HubSpot’s agents stay switched off for now, because new-business enquiries are low volume and handled well by a person. The renewal job is split. A fixed workflow runs the predictable part, listing policies due in 90 days and creating a task for each broker. A custom agent does the open-ended part: for each renewal it gathers the policy, the claims history and recent correspondence from the broker system and mailbox, and drafts a renewal summary with questions for the client. The broker reviews every summary, and nothing goes to an insurer or client without the broker sending it.',
        'Each agent and workflow goes in the register with an owner, a usage limit and a monthly review. After the first quarter, the director has a short report: how many summaries the brokers accepted, how many they rewrote and what each cost to produce. That report, not the demo, decides whether the agent stays.',
      ],
      points: [
        { title: 'Starting Point', description: 'Personal AI tools with client data, unused built-in agents and one vague request for an agent.' },
        { title: 'Register and Policy', description: 'One approved tool, data rules and sign-off for any agent connected to a mailbox.' },
        { title: 'Split the Job', description: 'A workflow for the fixed renewal steps; a custom agent for gathering and drafting.' },
        { title: 'What Stays Human', description: 'Every renewal summary, every message to an insurer or client, and the decision to keep the agent.' },
      ],
    },
    {
      eyebrow: 'Which Page Fits',
      heading: 'Match Your Agent Question to the Right Page',
      accentWords: 3,
      paragraphs: [
        'AI agents raise different questions depending on where you are. Some teams are still working out what an agent could do for them; others already have a use case and want to know what it will be built on, how much it should do alone or how to govern many of them. The five pages in this range are split by those questions.',
        'Most businesses should start with one well-scoped agent before considering [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems), where several specialist agents share a process. That design is worth it for some processes, but it is scoped per project, and a single agent that works reliably is the right foundation either way.',
      ],
      points: [
        { title: '“What would we build it on?”', description: 'AI Agent Platform: the model, tools, retrieval, guardrails, monitoring and deployment that make up an agent stack.' },
        { title: '“How would the build run?”', description: 'AI Agent Development: the stages from discovery and prototype through integration, testing and launch.' },
        { title: '“How much should it do on its own?”', description: 'Autonomous AI Agents: levels of autonomy, guardrails and when an agent should stop and escalate.' },
        { title: '“One agent isn’t enough for this process”', description: 'Multi-Agent Systems: when coordinated specialist agents help, and when a single agent is the better answer.' },
        { title: '“We need this across departments”', description: 'Enterprise AI Agents: ownership, role-based access, approvals, logs and staged rollout in larger organizations.' },
      ],
    },
    {
      eyebrow: 'Choosing',
      heading: 'How to Choose AI Agents for Your Business',
      accentWords: 4,
      paragraphs: [
        'There is no single list of the best AI agents for business, and a ranking of products would tell you little about your own work. The best AI agent for a business is the one that does a specific job reliably on your real cases, inside the systems you already use, with limits you can enforce and a cost per task you accept. Choosing AI agents for your business is less about picking a product and more about matching each job to the right kind of help. Start from one job your team does often, not from a tool. Write down what starts it, which systems it touches, what a good result looks like and which steps a person must approve. Then check what you already license: if the job lives inside one system and that software has an agent, try it first with review switched on.',
        'If the steps are the same every time, a workflow is usually the better choice. If the job crosses systems, needs your own rules or must keep data in your environment, a custom agent earns its place. Before committing, run the candidate on real past cases and set a pass mark, such as the share of drafts your team accepts unchanged. Give every agent a named owner and a monthly usage limit, and put it on your agent register. If you want an agency to build it, our guide to [AI agent development services](/services/ai-agent-development) covers how we work and what to ask any provider.',
      ],
      points: [
        { title: 'Best Means Fit', description: 'Judge every option on your own cases, systems, limits and cost per task, not on a ranking.' },
        { title: 'Start From the Job', description: 'One frequent task with a clear trigger, systems, result and approval points.' },
        { title: 'Check Your Licences', description: 'Use a built-in agent first when the job lives inside one system.' },
        { title: 'Agent or Workflow', description: 'Fixed steps suit a workflow; varied inputs across systems suit an agent.' },
        { title: 'Test on Past Cases', description: 'Run it on real examples against a pass mark before it touches live work.' },
        { title: 'Owner and Limits', description: 'A named owner, a usage limit and a place on the agent register.' },
      ],
    },
    {
      eyebrow: 'Honest Fit',
      heading: 'When an AI Agent Is the Wrong Answer',
      accentWords: 3,
      paragraphs: [
        'Not every problem needs an agent. If the steps are always the same, a standard workflow is cheaper, faster and easier to maintain, and our [AI workflow and business process automation](/products/ai-workflow-business-process-automation) range covers that kind of work, and our [AI workflow automation services](/services/ai-workflow-automation) build it. If the task needs real expertise or relationships, an agent may help with preparation but should not own the outcome. If a built-in agent in software you already pay for does the job, a custom build is wasted money. We would rather tell you that in an audit than build something more complex than the job requires.',
        'Agents also depend on access. If the information an agent needs lives only in someone’s head, or in a system with no API or export, the first step is getting that data into a usable place. Where a system has no API but staff work through its screens, [robotic process automation](/services/robotic-process-automation) can do that screen work instead. And we do not build agents that make decisions about people, money or legal matters without a person approving them, or agents that run unsupervised.',
      ],
      points: [
        { title: 'Fixed, Predictable Steps', description: 'A rule-based workflow does the job with less cost and less to go wrong.' },
        { title: 'Already Licensed', description: 'A built-in agent in software you pay for covers the job inside one system.' },
        { title: 'No Reachable Data', description: 'An agent cannot act on information it cannot access, so the data question comes first.' },
        { title: 'High-Stakes Judgment', description: 'Legal, financial or personnel decisions stay with qualified people, with the agent preparing the groundwork.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Uses AI Agents for Business',
    items: [
      { title: 'Business Owners', description: 'Owners who want routine research, follow-up and record-keeping handled, and want to know which AI tools staff are using.' },
      { title: 'Operations Managers', description: 'Managers whose teams lose time investigating requests before they can act on them.' },
      { title: 'Sales and RevOps Leaders', description: 'Teams deciding between the CRM’s own agents and a custom agent for research and qualification.' },
      { title: 'Support Leads', description: 'Support managers who want tickets investigated and routed so people can focus on the reply.' },
      { title: 'Finance and Back-Office Teams', description: 'Teams handling supplier queries, record updates and exceptions across accounting and ERP systems.' },
      { title: 'IT and Digital Leaders', description: 'Decision-makers who want an agent register, clear permissions and agents built inside their own environment.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Systems Business AI Agents Connect To',
    paragraphs: [
      'An agent is only as useful as the systems it can reach. We connect agents to CRMs such as Salesforce, HubSpot and Zoho, ERPs such as SAP, NetSuite and Oracle, internal APIs and databases, email, Slack, Microsoft Teams, help desks and cloud storage, wherever an API exists. Connections run through REST APIs, webhooks and MCP connectors, and each agent gets only the access its job needs. What can be connected in your stack is confirmed in discovery.',
      'The model is chosen per task and cost: GPT from OpenAI, Claude from Anthropic, Gemini from Google or an open-source model. Custom agents run in your own environment on AWS, Azure or GCP, or on a workflow platform you control. Where an agent needs clean data from several systems first, our [data and integration](/services/data-and-integration) work covers getting it there.',
    ],
    groups: [
      { label: 'CRMs', items: ['Salesforce', 'HubSpot', 'Zoho'] },
      { label: 'ERPs and Data', items: ['SAP', 'NetSuite', 'Oracle', 'Internal APIs', 'Databases'] },
      { label: 'Communication', items: ['Email', 'Slack', 'Microsoft Teams', 'Help desks', 'Cloud storage'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
      { label: 'Frameworks and Connectors', items: ['n8n', 'LangChain', 'LlamaIndex', 'CrewAI', 'Microsoft Agent Framework', 'MCP', 'REST APIs', 'Webhooks'] },
      { label: 'Cloud', items: ['AWS', 'Azure', 'GCP'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Work With Clickmasters on AI Agents',
    intro:
      'Clickmasters is an AI automation agency, not an agent software vendor, so our advice follows the job, not a licence.',
    items: [
      { title: 'All Three Kinds', description: 'We look at personal, built-in and custom agents together, not only the ones we would build.' },
      { title: 'What You License First', description: 'We check the agents your current software already includes before suggesting a custom build.' },
      { title: 'Workflow Where It Fits', description: 'If a fixed workflow with an AI step does the job, that is what we recommend.' },
      { title: 'Guardrails From Day One', description: 'Owners, permissions, approval points and usage limits are part of the design, not added after a mistake.' },
      { title: 'Model-Agnostic', description: 'We pick the model that suits each task and its cost, and build so it can be changed later.' },
      { title: 'You Own the Result', description: 'Agents, register, configuration and documentation are yours, and you pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Put Your First AI Agent to Work',
    intro:
      'We begin with what you already have, then pick one task that matters and prove it before building out. Each step has a gate: you approve the register and policy, the job description and the usage estimate before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'We list the AI tools and agents already in use or licensed, and where your team spends time reading, researching and updating.' },
      { title: 'Register and Policy', description: 'Every agent goes on a register with an owner, and we agree which tools and connections staff may use.' },
      { title: 'Choose the Kind', description: 'For the first task we decide: workflow, built-in agent or custom agent, with a usage estimate.' },
      { title: 'Prototype', description: 'A working proof of concept runs on real past examples so you can judge its output before full build.' },
      { title: 'Build and Launch', description: 'The agent is set up or built with only the access it needs, tested on normal, unusual and failure cases, then launched in stages.' },
      { title: 'Review', description: 'Logs, escalations and usage are reviewed after launch, and the register is updated, within the scope of your quote.' },
    ],
    note: 'Your written quote covers scope, platforms, deliverables, estimated usage costs and timeline for each stage.',
  },

  cta: {
    bandHeading: 'Find out which agents you already have',
    heading: 'Put Every AI Agent to Work, and Keep Each One in Check',
    description:
      'Book a free, no-obligation AI agent audit. We will list the agents your team and your software already use, tell you honestly whether a workflow, a built-in agent, a custom agent or nothing is the right fit for your first task, and show how to keep every agent accounted for.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'AI Agents & Platforms',
    heading: 'Five Ways Into AI Agents',
    intro: 'Each page answers one question about agents, from what they are built on to how they run across an organization.',
    items: [
      {
        title: 'AI Agent Platform',
        description: 'The model, tools, retrieval, guardrails, monitoring and deployment that make up an agent stack.',
        href: '/products/ai-agents-platforms/ai-agent-platform',
      },
      {
        title: 'AI Agent Development',
        description: 'How a build runs, from discovery and prototype through integration, testing and launch.',
        href: '/products/ai-agents-platforms/ai-agent-development',
      },
      {
        title: 'Autonomous AI Agents',
        description: 'Levels of autonomy, guardrails, and when an agent should stop and hand over to a person.',
        href: '/products/ai-agents-platforms/autonomous-ai-agents',
      },
      {
        title: 'Multi-Agent Systems',
        description: 'When coordinated specialist agents help a process, and when a single agent is the better answer.',
        href: '/products/ai-agents-platforms/multi-agent-systems',
      },
      {
        title: 'Enterprise AI Agents',
        description: 'Ownership, role-based access, approvals, logs and staged rollout across departments.',
        href: '/products/ai-agents-platforms/enterprise-ai-agents',
      },
    ],
  },

  faqHeading: 'AI Agents for Business: Common Questions',
  faqSideText: 'Not sure whether your problem needs an agent, a built-in feature or a simpler workflow? Book a free audit and we will work it out with you.',
  faqs: [
    {
      question: 'What are AI agents for business?',
      answer:
        'AI systems that complete multi-step tasks inside your systems, not just answer questions. An agent reads a request, gathers information from tools such as your CRM or ERP, takes the next action it is allowed to take and reports what it did, asking a person before anything important or sensitive.',
    },
    {
      question: 'How is an AI agent different from a chatbot or a workflow?',
      answer:
        'A chatbot mainly answers questions. A workflow follows fixed steps when a trigger fires. An agent understands requests like a chatbot and acts in your systems like a workflow, but chooses its own next step from the actions it is allowed to take.',
    },
    {
      question: 'Do we need an agent, or would a normal automation do?',
      answer:
        'If the steps are the same every time, a workflow is usually better, with an AI step if something needs reading. Agents earn their cost when inputs are messy, there are several possible paths and some judgment is needed. We tell you which applies during the audit.',
    },
    {
      question: 'Our CRM already includes AI agents. Do we need a custom one?',
      answer:
        'Often not. If the job lives inside that one system, its built-in agent is usually the quickest and cheapest option. A custom agent is worth it when the job crosses systems, needs rules the built-in agent cannot follow or must keep data in your own environment.',
    },
    {
      question: 'Will an AI agent run without anyone supervising it?',
      answer:
        'No. Each agent works within a narrow scope and a defined set of actions, and pauses for approval before important or sensitive steps. Permissions are enforced by the systems it uses, every action is logged, and unclear cases go to a person with full context.',
    },
    {
      question: 'How much do AI agents for business cost?',
      answer:
        'There is no fixed price. Built-in agents use the vendor’s meter, such as credits per action, per conversation or per resolution, or a per-seat plan. A custom agent has a one-off build cost plus running costs for model usage and hosting. The number of systems, the variety of requests and the approvals needed move the cost most. We estimate the cost per completed task before anything is built.',
    },
    {
      question: 'What are the best AI agents for business, and how do we choose?',
      answer:
        'There is no single best agent; the best one does your job reliably on your own cases. Start from one frequent job, not a tool. If it lives inside one system, try that software’s built-in agent first. If the steps never change, use a workflow. If it crosses systems or needs your own rules, build a custom agent. Test it on real past cases against a pass mark, and give it an owner and a usage limit.',
    },
    {
      question: 'Is this an AI agent platform we subscribe to?',
      answer:
        'No. Clickmasters is an agency. We set up the agents you already license and build custom agents in your environment. You pay platform and AI usage costs directly, and you own the agents, the register and the documentation.',
    },
  ],
};
