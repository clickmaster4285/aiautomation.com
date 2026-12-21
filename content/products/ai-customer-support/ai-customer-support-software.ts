// content/products/ai-customer-support/ai-customer-support-software.ts
// Copy + SEO for /products/ai-customer-support/ai-customer-support-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-customer-support-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is help desk AI from the support TEAM's side: agent assist (reply suggestions, summaries, tone), the
//   knowledge base (gaps, drafting articles), AI quality assurance, readiness (history, languages), admin and data
//   controls, and choosing between built-in AI, a new help desk or workflows. Owned elsewhere: the parent owns "AI
//   customer support" and built-in billing per resolution; ai-chatbot-software owns customer-facing bot software and
//   billed-resolution definitions; ai-customer-service-automation owns classification, routing and workflow; the
//   /solutions/customer-support-automation hub owns help desk and ticket automation. Triage is covered briefly here
//   and linked out.
// - Same controls as the parent: agents review and send AI-drafted replies in what we build; AI QA scores are never
//   used on their own for decisions about staff.
// - Vendor facts are dated and sourced (Zendesk, Intercom, Freshdesk/Freshworks, HubSpot, Salesforce, Help Scout).
//   NOT stated (unverified on 10 Dec 2026): Moffatt v Air Canada wording, ISO/IEC 42001, EAA coverage of support
//   channels, Salesforce Case Classification minimums, Zendesk suggested-first-replies retirement. No vendor prices.
// - No statistics, percentages, resolution rates, testimonials, client names, guarantees. Not legal advice. The
//   worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_CUSTOMER_SUPPORT_SOFTWARE_PATH = '/products/ai-customer-support/ai-customer-support-software';

export const aiCustomerSupportSoftwareSeo: HubSeo = {
  name: 'AI Customer Support Software',
  path: AI_CUSTOMER_SUPPORT_SOFTWARE_PATH,
  title: 'AI Customer Support Software: A Team Guide | Clickmasters',
  description:
    'AI customer support software for help desk teams: reply suggestions, summaries, knowledge gaps and AI QA, what is built in, and the controls to keep.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Customer Support', path: '/products/ai-customer-support' },
    { name: 'AI Customer Support Software', path: AI_CUSTOMER_SUPPORT_SOFTWARE_PATH },
  ],
};

export const aiCustomerSupportSoftwareKeywords = [
  'AI customer support software',
  'AI customer service software',
  'help desk AI',
  'AI agent assist',
  'AI reply suggestions',
  'AI ticket summaries',
  'AI ticket triage',
  'AI knowledge base software',
  'AI quality assurance for customer support',
  'auto QA scoring',
  'AI training on support data',
  'support AI readiness',
  'switch help desk or add AI',
  'measuring AI in customer support',
  'best AI customer support software',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'What Is AI Customer Support Software?' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'What Is AI Customer Support Software?' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'Help Desk AI: What Comes Built In' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Set Up for Your Support Team' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What AI Does and What Agents Keep' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'AI Knowledge Base Software and Content Gaps' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'AI Ticket Triage, Briefly' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'AI Quality Assurance for Customer Support' },
  { anchor: 'customer service QA automation', href: '/blog/customer-service-qa-automation', section: 'AI Quality Assurance for Customer Support' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'AI Training on Support Data' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Choosing the Best AI Customer Support Software for Your Team' },
  { anchor: 'AI virtual assistant', href: '/products/ai-customer-support/ai-virtual-assistant', section: 'Choosing the Best AI Customer Support Software for Your Team' },
  { anchor: 'AI voice agent', href: '/products/ai-customer-support/ai-voice-agent', section: 'Measuring AI in Customer Support' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Example: A 20-Agent Software Support Team' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where the Support AI Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Support AI Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Support AI Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Support AI Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up Support AI' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set Up Support AI' },
] as const;

export const aiCustomerSupportSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Customer Support Software',
    heading: 'AI Customer Support Software for the People Answering Tickets',
    accentWords: 5,
    subheading:
      'Most help desks now include AI for agents: suggested replies, ticket summaries, tone rewrites, article drafts and automatic quality scoring. This guide explains what those tools actually do, what they need to work, what happens to your data, and the review steps we set up so agents stay in charge of every reply.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-customer-support-software/og.webp',
    imageAlt:
      'AI customer support software explained by Clickmasters: reply suggestions, ticket summaries, knowledge base gaps and AI quality assurance inside a help desk, with agents reviewing every reply',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Reply suggestions reviewed', 'Ticket summaries', 'Knowledge gaps found', 'AI QA with people', 'Data settings checked', 'Agents in charge'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Customer Support Software?',
    paragraphs: [
      'AI customer support software, sometimes called AI customer service software, is the AI built into a help desk to help the team that answers tickets. It suggests replies from your help articles and past answers, summarises long conversations, rewrites a draft in a friendlier or more formal tone, drafts new help articles from solved tickets and scores conversations for quality. The customer usually never sees it; the agent does.',
      'Help desk AI has moved fast. Zendesk, Intercom, Freshdesk, HubSpot, Salesforce and Help Scout each document a set of agent-facing AI features, and many are switched on by default or sold as an add-on to the plan you already have. So the practical work is rarely buying new software. It is deciding which features to use, preparing the content and history they depend on, and setting the rules for review.',
      'This page covers the team side of our [AI customer support](/products/ai-customer-support) work. Software that answers customers directly, such as a website bot, is covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page.',
    ],
    problems: [
      'Agents rewrite the same answers all day.',
      'Long threads take minutes to read before anyone can reply.',
      'The help centre is out of date and nobody knows which articles are missing.',
      'Only a small share of conversations is ever reviewed for quality.',
      'AI features are switched on, but nobody decided how they should be used.',
      'Nobody is sure whether ticket data is used to train the vendor’s AI.',
    ],
  },

  explainer: {
    eyebrow: 'Built In',
    heading: 'Help Desk AI: What Comes Built In',
    paragraphs: [
      'The documentation is consistent on one point: AI for agents drafts and the agent decides. Intercom describes its inbox AI features as agent-facing rather than customer-facing, requiring human input and review, and says Copilot answers can always be edited before being sent. Zendesk says agents review and approve the replies or actions suggested by its auto assist. Salesforce’s Service Replies for Email creates a draft in the composer to review, edit and send. HubSpot’s reply recommendations can be edited, used as they are or dismissed.',
      'Where vendors differ is in what each feature needs and where it works. Zendesk’s auto assist supports messaging and email but cannot be configured for chat or voice. Intercom’s Copilot supports 45 languages, while its translate feature lists 11. Help Scout needs about 100 conversation replies before its AI Drafts start, and Salesforce needs at least one knowledge article in the language you want to reply in. These details decide whether a feature will help your team or sit unused.',
      'Classification and routing, the work that moves a ticket to the right queue, is covered on our [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) page.',
    ],
    points: [
      { title: 'Reply Suggestions', description: 'Drafts from help articles and past answers.' },
      { title: 'Summaries', description: 'Long threads recapped for the next agent.' },
      { title: 'Tone and Rewrite', description: 'Expand, simplify, make friendlier or more formal.' },
      { title: 'Article Drafts', description: 'New help content drafted from solved tickets.' },
      { title: 'Quality Scoring', description: 'Conversations scored against set categories.' },
    ],
  },

  features: {
    eyebrow: 'What We Set Up',
    heading: 'What We Set Up for Your Support Team',
    intro:
      'We configure the AI your help desk already includes and add [AI workflow automation](/services/ai-workflow-automation) only where it stops. Every reply a customer sees is sent by an agent.',
    items: [
      { title: 'Reply Suggestions', description: 'Switched on for the channels and languages where they work, with sources shown.' },
      { title: 'Summaries and Hand-Offs', description: 'Summaries added as internal notes when tickets change hands.' },
      { title: 'Knowledge Clean-Up', description: 'Out-of-date articles fixed before AI starts quoting them.' },
      { title: 'Gap Reports', description: 'Questions with no good article listed for your content owner.' },
      { title: 'Article Drafts', description: 'Drafted from solved tickets, edited and published by a person.' },
      { title: 'AI QA Calibrated', description: 'Scoring categories checked against human reviews.' },
      { title: 'Data Settings Decided', description: 'Training, retention and redaction settings recorded.' },
      { title: 'Usage Reports', description: 'Which suggestions agents use, edit or discard.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Ticket With AI Assist',
    intro: 'The path for a single email ticket. The agent decides at every step the customer sees.',
    steps: [
      { title: 'Ticket Arrives', description: 'Classified and routed by your help desk’s rules.' },
      { title: 'Context Gathered', description: 'Similar solved tickets and relevant articles shown.' },
      { title: 'Summary Ready', description: 'A short recap of a long thread for the agent.' },
      { title: 'Reply Suggested', description: 'A draft built from your articles, with sources.' },
      { title: 'Agent Edits', description: 'The agent checks facts, adjusts tone and adds detail.' },
      { title: 'Agent Sends', description: 'The reply goes out under the agent’s name.' },
      { title: 'Gap Logged', description: 'If no article helped, the question is logged for content.' },
      { title: 'Quality Checked', description: 'After solving, the conversation is scored and sampled for review.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What AI Agent Assist Gives the Team',
    intro: 'The gain is faster, more consistent replies and a help centre that improves itself, with agents still writing to customers.',
    items: [
      { title: 'Less Rewriting', description: 'Common answers drafted, not typed from scratch.' },
      { title: 'Faster Hand-Offs', description: 'Summaries save reading time on long threads.' },
      { title: 'Consistent Answers', description: 'Drafts built from the same approved articles.' },
      { title: 'A Better Help Centre', description: 'Gaps found and filled from real questions.' },
      { title: 'Wider Quality Review', description: 'More conversations checked than manual sampling allows.' },
      { title: 'Faster Onboarding', description: 'New agents learn from suggested answers and sources.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What AI Does and What Agents Keep',
    paragraphs: [
      'AI in support is good at finding and phrasing: the relevant article, a similar solved ticket, a clear summary, a smoother sentence. It is weaker at knowing whether the answer is right for this customer. NIST’s generative AI profile calls the risk confabulation, confidently stated but false content, and warns that users may act on it because of its confident tone. Help Scout says plainly that its summaries can be inaccurate or misleading. Research on automation bias, covered on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page, shows people tend to accept what software suggests, so agents are trained to check the source behind each suggestion, not just the wording.',
      'Some things stay with agents and team leads in every setup we build: refunds, credits and exceptions, anything legal or safety-related, complaints, and any judgment about an individual agent’s performance.',
    ],
    aiDoes: [
      'Suggests replies from approved articles',
      'Summarises long conversations',
      'Rewrites drafts for tone and length',
      'Finds similar solved tickets',
      'Drafts help articles from solved tickets',
      'Scores conversations for quality',
    ],
    peopleDo: [
      'Check facts and send every reply',
      'Decide refunds and exceptions',
      'Handle complaints and sensitive cases',
      'Approve every published article',
      'Calibrate and review quality scores',
      'Make all decisions about staff',
    ],
  },

  spotlight: {
    eyebrow: 'Knowledge',
    heading: 'AI Knowledge Base Software and Content Gaps',
    paragraphs: [
      'Every AI reply is only as good as the articles behind it. HubSpot’s reply recommendations are based on the content sources synced with its customer agent; Salesforce needs a knowledge article in the reply language; Intercom’s Fin uses only the knowledge and procedures you approve. So the first job in any setup is the knowledge base: retire wrong articles, merge duplicates, fill obvious gaps and assign an owner to each topic.',
      'AI knowledge base software now helps with the second job: finding what is missing. Zendesk’s automation potential report can draft an article from the last 90 days of ticket data, which an admin reviews and edits. Freshdesk’s Solution Article Generator drafts help articles from tickets, and its documentation tells users to always review and refine them for accuracy. We add a simple gap log: when an agent finds no useful article, the question is recorded, and the content owner sees the most common gaps each week. Answers drawn from internal documents, rather than the public help centre, are built with our [AI knowledge assistants](/services/ai-knowledge-assistants) approach.',
    ],
    points: [
      { title: 'Clean First', description: 'Wrong and duplicate articles fixed before AI uses them.' },
      { title: 'Owners Named', description: 'Each topic has a person who keeps it current.' },
      { title: 'Gaps Logged', description: 'Unanswered questions recorded as they happen.' },
      { title: 'Drafts Reviewed', description: 'AI-written articles edited and approved before publishing.' },
      { title: 'Weekly Review', description: 'The most common gaps fixed first.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Agent Assist',
      heading: 'AI Reply Suggestions and AI Ticket Summaries',
      accentWords: 3,
      paragraphs: [
        'AI reply suggestions save the most time on common questions and the least on unusual ones. Freshdesk’s Reply Suggester shows its draft as grey text in the editor that the agent inserts or removes, and lets agents check the response against its cited sources before sending. Zendesk’s auto assist lets agents edit a suggestion in their own language and sends the approved message in the customer’s language. Writing tools such as Zendesk’s expand, simplify and tone options are, by its own documentation, enabled by default unless an admin changes the settings, and they ask agents to read the result to check it says what they meant.',
        'AI ticket summaries are most useful at hand-offs: escalation to a specialist, a shift change, or a customer who comes back after a week. Intercom lets teammates edit a summary before adding it as a note; Salesforce’s Work Summaries are generated when a conversation ends and reviewed and saved by the agent by default, though admins can switch on automatic saving without review. We keep review on, because a wrong summary misleads everyone who reads the ticket afterwards.',
      ],
      points: [
        { title: 'Sources Visible', description: 'Agents see which article a suggestion came from.' },
        { title: 'Edit, Then Send', description: 'No suggestion goes out unread.' },
        { title: 'Defaults Checked', description: 'Features on by default reviewed and decided.' },
        { title: 'Summaries Reviewed', description: 'Automatic saving without review left off.' },
      ],
    },
    {
      eyebrow: 'Triage',
      heading: 'AI Ticket Triage, Briefly',
      accentWords: 3,
      paragraphs: [
        'AI ticket triage classifies incoming tickets so they reach the right queue with the right priority. Zendesk’s intelligent triage classifies new tickets by topic, sentiment, language and entities from the subject and first comment, detects around 150 languages, and needs the Copilot add-on to use those classifications in workflows. Freshdesk’s Auto Triage suggests or sets priority, group and type, recommends a minimum of 2,000 tickets of history, and can run in a manual mode where the agent clicks to apply, or an automatic mode.',
        'Two cautions apply. Triage learns from your past tickets, so inconsistent tagging in the past becomes inconsistent triage in future. And automatic mode means a wrong priority is applied with no one seeing it. We start in suggestion mode and compare its choices with the team’s for a few weeks. Routing rules and workflows built on triage are covered by our [customer support automation](/solutions/customer-support-automation) work.',
      ],
      points: [
        { title: 'History Needed', description: 'Some tools need thousands of past tickets.' },
        { title: 'Clean Tags', description: 'Past tagging quality becomes future triage quality.' },
        { title: 'Suggest First', description: 'Manual mode before automatic.' },
        { title: 'Compared With People', description: 'Choices checked against the team’s for weeks.' },
      ],
    },
    {
      eyebrow: 'Quality',
      heading: 'AI Quality Assurance for Customer Support',
      accentWords: 3,
      paragraphs: [
        'AI quality assurance for customer support, often called auto QA scoring, rates conversations against categories such as greeting, empathy, spelling and grammar, closing, solution offered, tone, readability and comprehension, the defaults Zendesk QA lists. For text conversations, Zendesk scores only after a ticket is solved or closed. The benefit is coverage: patterns across thousands of conversations, not a handful of samples. The risk is that a score becomes a judgment about a person. Our guide to [customer service QA automation](/blog/customer-service-qa-automation) covers scorecards, calibration and disputes step by step.',
        'That risk is recognised in law. The EU AI Act lists AI systems intended to monitor and evaluate the performance and behaviour of workers as high-risk, with those obligations applying from 2 December 2027. In the UK, a significant decision about a person based solely on automated processing, with no meaningful human involvement, must come with safeguards including the right to make representations, obtain human intervention and contest it. So in what we set up, AI QA scores guide coaching and sampling, are calibrated against human reviews, and are never used on their own for decisions about pay, discipline or dismissal. Staff records and reviews more generally are covered on our [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software) page. This is not legal advice.',
      ],
      points: [
        { title: 'Coverage, Not Verdicts', description: 'Scores find patterns for coaching.' },
        { title: 'Calibrated', description: 'AI scores compared with human reviewers.' },
        { title: 'People Decide', description: 'No staff decision based on AI scores alone.' },
        { title: 'Agents Informed', description: 'The team knows what is scored and how.' },
      ],
    },
    {
      eyebrow: 'Data',
      heading: 'AI Training on Support Data',
      accentWords: 4,
      paragraphs: [
        'Support tickets hold customers’ names, orders, complaints and sometimes health or financial details, so check what each vendor does with them. Zendesk says it may use service data to develop or refine its own AI models, contractually prohibits third-party model providers from training on it, redacts personal identifiers such as names and email addresses, and automatically excludes the data of customers with a business associate agreement. Intercom says Fin can use anonymised customer data for fine-tuning, which you can opt out of with data deleted within 30 days. Freshworks says it does not use customer data to train third-party models and offers an opt-out from its own model training. HubSpot’s setting for training its own models is on by default, Super Admins can opt out, and previously used data cannot be deleted from trained models. Help Scout says data sent for AI Summarize may be stored by OpenAI for up to 30 days.',
        'We record each setting and your decision during the audit, and revisit them when vendors change their terms. A short AI policy for the support team, covering what may be pasted into AI tools and what must never be, is worth writing first; our [AI strategy and advisory](/services/ai-strategy-advisory) work can help.',
      ],
      points: [
        { title: 'Own-Model Training', description: 'Some vendors train their own models by default.' },
        { title: 'Third Parties', description: 'Most bar model providers from training on your data.' },
        { title: 'Opt-Outs Recorded', description: 'Your decision written down per tool.' },
        { title: 'Sensitive Tickets', description: 'Redaction and exclusions set where needed.' },
      ],
    },
    {
      eyebrow: 'Choosing',
      heading: 'Choosing the Best AI Customer Support Software for Your Team',
      accentWords: 6,
      paragraphs: [
        'There is no single best AI customer support software; there is the right fit for your volume, channels, languages and content. The first decision is whether to switch help desk or add AI to the one you have. Switching makes sense when your current help desk lacks features your team needs regardless of AI. Adding AI makes sense when your help desk already includes it, which is now common. A third route, building workflows around your help desk, fits gaps that neither covers, such as pulling order data from another system into a suggested reply.',
        'Support AI readiness comes down to a few checks: enough ticket history for the features that learn from it, a help centre worth quoting, consistent past tagging, the languages your customers write in, and the channels you need covered. Customer-facing tools are separate decisions: a website bot built with our [AI chatbots service](/services/ai-chatbots), or an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) that handles requests across channels.',
      ],
      points: [
        { title: 'Switch or Add', description: 'Switch only for reasons beyond AI.' },
        { title: 'History', description: 'Enough past tickets for learning features.' },
        { title: 'Content', description: 'A help centre worth quoting.' },
        { title: 'Languages and Channels', description: 'Check each feature supports yours.' },
        { title: 'Build Around', description: 'Workflows for gaps the help desk cannot fill.' },
      ],
    },
    {
      eyebrow: 'Measuring',
      heading: 'Measuring AI in Customer Support',
      accentWords: 3,
      paragraphs: [
        'Measuring AI in customer support starts before anything is switched on: record handling time, first reply time, reopen rate and customer satisfaction for a few weeks. Then watch the same numbers, plus how often agents use, edit or discard suggestions. A high discard rate in one topic usually points to a missing or wrong article.',
        'Be wary of numbers that only measure the AI. The CFPB’s 2023 review of chatbots in consumer finance found they may be useful for basic inquiries but that their effectiveness wanes as problems become more complex, and described doom loops when an issue falls outside a bot’s capabilities. Agent-assist tools fail more quietly, as a slightly wrong reply an agent did not check, so reopen rates and complaints matter as much as speed. Phone support has its own measures, covered on our [AI voice agent](/products/ai-customer-support/ai-voice-agent) page.',
      ],
      points: [
        { title: 'Baseline First', description: 'Measure before switching anything on.' },
        { title: 'Suggestion Use', description: 'Used, edited or discarded, by topic.' },
        { title: 'Reopens and Complaints', description: 'Quality, not only speed.' },
        { title: 'Satisfaction', description: 'Customers’ view alongside the team’s.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A 20-Agent Software Support Team',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A subscription software company has 20 support agents answering email and chat in English and German on Freshdesk. Several AI features came with the plan, some are switched on and some are not, and agents use them unevenly. The help centre has not been reviewed in a year.',
        'The team starts with content: wrong articles fixed, duplicates merged and an owner named for each product area. Reply suggestions are switched on for email and chat, with agents trained to check the cited source. Summaries are added as notes on escalations. Auto triage runs in manual mode for a month and is compared with the team leads’ choices before automatic mode is considered. Training settings are checked and recorded. A small workflow adds each customer’s plan and recent billing events from the billing system to the ticket, so suggestions account for them; that connection is part of our [AI integration services](/products/general-ai-automation/ai-integration-services). AI QA scores feed weekly coaching, with team leads reviewing a sample of each agent’s conversations themselves.',
      ],
      points: [
        { title: 'Content First', description: 'Help centre fixed before suggestions go live.' },
        { title: 'Suggestions With Sources', description: 'Agents check before sending.' },
        { title: 'Triage on Trial', description: 'Manual mode compared with team leads.' },
        { title: 'QA for Coaching', description: 'Scores reviewed by people.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Customer Support Software Suits',
    items: [
      { title: 'Growing Support Teams', description: 'Teams whose volume is rising faster than headcount.' },
      { title: 'Multilingual Support', description: 'Teams answering customers in several languages.' },
      { title: 'Support Leaders', description: 'Managers who want AI used consistently, not ad hoc.' },
      { title: 'QA and Training Leads', description: 'People reviewing quality and coaching agents.' },
      { title: 'Knowledge Managers', description: 'Owners of help centres that need to keep up.' },
      { title: 'Regulated Industries', description: 'Teams that must control what data reaches AI tools.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Support AI Runs',
    paragraphs: [
      'We work inside the help desk you already use, including Zendesk, Intercom, Freshdesk, Salesforce Service Cloud, Help Scout and [HubSpot](/platforms/hubspot-automation-services), and use its own AI first. Where data from other systems needs to reach the agent, we connect it with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services), and use an AI model from OpenAI, Anthropic or Google only for drafts agents review.',
      'Each connection depends on your help desk and other systems offering an API or integration, which is confirmed during discovery.',
    ],
    groups: [
      { label: 'Help Desks', items: ['Zendesk', 'Intercom', 'Freshdesk', 'HubSpot Service Hub', 'Salesforce Service Cloud', 'Help Scout'] },
      { label: 'Knowledge', items: ['Help centres', 'Internal wikis', 'Shared drives'] },
      { label: 'Business Systems', items: ['CRMs', 'Billing systems', 'Order systems'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Team Tools', items: ['Slack', 'Microsoft Teams'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Support AI',
    intro: 'We help support teams get value from the AI they already have, with agents in charge of every reply.',
    items: [
      { title: 'Built-In AI First', description: 'We configure your help desk’s own AI before adding anything.' },
      { title: 'Content Before Features', description: 'The help centre fixed so suggestions are right.' },
      { title: 'Agents Send Every Reply', description: 'Suggestions are drafts, never automatic sends.' },
      { title: 'Yours to Keep', description: 'Settings, workflows and documentation in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Support AI',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your help desk, its AI settings, your help centre and a sample of recent tickets. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the plan before anything changes in your help desk.',
    steps: [
      { title: 'Discovery', description: 'Help desk plan, AI features, data settings, content and ticket history.' },
      { title: 'Strategy and Mapping', description: 'Which features to use, review rules and content work agreed.' },
      { title: 'Development', description: 'Features configured, content fixed and any workflows built.' },
      { title: 'Testing', description: 'Suggestions and summaries checked against past tickets.' },
      { title: 'Deployment', description: 'Live for one team or channel first, with agent feedback.' },
      { title: 'Monitoring and Improvement', description: 'Suggestion use, gaps and quality reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a list of the AI features in your help desk plan and twenty recent tickets to the audit.',
  },

  cta: {
    bandHeading: 'AI your agents actually use',
    heading: 'Get More From the AI Already in Your Help Desk',
    description:
      'Book a free automation audit. We will review your help desk’s AI features, your help centre and your data settings, and show where AI can save your team time with agents in charge.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Customer Support Software: Common Questions',
  faqSideText: 'Not sure which AI features your help desk plan includes? Bring your plan details to a free audit.',
  faqs: [
    {
      question: 'What is AI customer support software?',
      answer:
        'AI built into a help desk to help the support team: reply suggestions, ticket summaries, tone rewrites, article drafts and quality scoring. Agents review and send every reply.',
    },
    {
      question: 'Do we need new software to use AI in support?',
      answer:
        'Usually not. Most major help desks now include agent-facing AI or offer it as an add-on. Switching help desk only makes sense for reasons beyond AI.',
    },
    {
      question: 'Will AI send replies to customers automatically?',
      answer:
        'Not in what we set up for agents. Suggestions are drafts the agent edits and sends. Customer-facing bots that answer on their own are a separate decision with their own rules.',
    },
    {
      question: 'How accurate are AI reply suggestions?',
      answer:
        'They are as good as the articles and past answers behind them. They can be confidently wrong, so agents check the source of each suggestion before sending.',
    },
    {
      question: 'What does AI need to work well in support?',
      answer:
        'A current help centre, enough ticket history for learning features, consistent past tagging, and support for your languages and channels. Some features need thousands of past tickets; others need a knowledge article in each language.',
    },
    {
      question: 'Can AI find gaps in our help centre?',
      answer:
        'Yes. Some help desks draft articles from recent tickets, and we add a log of questions agents could not answer from existing articles. A person edits and approves every article.',
    },
    {
      question: 'What is auto QA scoring?',
      answer:
        'AI rates support conversations against categories such as empathy, tone, solution offered and grammar. It widens review coverage, but scores are calibrated against human reviews and used for coaching.',
    },
    {
      question: 'Can AI QA scores be used to discipline agents?',
      answer:
        'Not on their own in what we set up. AI that evaluates workers is high-risk under the EU AI Act from December 2027, and UK law requires safeguards for significant automated decisions. People make every staff decision.',
    },
    {
      question: 'Does the help desk vendor train AI on our tickets?',
      answer:
        'It depends on the vendor and your settings. Some train their own models on customer data by default, with an opt-out. We check each tool’s terms and record your decision.',
    },
    {
      question: 'Is AI ticket triage worth switching on?',
      answer:
        'Often, once you have enough clean ticket history. We run it in suggestion mode first and compare its choices with your team’s before letting it set fields automatically.',
    },
    {
      question: 'How do we measure whether it is working?',
      answer:
        'Record handling time, first reply time, reopens and satisfaction before switching anything on, then compare. Also track how often agents use, edit or discard suggestions.',
    },
    {
      question: 'Will AI replace our support agents?',
      answer:
        'No. It handles drafting, summarising and searching so agents spend more time on customers who need judgment, care and decisions.',
    },
  ],
};
