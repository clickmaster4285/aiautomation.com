// content/Solutions/ai-voice-agents.ts
// Solution hub: /solutions/ai-voice-agents, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/ai-voice-agents/for-<industry> (noindex).
// Primary keyword: "ai voice agents" (bare, informational), angled on examples and use cases by industry, which calls
// to hand to an agent first, what to prepare, and the rules for calls: "ai voice agent examples", "ai voice agent use
// cases", "ai voice agents for small business", "ai voice agent vs ivr", "which calls to automate".
// Not targeted here (link, do not target): "AI voice agent development (services/company/agency)"
// (/services/ai-voice-agents), "AI voice agent (software)", "AI phone agent", "AI calling agent"
// (/products/ai-customer-support/ai-voice-agent), "appointment booking automation" (/solutions/appointment-booking-automation).
// See content/seo-content/ai-voice-agents-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-voice-agents-solution-seo/. Diagrams: scripts/content-images/pages/ai-voice-agents-solution.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/ai-voice-agents';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'AI Voice Agents: Examples and Use Cases | Clickmasters';
const DESCRIPTION =
  'AI voice agents explained with call examples by industry, which calls to hand over first, what to prepare, and the consent, recording and payment rules.';

const pillar: ServiceContent = {
  slug: 'ai-voice-agents',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'ai voice agents, ai voice agent examples, ai voice agent use cases, ai voice agents for small business, ai voice agent vs ivr, which calls to automate, ai voice agents for healthcare, ai voice agents for law firms, ai voice agents for real estate',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Voice Agents: Worked Examples, Use Cases and Calls to Start With',
      subheading:
        'AI voice agents answer and make phone calls in natural speech. They listen, understand the request, look things up in your systems, act on it and hand the caller to a person when they should. This page shows the calls they handle well in different industries, how to choose which calls to hand over first, what to prepare, and the rules on consent, recording and payments that apply to every call.',
      stats: [
        { label: 'WHAT', value: 'Phone calls handled in natural speech' },
        { label: 'BEST FOR', value: 'Frequent, predictable calls with clear rules' },
        { label: 'CONTROL', value: 'A person one sentence away on every call' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI voice agent development', link: '/services/ai-voice-agents' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Voice Agents at a Glance',
      content: [
        '• **What they are:** software that holds a phone conversation, using speech recognition, a language model, your business systems and a synthetic voice.\n• **Common examples:** answering after hours, booking and rescheduling appointments, taking enquiries, order and status calls, triaging support and maintenance calls, and reminder calls to people who agreed to them.\n• **How to choose the first calls:** score each call type on volume, how predictable it is, the information needed, system access, the stakes and the callers involved, and start with one call type.\n• **Before building:** gather real call recordings, the reasons people call, the answers you give, the booking rules and when a call must go to a person.\n• **What people keep:** complaints, distress, judgement calls and anything the agent is unsure about.\n• **If you want one built:** see our [AI voice agent development](/services/ai-voice-agents) or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What they are',
      tone: 'paper',
      heading: 'What an AI Voice Agent Does on a Call',
      content: [
        'An AI voice agent is not a recorded menu and not a chatbot reading out text. It works on two levels at once:',
        '• **The conversation.** The caller speaks. Speech recognition turns the words into text while they talk. The agent works out when the caller has finished, decides what they need, and replies in a synthetic voice, fast enough that the pause feels normal. If the caller interrupts, it stops and listens.\n• **The business behind it.** While talking, the agent looks up the caller, checks the calendar or the order, and only answers from the information you have approved. It writes the outcome to your CRM, help desk or booking system, and transfers the caller to a person, with a summary, when the rules say so.',
        'The voice is what callers notice. The business layer is what decides whether the call was useful. For how the software works step by step, see our page on the [AI voice agent](/products/ai-customer-support/ai-voice-agent).',
      ],
      figure: fig(
        'call-anatomy',
        'How an AI voice agent handles a call, on two levels. The conversation: the caller speaks; speech recognition turns speech into text as they talk; the agent detects the end of their turn; a language model decides the reply within your rules; and a synthetic voice speaks it, stopping if the caller interrupts. The business behind it: the agent identifies the caller, checks calendars, orders or records, answers only from approved information, transfers to a person with a summary when the rules say so, and logs the outcome in your CRM or help desk.',
        1229,
        'The voice is what callers hear. The business layer behind it decides whether the call was useful.'
      ),
    },

    // ========== EXAMPLES BY INDUSTRY ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'secondary',
      heading: 'AI Voice Agent Examples by Industry',
      subheading: 'The calls we see most often in audits, with what the agent does, the systems it uses and the calls that stay with a person.',
      columns: ['Industry', 'Calls the agent takes', 'Systems it uses', 'Stays with a person'],
      items: [
        {
          title: 'Clinics and dental practices',
          columns: [
            'Booking, moving and cancelling appointments; opening hours; directions; repeat callers asking for a callback',
            'Practice management or booking system, phone system',
            'Anything clinical, symptoms, results and anyone who sounds unwell or distressed',
          ],
        },
        {
          title: 'Home services and trades',
          columns: [
            'After-hours calls, job requests with address and problem, booking a visit, "when will the engineer arrive?"',
            'Job management system, calendar, CRM',
            'Quotes for non-standard work, complaints, and emergencies routed straight to the on-call person',
          ],
        },
        {
          title: 'Property management',
          columns: [
            'Maintenance reports with triage by urgency, viewing requests, rent and contract questions answered from policy',
            'Property management system, maintenance tickets, calendar',
            'Disputes, arrears conversations and safety emergencies',
          ],
        },
        {
          title: 'Law firms and professional services',
          columns: [
            'New enquiry intake: who, what matter, how urgent; booking a consultation; "is my file with someone?"',
            'CRM or practice management, calendar',
            'Legal or financial advice, conflict decisions and existing clients in difficulty',
          ],
        },
        {
          title: 'Real estate',
          columns: [
            'Enquiries on listed properties, viewing bookings, valuation requests, after-hours calls',
            'CRM, listings, calendar',
            'Offers, negotiation and anything about a specific buyer or seller\'s position',
          ],
        },
        {
          title: 'Restaurants and hospitality',
          columns: [
            'Table bookings and changes, opening hours, menu and allergen questions read from approved information',
            'Booking system, menu and policy content',
            'Large or private events, complaints and allergy questions the approved information does not answer',
          ],
        },
        {
          title: 'E-commerce and retail',
          columns: [
            'Order status, delivery questions, returns started under the policy, store hours and stock questions',
            'Store platform, order and delivery systems, help desk',
            'Refunds outside policy, fraud concerns and upset customers',
          ],
        },
        {
          title: 'Insurance and finance',
          columns: [
            'First notice of loss intake, policy document requests, callback booking, routing to the right team. See [claims intake automation for insurers](/blog/insurance-claims-intake-automation)',
            'Policy or CRM system, claims system, phone system',
            'Advice, claim decisions, payments and vulnerable customers',
          ],
        },
      ],
    },

    // ========== CALL TYPES ==========
    {
      type: 'features',
      eyebrow: 'Call types',
      tone: 'paper',
      heading: 'Six Kinds of Calls AI Voice Agents Handle Well',
      subheading:
        'Across industries, the calls that work best share the same shape: they are frequent, follow known rules and end in a clear outcome.',
      items: [
        {
          title: 'Answering When Nobody Can',
          description:
            'After hours, at lunch or when every line is busy: the call is answered, the reason captured and urgent cases sent to the on-call person.',
          icon: 'PhoneCall',
          link: '/services/ai-voice-agents',
        },
        {
          title: 'Booking and Rescheduling',
          description:
            'The agent checks live availability, offers slots, confirms the details back and books, moves or cancels within your rules.',
          icon: 'CalendarCheck',
          link: '/solutions/appointment-booking-automation',
        },
        {
          title: 'Enquiry Intake',
          description:
            'New callers are asked the questions your team would ask, and the answers go into the CRM as a complete record.',
          icon: 'UserCheck',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Status and Account Questions',
          description:
            'Order, job, delivery or appointment status read from your systems after the caller is identified.',
          icon: 'Database',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Triage and Routing',
          description:
            'The agent works out what the call is about and how urgent it is, then opens a ticket or transfers to the right person with a summary.',
          icon: 'GitBranch',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Reminders and Callbacks',
          description:
            'Calls to people who asked for them or agreed to them: appointment reminders, requested callbacks and booking confirmations.',
          icon: 'MessageSquare',
          link: '/solutions/appointment-booking-automation',
        },
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Compared',
      tone: 'ink',
      heading: 'AI Voice Agent, IVR, Voicemail or an Answering Service?',
      subheading: 'Four ways to deal with calls your team cannot take, compared on what the caller gets and where each falls short.',
      columns: ['Option', 'What the caller gets', 'Where it falls short'],
      items: [
        {
          title: 'Voicemail',
          columns: [
            'A message left for someone to return later',
            'Many callers do not leave one, and nothing happens until a person listens',
          ],
        },
        {
          title: 'IVR menu ("press 1 for...")',
          columns: [
            'Routing by keypad or simple spoken options, and recorded information',
            'Cannot answer questions or complete tasks that do not fit the menu',
          ],
        },
        {
          title: 'Human answering service',
          columns: [
            'A person who takes a message and follows a script',
            'Usually cannot see your systems, book or look things up; costs rise with call volume',
          ],
        },
        {
          title: 'AI voice agent',
          columns: [
            'A conversation that answers, books, looks things up and transfers with a summary',
            'Needs good information, clear rules and testing; some callers will always want a person',
          ],
        },
      ],
    },

    // ========== CHOOSING ==========
    {
      type: 'text',
      eyebrow: 'Choosing calls',
      tone: 'paper',
      heading: 'Which Calls to Hand to an AI Voice Agent First: Six Factors',
      content: [
        'Start by listing the reasons people call you, from a week or two of real calls, and how many of each there are. Then score each call type on six factors and begin where most of the left-hand column is true. The first call type should also have a clear outcome, such as "appointment booked" or "ticket opened", so you can tell whether the agent did its job.',
        'The busiest call type is not always the best first choice. A call that is frequent but emotional, such as a complaint line, is better left with people, while a slightly smaller call type with clear rules builds the knowledge, connections and trust the next one reuses.',
      ],
      figure: fig(
        'call-priority',
        'Six factors for choosing which calls to hand to an AI voice agent first. Volume: hand over first if the call comes in every day, wait if only now and then. Predictability: first if most calls follow a few known paths, wait if every call is different. Information needed: first if the answers are written down and approved, wait if they live in people\'s heads. System access: first if the calendar or records can be reached by API, wait if staff must look in several screens. Stakes: first if a mistake is easy to put right, wait if it affects health, money or legal rights. Callers: first if callers are routine and calm, wait if they are often upset, vulnerable or in an emergency.',
        1066
      ),
    },

    // ========== PREPARING ==========
    {
      type: 'text',
      eyebrow: 'Preparing',
      tone: 'secondary',
      heading: 'What to Prepare Before an AI Voice Agent Takes Calls',
      content: [
        'Most of the quality of a voice agent is decided before anything is built. We work through this list with the people who answer your phones today:',
        '• **Real calls.** Recordings or notes from recent calls, including the awkward ones, so the agent is tested on how people really speak, not on a script.\n• **Call reasons and outcomes.** Every reason people call, and what "done" looks like for each.\n• **Approved answers.** Opening hours, prices you are happy to quote, policies and directions, written down and owned by someone who keeps them current.\n• **Rules for action.** Booking rules, cancellation windows, what details to collect and what the agent may change in your systems.\n• **Hand-over rules.** When a call must go to a person, who that is at each time of day, and what happens if nobody answers.\n• **What it must never do.** Give advice, quote prices it has not been given, take card numbers or promise outcomes.\n• **The opening.** How the agent greets callers and tells them they are speaking to an AI, and how recording is announced.\n• **A baseline.** Missed calls, time to answer and booking or enquiry numbers today, so the result can be measured honestly.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A Maintenance Line for a Property Manager With 400 Homes',
      content: [
        'Take a property manager looking after 400 rented homes. Tenants call a single maintenance number. In office hours the team is often on other calls, and out of hours calls go to a mobile that one person carries. Most calls are routine repairs, a few are urgent and very few are emergencies, but every call is treated as possibly urgent because nobody can tell until they listen.',
        '1. **Answer and disclose:** every call is answered. The agent says it is an AI assistant for the property manager and that calls are recorded.\n2. **Safety first:** before anything else, it asks whether anyone is in danger. If the caller mentions a gas smell, fire or flooding near electrics, it tells them the emergency steps you have approved, gives the right emergency number, and transfers to the on-call person.\n3. **Identify:** it confirms the address against the tenancy records.\n4. **Triage:** it asks what is wrong, where and since when, and sorts the job into urgent or routine using your written rules.\n5. **Act:** urgent jobs go to the on-call person as a transfer with a spoken summary. Routine jobs become a ticket in the maintenance system with the details and any photos the tenant is sent a link to upload.\n6. **Close:** the tenant hears what happens next and gets a text with the reference number. Every call is logged, and a person reviews a sample each week.',
        'The on-call person hears only the calls that need them, and routine repairs arrive as complete tickets. This example is an illustration, not a client case. The same pattern suits [real estate firms](/industries/ai-automation-for-real-estate), [healthcare providers](/industries/ai-automation-for-healthcare) and [law firms](/industries/ai-automation-for-law-firms).',
      ],
    },

    // ========== BY PLATFORM ==========
    {
      type: 'grid',
      eyebrow: 'By platform',
      tone: 'ink',
      heading: 'AI Voice Agent Platforms and How Each Bills',
      subheading:
        'Most voice agents are built on one of these. Billing bases as published in December 2026; the platform, model, voice and phone line are often billed separately, so check every part.',
      columns: ['Platform', 'What it is', 'How it bills'],
      items: [
        {
          title: 'Retell AI',
          columns: [
            'A voice agent platform with phone numbers, call flows and integrations',
            'Per minute of call, with the rate depending on the model and voice chosen',
          ],
        },
        {
          title: 'Vapi',
          columns: [
            'A developer platform that joins speech, model and voice providers of your choice',
            'A per-minute platform fee, with speech, model and voice providers passed through at cost; HIPAA is an add-on',
          ],
        },
        {
          title: 'Bland AI',
          columns: [
            'A voice agent platform aimed at high call volumes',
            'Per minute, with the rate set by plan',
          ],
        },
        {
          title: 'ElevenLabs Agents',
          columns: [
            'Voice agents built on ElevenLabs\' own voices and speech models',
            'Per minute of conversation, with the language model billed separately',
          ],
        },
        {
          title: 'OpenAI Realtime API',
          columns: [
            'A speech-to-speech model used to build custom voice pipelines',
            'Per audio token in and out, not per minute',
          ],
        },
        {
          title: 'Twilio and other phone carriers',
          columns: [
            'Phone numbers and the calls themselves, connected to whichever agent you use',
            'Per minute, with inbound and outbound priced differently',
          ],
        },
        {
          title: 'Your phone or help desk provider',
          columns: [
            'Several phone system and help desk providers now sell an AI receptionist or voice add-on',
            'Usually per seat, per minute or per resolution; quick to switch on, but limited to that provider\'s features',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What Research Says About Voice Conversations and AI on the Phone',
      content: [
        'AI voice agents are sold with confident claims about sounding "human". What the better sources say:',
        '• **People expect fast replies.** In a study of 10 languages published in PNAS in 2009, Stivers and colleagues found that speakers everywhere avoid both overlapping talk and long silences between turns, and that typical gaps differ between languages only modestly, within 250 milliseconds of the average. A voice agent that pauses noticeably longer than that feels slow, and one that replies too early talks over people.\n• **Advertised speed is not the whole delay.** Vendors publish response times for their own part of the chain. ElevenLabs, for example, gives about 100 milliseconds for its Flash voice model, and says this excludes application and network delay. What the caller hears is the sum of the phone network, speech recognition, deciding the end of the turn, the language model, any system look-ups and the voice, so test end to end on real phone lines.\n• **Many customers are wary of AI service.** In a survey of 5,728 customers published by Gartner on 9 July 2024, 64% said they would prefer companies did not use AI for customer service, and the top concern was that it would make it harder to reach a person.\n• **Synthetic voices have been misused.** In September 2024 the FCC fined the consultant behind AI-generated robocalls imitating President Biden before the New Hampshire primary $6 million. Regulators treat voice cloning and undisclosed AI calls seriously.',
        'The pattern behind all four is the one this page is about: callers accept an AI voice agent when it is quick, honest about being AI, useful for their reason for calling and never in the way of a person.',
        'You will see figures such as "AI voice agents cut call costs by 80%" or "75% of healthcare interactions already use AI voice agents" quoted widely. We could not find primary sources for them, so we do not use them. In the audit we measure your own calls.',
      ],
    },

    // ========== RULES ==========
    {
      type: 'text',
      eyebrow: 'Rules for calls',
      tone: 'ink',
      heading: 'Consent, Disclosure, Recording and Payment Rules for AI Voice Agents',
      content: [
        'A voice agent is subject to the same calling rules as your staff, and some extra ones. The rules most businesses doing this meet, as of December 2026:',
        '• **AI voices count as artificial voices in the US.** In February 2024 the FCC ruled that the Telephone Consumer Protection Act\'s restrictions on "artificial or prerecorded voice" calls cover AI-generated voices. Outbound AI calls to people need their prior express consent, and marketing calls need prior express written consent, identification of the caller and a way to opt out. Under FCC rules, a request to stop must be honoured within ten business days.\n• **Telling callers it is AI.** In the EU, [Article 50 of the AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), applying from 2 August 2026, requires people to be told they are interacting with an AI system unless it is obvious, at the latest at the first interaction. We disclose at the start of every call, wherever the caller is.\n• **Recording.** US federal law allows recording with one party\'s consent, but several states, including California, Florida and Illinois, require everyone on the call to consent. Under GDPR, callers must be told about recording and how their data is used when it is collected. We announce recording at the start.\n• **UK automated calls.** Under regulation 19 of PECR, automated marketing calls need the person\'s prior consent and must identify the caller and give contact details.\n• **Caller ID.** Since 30 June 2021, the largest US voice providers must authenticate caller ID using STIR/SHAKEN. Outbound agents should call from numbers you own, through a carrier that signs your calls, so they are not flagged as spam.\n• **Card payments.** The PCI Security Standards Council says sensitive authentication data, such as the card security code, must not be stored after authorisation, including in call recordings, and the same care applies to transcripts. Our voice agents do not take card numbers by voice; they send a secure payment link or transfer to a compliant payment system.\n• **Health information.** In the US, any voice platform that handles patients\' health information needs a business associate agreement under HIPAA. Several voice platforms offer one on enterprise plans or as an add-on, so the platform is chosen with that in mind.',
        'Our defaults: the agent says it is an AI at the start of every call, recording is announced, outbound calls go only to people who have given the right consent, card details are never taken by voice, and your legal adviser confirms the rules for your sector and countries. We do not provide legal advice.',
      ],
    },

    // ========== SAFETY ==========
    {
      type: 'text',
      eyebrow: 'Accuracy and safety',
      tone: 'paper',
      heading: 'Keeping an AI Voice Agent Accurate, Safe and Within Its Limits',
      content: [
        'A voice agent speaks for your business in real time, so there is no chance to review a reply before the caller hears it. What keeps it within its limits:',
        '• **Approved answers only.** The agent answers from the information you have written and approved, and says it will pass the question on when the answer is not there, instead of guessing.\n• **Actions through fixed tools.** Booking, cancelling and updating records go through defined connections with checks on every value, not through free-form instructions.\n• **Caller identification before personal details.** The agent confirms who it is speaking to before reading out anything about an account, order or appointment.\n• **Resistance to manipulation.** OWASP ranks prompt injection, where someone tries to talk a language model out of its instructions, as the top risk for LLM applications in its 2025 list. The agent\'s permissions are limited so that a caller cannot talk it into an action it is not allowed to take.\n• **Always a way out.** "Can I speak to a person?" works at any point, and the agent transfers with a summary or takes a callback if nobody is free.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From Call Recordings to Live Calls: Six Phases, Each With a Gate',
      content: [
        'AI voice agents follow the same published process as all our work, from audit to production. Two things matter most here. Before building, you approve the call reasons it handles, its approved answers, the hand-over rules and the opening it uses. And at launch, the agent usually takes one call type or one time of day first, such as out-of-hours calls, before it takes more.',
        'How long each phase takes depends on the number of call types, the systems involved, the languages and how quickly answers and access are approved, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI voice agent project with the gate after each: discovery listens to real calls and lists call reasons, outcomes and systems; strategy and design set the call flows, approved answers, hand-over rules and the opening, approved by you; development builds the agent, phone connection and system tools in your accounts; testing runs real call scenarios with accents, noise, interruptions and hand-overs until your team signs off; deployment starts with one call type or out-of-hours calls; and monitoring reviews calls, transfers, errors and caller feedback.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for a Voice Agent',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We listen to real calls with the people who take them and list call reasons, volumes, outcomes, systems and today\'s baseline',
            'Agreement on the first call type and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We write the call flows, approved answers, actions, hand-over rules, the opening and what the agent must never do',
            'You approve them in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the agent, the phone connection and the connections to your calendar, CRM or help desk in accounts your business owns',
            'The agent handles the agreed test calls correctly',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real call scenarios with different accents, background noise, interruptions, wrong information, system outages and every hand-over',
            'Your team signs off after calling it themselves',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live on one call type or one time of day first, then extended',
            'A named owner, working alerts and a tested route to a person',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review call samples, transfers, errors and caller feedback, and update answers and rules. Scope and terms are agreed per project',
            'Regular review and the next call type',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If an AI Voice Agent Is Working',
      content: [
        'Policies, opening hours and systems change, and every change touches what the agent says. These are the measures we review with clients, against the baseline recorded at the start:',
        '• **Calls answered:** missed and abandoned calls compared with before.\n• **Outcomes:** the share of calls that ended in the intended result, such as a booking made or a ticket opened, checked against the records.\n• **Transfers:** how often callers are handed to a person, why, and whether the summary was useful.\n• **Errors:** wrong answers, wrong bookings or misheard details found in reviewed calls.\n• **Response delay:** how long callers wait after they stop speaking, measured on real calls.\n• **Caller feedback:** complaints, callers asking for a person straight away, and what your staff hear afterwards.',
        'We do not treat "calls handled without a person" as the goal on its own. A call that should have gone to a person and did not is a failure, even if it counts as handled. Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where AI Voice Agents Go Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons voice agents frustrate callers or create risk for the business.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Letting it answer beyond what it knows',
          columns: [
            'The agent fills gaps with plausible guesses about prices, policies or availability',
            'Approved answers only; anything else is passed to a person or a callback',
          ],
        },
        {
          title: 'Taking sensitive details by voice',
          columns: [
            'Card numbers or health details end up in recordings and transcripts',
            'Secure payment links or transfers for cards; collect only what the call needs',
          ],
        },
        {
          title: 'Testing only on clean, scripted calls',
          columns: [
            'Real callers with accents, noise and interruptions are misheard or talked over',
            'Test with real call recordings and staff calling in, then go live on one call type. See our [AI voice agent testing](/blog/ai-voice-agent-testing) checklist',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI voice agent mistakes: letting it answer beyond what it knows, so it guesses prices, policies or availability, avoided by allowing approved answers only and passing anything else to a person; taking sensitive details such as card numbers or health details by voice, so they end up in recordings, avoided with secure payment links or transfers and collecting only what the call needs; and testing only on clean scripted calls, so real callers are misheard or talked over, avoided by testing with real call recordings and staff calling in, then going live on one call type.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of an AI Voice Agent',
      content: [
        'We do not publish fixed prices, because one project is an after-hours agent that takes messages for a single office and another handles bookings, status calls and triage across several sites and languages. Every proposal ties the fee to concrete deliverables. Software and call minutes are paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **Call types.** Each call type adds design, answers and testing.\n• **Systems.** Each calendar, CRM, help desk or booking system the agent reads or updates adds connection work.\n• **Languages and accents.** Each language needs its own answers, voice and testing.\n• **Rules and risk.** Healthcare, finance and legal calls need stricter hand-over rules, data handling and review.\n• **Call volume.** Platform, model, voice and phone charges grow with minutes, so volume shapes the platform choice.\n• **Running costs.** Platform, model, voice and telephony usage, paid to each provider. For a worked breakdown, see [what an AI voice agent costs to run](/blog/ai-voice-agent-cost).',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your call reasons and volumes, tell you which calls to hand over first and which to leave with people, and give you a scoped proposal if there is a fit. For how we build them, see [AI voice agent development](/services/ai-voice-agents).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When an AI Voice Agent Is the Wrong Answer',
      content: [
        'We would rather say no early than put an agent on calls it should not take. An AI voice agent is probably not right if:\n• **You get few calls.** A good voicemail message and a fast callback routine are cheaper.\n• **Most calls are emotional or complex.** Complaints, bereavement, crisis lines and negotiations belong with people.\n• **Your answers are not written down.** The agent can only be as good as the information it is given.\n• **You want to cold call.** We do not build agents for calls to people who have not given the right consent.\n• **Callers mostly need a person anyway.** If almost every call ends in a transfer, a better phone menu or more staff at peak times is the answer. A [chatbot](/solutions/ai-chatbots) may also suit questions that people are happy to type.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **Having one built:** [AI voice agent development](/services/ai-voice-agents), [AI agents and assistants](/services/ai-agents-and-assistants) and [AI chatbot development](/services/ai-chatbots).\n• **Software:** [AI voice agent](/products/ai-customer-support/ai-voice-agent), [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) and [AI customer support](/products/ai-customer-support).\n• **Related solutions:** [appointment booking automation](/solutions/appointment-booking-automation), [customer support automation](/solutions/customer-support-automation), [AI chatbots](/solutions/ai-chatbots), [AI agents](/solutions/ai-agents), [lead generation automation](/solutions/lead-generation-automation) and [CRM automation](/solutions/crm-automation).\n• **Proof and guides:** [AI receptionist and lead response case study](/case-studies/ai-receptionist-lead-response-automation), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [giving voice agents the customer’s earlier conversations](/blog/omnichannel-customer-support).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Voice Agents FAQs',
      items: [
        {
          title: 'What are AI voice agents?',
          description:
            'AI voice agents are software that answers and makes phone calls in natural speech. They turn the caller\'s words into text, decide what is needed within your rules, look things up or act in your systems, and reply in a synthetic voice, transferring to a person when they should.',
        },
        {
          title: 'What are some examples of AI voice agent use cases?',
          description:
            'Common examples are answering after hours, booking and rescheduling appointments, taking new enquiries, order and job status calls, triaging support or maintenance calls, and reminder calls to people who agreed to them. Clinics, trades, property managers, law firms, estate agents, restaurants and online shops all use them for calls like these.',
        },
        {
          title: 'How are AI voice agents different from an IVR?',
          description:
            'An IVR plays a menu and routes by keypad or simple spoken options. An AI voice agent understands the caller in their own words, answers questions from approved information, completes tasks such as bookings and transfers to a person with a summary of the call.',
        },
        {
          title: 'Which calls should an AI voice agent handle first?',
          description:
            'Score each call type on volume, how predictable it is, whether the answers are written down, whether the systems can be reached, the stakes of a mistake and the callers involved. Start with one frequent, predictable call type with a clear outcome, such as booking or out-of-hours answering.',
        },
        {
          title: 'Which calls should stay with people?',
          description:
            'Complaints, emergencies, distressed or vulnerable callers, advice in health, legal or financial matters, negotiations and anything the agent is unsure about. A good voice agent recognises these and transfers the caller straight away.',
        },
        {
          title: 'Can AI voice agents make outbound calls?',
          description:
            'Yes, but in the US the FCC treats AI-generated voices as artificial voices, so outbound AI calls need the person\'s prior express consent and marketing calls need prior express written consent. Similar consent rules apply in the UK and EU. We build outbound calls only to people who have given the right consent, such as reminders and requested callbacks.',
        },
        {
          title: 'Do AI voice agents have to say they are AI?',
          description:
            'In the EU, the AI Act requires people to be told they are interacting with an AI system unless it is obvious, from 2 August 2026. Rules elsewhere vary, but we disclose at the start of every call, because callers who find out later tend to lose trust.',
        },
        {
          title: 'Can an AI voice agent take card payments?',
          description:
            'It should not take card numbers by voice. Card security codes must not be stored after authorisation under PCI rules, including in call recordings. Instead, the agent sends a secure payment link by text or email, or transfers the caller to a compliant payment system.',
        },
        {
          title: 'How fast does an AI voice agent need to respond?',
          description:
            'Fast enough that the pause feels like a normal conversation. Research across languages shows people keep gaps between turns short and avoid talking over each other, so the whole chain, from the phone network to the voice, needs testing end to end on real phone lines, not just the vendor\'s headline figure.',
        },
        {
          title: 'Do customers mind talking to an AI voice agent?',
          description:
            'Some do. In a 2024 Gartner survey, most customers said they would prefer companies did not use AI for customer service, mainly because they worried it would be harder to reach a person. Agents that are honest about being AI, quick, useful and always offer a person are far better received.',
        },
        {
          title: 'What do we need to prepare before getting an AI voice agent?',
          description:
            'Recent call recordings or notes, a list of why people call and what a good outcome is, approved answers to common questions, booking and other rules, who takes transferred calls at each time of day, what the agent must never do, and today\'s figures for missed calls and bookings.',
        },
        {
          title: 'How much do AI voice agents cost?',
          description:
            'It depends on the number of call types, the systems involved, languages, the rules for your sector and call volume. Platforms charge per minute or per audio token, plus phone charges. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and software is paid by you directly to each provider.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Calls to Hand to an AI Voice Agent',
      subheading:
        'Book a free automation audit. We look at why people call you and how often, score each call type on volume, predictability, information, system access, stakes and callers, then send back which calls to hand over first, what to prepare and a scoped proposal. If your calls are better left with people, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/ai-voice-agents: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const aiVoiceAgents: SolutionPageContent = {
  url: '/solutions/ai-voice-agents',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'ai voice agents',
  sections: {},
  relatedSolutions: [
    { slug: 'appointment-booking-automation', title: 'Appointment Booking Automation', description: 'Bookings, reminders and rescheduling across phone, web and messages, with the rules you already use.' },
    { slug: 'customer-support-automation', title: 'Customer Support Automation', description: 'Tickets triaged, routed and answered from approved information, with people on the hard cases.' },
    { slug: 'ai-chatbots', title: 'AI Chatbots', description: 'Chat assistants for your website and messaging channels that answer from your content and hand over to people.' },
  ],
  page: { schema: { name: 'AI Voice Agents', serviceType: 'AI Voice Agent' }, blocks: [] },
  pillar,
};
