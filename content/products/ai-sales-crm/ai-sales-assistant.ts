// content/products/ai-sales-crm/ai-sales-assistant.ts
// Copy + SEO for /products/ai-sales-crm/ai-sales-assistant.
// Rewritten 10 December 2026. Package: seo-content/products-ai-sales-assistant-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the AI that works WITH reps (call and meeting notes, CRM updates, follow-up drafts, meeting prep) and
//   the AI sales agents that contact prospects. Owned elsewhere: the CRM record itself (ai-crm-software), sequences
//   (ai-sales-automation-software), lead scoring/routing (ai-lead-management-software), finding leads
//   (ai-lead-generation-tools), the CRM-wide AI layer and built-in CRM AI billing (the /products/ai-sales-crm parent).
// - Same controls as the parent: reps approve every AI-drafted message and every CRM update in what we build; no
//   agent sends without review unless the client decides otherwise in writing; consented follow-up only.
// - Vendor facts are dated and sourced (HubSpot, Salesforce, Microsoft, Zoom, Google Meet, Gong, Outreach).
//   Salesforce Einstein Trust Layer and call-summary facts are NOT stated (pages would not load). No vendor prices.
// - Rules quoted: 18 USC 2511(2)(d) (govinfo 2023 edition), Florida s.934.03, FCC 24-17, FTC CAN-SPAM guide,
//   PECR regs 21 and 22, UK GDPR Art 21, EU AI Act Art 50(1) (NO application date stated: unverified).
// - No statistics, percentages, hours saved, quota claims, testimonials, client names, guarantees. Not legal
//   advice. The worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_SALES_ASSISTANT_PATH = '/products/ai-sales-crm/ai-sales-assistant';

export const aiSalesAssistantSeo: HubSeo = {
  name: 'AI Sales Assistant',
  path: AI_SALES_ASSISTANT_PATH,
  title: 'AI Sales Assistant: A Practical Guide | Clickmasters',
  description:
    'What an AI sales assistant does for reps: call notes, CRM updates, follow-up drafts and meeting prep, AI sales agents, recording consent and the review to keep.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Sales CRM', path: '/products/ai-sales-crm' },
    { name: 'AI Sales Assistant', path: AI_SALES_ASSISTANT_PATH },
  ],
};

export const aiSalesAssistantKeywords = [
  'AI sales assistant',
  'AI assistant for sales reps',
  'AI sales agent',
  'AI SDR',
  'AI sales copilot',
  'AI call summaries',
  'AI meeting notes to CRM',
  'AI follow-up emails',
  'AI meeting prep',
  'CRM updates from calls',
  'call recording consent',
  'AI outreach review',
  'sales email rules',
  'AI training on CRM data',
  'how to measure an AI sales assistant',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI sales CRM', href: '/products/ai-sales-crm', section: 'What Is an AI Sales Assistant?' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'What Is an AI Sales Assistant?' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'AI Sales Assistant vs AI Sales Agent' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'AI Sales Assistant vs AI Sales Agent' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build for Your Reps' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What the Assistant Does and What Reps Keep' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'CRM Updates From Calls Without Polluting the Record' },
  { anchor: 'AI lead management software', href: '/products/ai-sales-crm/ai-lead-management-software', section: 'AI SDR Agents and Outreach Review' },
  { anchor: 'AI lead generation tools', href: '/products/ai-sales-crm/ai-lead-generation-tools', section: 'AI SDR Agents and Outreach Review' },
  { anchor: 'AI sales automation software', href: '/products/ai-sales-crm/ai-sales-automation-software', section: 'Sales Email Rules for AI Outreach' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Sales Email Rules for AI Outreach' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Telling Prospects They Are Talking to AI' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'AI Training on CRM Data' },
  { anchor: 'sales automation', href: '/solutions/sales-automation', section: 'Example: A 12-Rep Software Reseller' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where the Assistant Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Assistant Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Assistant Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Assistant Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up an AI Sales Assistant' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set Up an AI Sales Assistant' },
] as const;

export const aiSalesAssistant: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Sales Assistant',
    heading: 'AI Sales Assistant That Drafts While Reps Decide',
    accentWords: 3,
    subheading:
      'Your CRM, meeting tool and email probably already offer an AI sales assistant. This guide explains what those assistants and the newer AI sales agents actually do, where they go wrong, the consent and email rules that apply, and the review steps we build so nothing reaches a prospect or the CRM without a rep’s approval.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-sales-assistant/og.webp',
    imageAlt:
      'AI sales assistant explained by Clickmasters: call summaries, CRM updates, follow-up drafts and meeting prep, each reviewed by a sales rep before anything is saved or sent',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Call notes drafted', 'CRM updates approved', 'Follow-ups reviewed', 'Meeting prep ready', 'Recording consent handled', 'Agents on review'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is an AI Sales Assistant?',
    paragraphs: [
      'An AI sales assistant is AI that does the admin around selling for a sales rep: it records and summarises calls and meetings, suggests CRM updates from what was said, drafts follow-up emails, and prepares a brief before the next meeting. An AI assistant for sales reps saves the time spent typing notes, updating fields and writing the same email again, so more of the day goes on talking to customers.',
      'Most sales teams already have one, or several. HubSpot, Salesforce and Microsoft each offer assistants inside their tools, and meeting platforms such as Zoom, Teams and Google Meet now summarise calls themselves. So the useful questions are which assistant to use, what it is allowed to do without a person, and how its output reaches the CRM. That is what this page covers.',
      'The assistant sits on top of the record. How AI works across the whole CRM is covered on our [AI sales CRM](/products/ai-sales-crm) page, and keeping the record itself clean is covered on our [AI CRM software](/products/ai-sales-crm/ai-crm-software) page.',
    ],
    problems: [
      'Reps spend the end of each day typing call notes.',
      'CRM fields go stale because updating them is nobody’s favourite job.',
      'Follow-up emails go out late, or not at all.',
      'Meeting prep means opening five tabs before every call.',
      'Several AI note-takers join the same call.',
      'Nobody is sure what the AI sales agent sent last week.',
    ],
  },

  explainer: {
    eyebrow: 'Two Kinds',
    heading: 'AI Sales Assistant vs AI Sales Agent',
    paragraphs: [
      'The two terms are used loosely, but the difference matters. An AI sales assistant, sometimes sold as an AI sales copilot, drafts and suggests, and the rep saves and sends. Microsoft’s documentation for its Sales agent in Outlook is typical: the rep reviews the generated email, selects Keep it, edits it and then sends it, and saving an email or meeting to the CRM is something the rep chooses to do. Outreach tells users of its email assistant to review the generated content, make changes and then click Send.',
      'An AI sales agent can act on its own. HubSpot’s prospecting agent detects companies that match the buying signals you choose, identifies contacts and generates personalised outreach, and it offers two modes: review and approve each message before it goes out, or send without review. Salesforce’s Engagement agent, formerly its SDR agent, can review the first email or every email, with a review window of up to 14 days, after which unreviewed outreach is either cancelled or sent anyway, depending on the setting. In other words, review is a setting someone has to choose.',
      'Both follow the same principles as the other [AI agents](/solutions/ai-agents) we design: a defined job, clear limits and a hand-off to a person. When a team needs an agent built to its own rules, that is [AI agent development](/products/ai-agents-platforms/ai-agent-development).',
    ],
    points: [
      { title: 'Assistant', description: 'Drafts and suggests; the rep saves and sends.' },
      { title: 'Copilot', description: 'Another name for an assistant inside a work tool.' },
      { title: 'Agent', description: 'Can research, write and send on its own.' },
      { title: 'Review Mode', description: 'Each message approved before sending.' },
      { title: 'Send Without Review', description: 'A setting, never our default.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build for Your Reps',
    intro:
      'We configure the assistant features you already pay for and connect them with [AI workflow automation](/services/ai-workflow-automation) where they stop. Every output is a draft or a suggestion a rep approves.',
    items: [
      { title: 'Call and Meeting Notes', description: 'Summaries, decisions and next steps from recorded calls, filed on the right deal.' },
      { title: 'Suggested CRM Updates', description: 'Stage, next step and key fields proposed for the rep to approve or reject.' },
      { title: 'Follow-Up Drafts', description: 'An email draft from the conversation, ready for the rep to edit and send.' },
      { title: 'Meeting Prep', description: 'A short brief from CRM history, open deals and recent emails before each meeting.' },
      { title: 'Recording Consent', description: 'Notices, consent pages and exclusions set up before anything is recorded.' },
      { title: 'Agent Guardrails', description: 'Review mode on, audiences limited, suppression lists respected.' },
      { title: 'One Note-Taker', description: 'One recording tool per call, chosen and configured for the team.' },
      { title: 'Usage Review', description: 'What the assistant drafted, what reps changed and what was sent.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Sales Call, Start to Finish',
    intro: 'The path for a single discovery call. Every step that reaches a prospect or the CRM waits for the rep.',
    steps: [
      { title: 'Brief Prepared', description: 'Before the call, a summary of the account, open deals and last contact.' },
      { title: 'Consent Handled', description: 'Participants told the call is recorded, with consent where required.' },
      { title: 'Call Recorded', description: 'One note-taker records and transcribes.' },
      { title: 'Summary Drafted', description: 'Key points, objections, decisions and next steps.' },
      { title: 'Updates Suggested', description: 'Deal stage, next step and fields proposed from the conversation.' },
      { title: 'Rep Approves', description: 'The rep accepts, edits or rejects each suggestion.' },
      { title: 'Follow-Up Drafted', description: 'An email draft the rep edits and sends.' },
      { title: 'Task Created', description: 'The next action scheduled in the CRM.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What an AI Sales Assistant Gives the Team',
    intro: 'The gain is time moved from admin back to customers, with a record people can trust.',
    items: [
      { title: 'Less Typing', description: 'Notes and summaries drafted from the call itself.' },
      { title: 'A Current CRM', description: 'Fields updated the same day, approved by the rep.' },
      { title: 'Faster Follow-Up', description: 'Drafts ready minutes after the call.' },
      { title: 'Better Prepared Calls', description: 'A brief in hand before every meeting.' },
      { title: 'Easier Handovers', description: 'Anyone picking up a deal sees what was said.' },
      { title: 'Controlled Outreach', description: 'Agents send nothing a person has not approved.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the Assistant Does and What Reps Keep',
    paragraphs: [
      'The assistant is good at turning a conversation into text and structure. It is less reliable at judgment: whether a prospect is really interested, whether an objection is serious, what to say next. Microsoft’s own documentation warns that AI can misinterpret nuance, sarcasm or context, and that sentiment insights should be used as a supporting signal only. Research on automation bias, covered on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page, shows people tend to accept what software proposes, so we keep suggestions visible as suggestions and ask reps to check them against what they heard.',
      'Some things stay with the rep: what is promised to a customer, pricing and discounts, the forecast, and any message that goes out under their name.',
    ],
    aiDoes: [
      'Records and transcribes calls',
      'Drafts summaries and next steps',
      'Suggests CRM field updates',
      'Drafts follow-up emails',
      'Prepares meeting briefs',
      'Flags deals with no next step',
    ],
    peopleDo: [
      'Approve every CRM update',
      'Edit and send every email',
      'Judge interest and fit',
      'Set prices and terms',
      'Own the forecast',
      'Decide agent settings',
    ],
  },

  spotlight: {
    eyebrow: 'Recording',
    heading: 'Call Recording Consent and AI Note-Takers',
    paragraphs: [
      'AI call summaries start with a recording, and recording has rules. US federal law allows a person who is a party to a call, or who has the consent of one party, to record it. Some states require more: Florida, for example, allows interception only when all of the parties have given prior consent, and makes unlawful interception a felony. Rules elsewhere differ again. The platforms say so themselves: HubSpot tells users to review call recording laws for their area and says the customer is responsible for establishing the legal basis for processing, and Microsoft notes that depending on your region you may need everyone’s permission before recording.',
      'The tools give you controls to use. Teams notifies all participants when recording starts and lets admins require explicit recording consent; its audio announcements are off by default. Google Meet tells participants when notes are being taken. HubSpot’s Notetaker announces itself by audio, chat and pop-up, and can ask for consent by email before the meeting, recording nothing if anyone declines or does not reply. Gong lets admins set consent profiles by region, with a consent page, a spoken announcement and a pre-call email. We set these up before the first recording and choose one note-taker per call, so a prospect does not see three bots join. This is not legal advice.',
    ],
    points: [
      { title: 'One-Party or All-Party', description: 'Know which rule applies to each call.' },
      { title: 'Notices On', description: 'Announcements and banners configured, not left at defaults.' },
      { title: 'Consent Where Needed', description: 'Consent pages or emails for regions that require them.' },
      { title: 'One Note-Taker', description: 'A single recording tool per call.' },
      { title: 'Easy to Decline', description: 'Prospects can say no and the call goes ahead unrecorded.' },
    ],
  },

  extras: [
    {
      eyebrow: 'The CRM',
      heading: 'CRM Updates From Calls Without Polluting the Record',
      accentWords: 5,
      paragraphs: [
        'CRM updates from calls are the most valuable output of an assistant and the most dangerous. A wrong deal stage or an invented next step spreads into forecasts and reports. The vendors build in a review step for this reason. HubSpot analyses meeting and call transcripts to suggest deal updates, such as deal stage or next activity, which the rep approves or rejects. Microsoft’s Sales agent suggests related accounts and opportunities but leaves saving to the user, and its documentation notes that in Salesforce saving is a one-time action, replies are not saved automatically and each participant must save separately.',
        'We keep the same pattern in anything we build: AI meeting notes to CRM go in as a note, field changes go in as suggestions, and only the rep makes them real. Fields that drive reports, such as stage, amount and close date, are never changed without the rep’s approval. How the record is structured in the first place is part of our [CRM automation](/solutions/crm-automation) work.',
      ],
      points: [
        { title: 'Notes Are Notes', description: 'Summaries filed as notes, not as field values.' },
        { title: 'Fields Are Suggestions', description: 'Stage, amount and dates changed only by the rep.' },
        { title: 'Right Record', description: 'The rep confirms which deal a call belongs to.' },
        { title: 'Saving Rules Known', description: 'Each CRM’s save behaviour checked and explained.' },
      ],
    },
    {
      eyebrow: 'Prep',
      heading: 'AI Meeting Prep and Follow-Up Emails',
      accentWords: 3,
      paragraphs: [
        'AI meeting prep is the least risky place to start. HubSpot’s Breeze Assistant can generate a meeting agenda, summarise key information and suggest discussion topics from CRM data. A good brief fits on one screen: who is coming, what they bought or asked about, open deals and tickets, the last conversation and the agreed next step. Nothing in it goes to the customer, so an error costs little.',
        'AI follow-up emails carry more risk because they go out under the rep’s name. HubSpot describes creating a draft follow-up from the meeting conversation that the rep reviews and edits before sending; Microsoft’s Sales agent drafts an email from the Teams recap that the rep reviews and updates before sending. One limit worth knowing: Microsoft’s email drafting can use contact, lead, account, opportunity and product records, but not cases, events, notes, activity history or custom objects. We check what each draft can and cannot see, so reps know what to add themselves.',
      ],
      points: [
        { title: 'Brief on One Screen', description: 'People, history, open deals, last next step.' },
        { title: 'Drafts, Not Sends', description: 'Follow-ups edited and sent by the rep.' },
        { title: 'Know the Blind Spots', description: 'What data each draft can and cannot use.' },
        { title: 'Promises Checked', description: 'Prices, dates and commitments confirmed by the rep.' },
      ],
    },
    {
      eyebrow: 'Agents',
      heading: 'AI SDR Agents and Outreach Review',
      accentWords: 3,
      paragraphs: [
        'An AI SDR, or sales development agent, researches prospects and writes first-touch outreach. The appeal is obvious and so is the risk: an agent that sends without review can put hundreds of poorly judged emails out under your name before anyone notices. HubSpot’s prospecting agent and Salesforce’s Engagement agent both offer review settings, and Salesforce lets only the record owner approve emails sent on their behalf.',
        'AI outreach review is our default for any agent: review mode on, a limited audience to start, suppression lists and opt-outs checked before each send, and a named person reading what goes out. If the team later decides some messages can go without review, that is written down with the conditions. Which leads an agent should contact is a question for [AI lead management software](/products/ai-sales-crm/ai-lead-management-software), and where those leads come from is covered by [AI lead generation tools](/products/ai-sales-crm/ai-lead-generation-tools).',
      ],
      points: [
        { title: 'Review Mode On', description: 'Every message approved before it goes out.' },
        { title: 'Small Audience First', description: 'A narrow segment until quality is proven.' },
        { title: 'Suppression Checked', description: 'Opt-outs and do-not-contact lists respected.' },
        { title: 'Owner Approves', description: 'Messages sent as a rep are approved by that rep.' },
      ],
    },
    {
      eyebrow: 'Email Rules',
      heading: 'Sales Email Rules for AI Outreach',
      accentWords: 3,
      paragraphs: [
        'AI-written outreach follows the same sales email rules as any other. In the US, the FTC’s CAN-SPAM guide says the law makes no exception for business-to-business email, forbids false or misleading header information and deceptive subject lines, requires a valid physical postal address and a way to opt out, requires opt-outs to be honoured within 10 business days, and says you cannot contract away your responsibility to a vendor. In the UK, PECR regulation 22 requires prior consent for unsolicited marketing email to individual subscribers, with a narrow soft opt-in for existing customers, and UK GDPR gives people the right to object to direct marketing at any time.',
        'Calls are stricter where AI voices are involved. The FCC confirmed in 2024 that AI-generated voices count as an artificial or prerecorded voice under the TCPA, so such calls need the called party’s prior express consent. In the UK, marketing calls must show a number and must not go to people who have opted out or are on the preference register. Sequences and cadences themselves are covered by [AI sales automation software](/products/ai-sales-crm/ai-sales-automation-software); AI phone calls, where they make sense, are built with our [AI voice agents](/services/ai-voice-agents) service. This is not legal advice.',
      ],
      points: [
        { title: 'B2B Is Covered', description: 'CAN-SPAM has no business-to-business exception.' },
        { title: 'Honest Headers and Subjects', description: 'No misleading senders or subject lines.' },
        { title: 'Opt-Outs Honoured', description: 'Within 10 business days in the US.' },
        { title: 'UK Consent', description: 'Prior consent for marketing email to individuals.' },
        { title: 'AI Voice Calls', description: 'Prior express consent under the TCPA.' },
      ],
    },
    {
      eyebrow: 'Disclosure',
      heading: 'Telling Prospects They Are Talking to AI',
      accentWords: 3,
      paragraphs: [
        'When an AI system talks to a prospect directly, in a chat window or by voice, people should know. The EU AI Act requires providers to design AI systems that interact directly with people so that those people are informed they are interacting with an AI system, unless that is obvious from the context, and the information must be given at the latest at the first interaction. In California, existing law makes it unlawful to use a bot online to mislead someone about its artificial identity in order to encourage a sale, unless the bot is disclosed.',
        'So every AI that speaks for your team in what we build says it is AI at the start, offers a person, and hands over when asked. Website chat for qualifying inbound leads is built with our [AI chatbots](/services/ai-chatbots) service on the same terms. Emails drafted by an assistant and sent by a rep are the rep’s own messages, but if an agent sends on its own, the disclosure question applies there too.',
      ],
      points: [
        { title: 'Said at the Start', description: 'The prospect knows from the first message.' },
        { title: 'A Person on Request', description: 'Hand-over whenever someone asks.' },
        { title: 'Same for Voice', description: 'AI calls identify themselves too.' },
        { title: 'Agent Emails', description: 'Disclosure considered when no rep reviews.' },
      ],
    },
    {
      eyebrow: 'Data',
      heading: 'AI Training on CRM Data',
      accentWords: 4,
      paragraphs: [
        'Before switching on any assistant, check what happens to your data. HubSpot’s documentation says it may use customer data to train and improve its own AI models, that the setting is on by default, and that Super Admins can opt out at any time; it does not allow third-party AI providers to train on customer data, and accounts with Sensitive Data turned on are opted out. Zoom says it does not use customers’ audio, video, chat or other communications to train its own or third-party AI models unless authorised through account settings.',
        'These terms change, so we check them for each tool in the audit and record your decision. Recorded calls also hold personal data about prospects, so we agree how long recordings and transcripts are kept. A short written AI policy for the sales team, covering what may be recorded, what agents may do and who approves what, is a good first step; our [AI strategy and advisory](/services/ai-strategy-advisory) work can help.',
      ],
      points: [
        { title: 'Training Settings Checked', description: 'Each vendor’s default recorded and decided.' },
        { title: 'Retention Agreed', description: 'How long recordings and transcripts are kept.' },
        { title: 'Sensitive Calls Excluded', description: 'Some meetings never recorded.' },
        { title: 'Policy Written', description: 'What the team may record and automate.' },
      ],
    },
    {
      eyebrow: 'Measuring',
      heading: 'How to Measure an AI Sales Assistant',
      accentWords: 3,
      paragraphs: [
        'Vendor figures about time saved are measured on their customers, not on you. How to measure an AI sales assistant is simple if you start before switching it on: record how long reps spend on notes and CRM updates, how soon follow-ups go out, and how complete key fields are on open deals. Measure the same things after a few weeks.',
        'Track quality too. How often do reps reject or heavily edit a suggested update? Which summaries were wrong, and why? Rejections are useful: they show where the assistant needs better instructions, or where a task should go back to the rep altogether.',
      ],
      points: [
        { title: 'Baseline First', description: 'Measure before switching anything on.' },
        { title: 'Time and Speed', description: 'Admin time and time to follow-up.' },
        { title: 'Record Quality', description: 'Key fields complete and current.' },
        { title: 'Rejection Rate', description: 'How often reps change the AI’s suggestions.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A 12-Rep Software Reseller',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A software reseller with 12 reps sells to businesses in the UK and the US, uses HubSpot and runs calls in Teams. Some reps use one note-taker, some another, and some none. Notes are patchy, deal stages lag, and a trial of an AI prospecting agent was paused after it emailed existing customers.',
        'The team chooses one note-taker and sets up recording notices, with consent emails before calls with prospects in states that require all-party consent. Summaries are filed as notes on the deal, and suggested stage and next-step changes wait for the rep’s approval. Follow-up drafts are ready after each call. The prospecting agent is restarted in review mode for one segment, with existing customers and opted-out contacts excluded. The team measures admin time and field completeness before and after. Quote and hand-off steps after the deal is won are covered by our [sales automation](/solutions/sales-automation) work.',
      ],
      points: [
        { title: 'One Note-Taker', description: 'Chosen and configured for everyone.' },
        { title: 'Consent by Region', description: 'Emails before calls where needed.' },
        { title: 'Updates Approved', description: 'Stages change only when reps say so.' },
        { title: 'Agent on Review', description: 'One segment, customers excluded.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who an AI Sales Assistant Suits',
    items: [
      { title: 'B2B Sales Teams', description: 'Reps running many calls and meetings each week.' },
      { title: 'Sales Managers', description: 'Leaders who want a current CRM without chasing reps.' },
      { title: 'Account Managers', description: 'People handing accounts between colleagues.' },
      { title: 'Founders Who Sell', description: 'Small teams with no time for admin.' },
      { title: 'Teams Trying AI Agents', description: 'Companies testing AI outreach and wanting controls.' },
      { title: 'Regulated Sellers', description: 'Teams selling where recording and email rules are strict.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Assistant Runs',
    paragraphs: [
      'We start with the assistant features in the tools you already have, such as [HubSpot](/platforms/hubspot-automation-services), Salesforce or Microsoft 365, and connect what they do not cover with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services). Where we add our own drafting step, it uses an AI model from OpenAI, Anthropic or Google, and its output still goes to the rep for approval.',
      'Each connection depends on your CRM and meeting tools offering an API or integration, which is confirmed during discovery.',
    ],
    groups: [
      { label: 'CRMs', items: ['HubSpot', 'Salesforce', 'Dynamics 365 Sales', 'Pipedrive'] },
      { label: 'Meetings and Calls', items: ['Microsoft Teams', 'Zoom', 'Google Meet', 'CRM calling'] },
      { label: 'Assistants', items: ['HubSpot Breeze', 'Microsoft Sales agent', 'Salesforce Agentforce'] },
      { label: 'Email', items: ['Outlook', 'Gmail', 'Sales engagement tools'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for an AI Sales Assistant',
    intro: 'We set up assistants that save reps time and never act on a prospect or the CRM without a rep’s say.',
    items: [
      { title: 'Built-In Features First', description: 'We use the assistant you already pay for before adding anything.' },
      { title: 'Reps Approve', description: 'Every update and email reviewed by the rep.' },
      { title: 'Consent Set Up', description: 'Recording notices and consent configured before the first call.' },
      { title: 'Yours to Keep', description: 'Built in your accounts, with documentation you own.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up an AI Sales Assistant',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of how your reps record calls, update the CRM and follow up today, and which assistant features you already have. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Your CRM, meeting tools, existing assistants, agents and data settings.' },
      { title: 'Strategy and Mapping', description: 'What is recorded, what is suggested, what reps approve, agreed in writing.' },
      { title: 'Development', description: 'Assistants configured and gaps connected in your accounts.' },
      { title: 'Testing', description: 'Past calls run through to check summaries and suggested updates.' },
      { title: 'Deployment', description: 'Live with a few reps first, with feedback each week.' },
      { title: 'Monitoring and Improvement', description: 'Rejections and errors reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a list of the AI features switched on in your CRM and meeting tools, and one recent call summary, to the audit.',
  },

  cta: {
    bandHeading: 'Less admin, more selling',
    heading: 'Give Your Reps Their Afternoons Back',
    description:
      'Book a free automation audit. We will look at the assistant features you already have, how calls reach the CRM, and where a reviewed AI workflow would save your team time.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Sales Assistant: Common Questions',
  faqSideText: 'Not sure which AI features are switched on in your CRM? Bring a screenshot of your settings to a free audit.',
  faqs: [
    {
      question: 'What is an AI sales assistant?',
      answer:
        'AI that handles the admin around selling: call and meeting summaries, suggested CRM updates, follow-up drafts and meeting prep. The rep reviews what it produces, saves what is right and sends the emails.',
    },
    {
      question: 'What is the difference between an AI sales assistant and an AI sales agent?',
      answer:
        'An assistant drafts and suggests for a rep. An agent can research prospects, write and send messages on its own. Agents usually offer a review mode, and we keep it switched on.',
    },
    {
      question: 'Will the AI update our CRM by itself?',
      answer:
        'Not in what we build. Summaries are filed as notes, and field changes such as deal stage or close date are suggestions the rep approves or rejects.',
    },
    {
      question: 'Is it legal to record sales calls?',
      answer:
        'It depends on where the people on the call are. US federal law allows one-party consent, some states require all parties to consent, and other countries have their own rules. We set up notices and consent for your regions. This is not legal advice.',
    },
    {
      question: 'Do prospects have to be told about AI note-takers?',
      answer:
        'Meeting tools show notices when recording or notes start, and some can ask for consent beforehand. Where the law requires consent, we configure it so the call is not recorded unless people agree.',
    },
    {
      question: 'Can an AI SDR send emails without anyone checking?',
      answer:
        'Some can, if that setting is chosen. We switch review mode on, start with a narrow audience and check opt-outs before every send.',
    },
    {
      question: 'Do email marketing rules apply to AI-written emails?',
      answer:
        'Yes, exactly as to any other email. In the US, CAN-SPAM covers business-to-business email too; in the UK, marketing email to individuals generally needs prior consent.',
    },
    {
      question: 'Does the AI train on our CRM data?',
      answer:
        'It depends on the vendor and your settings. HubSpot, for example, may train its own models on customer data by default, with an opt-out. We check each tool’s terms and record your choice.',
    },
    {
      question: 'Which AI sales assistant should we use?',
      answer:
        'Usually the one built into the CRM and meeting tools you already use, configured properly. We add our own workflow only where those stop.',
    },
    {
      question: 'Can the assistant make calls for us?',
      answer:
        'AI voice calls are possible, but in the US they need the called party’s prior express consent. We build them only for consented contacts, and the AI says it is AI at the start.',
    },
    {
      question: 'How do we know it is working?',
      answer:
        'Measure admin time, follow-up speed and CRM field completeness before switching it on, then again after a few weeks. Track how often reps reject or change suggestions.',
    },
    {
      question: 'Will it replace our sales reps?',
      answer:
        'No. It removes admin so reps spend more time with customers. Judgment, promises, pricing and relationships stay with people.',
    },
  ],
};
