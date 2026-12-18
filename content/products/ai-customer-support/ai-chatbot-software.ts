// content/products/ai-customer-support/ai-chatbot-software.ts
// Copy + SEO for /products/ai-customer-support/ai-chatbot-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-chatbot-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI chatbot software", covered as the SOFTWARE DECISION: kinds of software, features to
//   check, how vendors define and bill a resolution, what the metrics mean, data and security questions, handoff,
//   the website widget, WhatsApp, lock-in and a trial on real questions. Do NOT target terms owned elsewhere:
//   "AI chatbots", examples, use cases, by industry, rule-based vs AI, chatbot vs agent, AI chatbots for business,
//   AI chatbot for small business (/solutions/ai-chatbots); development services and custom builds
//   (/services/ai-chatbots); AI customer support software and help desk AI (sibling); AI virtual assistant;
//   AI voice agent. Link to them instead.
// - Clickmasters sets up and configures chatbot software inside the client's help desk and channels, or builds a
//   custom one when needed. It does not sell its own chatbot SaaS. No statistics about Clickmasters, prices,
//   durations, testimonials, guarantees, "best/leading" claims or certifications. Third-party prices are left
//   out on purpose: the page explains billing bases and definitions only.
// - Third-party facts (Intercom Fin outcomes, FAQ, AI engine and Messenger FAQ; Zendesk automated resolution
//   tiers, AI agents, business hours, data use, AI trust, accessibility page, 3 Nov 2026 incident; Freshworks
//   Freddy sessions FAQ and data FAQ; HubSpot customer agent, set-up, AI infrastructure FAQ and model training;
//   Gorgias billing, AI Agent and security FAQ; Help Scout Scout and resolutions pricing; Botpress pricing;
//   Voiceflow test costs; Google Conversational Agents, Amazon Lex and Copilot Studio billing; OpenAI and Anthropic
//   API data use; Meta WhatsApp pricing and Business Platform terms s.4.7) and rules (AI Act Art 50 and 113,
//   Maine 10 MRS s.1500-DD, California AB 1609 releases, CFPB chatbots spotlight, GDPR Art 5, 13, 28, WCAG 2.2,
//   European Accessibility Act, ADA web guidance, FTC Air AI) were opened on 10 December 2026 and are listed in
//   the package's 06 file and in content/products/sources.ts.
//   Not used: California B&P s.17941 text (only a secondary mirror reachable), AB 1609 chapter number, Utah AI
//   Policy Act (site unreachable), fin.ai pricing page wording (summarised fetch only), every resolution-rate
//   claim in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_CHATBOT_SOFTWARE_PATH = '/products/ai-customer-support/ai-chatbot-software';

export const aiChatbotSoftwareSeo: HubSeo = {
  name: 'AI Chatbot Software',
  path: AI_CHATBOT_SOFTWARE_PATH,
  title: 'AI Chatbot Software: How to Choose It | Clickmasters',
  description:
    'AI chatbot software compared by type and features: how vendors count a billed resolution, data and handoff checks, website widget, WhatsApp and a trial.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Customer Support', path: '/products/ai-customer-support' },
    { name: 'AI Chatbot Software', path: AI_CHATBOT_SOFTWARE_PATH },
  ],
};

export const aiChatbotSoftwareKeywords = [
  'AI chatbot software',
  'how to choose AI chatbot software',
  'AI chatbot platform',
  'customer service chatbot software',
  'conversational AI software',
  'chatbot software features',
  'chatbot buying checklist',
  'AI chatbot pricing',
  'per-resolution pricing',
  'what counts as a chatbot resolution',
  'chatbot resolution rate',
  'chatbot security questions',
  'chatbot with human handoff',
  'chatbot software for website',
  'WhatsApp chatbot for customer service',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'What AI Chatbot Software Is' },
  { anchor: 'AI chatbot examples and use cases', href: '/solutions/ai-chatbots', section: 'What AI Chatbot Software Is' },
  { anchor: 'AI chatbot development', href: '/services/ai-chatbots', section: 'What AI Chatbot Software Is' },
  { anchor: 'AI customer support software', href: '/products/ai-customer-support/ai-customer-support-software', section: 'Four Kinds of AI Chatbot Software' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Four Kinds of AI Chatbot Software' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'AI Chatbot Software Features to Check' },
  { anchor: 'AI virtual assistant', href: '/products/ai-customer-support/ai-virtual-assistant', section: 'What the Chatbot Does and What Your Team Keeps' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'What the Chatbot Does and What Your Team Keeps' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Chatbot Resolution Rate and the Numbers in a Demo' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'Chatbot Security Questions to Ask a Vendor' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Chatbot Security Questions to Ask a Vendor' },
  { anchor: 'AI voice agent', href: '/products/ai-customer-support/ai-voice-agent', section: 'Chatbot With Human Handoff: What to Test' },
  { anchor: 'AI shopping assistant', href: '/products/ai-ecommerce-automation/ai-shopping-assistant', section: 'Example: An Online Bike Parts Shop' },
  { anchor: 'AI automation for e-commerce', href: '/industries/ai-automation-for-ecommerce', section: 'Example: An Online Bike Parts Shop' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'When Chatbot Software Is the Wrong Answer' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'When Chatbot Software Is the Wrong Answer' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Connecting Chatbot Software to Your Systems' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'From Shortlist to a Live Chatbot' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'From Shortlist to a Live Chatbot' },
] as const;

export const aiChatbotSoftware: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'AI Chatbot Software',
    heading: 'AI Chatbot Software, Chosen by Testing It on Your Own Questions',
    accentWords: 6,
    subheading:
      'Every AI chatbot software demo looks good. The differences show up later: in what the vendor counts as a billed resolution, whether a customer can reach a person, what happens to your data, and how hard it is to leave. This page sets out how to compare the options, what to check and how to run a fair trial before you commit.',
    primaryCta: { text: 'Book a Free Chatbot Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Selection Steps', href: '#how-it-works' },
    image: '/images/products/ai-chatbot-software/og.webp',
    imageAlt:
      'AI chatbot software explained by Clickmasters: kinds of software, how resolutions are counted and billed, handoff to people, data and security checks, the chat widget and a trial on real questions',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Kinds of software', 'Features to check', 'Billed resolutions', 'Data and security', 'Human handoff', 'Website widget', 'WhatsApp', 'Trial on real questions'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What AI Chatbot Software Is, and What This Page Covers',
    paragraphs: [
      'AI chatbot software is the product a business uses to put a chatbot in front of its own customers: a chat window on the website, a bot on WhatsApp or Messenger, or an AI agent inside the help desk. It reads what a customer types, answers from the content you give it, takes simple actions where it is connected to your systems, and passes the conversation to a person when it should. It is not the same thing as a general assistant such as ChatGPT, although many products in this category run on the same underlying models.',
      'This page is about choosing that software. For what chatbots can do across a support operation, see our page on [AI customer support](/products/ai-customer-support). For worked examples by use case and industry, see [AI chatbot examples and use cases](/solutions/ai-chatbots). If you already know you want one built and run for you, our [AI chatbot development](/services/ai-chatbots) page explains how we work.',
      'Most “best AI chatbot software” lists are written by vendors who rank themselves first. We do not sell a chatbot product of our own. We set up the AI agent already in your help desk when it fits, connect a builder platform when it does not, and build a custom chatbot only when neither will do. That is why this page spends more time on billing definitions, data terms and exit costs than on feature lists.',
    ],
    problems: [
      'Three vendor demos all looked strong, and nobody can say which one would answer your customers best.',
      'The quote is priced “per resolution”, but no one has read how the vendor decides a chat was resolved.',
      'The chatbot is live, and customers complain they cannot reach a person.',
      'Legal or IT has asked whether customer chats are used to train anyone’s AI model, and nobody knows.',
    ],
  },

  explainer: {
    eyebrow: 'Kinds of Software',
    heading: 'Four Kinds of AI Chatbot Software',
    paragraphs: [
      'Products sold as AI chatbot software fall into four groups, and the group matters more than the brand. The first is the AI agent built into a help desk, such as Intercom Fin, Zendesk AI agents, Freshworks Freddy AI Agent, Gorgias AI Agent and Help Scout’s Scout. It reads your help centre, hands over inside the same inbox your team already uses and reports in the same place. If the bot will mostly sit in front of your support queue, this is usually where to start. Our page on [AI customer support software](/products/ai-customer-support/ai-customer-support-software) covers the agent-facing side of the same tools.',
      'The second is the agent built into a CRM, such as HubSpot’s customer agent, which suits teams whose conversations already live in that CRM. If you run [HubSpot](/platforms/hubspot-automation-services), its agent can answer from synced content and pages and hand over in the HubSpot inbox. The third is a standalone AI chatbot platform, such as Botpress or Voiceflow, which gives more control over conversation design and channels but sits outside your help desk and needs connecting to it. The fourth is cloud conversational AI software from Google, Amazon or Microsoft, or a custom chatbot built directly on a model API: the most flexible option, and the one with the most to build, test and look after.',
    ],
    points: [
      { title: 'Help Desk AI Agent', description: 'Fastest to start and easiest to hand over; the bot is tied to that help desk, so changing help desk means rebuilding it.' },
      { title: 'CRM AI Agent', description: 'Suits teams whose chats, contacts and deals already live in one CRM; check which channels and actions it supports.' },
      { title: 'Chatbot Builder Platform', description: 'More control over flows, channels and models; needs connecting to the help desk for handoff and reporting.' },
      { title: 'Cloud Platform or Custom Build', description: 'Most control over data and behaviour; you own the testing, monitoring and maintenance that a vendor would otherwise do.' },
    ],
  },

  features: {
    eyebrow: 'Buying Checklist',
    heading: 'AI Chatbot Software Features to Check Before You Buy',
    intro:
      'Use these twelve checks as a chatbot buying checklist. Most of them only show up when you read a vendor’s help pages or run a trial, not in the sales demo. Where the software must reach order, booking or account systems, the quality of that connection decides what the bot can do; our [AI integration services](/products/general-ai-automation/ai-integration-services) page explains how those connections are built.',
    items: [
      { title: 'Grounded Answers', description: 'It answers only from sources you approve, and says so plainly when they do not cover the question.' },
      { title: 'Knowledge Sync', description: 'How often it re-reads your help centre and web pages; some sync within minutes, some weekly, some only by hand.' },
      { title: 'Actions and Lookups', description: 'Which systems it can read from or write to, such as order status, address changes or bookings, and with what permissions.' },
      { title: 'Handoff Rules', description: 'When it passes a chat to a person, by topic, request, frustration or low confidence, and what the person receives.' },
      { title: 'Business Hours', description: 'What it tells customers when nobody is available, and whether it opens a ticket for later.' },
      { title: 'Channels', description: 'Which of web chat, email, WhatsApp, Messenger, Instagram and SMS it supports in your plan, not just in the brochure.' },
      { title: 'Testing Tools', description: 'Whether you can run batches of real past questions before launch, and whether tests use up paid credits.' },
      { title: 'Billing Definition', description: 'Exactly what is counted and charged: a resolution, a conversation, a session, a request or a credit.' },
      { title: 'Spend Controls', description: 'Whether you can cap usage, and what the bot does when the allowance runs out.' },
      { title: 'Data Terms', description: 'Whether your chats train the vendor’s own models, which model providers see them and where they are processed.' },
      { title: 'Widget Accessibility', description: 'Whether the chat widget has a published accessibility conformance report against WCAG 2.2.' },
      { title: 'Export and Exit', description: 'Whether transcripts, settings and content can be exported if you move to different software.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Selection Steps',
    heading: 'How to Choose AI Chatbot Software in Six Steps',
    intro:
      'This is the method we use with clients. It replaces “which demo felt best” with evidence from your own conversations.',
    steps: [
      { title: 'Collect Real Questions', description: 'Export a few hundred recent chats and emails, remove personal details and group them by topic.' },
      { title: 'Mark What Stays Human', description: 'Agree the topics the bot must never answer, such as complaints, refunds outside policy, legal or medical questions.' },
      { title: 'Shortlist by Kind', description: 'Pick one or two products from the kind of software that fits where your conversations already live.' },
      { title: 'Run the Same Test Set', description: 'Load the same help content into each product and run the same questions, including awkward and off-topic ones.' },
      { title: 'Read the Transcripts', description: 'Grade answers by hand: correct, partly correct, wrong, or rightly handed over. Do not rely on the vendor dashboard alone.' },
      { title: 'Price the Real Volume', description: 'Apply each vendor’s billing definition to your volumes and handoff rate, then compare the totals and the exit costs.' },
    ],
  },

  benefits: {
    eyebrow: 'What Good Software Gives You',
    heading: 'What the Right Customer Service Chatbot Software Changes',
    intro:
      'Chosen and set up well, customer service chatbot software changes how customers get answers and how your team spends its time.',
    items: [
      { title: 'Answers at Any Hour', description: 'Evening and weekend visitors get a real answer from your content instead of an auto-reply.' },
      { title: 'Handoffs With Context', description: 'When a person takes over, they see the conversation so far and do not start from scratch.' },
      { title: 'One Version of Each Policy', description: 'Answers come from the same approved pages, so delivery and returns rules are stated the same way every time.' },
      { title: 'Predictable Bills', description: 'Knowing the billing definition up front means fewer surprises when volume grows.' },
      { title: 'Fewer Repeat Questions', description: 'Routine questions stop reaching the queue, leaving your team the cases that need judgment.' },
      { title: 'Clear Gaps in Your Content', description: 'Unanswered questions show which help articles are missing or out of date.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Bot and Team',
    heading: 'What the Chatbot Does and What Your Team Keeps',
    paragraphs: [
      'Good AI chatbot software handles the predictable part of a conversation and recognises where its job ends. In our set-ups, the bot answers from approved content, asks a clarifying question when a request is vague, and collects the details a person will need before it hands over. Decisions about money, exceptions and complaints stay with your team.',
      'Some businesses want the chatbot to complete tasks rather than answer, such as rescheduling a booking or changing an account. That is the job of an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant), which builds on the same software with more actions and tighter permissions. Ticket routing, tagging and follow-up behind the chat belong to [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation).',
    ],
    aiDoes: [
      'Answers routine questions from approved sources',
      'Asks a clarifying question when a request is vague',
      'Looks up order or booking status where connected',
      'Collects the details a person will need',
      'Hands over with the conversation attached',
      'Logs each chat in your help desk or CRM',
    ],
    peopleDo: [
      'Handle complaints and upset customers',
      'Decide refunds, credits and policy exceptions',
      'Answer anything legal, medical or financial',
      'Review transcripts and fix content gaps',
    ],
  },

  spotlight: {
    eyebrow: 'AI Chatbot Pricing',
    heading: 'What Counts as a Chatbot Resolution, and How Each Vendor Bills It',
    paragraphs: [
      'Most AI chatbot pricing now depends on a definition, and per-resolution pricing in particular means different things at different vendors. Intercom bills Fin per outcome, at most one per conversation. A resolution counts when, after Fin’s last answer, the customer “either confirms the answer was satisfactory (confirmed resolution), or exits the conversation without requesting further assistance (assumed resolution)”. Intercom states that a customer who leaves after an answer without asking for more help is charged as an assumed resolution, and that the charge is removed if they later return to the same conversation for more help. A handoff that follows one of your configured Procedures is also a billable outcome; a request to speak to a human is not.',
      'Zendesk changed its model on 18 May 2026. It now charges only for verified resolutions: when a conversation ends, an LLM reviews the text to confirm the request was satisfactorily resolved, and conversations that fail that check, called contained resolutions, are not charged. Messaging and email conversations end 72 hours after the first message. HubSpot’s customer agent uses credits only when it delivers a resolution, defined as at least one reply that shares a content source or performs an action, with no handoff requested by the visitor within 72 hours of their last response. HubSpot notes that a rep picking up the chat manually does not count as a handoff, and that an email thread reopened after 72 hours can be charged again.',
      'Others count differently. Help Scout charges for a resolution when Scout answers and the customer does not ask for more help after the last AI response. Gorgias treats an interaction as automated if no human is needed within 72 hours, and charges an automation fee on top of its ticket fee. Freshworks bills Freddy AI Agent per session, all messages within 24 hours, whether or not anything is resolved. Botpress counts any conversation with at least two messages from the customer, and states that “Resolution pricing creates disputes over what ‘resolved’ means”. Google Conversational Agents and Amazon Lex charge per request, and Microsoft Copilot Studio charges in credits per answer or action.',
    ],
    points: [
      { title: 'Ask for the Written Definition', description: 'Get the vendor’s billing page, not the sales summary, and keep a copy with the contract.' },
      { title: 'Check the Time Window', description: 'Find out how long after a chat the status is fixed, and whether a returning customer reverses the charge.' },
      { title: 'Check Who Decides', description: 'Some vendors infer a resolution from silence, some use an AI review, some count every conversation.' },
      { title: 'Model Your Own Volume', description: 'Apply the definition to your real chats and handoff rate rather than the vendor’s example.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Reading the Numbers',
      heading: 'Chatbot Resolution Rate and the Numbers in a Demo',
      accentWords: 3,
      paragraphs: [
        'A chatbot resolution rate tells you less than it seems, because each vendor uses its own definition. A customer who gives up and closes the window can count as resolved under one product’s rules and not under another’s. Zendesk’s own model separates verified resolutions, which pass its review, from contained ones, where the customer did not ask for more but the review was not satisfied. That gap is exactly what a headline percentage hides.',
        'The risk of reading silence as success is well documented. In its June 2023 report on chatbots in consumer finance, the US Consumer Financial Protection Bureau described “doom loops” that occur “when a customer’s issue falls outside the chatbot’s limited capabilities”, and warned that institutions risk “causing consumer harm when deploying chatbot technology”. Vendor claims need the same care: in August 2025 the US Federal Trade Commission sued Air AI, alleging it marketed “conversational AI” it claimed could replace human customer service representatives.',
        'We measure a chatbot the same way before and after launch: a sample of transcripts graded by a person, the share handed over and why, repeat contacts on the same issue within a few days, and customer feedback on the bot’s answers. Those figures sit alongside the vendor dashboard, not in place of it. Measuring the whole support queue, not just the bot, is covered under [customer support automation](/solutions/customer-support-automation).',
      ],
      points: [
        { title: 'Graded Transcripts', description: 'A person checks a weekly sample: right, partly right, wrong or rightly handed over.' },
        { title: 'Handoff Share and Reasons', description: 'How often the bot hands over, and whether it was the right call.' },
        { title: 'Repeat Contacts', description: 'Customers who come back about the same issue were not really helped.' },
        { title: 'Billed vs Verified', description: 'Compare what you were charged for with what your own review says was resolved.' },
      ],
    },
    {
      eyebrow: 'Data and Security',
      heading: 'Chatbot Security Questions to Ask a Vendor',
      accentWords: 3,
      paragraphs: [
        'The first of the chatbot security questions is whether your customers’ chats train anyone’s model, and the answer has two parts. Most vendors say the third-party model providers they use may not train on your data, and several, including Intercom, Zendesk, HubSpot and Gorgias, describe zero data retention with those providers. The vendor’s own models are a separate question. HubSpot says it may use customer data to train its own AI models, that the setting is on by default and that data already used cannot be removed from trained models. Freshworks trains many of its models on data from consenting customers unless they opt out, Zendesk lets customers control whether their data trains its proprietary models, and Gorgias says its AI Agent learns from interactions across other brands.',
        'If you build directly on a model API, the defaults are published. OpenAI states that data sent to its API has not been used for training since 1 March 2023 unless you opt in, and keeps abuse-monitoring logs for up to 30 days. Anthropic states that it does not train on API inputs and outputs by default, deletes them within 30 days, and offers zero data retention by arrangement. Under the GDPR, a vendor processing chats for you needs a processor contract (Article 28), customers must be told how their data is used when it is collected (Article 13), and chats should not be kept longer than needed (Article 5).',
        'Ask where data is processed, not only where it is stored. Intercom, for example, offers US, EU and Australian hosting but says Australian workspaces are still processed in the US for Fin. Finally, ask what the chatbot can change. A bot that can only read order status is a smaller risk than one that can edit addresses or issue refunds, because instructions hidden in a message can try to make it misuse its tools. Our page on [AI agent development](/products/ai-agents-platforms/ai-agent-development) explains how that is tested, and [data and integration](/services/data-and-integration) covers keeping connected systems clean and permissioned.',
      ],
      points: [
        { title: 'Training on Your Data', description: 'By the model provider, and separately by the vendor’s own models; on or off by default?' },
        { title: 'Retention and Region', description: 'How long chats are kept, and where they are processed as well as stored.' },
        { title: 'Processor Terms', description: 'A data processing agreement and a current list of subprocessors, including model providers.' },
        { title: 'Read or Write Access', description: 'Which systems the bot can change, and what needs a person’s approval first.' },
      ],
    },
    {
      eyebrow: 'Handoff',
      heading: 'Chatbot With Human Handoff: What to Test',
      accentWords: 3,
      paragraphs: [
        'Every product lists handoff as a feature; what matters is how it behaves. Test what triggers it: an explicit request for a person, a topic you have ruled out, frustration, or low confidence. Intercom states that Fin hands off automatically when it detects high-risk content, including high-risk medical, legal or financial advice, and that when an escalation rule matches it does not attempt an answer. Gorgias sends a reply only if a second model’s confidence check passes; otherwise it hands over. Then check what the person receives: the full transcript, a summary, the customer’s details and the order in question.',
        'Test outside office hours too. Zendesk lets AI agent flows check business hours and team availability before offering a person. Freshworks states that when its session allowance runs out, the AI agent stops and conversations go to live agents, but on self-service widgets it simply stops. And plan for the software itself failing: on 3 November 2026 Zendesk reported a five-hour incident in which AI agents gave fallback answers and handoffs to human agents failed. A fallback route to your team should not depend on the bot.',
        'The rules are moving the same way. California’s AB 1609, signed on 28 September 2026 and taking effect on 1 January 2027, requires large businesses serving California consumers to provide access to human customer service during business hours and to disclose when a representative is a chatbot. Conversations that start on the phone need the same thinking; our [AI voice agent](/products/ai-customer-support/ai-voice-agent) page covers call transfer.',
      ],
      points: [
        { title: 'Triggers', description: 'A request for a person, ruled-out topics, frustration and low confidence all hand over.' },
        { title: 'Context Passed', description: 'Transcript, summary, customer and order details arrive with the chat.' },
        { title: 'Out of Hours', description: 'The bot says when a person will reply and opens a ticket instead of looping.' },
        { title: 'Fallback', description: 'If the bot or its provider fails, customers can still reach your team.' },
      ],
    },
    {
      eyebrow: 'The Widget',
      heading: 'Chatbot Software for Your Website: The Chat Widget',
      accentWords: 3,
      paragraphs: [
        'When you choose chatbot software for a website, the chat widget becomes part of the site, so it carries the site’s accessibility duties. WCAG 2.2 requires that all functionality works from a keyboard (2.1.1), that a focused component is not entirely hidden by other content (2.4.11), and that status messages such as “the agent is typing” can be announced by assistive technology without taking focus (4.1.3). Ask the vendor for its accessibility conformance report. Intercom says its Web Messenger was assessed in January 2026 and “largely” supports WCAG 2.2 AA, and Zendesk publishes an accessibility conformance report for its Web Widget dated September 2025.',
        'In the EU, the European Accessibility Act has applied since 28 June 2025 and covers e-commerce services. In the US, the Department of Justice has no regulation setting detailed web standards for businesses, but states that its long-standing reading of the ADA applies to web accessibility. Most widgets also load scripts and store data before anyone opens them, so the widget should follow your cookie consent settings.',
        'Disclosure belongs in the widget as well. Article 50(1) of the EU AI Act, which has applied since 2 August 2026, requires AI systems that interact with people to be designed so that people are informed they are interacting with an AI system, unless this is obvious. Maine’s law bars using an AI chatbot in trade in a way that may mislead a reasonable consumer into thinking they are talking to a human, unless they are told clearly and conspicuously. A short line at the start of each chat meets both.',
      ],
      points: [
        { title: 'Keyboard and Focus', description: 'The widget opens, works and closes from the keyboard, and never hides focused content.' },
        { title: 'Screen Reader Updates', description: 'New messages and typing status are announced without stealing focus.' },
        { title: 'Consent and Speed', description: 'Scripts load in line with your cookie consent and do not slow the page.' },
        { title: 'AI Disclosure', description: 'Customers are told at the start that they are chatting with an AI system.' },
      ],
    },
    {
      eyebrow: 'Messaging Channels',
      heading: 'WhatsApp Chatbot for Customer Service: Rules and Costs',
      accentWords: 3,
      paragraphs: [
        'A WhatsApp chatbot for customer service runs on Meta’s WhatsApp Business Platform, which has its own rules on top of your chatbot software. When a customer messages you, a 24-hour customer service window opens; inside it you can reply freely, and outside it you can only send pre-approved template messages. Meta charges per message sent by the business, by category and country, and never for messages from customers.',
        'Costs changed recently. From 1 October 2026 Meta resumed charging for service messages, which had been free since November 2024, with a free tier of 1,000 delivered service messages per business phone number each month; a further rate change takes effect on 1 January 2027. A chatbot that sends several short replies per question now costs more than one that answers in a single message. Meta’s terms also bar AI providers from using the platform when the AI is the primary, rather than incidental or ancillary, functionality being offered. A business using a chatbot to serve its own customers is a different case from a company offering a general-purpose AI assistant on WhatsApp.',
        'Check channel support in the specific product and plan. Intercom lists Fin on its Messenger, email, WhatsApp, SMS, Facebook and Instagram; Zendesk and HubSpot support WhatsApp; Freshworks lists WhatsApp, Instagram, Messenger and LINE among its channels; Gorgias deploys its AI Agent on email and chat; and Help Scout’s Scout works in its Beacon widget and email.',
      ],
      points: [
        { title: '24-Hour Window', description: 'Free-form replies only within 24 hours of the customer’s last message; templates after that.' },
        { title: 'Per-Message Charges', description: 'Service messages are charged again from 1 October 2026, after 1,000 free per number each month.' },
        { title: 'Fewer, Fuller Replies', description: 'Design answers to resolve in one message where possible.' },
        { title: 'Primary vs Incidental AI', description: 'Meta’s terms target AI providers, not businesses serving their own customers.' },
      ],
    },
    {
      eyebrow: 'Lock-In',
      heading: 'Lock-In, Trials and Leaving: The Costs Nobody Demos',
      accentWords: 3,
      paragraphs: [
        'The help desk AI agent is the easiest kind of chatbot software to start with and the hardest to take with you. Its conversation rules, actions and reports live inside that help desk, so moving help desk means rebuilding the bot. Keep the parts you own outside it: your help articles, policies and test questions should live in your own knowledge base or documents, with the chatbot reading from them, so a switch means reconnecting sources rather than rewriting them. Ask how transcripts can be exported, in what format, and for how long they are kept after you leave.',
        'Trials cost money in different ways. HubSpot states that previewing and testing its customer agent does not use credits, and Intercom gives a free preview and a one-time allowance of resolutions to test with customers. Freshworks states that previewing Freddy AI agents consumes sessions, Voiceflow’s tests and simulations consume credits when they use LLM features, and Botpress counts emulator conversations. Budget for the trial you actually intend to run.',
      ],
      points: [
        { title: 'Own Your Content', description: 'Keep help articles and test sets in a source you control.' },
        { title: 'Export Terms', description: 'Transcripts, settings and reports: format, scope and retention after cancellation.' },
        { title: 'Trial Costs', description: 'Some vendors bill tests and previews; some do not.' },
        { title: 'Allowance Run-Out', description: 'Know what the bot does when credits or sessions are used up.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Online Bike Parts Shop Chooses Chatbot Software',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client story. An online shop selling bicycle parts, with a small support team, runs Shopify and Gorgias. Customers ask about delivery, returns, compatibility (“will this cassette fit my hub?”) and order status, mostly in web chat and email, and increasingly on WhatsApp. The owner has shortlisted Gorgias’s own AI Agent, a builder platform connected to Gorgias, and a custom build.',
        'We collect 300 recent conversations, remove personal details and mark the topics that stay human: damaged deliveries, warranty claims and anything about fitting parts that affect braking. All three options get the same help articles and the same test questions. The Gorgias AI Agent answers from the help centre and Shopify data, can update an address in Shopify, and stays inside the inbox the team already uses, but it deploys on email and chat, not WhatsApp. The builder covers WhatsApp but needs a handoff connection into Gorgias. Compatibility questions are weak in every option until the product data itself is cleaned up, which is a job for an [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant) rather than a support bot.',
        'The decision: start with the Gorgias AI Agent on chat and email, priced on the shop’s own volume using Gorgias’s automated-interaction definition, and revisit WhatsApp once its per-message costs and the team’s weekend cover are clear. More on how online shops approach this is on our [AI automation for e-commerce](/industries/ai-automation-for-ecommerce) page.',
      ],
      points: [
        { title: 'Same Test for All', description: 'Three options, one set of 300 real questions, graded by hand.' },
        { title: 'Human Topics Fixed First', description: 'Damage, warranty and safety-related fitting questions always go to a person.' },
        { title: 'Channel Gap Accepted', description: 'WhatsApp deferred rather than adding a second tool on day one.' },
        { title: 'Data Before Bot', description: 'Compatibility answers wait for cleaner product data.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Chatbot Software Is the Wrong Answer',
      accentWords: 3,
      paragraphs: [
        'Chatbot software is the wrong purchase when the answers do not exist in writing yet, when most contacts are complaints or one-off judgment calls, or when a better page, form or search would remove the question altogether. It is also the wrong tool for staff questions about internal policies, which are better served by [AI knowledge assistants](/services/ai-knowledge-assistants) that respect internal permissions.',
        'Equally, if the job needs several steps across systems, with the path changing case by case, a chatbot answering questions is not enough; that is the territory of [AI agents](/solutions/ai-agents), with the extra testing and permissions they need. We say so in the audit when we think a chatbot is not the right first step.',
      ],
      points: [
        { title: 'No Written Answers', description: 'Write the help content first; the bot can only repeat what exists.' },
        { title: 'Mostly Complaints', description: 'People, not bots, should handle contacts that need judgment.' },
        { title: 'Fixable by a Page', description: 'If one clear page would end the question, write the page.' },
        { title: 'Multi-Step Work', description: 'Work across systems may need an agent with approvals, not a chatbot.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who This Suits',
    heading: 'Who Asks Us to Help Choose AI Chatbot Software',
    items: [
      { title: 'Support Leads Comparing Vendors', description: 'Teams with two or three demos booked who want a fair test on their own questions.' },
      { title: 'Help Desk Owners', description: 'Teams on Zendesk, Intercom, Freshdesk, Gorgias, Help Scout or HubSpot deciding whether the built-in AI agent is enough.' },
      { title: 'Online Shops', description: 'Stores that need order lookups and returns answers in chat, with payment and damage issues kept human.' },
      { title: 'Software Companies', description: 'SaaS teams answering how-to questions from their documentation, with bugs routed to engineers.' },
      { title: 'Teams With a Disappointing Bot', description: 'Businesses whose current chatbot loops, guesses or hides the way to a person.' },
      { title: 'Risk and IT Reviewers', description: 'People who need clear answers on training, retention, regions and processor terms before sign-off.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Connecting Chatbot Software to Your Systems',
    paragraphs: [
      'Most of the value comes from connections. A chatbot that can read order status from Shopify or WooCommerce, check a booking or see a customer’s plan answers far more than one limited to help articles. Handoffs should land as normal conversations in the help desk your team already uses, and chat records should reach the CRM where your sales and account teams work.',
      'Where the software has no ready-made connection, we use workflow tools such as [n8n](/platforms/n8n-automation-services), Make or Zapier, or direct APIs, with each connection given only the access it needs. Read access comes first; anything that changes a record gets tested separately and, where the stakes are higher, needs a person’s approval.',
    ],
    groups: [
      { label: 'Help Desk AI Agents', items: ['Intercom Fin', 'Zendesk AI agents', 'Freshworks Freddy', 'Gorgias AI Agent', 'Help Scout Scout'] },
      { label: 'CRM and Builders', items: ['HubSpot customer agent', 'Botpress', 'Voiceflow'] },
      { label: 'Cloud and Models', items: ['Google Conversational Agents', 'Microsoft Copilot Studio', 'Amazon Lex', 'OpenAI', 'Anthropic'] },
      { label: 'Channels', items: ['Website chat widget', 'WhatsApp', 'Messenger', 'Instagram', 'Email'] },
      { label: 'Store and CRM Data', items: ['Shopify', 'WooCommerce', 'HubSpot', 'Salesforce', 'Zoho'] },
      { label: 'Automation Layer', items: ['n8n', 'Make', 'Zapier', 'APIs'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Teams Ask Clickmasters to Set Up Their Chatbot',
    intro:
      'Clickmasters is an AI automation agency. For chatbots, we help you pick the right software, set it up around your content and rules, and connect it to the systems it needs.',
    items: [
      { title: 'No Product to Push', description: 'We do not sell our own chatbot software, so the recommendation follows your test results.' },
      { title: 'Billing Read Before Signing', description: 'We apply each vendor’s billing definition to your real volumes.' },
      { title: 'Tested on Your Questions', description: 'Every option runs the same set of real, anonymised conversations.' },
      { title: 'Handoff Built First', description: 'The route to a person is set up and tested before the bot answers anyone.' },
      { title: 'Data Terms Checked', description: 'Training, retention and processing regions are reviewed with your IT or legal lead.' },
      { title: 'Yours to Keep', description: 'Accounts, content, test sets and settings are in your name.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'From Shortlist to a Live Chatbot',
    intro:
      'Every project starts with a [free automation audit](/free-automation-audit) of your conversations and current tools. If you want only a recommendation, without the set-up, that is available through our [AI strategy advisory](/services/ai-strategy-advisory) work.',
    steps: [
      { title: 'Free Audit', description: 'We review your channels, help desk and a sample of conversations, and say whether a chatbot is the right first step.' },
      { title: 'Test Set and Rules', description: 'We build an anonymised set of real questions and agree with you which topics always go to a person.' },
      { title: 'Shortlist and Trial', description: 'One or two products of the right kind run the same test; we grade the transcripts with you.' },
      { title: 'Decision', description: 'You get a written comparison of answer quality, handoff, data terms, billing on your volumes and exit costs.' },
      { title: 'Set-Up and Staged Launch', description: 'We connect sources, channels and systems, then go live on low-risk topics first.' },
      { title: 'Review', description: 'We go through real transcripts with you after launch; support terms are agreed in the written quote.' },
    ],
    note: 'After the audit you get a written quote covering scope, deliverables, the software and usage costs you would pay each vendor directly, support terms and the stages of work.',
  },

  cta: {
    bandHeading: 'Choose chatbot software on evidence',
    heading: 'Test AI Chatbot Software on Your Own Customers’ Questions',
    description:
      'Book a free, no-obligation audit. We will look at your conversations and tools, tell you which kind of chatbot software fits, and show what a fair trial would involve.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Chatbot Software: Common Questions',
  faqSideText: 'Comparing chatbot vendors? Book a free audit and we will help you test them on your own conversations.',
  faqs: [
    {
      question: 'What is AI chatbot software?',
      answer:
        'It is software a business uses to run a chatbot for its own customers, on its website, in messaging apps or inside its help desk. It answers from content you approve, can look things up in connected systems and hands conversations to a person when needed.',
    },
    {
      question: 'How do I choose AI chatbot software?',
      answer:
        'Start from where your conversations already live, shortlist one or two products of that kind, and run the same set of real past questions through each. Grade the transcripts by hand, test the handoff, read the data terms and apply each billing definition to your own volume.',
    },
    {
      question: 'What counts as a resolution in per-resolution pricing?',
      answer:
        'It depends on the vendor. Some count a chat as resolved when the customer does not ask for more help after the last answer, some wait 72 hours, and Zendesk uses an AI review of the conversation. Read the vendor’s billing page before you sign.',
    },
    {
      question: 'Is a high chatbot resolution rate a good sign?',
      answer:
        'Only if you know how it is measured. A customer who gives up and leaves can count as resolved under some definitions. Check a sample of transcripts yourself and watch for customers who come back about the same issue.',
    },
    {
      question: 'Should we use the AI agent in our help desk or a separate chatbot platform?',
      answer:
        'If most conversations end up in your help desk, its built-in agent is usually the simplest start, because handoff and reporting stay in one place. A separate platform makes sense when you need channels, flows or models the help desk agent does not support.',
    },
    {
      question: 'Will our customer chats be used to train AI models?',
      answer:
        'Check two things: whether the model providers the vendor uses may train on your data, and whether the vendor trains its own models on it. Some vendors have this switched on by default with an opt-out, so ask before you connect live data.',
    },
    {
      question: 'Can customers always reach a person?',
      answer:
        'They should. We set up handoff on request, on ruled-out topics and on low confidence, with a clear message outside office hours. In California, AB 1609 requires large businesses to offer access to a human during business hours from 1 January 2027.',
    },
    {
      question: 'Do we have to tell customers they are chatting with AI?',
      answer:
        'In the EU, the AI Act requires people to be informed they are interacting with an AI system unless it is obvious, from 2 August 2026. Some US states have similar rules, so we add a short disclosure at the start of every chat.',
    },
    {
      question: 'Does a WhatsApp chatbot cost extra?',
      answer:
        'Usually, yes. Meta charges per message sent by the business, and from 1 October 2026 service messages are charged again after a free tier of 1,000 a month per number. That is on top of your chatbot software’s own billing.',
    },
    {
      question: 'Is the website chat widget accessible?',
      answer:
        'It varies by product. Ask for the vendor’s accessibility conformance report against WCAG 2.2 and test keyboard use and screen reader announcements yourself before launch.',
    },
    {
      question: 'What happens if we switch chatbot software later?',
      answer:
        'Rules, actions and reports built inside one product usually have to be rebuilt in the next. Keeping your help content and test questions in sources you own, and checking export terms for transcripts, keeps the switch manageable.',
    },
    {
      question: 'How is a chatbot project with Clickmasters priced?',
      answer:
        'After a free audit you receive a written quote for our work. Software and usage are billed by each vendor to you directly, and the quote includes our estimate of those costs on your volumes.',
    },
  ],
};
