// content/products/general-ai-automation/custom-ai-automation-software.ts
// Copy + SEO for /products/general-ai-automation/custom-ai-automation-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-custom-ai-automation-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "custom AI automation software", covered for small and mid-sized businesses: when to build
//   at all, the middle options between buying and building (code steps, self-hosted n8n, small scheduled scripts,
//   internal tool builders), custom connectors, where custom code runs, AI model steps and model retirements,
//   owning the code (copyright assignment in writing), handover, self-hosting honestly, maintenance tasks,
//   security (prompt injection, excessive agency), data protection, exit and lock-in, a worked example. Do NOT
//   target terms owned elsewhere: "AI automation tools for business" (tool comparison sibling), "AI integration
//   services" (sibling), "custom AI development" (/services/custom-ai-development, AI features inside products),
//   "AI-powered business software" (sibling), AI agent development practice (ai-agent-development).
// - "Custom" rarely means writing everything from scratch; standard platforms still handle routine steps. Say so.
// - Legacy-system access is conditional: API, database access, file exchange or RPA, confirmed in discovery.
//   No timelines or prices; cost answers stay non-numeric. No third-party prices.
// - Clickmasters is an agency. The client owns the code, workflows, accounts and documentation and pays platform
//   and AI usage costs directly. The written assignment of code is a [CONFIRM] item in the package.
// - No statistics, percentages, testimonials, client names, certifications or guarantees. Not legal advice.
// - Third-party facts (Code by Zapier languages, runtimes, I/O, rate limits, secrets, custom apps, Zapier
//   Functions retirement; Make Code, custom functions, custom apps; n8n Code node, Cloud limits, Sustainable Use
//   License; Power Automate desktop flows; Retool self-hosted; Appsmith licence; AWS Lambda, Cloud Run and Azure
//   Functions timeouts; OpenAI and Anthropic deprecation notice, structured outputs, data use, rate limits; OWASP
//   LLM01 and LLM06 2025; CDPA ss.11 and 90(3); 17 U.S.C. §§101, 201(b), 204(a); UK GDPR Arts 28 and 35; EU AI
//   Act Art 4 as replaced by Reg (EU) 2026/1744; Shopify and Microsoft Graph API versioning) were opened on
//   10 December 2026 and are listed in the package’s 06 file and content/products/sources.ts.
//   Not used: Salesforce API retirement policy (not readable), Retool licence (not checked), Make Code runtime
//   versions (page may be dated), every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const CUSTOM_AI_AUTOMATION_SOFTWARE_PATH = '/products/general-ai-automation/custom-ai-automation-software';

export const customAiAutomationSoftwareSeo: HubSeo = {
  name: 'Custom AI Automation Software',
  path: CUSTOM_AI_AUTOMATION_SOFTWARE_PATH,
  title: 'Custom AI Automation Software You Own | Clickmasters',
  description:
    'Custom AI automation software for small businesses: when to build, middle options, connectors, owning the code, handover, self-hosting, upkeep and exit.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'Custom AI Automation Software', path: CUSTOM_AI_AUTOMATION_SOFTWARE_PATH },
  ],
};

export const customAiAutomationSoftwareKeywords = [
  'custom AI automation software',
  'build vs buy AI automation',
  'custom workflow automation software',
  'custom automation software for small business',
  'bespoke automation software',
  'when to build custom automation',
  'outgrowing Zapier',
  'custom API connector',
  'self-hosted workflow automation',
  'self-hosted n8n for business',
  'open-source workflow automation',
  'own your automation code',
  'automation handover documentation',
  'custom automation maintenance',
  'automation vendor lock-in',
  'hybrid build and buy automation',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Is Custom AI Automation Software?' },
  { anchor: 'AI automation tools for business', href: '/products/general-ai-automation/ai-automation-tools-for-businesses', section: 'What Is Custom AI Automation Software?' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'What Is Custom AI Automation Software?' },
  { anchor: 'AI-powered business software', href: '/products/general-ai-automation/ai-powered-business-software', section: 'What Is Custom AI Automation Software?' },
  { anchor: 'AI automation for small business', href: '/products/general-ai-automation/ai-automation-solutions', section: 'Build vs Buy AI Automation: When to Build' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Outgrowing Zapier: The Middle Options' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Outgrowing Zapier: The Middle Options' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Outgrowing Zapier: The Middle Options' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Outgrowing Zapier: The Middle Options' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Custom API Connectors for Systems Without Integrations' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Custom API Connectors for Systems Without Integrations' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Custom API Connectors for Systems Without Integrations' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'AI Steps in Custom Software: Models Change' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'Security: Prompt Injection and Excessive Agency' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'Data Protection and the EU AI Act' },
  { anchor: 'AI logistics automation', href: '/products/industry-specific-ai-automation/ai-logistics-automation', section: 'Example: A Wholesaler’s Order Portal Nobody Can Connect' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'When Custom Software Is the Wrong Answer' },
  { anchor: 'AI workflow automation', href: '/solutions/ai-workflow-automation', section: 'Tools Custom Automation Connects' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Build Custom Automation' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Build Custom Automation' },
] as const;

export const customAiAutomationSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 3 },

  hero: {
    badge: 'Custom AI Automation Software',
    heading: 'Custom AI Automation Software You Own, Run and Can Hand Over',
    accentWords: 5,
    subheading:
      'Custom AI automation software is code and workflows written for one business: a connector for a system with no integration, logic too tangled for a visual builder, or data that must stay in your own environment. Most of the time, custom means a few custom parts around standard tools. This page covers when to build, the middle options, connectors, AI steps, owning the code, handover, self-hosting, maintenance and how to leave.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Build Steps', href: '#how-it-works' },
    image: '/images/products/custom-ai-automation-software/og.webp',
    imageAlt:
      'Custom AI automation software explained by Clickmasters: build vs buy, middle options, custom connectors, AI steps, owning the code, handover, self-hosting, maintenance and exit',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Build only what tools cannot do', 'Code in your accounts', 'Written handover', 'Self-hosting with eyes open', 'Model changes planned', 'An exit you can use'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is Custom AI Automation Software?',
    paragraphs: [
      'Custom AI automation software is automation written for your business rather than bought off the shelf. It can be a few lines of code inside a Zapier or Make step, a self-hosted workflow platform with custom nodes, a small program that runs every night, a connector to a system that has no integration, or an internal screen where staff review what the automation could not decide. The AI part is usually one or more calls to a language model that read, sort or draft, inside steps you control.',
      'Bespoke automation software rarely means writing everything from scratch. Standard platforms still do the routine work; custom parts fill the gaps they leave. Comparing the platforms themselves is covered on [AI automation tools for business](/products/general-ai-automation/ai-automation-tools-for-businesses), and the wider picture on [AI automation for business](/products/general-ai-automation). Adding AI features inside a product you sell is [custom AI development](/services/custom-ai-development); adding AI to the tools your team already uses is covered on [AI-powered business software](/products/general-ai-automation/ai-powered-business-software).',
      'Clickmasters is an AI automation agency. We build custom automation where off-the-shelf tools fall short, in accounts you own, and hand it over with documentation so your team or another developer can run it without us.',
    ],
    problems: [
      'A key system has no integration in any automation tool.',
      'A workflow has grown into dozens of fragile steps nobody understands.',
      'Per-task costs climb with volume while the process stays the same.',
      'Customer data cannot leave your own environment.',
      'A freelancer built something years ago, and nobody has the login.',
    ],
  },

  explainer: {
    eyebrow: 'Build or Buy',
    heading: 'Build vs Buy AI Automation: When to Build',
    paragraphs: [
      'The question of build vs buy AI automation is really about when to build custom automation for one part of a process. Build when there is no integration for a system you depend on; when the logic is too complex or changes too often for a visual builder to stay readable; when volume makes per-task billing painful for a process that does the same thing every time; when data must stay on servers you control; or when the process is the way your business competes and you do not want it boxed in by a vendor’s features.',
      'Buy, or keep buying, when a standard platform already does the job and someone on your team can maintain it. Custom code has to be hosted, monitored, patched and understood, forever. For most small businesses the answer is hybrid build and buy automation: standard tools for the routine steps, custom parts only where they earn their keep. If you are still choosing where to start, [AI automation for small business](/products/general-ai-automation/ai-automation-solutions) covers the first workflow.',
    ],
    points: [
      { title: 'No Integration', description: 'A system you depend on has no connector anywhere.' },
      { title: 'Logic Too Complex', description: 'Rules a visual builder cannot keep readable.' },
      { title: 'Volume Costs', description: 'Per-task billing on a steady, simple process.' },
      { title: 'Data Must Stay', description: 'Information that cannot leave your environment.' },
    ],
  },

  features: {
    eyebrow: 'What It Includes',
    heading: 'What Custom Workflow Automation Software Includes',
    intro:
      'These are the parts we build most often for custom workflow automation software. Few projects need all of them, and each one is a choice, not a default. Where an existing platform can do the job, it does.',
    items: [
      { title: 'Code Steps', description: 'Custom logic inside an existing Zapier, Make or n8n workflow.' },
      { title: 'Custom Connectors', description: 'An integration for a system that has none.' },
      { title: 'Scheduled Jobs', description: 'Small programs that run on a timetable.' },
      { title: 'Webhook Receivers', description: 'Endpoints that accept events from other systems.' },
      { title: 'AI Model Steps', description: 'Reading, sorting and drafting with a language model.' },
      { title: 'Structured Outputs', description: 'AI answers forced into a fixed format and checked.' },
      { title: 'Review Screens', description: 'Internal tools where staff approve exceptions.' },
      { title: 'Self-Hosted Workflows', description: 'n8n or similar on your own servers.' },
      { title: 'Logging and Alerts', description: 'Every run recorded; failures reported to a person.' },
      { title: 'Secrets Management', description: 'Keys stored safely, never in the code.' },
      { title: 'Tests', description: 'Checks your team can run after any change.' },
      { title: 'Documentation', description: 'How it works, how to run it, how to fix it.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Build Steps',
    heading: 'How to Build Custom Automation Software',
    intro:
      'Small, owned and documented from the first day. These are the steps we follow.',
    steps: [
      { title: '1. Map the Process', description: 'Every step, system, decision and exception, written down.' },
      { title: '2. Use What Exists', description: 'Standard tools for every step they can handle.' },
      { title: '3. Set Up Your Accounts', description: 'Code, hosting and model accounts in your name.' },
      { title: '4. Build the Gap', description: 'Only the custom parts, with tests.' },
      { title: '5. Pilot on Real Data', description: 'One workflow, a person reviewing every result.' },
      { title: '6. Monitor and Alert', description: 'Failures reach a named owner.' },
      { title: '7. Hand Over', description: 'Documentation, credentials list and a runbook.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes With Well-Built Custom Automation',
    intro:
      'Custom automation software for small business is worth it when it removes a real constraint and stays maintainable. These are the changes to look for.',
    items: [
      { title: 'The Gap Is Closed', description: 'The system with no integration is finally connected.' },
      { title: 'Readable Logic', description: 'Complex rules in tested code instead of fragile chains.' },
      { title: 'Predictable Costs', description: 'Steady volume no longer billed per task where that hurts.' },
      { title: 'Data Stays Put', description: 'Sensitive steps run in your own environment.' },
      { title: 'You Hold the Keys', description: 'Code, accounts and credentials in your name.' },
      { title: 'Anyone Can Take Over', description: 'Documentation good enough for another developer.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the AI Handles and What Your Team Decides',
    paragraphs: [
      'In custom automation, AI is a step, not the whole system. A model reads an email and returns structured fields, sorts a request into a category, drafts a reply, or summarises a document. OpenAI’s Structured Outputs constrain completed answers to a schema you supply, but OpenAI says your application still needs to handle refusals, incomplete responses and API errors, and validate any business rules the schema does not express. Anthropic’s structured outputs make Claude’s responses follow a schema through constrained decoding. Either way, the format is guaranteed; the content is not.',
      'So the code around the model does the checking: totals that must add up, references that must exist, values that must fall in a range. When a check fails or the model is unsure, the item goes to a person on a review screen, with the source beside it. People decide anything involving money, customers’ rights or exceptions, and own the rules the automation follows.',
    ],
    aiDoes: [
      'Reads emails, forms and documents into fields',
      'Sorts requests by type and urgency',
      'Drafts replies and summaries for review',
      'Returns answers in a fixed format',
      'Flags items it cannot handle',
      'Runs at any hour, every day',
    ],
    peopleDo: [
      'Own the process and its rules',
      'Approve money, customer and exception decisions',
      'Review flagged items on the review screen',
      'Respond to failure alerts',
      'Decide when the automation changes',
    ],
  },

  spotlight: {
    eyebrow: 'Owning the Code',
    heading: 'Own Your Automation Code: What It Takes',
    paragraphs: [
      'To own your automation code, you need more than a promise. Under UK copyright law, the author of a work is its first owner, and only an employee’s work made in the course of employment belongs to the employer; an assignment of copyright is not effective unless it is in writing and signed by the assignor. In the US, a “work made for hire” is an employee’s work or a commissioned work in certain listed categories with a signed written agreement, and any other transfer of copyright must be in writing and signed. So when an agency or freelancer writes your automation, a written, signed assignment is what makes the code yours. This is general information, not legal advice; ask your lawyer to check the contract.',
      'Ownership also means control in practice. The code repository should sit in your account, not the builder’s. Hosting, domains, AI model accounts and API keys should be in your name and paid by you, so nothing stops when a relationship ends. Keep a list of every credential: which account owns it, what uses it, and when it expires. Our contracts assign the code to you, and everything we set up is in your accounts from the first day.',
    ],
    points: [
      { title: 'Written Assignment', description: 'Copyright moves to you only in writing, signed.' },
      { title: 'Your Repository', description: 'The code lives in your account.' },
      { title: 'Your Accounts', description: 'Hosting, models and keys in your name.' },
      { title: 'Credentials List', description: 'Every key, its owner, its use and its expiry.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Middle Options',
      heading: 'Outgrowing Zapier: The Middle Options',
      accentWords: 4,
      paragraphs: [
        'Outgrowing Zapier rarely means leaving it. The middle options come first. Code by Zapier runs JavaScript on Node.js 22 or Python 3.13, with a standard runtime of 1 second on the Free plan, 30 seconds on Professional and Team and 2 minutes on Enterprise, and 512 MB of memory; paid plans can extend action steps to 10 minutes. Steps have a 6 MB limit on code and data, are rate limited, and cannot store secrets in code. Zapier itself recommends building a custom app on its platform if you need more than two HTTP requests or authenticated requests. Zapier Functions was retired on 1 September 2026, so anything built on it had to move to Code by Zapier. Make’s Code app runs JavaScript or Python on paid plans, with 30 seconds and 512 MB below Enterprise, and Make lets you build a custom app for a service that has none.',
        'The next step up is self-hosted workflow automation. n8n’s Code node runs JavaScript or Python; on n8n Cloud you cannot import external npm modules or any Python libraries, while a self-hosted instance can import npm modules. Internal tool builders cover review screens: Retool can be self-hosted on your own infrastructure, and Appsmith’s open-source code is under the Apache 2.0 licence. We work with [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) and [Airtable](/platforms/airtable-automation-services), and move a workflow out of them only when the limits really bite.',
      ],
      points: [
        { title: 'Code Steps', description: 'Zapier and Make run JavaScript or Python, within limits.' },
        { title: 'Custom Apps', description: 'Zapier and Make let you build your own connector.' },
        { title: 'Self-Hosted n8n', description: 'Code nodes with your own libraries.' },
        { title: 'Review Screens', description: 'Internal tool builders, some self-hostable.' },
      ],
    },
    {
      eyebrow: 'Connectors',
      heading: 'Custom API Connectors for Systems Without Integrations',
      accentWords: 4,
      paragraphs: [
        'A custom API connector is code that lets your automation talk to a system no platform supports. If the system has an API, the connector calls it, handles logins, retries and rate limits, and turns its data into a shape the rest of the workflow understands. If it has no API but sends webhooks, emails or file exports, the connector reads those. If it has nothing but a screen, robotic process automation can operate it the way a person would; Microsoft describes Power Automate desktop flows as able to automate legacy applications such as terminal emulators as well as modern web and desktop applications. Which route is possible for your system is confirmed during discovery.',
        'Connectors need an owner, because the systems they talk to change. Shopify releases a new API version every three months and supports each for at least 12 months; Microsoft says it announces Graph API deprecations at least 24 months before retiring a version. Someone has to move the connector to a newer version before the old one goes. Wider connection work is covered on [AI integration services](/products/general-ai-automation/ai-integration-services), desktop bots on [robotic process automation](/services/robotic-process-automation), and our approach to data on [data and integration](/services/data-and-integration).',
      ],
      points: [
        { title: 'API', description: 'The cleanest route, where the system offers one.' },
        { title: 'Webhooks, Email, Files', description: 'Events, messages and exports read by code.' },
        { title: 'Desktop Automation', description: 'RPA for systems with only a screen.' },
        { title: 'Version Upgrades', description: 'APIs change on a schedule; someone must keep up.' },
      ],
    },
    {
      eyebrow: 'Where It Runs',
      heading: 'Where Custom Automation Runs',
      accentWords: 3,
      paragraphs: [
        'Custom code needs somewhere to run, and each option has limits worth knowing before you design around it. AWS Lambda functions default to a 3-second timeout and can be set up to 1,800 seconds, 30 minutes. Google Cloud Run services time out after 5 minutes by default, extendable to 60 minutes, and Cloud Run jobs can run each task for up to 7 days. Azure Functions on the Flex Consumption, Premium and Dedicated plans have a default timeout of 30 minutes and no upper limit, but an HTTP-triggered function has 230 seconds to respond; Microsoft now calls the older Consumption plan legacy, and its Linux option retires on 30 September 2028.',
        'For small volumes, a scheduled job on one of these services, or a workflow on a self-hosted n8n server, is usually enough. Long-running work, such as reading a large batch of documents, belongs in a job or queue, not an HTTP request that someone is waiting on. Whatever the choice, the account should be yours and the bill should come to you.',
      ],
      points: [
        { title: 'Serverless Functions', description: 'Short tasks triggered by events or schedules.' },
        { title: 'Jobs and Queues', description: 'Long-running batches, outside web requests.' },
        { title: 'Self-Hosted Server', description: 'Workflow platforms on a machine you control.' },
        { title: 'Your Account', description: 'Hosting billed to you, not the builder.' },
      ],
    },
    {
      eyebrow: 'Models Change',
      heading: 'AI Steps in Custom Software: Models Change',
      accentWords: 4,
      paragraphs: [
        'The AI models your automation calls will be retired. OpenAI says it regularly retires older models and that software relying on them may need occasional updates; it gives at least 6 months’ notice for generally available models. On 11 December 2026, several of its models, including gpt-5 and o3, are shut down, with newer models named as replacements. Anthropic gives at least 60 days’ notice for publicly released models, and after retirement, requests to the old model fail. A model change can alter outputs, so the test set has to be run again before switching.',
        'Plan for it from the start. Keep the model name in one setting, not scattered through code. Keep a set of real test cases with expected results, and run them against any new model. Watch the provider’s deprecation page, and put the date in someone’s calendar. Rate limits also apply per organisation and usage tier with both providers, so high-volume jobs need to handle being slowed down. Deeper agent work, where a model chooses its own steps, is covered on [AI agent development](/products/ai-agents-platforms/ai-agent-development).',
      ],
      points: [
        { title: 'Retirements Are Normal', description: 'Notice periods of months, not years.' },
        { title: 'One Setting', description: 'The model name in one place.' },
        { title: 'Re-Run the Tests', description: 'Real cases checked before switching.' },
        { title: 'Rate Limits', description: 'Jobs that cope with being slowed down.' },
      ],
    },
    {
      eyebrow: 'Self-Hosting',
      heading: 'Self-Hosted n8n for Business, Honestly',
      accentWords: 5,
      paragraphs: [
        'Self-hosted n8n for business is attractive: workflows and data on your own server, custom libraries in code steps, no per-execution billing. Check the licence first. n8n is fair-code under its Sustainable Use License, which allows use and modification for your own internal business purposes. n8n’s own explanation says that is fine provided you are not making n8n available to your customers to connect their own accounts and build workflows, and that agencies may charge for building n8n workflows. Files marked “.ee” are not under that licence and need an enterprise licence. If you want strictly open-source workflow automation, read each project’s licence; n8n is source-available, not open source in the usual sense.',
        'Then be honest about running a server. Someone must apply updates, keep backups and test restores, watch disk space and errors, and test workflows after an upgrade. For a five-person business with nobody technical, a hosted plan is often the better choice, with only the sensitive steps run elsewhere. We set self-hosting up only when there is a named person, or a support arrangement, to keep it healthy.',
      ],
      points: [
        { title: 'Internal Use', description: 'Allowed under n8n’s Sustainable Use License.' },
        { title: 'Not for Resale', description: 'Not offered to your customers to build workflows.' },
        { title: 'Updates and Backups', description: 'Someone patches, backs up and tests restores.' },
        { title: 'Hosted Can Be Better', description: 'For small teams with nobody technical.' },
      ],
    },
    {
      eyebrow: 'Security',
      heading: 'Security: Prompt Injection and Excessive Agency',
      accentWords: 5,
      paragraphs: [
        'Any automation that feeds outside text to a model can be manipulated. OWASP’s Top 10 for LLM Applications 2025 lists prompt injection first: user prompts altering a model’s behaviour or output in unintended ways, even with inputs that are imperceptible to people. A supplier email or uploaded document can carry instructions the model may follow. OWASP also lists excessive agency: damaging actions performed in response to unexpected, ambiguous or manipulated model outputs.',
        'The defence is in the design. Give each AI step the least access it needs: read-only where possible, no ability to send money or delete records. Validate model outputs in code before anything acts on them. Keep a person on actions that cannot be undone. Store keys in a secrets manager, never in code. When a model is given tools to choose from, as in [AI agents](/products/ai-agents-platforms), these limits matter even more.',
      ],
      points: [
        { title: 'Least Access', description: 'Each AI step gets only what it needs.' },
        { title: 'Validate Outputs', description: 'Code checks before anything acts.' },
        { title: 'People on Irreversible Actions', description: 'Payments and deletions need approval.' },
        { title: 'Secrets Stored Safely', description: 'Never in code or in workflow text.' },
      ],
    },
    {
      eyebrow: 'Data Protection',
      heading: 'Data Protection and the EU AI Act',
      accentWords: 6,
      paragraphs: [
        'When custom automation handles personal data, the usual rules apply. Under the UK GDPR, a controller may use only processors that give sufficient guarantees, and processing by a processor must be governed by a binding contract that sets out its subject matter, duration, nature, purpose and the types of data. Where processing using new technologies is likely to result in a high risk to people, a data protection impact assessment is needed first. For AI model providers, check the data terms: OpenAI says API data is not used to train its models unless you opt in, and keeps abuse-monitoring logs for up to 30 days by default; Anthropic says it does not train on API inputs or outputs by default and deletes them within 30 days, with exceptions.',
        'In the EU, the AI Act’s literacy duty was rewritten by Regulation (EU) 2026/1744: providers and deployers of AI systems must take measures to support the development of AI literacy of their staff and others using AI systems on their behalf, with no guaranteed level required. Training the people who run and review your automation meets the spirit of it. Wider governance for larger organisations is covered on [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions).',
      ],
      points: [
        { title: 'Processor Contracts', description: 'Written terms with every provider handling personal data.' },
        { title: 'Impact Assessment', description: 'Before high-risk processing with new technology.' },
        { title: 'Model Data Terms', description: 'Training use and retention checked per provider.' },
        { title: 'AI Literacy', description: 'Staff who run and review it are trained.' },
      ],
    },
    {
      eyebrow: 'Handover and Upkeep',
      heading: 'Automation Handover Documentation and Maintenance',
      accentWords: 4,
      paragraphs: [
        'Good automation handover documentation lets someone else run the system without calling the builder. It includes a plain description of what the automation does and why; a diagram of systems and data flows; the credentials list; how to deploy a change; how to run the tests; what each alert means and what to do about it; and how to switch the automation off safely. At the end of a project, the builder’s access is removed, and you check that everything still works without it.',
        'Custom automation maintenance is real work, and it should be planned in hours, not hoped away. The recurring tasks are: moving to new API versions, switching AI models before retirement, applying security updates, renewing keys before they expire, reviewing failures and flagged items, and re-running tests after any change. Name an owner for each, inside your team or with a support arrangement.',
      ],
      points: [
        { title: 'What and Why', description: 'Plain description and a data-flow diagram.' },
        { title: 'Runbook', description: 'Deploy, test, respond to alerts, switch off.' },
        { title: 'Access Removed', description: 'The builder’s access closed at the end.' },
        { title: 'Named Owners', description: 'APIs, models, updates, keys and failures.' },
      ],
    },
    {
      eyebrow: 'Lock-In',
      heading: 'Automation Vendor Lock-In and How to Leave',
      accentWords: 5,
      paragraphs: [
        'Automation vendor lock-in comes in two forms: a platform you cannot leave without rebuilding, and a builder you cannot leave without losing access. Platform lock-in is a trade-off you can make knowingly; export what you can, document the logic outside the platform, and keep business rules in a form that could be rebuilt elsewhere. Builder lock-in is avoidable: it comes from accounts in the builder’s name, code you do not have, and knowledge in one person’s head.',
        'Before signing with anyone, ask: whose account will the code and hosting be in? Will the contract assign the code to us in writing? What documentation do we get? How do we take over if you are unavailable? The right answers make it possible to change builder, platform or both without starting again.',
      ],
      points: [
        { title: 'Platform Lock-In', description: 'A trade-off; document the logic outside it.' },
        { title: 'Builder Lock-In', description: 'Avoidable with your accounts and written terms.' },
        { title: 'Ask Before Signing', description: 'Accounts, assignment, documentation, takeover.' },
        { title: 'Exit Tested', description: 'Someone else can run it from the documents.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Wholesaler’s Order Portal Nobody Can Connect',
      accentWords: 6,
      paragraphs: [
        'An illustration, not a client case. A 25-person UK building-supplies wholesaler takes trade orders through an old customer portal with no integration in any automation tool, then retypes them into its accounts system. Its Zapier account also runs dozens of small workflows that work well. Order emails sometimes arrive as PDFs from larger customers.',
        'The Zapier workflows stay. A small connector is written for the portal’s database export, running every 15 minutes as a scheduled job in the wholesaler’s own cloud account. A language model step reads emailed PDF orders into structured fields, and code checks product codes and prices against the price list; anything that fails goes to a simple review screen. Orders that pass are sent to the accounts system through its API. The code sits in the wholesaler’s repository, the contract assigns it in writing, and the handover includes a runbook and a credentials list. Similar patterns for freight offices are covered on [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation).',
      ],
      points: [
        { title: 'Starting Point', description: 'Portal with no integration; orders retyped.' },
        { title: 'Keep What Works', description: 'Existing Zapier workflows left alone.' },
        { title: 'Build the Gap', description: 'Connector, PDF reading and a review screen.' },
        { title: 'Owned and Documented', description: 'Their repository, their accounts, a runbook.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Custom Software Is the Wrong Answer',
      accentWords: 5,
      paragraphs: [
        'Custom software is the wrong answer when a standard tool already does the job, when nobody will own it after launch, or when the process is still changing every month. It is also wrong when the real problem is unclear: automating a broken process makes it break faster. Start with the process and the standard tools, covered on [AI workflow and business process automation](/products/ai-workflow-business-process-automation), and build only what is left.',
        'We do not quote fixed prices or timelines before discovery, guarantee results, or give legal advice. We build the custom parts that standard tools cannot handle, in your accounts, and hand them over so you are never dependent on us.',
      ],
      points: [
        { title: 'Tool Already Exists', description: 'Use it, and spend the money elsewhere.' },
        { title: 'No Owner', description: 'Unowned code decays quickly.' },
        { title: 'Process Still Changing', description: 'Settle it first, then automate.' },
        { title: 'Outside Our Scope', description: 'Fixed prices before discovery, guarantees, legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Custom AI Automation Software Is For',
    items: [
      { title: 'Stuck on a Legacy System', description: 'Businesses whose key system has no integration.' },
      { title: 'Outgrowing No-Code', description: 'Teams whose workflows hit platform limits.' },
      { title: 'High-Volume Processes', description: 'Steady, repetitive work where per-task billing hurts.' },
      { title: 'Sensitive Data', description: 'Organisations that must keep data in their own environment.' },
      { title: 'Inherited Automation', description: 'Businesses with undocumented work from a past builder.' },
      { title: 'Process as Advantage', description: 'Firms whose way of working is their edge.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools Custom Automation Connects',
    paragraphs: [
      'Custom parts connect to the tools you already use: automation platforms, business systems with APIs, databases, file stores and email. We write them in widely used languages, keep them in your repository, and run them on hosting in your account. The patterns we use are described on [AI workflow automation](/solutions/ai-workflow-automation).',
      'Which systems can be connected, and how, is confirmed during discovery: by API, database access, file exchange or desktop automation.',
    ],
    groups: [
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Code and Hosting', items: ['GitHub', 'AWS Lambda', 'Google Cloud Run', 'Azure Functions'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude'] },
      { label: 'Internal Tools', items: ['Retool', 'Appsmith', 'Airtable'] },
      { label: 'Business Systems', items: ['Shopify', 'Microsoft 365', 'Accounting systems with APIs'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build Custom Automation With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We build only what standard tools cannot do, and we build it so you can leave us.',
    items: [
      { title: 'Standard Tools First', description: 'Custom code only where it earns its place.' },
      { title: 'Your Accounts', description: 'Code, hosting and model accounts in your name.' },
      { title: 'Written Ownership', description: 'The contract assigns the code to you.' },
      { title: 'Tested and Monitored', description: 'Tests you can run; alerts to a named owner.' },
      { title: 'Full Handover', description: 'Documentation, credentials list and runbook.' },
      { title: 'You Pay Costs Directly', description: 'Platform, hosting and AI usage billed to you.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Build Custom Automation',
    intro:
      'We start with the process and the tools you already have. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.',
    steps: [
      { title: 'Free Audit', description: 'We map the process and the gaps standard tools leave.' },
      { title: 'Discovery', description: 'How each system can be reached, confirmed in practice.' },
      { title: 'Written Scope', description: 'What is built, what is bought, and who owns what.' },
      { title: 'Build and Pilot', description: 'The custom parts, tested on real data with review.' },
      { title: 'Monitor', description: 'Alerts, logs and a named owner.' },
      { title: 'Handover', description: 'Documentation, credentials list, runbook, access removed.' },
    ],
    note: 'Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.',
  },

  cta: {
    bandHeading: 'Find out which parts of your process need custom code, and which do not',
    heading: 'Build Only What Your Tools Cannot Do',
    description:
      'Book a free, no-obligation automation audit. We will map your process, show what standard tools can handle, and scope the custom parts, if any.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Custom AI Automation Software: Common Questions',
  faqSideText: 'Not sure whether you need custom code? Bring the process to a free audit.',
  faqs: [
    {
      question: 'What is custom AI automation software?',
      answer:
        'Automation written for one business: code steps, connectors, scheduled jobs, AI model steps and review screens, usually working alongside standard automation tools rather than replacing them.',
    },
    {
      question: 'When should I build instead of using Zapier or Make?',
      answer:
        'When a system has no integration, the logic is too complex for a visual builder, per-task costs hurt on a steady process, or data must stay in your environment. Try code steps and custom apps first.',
    },
    {
      question: 'Do I own the code?',
      answer:
        'Only if ownership is transferred properly. Under UK and US copyright law, a contractor’s code is transferred by a signed written agreement. Keep the repository and accounts in your name too.',
    },
    {
      question: 'Is custom automation more expensive?',
      answer:
        'It costs more to set up than a ready-made workflow and needs maintenance. It can cost less to run where per-task billing is high. Compare both over several years, including upkeep.',
    },
    {
      question: 'Should I self-host n8n?',
      answer:
        'If you need data on your own servers or custom libraries, and someone will patch, back up and monitor it. Its licence allows internal business use. Small teams with nobody technical may do better hosted.',
    },
    {
      question: 'What if a system has no API?',
      answer:
        'A connector can read webhooks, emails, files or a database export, or desktop automation can operate the screen. Which route works is confirmed during discovery.',
    },
    {
      question: 'What happens when an AI model is retired?',
      answer:
        'Providers give notice, months ahead for OpenAI and at least 60 days for Anthropic. Keep the model name in one setting, re-run your test cases on the new model, then switch.',
    },
    {
      question: 'Is it safe to let AI act in my systems?',
      answer:
        'With limits. Give each AI step the least access it needs, validate its outputs in code, and keep a person on payments, deletions and other actions that cannot be undone.',
    },
    {
      question: 'What should a handover include?',
      answer:
        'A plain description, a data-flow diagram, a credentials list, deploy and test instructions, an alert runbook and how to switch it off. The builder’s access should then be removed.',
    },
    {
      question: 'What maintenance does it need?',
      answer:
        'API version upgrades, AI model changes, security updates, key renewals, failure reviews and re-testing after changes. Each needs a named owner.',
    },
    {
      question: 'How do I avoid lock-in?',
      answer:
        'Keep code and accounts in your name, get a written assignment, insist on documentation, and document platform logic outside the platform so it can be rebuilt.',
    },
    {
      question: 'Do you build everything from scratch?',
      answer:
        'No. We use standard tools for every step they can handle and build only the parts they cannot, in your accounts.',
    },
  ],
};
