// content/products/ai-customer-support.ts
// Copy + SEO for /products/ai-customer-support.
//
// Accuracy rules for this page (keep them when editing):
// - Only capabilities already stated elsewhere on the site (customer support automation,
//   AI chatbots, AI voice agents, AI knowledge assistants, e-commerce / SaaS support pages).
// - Channels named on the site: web chat, email, WhatsApp, Messenger, phone (voice agents).
//   Do NOT add SMS, social DMs, multilingual support or sentiment analysis — not stated.
// - No statistics, prices, testimonials or guarantees about Clickmasters. Third-party facts
//   (research, laws, vendor billing) must be dated and sourced in
//   seo-content/products-ai-customer-support-seo/06.
// - It is a system Clickmasters builds on the client's help desk and channels — not a standalone SaaS app.
// - AI never decides refunds, exceptions, complaints or anything with legal or financial effect;
//   the customer can always reach a person (same policy as /solutions/customer-support-automation).
//
// Keyword ownership (seo-content/products-ai-customer-support-seo/05): this page owns "AI customer
// support", "AI customer support automation", "automated customer support" and "AI customer support
// system/platform". The five child pages own their own terms (AI customer support software, AI chatbot
// software, AI virtual assistant, AI customer service automation, AI voice agent); the solution hub owns
// "customer support automation", help desk and ticket automation terms.
//
// Inline links use [anchor text](/path). The page renders them with next/link.
// Rewritten 8 Dec 2026: the copy carries more contextual links than the original five.
// Every link used is listed in `internalLinks` below and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from './types';

export const AI_CUSTOMER_SUPPORT_PATH = '/products/ai-customer-support';

export const aiCustomerSupportSeo: HubSeo = {
  name: 'AI Customer Support',
  path: AI_CUSTOMER_SUPPORT_PATH,
  title: 'AI Customer Support for Your Help Desk | Clickmasters',
  description:
    'AI customer support built into your help desk: answers from your own docs, triage, drafted replies and a fast route to a person when the AI is not sure.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Customer Support', path: AI_CUSTOMER_SUPPORT_PATH },
  ],
};

export const aiCustomerSupportKeywords = [
  'AI customer support',
  'AI customer support automation',
  'automated customer support',
  'AI customer support system',
  'AI customer support platform',
  'AI-powered customer support',
  'AI for customer support teams',
];

// Contextual internal links used in the copy below (all verified to resolve, 8 Dec 2026).
export const internalLinks = [
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'What Is AI Customer Support?' },
  { anchor: 'AI customer support software', href: '/products/ai-customer-support/ai-customer-support-software', section: 'What Is AI Customer Support?' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'How the Answers Are Produced' },
  { anchor: 'AI chatbots', href: '/solutions/ai-chatbots', section: 'How the Answers Are Produced' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Core Features' },
  { anchor: 'AI chatbot development', href: '/services/ai-chatbots', section: 'Core Features' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'How It Works' },
  { anchor: 'AI virtual assistant', href: '/products/ai-customer-support/ai-virtual-assistant', section: 'Where AI Helps' },
  { anchor: 'AI voice agent', href: '/products/ai-customer-support/ai-voice-agent', section: 'Where AI Helps' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Where AI Helps' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'What to Hand to AI First' },
  { anchor: 'AI Sales CRM', href: '/products/ai-sales-crm', section: 'Query Management' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Measuring Quality' },
  { anchor: 'e-commerce businesses', href: '/industries/ai-automation-for-ecommerce', section: 'Who It Helps' },
  { anchor: 'SaaS companies', href: '/industries/ai-automation-for-saas', section: 'Who It Helps' },
  { anchor: 'healthcare organizations', href: '/industries/ai-automation-for-healthcare', section: 'The Rules' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Integrations' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Integrations' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Not a Fit' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'Getting Started' },
] as const;

export const aiCustomerSupport: ProductPageContent = {
  hero: {
    badge: 'AI Customer Support',
    heading: 'AI Customer Support That Answers From Your Docs and Knows When to Hand Over',
    accentWords: 4,
    subheading:
      'We add grounded answers, ticket triage, drafted replies and clean hand-offs to Zendesk, Intercom, Freshdesk, Gorgias or Help Scout. Customers get a fast first answer at any hour, and a person whenever the question needs one.',
    primaryCta: { text: 'Book a Free Support Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-customer-support/og.webp',
    imageAlt:
      'AI Customer Support by Clickmasters: answers from your own documentation, ticket triage, drafted replies and a hand-off to a person, built into your existing help desk.',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Answers from your docs', 'Ticket triage', 'Drafted replies', 'Hand-off with context', 'After-hours coverage', 'Quality review'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Customer Support?',
    paragraphs: [
      'AI customer support is the use of AI for the repetitive layer of customer service: answering common questions from your own documentation, working out what each message is about and how urgent it is, drafting replies for agents and summarising a conversation before it moves to a person. Your team keeps the conversations that need judgement, empathy or a decision, and the AI makes sure those reach them quickly with nothing lost.',
      'It is not a new help desk. Zendesk, Intercom, Freshdesk, Gorgias and HubSpot all now sell AI features of their own, and many support teams already pay for some of them. What is usually missing is the design: which questions the AI may answer alone, which sources it may answer from, what it must never say, when it hands over and how anyone checks its work. Clickmasters builds that layer inside the help desk and channels you already run, using the rule-based [customer support automation](/solutions/customer-support-automation) we build for routing and status updates, and adding AI only where it earns its place.',
      'This page covers the whole support operation, from the first message to the resolved ticket. If you want the agent-facing side on its own, with intake, triage, drafted replies and reporting inside one help desk, the [AI customer support software](/products/ai-customer-support/ai-customer-support-software) page goes into that part in detail.',
    ],
    problems: [
      'The same handful of questions fill the queue every day, and agents answer them by hand.',
      'Urgent tickets wait behind routine ones because nothing sorts them on arrival.',
      'Customers who write in at night or at the weekend wait until the next working day.',
      'A help desk AI feature was switched on, but nobody decided what it may say or checks what it does.',
      'Escalated customers have to explain their problem again to a second person.',
    ],
  },

  explainer: {
    eyebrow: 'How the Answers Are Produced',
    heading: 'How AI Customer Support Produces an Answer, and Why It Can Still Be Wrong',
    paragraphs: [
      'Modern AI customer support combines a language model with retrieval from your own knowledge. When a customer asks something, the system searches your help articles, policies and product documentation, passes the relevant passages to the model and asks it to answer only from them. The technique is called retrieval-augmented generation, introduced by Lewis and colleagues at NeurIPS in 2020, and the same grounding powers our [AI knowledge assistants](/services/ai-knowledge-assistants) for internal teams.',
      'Grounding reduces made-up answers; it does not remove them. A 2025 Stanford study in the Journal of Empirical Legal Studies tested legal research tools sold as free of hallucinations and found they still gave wrong or unsupported answers to more than one query in six. Support content is simpler than case law, but the lesson holds: the AI is only as good as the documents it reads and the checks around it. That is why our [AI chatbots](/solutions/ai-chatbots) and support builds answer only from approved content, say so when the content does not cover a question, and hand over instead of guessing.',
      'Messages from customers are also untrusted input. OWASP’s 2026 list of risks for applications built on language models still ranks prompt injection first: a message written to make the AI ignore its instructions or reveal what it should not. We limit what the AI can see and do, keep account changes and anything involving money behind a person or a fixed rule, and test with hostile messages before launch.',
    ],
    points: [
      { title: 'Grounded in Your Content', description: 'Answers come from help articles, policies and product documentation you approve, with the source recorded for review.' },
      { title: 'Intent and Urgency', description: 'Each message is classified by topic and priority so it can be answered, routed or escalated correctly.' },
      { title: 'Live Data Where Connected', description: 'Where an integration exists, the AI reads real data, such as an order’s status, instead of giving a generic reply.' },
      { title: 'Limits and Hand-Off Rules', description: 'You decide which topics, confidence levels and customers always go to a person, and the AI never acts outside them.' },
    ],
  },

  features: {
    eyebrow: 'Core Features',
    heading: 'Core Features Built Around Your Help Desk',
    intro:
      'Every capability below is configured around your help desk, policies and escalation rules. The customer-facing chat is built on the same approach as our [AI chatbot development](/services/ai-chatbots) service, and the [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page covers web chat and messaging in detail.',
    items: [
      { title: 'Grounded Answers to Routine Questions', description: 'Questions about orders, accounts, policies and products are answered from your approved documentation, and the AI says so when the documentation does not cover them.' },
      { title: 'Ticket Triage and Priority', description: 'Every new ticket is classified by topic, urgency and customer, then routed to the right queue, so urgent issues surface first.' },
      { title: 'Drafted Replies for Agents', description: 'For tickets that need an agent, the AI drafts a reply from the same sources, and the agent approves, edits or discards it.' },
      { title: 'Hand-Off With a Summary', description: 'Escalations reach a person with the conversation, the customer’s details and a short summary attached, so nobody starts again.' },
      { title: 'Live Look-Ups Where Integrated', description: 'Order status, delivery tracking, booking details or account state are read from connected systems rather than guessed.' },
      { title: 'Channels Your Customers Use', description: 'Web chat, email, WhatsApp and Messenger, with phone through AI voice agents, all landing in the same help desk.' },
      { title: 'Follow-Up and Status Updates', description: 'Status changes, resolution confirmations and feedback requests go out on rules, and each interaction is logged on the ticket.' },
      { title: 'Quality Review and Content Gaps', description: 'A sample of AI answers is reviewed every week, and questions the AI could not answer become a list of articles to write.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How AI Customer Support Works, From First Message to Resolved Ticket',
    intro:
      'Each step is a workflow connected to your help desk. Fixed rules decide what the AI may resolve alone and what always goes to a person; the routing, status and follow-up steps are the same ones described on the [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) page.',
    steps: [
      { title: 'Receive', description: 'A customer writes by chat, email, WhatsApp or Messenger, or calls a voice-enabled line. The help desk records it as a conversation or ticket against the customer.' },
      { title: 'Classify', description: 'The AI identifies the topic and urgency and checks the message against your hand-off rules, such as complaints, cancellations, vulnerable customers or legal threats.' },
      { title: 'Retrieve', description: 'Relevant passages are pulled from your approved content, and connected systems are checked for live details such as an order’s status.' },
      { title: 'Answer, Draft or Hand Over', description: 'A routine question gets a direct answer. Anything else gets a draft for an agent, or goes straight to a person with a summary when the rules say so.' },
      { title: 'Close the Loop', description: 'Status updates and resolution confirmations go out on rules, the customer can reopen or ask for a person, and the outcome is logged.' },
      { title: 'Review and Improve', description: 'A weekly sample of AI answers is checked, unanswered questions feed new articles, and hand-off rules are adjusted with your approval.' },
    ],
  },

  benefits: {
    eyebrow: 'Business Benefits',
    heading: 'What Support Teams and Customers Get From It',
    intro:
      'The value shows up in how the support operation runs day to day. We do not promise resolution rates or savings; we agree what to measure before launch and report it honestly afterwards.',
    items: [
      { title: 'Faster First Answers', description: 'Routine questions get an accurate answer at any hour, including evenings and weekends, from the same content agents use.' },
      { title: 'Less Repetitive Work', description: 'Agents spend less time on the same five questions and more on cases that need a person.' },
      { title: 'Organised Queues', description: 'Tickets arrive classified and prioritised, so nothing urgent sits unnoticed behind routine requests.' },
      { title: 'Consistent Answers', description: 'Every reply draws on approved content, so customers get the same answer whoever, or whatever, replies.' },
      { title: 'Better-Prepared Agents', description: 'Drafts and summaries cut the time agents spend reading, searching and typing before they can help.' },
      { title: 'Visible Content Gaps', description: 'Questions the AI could not answer show exactly which help articles are missing or out of date.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Where AI Helps',
    heading: 'Where AI Helps Your Support Team, and Where People Take Over',
    paragraphs: [
      'The strongest published evidence on AI in support is about helping agents, not replacing them. Brynjolfsson, Li and Raymond, writing in the Quarterly Journal of Economics in 2025, studied 5,172 customer support agents and found that an AI assistant raised the number of issues resolved per hour by 15% on average, with the least experienced agents improving most and the most experienced seeing little gain. Customers are wary of the opposite approach: in a Gartner survey of 5,728 customers published on 9 July 2024, 64% said they would prefer companies did not use AI for customer service, and their top concern was that it would make reaching a person harder.',
      'So the split we build is simple. The AI handles reading, sorting, routine answers and drafting; people handle judgement, exceptions and anything with consequences. When customers need something done rather than answered, such as changing a booking, an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) can act in the systems you connect, within limits. When they call, an [AI voice agent](/products/ai-customer-support/ai-voice-agent) can take the call, and our [AI voice agents](/services/ai-voice-agents) service covers custom phone builds.',
    ],
    aiDoes: [
      'Answers routine questions from approved content',
      'Classifies, prioritises and routes new tickets',
      'Reads live details such as order status, where integrated',
      'Drafts replies for agents to approve or edit',
      'Summarises conversations before a hand-off',
      'Sends status updates, confirmations and feedback requests',
      'Lists questions it could not answer, as content gaps',
    ],
    peopleDo: [
      'Handle complaints, cancellations and emotional conversations',
      'Decide refunds, credits, exceptions and policy edge cases',
      'Own any case the AI is not confident about',
      'Approve drafted replies before they are sent',
      'Approve changes to the content and hand-off rules',
      'Review a sample of AI answers every week',
    ],
  },

  spotlight: {
    eyebrow: 'Query Management',
    heading: 'Customer Queries From Every Channel, Managed in One Flow',
    paragraphs: [
      'Customer queries arrive through many doors: web chat, email, messaging apps and phone. AI customer support brings them into one flow inside your help desk, where each conversation is classified, prioritised and either answered or routed with its history intact. Agents see past conversations on the customer record before they reply, and the customer sees one consistent answer whichever channel they used.',
      'Some support conversations turn out to be sales conversations, such as an existing customer asking about an upgrade or a larger order. Those can be passed to your sales process with the context attached, and the [AI Sales CRM](/products/ai-sales-crm) applies the same approach to leads and the pipeline.',
    ],
    points: [
      { title: 'One Queue', description: 'Messages from every channel become classified, prioritised tickets in the help desk your team already works in.' },
      { title: 'History on the Record', description: 'Each case carries its conversation, summary and any AI answers given, logged where agents can see them.' },
      { title: 'Rule-Based Escalation', description: 'Topic, priority, customer type and confidence decide what goes to a person and to whom.' },
      { title: 'Activity You Can See', description: 'Reports cover volume by topic, time to first answer, AI answers given and hand-offs, plus where content is missing.' },
    ],
  },

  extras: [
    {
      eyebrow: 'What to Hand to AI First',
      heading: 'Which Support Questions to Give to AI First, and Which to Keep',
      accentWords: 3,
      paragraphs: [
        'The safest place to start is a question that is frequent, answered the same way every time, documented, and harmless if the answer is slightly off. Delivery times, opening hours, how to reset a password, what the returns window is, where to find an invoice: these are the questions that fill queues and that a grounded AI answers well. Questions that need live data, such as where an order is, come next, once the integration is tested.',
        'Questions that need judgement or carry consequences stay with people, at least at first. Complaints, cancellations, refunds outside the standard policy, warranty disputes, anything mentioning a lawyer or a regulator, and customers who may be vulnerable go straight to an agent with a summary. Where a request needs the AI to read, decide and act across several systems, we treat it as an [AI agents](/solutions/ai-agents) project with its own limits and approvals, not a support setting.',
        'We sort a sample of your real tickets into these groups during the audit. It usually shows that a few topics account for much of the volume, and that some of them are not yet documented well enough for an AI to answer. Writing those articles is often the first piece of work.',
      ],
      points: [
        { title: 'Start Here', description: 'Frequent, documented, same-answer questions with little harm if slightly wrong: hours, delivery times, password resets, returns windows.' },
        { title: 'Next, With Integrations', description: 'Questions that need live data, such as order status or booking details, once the connection is tested.' },
        { title: 'Drafts, Not Answers', description: 'Product troubleshooting and account questions where an agent checks the AI’s draft before it goes out.' },
        { title: 'Always a Person', description: 'Complaints, cancellations, refunds outside policy, legal threats and vulnerable customers.' },
      ],
    },
    {
      eyebrow: 'Built-In Help Desk AI',
      heading: 'Using the AI Your Help Desk Already Includes, and What It Costs',
      accentWords: 3,
      paragraphs: [
        'Most help desks now sell AI agents of their own, and configuring what you already pay for is often cheaper than building around it. The catch is that each vendor bills differently, and the basis matters more than the headline rate. As of December 2026: Intercom bills its Fin agent per outcome, at most once per conversation, and Fin can run on top of other help desks. Zendesk bills AI agents per automated resolution, with some resolutions included in plans. Freshdesk bills its Freddy AI Agent in sessions and its agent Copilot as a per-agent add-on. HubSpot bills its customer agent in HubSpot Credits per resolved conversation. Gorgias bills its AI Agent per automated interaction, and counts it as a normal ticket if a person replies within 72 hours. Salesforce bills Agentforce in Flex Credits.',
        'Per-resolution billing has a quiet consequence: the vendor is paid when the AI closes a conversation, so your own definition of a good outcome matters. During the audit we list the AI features your plan already includes, estimate what each would cost at your volume, and recommend a custom step only where the built-in feature cannot do the job, for example when the answer needs data from a system the help desk cannot reach.',
      ],
      points: [
        { title: 'Intercom Fin', description: 'Billed per outcome, at most once per conversation; can run on other help desks.' },
        { title: 'Zendesk', description: 'AI agents billed per automated resolution, some included with plans.' },
        { title: 'Freshdesk and Gorgias', description: 'Freddy in sessions plus a per-agent Copilot add-on; Gorgias per automated interaction.' },
        { title: 'HubSpot and Salesforce', description: 'HubSpot Credits per resolved conversation; Agentforce in Flex Credits.' },
      ],
    },
    {
      eyebrow: 'The Rules',
      heading: 'Disclosure, Accountability and Privacy Rules for AI Support',
      accentWords: 3,
      paragraphs: [
        'A business answers for what its AI tells customers. In Moffatt v. Air Canada (14 February 2024), a British Columbia tribunal rejected the airline’s argument that its chatbot was responsible for its own words and held the airline to the refund information the chatbot gave. In the US, the Consumer Financial Protection Bureau’s June 2023 report on chatbots in consumer finance described customers stuck in loops with no way to reach a person, and said chatbots must comply with the same consumer financial laws as staff. We design every build on that basis: approved content only, no promises the business has not made, and a visible route to a person.',
        'Disclosure rules are spreading. From 2 August 2026 the EU AI Act requires that people are told when they are interacting with an AI system, unless it is obvious. California has prohibited using a bot to mislead people about its artificial identity to encourage a sale since 1 July 2019, and in September 2026 it signed a further law on customer service chatbots, due to take effect on 1 January 2027. Gartner reported on 4 August 2026 that 87% of customers it surveyed say companies using generative AI for service must give access to a human agent. Our default is the same everywhere: the AI says it is an AI, and the customer can always ask for a person.',
        'Support conversations are personal data. Under the GDPR, the help desk and AI providers act as processors on your behalf, so contracts, retention periods and the AI provider’s data-use settings are agreed during design. On WhatsApp, Meta’s business terms bar general-purpose AI assistants but allow businesses to use AI for their own customer service, and free-form replies are only possible within 24 hours of the customer’s last message. The European Accessibility Act has applied to e-commerce services since 28 June 2025, so chat widgets need to work by keyboard and with screen readers. For [healthcare organizations](/industries/ai-automation-for-healthcare), every tool that touches patient data needs a HIPAA agreement. This is general information, not legal advice; your counsel should confirm the rules for your markets.',
      ],
      points: [
        { title: 'Accountability', description: 'The business is bound by what its AI says, so answers come only from approved content.' },
        { title: 'Disclosure', description: 'The AI says it is an AI; required in the EU from 2 August 2026 and in California for sales.' },
        { title: 'A Route to a Person', description: 'Customers can always ask for a person, and the hand-off carries the conversation.' },
        { title: 'Privacy and Access', description: 'Processor contracts, retention, AI data-use settings, WhatsApp rules and accessible widgets.' },
      ],
    },
    {
      eyebrow: 'Measuring Quality',
      heading: 'How to Measure AI Customer Support Without Fooling Yourself',
      accentWords: 3,
      paragraphs: [
        'The easiest number to report is deflection: conversations the AI closed without a person. It is also the easiest to misread. A customer who gives up looks the same as a customer who got an answer, and a vendor paid per resolution has no reason to tell them apart. We track deflection, but never on its own.',
        'Before launch we agree a small set of measures with you: time to first answer, how often customers ask for a person after an AI answer, reopened tickets on AI-answered topics, and the share of AI answers that pass a weekly review against your content. The review is a person reading a sample of real conversations and marking each answer correct, partly correct or wrong. Wrong answers lead to a content fix or a new hand-off rule, not a shrug.',
        'These measures go into the help desk’s own reports where possible. If you want them in a weekly management pack alongside other figures, that is part of our [reporting automation](/solutions/reporting-automation) work.',
      ],
      points: [
        { title: 'Time to First Answer', description: 'By channel and hour, so after-hours coverage is visible.' },
        { title: 'Requests for a Person', description: 'How often customers ask for a person after an AI answer, by topic.' },
        { title: 'Reopened Tickets', description: 'Tickets reopened on AI-answered topics, a sign the answer did not help.' },
        { title: 'Weekly Review', description: 'A person marks a sample of AI answers correct, partly correct or wrong.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: A Home Appliance Brand With Ten Agents on Zendesk',
      accentWords: 2,
      paragraphs: [
        'This is an illustration, not a client case. A home appliance brand sells online and through retailers, and ten agents answer email, web chat and WhatsApp in Zendesk. Most tickets are about delivery, setting a product up, error codes and warranty claims. Evenings and weekends build a backlog, and agents rewrite the same troubleshooting steps many times a day.',
        'The first phase covers documented questions. The help centre is reviewed and the missing articles on common error codes are written first. The AI then answers delivery, setup and error-code questions on web chat and WhatsApp from those articles only, says it is an AI, and offers a person at every turn. Warranty claims, damaged goods, refunds and any message mentioning a safety issue go straight to an agent with a summary.',
        'The second phase covers drafts and data. Order status is read from the order system, so delivery questions get a real answer. On email, the AI drafts replies to troubleshooting tickets and agents approve or edit them. A weekly review of fifty AI conversations checks answers against the articles, and the list of unanswered questions becomes next week’s writing.',
        'Each phase runs on one channel first before it is extended. The team measures what it agreed at the start: time to first answer out of hours, requests for a person after AI answers, reopened tickets on AI topics and the weekly review result.',
      ],
      points: [
        { title: 'Phase 1', description: 'Missing articles written, AI answers on chat and WhatsApp from approved content, safety and warranty topics handed straight to agents.' },
        { title: 'Phase 2', description: 'Live order status, AI drafts on email approved by agents, weekly review of fifty conversations.' },
        { title: 'Kept With People', description: 'Warranty claims, damaged goods, refunds, safety issues and every complaint.' },
        { title: 'Measured', description: 'After-hours time to first answer, requests for a person, reopened tickets and review results.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Customer Support Is Not the Right Project',
      accentWords: 2,
      paragraphs: [
        'AI cannot answer from content that does not exist. If your policies live in people’s heads, or the help centre is years out of date, the first job is writing it down, and we will say so. If you are still deciding where AI fits across the business, that is [AI strategy and advisory](/services/ai-strategy-advisory) work.',
        'We also do not sell or migrate help desks, staff outsourced support teams, build AI that decides refunds, credits or complaints, or set an AI loose on customers without a route to a person. If you receive a handful of messages a day and one person answers them well, a tidy help desk with a few saved replies may be all you need.',
      ],
      points: [
        { title: 'No Written Content', description: 'Write and approve the policies and articles first; the AI answers from them afterwards.' },
        { title: 'Help Desk Selection or Migration', description: 'Not offered; we build on the help desk you have chosen.' },
        { title: 'AI Decisions on Money or Complaints', description: 'Not offered; refunds, credits and complaints stay with people.' },
        { title: 'Very Low Volume', description: 'Saved replies and simple rules may be enough; the audit will tell you.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Helps',
    heading: 'Which Support Teams Benefit Most',
    items: [
      { title: 'E-commerce Stores', description: 'Delivery, returns and product questions answered from store data and policies, with damaged goods and refunds routed to people.' },
      { title: 'SaaS Companies', description: 'Setup and how-to questions answered from documentation, with bugs, billing and account changes routed to the right team.' },
      { title: 'Consumer Brands', description: 'Setup, troubleshooting and warranty questions, with claims and safety issues handed straight to agents.' },
      { title: 'Professional Services', description: 'Questions about process, documents and appointments answered consistently, with anything advisory passed to a person.' },
      { title: 'B2B Companies', description: 'Account and service requests triaged and routed with context, so key customers reach their owner quickly.' },
      { title: 'Small Support Teams', description: 'Teams with limited hours that need routine questions answered overnight without lowering answer quality.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Integrations and Channels',
    paragraphs: [
      'AI customer support connects to the help desk your team already uses, including Zendesk, Intercom, Freshdesk, Gorgias and Help Scout, and draws on store data from Shopify or WooCommerce for [e-commerce businesses](/industries/ai-automation-for-ecommerce) and product documentation for [SaaS companies](/industries/ai-automation-for-saas). Internal alerts can go to Slack or Microsoft Teams. Where customer data needs to stay on your own servers, [n8n](/platforms/n8n-automation-services) can be self-hosted for the automation layer.',
      'What can be connected depends on each tool’s API and plan. Where a system has no usable API, or the answer needs data from several sources joined together, it becomes [data and integration](/services/data-and-integration) work, and we say so in the audit rather than promising a connection up front.',
    ],
    groups: [
      { label: 'Help Desks', items: ['Zendesk', 'Intercom', 'Freshdesk', 'Gorgias', 'Help Scout', 'HubSpot'] },
      { label: 'Customer Channels', items: ['Web chat', 'Email', 'WhatsApp', 'Messenger', 'Phone (voice agents)'] },
      { label: 'Business Data', items: ['Shopify', 'WooCommerce', 'CRM records', 'Order systems', 'Booking systems'] },
      { label: 'Team Alerts', items: ['Slack', 'Microsoft Teams'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'How We Build It',
    intro:
      'Clickmasters designs, builds and maintains automations, AI steps and integrations for support, sales and operations teams. For AI customer support, that means a few fixed habits.',
    items: [
      { title: 'Content Before AI', description: 'The articles and policies the AI answers from are reviewed and approved before it answers anyone.' },
      { title: 'Inside Your Help Desk', description: 'No new platform. The work happens in the help desk and channels your team already uses.' },
      { title: 'A Person Is Always Reachable', description: 'The AI says it is an AI, and customers can ask for a person at any point.' },
      { title: 'People Decide What Matters', description: 'Refunds, credits, exceptions and complaints always go to a person.' },
      { title: 'Checked Every Week', description: 'A sample of AI answers is reviewed, and wrong answers lead to a content fix or a new rule.' },
      { title: 'Documented Hand-Over', description: 'Rules, workflows and AI instructions are documented and handed over in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'Getting Started With AI Customer Support',
    intro:
      'Implementation follows the same staged process as our [AI workflow automation](/services/ai-workflow-automation) projects. Nothing goes live in your help desk until you have approved the content, the rules and the hand-off points.',
    steps: [
      { title: 'Free Audit', description: 'A no-obligation review of your channels, help desk, a sample of real tickets and the AI features your plan already includes.' },
      { title: 'Content and Rules', description: 'We agree which questions the AI may answer, which content it may use, what it must never say and when it hands over.' },
      { title: 'Build', description: 'Channels, help desk integrations, grounded answers, triage and drafts are built in your accounts.' },
      { title: 'Testing', description: 'Real past questions, unclear requests, hostile messages and urgent cases are run through before customers see anything.' },
      { title: 'Staged Launch', description: 'One channel and a short list of topics first, with drafts before direct answers where you choose.' },
      { title: 'Review and Expand', description: 'Weekly answer reviews and content fixes, then more topics and channels as answers prove reliable; support terms are set in your quote.' },
    ],
    note: 'After the free audit you receive a written quote listing the scope, deliverables, platform and usage costs, support terms and a timeline for each stage.',
  },

  cta: {
    bandHeading: 'See which support questions AI can answer well',
    heading: 'Give Customers Faster Answers Without Losing the Human Side',
    description:
      'Book a free, no-obligation audit. We will review your channels, a sample of real tickets and the AI features you already pay for, show you which questions are safe to hand to AI first, and tell you plainly which should stay with your team.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'The AI Customer Support Suite',
    heading: 'Five Ways to Put AI to Work in Your Support Team',
    intro:
      'Start with the part of your service operation that takes the most time. Each product works on its own or alongside the others.',
    items: [
      {
        title: 'AI Customer Support Software',
        description: 'Intake, triage, grounded answers, drafted replies and reporting inside the help desk your agents use.',
        href: '/products/ai-customer-support/ai-customer-support-software',
      },
      {
        title: 'AI Chatbot Software',
        description: 'Chat for your website and messaging apps that answers from your docs and hands over cleanly.',
        href: '/products/ai-customer-support/ai-chatbot-software',
      },
      {
        title: 'AI Virtual Assistant',
        description: 'An assistant that completes routine requests, such as status checks and bookings, in the systems you connect.',
        href: '/products/ai-customer-support/ai-virtual-assistant',
      },
      {
        title: 'AI Customer Service Automation',
        description: 'Workflows that classify, route, update and follow up on every request from first contact to resolution.',
        href: '/products/ai-customer-support/ai-customer-service-automation',
      },
      {
        title: 'AI Voice Agent',
        description: 'A phone agent that answers calls, handles routine requests and transfers callers with context.',
        href: '/products/ai-customer-support/ai-voice-agent',
      },
    ],
  },

  faqHeading: 'AI Customer Support: Frequently Asked Questions',
  faqSideText: 'Have a question about your own support setup? Book a free audit and we will answer it for your team.',
  faqs: [
    {
      question: 'What is AI customer support?',
      answer:
        'AI customer support uses AI to answer routine questions from your own documentation, classify and prioritise tickets, draft replies for agents and summarise conversations before they reach a person. Clickmasters builds it into the help desk and channels you already use rather than selling a new platform.',
    },
    {
      question: 'How does AI customer support answer questions accurately?',
      answer:
        'It searches your approved help articles, policies and product documentation, then answers only from what it finds. When the content does not cover a question, it says so and hands over. Answers are still checked: a person reviews a sample every week, because grounding reduces mistakes but does not remove them.',
    },
    {
      question: 'Which support questions should we hand to AI first?',
      answer:
        'Questions that are frequent, documented, answered the same way every time and harmless if slightly off, such as delivery times, opening hours, password resets and returns windows. Questions that need live data come next. Complaints, cancellations, refunds outside policy and legal threats stay with people.',
    },
    {
      question: 'Our help desk already has AI features. Do we need anything else?',
      answer:
        'Possibly not. Many teams pay for AI features nobody has configured. In the audit we list what your plan includes, what it would cost at your volume and what it cannot do, and we only build custom steps where the built-in feature falls short, for example when answers need data the help desk cannot reach.',
    },
    {
      question: 'How do help desk vendors charge for AI?',
      answer:
        'It varies and changes often. As of December 2026, Intercom bills Fin per outcome, Zendesk bills per automated resolution, Freshdesk bills Freddy in sessions, HubSpot uses credits per resolved conversation and Gorgias bills per automated interaction. We estimate the cost at your volume during the audit.',
    },
    {
      question: 'Will AI replace our support team?',
      answer:
        'No. The published research shows AI helping agents resolve more issues, especially newer agents, rather than replacing them, and many customers dislike support that makes a person hard to reach. AI handles routine answers and preparation; people handle judgement, exceptions and complaints.',
    },
    {
      question: 'Do we have to tell customers they are talking to AI?',
      answer:
        'In the EU, the AI Act requires it from 2 August 2026 unless it is obvious, and California bars bots that mislead people about being artificial to encourage a sale. Our default everywhere is that the AI says it is an AI and customers can ask for a person at any time. Your counsel should confirm the rules for your markets.',
    },
    {
      question: 'Are we responsible for what the AI tells customers?',
      answer:
        'Yes. In Moffatt v. Air Canada in 2024, a tribunal held the airline to refund information its chatbot gave. That is why our builds answer only from approved content, never promise anything the business has not agreed and hand anything about money, exceptions or complaints to a person.',
    },
    {
      question: 'Which help desks and channels does it work with?',
      answer:
        'We work with Zendesk, Intercom, Freshdesk, Gorgias, Help Scout and HubSpot, and with web chat, email, WhatsApp and Messenger, plus phone through AI voice agents. What can be connected depends on each tool’s API and plan, and we confirm it during the audit.',
    },
    {
      question: 'How do you measure whether it is working?',
      answer:
        'We agree measures before launch: time to first answer, how often customers ask for a person after an AI answer, reopened tickets on AI-answered topics and a weekly review of a sample of AI answers. Deflection is tracked too, but never on its own, because a customer who gives up looks the same as one who was helped.',
    },
    {
      question: 'What happens to our customer data?',
      answer:
        'Everything is built in your accounts. Conversations stay in your help desk and the tools you approve, AI providers are chosen with data-use settings and retention agreed during design, and the rules, workflows and AI instructions are documented and handed over to you.',
    },
    {
      question: 'How much does AI customer support cost?',
      answer:
        'It depends on channels, ticket volume, integrations, the content to prepare and your help desk plan, and the help desk vendor bills its own AI features separately. After the free audit you receive a written quote with scope, deliverables, platform and usage costs, support terms and a timeline for each stage.',
    },
  ],
};
