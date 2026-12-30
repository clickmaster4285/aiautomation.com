// content/services/ai-agents-and-assistants.ts
// Pillar page for the "AI Agents & Assistants" group in the AI Services menu: /services/ai-agents-and-assistants
// Primary keyword: "AI agents and assistants" (not owned by any other page; see
// content/seo-content/ai-agents-and-assistants-seo/05-cannibalization-audit.md). Routes to the five child services.
// Source package: content/seo-content/ai-agents-and-assistants-seo/. Diagrams: scripts/content-images/pages/ai-agents-and-assistants.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-agents-and-assistants';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiAgentsAndAssistants: ServiceContent = {
  slug: 'ai-agents-and-assistants',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  // 29 Dec 2026: "development services" left the title so it no longer competes with /services/ai-agent-development.
  title: 'AI Agents and Assistants: Types and Uses | Clickmasters',
  lastReviewed: '2026-12-30',
  metaDescription:
    'AI agents and assistants explained: how chatbots, voice agents, knowledge assistants and AI agents differ, where each one fits and which to start with.',
  keywords:
    'ai agents and assistants, types of ai assistants, ai agents and assistants for business, ai agent vs chatbot, chatbot vs voice agent, conversational ai for business, business ai assistant, ai assistant for customer service and staff, ai assistant for small business, ai agents vs chatbots',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Agents and Assistants for Chat, Phone, Support and Knowledge',
      subheading:
        'AI agents and assistants are software that holds a conversation and gets something done: they answer customers by chat or phone, help staff find answers in company documents, and carry out tasks in your systems. Clickmasters builds them on your own content and tools, limits what each one may do, and routes anything it should not handle to a person.',
      stats: [
        { label: 'SCOPE', value: 'Chat, voice, knowledge, agents and support, one team' },
        { label: 'GROUNDING', value: 'Answers come from your approved content' },
        { label: 'HANDOFF', value: 'A person takes what the assistant should not handle' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI services', link: '/services' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Agents and Assistants at a Glance',
      content: [
        '• **What they are:** conversational AI that answers questions from your own content and, where you allow it, takes actions such as booking, looking up an order or updating a record.\n• **What we build:** [AI chatbot development](/services/ai-chatbots) for your website and messaging apps, [AI voice agent development](/services/ai-voice-agents) for phone calls, [AI knowledge assistants](/services/ai-knowledge-assistants) for staff, [AI agent development services](/services/ai-agent-development) for multi-step tasks, and [customer support automation](/solutions/customer-support-automation) across your help desk.\n• **Where they run:** on your website, WhatsApp or Messenger, a phone number, Slack or Teams, and inside your help desk and CRM.\n• **Who decides:** each assistant has a written scope. Complaints, money, medical, legal and account-security questions go to a person with the conversation attached.\n• **How to start:** a [free automation audit](/free-automation-audit) of the questions, calls or tasks you want to hand over, with no obligation to go further.',
      ],
    },

    // ========== WHAT THEY ARE ==========
    {
      type: 'text',
      eyebrow: 'What they are',
      tone: 'paper',
      heading: 'What AI Agents and Assistants Are, and How They Differ',
      content: [
        'An AI assistant is a language model connected to three things: a channel where people reach it, a body of approved content it answers from, and a short list of actions it is allowed to take. The model handles the conversation. Your content decides what it says. The list of actions decides what it can do. Everything else, including deciding when to stop and call a person, is design work.',
        'The labels on the market overlap, so it helps to separate them by who the assistant talks to and how much it is allowed to do. Our guide to [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) goes deeper into where one ends and the other begins:',
        '• **AI chatbot:** answers customers in writing, on your website or in messaging apps, and can capture details or book a slot. Our [AI chatbot development](/services/ai-chatbots) page covers channels and examples.\n• **AI voice agent:** the same idea on the phone. It listens, answers, qualifies and books, and transfers the call when a person is needed. See [AI voice agent development](/services/ai-voice-agents).\n• **AI knowledge assistant:** answers staff questions from internal documents, respects who is allowed to see what, and shows where each answer came from. See [AI knowledge assistants](/services/ai-knowledge-assistants).\n• **AI agent:** works towards a goal across several steps and systems, choosing the next action itself within limits you set. To have one built, see our [AI agent development services](/services/ai-agent-development).\n• **Customer support automation:** the support operation around all of these: ticket triage, suggested replies, automatic answers and escalation rules. See [customer support automation](/solutions/customer-support-automation).',
        'A modern assistant is not the decision-tree bot of a few years ago, which matched keywords and sent people round in circles. It is also not a general chatbot answering from whatever the model learned on the internet. A business assistant answers from your material, says so when it does not know, and hands over cleanly. If you mainly need work to move between systems with no conversation at all, that is [AI process automation](/services/ai-automation), the other half of our AI services.',
      ],
      figure: fig(
        'services-map',
        'Map of the five AI agent and assistant services and when each one leads: AI chatbots when people ask in writing, AI voice agents when people phone you, AI knowledge assistants when staff hunt for answers in documents, AI agent development when the work needs actions in your systems, and customer support automation when tickets pile up.',
        1277,
        'The five services in the AI Agents & Assistants group and the job each one does.'
      ),
    },

    // ========== ROUTING TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Which service',
      tone: 'secondary',
      heading: 'Which AI Agent or Assistant Service Do You Need?',
      subheading:
        'Start from who is asking and what they need, not from the technology. If two rows fit, the audit will tell you which one comes first.',
      columns: ['If you need to…', 'Service', 'Typical example'],
      items: [
        {
          title: 'Answer website visitors and messaging enquiries in writing, at any hour',
          columns: [
            '[AI chatbot development](/services/ai-chatbots)',
            'A chat widget that answers from your help content, captures the enquiry and books a consultation',
          ],
        },
        {
          title: 'Answer the phone, or call new leads back quickly, without adding staff',
          columns: [
            '[AI voice agent development](/services/ai-voice-agents)',
            'After-hours calls are answered, the caller is qualified, a booking is made and the team gets a summary',
          ],
        },
        {
          title: 'Help staff find policies, procedures and product details without asking colleagues',
          columns: [
            '[AI knowledge assistants](/services/ai-knowledge-assistants)',
            'A Slack or Teams assistant that answers from the handbook and shows the source document',
          ],
        },
        {
          title: 'Complete multi-step tasks across systems, where the path changes each time',
          columns: [
            '[AI agent development services](/services/ai-agent-development)',
            'An agent that reads a request, checks the CRM and order system, drafts the reply and waits for approval',
          ],
        },
        {
          title: 'Reduce ticket load across email, chat and your help desk',
          columns: [
            '[Customer support automation](/solutions/customer-support-automation)',
            'Tickets are tagged and routed, common questions answered automatically, the rest escalated with context',
          ],
        },
        {
          title: 'Capture and qualify leads from your website, ads and forms',
          columns: [
            'See [AI lead generation](/services/ai-lead-generation)',
            'A chatbot or voice agent that qualifies new enquiries and books calls for sales',
          ],
        },
        {
          title: 'Move data between systems with no conversation involved',
          columns: [
            'Not this group: see [AI process automation](/services/ai-automation)',
            'An invoice read from email and posted to accounting, with approval above a limit',
          ],
        },
      ],
    },

    // ========== THE FIVE SERVICES ==========
    {
      type: 'features',
      eyebrow: 'The five services',
      tone: 'paper',
      heading: 'The Five Services in AI Agents and Assistants',
      subheading:
        'Each service has its own page with scope, examples and FAQs. Here is how they differ and when each one leads.',
      items: [
        {
          title: 'AI Chatbot Development',
          description:
            'Website and messaging chat that answers from your content, captures details and books appointments. Best when most questions arrive in writing and repeat often.',
          icon: 'MessageSquare',
          link: '/services/ai-chatbots',
        },
        {
          title: 'AI Voice Agent Development',
          description:
            'Phone agents that answer inbound calls and make outbound ones, qualify callers, book and transfer with a summary. Best when calls are missed or leads wait for a call back.',
          icon: 'PhoneCall',
          link: '/services/ai-voice-agents',
        },
        {
          title: 'AI Knowledge Assistants',
          description:
            'Internal assistants that answer from your documents, respect access rights and cite the source. Best when staff spend time hunting for answers or asking the same people.',
          icon: 'BookOpen',
          link: '/services/ai-knowledge-assistants',
        },
        {
          title: 'AI Agent Development',
          description:
            'Agents that look up, draft, update and log work across your systems, within limits you set. Best when a task needs several actions and the path is not the same every time.',
          icon: 'Brain',
          link: '/services/ai-agent-development',
        },
        {
          title: 'Customer Support Automation',
          description:
            'Triage, automatic answers, suggested replies and escalation across your help desk, chat and email. Best when the support queue, not a single channel, is the problem.',
          icon: 'Headphones',
          link: '/solutions/customer-support-automation',
        },
      ],
    },

    // ========== HOW THEY WORK TOGETHER ==========
    {
      type: 'text',
      eyebrow: 'Working together',
      tone: 'ink',
      heading: 'How the Services Work Together for One Business',
      content: [
        'Most businesses end up with more than one assistant, and the good builds share their foundations. Take a dental group with several clinics. A [chatbot](/services/ai-chatbots) on the website answers questions about treatments, opening hours and insurance, and books check-ups into the practice calendar. A [voice agent](/services/ai-voice-agents) answers the phone when reception is busy or closed, handles the same questions and the same bookings, and transfers anything clinical to a person.',
        'Both answer from one set of approved content, so the website and the phone never contradict each other. Front-desk staff use a [knowledge assistant](/services/ai-knowledge-assistants) built on the same material plus internal procedures, which customers never see. Messages that need follow-up land in the help desk, where [customer support automation](/solutions/customer-support-automation) tags them, drafts replies and routes them to the right clinic. An [AI agent](/services/ai-agent-development) comes in for the multi-step work, such as checking a patient record, rescheduling a series of appointments and sending confirmations, with staff approving changes before they are made.',
        'Industry pages show the same pattern in other settings, for example [AI automation for healthcare](/industries/ai-automation-for-healthcare) and [AI automation for real estate](/industries/ai-automation-for-real-estate). Our [AI receptionist and lead response case study](/case-studies/ai-receptionist-lead-response-automation) shows calls, texts and email answered and routed in one build.',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How an AI Agent or Assistant Works',
      content: [
        'Every assistant we build, whether it chats, speaks or works behind the scenes, has the same six layers. Naming them makes it easier to see where a project can go wrong and what you are paying for.',
        '1. **Channel:** where people reach it. A website widget, WhatsApp or Messenger, a phone number, Slack or Teams, or your help desk.\n2. **Understanding:** for calls, speech-to-text turns the caller\'s words into text, and text-to-speech speaks the reply. A language model such as OpenAI GPT, Anthropic Claude or Google Gemini works out what the person wants.\n3. **Knowledge:** answers are drawn from approved sources, such as your help centre, policies, product data and internal documents, using retrieval-augmented generation (RAG). The assistant keeps track of which source each answer came from.\n4. **Actions:** booking, order lookups, CRM and ticket updates through your systems\' APIs, or through Model Context Protocol (MCP) connectors. MCP is an open standard introduced by Anthropic in November 2024 and governed since December 2025 by the Agentic AI Foundation under the Linux Foundation. Each action gets the narrowest permission that works.\n5. **Guardrails and handoff:** a written scope, checks on uncertain answers, and a route to a person with the full conversation attached, so the customer never has to repeat themselves.\n6. **Logging and review:** every conversation and action is recorded. A named owner reviews unanswered questions, handoffs and complaints, and the content is fixed where it fell short.',
        'Integrations depend on what each system offers, which we confirm during discovery. For connecting AI to systems that have no ready-made connector, see [AI integration services](/products/general-ai-automation/ai-integration-services). Where an assistant needs features no platform offers, the work moves into [custom AI development](/services/custom-ai-development).',
      ],
      figure: fig(
        'system-layers',
        'The six layers of an AI agent or assistant: channel (web chat, messaging, phone, Slack or Teams), understanding (speech-to-text and a language model), knowledge retrieved from approved sources, actions through APIs or MCP with narrow permissions, guardrails and handoff to a person, and logging and review by a named owner.',
        1383
      ),
    },

    // ========== DECISION ==========
    {
      type: 'text',
      eyebrow: 'Choosing what to build',
      tone: 'ink',
      heading: 'Chatbot, Voice Agent, Knowledge Assistant or AI Agent: How to Choose',
      content: [
        'Start with the least autonomy that solves the problem. An assistant that only answers questions is quicker to build, easier to test and safer to launch than one that changes records. Add actions once the answers are reliable, and add autonomy once the actions are. Our guide to [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) covers the last step in more depth.',
        'The first question is the one most vendors skip. If people keep asking the same things because the answer is hard to find on your site, a clearer FAQ page, a better search box or a simple form may fix most of it. An assistant built on unclear content will give unclear answers.',
      ],
      figure: fig(
        'assistant-decision',
        'Decision chain for choosing an AI assistant: if a clearer FAQ, search or form would solve most questions, fix the content first; if customers ask in writing, build an AI chatbot; if they phone you, an AI voice agent; if staff lose time finding internal answers, a knowledge assistant; if the work needs several actions across systems with a varying path, an AI agent with limited tools and approvals.',
        1337
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Options compared',
      tone: 'paper',
      heading: 'When to Use Each Type of AI Assistant',
      subheading: 'Including the option most vendors leave out: not building an assistant at all.',
      columns: ['Option', 'Use it when', 'Avoid it when'],
      items: [
        {
          title: 'No assistant (fix content, search or forms)',
          columns: [
            'Questions repeat because answers are hard to find, or volume is low enough for a person to handle well',
            'Volume is high, questions arrive outside working hours, or answers need data from your systems',
          ],
        },
        {
          title: 'AI chatbot',
          columns: [
            'Many questions arrive in writing and your content can answer most of them',
            'Your audience mostly phones, or the questions need judgment on every case',
          ],
        },
        {
          title: 'AI voice agent',
          columns: [
            'Calls are missed, hold times are long, or leads need a fast call back',
            'Calls are long, emotional or complex, or you cannot meet consent and recording rules for automated calls',
          ],
        },
        {
          title: 'Knowledge assistant',
          columns: [
            'Staff need answers from large or scattered internal documents',
            'The documents are out of date or contradict each other. Fix them first',
          ],
        },
        {
          title: 'AI agent',
          columns: [
            'A task needs several actions across systems, the path varies, and every action can be limited and logged',
            'The steps are the same every time. A defined workflow is cheaper, faster and easier to test',
          ],
        },
        {
          title: 'Support automation',
          columns: [
            'The help desk queue is the bottleneck: triage, routing and repeat questions across channels',
            'Your support volume is small, or most tickets need investigation by a specialist',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our Process for AI Agents and Assistants: Six Phases, Each With a Gate',
      content: [
        'Assistants follow the same published process as all our work, from audit to production. Two things are specific to conversational AI. We test on real questions and calls you have already received, not invented ones, and we include attempts to misuse the assistant. We also launch in stages: staff first, then a share of real traffic or a single channel, then wider, so a problem shows up while it is still small.',
        'How long each phase takes depends on the number of channels, how ready your content is and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI agent or assistant project with the gate after each: discovery (scope agreed), strategy and mapping (you approve the plan), development (runs on test data), testing on real past questions and misuse attempts (your team signs off), staged deployment (named owner and alerts on) and monitoring (ongoing review of transcripts and handoffs).',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for an Assistant',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review the questions, calls and tickets you receive today, the channels, and the content and systems that hold the answers',
            'Agreement on which conversations the assistant will handle first, and which stay with people',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We list approved sources, allowed actions, handoff rules, tone of voice and topics it must never answer, and confirm which systems offer an API',
            'You approve the scope and plan in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build in your accounts and channels, connect the knowledge sources and the agreed actions',
            'A working assistant that answers on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'We run real past questions, edge cases, misuse attempts and handoff checks, and fix the content where answers fall short',
            'Your team signs off on answers and handoffs from realistic conversations',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Staged rollout to staff, then a share of traffic or one channel, then wider. Documentation and access are handed over',
            'A named owner on your side and a working alert and handoff route',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review transcripts, unanswered questions and handoffs, update content and widen scope as the assistant earns it. Scope and terms are agreed per project',
            'Regular review of what it gets wrong and what to hand over next',
          ],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Risk, Security and Compliance for AI Assistants',
      content: [
        'An assistant speaks for your business, so its mistakes are your mistakes. The common failures are ordinary: an answer that sounds right but is not in your policy, a customer who cannot reach a person, an agent with more access than it needs. Several rules and frameworks shape what a sensible build looks like:',
        '• **You are responsible for what your chatbot says.** In Moffatt v. Air Canada (2024 BCCRT 149, decided 14 February 2024), a Canadian tribunal held the airline liable for a refund policy its website chatbot described wrongly, and rejected the argument that the chatbot was a separate entity responsible for its own actions. We ground answers in your approved content and hand off where that content is silent.\n• **People must be told they are talking to AI.** Article 50 of the EU AI Act (Regulation (EU) 2024/1689) requires AI systems that interact with people to make that clear, unless it is obvious, with the obligation applying from 2 August 2026. In California, the B.O.T. Act (SB 1001, in force since 1 July 2019) requires bots used to sell to or influence people to disclose that they are bots. Our assistants say what they are at the start.\n• **AI voices on outbound calls need consent in the US.** In a declaratory ruling adopted on 2 February 2024 (FCC 24-17), the US Federal Communications Commission confirmed that AI-generated voices count as "artificial" voices under the Telephone Consumer Protection Act, so such calls need the called party\'s prior express consent unless an exemption applies. Call recording rules also vary: some US states, such as California, require every party to agree. We design outbound calling around consent, opt-outs and calling-hour rules, and announce recording where required.\n• **Prompt injection and excessive agency.** The OWASP Top 10 for LLM Applications 2026, published 3 August 2026, ranks prompt injection first (LLM01) and excessive agency third (LLM03), where a model is given more functions, permissions or autonomy than it needs. Its separate Top 10 for Agentic Applications starts with agent goal hijack and tool misuse. Text in a customer message or a document can try to steer the assistant. We treat every input as untrusted, give each action the narrowest permission and require approval for money, records and account changes.\n• **Decisions about people.** Under Article 22 of the EU GDPR, people have the right not to be subject to decisions based solely on automated processing that have legal or similarly significant effects on them, with limited exceptions. Assistants we build collect information and route it. People make those decisions.',
        'For a structured way to assess AI risk, the NIST AI Risk Management Framework (AI RMF 1.0, January 2023) and its Generative AI Profile (NIST AI 600-1, July 2024) are free and widely used. Regulatory dates above are correct as of December 2026, so check them again before you rely on them.',
        'We design with privacy in mind: access controls so a knowledge assistant only shows people what they are allowed to see, and data kept within your environment where needed. Formal compliance such as HIPAA or GDPR is a shared responsibility that depends on your specific setup and is confirmed for your project. Under HIPAA, a vendor that handles protected health information on your behalf needs a business associate agreement. We do not provide legal advice. Your legal or compliance lead should review any assistant that handles regulated data.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If an Assistant Is Working',
      content: [
        'An assistant is never finished. Your prices, policies and products change, customers ask new questions and models are updated. The routine work after launch is reading what the assistant did and fixing the content behind it. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Resolved without a person:** the share of conversations closed by the assistant. Useful only alongside the next measure, because a bot that refuses to hand over can look good on this number.\n• **Handoff quality:** whether people reached a person when they needed one, and whether the person had the context to help without starting again.\n• **Answer accuracy:** a regular sample of answers checked against your sources by someone on your team.\n• **Unanswered questions:** what people asked that your content does not cover. This list usually improves your website and help centre as well as the assistant.\n• **Customer feedback and complaints:** ratings after conversations, and any complaint that mentions the assistant.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their assistants. Others take full ownership after handover, using the documentation we leave. Either way, the accounts, content and configuration belong to you, and you pay platform, telephony and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common AI Assistant Mistakes and How to Avoid Them',
      subheading: 'These are the reasons assistants get switched off after launch, or end up in the news.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Answering from the model, not your content',
          columns: [
            'It invents a policy, price or date that sounds right, and the customer relies on it',
            'Ground every answer in approved sources. If they do not cover the question, the assistant says so and hands off',
          ],
        },
        {
          title: 'No clear way to reach a person',
          columns: [
            'Customers loop, get angry and leave. Complaints and urgent cases are missed',
            'A handoff rule for every topic it should not handle, with the conversation passed on. See [customer support automation](/solutions/customer-support-automation)',
          ],
        },
        {
          title: 'Too much access too soon',
          columns: [
            'An agent changes records or sends messages it should not, or a crafted message steers it',
            'Narrow permissions, approval for money, records and account changes, and a staged rollout',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI assistant mistakes: answering from the model instead of your content, which invents policies, avoided by grounding and handing off; no clear way to reach a person, which loses customers, avoided with handoff rules; and too much access too soon, which lets an agent change records or be steered, avoided with narrow permissions, approvals and a staged rollout.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Agents and Assistants Cost',
      content: [
        'We do not publish fixed prices, because the same request can be a single website chatbot or a set of assistants across chat, phone and the help desk. Every proposal ties the fee to concrete deliverables: the audit, the plan, the build and any ongoing support. You pay platform, telephony and AI usage costs directly to the providers, so there is no mark-up hidden in a licence fee.',
        'What moves the cost:',
        '• **Channels.** Each channel adds setup and testing. Voice adds telephony, speech recognition and call-flow design.\n• **Content readiness.** Clear, current help content is quick to connect. Scattered or contradictory documents need cleaning up before the assistant can answer reliably.\n• **Actions and integrations.** An assistant that only answers is simpler than one that books, looks up orders or updates records. Each system it touches needs access, permissions and tests.\n• **Languages and volume.** More languages mean more testing. Higher volume raises usage costs and the care needed in rollout.\n• **Regulated data.** Health, financial or personal data adds access controls, hosting choices and review.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing review and improvement.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the conversations or tasks you want to hand over, tell you what an assistant can handle well and what it should not, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Agents and Assistants',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the questions, calls or tasks you want to hand over, with a plain answer on what an assistant should and should not handle',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single assistant',
          columns: [
            'One assistant on one channel, mapped, built, tested and launched in stages, with documentation handed over',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Multi-channel programme',
          columns: [
            'Chat, voice, internal and support assistants on shared content and handoff rules, added in order of return',
            'Support, sales or operations teams handling many conversations across channels',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Use-case selection, platform choice and a scope your own team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with in-house developers',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than build an assistant that annoys your customers. We are probably not the right partner if:',
        '• **You want to remove every way to reach a person.** We always build a route to a human for complaints, urgent cases and anything outside the assistant\'s scope.\n• **You want AI to give medical, legal or financial advice, or make decisions about people, without review.** Assistants we build collect information and route it. Qualified people decide.\n• **You want cold outbound calling without consent.** We build outbound voice around consent, opt-outs and calling-hour rules, and we will not remove them.\n• **Your content is not ready and you do not want to fix it.** An assistant can only be as accurate as the material behind it.\n• **You need an AI companion, an entertainment chatbot or a general-purpose assistant.** We build business assistants with a defined job.\n• **You need a ready-made chatbot widget with nothing connected.** Many help desks and website builders include one. Our [AI customer support software page](/products/ai-customer-support) explains the packaged options.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'A Chatbot Builder, Your Help Desk\'s AI, or Working With Clickmasters',
      subheading: 'Three common routes to AI agents and assistants, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself with a chatbot builder',
          columns: [
            'Lowest cash cost. Quick for a simple website FAQ bot. Your team learns the tool',
            'Grounding, handoff, testing and review are often skipped. Actions in your systems are limited to what the builder supports',
          ],
        },
        {
          title: 'Switch on the AI in your help desk or CRM',
          columns: [
            'Already connected to your tickets and contacts. Vendor support and a familiar interface',
            'Works best inside that one product. Phone, internal knowledge and other systems may need separate tools. Pricing is often per seat or per resolution',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'One team across chat, voice, knowledge, agents and support. Vendor-neutral tool choice. Shared content and handoff rules across channels. You own the accounts and documentation',
            'An outside team needs access and time from your content and support owners. Not worth it for a small site with few questions',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related AI Services and Guides',
      content: [
        '• **Our other AI services:** [AI process automation](/services/ai-automation) for workflows, RPA, reporting and custom AI, and [data and integration services](/services/data-and-integration) for documents and connected systems.\n• **Solutions built on these assistants:** [AI agents](/solutions/ai-agents), [AI chatbots](/solutions/ai-chatbots), [AI voice agents](/solutions/ai-voice-agents) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Software and platforms:** [AI agent platforms](/products/ai-agents-platforms) and [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems).\n• **Sales and leads:** [business growth automation](/services/business-growth-automation), [AI lead generation](/services/ai-lead-generation) and [lead generation automation](/solutions/lead-generation-automation).\n• **By industry:** [all industries we work with](/industries).\n• **Guides:** [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).\n• **Everything we offer:** [all AI automation services](/services) and [how we work](/about/our-approach).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Agents and Assistants FAQs',
      items: [
        {
          title: 'What is the difference between an AI agent and an AI assistant?',
          description:
            'An AI assistant answers questions and carries out simple, defined actions when asked, such as booking a slot or looking up an order. An AI agent works towards a goal across several steps, deciding its next action itself within limits you set. Agents suit work where the path changes each time. For most customer and staff questions, an assistant is simpler, cheaper and easier to test.',
        },
        {
          title: 'AI agent vs chatbot: what is the difference?',
          description:
            'A chatbot holds a conversation: it answers questions and may take one or two simple actions. An AI agent finishes a task: it can work across several systems and may involve no conversation at all, such as turning emailed orders into draft records. If people mostly ask questions, start with a chatbot.',
        },
        {
          title: 'What is the best AI assistant for a small business?',
          description:
            'The best one covers the channel where your questions pile up. If they arrive on your website, start with a chatbot. If you miss calls, start with a voice agent. If staff keep asking each other, start with a knowledge assistant. Check first whether software you already pay for includes one.',
        },
        {
          title: 'What is the difference between a chatbot and a voice agent?',
          description:
            'They share the same foundations: a language model, your approved content and rules for when to hand over. A chatbot works in writing, on your website or in messaging apps. A voice agent works on the phone, so it also needs speech recognition, a natural voice and call-flow design, and it must follow call consent and recording rules. Many businesses use both, answering from the same content.',
        },
        {
          title: 'Will an AI assistant give customers wrong answers?',
          description:
            'Any AI can be wrong, which is why the build matters. We ground answers in your approved content, so the assistant answers from your policies rather than from what the model learned elsewhere. When the content does not cover a question, it says so and hands over. Before launch we test on real past questions, and after launch a sample of answers is checked regularly.',
        },
        {
          title: 'Can customers still reach a person?',
          description:
            'Yes, always. Each assistant has a written scope and a handoff rule for anything outside it, including complaints, urgent issues, account security and anything sensitive. The person who takes over sees the full conversation, so the customer does not repeat themselves. Customers can also ask for a person directly. We do not build assistants that block access to your team.',
        },
        {
          title: 'Do customers have to be told they are talking to AI?',
          description:
            'In many places, yes, and it is good practice everywhere. Article 50 of the EU AI Act requires AI systems that interact with people to make that clear unless it is obvious, applying from 2 August 2026. California\'s B.O.T. Act requires disclosure when a bot is used to sell or influence. Our assistants say they are AI at the start of the conversation.',
        },
        {
          title: 'Which channels can an AI assistant work on?',
          description:
            'Common channels are a website chat widget, WhatsApp, Facebook Messenger, phone calls, SMS, email, Slack and Microsoft Teams, and the help desk itself. The same assistant can serve several channels from one set of content and rules. Which channels make sense depends on where your customers or staff already ask questions, which we look at in the audit.',
        },
        {
          title: 'What does an AI assistant need from us?',
          description:
            'Three things: the content it should answer from, such as help articles, policies and product information; access to the systems it needs to act in, such as your calendar, CRM or help desk; and a person who owns it. That owner approves the scope, reviews handoffs and unanswered questions, and keeps the content current. Without an owner, accuracy drifts.',
        },
        {
          title: 'How much does an AI agent or assistant cost?',
          description:
            'Cost depends on the number of channels, how ready your content is, which systems the assistant acts in, languages, volume, regulated data, and whether you want us to run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform, telephony and AI usage fees are paid directly by you.',
        },
        {
          title: 'How long does it take to launch an AI assistant?',
          description:
            'It depends on the channels, the state of your content and how quickly we get access to your systems. A website assistant that answers from a clean help centre is much quicker than a phone agent that books into several calendars. We also launch in stages, staff first and then real traffic. The timeline is agreed in your proposal after discovery.',
        },
        {
          title: 'Is our data safe with an AI assistant?',
          description:
            'We use access controls so a knowledge assistant only shows people what they are permitted to see, keep credentials in a secrets store and give each action the narrowest permission. Where data must stay in your environment, the assistant can run there. Formal compliance such as GDPR or HIPAA is a shared responsibility that depends on your setup and is confirmed for your project.',
        },
        {
          title: 'Which AI models and platforms do you use?',
          description:
            'We are vendor-neutral and choose per project. For language we use models from OpenAI, Anthropic and Google, and open-source models where data or cost calls for it. Voice agents add telephony and speech services. Assistants connect to help desks, CRMs and calendars through their APIs, or through MCP connectors where available, which we confirm during discovery.',
        },
        {
          title: 'Who owns the assistant when the project ends?',
          description:
            'You do. The assistant runs in your accounts, and you receive the documentation, content and configuration at deployment. You pay platform, telephony and AI usage costs directly to the providers. You can keep us on for review and improvement, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With One Conversation',
      subheading:
        'Book a free automation audit. We look at the questions, calls or tasks you want to hand over, then send back what an assistant should handle, what should stay with your team, the approach we would use and a scoped proposal. If an assistant is not worth it, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
