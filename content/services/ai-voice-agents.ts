// content/services/ai-voice-agents.ts
// Service page: /services/ai-voice-agents (child of the AI Agents & Assistants pillar, /services/ai-agents-and-assistants).
// Primary keyword: "AI voice agent development (services)", with "AI voice agent company/agency" and "custom AI voice agent".
// The bare term "AI voice agents" belongs to /solutions/ai-voice-agents; "AI voice agent (software)", "AI phone agent"
// and "AI calling agent" to /products/ai-customer-support/ai-voice-agent. Link, do not target.
// See content/seo-content/ai-voice-agents-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-voice-agents-seo/. Diagrams: scripts/content-images/pages/ai-voice-agents.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old page's named "client reviews" could not be verified and have been removed.
// Positioning: inbound calls first; outbound only to people who have given the right consent.
// Platform and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): research-round-2-2026-12-12.md. FCC identification applies to all AI-voice calls; PECR
// contact details are regulation 24; OWASP 2026 without a day; Retell BAA self-signed; Bland includes model costs.
// AB 1609 worded from the Governor's release only. "AI voice agent testing" belongs to /blog/ai-voice-agent-testing.
// The AI receptionist case study shows the build and test method; its results table is unpublished thresholds, so it
// is not presented as proof of outcomes. Ownership wording: owner to confirm it matches contracts.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-voice-agents';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiVoiceAgents: ServiceContent = {
  slug: 'ai-voice-agents',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  lastModified: '2026-12-21',
  title: 'AI Voice Agent Development Services | Clickmasters',
  metaDescription:
    'AI voice agent development: phone agents that answer calls, book appointments and transfer to your team with context, say they are AI and log every call.',
  keywords:
    'ai voice agent development, ai voice agent development services, ai voice agent company, ai voice agent agency, custom ai voice agent, ai receptionist development, ai phone answering for business, voice ai development, ai call handling, after hours ai answering, ai receptionist for small business, ai phone answering service, ai receptionist vs human receptionist',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Voice Agent Development: Phone Agents That Answer and Book',
      subheading:
        'An AI voice agent answers your phone line, understands what the caller needs, books or reschedules appointments, answers common questions and transfers to a person with a summary when it should. Clickmasters designs, builds, connects and tests the whole agent on your phone line, not just a platform account: voice agents that say they are AI, only do what you have approved, and log every call in your CRM or help desk.',
      stats: [
        { label: 'CALLS', value: 'After-hours, overflow and front-line calls' },
        { label: 'ACTIONS', value: 'Book, reschedule, take messages, answer FAQs' },
        { label: 'HANDOVER', value: 'Transfer to a person with a summary' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI agents and assistants', link: '/services/ai-agents-and-assistants' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Voice Agent Development at a Glance',
      content: [
        '• **What we build:** phone agents for the calls you already receive: after-hours and overflow calls, appointment booking, order and booking status, and first-line questions.\n• **What callers get:** a quick answer or a booked slot, and a person whenever they ask for one or the call needs it.\n• **How it stays safe:** it says it is an AI assistant, gives the recording notice where needed, uses only the tools you approve and never makes up prices or policies.\n• **Outbound calls:** only to people who have given the right consent, such as appointment reminders or callbacks they requested. We do not build cold-calling agents.\n• **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Voice Agent Development Services Include',
      content: [
        'A voice agent is a [chatbot](/services/ai-chatbots) that talks, with three extra problems: it must answer fast enough to feel like a conversation, cope with people interrupting, noisy lines and accents, and follow the rules on calls, recordings and consent. A typical build combines speech recognition, a language model that decides what to say and do, a synthetic voice, and a telephony provider that connects it to your number. Unlike a phone menu (IVR), it understands what callers say instead of making them press keys through fixed options, and unlike an answering service, it can check your calendar and book while the caller is on the line.',
        'Most of the work is not the voice. It is deciding which calls the agent takes, connecting it safely to your calendar and CRM, and designing how calls reach a person. Our AI voice agent development covers six parts:',
        '• **Call scope:** which call types the agent handles, which go straight to a person, and the opening line, including the AI and recording notices.\n• **Phone set-up:** forwarding from your existing number for after-hours or overflow, importing a number from your own carrier account into the voice platform, connecting your phone system by SIP trunk, or a new number.\n• **Tools:** narrow connections to your calendar, CRM, booking or order system, each allowed to do only what the call needs.\n• **Answers:** short spoken answers from approved content, with "I will get someone to call you" instead of guesses.\n• **Transfers:** warm transfer to the right person or queue with a summary, a callback when nobody is free, and a clear route for urgent calls.\n• **Logs and review:** a summary, outcome and transcript for each call in your CRM or help desk. Voice platforms keep recordings and transcripts by default, so we set how long they are kept before launch.',
        'If you want the same assistant on your website or WhatsApp, see [AI chatbot development](/services/ai-chatbots); for staff questions from internal documents, [AI knowledge assistants](/services/ai-knowledge-assistants); and for agents that work across systems without a call, [AI agent development services](/services/ai-agent-development). Our guide to [AI agents for business](/products/ai-agents-platforms) shows where a voice agent sits among the other agents a business uses. For the software side of voice agents, see our [AI voice agent](/products/ai-customer-support/ai-voice-agent) product page and [AI voice agents](/solutions/ai-voice-agents) solutions page.',
      ],
      figure: fig(
        'call-anatomy',
        'How an AI voice agent handles a call: it answers, says it is an AI assistant and gives the recording notice; listens and lets the caller interrupt; looks up the calendar, CRM or order system through narrow, approved tools; books, reschedules, takes a message or answers from approved content; transfers to a person with a summary or takes a callback; and logs the summary, outcome and transcript in your CRM or help desk.',
        1153,
        'Callers can ask for a person at any point, and the agent passes on what it heard.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'AI Voice Agents We Build Most Often',
      subheading:
        'Most projects start with one kind of call that is frequent, predictable and currently missed or rushed.',
      items: [
        {
          title: 'After-Hours and Overflow Receptionist',
          description:
            'Answers when the office is closed or every line is busy, handles the common requests and takes a message or books a callback for the rest.',
          icon: 'PhoneCall',
          link: '/case-studies/ai-receptionist-lead-response-automation',
        },
        {
          title: 'Appointment Booking and Rescheduling',
          description:
            'Checks live availability, books, moves or cancels appointments under your rules, and sends a text or email confirmation.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Enquiry Capture and Routing',
          description:
            'Asks the questions your team would ask a new enquiry, records the answers in your CRM and routes urgent or high-value calls to a person.',
          icon: 'Target',
          link: '/services/ai-lead-generation',
        },
        {
          title: 'Order, Booking and Status Calls',
          description:
            'Answers "where is my order?" or "is my booking confirmed?" from your systems after checking who is calling.',
          icon: 'ShoppingCart',
          link: '/products/ai-customer-support/ai-customer-service-automation',
        },
        {
          title: 'Support Triage',
          description:
            'Works out what the caller needs, answers simple questions from approved content and creates a ticket with the details before transferring.',
          icon: 'Headphones',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Reminders and Requested Callbacks',
          description:
            'Outbound calls only to people who agreed to them, such as appointment reminders or a callback the person asked for, with an easy way to opt out.',
          icon: 'MessageSquare',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: An After-Hours Voice Agent for a Physiotherapy Clinic',
      content: [
        'Take a physiotherapy clinic with three practitioners and one receptionist. Most evening and weekend calls are to book, move or cancel appointments, and they currently go to voicemail, which is checked the next morning.',
        '1. **Scope:** the agent handles bookings, changes, cancellations, opening hours and directions. Clinical questions, complaints and anything about payments go to a person.\n2. **Opening:** "Hello, you\'ve reached the clinic. I\'m an AI assistant, and this call is recorded. How can I help?"\n3. **Booking:** it checks the practice calendar, offers two or three slots, books the one the caller chooses and sends a text confirmation. It cannot overbook or change practitioners\' hours.\n4. **Not for the agent:** a caller describing new or severe pain is told to contact emergency services or the out-of-hours line if it is urgent, and is offered a callback from a practitioner.\n5. **Hand-over:** any caller who asks for a person gets a callback booked for the next morning, with a summary for the receptionist.\n6. **Review:** each week the clinic reads a sample of calls, the transfers and the hang-ups, and adjusts the script.',
        'The receptionist now starts the day with a list of booked appointments and callbacks instead of a full voicemail box. Health data needs extra care, covered below. Similar patterns apply in [healthcare](/industries/ai-automation-for-healthcare), [real estate](/industries/ai-automation-for-real-estate) and [professional services](/industries/ai-automation-for-professional-services). This example is an illustration, not a client case.',
      ],
    },

    // ========== CALL QUALITY & TESTING ==========
    {
      type: 'text',
      eyebrow: 'Call quality',
      tone: 'paper',
      heading: 'How We Make Voice Agents Sound Right and Stay Accurate',
      content: [
        'On the phone, speed and turn-taking matter more than the voice. Vendors measure speed in different ways: Retell advertises a response time of about 600 milliseconds, and ElevenLabs quotes a median of about 100 milliseconds for its lowest-latency voice models, "excluding application & network latency" (both read December 2026). Real calls add the phone network, the model\'s thinking time and any calendar or CRM lookup, so we measure on real lines and design the conversation around it:',
        '• **Short answers.** Spoken replies are kept to a sentence or two, with one question at a time, because callers cannot scroll back.\n• **Interruptions.** The caller can talk over the agent and it stops and listens, instead of finishing its script, while "uh-huh" or background noise does not stop it.\n• **Turn-taking tuned on your calls.** Every platform has settings for how long the agent waits before replying and how easily it can be interrupted. We adjust them on your real calls rather than leaving the defaults, for example giving callers more time while they read out a phone number.\n• **Lookups without dead air.** When the agent checks a calendar or CRM, it says so ("let me check that for you") instead of going silent.\n• **Confirm what matters.** Names, dates, times and phone numbers are read back before anything is booked.\n• **Approved answers only.** Prices, policies and opening hours come from content you approve. When the answer is not there, it offers a person or a callback rather than guessing.\n• **Tested on real phones.** We test on real mobile and landline calls, with accents, background noise, poor signal and callers who change their mind, not only in a browser.\n• **A test set re-run after every change.** A new model, voice or script can break calls that worked before, so the agreed test calls run again.',
        'Our [seven-test checklist for voice agents](/blog/ai-voice-agent-testing) sets out the tests we run, from response delay to cost per completed call.',
      ],
    },

    // ========== FAILURE FALLBACKS ==========
    {
      type: 'text',
      eyebrow: 'When things fail',
      tone: 'ink',
      heading: 'When Something Fails: Transfers, Lookups and Outages',
      content: [
        'Every voice agent will meet a transfer nobody answers, a slow calendar or a dropped connection. Platform defaults do not always handle these well: in one platform\'s documentation, a transfer through some phone carriers that is busy or unanswered simply ends the call, and another, on a warm transfer to a queue, waits 30 seconds by default for a person to pick up and gives a tool call up to 120 seconds before timing out. So we design each failure before launch and test it:',
        '• **Nobody answers the transfer.** The caller is not left ringing. The agent comes back, says nobody is free, and books a callback or takes a message, which goes straight to your team.\n• **Calendar or CRM slow or down.** Lookups have short time limits. If a system does not respond, the agent says so, takes the caller\'s details and tells them how the booking will be confirmed, and the request is logged for your team to finish.\n• **The voice platform is down.** Calls fall back to a route you choose, such as voicemail, a backup number or your team, set up at the phone carrier so it works without the agent.\n• **The agent cannot understand the caller.** After two attempts, it offers a person or a callback instead of asking a third time.\n• **The caller goes silent.** It checks once whether they are still there, then ends the call politely and logs it.\n• **Every failure logged,** so the weekly review shows what broke and how often.',
      ],
    },

    // ========== CALLING RULES ==========
    {
      type: 'text',
      eyebrow: 'Calling rules',
      tone: 'secondary',
      heading: 'Calling Rules: Consent, AI Disclosure and Call Recording',
      content: [
        'Voice agents are covered by calling and recording rules that chatbots never meet. These are the ones we design for, checked in December 2026. This is a summary, not legal advice; rules differ by country and state, so we check them for every project and recommend your own counsel reviews any outbound use.',
        '• **AI voices count as "artificial" voices in the US.** In a declaratory ruling released on 8 February 2024 (FCC 24-17), the FCC confirmed that the Telephone Consumer Protection Act\'s restrictions on "artificial or prerecorded voice" calls "encompass current AI technologies that generate human voices." Such calls need the called party\'s prior express consent and must identify who is calling; calls that contain telemarketing also need prior express written consent and an opt-out.\n• **What happens when it goes wrong.** Two days before the January 2024 New Hampshire primary, AI-generated calls imitating President Biden\'s voice told voters to skip the primary. The FCC fined the consultant behind them $6,000,000 (September 2024), and the carrier that transmitted them agreed to a $1,000,000 civil penalty (August 2024).\n• **UK automated calls.** Under regulation 19 of the Privacy and Electronic Communications Regulations (PECR), automated marketing calls need the person\'s prior consent, and under regulation 24 the message must give the caller\'s name and an address or a free-to-call number.\n• **Saying it is AI.** In the EU, Article 50(1) and (5) of the AI Act require that people are informed they are interacting with an AI system unless this is obvious, at the latest at the first interaction, from 2 August 2026. California\'s AB 1609 on customer service chatbots, signed on 28 September 2026, adds chatbot disclosure and a good-faith effort to connect customers to a person; we check whether it applies to your calls. Our agents say they are AI in the opening line wherever they are used.\n• **Recording calls.** US federal law allows recording with the consent of one party to the call (18 U.S.C. §2511(2)(d)), but state rules vary and some are stricter, so the rules for your callers\' locations are checked. Under GDPR, people must be told the purpose and legal basis at the time their data is collected. So when calls are recorded or transcribed, the agent says so at the start.\n• **Inbound first.** Callers who ring you have chosen to call. That is why our projects start with inbound calls, and why outbound calls are limited to reminders and callbacks with consent records we can show.',
        '**Sources for this page, checked 12 December 2026:** [FCC 24-17](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf), [FCC 24-104](https://docs.fcc.gov/public/attachments/FCC-24-104A1.txt), [FCC on Lingo Telecom](https://docs.fcc.gov/public/attachments/DOC-404951A1.pdf), [PECR regulation 19](https://www.legislation.gov.uk/uksi/2003/2426/regulation/19) and [regulation 24](https://www.legislation.gov.uk/uksi/2003/2426/regulation/24), [EU AI Act Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [California Governor, 28 September 2026](https://www.gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/), [18 U.S.C. 2511](https://www.law.cornell.edu/uscode/text/18/2511), [GDPR Article 13](https://gdpr-info.eu/art-13-gdpr/), and the pricing pages of [Retell](https://www.retellai.com/pricing), [Vapi](https://vapi.ai/pricing), [Bland](https://www.bland.ai/pricing), [ElevenLabs](https://elevenlabs.io/pricing/agents) and [Twilio](https://www.twilio.com/en-us/voice/pricing/us).',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'ink',
      heading: 'Voice Platform, Phone System Add-On or a Custom Voice Agent?',
      subheading: 'Several platforms let you build a voice agent yourself. We recommend the simplest route that handles your real calls reliably.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Voice agent platform (Retell, Vapi, Bland, ElevenLabs)',
          columns: [
            'Most voice agents. Retell lists $0.07–$0.44 a minute on pay as you go, depending on the models and voice chosen, Vapi $0.05 a minute for hosting with models passed through at cost, Bland $0.14 a minute on its Start plan, and ElevenLabs Agents $0.08 a minute beyond a plan’s included minutes (official pricing pages, checked 15 December 2026)',
            'Per-minute prices are rarely all-in: telephony is usually billed on top, and on some platforms, such as Vapi and ElevenLabs, the language model too (Bland\'s rate includes its models). Health data needs a business associate agreement, sometimes only on enterprise plans or as a paid add-on (Vapi lists a $2,000-a-month HIPAA add-on)',
          ],
        },
        {
          title: 'AI receptionist from your phone or help desk provider',
          columns: [
            'Your phone system or help desk already offers an AI answering feature and your calls are simple',
            'Check what it can book, how it transfers, whether it says it is AI, and whether calls and summaries reach your CRM. Test it on your real calls first',
          ],
        },
        {
          title: 'Custom voice pipeline',
          columns: [
            'Unusual call flows, strict data rules or high volume. Telephony from providers such as Twilio (US local calls from $0.0085 a minute inbound and $0.014 outbound) and speech models such as OpenAI\'s realtime models, billed per audio token (December 2026)',
            'More to build, test and maintain. You manage each provider\'s data terms and keep up with model changes',
          ],
        },
        {
          title: 'No voice agent',
          columns: [
            'Most callers want to book, and a text with a booking link, a clearer phone menu or a callback form would do',
            'Cheapest and quickest. See [appointment booking automation](/solutions/appointment-booking-automation)',
          ],
        },
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Do you need one?',
      tone: 'paper',
      heading: 'Do You Need an AI Voice Agent? Five Questions First',
      content: [
        'A voice agent is not always the answer. Sometimes a clearer phone menu, an online booking link sent by text or a callback form fixes the problem for less. We ask these questions in the audit, in this order, before recommending a build. If calls are mainly about bookings, also see [appointment booking automation](/solutions/appointment-booking-automation).',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before building an AI voice agent: if most calls are complex, sensitive or emotional, keep people on the phone and use voice for overflow only; if you do not know why most people call, track call reasons first; if calendars, CRM or phones lack an integration, fix access first; if the plan is cold outbound calling, stop and get consent first; and if a better phone menu or callback form would do, try that first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Build an AI Voice Agent: Six Phases, Each With a Gate',
      content: [
        'Voice agents follow the same published process as all our work, from audit to production. Two things matter most here. Before building, we listen to real calls or call notes and agree which call types the agent takes, the exact opening line and every transfer route. And before it answers your main line, it runs on after-hours or overflow calls, so your team keeps the busiest hours while the review builds confidence.',
        'How long each phase takes depends on the call types, your phone set-up, how easy your calendar and CRM are to connect and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI voice agent project with the gate after each: discovery (call reasons, volumes, recordings and phone set-up), strategy and design (you approve call flows, tools, transfers, disclosure and recording), development (number, tools and transfers connected, test calls written), testing on real phones with accents, noise, interruptions and misuse (owners sign off), deployment for after-hours or overflow calls first (named owner) and monitoring of transfers, hang-ups, outcomes, call reviews and cost.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Voice Agent',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review call reasons, volumes by hour, sample recordings or notes, your phone set-up and the systems a call needs',
            'Agreement on the first call types and the owner',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define call flows, tools, transfer routes, the AI and recording notices, consent records for any outbound calls, the voice and the platform',
            'You approve the design in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We connect the number, calendar, CRM and transfers, write the instructions and approved answers, and write the test calls',
            'A working agent on a test line',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Test calls on real phones with different accents, noise, interruptions, wrong details and attempts to get it off-script',
            'The owner signs off on calls, transfers and logs',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live on after-hours or overflow calls first, then wider. Documentation handed over',
            'A named owner on your side and a review routine',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review transfers, hang-ups, outcomes, a sample of calls and cost per call, fix scripts and re-run the test calls. Scope and terms are agreed per project',
            'Regular review and the next call type',
          ],
        },
      ],
    },

    // ========== PRIVACY & SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Privacy & security',
      tone: 'paper',
      heading: 'Privacy, Security and Data for Voice Agents',
      content: [
        'A phone call carries names, numbers, voices and sometimes health or account details, and it passes through several providers. These are the points we design for, checked in December 2026:',
        '• **Who keeps what.** Recordings and transcripts are usually stored by the voice platform or telephony provider, not by the AI model provider, and the defaults keep a lot: as of December 2026, Vapi records calls by default, Retell keeps call data with no automatic deletion unless a retention period is set, and ElevenLabs keeps conversation data for two years. So retention is set in each account and agreed with you before launch.\n• **Model training.** OpenAI states that data sent to its API is not used to train its models unless you opt in, and has applied this since 1 March 2023. Its abuse-monitoring logs are kept for up to 30 days, and its realtime voice endpoint is eligible for zero data retention. We check the current terms of every provider in the chain.\n• **Health data.** In the US, calls with patient information need providers that sign a business associate agreement. Retell, Vapi, Bland, Synthflow and ElevenLabs each offer one, some only on enterprise plans or as a paid add-on, and OpenAI lists its realtime endpoints as HIPAA-eligible. A signed agreement does not make a set-up compliant by itself, so configuration and access are reviewed too.\n• **Card payments.** Our voice agents do not take card numbers by voice. Payments go to a secure link or a person.\n• **Checking who is calling.** Before sharing order, booking or account details, the agent checks the caller against details you choose, such as a booking reference and postcode.\n• **Callers trying to misuse it.** Callers can try to talk the agent into discounts or other people\'s details. Prompt injection is ranked first in the OWASP Top 10 for LLM Applications 2026, so the agent can only use the tools and answers you approved, whatever it is told.\n• **Voices.** We use the platform\'s stock voices, or a custom voice only with the written permission of the person whose voice it is.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Your Voice Agent Is Working',
      content: [
        'Callers, services and prices change, and so do the models and voices underneath. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Outcomes by call type:** booked, answered, message taken or transferred, so you can see what the agent actually resolves.\n• **Transfers and reasons:** which calls went to a person and why. Many transfers on one call type mean the script or the data is missing something.\n• **Hang-ups:** where in the call people gave up, which usually points to a slow, confusing or repeated question.\n• **Call reviews:** a sample of calls listened to each week, including ones the agent thought went well.\n• **Booking accuracy:** appointments checked against what the caller asked for.\n• **Cost per completed call:** platform, telephony and model usage, divided by the calls that reached the right outcome, so higher volume or a new voice does not surprise you.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. What you own is set out below.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common AI Voice Agent Mistakes and How to Avoid Them',
      subheading: 'These are the reasons callers hang up, and voice agents get switched off.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'No easy way to a person',
          columns: [
            'Callers repeat "agent!" into a loop and hang up angry, or call back and wait again',
            'A person on request at any point, transfer with a summary, and a callback out of hours',
          ],
        },
        {
          title: 'Slow or talks over people',
          columns: [
            'Long pauses and missed interruptions make the call feel broken',
            'Short replies, interruption handling, and tests on real phone lines, not a laptop',
          ],
        },
        {
          title: 'Calling without consent',
          columns: [
            'Outbound AI calls without the right consent or disclosure create legal risk',
            'Inbound first; outbound only with recorded consent; say it is AI; give the recording notice',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI voice agent mistakes: no easy way to a person, avoided by offering a person at any point, transferring with a summary and taking callbacks out of hours; being slow or talking over callers, avoided with short replies, interruption handling and tests on real phone lines; and calling without consent, avoided by starting with inbound calls, calling out only with recorded consent, saying it is AI and giving a recording notice.',
        977
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Voice Agent Development Costs',
      content: [
        'We do not publish fixed prices, because one project is an after-hours receptionist with one calendar and another handles several call types across a phone system, CRM and booking tool. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform, telephony and AI usage are paid by you directly to each provider.',
        'What moves the cost:',
        '• **Call types.** Each type of call needs its own flow, answers, transfers and test calls.\n• **Phone set-up.** Forwarding from an existing number is simplest; connecting to a hosted phone system or contact centre takes more work.\n• **Integrations.** Calendar, CRM, booking and order systems each need a connection and tests.\n• **Languages and voices.** Each language needs its own script, testing and review.\n• **Rules and data.** Health data, recordings, outbound consent records and data location add design and checks.\n• **Platform or custom.** Configuring a voice platform is quicker; a custom pipeline gives more control over voice, latency and data.\n• **Running cost.** Voice platforms and telephony are usually billed per minute, so cost per call is estimated in the proposal and tracked after launch.',
        'Running cost is best judged per completed call: everything you pay the providers, divided by the calls that reached the right outcome. As an illustration from list prices only, a three-minute call on Retell built from its listed parts ($0.055 voice infrastructure, $0.035 for its Tell-1 model, $0.015 voice and $0.015 US telephony, so $0.12 a minute) comes to about $0.36 in platform charges (15 December 2026), before transfer minutes, add-ons or the calls that did not complete. Our testing guide walks through the [cost per completed call](/blog/ai-voice-agent-testing) calculation, and our guide to [AI voice agent cost](/blog/ai-voice-agent-cost) prices a full month of calls, line by line, on five platforms.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your call reasons, volumes and phone set-up, tell you whether a voice agent, a simpler fix or neither is the right answer, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on AI Voice Agents',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your call reasons, volumes and phone set-up, with a plain answer on voice agent, simpler fix or neither',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'After-hours pilot',
          columns: [
            'A voice agent for one or two call types on after-hours or overflow calls, tested on real phones, with call logs and reviews',
            'Businesses that want proof before it answers the main line',
          ],
        },
        {
          title: 'Voice agent build',
          columns: [
            'A voice agent across several call types, connected to your calendar, CRM and phone system, with transfers, logging and documentation',
            'Teams with steady call volume and clear call types',
          ],
        },
        {
          title: 'Fix an existing voice agent',
          columns: [
            'A review of transfers, hang-ups and call recordings, then fixes to scripts, tools and testing',
            'Businesses whose current voice bot frustrates callers',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Call scope, platform choice, compliance checklist and test calls your team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with in-house developers',
          ],
        },
      ],
    },

    // ========== OWNERSHIP ==========
    {
      type: 'text',
      eyebrow: 'What you own',
      tone: 'paper',
      heading: 'What You Receive and What You Own',
      content: [
        'What a project delivers is fixed in your proposal. A full voice agent build typically includes the call flows and opening lines, the configured agent with its instructions and approved answers, the connections to your calendar, CRM or help desk, the transfer and fallback routes, the test calls with their results, and an admin guide covering how to change answers, re-run the tests and switch the agent off.',
        '• **The phone number** stays in your own carrier account, so it can be forwarded, moved to another platform or taken back at any time.\n• **The voice platform and provider accounts** are in your name, and you pay them directly.\n• **What we write for you:** instructions, scripts, integration code, test calls and documentation.\n• **Call records:** logs, summaries, transcripts and recordings sit in your accounts, under the retention you set, and can be exported.\n• **Third-party parts,** such as the voice platform, models and voices, stay under their providers\' terms.',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than build a voice agent your callers hate. We are probably not the right partner if:',
        '• **You want cold calling or robocall campaigns.** We do not build outbound agents that call people who have not agreed to it.\n• **You want the agent to pretend to be human.** Our voice agents say they are AI.\n• **You want to clone a real person\'s voice** without that person\'s written permission.\n• **Most calls need judgment or empathy,** such as complaints, bereavement, debt or clinical triage. Those stay with people.\n• **You need a full contact-centre replacement** across hundreds of agents and queues. That needs a contact-centre platform programme, though we can advise on it.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Choosing an AI Voice Agent Development Company, a Freelancer or Doing It Yourself',
      subheading: 'Whichever route you take, ask who owns the phone number and recordings, how the agent is tested on real phone lines, and what happens when a transfer is not answered.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself on a voice platform',
          columns: [
            'Quick to demo, and you control every setting',
            'Transfers, integrations, consent records, testing on real lines and call reviews take far longer than the demo suggests',
          ],
        },
        {
          title: 'Hire a freelancer',
          columns: [
            'Lower day rate, quick start for a prototype',
            'Often stops at the demo. Ask who owns the phone number, platform account, scripts and call logs, and who fixes it after launch',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Call scope, tools, transfers, disclosures, testing and reviews designed together, in accounts you own',
            'Costs more up front than a prototype. Needs time from the person who owns your phones',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI chatbot development](/services/ai-chatbots), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI agent development services](/services/ai-agent-development) and [AI lead generation](/services/ai-lead-generation).\n• **Voice in depth:** [AI voice agents](/solutions/ai-voice-agents), our [AI voice agent](/products/ai-customer-support/ai-voice-agent) software page and [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant).\n• **Calls that become work:** [appointment booking automation](/solutions/appointment-booking-automation), [customer support automation](/solutions/customer-support-automation) and [CRM automation](/solutions/crm-automation).\n• **How we build:** the [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation), with its tech stack and test method.\n• **Guides:** [AI voice agent testing](/blog/ai-voice-agent-testing), [automated lead qualification for calls, chat and forms](/blog/automated-lead-qualification-chat-phone), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Voice Agent Development FAQs',
      items: [
        {
          title: 'What is an AI voice agent?',
          description:
            'An AI voice agent is software that answers or makes phone calls and holds a natural conversation. It turns the caller\'s speech into text, decides what to say and do, replies in a synthetic voice, and can book appointments, look up information or transfer to a person. In business use, it works within rules you set.',
        },
        {
          title: 'Is an AI receptionist the same as an AI voice agent?',
          description:
            'An AI receptionist is one kind of AI voice agent. It answers incoming calls, handles common questions, books appointments and passes the rest to your team. Other voice agents do narrower jobs, such as checking an order status or making reminder calls to customers who agreed to them.',
        },
        {
          title: 'Should a small business buy an AI phone answering service or a custom agent?',
          description:
            'If you mainly need messages taken and simple questions answered, a ready-made AI phone answering service is usually quicker and cheaper to start. A custom agent makes sense when calls must read or change records in your own calendar, CRM or order system, or follow rules a standard product cannot.',
        },
        {
          title: 'AI receptionist vs human receptionist: which is better?',
          description:
            'They suit different calls. An AI receptionist can answer at night and take several calls at once. A person is better with upset callers, unusual requests and anything that needs judgment. Many businesses use both: AI for after-hours and overflow calls, people for the rest.',
        },
        {
          title: 'What does AI voice agent development include?',
          description:
            'Choosing which calls the agent handles, setting up the phone number or forwarding, connecting the calendar, CRM or order system, writing the opening line and approved answers, designing transfers and callbacks, testing on real phones, launching on after-hours or overflow calls first, and reviewing calls after launch. You own the configuration and call logs.',
        },
        {
          title: 'Can it use our existing phone number?',
          description:
            'Usually, yes. There are four ways: forward calls from your number after hours or when lines are busy, which is quickest; import a number you hold with a carrier such as Twilio into the voice platform; connect your phone system to the platform by SIP trunk; or, rarely, move the number to a new carrier. We check your provider and phone system in the audit before recommending one.',
        },
        {
          title: 'Who owns the phone number, configuration and call records?',
          description:
            'You do. The number stays in your carrier account, the voice platform and provider accounts are in your name, and the instructions, scripts, integration code, test calls and documentation we write are yours. Call logs, transcripts and recordings sit in your accounts under the retention you set and can be exported.',
        },
        {
          title: 'Will callers know they are talking to AI?',
          description:
            'Yes. Our voice agents say they are an AI assistant at the start of the call, and the rules in several places require this or are moving that way. Callers can ask for a person at any point. It also sets the right expectations if the agent misunderstands.',
        },
        {
          title: 'How does it hand a call over to a person?',
          description:
            'When the caller asks, or the call matches a rule you set, such as a complaint or an urgent issue, the agent transfers to the right person or queue and passes on a short summary. If nobody is free, it books a callback and logs the details, so the caller does not have to repeat themselves.',
        },
        {
          title: 'What happens if our calendar or CRM is unavailable?',
          description:
            'The agent does not guess. Lookups have short time limits, and if a system does not respond, the agent tells the caller, takes their details and explains how the booking will be confirmed. The request is logged for your team to finish, and the failure shows up in the weekly review.',
        },
        {
          title: 'Can an AI voice agent make outbound calls?',
          description:
            'Yes, but only to people who have given the right consent, such as appointment reminders or a callback they asked for, and with an easy way to opt out. Rules on automated and AI-voiced calls are strict in the US, UK and EU, so we check consent records before any outbound call is built. We do not build cold-calling agents.',
        },
        {
          title: 'Are calls recorded?',
          description:
            'Only if you choose to. If calls are recorded or transcribed, the agent gives a recording notice at the start, because rules on recording consent vary by place. You decide how long recordings and transcripts are kept, and who can listen to them.',
        },
        {
          title: 'How natural does it sound?',
          description:
            'Modern voices sound natural, and the bigger differences are speed and turn-taking. We keep replies short, let callers interrupt, confirm key details and test on real phone lines. It will still misunderstand sometimes, so it confirms bookings before making them and offers a person when it is unsure.',
        },
        {
          title: 'Can it handle different accents and noisy calls?',
          description:
            'Mostly, but it will sometimes mishear. We test with the accents, line quality and background noise your callers really have, on real mobiles and landlines, and the agent reads back names, numbers and dates before acting on them. When it cannot understand after two attempts, it offers a person or a callback.',
        },
        {
          title: 'Can it speak more than one language?',
          description:
            'Yes, where the speech and voice models support the language. Each language gets its own script, approved answers, test calls and review, because an agent that works well in one language is not automatically good in another. Languages are agreed in the design and add to the build and testing.',
        },
        {
          title: 'How do you test a voice agent before it goes live?',
          description:
            'With simulated callers for many scenarios repeated, recordings to check names, numbers and dates, and real calls from different phones and rooms for transfers, keypad input and text messages. We measure response delay, interruptions, transfers, misheard details, the spoken notices and cost per completed call, against pass marks agreed with you first.',
        },
        {
          title: 'Which platforms do you build on?',
          description:
            'We choose per project, from voice agent platforms such as Retell, Vapi or ElevenLabs, telephony providers such as Twilio, and speech and language models that fit your languages, call volume and data rules. The choice is written into the design for you to approve, and the accounts are in your name.',
        },
        {
          title: 'How much does an AI voice agent cost?',
          description:
            'Cost depends on the number of call types, your phone set-up, the systems it connects to, languages, and any health data or outbound consent rules. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform, telephony and model usage are paid by you, usually per minute, so cost per call depends on call length, the platform and models chosen, transfers and add-ons such as recording.',
        },
        {
          title: 'How long does it take to build?',
          description:
            'It depends mostly on the call types, your phone set-up and how quickly access to calendars and systems is granted. We launch on after-hours or overflow calls first, so you hear real calls early while your team keeps the busiest hours. The timeline is agreed in your proposal.',
        },
        {
          title: 'Can it handle calls for a healthcare practice?',
          description:
            'It can handle bookings, changes and general questions, but health information needs extra care. In the US, that means a platform and providers that will sign a business associate agreement. We keep clinical advice out of scope and route urgent or clinical calls to people.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Calls You Miss Today',
      subheading:
        'Book a free automation audit. We look at why people call, when calls are missed and how your phones are set up, then send back whether a voice agent, a simpler fix or neither is the right answer, which calls it should take, and a scoped proposal. If a better phone menu or a booking link would do the job, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
