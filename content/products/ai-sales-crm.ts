// content/products/ai-sales-crm.ts
// Copy + SEO for /products/ai-sales-crm.
//
// Accuracy rules for this page (keep them when editing):
// - Only capabilities already stated elsewhere on the site (sales automation, lead generation,
//   CRM automation, HubSpot / GoHighLevel / Salesforce pages). No invented integrations.
// - No statistics, prices, testimonials, or guarantees about Clickmasters. Third-party facts
//   (research, laws, vendor billing) must be dated and sourced in content/seo-content/products-ai-sales-crm-seo/06.
// - It is a system Clickmasters builds on top of the client's CRM — not a standalone SaaS app.
// - Inbound and consented follow-up only: no cold email, bought lists or LinkedIn automation
//   (same policy as /solutions/sales-automation and /solutions/lead-generation-automation).
//
// Keyword ownership (content/seo-content/products-ai-sales-crm-seo/05): this page owns "AI sales CRM" and
// "AI CRM for sales". The five child pages own their own terms (AI CRM software, AI lead management
// software, AI lead generation tools, AI sales automation software, AI sales assistant); the
// solution hubs own "CRM automation", "sales automation" and "lead generation automation".
//
// Inline links use [anchor text](/path). The page renders them with next/link.
// Rewritten 8 Dec 2026: the copy now carries more contextual links than the original five.
// Every link used is listed in `internalLinks` below and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from './types';

export const AI_SALES_CRM_PATH = '/products/ai-sales-crm';

export const aiSalesCrmSeo: HubSeo = {
  name: 'AI Sales CRM',
  path: AI_SALES_CRM_PATH,
  title: 'AI Sales CRM: Add AI to the CRM You Use | Clickmasters',
  description:
    'An AI sales CRM built on your existing CRM: lead scoring, routing, consented follow-up and a self-updating pipeline, with people approving what matters.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Sales CRM', path: AI_SALES_CRM_PATH },
  ],
};

export const aiSalesCrmKeywords = [
  'AI sales CRM',
  'AI CRM for sales',
  'AI-powered sales CRM',
  'sales CRM with AI',
  'AI sales CRM for small business',
  'intelligent CRM system',
  'sales pipeline management software',
  'AI sales platform',
];

// Contextual internal links used in the copy below (all verified to resolve, 8 Dec 2026).
export const internalLinks = [
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'What Is an AI Sales CRM?' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'Plain CRM vs AI Sales CRM' },
  { anchor: 'AI lead generation', href: '/services/ai-lead-generation', section: 'Core Features' },
  { anchor: 'AI lead generation tools', href: '/products/ai-sales-crm/ai-lead-generation-tools', section: 'Core Features' },
  { anchor: 'AI lead management software', href: '/products/ai-sales-crm/ai-lead-management-software', section: 'Scoring and Routing' },
  { anchor: 'lead generation automation', href: '/solutions/lead-generation-automation', section: 'Scoring and Routing' },
  { anchor: 'AI sales automation software', href: '/products/ai-sales-crm/ai-sales-automation-software', section: 'Follow-Up and Consent' },
  { anchor: 'marketing automation', href: '/solutions/marketing-automation', section: 'Follow-Up and Consent' },
  { anchor: 'sales automation vs marketing automation', href: '/blog/sales-automation-vs-marketing-automation', section: 'Follow-Up and Consent' },
  { anchor: 'sales automation solutions', href: '/solutions/sales-automation', section: 'AI-Powered Sales Automation' },
  { anchor: 'AI sales assistant', href: '/products/ai-sales-crm/ai-sales-assistant', section: 'AI-Powered Sales Automation' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'AI-Powered Sales Automation' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'Pipeline Management' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Pipeline Management' },
  { anchor: 'HubSpot automation services', href: '/platforms/hubspot-automation-services', section: 'Integrations' },
  { anchor: 'GoHighLevel automation services', href: '/platforms/gohighlevel-automation-services', section: 'Integrations' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Integrations' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Integrations' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'Built-In CRM AI' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Not a Fit' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'Getting Started' },
] as const;

export const aiSalesCrm: ProductPageContent = {
  hero: {
    badge: 'AI Sales CRM',
    heading: 'AI Sales CRM: Add AI to the CRM Your Team Already Uses',
    subheading:
      'We add lead scoring, routing, consented follow-up and a self-updating pipeline to HubSpot, Salesforce, Pipedrive, Zoho, Dynamics or GoHighLevel. No new platform to learn, and people still approve anything that commits money or speaks for your business.',
    primaryCta: { text: 'Book a Free Sales Process Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-sales-crm/og.webp',
    imageAlt:
      'AI Sales CRM by Clickmasters: lead scoring, routing, consented follow-up and pipeline updates added to the CRM your team already uses.',
    imageWidth: 1200,
    imageHeight: 630,
    accentWords: 6,
    marquee: ['Lead scoring', 'Lead routing', 'Consented follow-up', 'Pipeline hygiene', 'Call summaries', 'Sales reporting'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is an AI Sales CRM?',
    paragraphs: [
      'An AI sales CRM is a sales CRM with an AI layer that does part of the work instead of only storing it. The CRM stays your system of record for contacts, companies and deals. The AI layer reads new enquiries, fills in missing details, scores each lead against your ideal customer profile, sends it to the right person, starts the follow-up you have approved, and keeps deal stages current from what actually happened.',
      'You do not need a new platform to get one. HubSpot, Salesforce, Zoho, Pipedrive and Microsoft Dynamics all now ship AI features of their own, and most sales teams already pay for some of them. What is usually missing is the design: which fields matter, which rules decide routing, what the AI is allowed to write, and who approves what. Clickmasters builds that layer inside the CRM you already run, using the same [CRM automation](/solutions/crm-automation) approach we use for capture, routing and pipeline updates, and adds AI only at the steps where it earns its place.',
      'The aim is practical. Salesforce’s State of Sales report (3 February 2026, 4,050 sales professionals) found that sellers spend about 40% of their time actually selling. Validity’s 2025 survey of 602 CRM users found that 76% said less than half of their CRM data was accurate and complete. An AI sales CRM is worth building when it gives time back to selling and makes the pipeline something managers can trust; anything else is decoration.',
    ],
    problems: [
      'New enquiries sit in an inbox or form tool before anyone enters them into the CRM.',
      'Reps choose which leads to call by gut feel, so high-fit prospects wait behind low-fit ones.',
      'Follow-up depends on someone remembering, and nobody checks whether the contact agreed to it.',
      'Deal stages, notes and next steps go stale, so the forecast is a guess.',
      'The CRM already has AI features switched on, but nobody has decided what they should do.',
    ],
  },

  explainer: {
    eyebrow: 'Plain CRM vs AI Sales CRM',
    heading: 'What Changes When a Sales CRM Gets an AI Layer',
    paragraphs: [
      'A plain CRM records what people type into it. Its automations follow fixed rules: when a form is submitted, create a contact; when a deal moves stage, create a task. That covers a lot, and much of what we build is still plain rules, because rules are cheaper, faster and easier to audit than AI.',
      'AI adds value where the input is unstructured or the judgement is fuzzy: reading a free-text enquiry, summarising a call, spotting that two records are the same company, or drafting a reply for a rep to check. If you mainly need cleaner records and less manual entry, the [AI CRM software](/products/ai-sales-crm/ai-crm-software) page covers that part on its own. This page covers the whole sales flow, from first enquiry to won or lost.',
    ],
    points: [
      { title: 'Records', description: 'Plain CRM: typed in by reps. AI sales CRM: created from forms, email and chat, enriched and de-duplicated, with a person reviewing merges.' },
      { title: 'Prioritising', description: 'Plain CRM: a list sorted by date. AI sales CRM: a score built from rules you agree, explained on the record, so reps see why a lead is at the top.' },
      { title: 'Follow-up', description: 'Plain CRM: reminders. AI sales CRM: approved sequences that stop on reply or opt-out, with drafts a rep can edit.' },
      { title: 'Pipeline', description: 'Plain CRM: stages moved by hand. AI sales CRM: stages tied to real events, with deals that have no next step flagged.' },
      { title: 'Context', description: 'Plain CRM: notes, if someone writes them. AI sales CRM: call and email summaries on the record, checked by the rep.' },
    ],
  },

  features: {
    eyebrow: 'Core Features',
    heading: 'Core Features Built Around Your Sales Process',
    intro:
      'Each capability runs inside your CRM and is configured around your sales process, fields and team structure. Capture and qualification draw on our [AI lead generation](/services/ai-lead-generation) work; if capture is your main gap, the [AI lead generation tools](/products/ai-sales-crm/ai-lead-generation-tools) page goes deeper on forms, chat and inbound email.',
    items: [
      {
        title: 'Lead Capture From Every Inbound Channel',
        description:
          'Website forms, ad lead forms, chat, booked calls and inbound email become CRM records automatically, with the source and the consent the person gave stored on the record.',
        icon: 'inbox',
      },
      {
        title: 'Matching and Enrichment',
        description:
          'New records are matched to existing contacts and companies before anything is created, then filled in with approved company data so reps see who they are talking to.',
        icon: 'database',
      },
      {
        title: 'Lead Scoring You Can Explain',
        description:
          'Each lead gets a score from fit and intent rules you agree, and the record shows which rules produced it. AI can read free-text enquiries to fill in the facts the rules need.',
        icon: 'target',
      },
      {
        title: 'Routing With Context',
        description:
          'Territory, product, language, size or round-robin rules assign each lead, with a fallback owner when someone is away, and an alert that carries the summary.',
        icon: 'route',
      },
      {
        title: 'Consented Follow-Up',
        description:
          'Approved email sequences start on the right trigger, stop on a reply, a meeting or an opt-out, and only go to people who asked to hear from you.',
        icon: 'mail',
      },
      {
        title: 'Pipeline That Updates Itself',
        description:
          'Booked meetings, sent proposals and replies move deal stages and create tasks, and deals with no next step or a stale close date are flagged to their owner.',
        icon: 'pipeline',
      },
      {
        title: 'Call and Email Summaries',
        description:
          'Calls, email threads and notes are summarised onto the record with suggested next steps, and the rep confirms the summary before it becomes the record of what was agreed.',
        icon: 'history',
      },
      {
        title: 'Reporting and Data Quality Checks',
        description:
          'Pipeline, source and activity reports build themselves, and checks for duplicates, missing fields and impossible values keep the numbers behind them honest.',
        icon: 'chart',
      },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How the AI Sales CRM Works, From First Enquiry to Won or Lost',
    intro:
      'Every step below is a workflow inside your CRM or a connected tool. Rules handle what is predictable, AI handles reading and drafting, and a person handles anything outside the rules or anything that commits the business.',
    steps: [
      {
        title: 'Capture',
        description: 'An enquiry arrives from a form, ad lead form, chat, call or email. The workflow matches it to an existing record or creates one, with its source and consent stored.',
      },
      {
        title: 'Enrich and Score',
        description: 'Approved company data fills the gaps, and the lead is scored against your fit and intent rules. AI reads free text to pull out the details the rules need.',
      },
      {
        title: 'Route and Alert',
        description: 'Routing rules assign an owner, with a fallback when that person is away. High-priority leads trigger an alert that includes the enquiry and a short summary.',
      },
      {
        title: 'Follow Up and Book',
        description: 'An approved sequence starts for people who asked to hear from you. It stops on a reply, a booked meeting or an opt-out, and booked meetings are written back to the deal.',
      },
      {
        title: 'Progress the Pipeline',
        description: 'Meetings, proposals and replies move the deal stage and create tasks. AI drafts proposals and replies for the rep to review; nothing goes out on price or terms without a person.',
      },
      {
        title: 'Report and Improve',
        description: 'Reports show where deals stall and which sources produce qualified pipeline. Scoring and routing rules are reviewed against outcomes and adjusted with your approval.',
      },
    ],
  },

  benefits: {
    eyebrow: 'Business Benefits',
    heading: 'What Sales Teams and Managers Get From It',
    intro:
      'The value is practical rather than magical: fewer leads lost between tools, less admin for reps and a pipeline managers can act on. We do not promise conversion rates; we agree what to measure before launch and report it honestly afterwards.',
    items: [
      { title: 'Every Lead Has an Owner', description: 'Each enquiry is captured with a source, matched, scored and assigned, so nothing waits in a shared inbox.' },
      { title: 'Reps Start With Context', description: 'The record shows who the lead is, why they scored the way they did and what they asked, before the first reply.' },
      { title: 'Less Manual Admin', description: 'Record creation, stage updates, task creation and call notes are handled by workflows, with reps checking rather than typing.' },
      { title: 'Follow-Up That Respects Consent', description: 'Sequences only reach people who agreed to them and stop on opt-out, which protects your sender reputation as well as the law.' },
      { title: 'A Pipeline You Can Forecast From', description: 'Stages tied to real events and flags on stale deals make the pipeline view closer to reality.' },
      { title: 'Clear Accountability', description: 'Rules, AI steps and approval points are documented, so you know what the system did and why.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI-Powered Sales Automation',
    heading: 'Where AI Helps in Sales, and Where People Stay in Charge',
    paragraphs: [
      'AI is most useful for the reading, sorting and drafting that slows reps down. It is not a replacement for salespeople. Gartner reported on 9 March 2026 that 67% of the 646 B2B buyers it surveyed preferred a rep-free buying experience, and on 20 May 2026 that 69% turn to sales reps to validate AI-generated insights. Buyers want to do research on their own and then talk to a person they trust. The CRM should make that person better prepared, not take their place.',
      'If you want the same help at the level of each rep, such as call notes, email drafts and next-step suggestions, see the [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant). If enquiries come in by phone, [AI voice agents](/services/ai-voice-agents) can take the first details and book the call. For automation beyond the CRM, such as quote approvals, closed-won hand-offs and renewals, our [sales automation solutions](/solutions/sales-automation) cover the wider revenue process.',
    ],
    aiDoes: [
      'Reads free-text enquiries and pulls out company, need and timing',
      'Suggests matches between duplicate contacts and companies',
      'Summarises calls, email threads and notes onto the record',
      'Suggests the next step on a deal',
      'Drafts follow-up emails, replies and proposal text for review',
      'Flags missing fields, stale close dates and deals with no next step',
    ],
    peopleDo: [
      'Agree the scoring and routing rules, and change them',
      'Decide on leads that fall outside the rules',
      'Approve anything on price, discounts, terms or contracts',
      'Confirm call summaries before they become the record',
      'Run discovery, negotiation and closing',
      'Approve merges of records that do not match exactly',
    ],
  },

  spotlight: {
    eyebrow: 'Pipeline Management',
    heading: 'Sales Pipeline Management That Keeps Itself Current',
    paragraphs: [
      'Pipeline management software only helps if the stages mean something. We tie each stage to an event that can be checked: a meeting booked, a proposal sent, a reply received, a contract issued. When the event happens, the stage moves and the next task is created. When it does not, the deal is flagged instead of silently ageing in place.',
      'Booked meetings come from your calendar or [appointment booking automation](/solutions/appointment-booking-automation), so the deal and the diary agree. Pipeline, source and conversion reports are assembled automatically, and if you need board packs or weekly management reports built from the CRM, that is our [reporting automation](/solutions/reporting-automation) work.',
    ],
    points: [
      { title: 'Stage Rules', description: 'Each stage has an entry event and required fields, written down and agreed with your sales lead.' },
      { title: 'Stale Deal Flags', description: 'Deals with no activity, no next step or a close date in the past are flagged to the owner and summarised for the manager.' },
      { title: 'Next-Step Tasks', description: 'Each stage change creates the next task with a due date, so follow-up does not rely on memory.' },
      { title: 'Win and Loss Reasons', description: 'Closing a deal asks for a reason from a fixed list, so reporting on why deals are lost is possible.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Scoring and Routing',
      heading: 'Lead Scoring and Routing Rules You Can Explain',
      accentWords: 2,
      paragraphs: [
        'A lead score is only useful if a rep can see why it is high. We build scores from two parts you agree with your sales lead: fit, meaning how closely the company and role match the customers you win, and intent, meaning what the person did, such as asking for pricing or booking a demo. AI helps by reading what the person wrote and turning it into facts the rules can use. It does not invent a score you cannot explain.',
        'Routing then decides who gets the lead. Common rules are territory, product line, language, company size and round robin, with a fallback owner when someone is on leave and a time limit after which an untouched lead is reassigned. Lead management on its own, with scoring, ownership and tracking in detail, is covered on the [AI lead management software](/products/ai-sales-crm/ai-lead-management-software) page; the steps before a lead reaches the CRM, from capture to matching, are covered under [lead generation automation](/solutions/lead-generation-automation).',
        'Two rules apply to every build. Scores are reviewed against outcomes after launch, because a score that never predicts a win is noise. And scores set the order of follow-up, not who is refused: GDPR Article 22 restricts decisions based solely on automated processing that have legal or similarly significant effects, so anything close to that line, such as refusing service or setting a price, stays with a person.',
      ],
      points: [
        { title: 'Fit', description: 'Industry, size, location, role and the products they are asking about, compared with the customers you actually win.' },
        { title: 'Intent', description: 'What the person did: pricing page, demo request, reply to an email, a booked call.' },
        { title: 'Explanation', description: 'The record shows the rules that produced the score, so reps and managers can challenge it.' },
        { title: 'Routing Fallbacks', description: 'Out-of-office owners, unmatched territories and untouched leads all have a named fallback.' },
      ],
    },
    {
      eyebrow: 'Follow-Up and Consent',
      heading: 'Automated Follow-Up That Stays Within the Rules',
      accentWords: 3,
      paragraphs: [
        'Follow-up is where an AI sales CRM can do the most good and the most harm. We only automate follow-up to people who contacted you or agreed to hear from you, and every sequence stops on a reply, a booked meeting or an opt-out. We do not build cold email, bought lists or LinkedIn automation; LinkedIn’s User Agreement (effective 3 November 2025) prohibits bots and unauthorised automated methods to send messages or add contacts. Sequences and the sales activities around them are covered on the [AI sales automation software](/products/ai-sales-crm/ai-sales-automation-software) page; longer-term nurture belongs to [marketing automation](/solutions/marketing-automation). Our guide to [sales automation vs marketing automation](/blog/sales-automation-vs-marketing-automation) sets out where one ends and the other starts.',
        'The law depends on where your contacts are. In the US, CAN-SPAM has no business-to-business exception: commercial email needs an accurate sender, a physical address and a working opt-out, and opt-outs must be honoured within 10 business days. Calls and texts using an autodialer or an artificial or prerecorded voice need prior express written consent for marketing, and the FCC ruled on 8 February 2024 that AI-generated voices count as artificial. In the UK, PECR’s consent rule for marketing email does not apply to limited companies but does apply to sole traders and some partnerships, and since 5 February 2026 PECR fines can reach £17.5 million or 4% of global turnover. If a chat or voice agent qualifies leads for EU contacts, the EU AI Act requires, from 2 August 2026, that people are told they are interacting with an AI.',
        'Mailbox providers set their own rules on top. Since February 2024 Gmail and Yahoo require bulk senders to authenticate their domains, offer one-click unsubscribe and keep spam complaints below 0.3%, and Outlook began enforcing similar requirements for high-volume senders on 5 May 2025. Sequences sent from reps’ own mailboxes still benefit from the same discipline. This is general information, not legal advice; your counsel should confirm the rules for your markets.',
      ],
      points: [
        { title: 'Consent on the Record', description: 'How and when each contact agreed is stored, so you can prove it later.' },
        { title: 'Stop Conditions', description: 'Reply, meeting booked, opt-out, bounce or a rep taking over all end the sequence.' },
        { title: 'Approved Copy', description: 'Templates are approved before launch; AI drafts are personalised within them and reviewed where you choose.' },
        { title: 'Sender Health', description: 'Domain authentication, send limits and complaint monitoring are checked before volume goes up.' },
      ],
    },
    {
      eyebrow: 'Built-In CRM AI',
      heading: 'Using the AI Your CRM Already Includes, Before Building More',
      accentWords: 3,
      paragraphs: [
        'Most CRMs now include AI, and it is often cheaper to configure what you already pay for than to build around it. The catch is that each vendor bills for AI differently, and the rules change often. As of December 2026: HubSpot sells seats and uses HubSpot Credits for AI agents, with its prospecting agent billed per lead and standard workflows not using credits. Salesforce charges Agentforce in Flex Credits per action, with voice actions using more credits than standard ones. Zoho says AI capabilities are included in licence costs unless stated otherwise, though some Zia features need a minimum number of user licences. Pipedrive’s AI features vary by plan, and its own pages disagree on which plan includes what.',
        'During the audit we list the AI features your plan already includes, what each would cost to run at your volume, and where a custom step makes more sense, for example when a step needs data from outside the CRM. Where a task needs an agent that reads, decides and acts across several systems, we treat it as an [AI agents](/solutions/ai-agents) project with its own limits and approvals rather than a CRM setting.',
      ],
      points: [
        { title: 'HubSpot', description: 'Seats, plus HubSpot Credits for AI agents; workflows on Professional and Enterprise; sequences need a Sales or Service seat.' },
        { title: 'Salesforce', description: 'Agentforce billed in Flex Credits per action; Flow is the supported automation tool.' },
        { title: 'Zoho CRM', description: 'Zia features by edition, some with minimum licence counts; AI included in licence costs unless stated.' },
        { title: 'Pipedrive', description: 'AI features vary by plan; we check the account rather than relying on published tables.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: A 12-Person B2B Sales Team on HubSpot',
      accentWords: 2,
      paragraphs: [
        'This is an illustration, not a client case. A business-services company has six account executives, two sales development reps and a sales manager on HubSpot Sales Hub Professional. Enquiries arrive from the website form, a live chat widget, ad lead forms and a shared inbox. Reps pick leads from a list view, duplicates are common, and the manager rebuilds the forecast in a spreadsheet every Friday.',
        'The first phase handles capture and ownership. Every source creates or updates a contact through one matching rule on email domain and company name, uncertain matches go to a review queue, and each record stores its source and the consent given on the form. A fit-and-intent score built with the sales manager sets the order of the SDR queue, and routing assigns by territory with a fallback owner and reassignment after a set number of working hours.',
        'The second phase handles follow-up and the pipeline. An approved three-step email sequence starts only for people who asked for information and stops on any reply or meeting. Booked meetings move deals to the next stage, sent proposals create a follow-up task, and deals with no activity for two weeks are flagged in a Monday summary. Call notes are summarised onto the deal, and reps confirm them. Nothing about price is sent without a rep.',
        'Each phase runs alongside the old process for a period before the old list views are retired, and the manager signs off scoring changes. The team measures what it agreed at the start: time from enquiry to first reply, share of leads with an owner and next step, and how many deals have a stale close date.',
      ],
      points: [
        { title: 'Phase 1', description: 'One matching rule, a review queue for uncertain merges, source and consent on every record, score and routing with fallbacks.' },
        { title: 'Phase 2', description: 'Consented sequence with stop conditions, event-driven stages, stale-deal summary, confirmed call notes.' },
        { title: 'Kept With People', description: 'Uncertain merges, scoring changes, anything on price, and every closing conversation.' },
        { title: 'Measured', description: 'Time to first reply, leads with an owner and next step, and deals with stale close dates.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When an AI Sales CRM Is Not the Right Project',
      accentWords: 2,
      paragraphs: [
        'An AI layer cannot fix a sales process that is not written down. If your team disagrees on what a qualified lead is, or stages mean different things to different reps, we start by agreeing those definitions; if you are still deciding where AI fits across the business, that is [AI strategy and advisory](/services/ai-strategy-advisory) work.',
        'We also do not choose a CRM for you, migrate data between CRMs, sell CRM licences, or build outbound prospecting at volume. If you get a handful of enquiries a month and one person handles them well, a tidy CRM with a few plain workflows may be all you need, and we will say so in the audit.',
      ],
      points: [
        { title: 'No Agreed Process', description: 'Define qualified, stages and ownership first; automation comes after.' },
        { title: 'CRM Selection or Migration', description: 'Not offered; we build on the CRM you have chosen.' },
        { title: 'Cold Outreach at Volume', description: 'Not offered: no bought lists, cold email or LinkedIn automation.' },
        { title: 'Very Low Volume', description: 'A few plain workflows may be enough; the audit will tell you.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It’s For',
    heading: 'Who It Helps, From Small Teams to Larger Sales Departments',
    items: [
      { title: 'Small Businesses', description: 'An owner or small team that loses enquiries when nobody has time to check the inbox, starting with one or two sources.' },
      { title: 'Growing Sales Teams', description: 'Teams adding reps who need consistent scoring, routing and follow-up so volume can grow without leads slipping.' },
      { title: 'B2B Sales Teams', description: 'Longer cycles with several contacts per deal, where matching, enrichment and call summaries matter most.' },
      { title: 'Service Businesses', description: 'Enquiry-to-meeting-to-proposal flows with bookings written straight back to the deal.' },
      { title: 'Sales Managers', description: 'Managers who want a pipeline they can forecast from without a Friday spreadsheet.' },
      { title: 'Larger Sales Departments', description: 'Governed workflows with documented rules, approval points, monitoring and staged rollout.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Integrations and Connectivity',
    paragraphs: [
      'We build on HubSpot, Salesforce, Zoho, Pipedrive, Microsoft Dynamics and GoHighLevel, using native workflows first and an automation layer only where the CRM cannot do the job alone. Our [HubSpot automation services](/platforms/hubspot-automation-services) and [GoHighLevel automation services](/platforms/gohighlevel-automation-services) pages cover those platforms in detail, and where data needs to stay on your own servers, [n8n](/platforms/n8n-automation-services) can be self-hosted.',
      'What can be connected depends on each tool’s API and plan. Where a system has no usable API, or the connection needs a data warehouse or a custom service, it becomes [data and integration](/services/data-and-integration) work, and we say so in the audit rather than promising a connection up front.',
    ],
    groups: [
      { label: 'CRM Platforms', items: ['HubSpot', 'Salesforce', 'Zoho CRM', 'Pipedrive', 'Microsoft Dynamics 365', 'GoHighLevel'] },
      { label: 'Lead Sources', items: ['Website forms', 'Ad lead forms', 'Live chat', 'Booking tools', 'Inbound email', 'Phone and voice'] },
      { label: 'Communication', items: ['Gmail', 'Outlook', 'Slack', 'Microsoft Teams', 'Google and Outlook calendars'] },
      { label: 'Automation Layer', items: ['Native CRM workflows', 'n8n', 'Make', 'Zapier', 'APIs and webhooks'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'How We Build It',
    intro:
      'Clickmasters designs, builds and maintains automations, AI steps and integrations for sales, support and operations teams. For an AI sales CRM, that means a few fixed habits.',
    items: [
      { title: 'Your Process First', description: 'Qualification rules, stages, routing and follow-up are written down and agreed before anything is built.' },
      { title: 'No Platform Switch', description: 'The work happens inside the CRM you already use, so your data and your team’s habits stay where they are.' },
      { title: 'Rules Before AI', description: 'Plain rules handle what is predictable; AI is used for reading, summarising and drafting, where it earns its cost.' },
      { title: 'People Approve What Matters', description: 'Price, terms, uncertain merges and scoring changes always go to a person.' },
      { title: 'Built to Be Watched', description: 'Error handling, alerts to a named owner and a log of what each workflow did are part of every build.' },
      { title: 'Documented Hand-Over', description: 'Rules, workflows and AI prompts are documented and handed over in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'Getting Started With Your AI Sales CRM',
    intro:
      'Implementation follows the same staged process we use for all [AI workflow automation](/services/ai-workflow-automation) projects. You approve the map and the rules before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'A no-obligation review of your lead sources, CRM setup and the AI features your plan already includes.' },
      { title: 'Rules and Mapping', description: 'We agree the definition of a qualified lead, scoring, routing, stages, consent handling and approval points.' },
      { title: 'Build', description: 'Workflows, matching, scoring and AI steps are built in your CRM, in a sandbox where the platform allows.' },
      { title: 'Testing', description: 'Real past enquiries are run through every rule, including duplicates, opt-outs and leads that match no territory.' },
      { title: 'Staged Launch', description: 'One source or one team first, alongside the old process, with alerts to a named owner.' },
      { title: 'Review and Adjust', description: 'Scores and routing are reviewed against outcomes and adjusted with your approval; support terms are set in your quote.' },
    ],
    note: 'After the free audit you receive a written quote listing the scope, deliverables, platform and usage costs, support terms and a timeline for each stage.',
  },

  cta: {
    bandHeading: 'See what your CRM could do for your sales team',
    heading: 'Make Your CRM Work as Hard as Your Reps',
    description:
      'Book a free, no-obligation audit. We will review your lead flow, your CRM and the AI features you already pay for, show you which steps are worth automating first, and tell you plainly which are not.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'The AI Sales CRM Suite',
    heading: 'Explore the Five Products in the Suite',
    intro:
      'Each product can be built on its own or as part of the full system. Start with the stage of your sales process that loses the most time.',
    items: [
      {
        title: 'AI Sales Automation Software',
        description: 'Sequences, meeting booking, proposal drafts and stage updates for the busywork between calls.',
        href: '/products/ai-sales-crm/ai-sales-automation-software',
      },
      {
        title: 'AI CRM Software',
        description: 'Records that are matched, enriched and kept current, so the CRM can be trusted.',
        href: '/products/ai-sales-crm/ai-crm-software',
      },
      {
        title: 'AI Lead Generation Tools',
        description: 'Capture every inbound enquiry from forms, chat and email, and qualify it before it reaches sales.',
        href: '/products/ai-sales-crm/ai-lead-generation-tools',
      },
      {
        title: 'AI Lead Management Software',
        description: 'Scoring, routing and tracking so every lead has an owner, a priority and a next step.',
        href: '/products/ai-sales-crm/ai-lead-management-software',
      },
      {
        title: 'AI Sales Assistant',
        description: 'Call summaries, next-step suggestions and email and proposal drafts for each rep to review.',
        href: '/products/ai-sales-crm/ai-sales-assistant',
      },
    ],
  },

  faqHeading: 'AI Sales CRM: Frequently Asked Questions',
  faqSideText: 'Have a question about your own CRM? Book a free audit and we will answer it for your sales process.',
  faqs: [
    {
      question: 'What is an AI sales CRM?',
      answer:
        'An AI sales CRM is a sales CRM with an AI layer that captures and matches leads, scores and routes them, starts approved follow-up, summarises calls and emails, and keeps deal stages current. Clickmasters builds that layer inside the CRM you already use rather than selling a new one.',
    },
    {
      question: 'How is an AI sales CRM different from a regular CRM?',
      answer:
        'A regular CRM stores what people type and runs fixed rules. An AI sales CRM also reads free text, suggests duplicate matches, explains lead scores, drafts replies and summaries for review, and flags deals that have gone stale. Plain rules still do most of the predictable work, because they are cheaper and easier to audit.',
    },
    {
      question: 'Do we need to switch CRMs to get one?',
      answer:
        'No. We build on HubSpot, Salesforce, Zoho, Pipedrive, Microsoft Dynamics and GoHighLevel. We do not choose CRMs or migrate data between them; if you are mid-migration, we start once the new CRM is live.',
    },
    {
      question: 'Our CRM already has AI features. Why would we need more?',
      answer:
        'You may not. Many teams pay for AI features nobody has configured. In the audit we list what your plan already includes and what it would cost to run, and we only build custom steps where the built-in features cannot do the job, for example when data sits outside the CRM.',
    },
    {
      question: 'How does AI lead scoring work, and can we trust it?',
      answer:
        'We build scores from fit and intent rules you agree with your sales lead, and AI reads free-text enquiries to fill in the facts those rules need. The record shows which rules produced the score. Scores are reviewed against real outcomes after launch, and they set the order of follow-up rather than deciding who is refused.',
    },
    {
      question: 'Can it automate follow-up emails?',
      answer:
        'Yes, for people who contacted you or agreed to hear from you. Sequences use templates you approve, stop on a reply, a booked meeting or an opt-out, and record consent on the contact. We do not build cold email, bought lists or LinkedIn automation.',
    },
    {
      question: 'Is automated sales follow-up legal?',
      answer:
        'It depends on the channel and the country. US commercial email must include an opt-out honoured within 10 business days, marketing calls and texts using an autodialer or AI voice need prior express written consent, and UK rules treat limited companies differently from sole traders. Your counsel should confirm the rules for your markets; we build the consent records and stop conditions.',
    },
    {
      question: 'Will AI replace our sales reps?',
      answer:
        'No. AI handles reading, summarising, drafting and data upkeep. People agree the rules, decide on leads outside them, approve anything on price or terms, confirm call summaries and run every closing conversation.',
    },
    {
      question: 'Is an AI sales CRM worth it for a small business?',
      answer:
        'Often, if enquiries are being lost or answered late. Small teams usually start with one or two lead sources, a simple score and a short follow-up sequence. If you only get a few enquiries a month and one person handles them well, a tidy CRM with plain workflows may be enough, and we will say so.',
    },
    {
      question: 'How do you keep the pipeline accurate?',
      answer:
        'Each stage is tied to an event that can be checked, such as a meeting booked, a proposal sent or a contract issued. Events move the stage and create the next task, deals with no activity or a past close date are flagged, and closing a deal asks for a reason from a fixed list.',
    },
    {
      question: 'What happens to our data and the AI prompts?',
      answer:
        'Everything is built in your accounts. Customer data stays in your CRM and the tools you approve, AI providers are chosen with data-use settings agreed during design, and the rules, workflows and prompts are documented and handed over to you.',
    },
    {
      question: 'How much does an AI sales CRM cost and how long does it take?',
      answer:
        'It depends on the number of lead sources, integrations, AI steps and your CRM plan, and the CRM vendor bills its own AI features separately. After the free audit you receive a written quote with scope, deliverables, platform and usage costs, support terms and a timeline for each stage.',
    },
  ],
};
