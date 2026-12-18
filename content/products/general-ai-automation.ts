// content/products/general-ai-automation.ts
// Copy + SEO for /products/general-ai-automation (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Category overview of AI automation across a whole business: where it fits department by department and
//   by company stage, how to pick the first process, the AI already included in office suites and CRMs, staff
//   use and policy, how to measure results, and which of the nine children fits. It routes to the other product
//   parents for each department. How we build, risk, security and cost drivers belong to /services/ai-automation.
// - Capabilities stated are the ones on the site: rules move data between systems, AI reads, sorts and drafts,
//   people approve anything that needs judgment; exceptions passed to a person with context; the published
//   six-step process; the free automation audit (no obligation); monitoring after launch is part of the process,
//   with scope and terms agreed per project.
// - Clickmasters is an agency, not a software vendor or reseller. The client owns the automations, accounts and
//   documentation and pays platform and AI usage costs directly.
// - No statistics, prices, testimonials, client names, certifications or guarantees about Clickmasters.
//   Third-party facts (surveys, vendor inclusion and billing basis, laws) are dated in the copy and sourced in
//   content/seo-content/products-general-ai-automation-seo/06. Vendor billing is stated as basis only, never price.
//
// Keyword ownership (content/seo-content/products-general-ai-automation-seo/05): this page owns "AI automation for
// business", "business AI automation", "AI automation for companies", "how to automate a business with AI",
// "AI automation by department", "where to start with AI automation" and "which processes to automate with AI".
// "AI automation agency" belongs to /, "AI automation services" to /services, "AI process automation services"
// to /services/ai-automation. The nine children own: AI automation for small business, AI automation tools,
// custom AI automation software, enterprise AI automation, AI-powered business software, intelligent business
// automation, AI integration services, end-to-end AI automation, AI process optimization.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks`; check them against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const GENERAL_AI_AUTOMATION_PATH = '/products/general-ai-automation';

export const generalAiAutomationSeo: HubSeo = {
  name: 'General AI Automation',
  path: GENERAL_AI_AUTOMATION_PATH,
  title: 'AI Automation for Business, Planned and Built | Clickmasters',
  description:
    'AI automation for business, mapped by department and company size: what to automate first, the AI you already pay for, and how to tell if it worked.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: GENERAL_AI_AUTOMATION_PATH },
  ],
};

export const generalAiAutomationKeywords = [
  'AI automation for business',
  'business AI automation',
  'AI automation for companies',
  'how to automate a business with AI',
  'AI automation by department',
  'AI automation examples for business',
  'where to start with AI automation',
  'which business processes to automate with AI',
  'AI use policy for staff',
  'measuring AI automation results',
];

// Contextual internal links used in the copy below (targets checked against content slugs, 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'What AI Automation for Business Means' },
  { anchor: 'choosing workflow and process automation software', href: '/products/ai-workflow-business-process-automation', section: 'What AI Automation for Business Means' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Where Rules, AI and People Each Fit' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'Where Rules, AI and People Each Fit' },
  { anchor: 'AI sales CRM', href: '/products/ai-sales-crm', section: 'Department by Department' },
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'Department by Department' },
  { anchor: 'AI marketing automation', href: '/products/ai-marketing-automation', section: 'Department by Department' },
  { anchor: 'AI HR and recruitment automation', href: '/products/ai-hr-recruitment', section: 'Department by Department' },
  { anchor: 'AI finance and accounting automation', href: '/products/ai-finance-accounting', section: 'Department by Department' },
  { anchor: 'AI e-commerce automation', href: '/products/ai-ecommerce-automation', section: 'Department by Department' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'Department by Department' },
  { anchor: 'AI agents and platforms', href: '/products/ai-agents-platforms', section: 'Department by Department' },
  { anchor: 'AI automation for small business', href: '/products/general-ai-automation/ai-automation-solutions', section: 'By Company Stage' },
  { anchor: 'AI automation tools', href: '/products/general-ai-automation/ai-automation-tools-for-businesses', section: 'By Company Stage' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'By Company Stage' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'Choosing the First Process' },
  { anchor: 'AI-powered business software', href: '/products/general-ai-automation/ai-powered-business-software', section: 'The AI You Already Pay For' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'The AI You Already Pay For' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'The AI You Already Pay For' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Staff, Shadow AI and Policy' },
  { anchor: 'industry-specific AI automation', href: '/products/industry-specific-ai-automation', section: 'Worked Example' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Technologies We Work With' },
  { anchor: 'end-to-end AI automation', href: '/products/general-ai-automation/end-to-end-ai-automation', section: 'How Implementation Works' },
] as const;

export const generalAiAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'General AI Automation',
    heading: 'AI Automation for Business, Mapped Team by Team',
    accentWords: 3,
    subheading:
      'Most businesses do not need a grand AI plan to start. They need to know where AI automation fits in their own departments, which process to automate first, what the software they already pay for can do, and how to tell whether it worked. Clickmasters maps that with you, then builds it inside your tools with people approving the decisions that matter.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/general-ai-automation/og.webp',
    imageAlt:
      'AI automation for business by Clickmasters: mapped department by department, starting with one process and the software you already pay for',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Lead follow-up', 'Support triage', 'Document reading', 'Approvals', 'Reporting', 'CRM updates'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What AI Automation for Business Means',
    paragraphs: [
      'AI automation for business is the use of software workflows combined with AI models to take repetitive work off people’s desks across a company: replying to enquiries, updating records, reading documents, chasing approvals and building reports. Fixed rules move data between systems and do anything that must be exact. AI reads, sorts and drafts where language is involved, such as an email, a form with free text or a PDF. People approve anything that needs judgment, and the workflow hands them the unusual cases with the context attached.',
      'This page is the map of how to automate a business with AI, one process at a time. It shows where AI automation fits in each department and at each company size, how to choose the first process, what the AI already included in your office software and CRM can do, how to keep staff use of AI safe, and how to measure whether an automation earned its place. It then points you to the page for your situation. If you want to know how we build, test and secure an automation and what drives its running cost, see our [AI process automation services](/services/ai-automation). If you are comparing platforms, our guide to [choosing workflow and process automation software](/products/ai-workflow-business-process-automation) covers the kinds of tool and how each bills.',
      'We are an automation agency, not a software vendor. We do not sell a platform or resell licences. We build inside the tools and accounts you already use, and the automations, accounts and documentation belong to you.',
    ],
    problems: [
      'Leads wait for a reply because nobody is free.',
      'Staff copy the same details between a form, a spreadsheet and a CRM.',
      'Weekly reports take hours to assemble by hand.',
      'Staff paste company data into personal AI chat accounts because nothing better is set up.',
      'Several departments want AI, and nobody knows where to start.',
    ],
  },

  explainer: {
    eyebrow: 'Know the Difference',
    heading: 'Automation, AI Automation and the Gap Most Businesses Are In',
    paragraphs: [
      'Traditional automation follows fixed rules: when a form arrives, copy the fields into the CRM. AI automation adds steps that understand text, so the workflow can also read a free-form email, decide what it is about and prepare a reply for a person to check. Most useful systems combine both, with rules doing the exact work and AI doing the reading.',
      'Many businesses sit in a gap between the two. Individual staff already use AI chat tools: in Microsoft and LinkedIn’s 2024 Work Trend Index, published in May 2024, 75 percent of knowledge workers said they used AI at work, and 78 percent of those users brought their own tools. But far fewer businesses have built AI into how work flows. The US Census Bureau’s Business Trends and Outlook Survey found that 19.8 percent of US businesses used AI in any business function in the two weeks to 3 May 2026. It also found that use grew among firms with at least 20 employees but did not change significantly among smaller ones. Closing that gap means moving AI from one person’s chat window into a process the business owns, checks and can measure.',
    ],
    points: [
      { title: 'Rule-Based Automation', description: 'Handles structured data and fixed steps: syncing records, routing by a field, reminders.' },
      { title: 'AI Steps', description: 'Handle emails, documents, notes and messages: classifying, extracting, summarising and drafting.' },
      { title: 'Personal AI Use', description: 'Staff using chat tools on their own; helpful, but unmanaged, unmeasured and outside any process.' },
      { title: 'Process Automation', description: 'AI built into a workflow the business owns, with checks, approvals, logs and a named owner.' },
    ],
  },

  features: {
    eyebrow: 'Starting Points',
    heading: 'What Businesses Usually Automate First',
    intro:
      'A useful rule of thumb: if a task is repetitive, happens often and follows rules you could write down, it is a good candidate. These are the common starting points across departments. Every example is scoped per project, and the section on choosing the first process below explains how to pick between them.',
    items: [
      { title: 'Lead Capture and Follow-Up', description: 'Enquiries logged, sorted and answered with a drafted reply and a booking link.' },
      { title: 'CRM and Database Updates', description: 'Records kept current across your CRM, spreadsheets and databases without retyping.' },
      { title: 'Customer Enquiries', description: 'Support emails and tickets read, tagged by topic and urgency, and routed to the right person.' },
      { title: 'Appointment Scheduling', description: 'Bookings, confirmations and reminders handled without back-and-forth emails.' },
      { title: 'Document Reading', description: 'Invoices, forms and contracts read and their details moved into the right system for checking.' },
      { title: 'Approvals', description: 'Requests routed to the right approver with the context attached and reminders when they stall.' },
      { title: 'Onboarding Steps', description: 'New customers, suppliers or staff taken through the same checklist every time.' },
      { title: 'Reporting', description: 'Weekly and monthly reports built from live data, with AI drafting the commentary for review.' },
      { title: 'Proposal and Content Drafts', description: 'First drafts of proposals, summaries and updates prepared for a person to edit.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Workflow, Start to Finish',
    intro:
      'Here is a simple inbound enquiry workflow, the kind many businesses start with. If anything looks unusual, such as an unclear request or a missing field, the workflow passes it to a person with the context attached.',
    steps: [
      { title: 'Form Submitted', description: 'A prospect fills in the contact form on your website or sends an email to your enquiries address.' },
      { title: 'CRM Updated', description: 'The automation creates or updates the contact in your CRM and checks for duplicates.' },
      { title: 'AI Reads the Message', description: 'An AI step reads the message, tags the service requested and flags urgency, and says when it is unsure.' },
      { title: 'Reply Drafted', description: 'The AI drafts a reply from your approved wording and adds a booking link.' },
      { title: 'Team Member Approves', description: 'A team member reviews the draft in email, Slack or Teams and approves or edits it.' },
      { title: 'Reply Sent and Logged', description: 'The reply goes out, the CRM is updated, a follow-up reminder is set and the run is logged.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What AI Automation Changes for Your Team',
    intro:
      'The aim is to take the repetitive part of the work off people’s desks, while a person still approves wherever a decision needs judgment.',
    items: [
      { title: 'Leads Answered Sooner', description: 'Enquiries get a drafted reply and a booking link without waiting for someone to be free.' },
      { title: 'Less Retyping', description: 'Details move between forms, spreadsheets and the CRM without being copied by hand.' },
      { title: 'Reports Without the Assembly', description: 'Regular reports are compiled on a schedule instead of pieced together each time.' },
      { title: 'Approvals That Move', description: 'Requests reach the right person with the context they need, and nothing waits unseen.' },
      { title: 'AI Use Brought Into the Open', description: 'AI runs inside processes the business owns and checks, instead of in personal accounts.' },
      { title: 'Results You Can Measure', description: 'Each automation has a baseline and a few measures, so you know whether it earned its place.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'People in Control',
    heading: 'Where Rules, AI and People Each Fit',
    paragraphs: [
      'We use the same split in every department. Rules handle anything that must be exact: amounts, dates, routing by a field, updates to a system of record. AI handles reading and drafting: understanding an email, pulling the details out of a document, summarising a long thread or preparing a reply. People decide anything that commits money, speaks for the business in a way that matters or affects a person’s job, credit, health or rights. Where a process mixes predictable steps with judgment and exceptions, that split is what we call [intelligent business automation](/products/general-ai-automation/intelligent-business-automation).',
      'Autonomous AI agents, which choose their own next steps, are a different tool. They suit open-ended tasks with a person checking the result, not processes that must run the same way every time. Our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) explains the difference. Approval points are agreed during strategy and mapping, before anything is built, and you approve the plan before development starts.',
    ],
    aiDoes: [
      'Reads free-form emails, documents and messages',
      'Tags requests by topic and flags urgency',
      'Drafts replies and summaries from approved wording',
      'Pulls details out of documents into fields',
      'Says when it is unsure, and passes the case to a person',
    ],
    peopleDo: [
      'Set the rules, limits and approval points',
      'Review and approve drafts that go to customers',
      'Decide anything about money or people',
      'Handle the exceptions the workflow escalates',
      'Review results and decide what changes',
    ],
  },

  spotlight: {
    eyebrow: 'Department by Department',
    heading: 'Where AI Automation Fits in Each Department',
    paragraphs: [
      'These AI automation examples for business teams start from one pattern. Every department has the same three kinds of repetitive work: something arrives, someone reads it and moves the details, and someone chases or reports on it. What changes is the system it lives in and the decisions that must stay with people. In sales, automation logs and answers enquiries, keeps the CRM current and drafts follow-ups; our [AI sales CRM](/products/ai-sales-crm) page covers it. In service, it sorts tickets, drafts answers from your help content and hands over to a person at the right moment, as described on the [AI customer support](/products/ai-customer-support) page. In marketing, it drafts, sorts and reports on your existing platforms; see [AI marketing automation](/products/ai-marketing-automation).',
      'In HR, it handles scheduling, document collection and onboarding admin, while people make every decision about candidates; see [AI HR and recruitment automation](/products/ai-hr-recruitment). In finance, it captures invoices and receipts, suggests coding and matches payments, with approvals and payments kept with your team; see [AI finance and accounting automation](/products/ai-finance-accounting). Online retailers automate order, returns and catalogue work with [AI e-commerce automation](/products/ai-ecommerce-automation). Across all of them, reading documents at volume is covered by [AI document and data intelligence](/products/ai-document-data-intelligence), and assistants that act on your systems under limits by [AI agents and platforms](/products/ai-agents-platforms).',
    ],
    points: [
      { title: 'Sales', description: 'Enquiry logging and replies, CRM updates, meeting notes and follow-up drafts; pricing and commitments stay human.' },
      { title: 'Customer Service', description: 'Ticket sorting, suggested answers and summaries; refunds, complaints and exceptions stay human.' },
      { title: 'Marketing', description: 'Drafts, audience sorting and reports on your platforms; claims and anything published are approved by a person.' },
      { title: 'HR and Recruitment', description: 'Scheduling, documents and onboarding admin; every decision about a candidate or employee stays human.' },
      { title: 'Finance', description: 'Invoice and receipt capture, suggested coding and matching; approvals and payments stay human.' },
      { title: 'Operations', description: 'Approvals, orders, documents and reports moving between systems; exceptions go to a named owner.' },
    ],
  },

  extras: [
    {
      eyebrow: 'By Company Stage',
      heading: 'AI Automation at Each Stage of a Company',
      accentWords: 3,
      paragraphs: [
        'The right first project depends less on your industry than on your size. In an owner-led business of up to about 20 people, the owner or one office manager is usually the bottleneck, so the first automation should free that person’s time on something that happens every day, such as enquiry follow-up or booking. It should run on tools the business already has, and be simple enough to explain in a sentence. That is the focus of our [AI automation for small business](/products/general-ai-automation/ai-automation-solutions) page.',
        'A growing company of roughly 20 to 250 people usually has a CRM, an accounting system and a few departments that pass work between them. The gains come from joining those hand-offs, and the main choice is which platform to build on; our page on [AI automation tools](/products/general-ai-automation/ai-automation-tools-for-businesses) compares the options without favouring one. Larger organisations with many departments have a different problem: deciding which automations to fund, giving each one an owner, controlling access, logging activity and passing security review. That is the subject of our [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions) page. The Census survey above suggests where adoption actually is: it reported that 37 percent of US firms with at least 250 employees used AI in the same period.',
      ],
      points: [
        { title: 'Owner-Led (Up to About 20)', description: 'One daily task that frees the bottleneck person, built on tools you already have.' },
        { title: 'Growing (About 20 to 250)', description: 'Joining the hand-offs between departments, on a platform chosen for your volume and data.' },
        { title: 'Multi-Department (250+)', description: 'Choosing what to fund, owners for every automation, access control, logs and security review.' },
        { title: 'Same Principles Throughout', description: 'Rules for exact work, AI for reading and drafting, people for decisions, at every size.' },
      ],
    },
    {
      eyebrow: 'Choosing the First Process',
      heading: 'Five Questions for Choosing the First Process to Automate',
      accentWords: 3,
      paragraphs: [
        'Where to start with AI automation matters, because the first automation sets the tone for everything after it, so it should be a process that is likely to work and easy to judge. To decide which business processes to automate with AI, we ask five questions about each candidate. How often does it happen? A task done twenty times a day repays automation far sooner than one done twice a month. Can the rules be written down? If two people would handle the same case differently, agree the process first. What does the input look like? Structured data needs only rules; emails and documents need an AI step with a check. What does a mistake cost? A wrong tag on an enquiry is cheap to fix; a wrong payment is not, so costly steps need an approval. And what data does it touch? Personal, financial or health data changes where it can run and who can see it.',
        'A process that scores well on all five is a good first project. One that scores badly on the second question needs mapping and simplifying before anything is built, because automating a broken process only makes the problems run faster. That mapping work is described on our [AI process optimization](/products/general-ai-automation/ai-process-optimization) page.',
      ],
      points: [
        { title: 'Frequency', description: 'Daily or weekly tasks first; rare tasks rarely repay the build.' },
        { title: 'Written Rules', description: 'If the team cannot agree how a case is handled, agree that before automating.' },
        { title: 'Input Type', description: 'Structured data needs rules; emails and documents need an AI step with a check.' },
        { title: 'Cost of a Mistake', description: 'Low-cost steps can run straight through; costly steps wait for a person.' },
        { title: 'Data Sensitivity', description: 'Personal, financial and health data decide where the automation runs and who sees it.' },
      ],
    },
    {
      eyebrow: 'The AI You Already Pay For',
      heading: 'The AI Already Included in Your Software, and When to Build',
      accentWords: 4,
      paragraphs: [
        'Before building anything, it is worth knowing what your existing licences already include. As of December 2026, Microsoft includes Copilot Chat with eligible Microsoft 365 work subscriptions, along with agents that use only web data or instructions; agents that work with your organisation’s own data are pay-as-you-go. Google made Gemini part of its Workspace Business and Enterprise plans in January 2025 and stopped selling it as a separate add-on, with the features available varying by edition. CRMs meter their AI separately, for example in HubSpot Credits or Salesforce Flex Credits. For many teams, setting these up properly, with a policy on what data may be used, is the cheapest first step.',
        'Built-in AI helps one person with one document or conversation at a time. It does not, on its own, move work between your systems, apply your approval rules or keep a record of what happened. That is where automation comes in. Sometimes the answer is to add summaries, drafting or search inside the apps your team already uses, as described on our [AI-powered business software](/products/general-ai-automation/ai-powered-business-software) page. Sometimes a model must be connected to your CRM, ERP or document store with proper authentication, data mapping and cost limits, which is the work of our [AI integration services](/products/general-ai-automation/ai-integration-services). And where no platform fits, because a system has no integration or the logic is too complex, we build [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software).',
      ],
      points: [
        { title: 'Microsoft 365', description: 'Copilot Chat included with eligible work plans; agents using your own data are pay-as-you-go.' },
        { title: 'Google Workspace', description: 'Gemini included in Business and Enterprise plans since January 2025; app features vary by edition.' },
        { title: 'CRMs', description: 'AI metered separately, for example HubSpot Credits or Salesforce Flex Credits.' },
        { title: 'When to Build', description: 'When work must move between systems, follow your rules, wait for approvals and be logged.' },
      ],
    },
    {
      eyebrow: 'Staff, Shadow AI and Policy',
      heading: 'Staff Use of AI: Policy, Training and Data',
      accentWords: 3,
      paragraphs: [
        'When staff bring their own AI tools, company data goes with them: customer emails pasted into a personal chat account, a contract uploaded for a summary, a spreadsheet of salaries sent for analysis. In the same 2024 Work Trend Index, only 39 percent of people using AI at work said their company had given them AI training. A short written policy fixes most of this. It says which AI tools are approved, which data may and may not be used with them, when a person must check the output, and who to ask. Approved tools with business accounts usually come with better data terms than personal ones, which is one more reason to use the AI you already license.',
        'Rules point the same way. In the EU, the AI Act has asked organisations that provide or use AI systems to look after their staff’s AI literacy since 2 February 2025, and amendments in force from 27 July 2026 set that duty as taking measures to support the development of AI literacy. The GDPR gives people the right not to be subject to decisions based solely on automated processing that have legal or similarly significant effects, with limited exceptions, which is one reason decisions about people stay with people in everything we build. Automations that read outside content also need guarding against prompt injection, where text in an email or document tries to give the AI instructions; the OWASP Top 10 for LLM applications ranks it first. Where you need the policy written before anything is built, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers it.',
      ],
      points: [
        { title: 'Approved Tools', description: 'A short list of AI tools staff may use, on business accounts rather than personal ones.' },
        { title: 'Data Rules', description: 'What may never be pasted into AI tools: personal, financial, health and confidential client data.' },
        { title: 'Human Check', description: 'When output must be read by a person before it is sent, published or acted on.' },
        { title: 'Training', description: 'Short, practical guidance for each team on the tools and rules that apply to them.' },
        { title: 'Guarded Inputs', description: 'Automations that read outside content treat it as data, never as instructions.' },
      ],
    },
    {
      eyebrow: 'Measuring Results',
      heading: 'How to Tell Whether an AI Automation Is Working',
      accentWords: 3,
      paragraphs: [
        'An automation should earn its place, and the only way to know is to measure it against how the work ran before. So before anything is built, we write down a baseline for the process: how many items arrive, how long each takes from arrival to done, how much staff time goes on it, and how often something has to be redone. After launch, the same measures are compared, alongside two that are specific to AI: how often a person corrects or rejects what the AI produced, and what the platform and AI usage cost each month.',
        'Measurement matters more because AI projects are easy to start and hard to judge. Usage costs grow quietly, and a pilot that impressed in a demo can keep running long after anyone has checked whether it helps. The defence is simple: start small, measure against a baseline, set usage limits before launch and be willing to switch off an automation that is not paying its way. A high correction rate is useful information, too; it usually means the rules or the inputs need work, not that the team should check less.',
      ],
      points: [
        { title: 'Baseline First', description: 'Volume, time per item, staff time and rework rate recorded before the build.' },
        { title: 'Cycle Time', description: 'How long an item takes from arrival to done, before and after.' },
        { title: 'Correction Rate', description: 'How often a person edits or rejects AI output; a falling rate means the AI step is settling in.' },
        { title: 'Exception Rate', description: 'How many items the workflow escalates to a person, and why.' },
        { title: 'Running Cost', description: 'Monthly platform and AI usage against the estimate, with limits and alerts set before launch.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: Three Automations, One Year, One Business',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 60-person equipment hire company runs Microsoft 365, HubSpot and a hire management system. Enquiries arrive by web form, email and phone; quotes are written by hand; damage reports come back from site as photos and notes; and the directors get a weekly spreadsheet that takes the office manager most of Monday. Several staff also paste customer emails into personal AI chat accounts to help with replies.',
        'The audit puts three things in order. First, a policy: Copilot Chat, already included in the company’s Microsoft 365 plan, becomes the approved tool, and customer data stays out of personal accounts. Second, the first automation is enquiry handling, because it happens dozens of times a day and the rules are clear: each enquiry is logged in HubSpot, an AI step reads it and pulls out the equipment, dates and site, a draft quote is prepared from the price list for a person to check, and the reply goes out after approval. A baseline of response time and quote turnaround is recorded first. Third, once that is stable, damage reports are read into the hire system for the depot manager to confirm, and the Monday report is built from live data with AI drafting the commentary.',
        'Each automation has an owner, a usage limit and a monthly review of corrections and cost. Decisions about damage charges, credit terms and pricing exceptions stay with people. If your sector has its own rules and systems, our [industry-specific AI automation](/products/industry-specific-ai-automation) pages show how the same approach applies there.',
      ],
      points: [
        { title: 'Starting Point', description: 'Hand-written quotes, a manual weekly report and staff using personal AI accounts.' },
        { title: 'Order of Work', description: 'Policy first, then enquiry handling, then damage reports and the weekly report.' },
        { title: 'Where AI Fits', description: 'Reading enquiries and damage notes, and drafting quotes and report commentary for review.' },
        { title: 'What Stays Human', description: 'Prices, damage charges, credit terms and every quote before it is sent.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Automation Is Not the Right Project Yet',
      accentWords: 4,
      paragraphs: [
        'Some situations need something else first. If the process changes every month or nobody agrees how it should run, automation will copy the disagreement; agree the process first. If a task happens a few times a month, a checklist or a template is usually enough. If the real problem is that a core system, such as your CRM, ERP or accounting package, no longer fits the business, choosing a new one comes first, and we do not select or implement those systems. And if the hope is that AI will make decisions about customers, staff or money on its own, we will not build that.',
        'We also do not resell software licences, train AI models from scratch or give legal advice. Where the audit turns up any of these needs, we say so and suggest the right kind of help.',
      ],
      points: [
        { title: 'Unsettled Process', description: 'Agree and document how the work should run before automating any of it.' },
        { title: 'Very Low Volume', description: 'A few runs a month rarely justify automation; a checklist usually does the job.' },
        { title: 'Wrong Core System', description: 'Choosing or replacing a CRM, ERP or accounting system comes first and is not our work.' },
        { title: 'Unsupervised Decisions', description: 'AI deciding about customers, staff or money without a person approving is not something we build.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Automation for Business Is For',
    items: [
      { title: 'Business Owners', description: 'Owners who are the bottleneck and want one repetitive task taken off their desk first.' },
      { title: 'Operations Leaders', description: 'Leaders whose teams copy details between systems and chase approvals across departments.' },
      { title: 'Department Heads', description: 'Sales, service, marketing, HR and finance leads who want to know what fits their team.' },
      { title: 'IT and Data Leads', description: 'People who need AI use brought into approved tools, with access, logging and data rules.' },
      { title: 'Finance and Back-Office Teams', description: 'Teams processing documents and invoices and assembling regular reports by hand.' },
      { title: 'Multi-Department Organisations', description: 'Larger companies deciding which automations to fund and how to govern them.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies We Work With',
    paragraphs: [
      'We build on automation platforms such as Zapier, Make and n8n, inside Microsoft 365 and Google Workspace, and on CRMs including HubSpot, Salesforce, Zoho, Pipedrive and GoHighLevel. AI steps can use models from OpenAI, Anthropic, Google or open-source providers, with limits on what they can do. Connections run through REST APIs, webhooks and MCP connectors, with data in Airtable, SQL databases or cloud data platforms on AWS, Azure or GCP.',
      'Other systems are connected where they offer an API or integration, confirmed during discovery rather than promised up front. Where data needs to move between many systems at volume or into a data warehouse, our [data and integration](/services/data-and-integration) work covers it.',
    ],
    groups: [
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Office Suites', items: ['Microsoft 365', 'Google Workspace'] },
      { label: 'CRMs', items: ['HubSpot', 'Salesforce', 'Zoho', 'Pipedrive', 'GoHighLevel'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
      { label: 'Connections', items: ['REST APIs', 'Webhooks', 'MCP connectors'] },
      { label: 'Data and Cloud', items: ['Airtable', 'SQL databases', 'AWS', 'Azure', 'GCP'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Work With Clickmasters',
    intro:
      'We are not tied to one platform and we do not sell licences, so our recommendation follows your process, not a commission.',
    items: [
      { title: 'Map Before Build', description: 'We look across your departments and pick the first process with you before building anything.' },
      { title: 'What You Own First', description: 'We check what your current licences already include before suggesting anything new.' },
      { title: 'People Stay in Control', description: 'A person approves wherever a decision needs judgment, and exceptions arrive with context.' },
      { title: 'Measured, Not Assumed', description: 'Each automation gets a baseline and a few measures, so results are visible.' },
      { title: 'We Build in Your Tools', description: 'No new platform for your team to adopt; workflows run in your accounts.' },
      { title: 'You Own What We Build', description: 'Automations, accounts and documentation are yours, and you pay usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How Implementation Works',
    intro:
      'Every project follows the same six published steps, and you approve the plan before anything is built. If you would rather have one team run every stage, from the audit to monitoring after launch, that is how our [end-to-end AI automation](/products/general-ai-automation/end-to-end-ai-automation) work is set up.',
    steps: [
      { title: 'Discovery', description: 'We review your processes, tools, current AI use and pain points across the departments in scope.' },
      { title: 'Strategy and Mapping', description: 'We choose the first process, record its baseline and map triggers, actions, integrations and approval points.' },
      { title: 'Development', description: 'We build the workflows, AI steps and connections in your accounts, with usage limits.' },
      { title: 'Testing', description: 'We test with real past cases, including edge cases and failure scenarios.' },
      { title: 'Deployment', description: 'The system goes live in your environment, with documentation and access handed over.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'Not sure where to start? The free automation audit reviews your processes and tells you what is worth automating first, and what is not.',
  },

  cta: {
    bandHeading: 'Find the workflow worth building first',
    heading: 'Start With a Free Automation Audit',
    description:
      'Your first workflow is hiding in how work moves through your business today. Book a free, no-obligation audit to see where AI automation fits in each team, what your current software already includes, and what to build first.',
    primary: { text: 'Request Your Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'Explore the Range',
    heading: 'General AI Automation Pages',
    intro: 'Each page covers a different situation. Pick the one that sounds most like yours.',
    items: [
      { title: 'AI Automation Solutions', description: 'For small and growing teams: one high-value workflow that clearly frees up time.', href: '/products/general-ai-automation/ai-automation-solutions' },
      { title: 'AI Automation Tools for Businesses', description: 'A vendor-neutral guide to Zapier, Make, n8n and CRM workflows.', href: '/products/general-ai-automation/ai-automation-tools-for-businesses' },
      { title: 'Custom AI Automation Software', description: 'Tailored builds when off-the-shelf tools fall short.', href: '/products/general-ai-automation/custom-ai-automation-software' },
      { title: 'Enterprise AI Automation Solutions', description: 'Governance, access control and logging for larger organisations.', href: '/products/general-ai-automation/enterprise-ai-automation-solutions' },
      { title: 'AI-Powered Business Software', description: 'Summaries, drafting and search added to the apps you already use.', href: '/products/general-ai-automation/ai-powered-business-software' },
      { title: 'Intelligent Business Automation', description: 'Rules, AI and people splitting messy work, with escalation built in.', href: '/products/general-ai-automation/intelligent-business-automation' },
      { title: 'AI Integration Services', description: 'Connecting AI models to your CRM, ERP, databases and documents.', href: '/products/general-ai-automation/ai-integration-services' },
      { title: 'End-to-End AI Automation', description: 'One team for every stage from audit to launch.', href: '/products/general-ai-automation/end-to-end-ai-automation' },
      { title: 'AI Process Optimization', description: 'Mapping and simplifying a process before anything is built.', href: '/products/general-ai-automation/ai-process-optimization' },
    ],
  },

  faqHeading: 'AI Automation for Business: Common Questions',
  faqSideText: 'Not sure which starting point fits your business? Book a free automation audit and we will work it out with you.',
  faqs: [
    {
      question: 'What is AI automation for business?',
      answer:
        'It combines software workflows with AI models to handle repetitive work such as enquiries, data entry, document handling, approvals and reporting. Rules move data between systems, AI reads and drafts, and people approve decisions that need judgment.',
    },
    {
      question: 'What is the difference between automation and AI automation?',
      answer:
        'Automation follows fixed if-then rules on structured data. AI automation adds steps that can read and interpret text, such as emails and documents, so the workflow can classify, extract, summarise or draft. Most practical systems use both.',
    },
    {
      question: 'What should a business automate first?',
      answer:
        'A task that happens often, follows rules you can write down, has a low cost if something goes wrong and touches data you are comfortable automating. Enquiry follow-up, data entry between systems and appointment reminders are common first choices.',
    },
    {
      question: 'Which departments benefit most from AI automation?',
      answer:
        'Any department with a steady flow of emails, forms or documents: sales, customer service, finance and operations usually have the most. Marketing and HR benefit too, with decisions about content and people kept with a person.',
    },
    {
      question: 'We already have Copilot or Gemini. Do we still need automation?',
      answer:
        'Possibly not for everything. Built-in assistants help one person at a time. Automation is needed when work must move between systems, follow your approval rules and be logged. We check what your licences include before recommending a build.',
    },
    {
      question: 'Is AI automation only for large companies?',
      answer:
        'No. Small businesses often gain the most from one well-chosen workflow that frees the owner’s time. Larger organisations need more governance, such as owners, access control and logging, but the approach is the same.',
    },
    {
      question: 'Do I need custom software or off-the-shelf tools?',
      answer:
        'Most businesses start with off-the-shelf platforms such as Zapier, Make, n8n, Power Automate or their CRM’s own workflows. Custom components make sense when a system has no integration, the logic is too complex for no-code tools, or data must stay in your own environment.',
    },
    {
      question: 'How do we stop staff putting company data into AI tools?',
      answer:
        'Approve a small set of AI tools on business accounts, write down which data may never be used with them, train each team briefly and build AI into the processes where it is needed, so there is less reason to use personal accounts.',
    },
    {
      question: 'How do we know if an automation is working?',
      answer:
        'Record a baseline before it is built: volume, time per item, staff time and rework. After launch, compare the same measures and add two for AI: how often people correct its output and what it costs to run each month.',
    },
    {
      question: 'Does a person stay in control of AI decisions?',
      answer:
        'Yes. A person approves wherever a decision needs judgment, and the workflow passes exceptions to a team member with the relevant context. Approval points are agreed during strategy and mapping, before anything is built.',
    },
    {
      question: 'Who owns the automations you build?',
      answer:
        'You do. The automations, accounts and documentation belong to your business, and you pay platform and AI usage costs directly to the providers.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free automation audit. We review your processes and current software, agree the first process to automate and send a written proposal covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
