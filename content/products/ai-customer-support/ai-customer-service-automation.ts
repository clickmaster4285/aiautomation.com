// content/products/ai-customer-support/ai-customer-service-automation.ts
// Copy + SEO for /products/ai-customer-support/ai-customer-service-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-customer-service-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the service PROCESS around a request: AI classification (intent, sentiment, language), actions in other
//   systems on the customer's behalf (order status, cancellations, address changes, refunds, account changes) with
//   identity checks, confirmations, limits and approvals, failure handling, escalation, proactive service messages
//   and follow-up surveys. Owned elsewhere: the parent owns "AI customer support"; ai-customer-support-software owns
//   agent assist, the knowledge base and AI QA; ai-chatbot-software owns customer-facing bot software; the
//   /solutions/customer-support-automation hub owns help desk and ticket automation, taxonomy, routing rules and SLAs.
// - Same controls as the parent: refunds above an agreed limit, account changes and exceptions go to a person;
//   customers can always reach a person.
// - Vendor facts are dated and sourced (Zendesk, Intercom, Salesforce Trailhead, Gorgias, Freshdesk, HubSpot,
//   Shopify). NOT stated (unverified on 10 Dec 2026): ICO views on service messages and identity checks, the exact
//   date the FTC click-to-cancel rule was vacated, Salesforce standard verification topics, Shopify delivery
//   notification carriers. No vendor prices.
// - No statistics, percentages, resolution rates, testimonials, client names, guarantees. Not legal advice. The
//   worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_CUSTOMER_SERVICE_AUTOMATION_PATH = '/products/ai-customer-support/ai-customer-service-automation';

export const aiCustomerServiceAutomationSeo: HubSeo = {
  name: 'AI Customer Service Automation',
  path: AI_CUSTOMER_SERVICE_AUTOMATION_PATH,
  title: 'AI Customer Service Automation, Done Safely | Clickmasters',
  description:
    'AI customer service automation that sorts requests and acts in your systems: identity checks, refund limits, confirmations, escalation and follow-up.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Customer Support', path: '/products/ai-customer-support' },
    { name: 'AI Customer Service Automation', path: AI_CUSTOMER_SERVICE_AUTOMATION_PATH },
  ],
};

export const aiCustomerServiceAutomationKeywords = [
  'AI customer service automation',
  'customer service automation',
  'automated customer service',
  'customer service process automation',
  'AI ticket classification',
  'AI intent detection',
  'customer identity verification',
  'automated refunds and cancellations',
  'order status automation',
  'proactive customer service',
  'AI escalation to human agents',
  'customer satisfaction survey automation',
  'AI customer service guardrails',
  'what customer service tasks can be automated',
  'automated resolution rate',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'What Is AI Customer Service Automation?' },
  { anchor: 'AI customer support software', href: '/products/ai-customer-support/ai-customer-support-software', section: 'What Is AI Customer Service Automation?' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'What Customer Service Tasks Can Be Automated?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build Around Your Help Desk' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'What AI Does and What People Keep' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Actions in Other Systems, With Guardrails' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Actions in Other Systems, With Guardrails' },
  { anchor: 'AI voice agent', href: '/products/ai-customer-support/ai-voice-agent', section: 'Customer Identity Verification Before Any Change' },
  { anchor: 'AI order processing automation', href: '/products/ai-ecommerce-automation/ai-order-processing-automation', section: 'Automated Refunds and Cancellations' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'When an Action Fails Halfway' },
  { anchor: 'AI virtual assistant', href: '/products/ai-customer-support/ai-virtual-assistant', section: 'AI Escalation to Human Agents' },
  { anchor: 'AI automation for e-commerce', href: '/industries/ai-automation-for-ecommerce', section: 'Example: An Online Pet Supplies Retailer' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where the Automation Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Automation Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Automation Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Automation Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Build It' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Build It' },
] as const;

export const aiCustomerServiceAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Customer Service Automation',
    heading: 'AI Customer Service Automation That Checks Before It Acts',
    accentWords: 4,
    subheading:
      'AI can now do more than answer questions. It can sort requests, look up orders, cancel, change addresses and start refunds in your other systems. This guide explains what each help desk documents, the checks to put in front of every action, what happens when something fails, and where a person always decides.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-customer-service-automation/og.webp',
    imageAlt:
      'AI customer service automation explained by Clickmasters: requests classified, identity checked, actions confirmed and limited, with escalation to people and follow-up surveys',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Requests classified', 'Identity checked', 'Customer confirms', 'Limits on refunds', 'Failures handled', 'People decide exceptions'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Customer Service Automation?',
    paragraphs: [
      'AI customer service automation is the use of AI to move a customer’s request through your service process, not only to write a reply. It classifies what the request is about, how urgent it is and which language it is in. It can then take an action in another system on the customer’s behalf: check where an order is, cancel it, change a delivery address, start a return or refund, or update an account. Finally it keeps the customer informed and asks how it went.',
      'Answering a question and changing something are very different risks. A wrong answer can be corrected in the next message. A wrong refund, a cancellation sent to the wrong person or an address changed by someone pretending to be the customer is harder to undo. So most of this page is about the checks around actions: who the customer is, whether they confirmed, how much the action is allowed to do, and what happens when a system does not respond.',
      'This page is one part of our [AI customer support](/products/ai-customer-support) work. The AI your agents use while writing replies, such as suggestions and summaries, is covered on our [AI customer support software](/products/ai-customer-support/ai-customer-support-software) page.',
    ],
    problems: [
      'Agents spend their day on order lookups and address changes.',
      'Simple cancellations wait in the same queue as complaints.',
      'A bot can answer questions but cannot actually do anything.',
      'Nobody has decided how far an AI is allowed to go on refunds.',
      'Customers are not told about delays until they ask.',
      'Surveys arrive at the wrong time, or not at all.',
    ],
  },

  explainer: {
    eyebrow: 'What Can Be Automated',
    heading: 'What Customer Service Tasks Can Be Automated?',
    paragraphs: [
      'The honest answer to what customer service tasks can be automated is: more than a year ago, but not everything, and not all in the same way. We sort each task into one of three groups. Some can run fully automatically, such as an order status lookup for a verified customer. Some can be prepared by AI and approved by a person, such as a refund above an agreed amount. And some stay with people from the start, such as complaints, legal threats, safety issues and anyone who asks for a person.',
      'The help desks document this middle ground clearly. Intercom’s Fin Procedures include a step that pauses and asks a teammate to review, approve or provide input before Fin continues, which Intercom suggests at critical points such as approving a refund or an account change. Salesforce’s training material says guardrails can be created to limit certain cancellations or refer the case to a service rep. Freshdesk tells admins to enable a confirmation setting for high-impact actions. Customer service process automation is mostly a matter of choosing, task by task, which of these controls applies.',
      'Help desk set-up itself, including ticket fields, routing rules and service levels, is covered by our [customer support automation](/solutions/customer-support-automation) work. This page starts where the AI begins to act.',
    ],
    points: [
      { title: 'Fully Automatic', description: 'Low-risk lookups for verified customers.' },
      { title: 'AI Prepares, Person Approves', description: 'Refunds and changes above set limits.' },
      { title: 'People From the Start', description: 'Complaints, legal, safety, vulnerable customers.' },
      { title: 'Always a Way Out', description: 'Anyone can ask for a person at any time.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build Around Your Help Desk',
    intro:
      'We configure the AI and actions your help desk already offers, then add [AI workflow automation](/services/ai-workflow-automation) where it stops, such as an order system the help desk cannot reach. Every action has a written limit and an owner.',
    items: [
      { title: 'AI Classification', description: 'Intent, sentiment and language detected on arrival.' },
      { title: 'Identity Checks', description: 'Customers verified before any account data or change.' },
      { title: 'Order Lookups', description: 'Status and tracking for verified customers.' },
      { title: 'Confirmed Changes', description: 'Cancellations and address edits confirmed first.' },
      { title: 'Refund Limits', description: 'Small refunds automated, larger ones approved.' },
      { title: 'Failure Handling', description: 'Timeouts and errors sent to a person, not retried blindly.' },
      { title: 'Proactive Messages', description: 'Service updates before customers have to ask.' },
      { title: 'Follow-Up Surveys', description: 'Timed surveys that separate AI and agent outcomes.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Cancellation Request, Step by Step',
    intro: 'A customer writes in asking to cancel an order. This is the path in a typical build, with the checks at each step.',
    steps: [
      { title: 'Request Classified', description: 'Intent read as cancellation; sentiment and language noted.' },
      { title: 'Customer Verified', description: 'A one-time code or link confirms who is asking.' },
      { title: 'Order Found', description: 'The order is looked up and matched to the verified customer.' },
      { title: 'Rules Checked', description: 'Not yet fulfilled, within the time and value limits.' },
      { title: 'Customer Confirms', description: 'The AI explains what will happen and waits for a yes.' },
      { title: 'Action Taken', description: 'The order is cancelled and the result checked.' },
      { title: 'Record Written', description: 'What was done, by which step, noted on the ticket.' },
      { title: 'Follow-Up Sent', description: 'Confirmation now; a short survey later.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Automated Customer Service Gives the Team',
    intro: 'The gain from automated customer service is fewer routine changes for agents, faster answers for customers and a clear record of every action.',
    items: [
      { title: 'Routine Work Off the Queue', description: 'Lookups and simple changes handled without waiting.' },
      { title: 'Faster for Customers', description: 'Simple requests done at any hour.' },
      { title: 'Agents on Harder Cases', description: 'Complaints and exceptions get more attention.' },
      { title: 'Consistent Rules', description: 'The same limits applied every time.' },
      { title: 'Fewer Fraud Openings', description: 'Identity checked the same way on every request.' },
      { title: 'A Full Record', description: 'Every action logged on the ticket.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What AI Does and What People Keep',
    paragraphs: [
      'AI is good at reading a message, working out what the customer wants and collecting the details an action needs, such as an order number or an email address. It is less reliable at knowing when a rule should bend. NIST’s generative AI profile calls the core risk confabulation: confidently stated but false content that may mislead people. That matters more when the AI can act. A confident wrong reading of a request becomes a wrong cancellation. So the AI gathers and proposes, and fixed rules decide whether an action is allowed. The same pattern underpins the [AI agents](/solutions/ai-agents) we build for other teams.',
      'In every build, people keep refunds above the agreed limit, exceptions to policy, complaints, anything involving safety or the law, and any customer who asks for a person. Customers who appear vulnerable, confused or distressed are passed to a person rather than kept in an automated flow.',
    ],
    aiDoes: [
      'Classifies intent, sentiment and language',
      'Collects order numbers and details',
      'Runs identity checks you configure',
      'Takes actions within set limits',
      'Writes a record of each step',
      'Sends updates and surveys',
    ],
    peopleDo: [
      'Set the rules and limits for every action',
      'Approve refunds above the limit',
      'Decide exceptions to policy',
      'Handle complaints and vulnerable customers',
      'Fix failed or partial actions',
      'Review results and change the rules',
    ],
  },

  spotlight: {
    eyebrow: 'Actions',
    heading: 'Actions in Other Systems, With Guardrails',
    paragraphs: [
      'Most help desks can now call other systems. Zendesk’s AI agents support action flows, which it describes as user-defined automated sequences of steps that perform actions in Zendesk and external systems, and custom actions that update data outside Zendesk using an API you specify. Its generative procedures give examples such as looking up an order, checking shipping status or updating an address. Intercom’s data connectors let Fin access information from external systems, and its templates include changes such as cancelling or updating a Shopify order and refunding a Stripe charge. HubSpot’s customer agent can check an order status or send a password reset email, with up to 20 actions. Connecting a system the help desk does not support is part of our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      'AI customer service guardrails are the rules wrapped around each of these actions. The vendors’ own documentation shows why they matter. Intercom says most of its templates tell Fin to explain exactly what will happen and wait for the customer to confirm, but that its Shopify order, refund and cancellation templates do not, and that you should add a confirmation step before Fin uses them. Freshdesk notes that confirmation blocks are skipped for email agents, and that test requests use real values and may affect your external system. Intercom also warns that any data a tool returns to Fin may be shared with the customer. Choosing the bot software itself is covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page.',
    ],
    points: [
      { title: 'Confirm First', description: 'The customer agrees before any change.' },
      { title: 'Limits per Action', description: 'Value, time and order-stage limits written down.' },
      { title: 'Least Data Returned', description: 'Tools return only what the customer may see.' },
      { title: 'Test Safely', description: 'Test systems, never live orders.' },
      { title: 'Check Each Channel', description: 'Email may skip steps chat runs.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Classification',
      heading: 'AI Ticket Classification and AI Intent Detection',
      accentWords: 3,
      paragraphs: [
        'AI ticket classification reads a new request and labels it, so the right automation or team picks it up. AI intent detection is the part that decides what the customer wants, such as a cancellation, a delivery question or a complaint. Zendesk’s intelligent triage classifies new tickets by topic, sentiment, language and entities, detects approximately 150 languages, and bases its classifications on the ticket’s subject and the text of the first public comment. Using those classifications in workflows requires its Copilot add-on. Sentiment can update on each customer reply if dynamic detection is configured; language is not updated on each reply.',
        'Two practical points follow. Because classification reads the first message, a customer who opens with a delivery question and then mentions a refund may stay labelled as a delivery question, so later messages need their own checks before any action. And intent should decide which flow starts, not whether an action is allowed. A request classified as a cancellation still passes through identity checks, order rules and confirmation like any other.',
      ],
      points: [
        { title: 'Intent', description: 'What the customer wants, which starts a flow.' },
        { title: 'Sentiment', description: 'Frustration flagged for faster human attention.' },
        { title: 'Language', description: 'Detected so replies and routing match.' },
        { title: 'Not Permission', description: 'Classification never authorises an action.' },
      ],
    },
    {
      eyebrow: 'Identity',
      heading: 'Customer Identity Verification Before Any Change',
      accentWords: 4,
      paragraphs: [
        'Customer identity verification is the single most important guardrail. Intercom states it plainly: without identity verification, Fin can’t safely tell who it’s talking to, and its Shopify connector returns an order only if it belongs to the verified customer or to an email address the customer verified with a one-time code. Salesforce’s training material describes private actions that require verifying a user’s identity in a messaging session, using a one-time code sent by email. HubSpot offers two levels: matching the visitor’s email to the contact record, or sending a verification link and acting only after it is clicked. HubSpot also advises that actions touching sensitive account information should send secure links rather than make changes directly in a conversation.',
        'Knowing an order number and a name is not proof of identity, because both often appear on parcels and in forwarded emails. US rules for mobile carriers show the standard regulators expect for high-risk changes: secure authentication before a SIM change, without relying on readily available biographical or account information. We use the strongest check the channel allows for any change, and a one-time code or signed-in session for anything that reveals personal data. Phone requests have their own challenges, covered on our [AI voice agent](/products/ai-customer-support/ai-voice-agent) page.',
      ],
      points: [
        { title: 'Lookups', description: 'Verified email or signed-in session.' },
        { title: 'Changes', description: 'One-time code or link before acting.' },
        { title: 'Sensitive Accounts', description: 'Secure links, not changes in chat.' },
        { title: 'Failed Checks', description: 'Passed to a person, never retried endlessly.' },
      ],
    },
    {
      eyebrow: 'Refunds',
      heading: 'Automated Refunds and Cancellations',
      accentWords: 4,
      paragraphs: [
        'Automated refunds and cancellations save the most time and carry the most risk. Your order system sets the first limits. Shopify says that after an order is partially fulfilled you can’t cancel it, and that you can edit unfulfilled items but can’t remove fulfilled items. Gorgias’s AI Agent checks that an order is unfulfilled before cancelling it, asks the shopper to confirm an updated address before changing it, and sends a replacement that costs more to your team. Gorgias also notes that a cancellation is not passed to other third-party logistics or fulfilment apps, which means a warehouse can still ship an order the shop has cancelled unless that connection is built.',
        'Your own rules come next: a maximum refund the AI may issue, an order age after which it cannot cancel, and categories that always go to a person. Then the law. In the UK, a refund under the Consumer Rights Act 2015 must be given within 14 days of the trader agreeing the customer is entitled to it, using the same means of payment; under the Consumer Contracts Regulations 2013 the 14 days run from when the goods come back or the trader is told of the cancellation. In the US, the FTC’s mail order rule requires sellers who cannot ship on time to offer the customer the choice to accept the delay or cancel, and to refund within seven working days after an order is cancelled. A person-approval step must not push a refund past these deadlines. The order side of this work is covered on our [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation) page. This is not legal advice.',
      ],
      points: [
        { title: 'System Limits', description: 'What the order platform will and will not allow.' },
        { title: 'Value Limits', description: 'A ceiling for automatic refunds.' },
        { title: 'Warehouse Told', description: 'Cancellations reach fulfilment apps too.' },
        { title: 'Deadlines Kept', description: 'Approvals fast enough to meet legal refund times.' },
      ],
    },
    {
      eyebrow: 'Status',
      heading: 'Order Status Automation and Proactive Customer Service',
      accentWords: 6,
      paragraphs: [
        'Order status automation is usually the safest place to start: a verified customer asks where their order is, the AI looks it up and replies with the tracking link. It is also the request most worth preventing. Proactive customer service means telling customers about a problem before they ask: a delayed shipment, a payment that failed, an item out of stock after ordering. In the US the FTC’s mail order rule already requires sellers who cannot ship on time to ask the customer to consent to the delay, so a delay message can be a legal step as well as a courtesy.',
        'Proactive messages need care with channels and content. On WhatsApp, Zendesk and Intercom both explain that messages outside the customer service window must use templates Meta approves in advance. Content matters too: under CAN-SPAM, a message that only confirms a transaction or gives warranty, recall or safety information counts as transactional and is exempt from most of the Act, but adding a promotion can make the message commercial. In the UK, PECR restricts unsolicited electronic mail for direct marketing, and direct marketing is defined as advertising or marketing material directed to particular individuals. We keep service updates free of promotions so they stay service messages.',
      ],
      points: [
        { title: 'Lookups First', description: 'Status for verified customers is low risk.' },
        { title: 'Delays Told Early', description: 'Customers hear before they ask.' },
        { title: 'Templates Approved', description: 'WhatsApp messages pre-approved by Meta.' },
        { title: 'No Promotions', description: 'Service updates kept free of marketing.' },
      ],
    },
    {
      eyebrow: 'Failures',
      heading: 'When an Action Fails Halfway',
      accentWords: 4,
      paragraphs: [
        'Every action depends on another system responding. Intercom documents that each data connector call waits up to 3 seconds to connect and up to 30 seconds for a response, and rejects responses larger than 5 MB. Zendesk says that if an integration fails, its AI agent follows the procedure’s fallback where one exists. The question every build must answer is what happens in between: the refund was sent but the ticket was not updated, or the order was cancelled in the shop but not at the warehouse.',
        'We design each action with three answers written down. First, how to tell whether it worked, by reading the result back rather than assuming. Second, whether it is safe to try again, since repeating a refund is not. Third, who is told when it fails, with enough detail to finish the job by hand. Failed and partial actions go to a named queue, the customer is told a person will finish it, and the AI never claims something was done unless the result was confirmed. This approach to rules, checks and exceptions is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
      ],
      points: [
        { title: 'Read It Back', description: 'Success confirmed, not assumed.' },
        { title: 'Safe Retries Only', description: 'Refunds and payments never repeated blindly.' },
        { title: 'Failure Queue', description: 'Partial actions finished by a person.' },
        { title: 'Honest Messages', description: 'Customers told the truth about what happened.' },
      ],
    },
    {
      eyebrow: 'Escalation',
      heading: 'AI Escalation to Human Agents',
      accentWords: 5,
      paragraphs: [
        'AI escalation to human agents is where many automated systems fail customers. The CFPB’s 2023 review of chatbots in consumer finance described doom loops, often caused when a customer’s issue falls outside the chatbot’s limited capabilities, and customers left without an offramp to a human customer service representative. The help desks have built in escalation rules. Intercom says Fin escalates when a customer asks for a human, shows strong frustration or is stuck in a loop, and that this applies inside every procedure. HubSpot’s customer agent hands off by default when it can’t answer the question, with live or asynchronous handoff options. Zendesk says its AI agents can escalate with full context.',
        'In the UK, a significant decision based solely on automated processing must now come with safeguards, including the right to make representations, obtain human intervention and contest the decision; those rules have applied since 5 February 2026. A refused refund or a closed account could be that kind of decision. So we treat a clear way to a person as part of the design, not an extra, and hand over the classification, the steps taken and the customer’s own words so nobody has to repeat themselves. Customers using an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) across channels get the same route.',
      ],
      points: [
        { title: 'Ask and Get a Person', description: 'Requests for a human always honoured.' },
        { title: 'Frustration Detected', description: 'Strong sentiment passed on early.' },
        { title: 'Full Context', description: 'Steps and answers handed over.' },
        { title: 'Refusals Reviewed', description: 'Customers can contest automated refusals.' },
      ],
    },
    {
      eyebrow: 'Follow-Up',
      heading: 'Customer Satisfaction Survey Automation',
      accentWords: 4,
      paragraphs: [
        'Customer satisfaction survey automation closes the loop, and timing changes what you learn. Zendesk sends its satisfaction survey by default 24 hours after a ticket is solved, through a system automation you can edit, and suggests combining the solved notification with the survey to reduce fatigue. Intercom can show a survey after Fin when a customer gives positive feedback, is handed to a teammate or goes inactive, and lets you keep conversations a person replied to separate from those Fin handled alone.',
        'That separation matters for measurement. An automated resolution rate counts the requests finished without a person, but a request can be closed by AI and still leave the customer unhappy or coming back a day later. We report automated outcomes, agent outcomes and reopened requests side by side, and read a sample of automated conversations each week. Disclosure is part of the same honesty: under the EU AI Act, people must be informed when they are interacting with an AI system unless it is obvious, a rule that has applied since 2 August 2026.',
      ],
      points: [
        { title: 'Timed Surveys', description: 'Sent when the outcome is clear.' },
        { title: 'AI and Agents Apart', description: 'Results reported separately.' },
        { title: 'Reopens Counted', description: 'Closed is not the same as solved.' },
        { title: 'Weekly Reading', description: 'Samples of automated conversations reviewed.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Online Pet Supplies Retailer',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A UK online pet supplies retailer runs Shopify and Intercom with six agents. Most requests are about delivery status, cancelling or changing an order before it ships, and damaged items. The warehouse uses a separate fulfilment app.',
        'The build starts with identity verification switched on, so order details appear only to verified customers. Order status lookups run fully automatically. Cancellations and address changes run only for unfulfilled orders, with the customer confirming first, and every cancellation is also sent to the fulfilment app and read back. Refunds for damaged items up to a set amount are prepared by the AI with the customer’s photo and approved by an agent within a day, well inside the 14-day refund window. Larger refunds, repeat claims and complaints go straight to the team. A daily check sends customers a message when their parcel is late. Failed actions land in a named queue, and the weekly review compares automated and agent outcomes. More on online retail is on our [AI automation for e-commerce](/industries/ai-automation-for-ecommerce) page.',
      ],
      points: [
        { title: 'Verified First', description: 'Order details shown only to verified customers.' },
        { title: 'Unfulfilled Only', description: 'Cancellations and edits within system limits.' },
        { title: 'Warehouse Synced', description: 'Cancellations read back from fulfilment.' },
        { title: 'Refunds Approved', description: 'Agent sign-off within the legal window.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Customer Service Automation Suits',
    items: [
      { title: 'Online Retailers', description: 'Teams buried in order status and change requests.' },
      { title: 'Subscription Businesses', description: 'Pauses, plan changes and cancellations at volume.' },
      { title: 'Service Companies', description: 'Bookings, account updates and status questions.' },
      { title: 'Support Leaders', description: 'Managers who need clear limits on what AI may do.' },
      { title: 'Operations Teams', description: 'People who own the order and billing systems.' },
      { title: 'Regulated Firms', description: 'Teams that must show how decisions were made.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Automation Runs',
    paragraphs: [
      'We work inside the help desk you already use, including Zendesk, Intercom, Freshdesk, Gorgias, Salesforce Service Cloud and [HubSpot](/platforms/hubspot-automation-services), and use its own actions first. Where an order, billing or booking system is not supported, we connect it with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services), and use an AI model from OpenAI, Anthropic or Google only where the help desk’s own AI cannot do the job.',
      'Each action depends on the other system offering an API that supports it, which is confirmed during discovery, along with a test environment so no live order is touched while building.',
    ],
    groups: [
      { label: 'Help Desks', items: ['Zendesk', 'Intercom', 'Freshdesk', 'Gorgias', 'HubSpot Service Hub', 'Salesforce Service Cloud'] },
      { label: 'Order Systems', items: ['Shopify', 'WooCommerce', 'Fulfilment apps'] },
      { label: 'Billing', items: ['Stripe', 'Subscription billing tools'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'Messaging', items: ['Email', 'Web chat', 'WhatsApp'] },
      { label: 'Team Tools', items: ['Slack', 'Microsoft Teams'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Customer Service Automation',
    intro: 'We build automation that acts for customers only inside limits you set and can see.',
    items: [
      { title: 'Checks Before Actions', description: 'Identity, confirmation and limits on every change.' },
      { title: 'Help Desk Actions First', description: 'We configure what you already pay for.' },
      { title: 'Failures Planned For', description: 'Every action has a fallback and an owner.' },
      { title: 'Yours to Keep', description: 'Rules, workflows and documentation in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Build It',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your help desk, your order and billing systems, and a sample of recent requests. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve every action’s limits before anything goes live.',
    steps: [
      { title: 'Discovery', description: 'Request types, systems, APIs and current refund rules.' },
      { title: 'Strategy and Mapping', description: 'Each task sorted into automatic, approved or human.' },
      { title: 'Development', description: 'Identity checks, actions, limits and fallbacks built.' },
      { title: 'Testing', description: 'Run against test orders and past requests, never live ones.' },
      { title: 'Deployment', description: 'One request type live first, with daily review.' },
      { title: 'Monitoring and Improvement', description: 'Outcomes, failures and reopens reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring your refund and cancellation policy and twenty recent requests to the audit.',
  },

  cta: {
    bandHeading: 'Automation that checks first',
    heading: 'Let AI Handle the Routine Changes Safely',
    description:
      'Book a free automation audit. We will review your request types, your systems and your refund rules, and show which tasks AI can handle, which need approval and which should stay with your team.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Customer Service Automation: Common Questions',
  faqSideText: 'Not sure which requests are safe to automate? Bring twenty recent ones to a free audit.',
  faqs: [
    {
      question: 'What is AI customer service automation?',
      answer:
        'AI that moves a request through your service process: classifying it, checking who the customer is, taking an action in another system within set limits, and following up. People keep exceptions and complaints.',
    },
    {
      question: 'What customer service tasks can be automated?',
      answer:
        'Order status lookups, cancellations and address changes on unfulfilled orders, small refunds and account updates, each with checks. Complaints, legal issues and policy exceptions stay with people.',
    },
    {
      question: 'Can AI issue refunds on its own?',
      answer:
        'It can within limits you set. We usually automate small refunds for verified customers and send larger ones to a person to approve, fast enough to meet legal refund deadlines.',
    },
    {
      question: 'How does the AI know who the customer is?',
      answer:
        'Through identity verification, such as a one-time code, a verification link or a signed-in session. An order number and a name alone are not enough before a change.',
    },
    {
      question: 'Does the customer confirm before anything changes?',
      answer:
        'Yes, in what we build. The AI explains what will happen and waits for the customer to agree. Some vendor templates skip this step, so we add it.',
    },
    {
      question: 'What happens if an action fails?',
      answer:
        'The result is checked, unsafe actions such as refunds are not retried automatically, and the case goes to a named queue for a person to finish. The customer is told honestly.',
    },
    {
      question: 'Can customers always reach a person?',
      answer:
        'Yes. Asking for a person, strong frustration or a stuck conversation all hand over to your team with the full context.',
    },
    {
      question: 'What is AI ticket classification?',
      answer:
        'AI reads a new request and labels its intent, sentiment and language so the right flow or team picks it up. Classification starts a flow but never authorises an action by itself.',
    },
    {
      question: 'Do we need a new help desk?',
      answer:
        'Usually not. Most major help desks now include AI actions or connectors. We configure those first and build workflows only for systems they cannot reach.',
    },
    {
      question: 'Are proactive delay messages marketing?',
      answer:
        'Not if they only give service information. Adding promotions can turn a service message into marketing, which has stricter consent rules, so we keep them separate.',
    },
    {
      question: 'How do we measure the results?',
      answer:
        'Compare automated and agent outcomes side by side, count reopened requests and complaints, and read a sample of automated conversations each week, not only the automated resolution rate.',
    },
    {
      question: 'Will this replace our support team?',
      answer:
        'No. It takes routine lookups and changes off the queue so your team has more time for complaints, exceptions and customers who need care.',
    },
  ],
};
