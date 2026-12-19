// content/products/ai-workflow-business-process-automation.ts
// Copy + SEO for /products/ai-workflow-business-process-automation (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Category overview of the software used for AI workflow and business process automation: the kinds
//   of tool, how to match a tool to a process, how each platform bills, governance and where AI fits.
//   Introduces the five children and links to them, but does not target their primary keywords in headings.
// - Clickmasters designs and builds automation inside the client's existing tools: not a standalone SaaS
//   app, not a reseller. Platforms named are the ones covered on the site's platform, service and hub pages
//   (Zapier, Make, n8n, Airtable, HubSpot, Salesforce, Power Automate, Google Workspace Studio, Copilot Studio,
//   RPA desktop flows, process mining) plus OpenAI / Claude / Gemini as the AI layer.
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party facts
//   (vendor billing basis, analyst definitions and predictions, research) must be dated and sourced in
//   content/seo-content/products-ai-workflow-business-process-automation-seo/06. Vendor billing is stated as basis only.
// - Enterprise practices (inventory, owners, environments, data policies, service accounts, usage caps) are
//   practices we apply or considerations we scope. No SSO, uptime, scalability or compliance claims.
//
// Keyword ownership (content/seo-content/products-ai-workflow-business-process-automation-seo/05): this page owns
// "AI workflow and business process automation", "AI business process automation", "workflow and process
// automation software (types / how to choose)" and "hyperautomation". The bare terms "AI workflow automation"
// and "business process automation" belong to the /solutions hubs; "services" to the /services pages.
// The children own: AI workflow automation software, workflow automation tools, business process automation
// software, BPA software, AI task automation, intelligent process automation, enterprise workflow automation.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks` and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_WORKFLOW_BPA_PATH = '/products/ai-workflow-business-process-automation';

export const aiWorkflowBpaSeo: HubSeo = {
  name: 'AI Workflow & Business Process Automation',
  path: AI_WORKFLOW_BPA_PATH,
  title: 'AI Workflow and Business Process Automation | Clickmasters',
  description:
    'Which AI workflow and business process automation tools fit which process, how each one bills, and how we build in the stack you already pay for.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Workflow & Business Process Automation', path: AI_WORKFLOW_BPA_PATH },
  ],
};

export const aiWorkflowBpaKeywords = [
  'AI workflow and business process automation',
  'AI business process automation',
  'AI-powered workflow and process automation',
  'types of workflow automation software',
  'how to choose business process automation software',
  'workflow automation vs business process automation',
  'hyperautomation',
  'automation platform billing',
];

// Contextual internal links used in the copy below (all verified to resolve, 8 Dec 2026).
export const internalLinks = [
  { anchor: 'AI workflow automation', href: '/solutions/ai-workflow-automation', section: 'What Is AI Workflow and Business Process Automation?' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'What Is AI Workflow and Business Process Automation?' },
  { anchor: 'AI workflow automation services', href: '/services/ai-workflow-automation', section: 'What Is AI Workflow and Business Process Automation?' },
  { anchor: 'business process automation services', href: '/services/business-process-automation', section: 'What Is AI Workflow and Business Process Automation?' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'What We Build' },
  { anchor: 'business process automation software', href: '/products/ai-workflow-business-process-automation/business-process-automation-software', section: 'What We Build' },
  { anchor: 'AI task automation', href: '/products/ai-workflow-business-process-automation/ai-task-automation', section: 'Choosing Software by Process Type' },
  { anchor: 'intelligent process automation', href: '/products/ai-workflow-business-process-automation/intelligent-process-automation', section: 'The Line Between AI and People' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Six Kinds of Automation Software' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'Six Kinds of Automation Software' },
  { anchor: 'n8n, Zapier and Make compared', href: '/blog/n8n-vs-zapier-vs-make', section: 'Choosing Software by Process Type' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'The Line Between AI and People' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'How the Platforms Bill' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'How the Platforms Bill' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'How the Platforms Bill' },
  { anchor: 'enterprise workflow automation', href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation', section: 'Governance' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Governance' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Worked Example' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Worked Example' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Integrations' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Integrations' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Integrations' },
] as const;

export const aiWorkflowBpa: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Workflow & Business Process Automation',
    heading: 'AI Workflow and Business Process Automation, Matched to Each Process',
    accentWords: 4,
    subheading:
      'There is no single platform that automates everything well. Clickmasters works out which kind of tool fits each of your processes, starting with the software you already pay for, then builds the workflows, adds AI only where the inputs are messy and keeps people in charge of the decisions that carry risk.',
    primaryCta: { text: 'Book a Free Process Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-workflow-business-process-automation/og.webp',
    imageAlt: 'AI workflow and business process automation by Clickmasters: the right kind of tool for each process, built in your existing stack',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Workflow platforms', 'Suite automation', 'Process orchestration', 'RPA for old systems', 'Process mining', 'AI steps with checks'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Workflow and Business Process Automation?',
    paragraphs: [
      'AI workflow and business process automation is the combination of two things. Workflow automation runs a chain of steps between apps: a trigger starts it, data moves, records update and people are told. Business process automation joins several of those chains into one process that runs end to end across teams, with approvals, exceptions and a record of what happened. AI is added at the steps where the input is text rather than tidy fields: reading an email, pulling the details out of a document, sorting a request or drafting a reply.',
      'This page is about the software side of that work: the different kinds of tool on the market, which kind suits which process, how each one charges, and how to keep many automations under control once you have them. If you want examples of what to automate, the [AI workflow automation](/solutions/ai-workflow-automation) page covers individual workflows and the [business process automation](/solutions/business-process-automation) page covers whole processes by department. If you want to hire us to build it, see our [AI workflow automation services](/services/ai-workflow-automation) and [business process automation services](/services/business-process-automation).',
      'We are an automation agency, not a software vendor and not a reseller. We do not ask you to buy a new platform. We look at what you already license, decide which kind of tool each process needs, build the automation in your accounts and hand it over with documentation.',
    ],
    problems: [
      'Several automation tools are in use, bought by different teams, and nobody has a full list.',
      'A platform was bought before anyone mapped the process it was meant to automate.',
      'Automations run under one employee’s personal account and stop when they leave.',
      'AI features were switched on, and the usage bill was the first sign of how much they ran.',
      'Nobody can say which automation touches which system or customer data.',
    ],
  },

  explainer: {
    eyebrow: 'Where It Goes Wrong',
    heading: 'Three Ways Automation Software Purchases Go Wrong',
    paragraphs: [
      'Most disappointing automation projects do not fail because the software is bad. They fail because the software was chosen for the wrong reason. A platform is bought after a good demo, before anyone has written down how the process really runs, and the team then bends the process to fit the tool. Or every department picks its own tool, so the business ends up with automations in four platforms, three of them owned by people who have since moved on.',
      'The newest version of the problem is AI usage. Most platforms now charge for AI steps on top of the base plan, in tasks, credits or a separate meter. An AI step placed in a busy workflow without a cap can run thousands of times a day, and nobody notices until the invoice arrives. Each of these mistakes is avoidable with a short piece of work before anything is bought or built.',
    ],
    points: [
      { title: 'Buying Before Mapping', description: 'The tool is chosen from a demo, the process is bent to fit it, and exceptions end up handled by hand again.' },
      { title: 'One Tool per Department', description: 'Automations spread across several platforms with no inventory, no owner and no shared standards.' },
      { title: 'AI Without a Cap', description: 'AI steps run on every item instead of the ones that need them, and usage costs climb unseen.' },
      { title: 'The Fix', description: 'Map the process, list what you already license, choose the tool per process and set usage limits before launch.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build With Workflow and Process Automation Software',
    intro:
      'Every build is scoped around one process and the tools you already run. Most processes need a mix of the pieces below. Multi-step workflows between apps are covered in depth on the [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) page, and whole processes standardised across teams on the [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software) page.',
    items: [
      { title: 'App-to-App Workflows', description: 'A trigger in one system creates, updates or notifies in others, with checks on the data before it moves.' },
      { title: 'Approval Routing', description: 'Requests reach the right approver by amount, type or team, with reminders and a record of each decision.' },
      { title: 'Human Task Steps', description: 'Steps that need a person appear as tasks with the context attached, and the process waits for the answer.' },
      { title: 'AI Reading Steps', description: 'Emails, forms and documents are classified and their details pulled into fields, with unclear items flagged.' },
      { title: 'AI Drafting Steps', description: 'Replies, summaries and updates are drafted for a person to check, edit and send.' },
      { title: 'Legacy System Bots', description: 'Where an old system has no API, a desktop bot repeats the screen steps under monitoring.' },
      { title: 'Exception Queues', description: 'Items that fail a check or confuse the AI go to a named owner instead of failing quietly.' },
      { title: 'Run Logs and Alerts', description: 'Every run is logged, failures raise an alert, and the status of each item can be seen.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How an Automated Process Runs, Whatever the Platform',
    intro:
      'The platforms differ in price and features, but a well-built automated process has the same shape in all of them. This is the shape we build to.',
    steps: [
      { title: 'Trigger', description: 'An event in one of your systems, a form, an email or a schedule starts the run.' },
      { title: 'Check', description: 'Incoming data is validated against your rules, so missing or odd values are caught before anything changes.' },
      { title: 'Read', description: 'Where the input is free text or a document, an AI step classifies it and pulls out the details, with its answer checked.' },
      { title: 'Act', description: 'Records are created or updated in each system of record, tasks are assigned and people are notified.' },
      { title: 'Approve', description: 'Anything that commits money, speaks for the business or affects a person waits for a named approver.' },
      { title: 'Record', description: 'The run, the approvals and any exceptions are logged, and failures alert the owner.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes When the Right Tool Runs Each Process',
    intro:
      'The gain is not only time saved on each process. It is fewer tools, clearer ownership and costs you can predict.',
    items: [
      { title: 'Fewer Platforms', description: 'Processes that fit the software you already license stay there, so you pay for and learn fewer tools.' },
      { title: 'Predictable Usage Costs', description: 'Each automation has an estimate of its monthly runs and AI usage, and limits are set before launch.' },
      { title: 'One Inventory', description: 'Every automation is listed with its owner, the systems it touches and the data it handles.' },
      { title: 'Nothing Tied to One Person', description: 'Automations run under service accounts the business controls, not under an employee’s login.' },
      { title: 'AI Where It Earns Its Place', description: 'AI steps are used for reading and drafting, not for work a simple rule can do exactly.' },
      { title: 'Easier to Change', description: 'Documented processes in the right tool can be changed safely when your business changes.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'The Line Between AI and People',
    heading: 'Rules Do the Exact Work, AI Reads, People Decide',
    paragraphs: [
      'Every platform now sells AI steps and agents, and it is tempting to add them everywhere. We use a simple split. Fixed rules handle anything that must be exact: amounts, dates, routing by a field, updates to a system of record. AI handles reading and drafting: understanding an email, pulling the fields out of a document, summarising a long thread. People decide anything that commits money, speaks for the business or affects a person. When AI and rule-based bots work together on judgment-heavy documents and cases, that is what we describe as [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).',
      'Autonomous agents, which choose their own next steps, are a different tool again. They suit open-ended tasks with a person checking the result, not processes that must run the same way every time. Our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) explains the difference. In most of the processes we automate, a fixed workflow with one or two AI steps is cheaper, easier to test and easier to explain than an agent.',
    ],
    aiDoes: [
      'Classifies emails, forms and requests by type and urgency',
      'Pulls fields out of documents and messages into records',
      'Drafts replies, summaries and status updates for review',
      'Flags items it is unsure about instead of guessing',
      'Summarises process activity for weekly reports',
    ],
    peopleDo: [
      'Write the rules, thresholds and approval levels',
      'Approve payments, refunds, prices and commitments',
      'Decide anything that affects a customer or employee',
      'Handle the exceptions the workflow escalates',
      'Review usage and results, and decide what changes',
    ],
  },

  spotlight: {
    eyebrow: 'Process Mining',
    heading: 'See How the Process Really Runs Before You Choose the Tool',
    paragraphs: [
      'The first question is not which platform to buy. It is how the process actually runs today, including the steps people skip, the loops where work goes back for correction and the cases that wait for days. For many processes a workshop with the people who do the work is enough to map this. For high-volume processes with good system data, process mining can rebuild the real flow from the event logs your systems already keep: each record’s timestamps show which steps happened, in what order and how long each took.',
      'Process mining is sold by the volume of data it analyses. In Microsoft’s case, as of December 2026, each Power Automate Premium licence adds process mining capacity to a shared pool for the tenant, up to a ceiling, after which a capacity add-on is needed. It is worth it when the process is large and the logs are clean. It is not worth it for a process that runs a few hundred times a month, where a whiteboard and an afternoon will tell you more. Either way, the map tells you which kind of tool the process needs.',
      'Mapping also keeps expectations honest. McKinsey estimated in June 2023 that generative AI and other technologies had the technical potential to automate activities taking 60 to 70 percent of employees’ time. That is a ceiling on what is technically possible, not a forecast of what any one business will achieve. The map shows what is realistic for yours.',
    ],
    points: [
      { title: 'Workshop Mapping', description: 'The people who run the process walk through it step by step, including exceptions and workarounds.' },
      { title: 'Process Mining', description: 'For large, logged processes, event data shows the real paths, loops and waiting times.' },
      { title: 'One Agreed Version', description: 'The map is agreed with the process owner before any tool is chosen or anything is built.' },
      { title: 'The Tool Follows', description: 'The kind of tool is chosen from the map: workflow platform, suite automation, orchestration or bots.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Know the Categories',
      heading: 'Six Kinds of Automation Software, and What Each Is For',
      accentWords: 3,
      paragraphs: [
        'Vendors use the same words for different things, so it helps to sort the market by what each kind of tool does. Integration platforms, which Gartner calls integration platform as a service (iPaaS), are cloud services for building, running and governing flows that connect applications and data. Zapier, Make and n8n sit in this group. Suite automation is the workflow engine built into software you already run, such as Power Automate in Microsoft 365, Google Workspace Studio and the workflow tools inside CRMs. Process orchestration tools, which Gartner groups as business process automation tools, are aimed at long processes with human tasks, approvals and service levels across departments.',
        'Three more kinds complete the picture. [Robotic process automation](/services/robotic-process-automation) uses bots that repeat screen steps in systems with no usable API. Process mining analyses event logs to show how a process really runs. Agent builders, such as Microsoft Copilot Studio and the agent tools in CRMs, let AI choose its own next steps within limits; our [AI agents for business](/products/ai-agents-platforms) pages cover them. Gartner’s word for combining several of these is hyperautomation, which it describes as a disciplined approach to finding and automating as many business and IT processes as possible with several technologies working together. The useful part of that idea is the discipline, not the volume.',
      ],
      points: [
        { title: 'Integration Platforms', description: 'Zapier, Make and n8n: flows between cloud apps and data, built visually or in code, billed by use.' },
        { title: 'Suite Automation', description: 'Power Automate, Google Workspace Studio and CRM workflows: automation inside software you already license.' },
        { title: 'Process Orchestration', description: 'Long, multi-team processes with human tasks, approvals, deadlines and a full audit trail.' },
        { title: 'Robotic Process Automation', description: 'Desktop bots for older systems that can only be operated through their screens.' },
        { title: 'Process Mining', description: 'Event-log analysis that shows the real paths, loops and delays in a process.' },
        { title: 'Agent Builders', description: 'AI that chooses its own next steps within set tools and limits, for open-ended tasks with review.' },
      ],
    },
    {
      eyebrow: 'Choosing Software by Process Type',
      heading: 'How to Choose the Right Tool for Each Process',
      accentWords: 3,
      paragraphs: [
        'We choose a tool per process, not per company, by asking a few questions in order. Where does the work already happen? If a process lives almost entirely inside Microsoft 365, Google Workspace or your CRM, its built-in automation is usually the cheapest and best-supported option, because it already has access, licences and users. How many systems does it cross? A process that moves data between several cloud apps suits an integration platform. Does it need human tasks, deadlines and escalations over days or weeks? Then it needs orchestration, either in a dedicated tool or carefully built on a workflow platform. Does a step depend on an old system with no API? That step may need a bot.',
        'Volume and data rules decide the rest. A small recurring job, such as a daily export or a reminder, is often best handled as [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) on whatever platform you already use. A high-volume flow with many steps per run can cost far less on a platform that bills per run rather than per step. A process handling sensitive personal data may need to run on your own servers, which points to self-hosted n8n. Our article with [n8n, Zapier and Make compared](/blog/n8n-vs-zapier-vs-make) goes through those three in detail.',
      ],
      points: [
        { title: 'Lives in One Suite', description: 'Use the suite’s own automation first: Power Automate, Workspace Studio or the CRM’s workflows.' },
        { title: 'Crosses Several Apps', description: 'Use an integration platform, chosen by volume, step count, data rules and who will maintain it.' },
        { title: 'Runs for Days With People', description: 'Use orchestration with human tasks, deadlines, escalations and a full audit trail.' },
        { title: 'Needs an Old System', description: 'Use an API where one exists; a desktop bot only where there is no other way in.' },
        { title: 'Small and Frequent', description: 'Automate the single task on the platform you already have, without a new tool.' },
        { title: 'Sensitive Data', description: 'Prefer tools that can run on your own servers or keep data in the region you need.' },
      ],
    },
    {
      eyebrow: 'How the Platforms Bill',
      heading: 'How Automation Platforms Charge for Runs and AI, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'Each platform counts usage differently, and the difference matters more than the plan price. [Zapier](/platforms/zapier-automation-services) counts tasks: each successful action step uses a task, while triggers, filters and paths do not, and since 15 June 2026 its AI steps use one, three or five tasks depending on the model tier. [Make](/platforms/make-automation-services) replaced operations with credits on 27 August 2025, and AI modules use credits that vary with the amount of text and the model. [n8n](/platforms/n8n-automation-services) counts executions, so a run is one execution however many steps it has, and it can also be self-hosted under its Sustainable Use License.',
        'Microsoft licenses Power Automate per user or per process. Microsoft is moving AI Builder from its own credits to Copilot Credits: AI Builder add-on and seeded credits reached end of life on 1 November 2026, with existing credits honoured to the end of each contract. Copilot Studio agents have been billed in Copilot Credits since 1 September 2025, bought as monthly capacity packs or on a pay-as-you-go meter. Google Workspace Studio, the successor to Google Workspace Flows, is included with Business and Enterprise Workspace plans. CRM platforms meter AI separately, for example in HubSpot Credits or Salesforce Flex Credits. Prices change often, so we do not quote them; during the audit we estimate each automation’s monthly runs and AI usage on your actual plans.',
      ],
      points: [
        { title: 'Zapier', description: 'Tasks per successful action; AI steps use one, three or five tasks by model tier since 15 June 2026.' },
        { title: 'Make', description: 'Credits since 27 August 2025; AI module credits vary with text volume and model.' },
        { title: 'n8n', description: 'Executions per workflow run, whatever the step count; self-hosting available under its licence.' },
        { title: 'Microsoft', description: 'Power Automate per user or per process; AI Builder moving to Copilot Credits from 1 November 2026; Copilot Credits for agents.' },
        { title: 'Google', description: 'Workspace Studio included with Business and Enterprise plans, as the successor to Workspace Flows.' },
        { title: 'CRMs', description: 'AI metered separately, for example HubSpot Credits or Salesforce Flex Credits.' },
      ],
    },
    {
      eyebrow: 'Governance',
      heading: 'Governance: Keeping Many Automations Under Control',
      accentWords: 2,
      paragraphs: [
        'One automation is a project. Fifty automations are a system, and they need the same care as any other system. We keep an inventory of every automation with its owner, the systems it touches, the data it handles and its expected monthly usage. Automations run under service accounts the business controls, never under one employee’s login. Changes are made in a test copy or a separate environment where the platform supports one, and the old version is kept until the new one has run cleanly. Platforms with data policies, such as Power Platform’s data loss prevention policies, are set so that business data cannot be sent to connectors you have not approved.',
        'AI adds two more controls: a usage cap per automation and a review of what the AI steps actually produce. It also adds a warning. Gartner predicted in June 2025 that over 40 percent of agentic AI projects will be cancelled by the end of 2027 because of rising costs, unclear business value or weak risk controls. In the EU, the AI Act has asked organisations that provide or use AI systems to look after their staff’s AI literacy since 2 February 2025; amendments in force from 27 July 2026 set the duty as taking measures to support the development of that literacy. These are reasons to govern automation from the start, which is the focus of our [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) work. Where you need a written AI policy first, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers it.',
      ],
      points: [
        { title: 'Inventory', description: 'Every automation listed with owner, systems, data handled, expected usage and last review date.' },
        { title: 'Service Accounts', description: 'Automations run under accounts the business controls, so nothing stops when someone leaves.' },
        { title: 'Safe Changes', description: 'Changes tested in a copy or separate environment, with the previous version kept until the new one is proven.' },
        { title: 'Data Policies', description: 'Connector and data rules set so business data only reaches approved tools.' },
        { title: 'Usage Caps', description: 'Limits and alerts on runs and AI usage for each automation, set before launch.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: One Quality Process, Two Tools, No New Platform',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 90-person specialist food manufacturer runs on Microsoft 365 and an older ERP system. Customer quality complaints arrive by email and phone. Customer service logs them in a spreadsheet, the quality team investigates, production checks the batch, and someone eventually replies to the customer. A sales demo has convinced one manager to buy a separate quality management platform, and another wants an AI agent to handle complaints.',
        'Mapping the process changes the plan. Almost every step happens inside Microsoft 365, which the company already licenses, so the process is built in Power Automate: a form and a shared mailbox feed one complaint list, an AI step reads each email and pulls out the product, batch code and complaint type for a person to confirm, the quality lead is assigned the case with a deadline, and the reply to the customer is drafted for a person to approve. The one gap is the ERP, which has no usable connector, so a small n8n workflow reads batch details through the ERP’s database export. Investigation reports are generated from a template with [document automation](/solutions/document-automation). No agent decides anything about a complaint.',
        'After launch, a weekly summary built with [reporting automation](/solutions/reporting-automation) shows open complaints by age and type, and the AI step’s corrections are reviewed each month. The separate platform was not bought, and both automations are in the inventory with an owner and a usage cap.',
      ],
      points: [
        { title: 'Starting Point', description: 'Complaints in a spreadsheet, investigations chased by email, and two competing software purchases on the table.' },
        { title: 'Tool Choice', description: 'Power Automate for the process already licensed; one small n8n workflow for the ERP with no connector.' },
        { title: 'Where AI Fits', description: 'Reading complaint emails into fields and drafting replies, both checked by a person.' },
        { title: 'What Stays Human', description: 'Investigation findings, corrective actions, refunds and every reply sent to a customer.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Workflow and Process Automation Is Not the Right Project',
      accentWords: 4,
      paragraphs: [
        'Some situations need something else first. If the process changes every month or people disagree on how it should run, automation will encode the disagreement; agree the process first. If the real problem is that your ERP, CRM or HR system no longer fits the business, a new system is the decision to make, and we do not select or implement those systems. If a process runs a few times a month, a checklist and a template are usually enough.',
        'We also do not resell software licences, run large ERP integration programmes or build automation that makes decisions about people or money without a person approving them. Where the audit turns up any of these, we say so and suggest the right kind of help.',
      ],
      points: [
        { title: 'Unsettled Process', description: 'Agree and document how the process should run before automating any of it.' },
        { title: 'Wrong Core System', description: 'Choosing or replacing an ERP, CRM or HR system comes first and is not our work.' },
        { title: 'Very Low Volume', description: 'A few runs a month rarely justify automation; a checklist usually does the job.' },
        { title: 'Outside Our Scope', description: 'Licence resale, large ERP integration programmes and unapproved automated decisions.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Helps',
    heading: 'Where This Approach Fits Best',
    items: [
      { title: 'Microsoft 365 or Google Workspace Businesses', description: 'Companies already paying for suite automation they have not used, before they buy anything new.' },
      { title: 'Teams With Tool Sprawl', description: 'Businesses with automations spread across several platforms and no single list or owner.' },
      { title: 'Growing Operations', description: 'Companies whose volume is rising faster than they want to hire for repetitive admin.' },
      { title: 'Multi-Team Processes', description: 'Processes that pass between sales, operations, finance and service, where hand-offs stall.' },
      { title: 'Businesses With Older Systems', description: 'Organisations with an ERP or line-of-business system that has limited or no API access.' },
      { title: 'Data-Sensitive Organisations', description: 'Teams that need automation to run on their own servers or keep data in a set region.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Platforms and Systems We Work With',
    paragraphs: [
      'We build on integration platforms such as n8n, Make and Zapier, on operational databases such as [Airtable](/platforms/airtable-automation-services), inside suite automation such as Power Automate and Google Workspace Studio, and inside CRM workflow tools such as [HubSpot](/platforms/hubspot-automation-services) and Salesforce. The AI layer can use models from OpenAI, Anthropic or Google, called from inside the workflow with limits on what they can do. Where no connector exists, we use each system’s API, webhooks or, as a last resort, a desktop bot.',
      'We do not promise integrations in advance. During the audit we check which of your systems can be connected, how and with what access, and the written quote states exactly what will be built. Where data needs to flow between systems at volume or into a data warehouse, our [data and integration](/services/data-and-integration) work covers it.',
    ],
    groups: [
      { label: 'Integration Platforms', items: ['n8n', 'Make', 'Zapier', 'Airtable'] },
      { label: 'Suite Automation', items: ['Power Automate', 'Google Workspace Studio', 'Copilot Studio'] },
      { label: 'CRMs', items: ['HubSpot', 'Salesforce', 'GoHighLevel'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Custom', items: ['APIs', 'Webhooks', 'Custom code', 'Desktop bots'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Work With Clickmasters on Workflow and Process Automation',
    intro:
      'We are not tied to one platform, and we do not sell licences, so our recommendation follows the process, not a commission.',
    items: [
      { title: 'Process Before Platform', description: 'We map how the work really runs before recommending any tool.' },
      { title: 'Use What You License', description: 'We check the automation you already pay for before suggesting anything new.' },
      { title: 'Platform-Neutral', description: 'We build on integration platforms, suite automation or code, whichever fits the process.' },
      { title: 'Honest About AI', description: 'AI is added where it reads or drafts, with checks, and not where a rule does the job exactly.' },
      { title: 'Governed From the Start', description: 'Inventory, owners, service accounts and usage caps are part of every build.' },
      { title: 'Yours to Keep', description: 'Workflows, accounts and documentation are handed over to you at the end of the project.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How a Workflow and Process Automation Project Runs',
    intro:
      'We start with one process, map it, choose the tool for it and prove it works before widening. If the first process needs a tool you already license, nothing new is bought. Each step below has a gate: you approve the map, the tool choice and the usage estimate before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'We review your processes and the automation your current licences already include, and agree where to start.' },
      { title: 'Process Map', description: 'Steps, owners, systems, exceptions and approvals are written down and agreed with the process owner.' },
      { title: 'Tool Choice', description: 'We recommend the kind of tool and platform for the process, with a monthly usage estimate.' },
      { title: 'Build', description: 'The automation is built in your accounts with checks, logs, alerts, usage limits and approval steps.' },
      { title: 'Test and Launch', description: 'Real past cases are run through every path, then the process goes live in stages with people watching.' },
      { title: 'Handover', description: 'You receive the automation, its inventory entry, the accounts and the documentation.' },
    ],
    note: 'Your written quote sets out the processes in scope, platforms, deliverables, estimated usage costs and timeline before any work begins.',
  },

  cta: {
    bandHeading: 'Find the right tool for your first process',
    heading: 'Automate Your Processes Without Adding Another Platform',
    description:
      'Book a free, no-obligation audit. We will map how one of your processes runs today, list the automation your current licences already include, recommend the right kind of tool and tell you plainly if automation is not the answer yet.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'Workflow & Process Automation',
    heading: 'Five Ways to Automate How Work Moves',
    intro:
      'Pick the level that matches your problem, from a single recurring task to governed automation across departments.',
    items: [
      {
        title: 'AI Workflow Automation Software',
        description: 'Multi-step workflows across your apps with triggers, branching, approvals, error handling and monitoring.',
        href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software',
      },
      {
        title: 'Business Process Automation Software',
        description: 'Whole processes automated end to end, standardized across teams and visible from start to finish.',
        href: '/products/ai-workflow-business-process-automation/business-process-automation-software',
      },
      {
        title: 'AI Task Automation',
        description: 'Single recurring tasks taken off individual and team to-do lists, one quick win at a time.',
        href: '/products/ai-workflow-business-process-automation/ai-task-automation',
      },
      {
        title: 'Intelligent Process Automation',
        description: 'AI combined with rules and RPA bots for processes that need judgment, with people reviewing the hard cases.',
        href: '/products/ai-workflow-business-process-automation/intelligent-process-automation',
      },
      {
        title: 'Enterprise Workflow Automation',
        description: 'Automation across departments with clear access, audit trails, documentation and controlled rollout.',
        href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation',
      },
    ],
  },

  faqHeading: 'AI Workflow and Business Process Automation: Common Questions',
  faqSideText: 'Not sure which tool fits your process? Book a free audit and we will map it with you.',
  faqs: [
    {
      question: 'What is AI workflow and business process automation?',
      answer:
        'It is the use of software to run the repeatable steps of your operations, from single workflows between apps to whole processes across teams, with AI added at the steps that involve reading text or documents. People keep the decisions that carry risk.',
    },
    {
      question: 'What is the difference between workflow automation and business process automation?',
      answer:
        'Workflow automation usually means one chain of steps between apps. Business process automation covers a complete process from start to finish, often joining several workflows, teams, approvals and systems, with a record of what happened.',
    },
    {
      question: 'What kinds of automation software are there?',
      answer:
        'Six broad kinds: integration platforms such as Zapier, Make and n8n; automation built into suites and CRMs, such as Power Automate and Google Workspace Studio; process orchestration tools for long multi-team processes; robotic process automation bots; process mining; and AI agent builders.',
    },
    {
      question: 'How do we choose the right automation tool?',
      answer:
        'Choose per process, not per company. Start with where the work already happens, then look at how many systems it crosses, whether it needs human tasks over days, whether an old system is involved, the volume and the data rules. The software you already license is often the best first option.',
    },
    {
      question: 'Do we need to buy a new automation platform?',
      answer:
        'Often not. Many businesses already pay for Power Automate, Google Workspace Studio or CRM workflows they barely use. In the audit we list what your current licences include before recommending anything new.',
    },
    {
      question: 'How do automation platforms charge for AI?',
      answer:
        'Differently. Zapier counts tasks and charges AI steps by model tier, Make uses credits, n8n counts executions, Microsoft uses Copilot Credits and CRMs have their own AI credits. We estimate each automation’s monthly usage on your plans before it is built and set limits.',
    },
    {
      question: 'Where should AI be used in a process?',
      answer:
        'At steps that involve reading or writing text: classifying emails, pulling details from documents and drafting replies or summaries. Exact work such as amounts, dates and routing should stay with fixed rules, and decisions about money or people stay with a person.',
    },
    {
      question: 'Should we use AI agents instead of workflows?',
      answer:
        'Usually not for processes that must run the same way every time. A fixed workflow with one or two AI steps is cheaper, easier to test and easier to explain. Agents suit open-ended tasks where a person checks the result.',
    },
    {
      question: 'What is process mining, and do we need it?',
      answer:
        'Process mining rebuilds how a process really runs from the event logs your systems keep. It is useful for large processes with clean system data. For smaller processes, a mapping workshop with the people who do the work is usually enough.',
    },
    {
      question: 'How do you keep many automations under control?',
      answer:
        'Every automation goes into an inventory with an owner, the systems and data it touches and its expected usage. Automations run under service accounts, changes are tested before release, data policies limit where data can go, and AI usage has caps and alerts.',
    },
    {
      question: 'Can you automate processes that involve older systems?',
      answer:
        'Often, yes. We use an API or a database export where one exists, and a monitored desktop bot only where the system can be operated no other way. What is possible is confirmed in the audit.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit. We map one process, list the automation your current licences include, recommend the right kind of tool with a usage estimate and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
