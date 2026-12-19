// content/products/general-ai-automation/ai-automation-solutions.ts
// Copy + SEO for /products/general-ai-automation/ai-automation-solutions.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-automation-solutions-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI automation for small business" (the URL slug cannot change, so the slug check in the
//   strict scorer stays failed). Do NOT target "AI automation for business" (parent), "AI automation tools for
//   business" (tools child), "enterprise AI automation" or "end-to-end AI automation"; link to them instead.
// - Angle: owner-led and small teams (roughly 1 to 50 people) starting with ONE workflow, after checking what the
//   tools they already pay for include. Costs are explained by category (platform plan, AI usage, upgrades,
//   build, upkeep) with third-party plan limits only; NO Clickmasters prices or cost figures. Do not quote
//   third-party dollar prices (several are promotional and change often).
// - The owner or a team member approves anything that matters; the approval step is the client's choice and can be
//   relaxed for routine acknowledgements only if the client decides to.
// - Third-party facts (Zapier, Make and n8n plan limits; HubSpot workflows tiers, Breeze Assistant, credits;
//   Google Workspace Gemini and booking pages; Microsoft Copilot Chat; Shopify Flow; QuickBooks AI by plan; Xero
//   JAX; WhatsApp Business app; Twilio A2P 10DLC) and rules/data (US Census BTOS May 2026, ONS AI article July
//   2026, FCC 24-17, FCC on texts as calls, 11th Circuit one-to-one consent ruling and FCC DA 25-621, FTC reviews
//   rule 16 CFR 465 and Q&A, FTC CAN-SPAM guide, PECR reg. 22, Data (Use and Access) Act 2025 notes and SI 2026/82,
//   EU AI Act Art. 50 and 113) were opened on 9 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts. Not used: Moffatt v Air Canada (could not be opened), SBA AI page (now calls AI
//   "Super Intelligence"), OECD 2026 release, every "x% of leads buy from the first responder" statistic.
//   Re-check plan limits before 1 March 2027.
// - No statistics about Clickmasters, testimonials, client names, "leading/best/affordable" claims, guarantees or
//   ongoing-support promises beyond "monitoring and improvement after launch is part of our process; scope and
//   terms are agreed per project". The worked example is labelled as an illustration. The client owns the
//   automations, accounts and documentation and pays platform and AI usage costs directly.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_AUTOMATION_SOLUTIONS_PATH = '/products/general-ai-automation/ai-automation-solutions';

export const aiAutomationSolutionsSeo: HubSeo = {
  name: 'AI Automation Solutions',
  path: AI_AUTOMATION_SOLUTIONS_PATH,
  title: 'AI Automation for Small Business Teams | Clickmasters',
  description:
    'AI automation for small business: check what your tools already include, start with one workflow, see what it costs, and approve the steps that matter.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'AI Automation Solutions', path: AI_AUTOMATION_SOLUTIONS_PATH },
  ],
};

export const aiAutomationSolutionsKeywords = [
  'AI automation for small business',
  'small business AI automation',
  'AI automation solutions for small business',
  'AI automation agency for small business',
  'automate small business tasks',
  'AI lead follow-up',
  'missed call text back',
  'AI receptionist for small business',
  'automated appointment booking',
  'automate invoice reminders',
  'CRM automation for small business',
  'AI automation cost',
  'first AI automation project',
  'AI customer service for small business',
  'small business workflow automation',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What AI Automation for Small Business Looks Like' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'What AI Automation for Small Business Looks Like' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Check What Your Tools Already Include' },
  { anchor: 'AI e-commerce automation', href: '/products/ai-ecommerce-automation', section: 'Check What Your Tools Already Include' },
  { anchor: 'lead generation automation', href: '/solutions/lead-generation-automation', section: 'What Small Businesses Automate First' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'What Small Businesses Automate First' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'What Small Businesses Automate First' },
  { anchor: 'compare every solution by business function', href: '/solutions', section: 'What Small Businesses Automate First' },
  { anchor: 'AI automation tools for business', href: '/products/general-ai-automation/ai-automation-tools-for-businesses', section: 'What AI Automation Costs a Small Business' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'What AI Automation Costs a Small Business' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'What AI Automation Costs a Small Business' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'What AI Automation Costs a Small Business' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'What AI Automation Costs a Small Business' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Leads, Missed Calls and the AI Receptionist' },
  { anchor: 'AI receptionist case study', href: '/case-studies/ai-receptionist-lead-response-automation', section: 'Leads, Missed Calls and the AI Receptionist' },
  { anchor: 'GoHighLevel', href: '/platforms/gohighlevel-automation-services', section: 'Leads, Missed Calls and the AI Receptionist' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Customer Messages, Reviews and the Rules' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Customer Messages, Reviews and the Rules' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Example: A Six-Person Plumbing Business' },
  { anchor: 'AI workflow automation service', href: '/services/ai-workflow-automation', section: 'How We Get Your First Automation Live' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Get Your First Automation Live' },
] as const;

export const aiAutomationSolutions: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Automation Solutions',
    heading: 'AI Automation for Small Business, Starting With One Workflow',
    accentWords: 3,
    subheading:
      'In a small business, the same few people answer enquiries, chase invoices, update the CRM and still try to do the work customers pay for. Clickmasters builds AI automation for small business teams: we check what your tools already include, pick the one workflow that matters most, build it in your accounts, and leave you approving anything that needs judgment.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-automation-solutions/og.webp',
    imageAlt:
      'AI automation for small business by Clickmasters: one workflow from a missed enquiry to a CRM record, an AI-drafted reply the owner approves, a booked call and reminders',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Lead follow-up', 'Missed call text back', 'Bookings and reminders', 'Customer questions', 'CRM updates', 'Invoice reminders', 'Weekly summary'],
  },

  intro: {
    eyebrow: 'What It Looks Like',
    heading: 'What AI Automation for Small Business Looks Like',
    paragraphs: [
      'AI automation for small business is a set of connected workflows that handle repetitive tasks: replying to enquiries, booking appointments, updating records, sending reminders and building a weekly summary. Simple rules move information between your apps. AI reads and drafts. The owner or a team member approves anything that matters. It is not a new system to learn. It is your website form, inbox, phone, calendar and CRM, joined up so information moves without someone copying it by hand.',
      'Small firms are still early. The US Census Bureau reported in May 2026 that fewer than 20 percent of firms with four or fewer employees used AI, against 37 percent of firms with 250 or more. In the UK, the Office for National Statistics put AI use at 28 percent of firms with up to nine employees, against 49 percent of the largest. The gap is rarely about interest. It is about time: nobody in a small team has a spare week to work out which tool does what. That is the gap small business AI automation fills.',
      'This page is for owner-led businesses and small teams, roughly one to fifty people. For the wider picture by department, see [AI automation for business](/products/general-ai-automation). If you run a larger organisation with IT and security teams, our page on [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions) is the better fit. AI automation solutions for small business, done our way, start small, run in your accounts, and grow only when the first workflow has earned it.',
    ],
    problems: [
      'The owner is the bottleneck. Quotes, replies and approvals wait until the owner has a free moment, often late at night.',
      'Enquiries go cold. A lead that arrives during a busy job may not hear back until the next day.',
      'Missed calls are lost. Nobody calls back the number that rang while everyone was on site.',
      'Contact details sit in email, a spreadsheet, a booking tool and a CRM, and none of them agree.',
      'You already pay for tools that could do more, but nobody has had time to set them up.',
      'Hiring an admin person for tasks that follow the same pattern every day is a cost you would rather delay.',
    ],
  },

  explainer: {
    eyebrow: 'Start Here',
    heading: 'Check What Your Tools Already Include',
    paragraphs: [
      'Before anything is built, look at what you already pay for, because small business software now ships with a lot of AI and automation included. Google says Gemini has been part of its Workspace Business and Enterprise plans since January 2025, and its Business Starter plan includes the Gemini assistant in Gmail. Microsoft includes Copilot Chat with eligible Microsoft 365 licences. Google Calendar lets you create a booking page, even on Business Starter, and on Business Standard and above, appointment schedules can send up to five reminders. The WhatsApp Business app offers greeting messages, away messages and quick replies.',
      'Business apps go further. [HubSpot](/platforms/hubspot-automation-services) says its Breeze Assistant is included with every subscription at no additional cost, but its workflows need a Professional or Enterprise plan. Shopify says Shopify Flow is a free app on its Basic, Grow, Advanced and Plus plans, and every plan includes Sidekick, its AI assistant; our page on [AI e-commerce automation](/products/ai-ecommerce-automation) covers online stores in more depth. QuickBooks Online lists different AI features on each plan, and Xero says there is currently no additional charge for its JAX chat. So the first question is never which new tool to buy. It is what you already have, and what has never been switched on.',
      'We set up what you already pay for first, then build only the connections your tools cannot make on their own. Sometimes the audit ends there: a booking page, a few CRM settings and an away message solve the problem, and nothing needs to be built. That is a good result, and we will tell you so.',
    ],
    points: [
      { title: 'Office Suite AI', description: 'Gemini in Workspace Business plans, Copilot Chat with eligible Microsoft 365 licences.' },
      { title: 'Booking and Reminders', description: 'Google Calendar booking pages, with reminders on eligible plans.' },
      { title: 'CRM and Store AI', description: 'HubSpot Breeze Assistant, Shopify Flow and Sidekick, QuickBooks and Xero AI.' },
      { title: 'Messaging', description: 'WhatsApp Business greeting, away messages and quick replies.' },
      { title: 'Build Only the Gaps', description: 'Connections your tools cannot make on their own.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What Small Businesses Automate First',
    intro:
      'If a task is repetitive and follows rules, it is usually a good candidate. These are the building blocks we combine for a small team, each scoped to your tools. For leads, our [lead generation automation](/solutions/lead-generation-automation) page goes deeper; for bookings, see [appointment booking automation](/solutions/appointment-booking-automation); for keeping contacts in one place, see [CRM automation](/solutions/crm-automation). To see every option side by side, [compare every solution by business function](/solutions).',
    items: [
      { title: 'AI Lead Follow-Up', description: 'Every enquiry logged, an AI-drafted reply in your tone, and polite follow-ups until the person books or says no.' },
      { title: 'Missed Call Text Back', description: 'A missed call gets a text from your number within minutes, offering a call back or a booking link.' },
      { title: 'Automated Appointment Booking', description: 'Customers pick a time, the booking lands in your calendar, and reminders go out before the visit.' },
      { title: 'Customer Questions', description: 'Hours, service areas, prices you publish and order status answered, with anything complex handed to you.' },
      { title: 'CRM Automation for Small Business', description: 'Contacts, deals and notes kept in one place, so the CRM matches what really happened.' },
      { title: 'Invoice and Payment Reminders', description: 'Invoices drafted from finished jobs, and polite reminders when payment is late.' },
      { title: 'A Weekly Summary', description: 'New leads, bookings, unpaid invoices and open questions, in one short message every Monday.' },
      { title: 'Escalation to You', description: 'Anything unusual comes to your phone with the full conversation attached.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Workflow: From Missed Enquiry to Booked Call',
    intro:
      'Lead follow-up is one of the most common first projects. Here is how a typical version runs. The approval step is your choice, and it can be tightened or relaxed as you get comfortable.',
    steps: [
      { title: 'Enquiry Arrives', description: 'Someone fills in your website form, sends an email, messages you, or calls while you are busy.' },
      { title: 'Record Is Created', description: 'The contact is added to your CRM, or matched to an existing record if they have been in touch before.' },
      { title: 'AI Reads the Request', description: 'An AI step works out what the person needs, which service it relates to and whether it sounds urgent.' },
      { title: 'Reply Is Drafted', description: 'A short, personal reply is drafted in your tone, with a link to book a call or a visit.' },
      { title: 'You Approve', description: 'The draft reaches your phone. Approve it, edit it, or take over the conversation yourself.' },
      { title: 'Booking and Reminders', description: 'If the person books, it goes into your calendar and they get reminders before the call.' },
      { title: 'Nothing Slips', description: 'If they do not reply, a polite follow-up is scheduled, and the Monday summary shows anything still open.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for a Small Team',
    intro: 'The automation handles the copying, reminding and first drafts, so your team keeps its time for customers and the work itself.',
    items: [
      { title: 'Faster Replies', description: 'New enquiries and missed calls get a response, even when everyone is busy.' },
      { title: 'Fewer Dropped Balls', description: 'Follow-ups, reminders and payment chasers run on schedule.' },
      { title: 'One Source of Truth', description: 'Contacts and jobs live in one place instead of four.' },
      { title: 'More Owner Time', description: 'Time back for sales, delivery and decisions instead of admin.' },
      { title: 'Room to Grow', description: 'More enquiries handled without hiring for every routine task.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'You Stay in Charge',
    heading: 'What the Workflow Handles and What You Decide',
    paragraphs: [
      'The aim is to remove repetitive admin, not people. Your team keeps the conversations, the judgment calls and the customer relationships. The automation handles the copying, reminding and first drafts. You decide where approval is required. Once you trust a type of reply, such as a simple acknowledgement, you can decide to let it send on its own. Anything about prices you have not published, complaints, refunds or a customer who is upset always comes to a person.',
      'AI can be wrong, so it is built to be checked. It answers customers only from information you have written down and approved, such as your services, areas, hours and published prices. When it is unsure, it says so and hands over. Every message it sends is logged, so you can see exactly what a customer was told. If a tool stops working, such as a disconnected calendar or an expired login, the workflow alerts you instead of failing quietly.',
    ],
    aiDoes: [
      'Logs every enquiry and missed call in your CRM',
      'Reads each request and flags urgency',
      'Drafts replies, quotes and follow-ups',
      'Books, confirms and sends reminders',
      'Chases unpaid invoices politely',
      'Sends you a weekly summary',
    ],
    peopleDo: [
      'Decide where approval is required',
      'Approve, edit or take over replies',
      'Set prices and handle complaints and refunds',
      'Keep the customer relationships',
    ],
  },

  spotlight: {
    eyebrow: 'Costs',
    heading: 'What AI Automation Costs a Small Business',
    paragraphs: [
      'AI automation cost for a small business comes from five places: the automation platform, the AI usage, any plan upgrades your tools need, the build, and the upkeep. You pay the first three directly to the providers, so you can see them. The platform cost depends on how many runs you need. As of December 2026, [Zapier](/platforms/zapier-automation-services)’s free plan includes 100 tasks a month, with two-step Zaps of one trigger and one action, checking for new data every 15 minutes. [Make](/platforms/make-automation-services)’s free plan includes 1,000 credits a month. [n8n](/platforms/n8n-automation-services)’s Cloud Starter plan includes 2,500 workflow executions, and its Community edition can be self-hosted without a licence, though someone then has to run the server.',
      'Upgrades are where small businesses get surprised. HubSpot workflows need a Professional or Enterprise plan, and Marketing Hub Starter includes a set number of HubSpot Credits for AI features. Zapier holds new runs once a plan hits its task limit. In the US, any business texting customers from an app over a standard local number must register for A2P 10DLC, and Twilio says unregistered messages are blocked. None of this is a reason not to automate. It is a reason to know the full cost before you start, which is what the free audit gives you: a scoped view of platform, AI usage and upgrades for your workflow, before you commit to anything.',
      'Which platform suits you depends on your volume, budget and how much your team wants to manage. Our page on [AI automation tools for business](/products/general-ai-automation/ai-automation-tools-for-businesses) walks through the trade-offs, and here is [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make). We do not resell any platform, so we recommend the cheapest one that does the job reliably.',
    ],
    points: [
      { title: 'Platform Plan', description: 'Runs per month decide the plan; free tiers suit very small volumes.' },
      { title: 'AI Usage', description: 'Paid to the AI provider, usually small for drafting and sorting.' },
      { title: 'Upgrades and Registration', description: 'CRM tiers, credits and texting registration, checked in advance.' },
      { title: 'Build and Upkeep', description: 'Scoped per workflow, with you owning the result.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Choosing',
      heading: 'Your First AI Automation Project: How to Choose It',
      accentWords: 3,
      paragraphs: [
        'A good first AI automation project has four things in common. It happens often, at least several times a week. It follows the same pattern most of the time. Mistakes are easy to spot and cheap to fix. And it either costs your team real time or loses you real money, such as missed enquiries or late payments. Lead follow-up, missed call text back, booking reminders and invoice reminders usually pass all four tests, which is why most small businesses start with one of them.',
        'Some tasks make poor first projects. Anything that happens a few times a month is rarely worth automating yet. Anything where a mistake is expensive, such as pricing a complex job or answering a legal or medical question, should stay with a person. And anything nobody can describe step by step is not ready: if two people in the team do it differently, agree the process first, then automate it. When you want to automate small business tasks, the best first one is usually the most boring.',
      ],
      points: [
        { title: 'Happens Often', description: 'Several times a week or more.' },
        { title: 'Same Pattern', description: 'Most cases follow the same steps.' },
        { title: 'Cheap Mistakes', description: 'Errors are easy to spot and fix.' },
        { title: 'Real Cost Today', description: 'It costs time or loses money now.' },
      ],
    },
    {
      eyebrow: 'Leads and Calls',
      heading: 'Leads, Missed Calls and the AI Receptionist',
      accentWords: 3,
      paragraphs: [
        'For many service businesses, the most valuable workflow starts with the phone. Missed call text back is the simplest version: when a call goes unanswered, the caller gets a text from your number offering a call back or a booking link, and the missed call is logged in your CRM. An AI receptionist for small business goes further and answers the call itself, takes the details, answers simple questions and books the appointment. Our [AI voice agent development](/services/ai-voice-agents) page covers the build, and our [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation) shows missed-call follow-up in practice. Many local businesses run this inside [GoHighLevel](/platforms/gohighlevel-automation-services) or their existing CRM.',
        'Phone and text automation has its own rules in the US. In February 2024 the FCC ruled that AI-generated voices count as an “artificial or prerecorded voice” under the Telephone Consumer Protection Act, so outbound AI calls need the called person’s prior express consent. The FCC also notes that courts have long held that text messages are calls under the same law. An AI receptionist that answers calls people make to you is a different situation from one that calls people out of the blue, and a reply text to someone who just called you is different from a marketing campaign. We keep those apart, send outbound marketing only to people who have agreed to it, and register your texting number for A2P 10DLC before anything is sent.',
      ],
      points: [
        { title: 'Missed Call Text Back', description: 'A text from your number when a call goes unanswered.' },
        { title: 'AI Receptionist', description: 'Calls answered, details taken, bookings made, unusual calls passed on.' },
        { title: 'Inbound and Outbound Kept Apart', description: 'Replies to callers and marketing follow different consent rules.' },
        { title: 'Texting Registered', description: 'A2P 10DLC registration done before the first message.' },
      ],
    },
    {
      eyebrow: 'Customers',
      heading: 'Customer Messages, Reviews and the Rules',
      accentWords: 3,
      paragraphs: [
        'AI customer service for small business usually means a website chat or messaging assistant that answers common questions from your own information and hands anything else to you. Our pages on [AI chatbot development](/services/ai-chatbots) and [customer support automation](/solutions/customer-support-automation) cover the build. In the EU, Article 50 of the AI Act has required since 2 August 2026 that people are told when they are interacting with an AI system, at the latest at their first interaction. We build that notice into every assistant, wherever you trade.',
        'Review requests are a popular automation, and they have rules too. The FTC’s rule on consumer reviews and testimonials, in force since 21 October 2024, bans fake reviews, including AI-generated ones, and bans offering incentives on the condition that the review is positive or negative. The FTC also says that asking only happy customers for reviews could violate the FTC Act. So review workflows we build ask every customer after a finished job, never write reviews, and never offer rewards tied to what the review says. Marketing emails follow the CAN-SPAM rules the FTC sets out: a valid physical postal address in every message, and opt-out requests honoured within 10 business days. In the UK, marketing emails and texts need consent under PECR, with a soft opt-in for existing customers, and higher fines for breaches came into force on 5 February 2026.',
      ],
      points: [
        { title: 'Disclosed as AI', description: 'Assistants say they are automated from the first message.' },
        { title: 'Every Customer Asked', description: 'Review requests go to all customers, not only happy ones.' },
        { title: 'No Written Reviews', description: 'Automation never writes or rewards reviews by sentiment.' },
        { title: 'Consent Respected', description: 'Marketing only to people who agreed, with working opt-outs.' },
      ],
    },
    {
      eyebrow: 'DIY or Agency',
      heading: 'DIY, an AI Automation Agency for Small Business, or Both',
      accentWords: 3,
      paragraphs: [
        'Plenty of small businesses build their first automation themselves, and they should. A single two-step automation, such as adding web form enquiries to a spreadsheet, is a good weekend project on a free plan. It is worth bringing in an AI automation agency for small business when the workflow touches several tools, includes an AI step that writes to customers, involves phones or texting, or needs to keep working when someone is on holiday.',
        'Whoever builds it, check four things. The accounts should be in your business’s name, not the builder’s. You should get written documentation of what was built and how to switch it off. Logins should belong to a shared business account, not a person who might leave. And you should be able to change or cancel without losing the automation. If an agency will not agree to all four, look elsewhere. We agree to all four by default.',
      ],
      points: [
        { title: 'Your Accounts', description: 'Everything is built in accounts your business owns.' },
        { title: 'Written Documentation', description: 'What was built, how it works and how to switch it off.' },
        { title: 'Shared Logins', description: 'Nothing depends on one person’s login.' },
        { title: 'No Lock-In', description: 'You can change or cancel and keep the automation.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A Six-Person Plumbing Business',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. A six-person plumbing business has an owner, four engineers on the road and one part-time office manager. It uses Google Workspace, a job management app, QuickBooks Online and a website form. Calls ring out while everyone is on a job. Form enquiries wait until the evening. Invoices go out late, and payment chasing happens when someone remembers.',
        'The project would run in three steps, one at a time. First, missed call text back and form follow-up: every missed call and enquiry gets a reply from the business number within minutes, with a booking link, and is logged in the job app. Second, booking reminders the day before each visit, sent from the job app’s own features where it has them. Third, once those run smoothly, automate invoice reminders: invoices drafted from finished jobs for the owner to approve in QuickBooks, and polite reminders when payment is late. Reading supplier bills could come later, with [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software). Prices, complaints and anything unusual stay with the owner throughout.',
      ],
      points: [
        { title: 'Step 1: Calls and Enquiries', description: 'Missed call text back and form follow-up, logged in the job app.' },
        { title: 'Step 2: Reminders', description: 'Visit reminders using built-in features first.' },
        { title: 'Step 3: Invoices', description: 'Drafted for approval, with polite payment reminders.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Small Business AI Automation Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build automations that write fake reviews, send marketing to people who have not agreed to it, cold-call with AI voices, or answer questions about prices, legal or medical matters you have not written down. We do not lock your automations into accounts we control.',
        'If your enquiries are a handful a week, a booking page and a saved reply may be all you need, and the audit will say so. If your tools already include the automation you want, we will show you how to switch it on rather than build around it. And if the team has not yet agreed how a job should flow from enquiry to invoice, automating it only makes the confusion faster.',
      ],
      points: [
        { title: 'No Fake Reviews', description: 'We never write or buy reviews.' },
        { title: 'No Unwanted Marketing', description: 'Only people who agreed receive marketing.' },
        { title: 'No Lock-In', description: 'Your automations live in your accounts.' },
        { title: 'Built-In First', description: 'If your tools can already do it, we switch that on.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Automation for Small Business Is For',
    items: [
      { title: 'Owner-Led Businesses', description: 'Owners who have become the bottleneck for quotes, replies and approvals.' },
      { title: 'Trades and Home Services', description: 'Teams on the road whose calls ring out while they work.' },
      { title: 'Clinics, Studios and Salons', description: 'Appointment businesses that lose time to booking and reminders.' },
      { title: 'Professional Services', description: 'Small firms whose enquiries and follow-ups slip during busy weeks.' },
      { title: 'Online Stores', description: 'Shopify or WooCommerce stores answering order and product questions.' },
      { title: 'Teams Without a Developer', description: 'Businesses with no technical person who want the build handled.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools and Integrations',
    paragraphs: [
      'Most small businesses already have the building blocks. We commonly work with Google Workspace and Microsoft 365, CRMs such as HubSpot, Zoho, Pipedrive and GoHighLevel, booking tools, QuickBooks Online and Xero, Shopify and WooCommerce, WhatsApp Business, and Twilio for calls and texts. Other apps are connected where they offer an API or integration, confirmed during discovery.',
      'Workflows run on Zapier, Make or n8n, chosen for your volume and budget. AI models from OpenAI, Anthropic and Google read and draft, with the provider’s business data settings checked before any customer information is used.',
    ],
    groups: [
      { label: 'Office and Calendar', items: ['Google Workspace', 'Microsoft 365', 'Google Calendar', 'Calendly'] },
      { label: 'CRMs', items: ['HubSpot', 'Zoho', 'Pipedrive', 'GoHighLevel'] },
      { label: 'Money', items: ['QuickBooks Online', 'Xero', 'Stripe'] },
      { label: 'Messaging and Phone', items: ['Gmail', 'Outlook', 'WhatsApp Business', 'Twilio'] },
      { label: 'Online Stores', items: ['Shopify', 'WooCommerce'] },
      { label: 'Automation and AI', items: ['Zapier', 'Make', 'n8n', 'OpenAI', 'Anthropic', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Small Businesses Work With Clickmasters',
    intro: 'We build one workflow at a time, in your accounts, with you deciding where approval is required.',
    items: [
      { title: 'Built-In First', description: 'We switch on what your tools already include before building anything.' },
      { title: 'One Workflow at a Time', description: 'We would rather get one automation working well than sell a large program you do not need.' },
      { title: 'Costs Up Front', description: 'Platform, AI usage and upgrade costs are scoped before you commit.' },
      { title: 'Yours to Keep', description: 'You own the automations, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Get Your First Automation Live',
    intro:
      'We handle the build and you bring knowledge of how your business works, so no developer is needed on your side. It starts with a [free automation audit](/free-automation-audit) of how enquiries, bookings and payments move through your business today. Our [AI workflow automation service](/services/ai-workflow-automation) explains the build work in more depth.',
    steps: [
      { title: 'Discovery', description: 'A conversation about your day, your tools, what they already include and where time disappears.' },
      { title: 'Strategy and Mapping', description: 'We map the chosen workflow, its costs and the points where you approve. You sign off before anything is built.' },
      { title: 'Development', description: 'We build the workflow in your accounts.' },
      { title: 'Testing', description: 'We run realistic examples through it, including odd cases and what happens when an app is unavailable.' },
      { title: 'Deployment', description: 'The workflow goes live, and you receive documentation and access.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'Not sure where to begin? The free audit tells you which task to automate first, what it will cost to run, and which tasks are not worth automating yet.',
  },

  cta: {
    bandHeading: 'Find the first task worth handing over',
    heading: 'Book Your Free Automation Audit',
    description:
      'You do not need a big budget or a technical team to start. You need a clear view of which task is worth handing over first. We will check what your tools already include, recommend a starting point, scope the running costs and tell you plainly what is not worth automating. There is no obligation to proceed.',
    primary: { text: 'Get Your Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Automation for Small Business: Common Questions',
  faqSideText: 'Not sure which task to hand over first? Book a free automation audit and we will help you choose.',
  faqs: [
    {
      question: 'What can a small business automate with AI?',
      answer:
        'Most often lead follow-up, missed call text back, appointment booking and reminders, answers to common customer questions, CRM updates, invoice and payment reminders, and a weekly summary. If a task is repetitive and follows rules, it is usually a good candidate.',
    },
    {
      question: 'How much does AI automation cost a small business?',
      answer:
        'It comes from the automation platform, AI usage, any plan upgrades your tools need, the build and upkeep. You pay platform and AI costs directly to the providers. The free audit scopes these for your workflow before you commit.',
    },
    {
      question: 'Which task should we automate first?',
      answer:
        'One that happens often, follows the same pattern, has cheap mistakes and costs you time or money today. For most small businesses that is lead follow-up, missed calls, booking reminders or invoice reminders.',
    },
    {
      question: 'Do our existing tools already include AI?',
      answer:
        'Often, yes. Google Workspace Business plans include Gemini, eligible Microsoft 365 licences include Copilot Chat, HubSpot includes Breeze Assistant, and Shopify includes Flow and Sidekick. We switch on what you have before building anything.',
    },
    {
      question: 'Can we do it ourselves instead of hiring an agency?',
      answer:
        'For a simple two-step automation, yes. An agency helps when a workflow spans several tools, uses AI to write to customers, involves phones or texting, or must keep running when someone is away.',
    },
    {
      question: 'Do I need a developer?',
      answer:
        'No. We design, build and test the automations for you, and you provide knowledge of how your business runs. You receive documentation and access so you understand what was built.',
    },
    {
      question: 'What is missed call text back?',
      answer:
        'When a call goes unanswered, the caller automatically gets a text from your number offering a call back or a booking link, and the missed call is logged in your CRM so nobody forgets it.',
    },
    {
      question: 'Is an AI receptionist worth it for a small business?',
      answer:
        'It can be if calls often ring out while you work. It answers, takes details, answers simple questions and books appointments, passing anything unusual to you. Outbound AI calls need prior consent in the US, so we keep it to calls people make to you.',
    },
    {
      question: 'What happens if the AI gets something wrong?',
      answer:
        'It answers only from information you have approved, says when it is unsure, and hands over to you. Every message is logged, and you choose which replies need your approval before they are sent.',
    },
    {
      question: 'Is our customer data safe?',
      answer:
        'Workflows run in your accounts, each tool sees only the data it needs, and the AI provider’s business data settings are checked before any customer information is used.',
    },
    {
      question: 'Will AI automation replace my staff?',
      answer:
        'The aim is to remove repetitive admin, not people. Your team keeps the conversations, judgment calls and customer relationships; the automation handles copying, reminding and first drafts.',
    },
    {
      question: 'Who owns the automations you build?',
      answer:
        'You do. The automations, accounts and documentation belong to your business, and you can change or cancel without losing them.',
    },
  ],
};
