// content/products/general-ai-automation/ai-powered-business-software.ts
// Copy + SEO for /products/general-ai-automation/ai-powered-business-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-powered-business-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI-powered business software", covered as getting AI into the office suite, CRM, help
//   desk, accounting and internal tools a small or mid-sized business already uses: auditing the AI already
//   included, the three routes (use built-in AI, buy an AI-first product, connect a model through an API or
//   automation platform), per-seat add-ons as a method, data use and admin controls per vendor, AI that sees
//   only one app, legacy tools, rollout for 5–50 people, sprawl, exit, rules for AI that decides about people.
//   Do NOT target terms owned elsewhere: "AI CRM software" (ai-sales-crm child), "AI knowledge assistants" and
//   "AI chatbots" (services), "AI automation for business" and the staff AI policy (parent), "custom AI
//   automation software" and "AI integration services" (siblings). Link to them instead.
// - Clickmasters is an agency, not a SaaS vendor, and has no AI product of its own to sell. Say so.
// - AI output that matters is reviewed by a person; decisions about people stay with people. Integrations are
//   conditional on an API or integration, confirmed in discovery. Use cases are examples, scoped per project.
// - The client owns the automations, accounts and documentation and pays platform and AI usage costs directly.
// - No statistics, percentages, prices, testimonials, client names, certifications or guarantees. Billing bases
//   only. Not legal advice.
// - Third-party facts (Microsoft Copilot renames, tiers, data use, admin blocking; Google Workspace Gemini
//   inclusion, retired add-ons, data use, admin controls; HubSpot Breeze Assistant, credits, spend limits, AI
//   settings and training toggle; Zendesk Copilot add-on, data use, admin controls; Freshworks Freddy billing
//   bases, training and opt-out; Zoho Zia inclusion and BYOK; Notion AI plans, training and retention, Fireworks
//   incident; Slack AI availability and training; Salesforce Agentforce billing bases; OpenAI, Anthropic and
//   Microsoft Foundry API data use; EU AI Act Art 4 as replaced by Reg (EU) 2026/1744, Art 50(1), Art 113; UK
//   GDPR Arts 22A–22D; NYC Local Law 144; Colorado SB26-189; FTC Operation AI Comply) were opened on
//   10 December 2026 and are listed in the package’s 06 file and content/products/sources.ts.
//   Not used: Salesforce data-use statements (help pages not readable; Trailhead only), Colorado deployer dates
//   (not confirmed), Slack plan-by-plan rows (table alignment unsure), every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_POWERED_BUSINESS_SOFTWARE_PATH = '/products/general-ai-automation/ai-powered-business-software';

export const aiPoweredBusinessSoftwareSeo: HubSeo = {
  name: 'AI-Powered Business Software',
  path: AI_POWERED_BUSINESS_SOFTWARE_PATH,
  title: 'AI-Powered Business Software in Your Stack | Clickmasters',
  description:
    'AI-powered business software: find the AI in tools you already pay for, choose built-in vs new vs API, check data use and admin controls, then roll it out.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'AI-Powered Business Software', path: AI_POWERED_BUSINESS_SOFTWARE_PATH },
  ],
};

export const aiPoweredBusinessSoftwareKeywords = [
  'AI-powered business software',
  'AI business software',
  'add AI to existing software',
  'AI features in business software',
  'built-in AI features',
  'AI in your existing tools',
  'per-seat AI add-on',
  'AI help desk features',
  'Microsoft Copilot for small business',
  'Gemini in Google Workspace for business',
  'AI-native vs AI-enhanced software',
  'connect AI to business apps',
  'AI software integration with existing systems',
  'AI for legacy software',
  'AI internal tools',
  'AI software data privacy',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Is AI-Powered Business Software?' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'What Is AI-Powered Business Software?' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'What Is AI-Powered Business Software?' },
  { anchor: 'AI automation tools for business', href: '/products/general-ai-automation/ai-automation-tools-for-businesses', section: 'Built-In AI, a New Product or an API' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'Built-In AI, a New Product or an API' },
  { anchor: 'AI sales CRM', href: '/products/ai-sales-crm', section: 'CRM, Help Desk and Accounting AI' },
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'CRM, Help Desk and Accounting AI' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'CRM, Help Desk and Accounting AI' },
  { anchor: 'AI finance and accounting automation', href: '/products/ai-finance-accounting', section: 'CRM, Help Desk and Accounting AI' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'When AI Sees Only One App' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'When AI Sees Only One App' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'AI for Legacy Software and Internal Tools' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'AI for Legacy Software and Internal Tools' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'AI for Legacy Software and Internal Tools' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'AI for Legacy Software and Internal Tools' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Rules When AI Decides or Talks to People' },
  { anchor: 'AI HR and recruitment automation', href: '/products/ai-hr-recruitment', section: 'Rules When AI Decides or Talks to People' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'Too Many AI Subscriptions' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Add AI to Your Tools' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Add AI to Your Tools' },
] as const;

export const aiPoweredBusinessSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 3 },

  hero: {
    badge: 'AI-Powered Business Software',
    heading: 'AI-Powered Business Software Starts With the Tools You Already Pay For',
    accentWords: 5,
    subheading:
      'AI-powered business software is no longer a separate category: most office suites, CRMs and help desks now include AI, some of it switched on by default. Before buying anything new, find out what you already have, what it does with your data, and who can turn it off. This page covers that audit, the choice between built-in AI, a new product and an API, data use, admin controls, legacy tools and a rollout a small team can manage.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Rollout Steps', href: '#how-it-works' },
    image: '/images/products/ai-powered-business-software/og.webp',
    imageAlt:
      'AI-powered business software explained by Clickmasters: auditing built-in AI, built-in vs new product vs API, data use, admin controls, legacy tools and rollout',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['AI you already pay for', 'Data use checked', 'Admin controls set', 'Built-in, new or API', 'Pilot before rollout', 'People approve output'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI-Powered Business Software?',
    paragraphs: [
      'AI-powered business software is the software your business already runs on, with AI features added: drafting emails and documents, summarising meetings, tickets and records, answering questions from files, sorting incoming requests, and suggesting next steps. Microsoft, Google, HubSpot, Zendesk, Freshworks, Zoho, Notion and Slack all build AI into their products now. AI business software, for most small and mid-sized businesses, is therefore a question of using and governing what is already there, then filling the gaps.',
      'This page is about AI features in business software across the tools a team uses every day. The CRM in depth is covered on [AI CRM software](/products/ai-sales-crm/ai-crm-software); connecting a model to your own systems with proper authentication and data mapping is covered on [AI integration services](/products/general-ai-automation/ai-integration-services); and the wider map of automation by department is on [AI automation for business](/products/general-ai-automation).',
      'Clickmasters is an AI automation agency, not a software vendor, and has no AI product of its own to sell. We help you find the AI you already pay for, check its data terms and settings, decide what to switch on, and add AI where your tools fall short.',
    ],
    problems: [
      'Several tools have AI features nobody has reviewed or switched on.',
      'Nobody knows which tools use company data to train their models.',
      'Staff use personal AI accounts because the approved tools are unclear.',
      'The team pays for overlapping AI add-ons that few people use.',
      'An older in-house system has no AI and no obvious way to add it.',
    ],
  },

  explainer: {
    eyebrow: 'Start Here',
    heading: 'Built-In AI Features You May Already Have',
    paragraphs: [
      'Start with an inventory of built-in AI features in the tools you pay for. In Microsoft 365, Microsoft has renamed its assistant: Microsoft 365 Copilot is now Microsoft Copilot, and Copilot Chat is now Microsoft Copilot Chat. Copilot Chat, which mainly uses web data, is included with eligible Microsoft 365 licences; Copilot inside apps such as Word and Excel is available in a basic form without an add-on; full Copilot needs Microsoft 365 E7 or a per-user add-on. Google added Gemini features to its Workspace Business and Enterprise editions in January 2025, including Gemini in the side panel of Gmail, Docs, Sheets and Drive, and stopped selling the old Gemini add-ons.',
      'Business applications follow the same pattern. HubSpot’s Breeze Assistant does not consume HubSpot Credits, but AI agents it triggers may. Zendesk’s Copilot, an add-on for Suite and Support Professional plans and above, adds triage, suggested replies and ticket summaries. Zoho says Zia’s AI features are included in all paid Zoho Workplace plans. Notion’s Business plan includes AI credits per seat, while Free and Plus get a limited trial. List each tool, what AI it includes, whether it is on, and who uses it. That list is the starting point for every decision that follows.',
    ],
    points: [
      { title: 'Office Suite', description: 'Microsoft Copilot Chat or Gemini in Workspace, often included.' },
      { title: 'CRM', description: 'Assistants included; agents often billed in credits.' },
      { title: 'Help Desk', description: 'Reply drafts, summaries and triage, often an add-on.' },
      { title: 'Workspace Tools', description: 'Notes, wikis and chat apps with AI by plan.' },
    ],
  },

  features: {
    eyebrow: 'What It Does',
    heading: 'What AI Features in Business Software Do Well',
    intro:
      'These are the AI features that tend to earn their place in a small business. Most work inside one app at a time, on one document, record or conversation, with a person reading the result.',
    items: [
      { title: 'Drafting', description: 'Emails, replies and documents started for a person to finish.' },
      { title: 'Summaries', description: 'Meetings, long threads, tickets and records in a paragraph.' },
      { title: 'Meeting Notes', description: 'Notes and actions taken during calls.' },
      { title: 'Answers From Files', description: 'Questions answered from documents the user can open.' },
      { title: 'Ticket Triage', description: 'Incoming requests sorted and routed.' },
      { title: 'Reply Suggestions', description: 'Help desk replies proposed from past answers.' },
      { title: 'Record Updates', description: 'Fields filled from emails and calls, for review.' },
      { title: 'Spreadsheet Help', description: 'Formulas, tables and charts explained or built.' },
      { title: 'Form Sorting', description: 'Incoming forms classified and sent to the right person.' },
      { title: 'Translation', description: 'Messages and documents in other languages.' },
      { title: 'Search', description: 'Finding the right file or message by meaning.' },
      { title: 'Small Agents', description: 'Repeated tasks handled within one app, within limits.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Rollout Steps',
    heading: 'How to Add AI to Existing Software',
    intro:
      'A rollout a team of 5 to 50 people can manage. These are the steps we follow.',
    steps: [
      { title: '1. Inventory', description: 'Every tool, its AI features, whether they are on, and who uses them.' },
      { title: '2. Check Data Terms', description: 'Training use, retention and where data is processed.' },
      { title: '3. Set Admin Controls', description: 'Who can use which features; training settings chosen.' },
      { title: '4. Pick One Task per Tool', description: 'A clear job, with today’s time measured.' },
      { title: '5. Pilot With a Few People', description: 'A few seats or users, outputs read by a person.' },
      { title: '6. Review Usage', description: 'Who uses it, for what, and whether output is good.' },
      { title: '7. Expand or Switch Off', description: 'Roll out what works; cancel what does not.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes When AI in Your Existing Tools Is Set Up Well',
    intro:
      'AI in your existing tools helps when it is switched on deliberately, governed, and used for clear tasks. These are the changes to look for.',
    items: [
      { title: 'No New Logins', description: 'AI where people already work.' },
      { title: 'Known Data Terms', description: 'Each tool’s training and retention settings decided.' },
      { title: 'Fewer Overlaps', description: 'One assistant per job, not three.' },
      { title: 'Seats That Get Used', description: 'Add-ons paid only for the people who use them.' },
      { title: 'Faster First Drafts', description: 'Replies, notes and summaries started for people.' },
      { title: 'Approved Tools Used', description: 'Staff stop reaching for personal AI accounts.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Three Routes',
    heading: 'Built-In AI, a New Product or an API',
    paragraphs: [
      'There are three routes to AI-powered business software, and most businesses use all three. Use the built-in AI when the task lives inside one tool and the feature does it well enough: drafting in the office suite, summaries in the help desk. Buy a new, AI-first product when a whole job is poorly served by your current tools and the new product fits your data and budget; the debate about AI-native vs AI-enhanced software matters less than whether it does your job and lets you leave. Connect a model through an API or automation platform when work crosses several tools, needs your rules, or must be logged.',
      'Replacing software only to get AI is rarely the answer, because the tools you already use are adding AI features of their own. Comparing automation platforms is covered on [AI automation tools for business](/products/general-ai-automation/ai-automation-tools-for-businesses), and building where no tool fits on [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software).',
    ],
    aiDoes: [
      'Drafts emails, replies and documents',
      'Summarises meetings, threads, tickets and records',
      'Answers questions from files a user can open',
      'Sorts and routes incoming requests',
      'Suggests fields and next steps',
      'Runs small tasks inside one app',
    ],
    peopleDo: [
      'Choose which features to switch on',
      'Set data and admin controls',
      'Read and approve anything sent or saved',
      'Make decisions about people, money and exceptions',
      'Review usage and cancel what is not used',
    ],
  },

  spotlight: {
    eyebrow: 'Data Use',
    heading: 'AI Software Data Privacy: Check Each Tool’s Training Setting',
    paragraphs: [
      'AI software data privacy differs tool by tool, and the defaults are not all the same. Microsoft says prompts, responses and data accessed through Microsoft Graph are not used to train foundation models. Google says Workspace content is not used for generative AI model training outside your domain without permission. Slack says it will not use customer data to train generative AI models without affirmative opt-in consent. Notion says that by default neither it nor its AI providers use customer data to train models, and its AI providers keep data for 30 days or fewer on Free, Plus and Business plans.',
      'Others differ. HubSpot has an AI model training setting that lets it use your account’s customer data to train HubSpot AI models, and says the setting is on by default; a Super Admin can turn it off. Zendesk says third-party model providers are contractually barred from training on its customers’ data, but that Zendesk may use that data to develop or fine-tune its own models. Freshworks says Freddy AI uses data from consenting customers to train its models, with an opt-out in the admin console or by email. Promises can also fail: Notion disclosed that one AI provider kept data despite a contractual zero-retention commitment. Read each tool’s AI data page, set the controls, and write down what you decided.',
    ],
    points: [
      { title: 'Defaults Differ', description: 'Some tools train on your data unless you turn it off.' },
      { title: 'Own Models vs Others', description: 'A vendor may bar partners but train its own models.' },
      { title: 'Retention', description: 'How long prompts and outputs are kept, by plan.' },
      { title: 'Write It Down', description: 'Each tool’s setting and who decided it.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Office Suites',
      heading: 'Microsoft Copilot for Small Business and Gemini in Google Workspace',
      accentWords: 5,
      paragraphs: [
        'Microsoft Copilot for small business now comes in layers. Copilot Chat (Basic) is included with eligible Microsoft 365 licences and mainly uses web data, with limited use of organisational content. Microsoft 365 Copilot (Basic) gives Copilot features inside apps such as Word and Excel without the add-on, but without full chat integration. Microsoft 365 Copilot (Premium) is the per-user add-on, also included in Microsoft 365 E7. Agents grounded in instructions and public websites are included with Copilot Chat; other agents are pay-as-you-go. Some newer capabilities are billed by usage.',
        'Gemini in Google Workspace for business is simpler to buy: since January 2025, Gemini features are included in Business and Enterprise editions, and the old add-ons are no longer sold. Admins control who uses the Gemini app, and on Enterprise editions can manage Gemini access in each Workspace service. In Microsoft 365, blocking Copilot through Integrated Apps can be scoped to specific users or groups. Before paying for any add-on, use what is included for a month and see who actually uses it.',
      ],
      points: [
        { title: 'Copilot Chat', description: 'Included with eligible Microsoft 365 licences.' },
        { title: 'Copilot Premium', description: 'A per-user add-on, or part of E7.' },
        { title: 'Gemini Included', description: 'In Workspace Business and Enterprise since 2025.' },
        { title: 'Admin Scoping', description: 'Access controlled by user, group or edition.' },
      ],
    },
    {
      eyebrow: 'Business Apps',
      heading: 'CRM, Help Desk and Accounting AI',
      accentWords: 5,
      paragraphs: [
        'AI help desk features are among the most useful for small teams: reply drafts, ticket summaries, triage and suggested assignees. Zendesk groups its Copilot features in an AI hub where admins can turn off any feature. Freshworks offers Freddy AI Copilot as a per-agent add-on and bills its Freddy AI Agent in sessions. In the CRM, HubSpot credits reset every month, and admins can set credit spend limits for individual tools; Salesforce sells Agentforce through Flex Credits, conversations or per-user licences. Zoho lets admins bring their own key for models such as GPT, Gemini or Claude to power Zia’s features.',
        'Each of these sees mainly its own app’s data, which is both its strength and its limit. The CRM side is covered on [AI sales CRM](/products/ai-sales-crm); support on [AI customer support](/products/ai-customer-support) and [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation); and ledgers and bookkeeping on [AI finance and accounting automation](/products/ai-finance-accounting).',
      ],
      points: [
        { title: 'Help Desk AI', description: 'Drafts, summaries and triage; admins can turn features off.' },
        { title: 'CRM Credits', description: 'Usage-based agents with monthly credits and spend limits.' },
        { title: 'Per-Agent Add-Ons', description: 'Copilot-style features billed per user.' },
        { title: 'Bring Your Own Model', description: 'Some tools accept your own model key.' },
      ],
    },
    {
      eyebrow: 'Add-Ons',
      heading: 'Is a Per-Seat AI Add-On Worth It?',
      accentWords: 4,
      paragraphs: [
        'A per-seat AI add-on is worth it for the people who use it every day, and rarely for everyone. Buy a few seats first, for the people whose work is most repetitive: support agents, sales staff writing many emails, managers in back-to-back meetings. Use the vendor’s usage reports after a month to see who used it and for what. Then expand to people who will use it, and cancel seats that sit idle.',
        'Usage-based billing needs a different discipline: set spend limits where the tool offers them, watch the monthly total, and know which features draw on credits. HubSpot, for example, lets you cap credit spend per tool. We do not quote vendor prices on this page because they change; compare the billing basis, per seat, per credit, per session or per conversation, against how your team actually works.',
      ],
      points: [
        { title: 'Start With a Few Seats', description: 'For the most repetitive roles.' },
        { title: 'Read Usage Reports', description: 'Who used it, and for what.' },
        { title: 'Cap Usage Billing', description: 'Spend limits on credit-based features.' },
        { title: 'Cancel Idle Seats', description: 'Pay only for daily users.' },
      ],
    },
    {
      eyebrow: 'Across Tools',
      heading: 'When AI Sees Only One App',
      accentWords: 4,
      paragraphs: [
        'Built-in AI usually sees only its own app. The help desk assistant does not know what the sales team promised in the CRM; the office suite assistant does not see the help desk. Work that spans tools needs one of three things: the vendors’ own connectors, where they exist; an automation platform that moves information between apps and calls a model along the way; or a model connected through an API to the systems it needs, with access limited to what each task requires.',
        'To connect AI to business apps this way, decide what the AI may read, what it may change, and what must wait for a person. Answers drawn from your own documents across tools are the job of [AI knowledge assistants](/services/ai-knowledge-assistants); AI that takes multi-step actions across systems is covered on [AI agents for business](/products/ai-agents-platforms). Avoid running three assistants that each see a different slice of the same customer.',
      ],
      points: [
        { title: 'Vendor Connectors', description: 'Where two vendors already connect.' },
        { title: 'Automation Platform', description: 'Moves data between apps and calls a model.' },
        { title: 'API-Connected Model', description: 'Reads and writes only what each task needs.' },
        { title: 'One View', description: 'Avoid assistants that each see a slice.' },
      ],
    },
    {
      eyebrow: 'APIs',
      heading: 'AI Software Integration With Existing Systems',
      accentWords: 5,
      paragraphs: [
        'AI software integration with existing systems through an API gives you more control over data than many built-in features. OpenAI says data sent to its API has not been used to train its models since 1 March 2023 unless you opt in. Anthropic’s commercial terms say it may not train models on customer content from its services. Microsoft says prompts sent to models sold by Azure in Microsoft Foundry are not available to OpenAI and are not used to train generative AI foundation models without your permission.',
        'The trade-off is work: someone must build the connection, handle errors and costs, keep it running and update it when models change. That is why the API route suits tasks that cross systems, follow your rules or run at volume, and built-in AI suits individual work inside one tool.',
      ],
      points: [
        { title: 'OpenAI API', description: 'Not used for training unless you opt in.' },
        { title: 'Anthropic', description: 'Commercial terms bar training on customer content.' },
        { title: 'Microsoft Foundry', description: 'Prompts not shared with model makers or used to train.' },
        { title: 'More Work', description: 'Built, monitored and maintained by someone.' },
      ],
    },
    {
      eyebrow: 'Legacy and Internal',
      heading: 'AI for Legacy Software and Internal Tools',
      accentWords: 5,
      paragraphs: [
        'AI for legacy software depends on how the software can be reached. If it has an API, an automation platform such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services) can pass its data through a model and write results back. If it can only export files or send emails, those can be read on a schedule. If it has neither, desktop automation can operate the screen, and replacement may be the honest answer. Which route works is confirmed during discovery.',
        'AI internal tools can also be small and specific: a screen where staff paste a supplier email and get the order lines back, or a form that sorts incoming requests and routes them. Building AI features into a product you sell to customers is a different job, covered by [custom AI development](/services/custom-ai-development).',
      ],
      points: [
        { title: 'Has an API', description: 'Automation platforms pass data through a model.' },
        { title: 'Exports or Email', description: 'Files and messages read on a schedule.' },
        { title: 'Screen Only', description: 'Desktop automation, or replacement.' },
        { title: 'Small Internal Tools', description: 'One task, one screen, one owner.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Rules When AI Decides or Talks to People',
      accentWords: 6,
      paragraphs: [
        'Most built-in AI drafts and summarises for staff, which raises few legal questions beyond data protection. Rules tighten when AI makes decisions about people or talks to them directly. In the UK, since 5 February 2026, a decision is based solely on automated processing if there is no meaningful human involvement, and significant decisions of that kind need safeguards: information about them, a way to make representations, human intervention and a way to contest them. In New York City, employers may not use an automated employment decision tool unless it has had a bias audit within a year, the results are published, and candidates get notice. Colorado repealed and re-enacted its AI law in 2026 as a law on automated decision-making technology in consequential decisions, with developer documentation duties from 1 January 2027.',
        'In the EU, providers must design AI systems that interact directly with people so those people are told they are dealing with AI, unless it is obvious, from 2 August 2026; and the AI Act’s literacy duty, as rewritten in 2026, asks providers and deployers to take measures to support their staff’s AI literacy. In the US, the FTC has said there is no AI exemption from existing laws. Customer-facing assistants are covered on [AI chatbot development](/services/ai-chatbots), and AI in hiring on [AI HR and recruitment automation](/products/ai-hr-recruitment). This is general information, not legal advice.',
      ],
      points: [
        { title: 'UK Automated Decisions', description: 'Safeguards for significant decisions without a person.' },
        { title: 'Hiring Tools', description: 'NYC bias audits and notices; keep people deciding.' },
        { title: 'Tell People It Is AI', description: 'EU rule for AI that talks to people, from August 2026.' },
        { title: 'No AI Exemption', description: 'Existing consumer law still applies.' },
      ],
    },
    {
      eyebrow: 'Sprawl',
      heading: 'Too Many AI Subscriptions',
      accentWords: 3,
      paragraphs: [
        'AI sprawl happens quickly: an office suite assistant, a CRM assistant, a help desk add-on, a note-taker, a writing tool and a few personal subscriptions, each with its own data terms. Name one person who owns AI settings across tools. Keep a single list of every AI feature and subscription, its owner, its data settings and its cost basis. Review it every quarter, and cancel what overlaps.',
        'A short staff policy on approved tools and data belongs alongside this; it is covered on [AI automation for business](/products/general-ai-automation). Larger organisations with many teams need a fuller governance programme, covered on [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions).',
      ],
      points: [
        { title: 'One Owner', description: 'A named person for AI settings.' },
        { title: 'One List', description: 'Every feature, owner, setting and billing basis.' },
        { title: 'Quarterly Review', description: 'Overlaps found and cancelled.' },
        { title: 'Policy Alongside', description: 'Approved tools and data rules for staff.' },
      ],
    },
    {
      eyebrow: 'Exit',
      heading: 'Lock-In and Changing Tools',
      accentWords: 4,
      paragraphs: [
        'When you change CRM or help desk, the AI features stay behind, and so may anything stored only inside them: custom agents, prompts, AI-generated summaries kept in a separate panel. Prefer features that write their output into your normal records, such as a summary saved as a note on the contact, so the value survives a move. Keep a copy of any prompts or instructions you rely on outside the tool.',
        'Automations built on an automation platform or an API connection are easier to move, because the logic sits outside the business application. Document what each one does, and keep accounts in your name.',
      ],
      points: [
        { title: 'Write to Records', description: 'Outputs saved where they survive a move.' },
        { title: 'Keep Prompts', description: 'Instructions stored outside the tool.' },
        { title: 'Logic Outside', description: 'Platform or API automations move more easily.' },
        { title: 'Your Accounts', description: 'Nothing held in a builder’s name.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A 20-Person Accountancy Practice',
      accentWords: 4,
      paragraphs: [
        'An illustration, not a client case. A 20-person accountancy practice uses Microsoft 365, HubSpot for client relationships and a help desk for client queries. Some staff paste client emails into personal AI accounts. Nobody has looked at the AI settings in HubSpot or the help desk.',
        'The inventory shows Copilot Chat already included, HubSpot’s assistant available, and an AI add-on offered by the help desk. HubSpot’s model training setting is reviewed and switched off, and the decision recorded. Copilot Chat becomes the approved general assistant, with personal accounts ruled out by policy. Five people who answer the most client queries pilot the help desk add-on for a month, drafting replies that a person always reviews. Usage reports decide who keeps a seat. One automation passes new client documents from email to the right client folder, with a model sorting them and a person checking anything unclear.',
      ],
      points: [
        { title: 'Starting Point', description: 'Personal AI accounts; settings never reviewed.' },
        { title: 'Inventory First', description: 'Included AI found; training settings decided.' },
        { title: 'Small Pilot', description: 'Five seats for a month, replies always reviewed.' },
        { title: 'One Automation', description: 'Documents sorted, people check the unclear ones.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Adding AI Is Not the Answer',
      accentWords: 5,
      paragraphs: [
        'Adding AI does not fix a process nobody follows, data nobody trusts, or a tool the team avoids. It is also a poor fit for decisions about people’s jobs, credit or health without a person deciding, and for tasks where a wrong answer would be costly and nobody has time to check.',
        'We do not sell AI software, quote vendor prices, guarantee results or give legal advice. We help you find and govern the AI you already have, decide what to switch on, and connect AI where your tools fall short.',
      ],
      points: [
        { title: 'Broken Process', description: 'Fix the process first.' },
        { title: 'Untrusted Data', description: 'AI repeats what the records say.' },
        { title: 'Decisions About People', description: 'People decide, with AI assisting at most.' },
        { title: 'Outside Our Scope', description: 'Selling software, vendor prices, legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI-Powered Business Software Is For',
    items: [
      { title: 'Small and Mid-Sized Teams', description: 'Businesses of 5 to 250 people on mainstream tools.' },
      { title: 'Microsoft 365 or Workspace Users', description: 'Teams with included AI they have not set up.' },
      { title: 'Support and Sales Teams', description: 'Roles that write and summarise all day.' },
      { title: 'Firms Handling Client Data', description: 'Businesses that must know where data goes.' },
      { title: 'Owners Facing Add-On Offers', description: 'Teams deciding which AI add-ons to pay for.' },
      { title: 'Businesses With Older Systems', description: 'Teams whose core tool has no AI.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools We Work With',
    paragraphs: [
      'We work with the AI already built into your tools first, and connect a model through an automation platform or an API only where it adds something the built-in features cannot.',
      'Which systems can be connected, and how, is confirmed during discovery.',
    ],
    groups: [
      { label: 'Office Suites', items: ['Microsoft 365 and Copilot', 'Google Workspace and Gemini', 'Zoho Workplace'] },
      { label: 'CRM and Help Desk', items: ['HubSpot', 'Salesforce', 'Zendesk', 'Freshdesk'] },
      { label: 'Workspace Tools', items: ['Notion', 'Slack'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Microsoft Foundry'] },
      { label: 'Automation', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Add AI With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We have no AI product to sell, so we start with what you already pay for.',
    items: [
      { title: 'Included AI First', description: 'We use what your licences already include.' },
      { title: 'Data Terms Checked', description: 'Training and retention settings reviewed per tool.' },
      { title: 'Admin Controls Set', description: 'Access by user and group, decided with you.' },
      { title: 'Pilots Before Seats', description: 'Add-ons tested on a few people first.' },
      { title: 'People Approve Output', description: 'Anything sent or saved is read by a person.' },
      { title: 'You Own Everything', description: 'Accounts and set-up are in your name. You pay software costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Add AI to Your Tools',
    intro:
      'We start with the tools you already pay for. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.',
    steps: [
      { title: 'Free Audit', description: 'We list your tools, their AI features and their settings.' },
      { title: 'Data and Controls', description: 'Training settings, retention and access reviewed.' },
      { title: 'Route per Task', description: 'Built-in, new product or API, with reasons.' },
      { title: 'Pilot', description: 'A few people, one task per tool, outputs reviewed.' },
      { title: 'Rollout', description: 'Expand what works; cancel what does not.' },
      { title: 'Handover', description: 'The AI list, settings record and review routine.' },
    ],
    note: 'Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.',
  },

  cta: {
    bandHeading: 'Find out how much AI you already pay for',
    heading: 'Make the AI in Your Tools Work for Your Team',
    description:
      'Book a free, no-obligation automation audit. We will list the AI features in your tools, check their data settings, and show what to switch on, what to skip and where to connect AI.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI-Powered Business Software: Common Questions',
  faqSideText: 'Not sure what AI your tools already include? Bring your tool list to a free audit.',
  faqs: [
    {
      question: 'What is AI-powered business software?',
      answer:
        'Business software with AI features built in or added: drafting, summaries, answers from files, sorting requests and small agents, inside the office suite, CRM, help desk and other tools a team uses.',
    },
    {
      question: 'Do I need to buy new AI software?',
      answer:
        'Usually not first. Most mainstream tools now include AI. Find out what you already have, switch on what helps, and buy or build only for gaps.',
    },
    {
      question: 'Is Microsoft Copilot included with Microsoft 365?',
      answer:
        'Copilot Chat is included with eligible Microsoft 365 licences, and a basic Copilot is available inside apps. Full Copilot needs Microsoft 365 E7 or a per-user add-on.',
    },
    {
      question: 'Is Gemini included in Google Workspace?',
      answer:
        'Yes. Since January 2025, Gemini features are included in Workspace Business and Enterprise editions, and the old Gemini add-ons are no longer sold. Features vary by edition.',
    },
    {
      question: 'Does my software train AI on my data?',
      answer:
        'It depends on the tool. Some say they never train on customer data by default; HubSpot’s training setting is on by default; Zendesk and Freshworks may train their own models. Check each tool’s AI settings.',
    },
    {
      question: 'Can I turn AI features off?',
      answer:
        'Usually. Microsoft lets admins block Copilot for users or groups, Zendesk admins can turn off any Copilot feature, and HubSpot Super Admins can switch off generative AI features.',
    },
    {
      question: 'Is a per-seat AI add-on worth it?',
      answer:
        'For daily users, often; for everyone, rarely. Start with a few seats, read the usage reports after a month, and expand only to people who use it.',
    },
    {
      question: 'How do I add AI to software that has none?',
      answer:
        'Through an API with an automation platform, by reading its exports or emails, or with desktop automation if it has only a screen. Replacement is sometimes the honest answer.',
    },
    {
      question: 'Is it better to use an API than built-in AI?',
      answer:
        'For work that crosses tools, follows your rules or runs at volume, often yes. For individual drafting and summaries inside one app, built-in AI is simpler.',
    },
    {
      question: 'Can AI make decisions about customers or staff?',
      answer:
        'Keep people deciding. UK law requires safeguards for significant decisions made without meaningful human involvement, and hiring tools face extra rules in places such as New York City.',
    },
    {
      question: 'How do we stop staff using personal AI accounts?',
      answer:
        'Give them an approved tool with business data terms, a short policy on what data may be used, and a named person to ask. Most included AI makes this easy.',
    },
    {
      question: 'Do you sell AI software?',
      answer:
        'No. We help you find and govern the AI you already have, decide what to switch on, and connect AI where your tools fall short.',
    },
  ],
};
