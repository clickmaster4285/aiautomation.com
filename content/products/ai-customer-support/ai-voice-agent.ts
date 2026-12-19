// content/products/ai-customer-support/ai-voice-agent.ts
// Copy + SEO for /products/ai-customer-support/ai-voice-agent.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-voice-agent-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the SOFTWARE decision: three kinds of AI voice agent software (built into contact-centre and help desk
//   platforms, phone-system add-ons, developer platforms) and what to check in each: phone numbers and SIP, handoff,
//   turn-taking, actions, testing, recordings and data use, disclosure and consent, billing basis. Owned elsewhere:
//   /solutions/ai-voice-agents owns the bare plural, use cases, by industry and IVR comparison; /services/ai-voice-agents
//   owns development, custom builds and the AI receptionist build; /solutions/appointment-booking-automation owns
//   booking. Identity checks and action limits are covered on ai-customer-service-automation and linked.
// - Same controls as the parent: callers can always reach a person; the agent says it is AI at the start.
// - Vendor facts are dated and sourced (Amazon Connect, Microsoft, Google, Zendesk, Intercom, Twilio, Aircall,
//   RingCentral, OpenAI, ElevenLabs, Vapi, Retell). NOT stated (unverified on 10 Dec 2026): Google billing and
//   language counts, Dialpad agent docs, ElevenLabs SIP page, California Penal Code 632, ICO telephone guidance, the
//   FCC call-authentication page, any latency figures. No vendor prices.
// - No statistics, percentages, containment rates, testimonials, client names, guarantees. Not legal advice. The
//   worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_VOICE_AGENT_PATH = '/products/ai-customer-support/ai-voice-agent';

export const aiVoiceAgentSeo: HubSeo = {
  name: 'AI Voice Agent',
  path: AI_VOICE_AGENT_PATH,
  title: 'AI Voice Agent Software: How to Choose One | Clickmasters',
  description:
    'How to choose an AI voice agent: built-in, phone system and developer platforms, phone numbers, handoff to people, testing, recordings and caller consent.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Customer Support', path: '/products/ai-customer-support' },
    { name: 'AI Voice Agent', path: AI_VOICE_AGENT_PATH },
  ],
};

export const aiVoiceAgentKeywords = [
  'AI voice agent',
  'AI voice agent software',
  'AI voice agent platform',
  'AI phone agent',
  'AI calling agent',
  'AI voice assistant',
  'best AI voice agent platform',
  'how to choose an AI voice agent',
  'AI voice agent latency',
  'AI voice agent human handoff',
  'SIP trunking for voice agents',
  'AI voice agent testing',
  'AI voice agent data privacy',
  'AI voice agent disclosure and consent',
  'AI voice agent containment rate',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI customer support', href: '/products/ai-customer-support', section: 'What Is an AI Voice Agent?' },
  { anchor: 'AI voice agents', href: '/solutions/ai-voice-agents', section: 'What Is an AI Voice Agent?' },
  { anchor: 'AI voice agent development', href: '/services/ai-voice-agents', section: 'How to Choose an AI Voice Agent' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Set Up' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'What the Voice Agent Does and What People Keep' },
  { anchor: 'AI virtual assistant', href: '/products/ai-customer-support/ai-virtual-assistant', section: 'AI Voice Agent Human Handoff' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'Actions During the Call' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Actions During the Call' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'AI Voice Agent Data Privacy and Recordings' },
  { anchor: 'AI chatbot software', href: '/products/ai-customer-support/ai-chatbot-software', section: 'Billing and the AI Voice Agent Containment Rate' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'Example: A Car Dealership Service Desk' },
  { anchor: 'AI receptionist case study', href: '/case-studies/ai-receptionist-lead-response-automation', section: 'Example: A Car Dealership Service Desk' },
  { anchor: 'HubSpot', href: '/platforms/hubspot-automation-services', section: 'Where the Voice Agent Connects' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Voice Agent Connects' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Voice Agent Connects' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Voice Agent Connects' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up a Voice Agent' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set Up a Voice Agent' },
  { anchor: 'AI voice agent testing', href: '/blog/ai-voice-agent-testing', section: 'Testing Tools to Look For in Voice Agent Software' },
] as const;

export const aiVoiceAgent: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Voice Agent',
    heading: 'AI Voice Agent Software Matched to the Calls You Take',
    accentWords: 5,
    subheading:
      'An AI voice agent answers or makes phone calls, understands what the caller says and can act in your systems. There are now three kinds of software to choose from. This guide explains each one, and the checks that matter more than the demo: phone numbers, handoff to people, testing, recordings and caller consent.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-voice-agent/og.webp',
    imageAlt:
      'AI voice agent software explained by Clickmasters: built-in, phone system and developer platforms compared on phone numbers, handoff to people, testing, recordings and caller consent',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Three kinds of software', 'Numbers and SIP', 'Warm handoff', 'Tested before launch', 'Recordings decided', 'AI disclosed'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is an AI Voice Agent?',
    paragraphs: [
      'An AI voice agent is software that holds a spoken conversation on the phone. It turns the caller’s speech into text, works out what they want, replies in a natural voice and can take actions such as checking an order or booking a slot. You may also see it called an AI phone agent, an AI calling agent when it makes outbound calls, or an AI voice assistant. Unlike a menu that asks callers to press 1 or 2, it lets people say what they need in their own words.',
      'The choice of AI voice agent software matters more than it first appears. The same demo can sit on very different foundations: a feature inside your contact centre, an add-on to your business phone system, or a developer platform you build on. Each makes different trade-offs on phone numbers, languages, handing calls to people, recordings and cost. This page compares those foundations, using what each vendor documents.',
      'This is part of our [AI customer support](/products/ai-customer-support) work. Examples of which calls to automate, sector by sector, are on our [AI voice agents](/solutions/ai-voice-agents) page.',
    ],
    problems: [
      'Calls go unanswered at busy times and after hours.',
      'Staff spend hours on the same simple phone questions.',
      'The demo sounded great, but nobody tested real callers.',
      'Transfers to people lose everything the caller already said.',
      'Nobody knows where call recordings and transcripts are kept.',
      'Callers are not told they are talking to AI.',
    ],
  },

  explainer: {
    eyebrow: 'Choosing',
    heading: 'How to Choose an AI Voice Agent',
    paragraphs: [
      'The first step in how to choose an AI voice agent is deciding which kind of software fits. The first kind is built into contact-centre and help desk platforms. Amazon Connect’s agentic self-service lets AI agents resolve customer issues across voice and chat. Microsoft’s Dynamics 365 Contact Center has a voice channel built on Azure Communication Services, and Copilot Studio offers real-time voice agents. Zendesk and Intercom both offer voice AI agents that hand calls to their own inboxes. This kind suits teams that already run their service on one of those platforms.',
      'The second kind is an add-on to your business phone system, such as Aircall’s AI Voice Agent or RingCentral’s AI Receptionist. These suit smaller teams whose calls already flow through that phone system. The third kind is a developer platform, such as OpenAI’s realtime voice models, ElevenLabs Agents, Vapi, Retell or Twilio’s ConversationRelay, which connects calls to an AI application you bring. These give the most control and need the most building. There is no single best AI voice agent platform; the right one is usually the kind that sits closest to where your calls and customer records already live. When a custom build is the right answer, our [AI voice agent development](/services/ai-voice-agents) service covers it.',
    ],
    points: [
      { title: 'Built Into Your Platform', description: 'Contact centre or help desk voice AI.' },
      { title: 'Phone System Add-On', description: 'AI on the business phone line you have.' },
      { title: 'Developer Platform', description: 'Most control, most building.' },
      { title: 'Closest to Your Data', description: 'Usually the right starting point.' },
    ],
  },

  features: {
    eyebrow: 'What We Set Up',
    heading: 'What We Set Up',
    intro:
      'We configure the voice AI your platform already offers where it fits, and build on a developer platform only when it does not. Connections to your systems use [AI workflow automation](/services/ai-workflow-automation), and every call has a way to a person.',
    items: [
      { title: 'Software Choice', description: 'The kind of platform matched to your calls and systems.' },
      { title: 'Numbers and Routing', description: 'New, ported or forwarded numbers set up.' },
      { title: 'Greeting and Disclosure', description: 'The agent says it is AI and who it calls for.' },
      { title: 'Call Flows', description: 'The questions it answers and the details it collects.' },
      { title: 'Actions', description: 'Lookups and bookings in your systems, within limits.' },
      { title: 'Warm Handoff', description: 'Transfers to people with a summary.' },
      { title: 'Testing', description: 'Simulated and real test calls before launch.' },
      { title: 'Recording Settings', description: 'Notices, retention and payment pauses decided.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Inbound Call, Step by Step',
    intro: 'A customer calls outside office hours to ask about an order. This is the path in a typical set-up.',
    steps: [
      { title: 'Call Answered', description: 'The agent greets the caller and says it is an AI assistant.' },
      { title: 'Recording Notice', description: 'The caller is told if the call is recorded.' },
      { title: 'Request Understood', description: 'The caller explains in their own words.' },
      { title: 'Caller Checked', description: 'Details confirmed before any account information is shared.' },
      { title: 'Action Taken', description: 'The order is looked up and the status read back.' },
      { title: 'Person If Needed', description: 'Transferred with a summary, or a callback booked.' },
      { title: 'Call Logged', description: 'Transcript and outcome saved to the ticket or CRM.' },
      { title: 'Reviewed', description: 'A sample of calls reviewed each week.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What an AI Phone Agent Gives You',
    intro: 'A well-built AI phone agent answers every call, handles the simple ones and passes the rest to people with the context they need.',
    items: [
      { title: 'Every Call Answered', description: 'No queue or voicemail for simple requests.' },
      { title: 'Out-of-Hours Cover', description: 'Simple requests handled at any time.' },
      { title: 'Staff on Harder Calls', description: 'People spend time where judgment matters.' },
      { title: 'Better Transfers', description: 'Callers do not repeat themselves.' },
      { title: 'Searchable Records', description: 'Transcripts and outcomes on every call.' },
      { title: 'Several Languages', description: 'Many platforms answer in more than one language.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'What the Voice Agent Does and What People Keep',
    paragraphs: [
      'Voice adds failure points that text does not have. Retell’s documentation warns that speech recognition often confuses closely related languages. ElevenLabs says background voices are a major cause of incorrect transcripts and false interruptions. Microsoft notes that transcript logging for some voice agents is limited, so some turns may not be captured. Zendesk says its voice AI agents are not intended to be used to evaluate and classify emergency calls. These are reasons to keep the agent’s job narrow and its route to a person short. The same principle runs through the [AI agents](/solutions/ai-agents) we build for other channels.',
      'People keep anything urgent, emotional or unusual: complaints, safety and medical concerns, bereavement, legal threats, payment disputes and any caller who asks for a person. Callers who sound confused or distressed are passed to a person rather than kept in an automated flow.',
    ],
    aiDoes: [
      'Answers and greets every call',
      'Understands requests in plain speech',
      'Answers common questions from approved content',
      'Looks up orders and bookings within limits',
      'Collects details and books callbacks',
      'Writes a transcript and summary',
    ],
    peopleDo: [
      'Take urgent and emotional calls',
      'Handle complaints and disputes',
      'Decide exceptions and refunds',
      'Answer anything outside the script',
      'Review call samples each week',
      'Change what the agent may do',
    ],
  },

  spotlight: {
    eyebrow: 'Handoff',
    heading: 'AI Voice Agent Human Handoff',
    paragraphs: [
      'AI voice agent human handoff is where the caller judges the whole system. Platforms document several ways to transfer. ElevenLabs describes a warm transfer, which summarises the situation for the person receiving the call, a cold transfer that passes the call without a summary, a conference mode and SIP REFER, which hands the call directly to another destination. Retell’s warm transfer keeps the agent on the line until a real person starts speaking, then debriefs them, with an optional whisper message the caller cannot hear. Intercom’s Fin Voice rings a selected team and adds a summary to the conversation, and Amazon Connect lets you replace its default escalate tool with one that captures the reason, summary, intent and sentiment.',
      'The details decide whether handoff works. Aircall requires a routing step placed immediately after the AI Voice Agent in the call flow, and transfer branches are not available if the agent is assigned to multiple numbers. A team that is busy or closed needs a fallback, such as a callback booked or a voicemail with the summary attached. The CFPB’s 2023 review of chatbots warned of doom loops with no offramp to a human customer service representative; the same risk is sharper on the phone, so callers can ask for a person at any point, by voice or keypad. Customers who prefer to write rather than talk can use an [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) with the same handoff rules.',
    ],
    points: [
      { title: 'Warm by Default', description: 'The person hears a summary first.' },
      { title: 'Always Reachable', description: 'Ask for a person by voice or keypad.' },
      { title: 'Fallback Ready', description: 'Callback or voicemail when nobody is free.' },
      { title: 'Context Kept', description: 'Transcript and details passed on.' },
      { title: 'Routing Checked', description: 'Transfer paths tested on every number.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Phone Lines',
      heading: 'Phone Numbers and SIP Trunking for Voice Agents',
      accentWords: 6,
      paragraphs: [
        'Every voice agent needs a way for calls to reach it, and the options differ more than buyers expect. Intercom says US numbers for Fin Voice are ready straight away, call forwarding can usually be set up the same day, and SIP takes a few weeks because your provider has to configure it. Microsoft lets you get a new number or use an existing one through Azure Communication Services. Retell can supply numbers it manages, or connect your own telephony provider. OpenAI connects phone calls through a SIP trunk from a provider such as Twilio, rather than supplying numbers itself. Google notes that its virtual phone numbers can’t be dialled directly from standard phones.',
        'SIP trunking for voice agents means connecting your existing phone system to the voice AI over the internet, so callers keep dialling the number they know. It suits businesses with an established phone system; forwarding suits a quick trial. For outbound calls, caller ID matters: US voice service providers have been required to implement the STIR/SHAKEN caller authentication framework in their internet networks since 30 June 2021, so ask your provider how your calls are signed, and call from numbers you own.',
      ],
      points: [
        { title: 'Forwarding', description: 'Fastest route for a trial.' },
        { title: 'SIP Trunk', description: 'Keeps your number and phone system.' },
        { title: 'New Numbers', description: 'Simple, but customers must learn them.' },
        { title: 'Caller ID', description: 'Outbound calls from numbers you own.' },
      ],
    },
    {
      eyebrow: 'Conversation',
      heading: 'AI Voice Agent Latency and Turn-Taking',
      accentWords: 5,
      paragraphs: [
        'AI voice agent latency is the pause between the caller finishing and the agent replying. Long pauses make callers talk over the agent; an agent that jumps in too fast cuts people off. Platforms expose settings for this rather than a single number. OpenAI describes its realtime voice models as suited to voice agents that need barge-in, low first-audio latency and natural turn-taking. Vapi’s stop speaking plan defines when the assistant stops talking after detecting the caller’s speech, and can be raised so brief acknowledgements such as “okay” do not interrupt it. ElevenLabs’ turn eagerness controls how quickly the assistant responds. Twilio’s ConversationRelay lets you choose whether caller speech can interrupt the voice.',
        'We do not quote latency figures from vendor marketing. Response time depends on the phone network, the speech models, the AI model and any system the agent calls during the conversation, so we measure it on test calls made over the real phone line, including calls where the agent looks something up.',
      ],
      points: [
        { title: 'Barge-In', description: 'Callers can interrupt the agent.' },
        { title: 'No Cutting Off', description: 'Short acknowledgements do not stop it.' },
        { title: 'Measured on the Line', description: 'Real calls, not demo audio.' },
        { title: 'Lookups Included', description: 'Timing tested with actions running.' },
      ],
    },
    {
      eyebrow: 'Actions',
      heading: 'Actions During the Call',
      accentWords: 3,
      paragraphs: [
        'A voice agent becomes useful when it can do things. Amazon Connect connects AI agents to back-end systems through Model Context Protocol tools to take actions such as looking up order status, processing refunds and updating records, and says its AI agents use the same security profile framework as human agents to control which tools they can access. Aircall lets its AI Voice Agent run custom API integrations during calls, a feature it marks as beta. Copilot Studio’s real-time agents connect with CRMs, knowledge bases, APIs and Power Automate flows.',
        'Every action needs the same checks as on any other channel: who the caller is, whether they confirmed, and how much the action is allowed to do. Identity is harder on the phone, because there is no signed-in session, so we keep actions that reveal personal data or change accounts behind a stronger check, such as a code sent by text or email. Those guardrails are covered in detail on our [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) page. Connecting a system the voice platform does not support is part of our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Least Access', description: 'Only the tools each call type needs.' },
        { title: 'Confirm by Voice', description: 'Changes read back and agreed.' },
        { title: 'Stronger Checks', description: 'Codes for personal data and changes.' },
        { title: 'Limits Written Down', description: 'What the agent may and may not do.' },
      ],
    },
    {
      eyebrow: 'Testing',
      heading: 'Testing Tools to Look For in Voice Agent Software',
      accentWords: 3,
      paragraphs: [
        'AI voice agent testing needs more than a few friendly calls. Vapi’s simulations run an AI tester through a real conversation, and Retell’s simulation tests grade each run pass or fail, though Retell notes that because the caller and grader are both AI, the same test can pass one run and fail the next. Amazon Connect offers constant tools that return a fixed value, so you can simulate system responses without connecting to back-end systems. Aircall’s test calls do not cover real inbound call flows, real transfers or intake logging. Intercom suggests testing with a number you don’t publish, and Zendesk says to test every configured language.',
        'So we test in three layers. Simulated conversations cover the call flows, including unusual and difficult callers. Real calls over the phone line check timing, accents, background noise and transfers. And a limited launch on one number or one time window lets the team listen to real calls before the agent takes them all. Simulated results are repeated several times rather than trusted on a single pass. For the full test plan, from response delay to cost per completed call, see our [AI voice agent testing](/blog/ai-voice-agent-testing) checklist.',
      ],
      points: [
        { title: 'Simulated Callers', description: 'Many scenarios, run more than once.' },
        { title: 'Real Phone Calls', description: 'Noise, accents and transfers checked.' },
        { title: 'Every Language', description: 'Each one tested, not assumed.' },
        { title: 'Limited Launch', description: 'One number or time window first.' },
      ],
    },
    {
      eyebrow: 'Data',
      heading: 'AI Voice Agent Data Privacy and Recordings',
      accentWords: 5,
      paragraphs: [
        'AI voice agent data privacy starts with knowing what is kept by default. Intercom shows every Fin Voice call in its inbox with a recording and a full transcript. Vapi retains call recordings, transcripts and logs by default, with configurable retention. Retell keeps data indefinitely unless you set a retention period per agent. ElevenLabs offers a per-agent zero retention mode, and warns it may limit its ability to debug calls. OpenAI says data sent to its API is not used to train its models unless you opt in, and that abuse monitoring logs are kept for up to 30 days. Microsoft notes that EU Data Boundary customers can’t use its GPT-Realtime models, because they require processing across regions.',
        'Payments need special care. The PCI Security Standards Council’s guidance on telephone payments says the card security code must not be stored after authorisation, even if encrypted, and warns that it is trivial for an attacker to convert audio into queryable data. A voice agent turns audio into text, so card details can end up in transcripts and logs as well as recordings. We keep card numbers out of the AI entirely, by pausing recording and passing payment to a secure keypad system or a person. Writing down these decisions in a short AI policy is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work.',
      ],
      points: [
        { title: 'Retention Set', description: 'Never left at keep forever.' },
        { title: 'Training Checked', description: 'Each vendor’s data use recorded.' },
        { title: 'Region Checked', description: 'Where processing happens, per model.' },
        { title: 'No Card Data', description: 'Payments kept away from the AI.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'AI Voice Agent Disclosure and Consent',
      accentWords: 5,
      paragraphs: [
        'AI voice agent disclosure and consent are settings to decide before launch. Under the EU AI Act, people must be informed that they are interacting with an AI system unless it is obvious, at the latest at the first interaction, in a way that meets accessibility requirements; this has applied since 2 August 2026. Microsoft lets you configure audible AI disclosures at the start of voice calls. We add a short disclosure to every greeting, wherever the business operates.',
        'Outbound calls carry the strictest rules. In the US, the FCC confirmed in February 2024 that AI-generated voices count as artificial voices under the Telephone Consumer Protection Act, so calls using them require the called party’s prior express consent unless an exemption applies, and telemarketing calls need prior express written consent. Such messages must state clearly at the beginning who is responsible for the call. In the UK, automated marketing calls need the person’s prior consent under PECR regulation 19. Recording rules vary: US federal law allows recording with one party’s consent, while states such as Florida require all parties to consent, so we play a recording notice on every call. Our AI calling agent work is limited to people who have agreed to be called. This is not legal advice.',
      ],
      points: [
        { title: 'Say It Is AI', description: 'At the start of every call.' },
        { title: 'Consent for Outbound', description: 'Records kept for every number called.' },
        { title: 'Identify the Business', description: 'Named at the start, with a callback number.' },
        { title: 'Recording Notice', description: 'Played on every recorded call.' },
      ],
    },
    {
      eyebrow: 'Cost and Results',
      heading: 'Billing and the AI Voice Agent Containment Rate',
      accentWords: 6,
      paragraphs: [
        'Voice agents are billed on different bases, which changes how cost grows with call volume. Amazon Connect, Twilio’s ConversationRelay, Vapi, Retell and Aircall bill by minute of use. Intercom bills Fin Voice on outcomes rather than minutes. Zendesk says voice AI agent calls can consume automated resolutions. OpenAI bills one of its live voice models per second and its realtime models per token. Telephony, recording and AI model costs are sometimes separate items. We compare bases on your own call mix rather than headline rates.',
        'The AI voice agent containment rate counts calls finished without a person. It is useful, but a call can be contained and still fail: the caller hung up, called back or got a wrong answer. We report contained calls alongside repeat calls within a few days, transfers, hang-ups and a weekly sample listened to by a person. Text channels have their own measures, covered on our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page.',
      ],
      points: [
        { title: 'Per Minute', description: 'Cost grows with call length.' },
        { title: 'Per Outcome', description: 'Cost grows with resolutions.' },
        { title: 'Extra Items', description: 'Telephony and recording may be separate.' },
        { title: 'Repeat Calls Counted', description: 'Contained is not the same as solved.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Car Dealership Service Desk',
      accentWords: 5,
      paragraphs: [
        'This is an illustration, not a client case. A car dealership group’s service department takes many calls each day on Aircall, mostly asking whether a car is ready, booking a service or changing an appointment. Calls peak first thing in the morning and at closing time, when advisers are busiest.',
        'The team uses Aircall’s own AI Voice Agent rather than a developer platform, because calls already run through Aircall. The agent says it is an AI assistant, plays a recording notice, and answers on the service line only. It reads job status from the dealer system through a small integration, and books and moves service slots, following the same rules as our [appointment booking automation](/solutions/appointment-booking-automation) work. Questions about repair costs, warranty disputes and complaints go to an adviser with a summary, or to a callback if all advisers are busy. Card payments are never taken by the AI. Before launch, simulated calls cover common and awkward requests, real test calls check the morning noise of the workshop, and the agent goes live on the early shift first. Our own [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation) shows how we approach a phone line like this.',
      ],
      points: [
        { title: 'Phone System Add-On', description: 'Calls already on Aircall.' },
        { title: 'Narrow Job', description: 'Status, bookings and changes only.' },
        { title: 'Advisers for Money', description: 'Costs and disputes go to people.' },
        { title: 'Early Shift First', description: 'A limited launch before full cover.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who an AI Voice Assistant Suits',
    items: [
      { title: 'Busy Phone Lines', description: 'Teams missing calls at peak times.' },
      { title: 'Out-of-Hours Callers', description: 'Businesses whose customers call after closing.' },
      { title: 'Service Departments', description: 'Status checks and bookings by phone.' },
      { title: 'Contact Centres', description: 'Teams on Amazon Connect, Microsoft, Zendesk or Intercom.' },
      { title: 'Multilingual Callers', description: 'Customers who call in several languages.' },
      { title: 'Operations Leaders', description: 'People who need records of every call.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Voice Agent Connects',
    paragraphs: [
      'We work with the phone system and service platform you already use, including Amazon Connect, Microsoft Dynamics 365 Contact Center, Zendesk, Intercom, Aircall and RingCentral, and with developer platforms such as Twilio, Vapi, Retell, ElevenLabs and OpenAI when a custom build is needed. Calls are logged to your help desk or CRM, such as [HubSpot](/platforms/hubspot-automation-services), and connected to other systems with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or [n8n](/platforms/n8n-automation-services).',
      'Each connection depends on your phone provider and systems supporting it, which is confirmed during discovery, along with where call data is processed and stored.',
    ],
    groups: [
      { label: 'Contact Centres', items: ['Amazon Connect', 'Dynamics 365 Contact Center', 'Zendesk', 'Intercom'] },
      { label: 'Phone Systems', items: ['Aircall', 'RingCentral', 'SIP trunks'] },
      { label: 'Developer Platforms', items: ['Twilio', 'Vapi', 'Retell', 'ElevenLabs', 'OpenAI'] },
      { label: 'Records', items: ['Help desks', 'CRMs', 'Booking systems'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'Team Tools', items: ['Slack', 'Microsoft Teams'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Voice Agents',
    intro: 'We choose the software for your calls, not the other way round, and keep a person one step away.',
    items: [
      { title: 'Vendor-Neutral', description: 'Built-in, add-on or developer platform, chosen on fit.' },
      { title: 'Tested on Real Calls', description: 'Simulations and real phone tests before launch.' },
      { title: 'People One Step Away', description: 'Warm handoff and callbacks on every line.' },
      { title: 'Yours to Keep', description: 'Accounts, numbers and settings in your name.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up a Voice Agent',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your phone system, your call types and a sample of recent calls or call notes. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the greeting, the call flows and the handoff rules before any caller hears the agent.',
    steps: [
      { title: 'Discovery', description: 'Call types, volumes, phone system and records.' },
      { title: 'Strategy and Mapping', description: 'Software chosen and call flows agreed.' },
      { title: 'Development', description: 'Numbers, greeting, flows, actions and handoff built.' },
      { title: 'Testing', description: 'Simulated and real calls in every language.' },
      { title: 'Deployment', description: 'One number or time window first.' },
      { title: 'Monitoring and Improvement', description: 'Calls sampled and flows improved. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a list of your most common call reasons and your phone system details to the audit.',
  },

  cta: {
    bandHeading: 'Every call answered',
    heading: 'Choose the Right Voice Agent for Your Calls',
    description:
      'Book a free automation audit. We will review your phone system, your call types and your records, and show which kind of voice agent fits, what it should handle and where people take over.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Voice Agent: Common Questions',
  faqSideText: 'Not sure which kind of voice agent fits? Bring your call reasons to a free audit.',
  faqs: [
    {
      question: 'What is AI voice agent software?',
      answer:
        'Software that answers or makes phone calls, understands what the caller says, replies in a natural voice and can take actions such as checking an order or booking a slot. It usually comes as a feature of your contact centre, an add-on to your business phone system, or a developer platform that is built on.',
    },
    {
      question: 'What kinds of AI voice agent software are there?',
      answer:
        'Three: voice AI built into contact-centre and help desk platforms, add-ons to business phone systems, and developer platforms you build on. The right one usually sits closest to your existing calls and records.',
    },
    {
      question: 'Can we keep our existing phone number?',
      answer:
        'Usually, through call forwarding or a SIP trunk from your current provider. Forwarding is quickest for a trial; a SIP trunk keeps your number and phone system.',
    },
    {
      question: 'What happens when a caller wants a person?',
      answer:
        'The agent transfers them, ideally as a warm transfer with a summary, or books a callback if nobody is free. Callers can ask for a person at any point.',
    },
    {
      question: 'Does the caller know it is AI?',
      answer:
        'Yes, in what we set up. The greeting says it is an AI assistant. EU law has required this disclosure since August 2026 unless it is obvious.',
    },
    {
      question: 'Does voice agent software support outbound calling?',
      answer:
        'It can, but in the US AI voices count as artificial voices, so calls need the person’s prior consent, and telemarketing needs written consent. We only set up outbound calls to people who agreed.',
    },
    {
      question: 'Do voice agent platforms record calls by default?',
      answer:
        'Often by default. We decide with you whether to record, play a notice on recorded calls and set how long recordings and transcripts are kept.',
    },
    {
      question: 'Can the voice agent take card payments?',
      answer:
        'We keep card details away from the AI. Payments go to a secure keypad system or a person, because card security codes must not be stored in recordings or transcripts.',
    },
    {
      question: 'How fast does it respond?',
      answer:
        'It depends on the phone line, the models and any system it looks up during the call. We measure response time on real test calls, not demo audio.',
    },
    {
      question: 'How are voice agents billed?',
      answer:
        'Usually per minute, sometimes per outcome or per resolution, with telephony and recording sometimes charged separately. We compare the options on your own call mix.',
    },
    {
      question: 'How do we know it is working?',
      answer:
        'Track calls finished without a person alongside repeat calls, transfers and hang-ups, and listen to a sample of calls every week.',
    },
    {
      question: 'Will it replace our receptionists or advisers?',
      answer:
        'No. It takes simple, repetitive calls so your team can focus on callers who need judgment, care or a decision.',
    },
  ],
};
