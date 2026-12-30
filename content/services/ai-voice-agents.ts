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
// 29-30 Dec 2026: page shortened and proof added. The hearing-test figures are real output of
// public/downloads/voice-detail-hearing-test.mjs.txt (if it changes, run it again and update them here and in the FAQ).
// "At a glance", phase gates, ownership, "Not a fit", mistakes and the related links were merged into other sections. Each source is
// linked where it is used and was re-read on 30 Dec 2026. Corrected: ElevenLabs now keeps conversation data with no time limit (was two
// years). Removed: vendor latency claims, OpenAI realtime HIPAA eligibility, the Lingo Telecom penalty and the Retell cost sum
// (the cost guide owns the arithmetic).
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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
        'An AI voice agent answers your phone line, understands what the caller needs, books or reschedules appointments, and passes the call to a person when it should. Clickmasters designs, builds and tests voice agents that say they are AI, do only what you have approved, and log every call.',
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

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Voice Agent Development Services Include',
      content: [
        'A voice agent is a [chatbot](/services/ai-chatbots) that talks. It has to answer fast enough to feel like a conversation, cope with noise and interruptions, and follow the rules on calls and recordings. Unlike a phone menu, it understands what callers say. Unlike an answering service, it can check your calendar and book during the call. Our work covers:',
        '• **Call scope:** which calls the agent takes, which go straight to a person, and the opening line.\n• **Phone set-up:** forwarding from your number, importing it into the voice platform, a SIP trunk to your phone system, or a new number.\n• **Connections:** your calendar, CRM, booking or order system, with the narrowest access that works.\n• **Answers:** short spoken replies from content you approve.\n• **Transfers:** to the right person with a summary, or a callback when nobody is free.\n• **Logs:** a summary and outcome for each call in your CRM or help desk.',
        'It is one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. For ready-made software, see our [AI voice agent](/products/ai-customer-support/ai-voice-agent) page. For examples by industry, see [AI voice agents](/solutions/ai-voice-agents). For staff questions answered from internal documents, see [AI knowledge assistants](/services/ai-knowledge-assistants).',
      ],
      figure: fig(
        'call-anatomy',
        'How an AI voice agent handles a call: it answers, says it is an AI assistant and gives the recording notice; listens and lets the caller interrupt; looks up the calendar, CRM or order system through narrow, approved tools; books, reschedules, takes a message or answers from approved content; transfers to a person with a summary or takes a callback; and logs the summary, outcome and transcript in your CRM or help desk.',
        1153,
        'Callers can ask for a person at any point, and the agent passes on what it heard.'
      ),
    },

    // ========== HEARING TEST ==========
    // Real output of public/downloads/voice-detail-hearing-test.mjs.txt (30 Dec 2026, Node 24). Figures are the larger model (whisper-small.en):
    // clear 50, phone 52, noisy 39 of 70. Smaller model (whisper-base.en): 50, 51, 32, with emails 1 and surnames said 3 on the phone line.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Does a Voice Agent Hear Names, Numbers and Emails Correctly? We Tested It',
      subheading:
        'An agent that mishears a detail saves the wrong one. We had 10 computer voices, US and British, speak 70 made-up details. We reduced the sound to phone quality, then checked what an open speech recognition model wrote down.',
      columns: ['What the caller said', 'Fully right on a phone line', 'What it means for you'],
      items: [
        {
          title: 'Phone numbers, dates and times',
          columns: [
            '**30 of 30**',
            'Safe to collect by voice, with a quick read-back',
          ],
        },
        {
          title: 'Booking references',
          columns: [
            '**9 of 10.** The miss turned Z into C',
            'Look the reference up before acting on it',
          ],
        },
        {
          title: 'Surnames, just said',
          columns: [
            '**4 of 10.** Clarke became Clark, and Kerr became Care',
            'Never save a name from sound alone',
          ],
        },
        {
          title: 'Surnames, spelled out',
          columns: [
            '**8 of 10**',
            'Ask for the spelling, then read it back letter by letter',
          ],
        },
        {
          title: 'Email addresses',
          columns: [
            '**1 of 10**',
            'Use the address on file, or text a link so the caller can type it',
          ],
        },
        {
          title: 'The same calls with people talking nearby',
          columns: [
            'Fell from 52 to **39 of 70**',
            'Test with real background noise, not in a quiet office',
          ],
        },
        {
          title: 'Would staff notice the mistakes?',
          columns: [
            '**No. All 18 wrong values looked normal**',
            'A tidy call log does not prove the details are right. Check a sample against the recording',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'Small and simulated: computer voices, one small open model for these figures, no live calls. We chose some hard names on purpose. Commercial products may do better or worse',
            '[Download the test](/downloads/voice-detail-hearing-test.mjs.txt) (needs Node)',
          ],
        },
      ],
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
            'Asks the questions your team would ask a new enquiry, records the answers in your CRM and routes urgent calls to a person.',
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
            'Works out what the caller needs, answers simple questions from approved content and creates a ticket before transferring.',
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
        'This is an illustration, not a client case. A clinic has three practitioners and one receptionist. Evening and weekend calls are mostly about appointments, and they go to voicemail until the next morning.',
        '• **Opening.** "Hello, you\'ve reached the clinic. I\'m an AI assistant, and this call is recorded. How can I help?"\n• **Booking.** It checks the calendar, offers two or three slots, reads the choice back, books it and sends a text.\n• **Not for the agent.** A caller with new or severe pain is told how to get urgent help and offered a callback from a practitioner. Complaints and payments go to a person.\n• **Handover.** Anyone who asks for a person gets a callback the next morning, with a summary for the receptionist.',
        'Each week the clinic listens to a sample of calls and adjusts the script. Similar patterns apply in [healthcare](/industries/ai-automation-for-healthcare), [real estate](/industries/ai-automation-for-real-estate) and [professional services](/industries/ai-automation-for-professional-services).',
      ],
    },

    // ========== CALL QUALITY & TESTING ==========
    {
      type: 'text',
      eyebrow: 'Call quality',
      tone: 'paper',
      heading: 'How We Make Voice Agents Sound Right and Stay Accurate',
      content: [
        'On the phone, timing and accuracy matter more than the voice. These are the controls we build in:',
        '• **Read-back.** Names, dates, times, numbers and email addresses are repeated to the caller before anything is saved.\n• **A second source for key details.** The agent can use the caller\'s own number, match a name to your records, or send a text to confirm an email address.\n• **Short answers.** One or two sentences and one question at a time, because callers cannot scroll back.\n• **Interruptions.** The caller can talk over the agent, while "uh-huh" does not stop it.\n• **Patience.** It waits longer while someone reads out a number. We tune this on your real calls.\n• **No silence.** It says "let me check that for you" during a lookup.\n• **Approved answers only.** If the answer is not in your content, it offers a person.',
        'We test on real mobiles and landlines, with accents, noise and callers who change their mind, and repeat the test calls after every change. Our [seven-test checklist for voice agents](/blog/ai-voice-agent-testing) explains how.',
      ],
    },

    // ========== FAILURE FALLBACKS ==========
    {
      type: 'text',
      eyebrow: 'When things fail',
      tone: 'secondary',
      heading: 'When Something Fails: Transfers, Lookups and Outages',
      content: [
        'Platform defaults do not always protect the caller. On Vapi, for example, a direct transfer over Twilio, Telnyx or Vonage simply [ends the call](https://docs.vapi.ai/call-forwarding) if the line is busy or nobody answers. So we design each failure before launch and test it:',
        '• **Nobody answers the transfer.** The agent comes back, says so, and books a callback or takes a message.\n• **The calendar or CRM is slow or down.** It stops waiting after a short limit, takes the details and says how the booking will be confirmed.\n• **The voice platform is down.** Your phone carrier sends calls to voicemail, a backup number or your team.\n• **It cannot understand the caller.** After two attempts, it offers a person or a callback.',
        'Every failure is logged, so the weekly review shows what broke and how often.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'ink',
      heading: 'Voice Platform, Phone System Add-On or a Custom Voice Agent?',
      subheading:
        'We recommend the simplest route that handles your real calls. Vendor prices were checked on 30 December 2026.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Voice agent platform',
          columns: [
            'Most voice agents. [Retell](https://www.retellai.com/pricing) lists $0.07 to $0.44 a minute, [Vapi](https://vapi.ai/pricing) $0.05 for hosting, [Bland](https://www.bland.ai/pricing) $0.14 on its Start plan, and [ElevenLabs](https://elevenlabs.io/pricing/agents) $0.08 beyond the included minutes',
            'The minute price is rarely the full price. Vapi and ElevenLabs bill the language model on top, and phone charges are often extra too',
          ],
        },
        {
          title: 'AI receptionist from your phone or help desk provider',
          columns: [
            'Your provider already offers one and your calls are simple',
            'Check what it can book, how it transfers and whether summaries reach your CRM',
          ],
        },
        {
          title: 'Custom voice pipeline',
          columns: [
            'Unusual call flows, strict data rules or high volume. Phone service from a provider such as [Twilio](https://www.twilio.com/en-us/voice/pricing/us) starts at $0.0085 a minute for US local calls received',
            'More to build, test and maintain. See [custom AI development](/services/custom-ai-development)',
          ],
        },
        {
          title: 'No voice agent',
          columns: [
            'A text with a booking link, a clearer phone menu or a callback form would do',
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
        'We ask these questions in the audit, in this order, before recommending a build.',
        'We are not the right fit if you want cold calling, an agent that pretends to be human, or a copy of a real person\'s voice without their written permission. Calls that need judgment or empathy, such as complaints, bereavement or clinical questions, should stay with people.',
        'If the work spans several systems and needs no call, an [AI agent](/services/ai-agent-development) may fit better. See [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) and the [AI agents for business](/products/ai-agents-platforms) you may already license. For typed requests, see [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant), and for new enquiries, [lead qualification for calls and chat](/blog/automated-lead-qualification-chat-phone).',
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
        'Two things matter most. Before building, we listen to real calls or read call notes, and agree which calls the agent takes. And it starts on after-hours or overflow calls, so your team keeps the busiest hours while you review how it does.',
        'You receive the working agent, its scripts and approved answers, the connections, the transfer and backup routes, the test calls with results, and an admin guide. The phone number and every platform account stay in your name, and you own what we write for you. Voice platforms, models and voices stay under their providers\' terms.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI voice agent project with the gate after each: discovery (call reasons, volumes, recordings and phone set-up), strategy and design (you approve call flows, tools, transfers, disclosure and recording), development (number, tools and transfers connected, test calls written), testing on real phones with accents, noise, interruptions and misuse (owners sign off), deployment for after-hours or overflow calls first (named owner) and monitoring of transfers, hang-ups, outcomes, call reviews and cost.',
        1163
      ),
    },

    // ========== CALLING RULES ==========
    {
      type: 'text',
      eyebrow: 'Calling rules',
      tone: 'ink',
      heading: 'Calling Rules: Consent, AI Disclosure and Call Recording',
      content: [
        'Voice agents fall under calling and recording rules that chatbots never meet. This is a summary, not legal advice. Rules differ by country and state, so have your own counsel review any outbound use.',
        '• **US outbound calls.** The FCC [confirmed in February 2024](https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf) that AI voices count as "artificial" under the Telephone Consumer Protection Act. Calls need the person\'s prior express consent and must say who is calling. Telemarketing needs written consent.\n• **The cost of ignoring it.** The FCC [fined a consultant $6,000,000](https://docs.fcc.gov/public/attachments/FCC-24-104A1.txt) for illegal robocalls to New Hampshire voters in 2024.\n• **UK marketing calls.** Automated marketing calls need [prior consent](https://www.legislation.gov.uk/uksi/2003/2426/regulation/19), and must give the caller\'s name and [an address or freephone number](https://www.legislation.gov.uk/uksi/2003/2426/regulation/24).\n• **Saying it is AI.** The [EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) requires it at the first interaction, unless it is obvious. Our agents say so in the opening line everywhere.\n• **Recording.** US federal law allows recording when [one party consents](https://www.law.cornell.edu/uscode/text/18/2511), but some states are stricter. Under [GDPR](https://gdpr-info.eu/art-13-gdpr/), people must be told why their data is collected. So the agent gives a recording notice at the start.',
        'This is why we start with inbound calls. Outbound calls are limited to reminders and callbacks people agreed to, with consent records you can show.',
      ],
    },

    // ========== PRIVACY & SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Privacy & security',
      tone: 'paper',
      heading: 'Privacy, Security and Data for Voice Agents',
      content: [
        'A call can carry names, voices and health or account details, and it passes through several providers. These are the points we settle before launch:',
        '• **How long calls are kept.** The defaults keep a lot. Vapi [records calls by default](https://docs.vapi.ai/security-and-privacy/hipaa), and both [Retell](https://docs.retellai.com/accounts/data-retention) and [ElevenLabs](https://elevenlabs.io/docs/eleven-agents/customization/privacy/retention) keep call data with no time limit unless you set one. We agree the limit with you and set it.\n• **Model training.** OpenAI [does not train on API data](https://developers.openai.com/api/docs/guides/your-data) unless you opt in. We check the terms of every provider in the chain.\n• **US health data.** Providers must sign a business associate agreement. ElevenLabs offers one to [eligible customers](https://elevenlabs.io/docs/eleven-agents/legal/hipaa), and Vapi lists a [$2,000-a-month add-on](https://vapi.ai/pricing). Signing it does not make a set-up compliant by itself.\n• **Card payments.** The agent does not take card numbers. It sends a secure link or passes the call to a person.\n• **Identity checks.** It checks the caller against details you choose before sharing anything about an order or account.\n• **Misuse.** Callers may try to talk it into discounts or other people\'s details. It can only use the tools and answers you approved.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'secondary',
      heading: 'After Launch: Common AI Voice Agent Mistakes and What to Watch',
      content: [
        'Services, prices and callers change, and so do the models underneath. Watch these measures, because each one points to a fix:',
        '• **Outcomes by call type:** booked, answered, message taken or transferred.\n• **Reasons for transfers:** many on one call type mean the script or data is missing something.\n• **Hang-ups:** where people give up usually marks a slow or confusing question.\n• **Saved details:** bookings, names and numbers checked against the recording.\n• **Cost per completed call:** everything you pay providers, divided by the calls that reached the right outcome.',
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
      heading: 'What AI Voice Agent Development Costs, and Ways to Start',
      content: [
        'We do not publish fixed prices, because an after-hours receptionist with one calendar and an agent for several call types are very different projects. You pay platform, phone and AI usage directly to each provider. What moves the cost:',
        '• **Call types.** Each needs its own script, answers, transfers and test calls.\n• **Phone set-up.** Forwarding is simplest. A contact center takes more work.\n• **Connections.** Each calendar, CRM or order system needs a link and tests.\n• **Languages.** Each needs its own script, testing and review.\n• **Regulated data.** Health data and outbound consent records add design and checks.',
        'For running costs, our guide to [AI voice agent cost](/blog/ai-voice-agent-cost) prices a full month of calls on five platforms. Every engagement starts with the [free automation audit](/free-automation-audit).',
        'After that, you can choose:',
        '• **After-hours pilot:** one or two call types, reviewed before it goes near your main line.\n• **Full build:** several call types, connected to your calendar, [CRM](/solutions/crm-automation) and phone system.\n• **Fix an existing voice agent** that frustrates callers.\n• **Advice only:** call scope, platform choice and test calls for your own team. See [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Choosing an AI Voice Agent Development Company, a Freelancer or Doing It Yourself',
      subheading:
        'Whichever you choose, ask who owns the phone number and recordings, how the agent is tested on real phone lines, and what happens when a transfer is not answered.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'Quick to demo, and you control every setting',
            'Transfers, connections, consent records and testing take far longer than the demo suggests',
          ],
        },
        {
          title: 'Freelance developer',
          columns: [
            'Quick to start for a single, well-defined agent',
            'Often stops at the demo. Ask who fixes it after launch',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `Call scope, transfers, disclosures and testing designed together, in accounts you own. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only voice agents. See our [AI receptionist reference design](/case-studies/ai-receptionist-lead-response-automation)`,
            'Costs more up front than a prototype. Needs time from the person who runs your phones',
          ],
        },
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
          title: 'Can it use our existing phone number?',
          description:
            'Usually, yes. There are four ways: forward calls from your number after hours or when lines are busy, which is quickest; import a number you hold with a carrier such as Twilio into the voice platform; connect your phone system to the platform by SIP trunk; or, rarely, move the number to a new carrier. We check your provider and phone system in the audit before recommending one.',
        },
        {
          title: 'Will callers know they are talking to AI?',
          description:
            'Yes. Our voice agents say they are an AI assistant at the start of the call, and the rules in several places require this or are moving that way. Callers can ask for a person at any point. It also sets the right expectations if the agent misunderstands.',
        },
        {
          title: 'Can an AI voice agent make outbound calls?',
          description:
            'Yes, but only to people who have given the right consent, such as appointment reminders or a callback they asked for, and with an easy way to opt out. Rules on automated and AI-voiced calls are strict in the US, UK and EU, so we check consent records before any outbound call is built. We do not build cold-calling agents.',
        },
        {
          title: 'Can it handle different accents and noisy calls?',
          description:
            'Mostly, but it will sometimes mishear. In our own small test, people talking nearby cut the details heard fully right from 52 to 39 of 70. So we test with the accents, line quality and noise your callers really have, and the agent reads details back before saving them. After two failed attempts, it offers a person or a callback.',
        },
        {
          title: 'Can an AI voice agent take down names and email addresses correctly?',
          description:
            'Not reliably from sound alone. In our own test at phone-line quality, an open speech recognition model got 10 of 10 phone numbers right, but only 4 of 10 surnames and 1 of 10 email addresses. Spelling the surname raised it to 8 of 10. The test was small and used computer voices, so treat it as a demonstration. We design agents to ask for spellings, read details back and collect email addresses by text.',
        },
        {
          title: 'Can it speak more than one language?',
          description:
            'Yes, where the speech and voice models support the language. Each language gets its own script, approved answers, test calls and review, because an agent that works well in one language is not automatically good in another. Languages are agreed in the design and add to the build and testing.',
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
