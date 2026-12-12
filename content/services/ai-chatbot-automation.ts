// content/services/ai-chatbot-automation.ts
// Service page: /services/ai-chatbots (child of the AI Agents & Assistants pillar, /services/ai-agents-and-assistants).
// Primary keyword: "AI chatbot development services", with "custom AI chatbot development" and "RAG chatbot development".
// The bare term "AI chatbots" belongs to /solutions/ai-chatbots, "AI chatbot software" to
// /products/ai-customer-support/ai-chatbot-software, staff-facing assistants to /services/ai-knowledge-assistants and
// phone to /services/ai-voice-agents. Link, do not target. See seo-content/ai-chatbots-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-chatbots-seo/. Diagrams: scripts/content-images/pages/ai-chatbots.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// resolution-rate promises. Legal and platform facts are dated and sourced in file 06; re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-chatbots';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiChatbotAutomation: ServiceContent = {
  slug: 'ai-chatbots',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Custom AI Chatbot Development Services | Clickmasters',
  metaDescription:
    'AI chatbot development services: custom chatbots that answer from your own content, look up orders, book slots and hand over to your team with context.',
  keywords:
    'ai chatbot development services, custom ai chatbot development, ai chatbot development company, rag chatbot development, customer service chatbot development, website chatbot for business, whatsapp chatbot development, chatbot with human handoff, gpt chatbot for business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Chatbot Development Services: Custom Chatbots That Answer From Your Own Content',
      subheading:
        'AI chatbot development services design, build and run chatbots that answer customers in writing on your website and messaging apps. Clickmasters builds chatbots that answer only from your approved content, can look up orders or book appointments where you allow it, say when they do not know, and hand the conversation to a person with the full history attached.',
      stats: [
        { label: 'WHERE', value: 'Website chat, WhatsApp, Messenger and in-app' },
        { label: 'ANSWERS', value: 'From your approved content, not the open internet' },
        { label: 'HANDOFF', value: 'To your team or help desk, with the conversation' },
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
      heading: 'AI Chatbot Development Services at a Glance',
      content: [
        '• **What we do:** design, build, test and improve customer-facing chatbots, from a website support bot to an assistant that books, qualifies and looks up orders.\n• **How answers stay accurate:** the chatbot searches your approved content for each question and answers from it (retrieval-augmented generation, or RAG). If the content is silent, it says so and offers a person.\n• **Where it runs:** your website, WhatsApp, Facebook Messenger, Instagram or inside your app, connected to your help desk, CRM and calendar.\n• **What it will not do:** pretend to be human, invent prices or policies, or block anyone from reaching your team.\n• **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Chatbot Development Services Include',
      content: [
        'A modern business chatbot is not the button-menu bot of a few years ago, and it is not a general AI chatbot answering from whatever it learned online. It is a language model connected to three things you control: your approved content, the systems it may use, and rules for when it must stop and hand over. Building one well is mostly about those three things, not about the model.',
        'Our chatbot development covers six parts:',
        '• **Scope:** which questions and tasks the chatbot handles, which it hands over, and who on your team receives them.\n• **Content:** help articles, policies, product and service information, cleaned up and kept current, because the chatbot can only be as good as what it reads.\n• **Retrieval and answers:** search over your content for each question, answers written only from what is found, and links to the source page where it helps.\n• **Actions:** looking up an order, checking availability, booking a slot or creating a ticket, each with the narrowest access it needs.\n• **Handover:** a route to a person on request, on low confidence and for sensitive topics, with the conversation passed to your help desk or inbox.\n• **Testing and monitoring:** a set of real questions with agreed answers, run before launch and after every change, plus review of live conversations.',
        'For the chatbot software side, see our [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) page. For ready-made chatbot workflows by use case, see [AI chatbots](/solutions/ai-chatbots). Assistants for your own staff are covered by [AI knowledge assistants](/services/ai-knowledge-assistants), and the same ideas on the phone by [AI voice agents](/services/ai-voice-agents).',
      ],
      figure: fig(
        'chatbot-anatomy',
        'How a grounded AI chatbot answers: a customer asks in a website or messaging channel, the chatbot searches your approved content, answers only from what it finds with a link to the source, takes an allowed action such as an order lookup or booking, and hands over to a person with the full conversation when the content is silent, the topic is sensitive or the customer asks, with every conversation logged for review.',
        1117,
        'Grounded answers, narrow actions and a route to a person: the three things that make a chatbot safe to put in front of customers.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Chatbots We Build Most Often',
      subheading:
        'Most projects start with one chatbot on one channel, answering the questions your team repeats most, then add actions and channels.',
      items: [
        {
          title: 'Website Support Chatbot',
          description:
            'Answers questions about your services, policies, delivery and accounts from your help content, and passes anything else to your team.',
          icon: 'Headphones',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Lead Capture and Booking Chatbot',
          description:
            'Answers pre-sales questions, asks the few qualifying questions that matter and books a call or visit from live availability.',
          icon: 'Calendar',
          link: '/services/ai-lead-generation',
        },
        {
          title: 'WhatsApp and Messenger Chatbot',
          description:
            'The same answers and handover on the messaging apps your customers already use, within each platform\'s rules.',
          icon: 'MessageSquare',
        },
        {
          title: 'E-commerce Order Assistant',
          description:
            'Order status, delivery, returns and product questions, with lookups in your store platform for the customer\'s own order.',
          icon: 'ShoppingCart',
          link: '/products/ai-ecommerce-automation/ai-shopping-assistant',
        },
        {
          title: 'Help Desk Front Line',
          description:
            'A chatbot in front of Zendesk, Intercom, Freshdesk or similar that resolves routine questions and creates a complete ticket for the rest.',
          icon: 'Layers',
          link: '/products/ai-customer-support/ai-customer-service-automation',
        },
        {
          title: 'In-App Assistant',
          description:
            'Onboarding and how-to help inside a software product, answering from your documentation and release notes.',
          icon: 'Globe',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Support Chatbot for an Online Furniture Retailer',
      content: [
        'Take an online furniture retailer whose support team spends most of the day on the same questions: where is my order, when will it be delivered, can I change the delivery date, how do returns work. Questions arrive by website chat and WhatsApp, often in the evening, and wait until morning.',
        '1. **Scope:** the chatbot handles order status, delivery dates, returns policy, care instructions and product dimensions. Damage claims, refunds and complaints always go to a person.\n2. **Content:** the delivery and returns pages are rewritten where they contradicted each other, and product data comes from the store.\n3. **Answer:** a customer asks whether a sofa will fit through a 75 cm door. The chatbot answers from the product\'s listed dimensions and links the product page.\n4. **Look up:** for "where is my order", the chatbot asks for the order number and email, checks they match, and reports the carrier status for that order only.\n5. **Hand over:** a customer says the table arrived scratched. The chatbot says a person will handle it, asks for photos, and creates a help desk ticket with the order, photos and conversation attached.\n6. **Stay silent where unsure:** asked about a discount that does not exist, it says it has no information on that and offers a person, instead of guessing.\n7. **Review:** each week the team reviews unanswered questions and handovers, and fixes the content behind them.',
        'The support team now spends its time on damage claims and complaints, where a person matters most. Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce), [healthcare](/industries/ai-automation-for-healthcare) and [real estate](/industries/ai-automation-for-real-estate). This example is an illustration, not a client case.',
      ],
    },

    // ========== ACCURACY ==========
    {
      type: 'text',
      eyebrow: 'Accuracy',
      tone: 'paper',
      heading: 'How We Keep Chatbot Answers Accurate: RAG, Limits and Testing',
      content: [
        'The biggest risk with a customer chatbot is a confident wrong answer about your prices, policies or products. Language models produce fluent text whether or not it is true, so accuracy has to be designed in. We use five controls:',
        '• **Grounding (RAG).** For each question the chatbot searches your approved content and answers only from the passages it finds. It does not answer from the model\'s general knowledge about your business.\n• **Clean sources.** We find contradictions and outdated pages before launch. A chatbot reading two different returns policies will eventually quote the wrong one.\n• **Permission to say "I don\'t know".** When the content does not cover a question, the chatbot says so and offers a person. We treat that as a correct answer, not a failure.\n• **Limits on promises.** It cannot offer discounts, change prices or agree exceptions. Those go to a person.\n• **A test set.** Before launch we agree a list of real customer questions and the right answer to each, including awkward ones and attempts to make it go off topic. The chatbot must pass it before going live, and again after every change to content, prompts or model.',
        'A useful side effect: building a grounded chatbot shows where your own help content is thin or contradictory, which helps your human support team too.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'ink',
      heading: 'Help Desk AI, a Chatbot Builder or a Custom Build?',
      subheading: 'There are several ways to get a chatbot. We recommend the simplest one that fits, including the one you may already pay for.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'The AI agent in your help desk',
          columns: [
            'You already use a help desk such as Intercom or Zendesk and most questions are answered in your help centre. Intercom Fin is priced at $0.99 per outcome; Zendesk bills AI agents per automated resolution, with some included in each plan and extras from $1.50 (December 2026)',
            'Costs grow with every resolved conversation. Actions in other systems and channels outside the help desk can be limited. It still needs clean content and testing',
          ],
        },
        {
          title: 'A chatbot builder platform',
          columns: [
            'You want several channels and custom flows, with someone on your team to maintain them. Botpress has a free plan with 100 conversations a month and a Plus plan at $150 a month paid yearly; Voiceflow quotes business prices on request (December 2026)',
            'The platform makes building easier, not the content, testing or handover design. Your flows live in the vendor\'s product',
          ],
        },
        {
          title: 'A custom build on a language model',
          columns: [
            'Deep connections to your own systems, strict data controls, or a channel or flow no platform supports. You pay the model provider by usage. See [custom AI development](/services/custom-ai-development)',
            'More to build, host and maintain. Worth it only when a platform cannot do the job',
          ],
        },
        {
          title: 'No chatbot',
          columns: [
            'Questions are few, or a clearer FAQ page, site search or form would answer them',
            'Nothing to maintain. We will say so in the audit if this is the answer',
          ],
        },
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Do You Need an AI Chatbot? Five Questions First',
      content: [
        'A chatbot on top of thin or contradictory content gives confident wrong answers faster. We ask these questions in the audit, in this order, before recommending anything. The first one stops more chatbot projects than any other.',
        'If the work behind a question needs several steps across systems, an [AI agent](/services/ai-agent-development) may fit better than a chatbot. For how agents and fixed workflows compare, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before building an AI chatbot: if a clearer FAQ, search or form would answer most questions, fix the content first; if your help content is outdated or contradictory, clean it up first; if most questions need judgment or a refund decision, route them to people and automate only the triage; if nobody will own the chatbot after launch, name an owner first; and if your help desk already includes an AI agent, start there before a custom build.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build an AI Chatbot: Six Phases, Each With a Gate',
      content: [
        'Chatbots follow the same published process as all our work, from audit to production. Two things matter most here. Before building, we read a sample of real customer conversations and tickets, so the chatbot handles the questions people actually ask, in the words they use. And before go-live, it must pass the agreed test set, then runs on a limited share of traffic or hours with a person reviewing conversations before it handles everything.',
        'How long each phase takes depends on the state of your help content, the number of channels and actions, and access to your help desk and store systems, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI chatbot project with the gate after each: discovery (real conversations and tickets read, scope agreed), strategy and design (you approve scope, tone, actions and handover rules), development (content indexed, actions connected, test set written), testing against the agreed questions and off-topic attempts (your team signs off), supervised launch on part of the traffic (named owner, alerts on) and monitoring of wrong answers, handovers and content gaps.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Chatbot',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We read real conversations and tickets, group the questions, and check your help content and the systems the chatbot would need',
            'Agreement on the first scope and channel, and on what stays with people',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define scope, tone, actions, handover rules and the content to fix, and choose the platform with you',
            'You approve the design in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We prepare and index the content, write the instructions, connect actions with limited access, and write the test set',
            'A working chatbot in a test environment',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'The chatbot answers the test set, including awkward questions, missing information and attempts to make it break its rules',
            'Your team signs off on answers and handovers',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live on one channel and part of the traffic first, with a person reviewing conversations, then fully. Documentation handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review wrong answers, handovers and unanswered questions, fix content and re-run the test set. Scope and terms are agreed per project',
            'Regular review and the next scope or channel',
          ],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Chatbot Risk, Disclosure and Data Protection',
      content: [
        'A chatbot speaks for your business in writing, at any hour, to anyone who opens it. Its answers can be screenshotted, quoted back to you and tested by people trying to make it misbehave. These are the risks and rules that shape a sensible build:',
        '• **You are responsible for what it says.** In Moffatt v. Air Canada (2024 BCCRT 149, decided 14 February 2024), a Canadian tribunal ordered the airline to pay a passenger CA$812.02 after its website chatbot described a bereavement fare policy wrongly. It rejected the idea that the chatbot was responsible for its own actions: "It makes no difference whether the information comes from a static page or a chatbot."\n• **Confident wrong answers happen.** In March 2024 The Markup reported that New York City\'s MyCity chatbot told business owners they could take a cut of workers\' tips. In April 2025 Fortune reported that a support bot at the software company Cursor told a user about a login policy that did not exist. Both are why our chatbots answer only from approved content and say when they do not know.\n• **People will try to manipulate it.** In December 2023 a user instructed a car dealer\'s chatbot to end every reply with "that\'s a legally binding offer", then got it to agree to a $1 SUV. No sale took place, but the screenshots spread. The OWASP Top 10 for LLM Applications 2026, published 3 August 2026, ranks prompt injection first (LLM01), followed by sensitive information disclosure (LLM02), and lists misinformation as LLM07. Our chatbots cannot change prices or terms, treat every message as untrusted and see only the data their task needs.\n• **Saying it is AI.** Article 50(1) of the EU AI Act, applying since 2 August 2026, requires that people are told they are interacting with an AI system unless that is obvious. California (Business and Professions Code section 17941) and Maine (10 M.R.S. section 1500-DD) prohibit using a bot to mislead people into thinking they are dealing with a human in commercial settings, and California\'s AB 1609, signed in September 2026, adds rules for customer service chatbots from 1 January 2027, including access to a live agent. Our chatbots say they are AI at the start and always offer a person.\n• **WhatsApp rules.** Meta\'s terms for the WhatsApp Business Platform, in force for existing users since 15 January 2026, bar providers whose main offering is a general AI assistant, while businesses can still use AI as part of their own customer service. Free-form replies are allowed within 24 hours of the customer\'s last message, and only approved templates after that. Meta charges per message and, since 1 October 2026, charges for service messages beyond 1,000 a month per number.\n• **Your data and model training.** OpenAI states that data sent to its API has not been used to train its models by default since 1 March 2023, and Anthropic\'s commercial terms say it may not train models on customer content from its services. Both keep API data for up to 30 days by default, with shorter retention available by agreement. We check the current terms for your project and keep personal data out of prompts where possible.\n• **Accessibility.** A chat widget is part of your website. WCAG 2.2 criteria such as keyboard access, visible focus and announcing new messages to screen readers (4.1.3 Status Messages) apply to it, and the European Accessibility Act has covered e-commerce and consumer banking services in the EU since 28 June 2025, with an exemption for microenterprises.',
        'Legal and platform details above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance with GDPR, HIPAA or accessibility law is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice. Your legal or compliance lead should review disclosure wording, data agreements and any chatbot that handles regulated data.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Your Chatbot Is Working',
      content: [
        'Your products, prices and policies change, and customers find new ways to ask. A chatbot nobody reviews drifts out of date. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Resolved, confirmed:** conversations the customer confirmed were answered, not just those that ended without a handover. A customer who gives up is not a resolution.\n• **Wrong answers:** found in reviewed conversations and test-set runs. Each one traces to missing content, a confusing page or an instruction to fix.\n• **Handovers and why:** how often the chatbot passed a conversation to a person, the reasons, and how fast a person picked it up.\n• **Unanswered questions:** what customers asked that the content does not cover. This is your list of help pages to write.\n• **Customer feedback:** ratings and comments after conversations, read alongside the transcripts.\n• **Cost per conversation:** model and platform usage, so a change in volume or model does not surprise you.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. The content, instructions, test set and logs belong to you, and you pay platform and AI providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common AI Chatbot Mistakes and How to Avoid Them',
      subheading: 'These are the reasons chatbots get switched off, or quietly ignored by customers.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Answering beyond your content',
          columns: [
            'It invents a policy, price or discount that sounds right, and the customer holds you to it',
            'Answer only from approved content, say "I don\'t know" when it is silent, and keep promises with people',
          ],
        },
        {
          title: 'No easy way to a person',
          columns: [
            'Customers loop through the same answers, get angry and leave or complain in public',
            'A person on request, on low confidence and for sensitive topics, with the conversation passed on',
          ],
        },
        {
          title: 'Launched and left',
          columns: [
            'Content changes, the chatbot keeps quoting last year\'s prices, and nobody notices for weeks',
            'A named owner, weekly review of wrong answers and gaps, and the test set re-run after every change',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI chatbot mistakes: answering beyond your content, avoided by answering only from approved content and saying when it does not know; no easy way to a person, avoided by handing over on request, on low confidence and for sensitive topics with the conversation attached; and launched and left, avoided by a named owner, weekly review and re-running the test set after every change.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Chatbot Development Costs',
      content: [
        'We do not publish fixed prices, because one project is a support chatbot on a single website and another is an assistant across three channels with order lookups and bookings. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform, messaging and AI usage are paid by you directly to each provider, so there is no mark-up hidden in a per-message fee.',
        'What moves the cost:',
        '• **State of your content.** Clean, current help pages are quick to use; scattered or contradictory ones need work first.\n• **Actions.** Each lookup or booking needs a connection, access rules and tests. Answer-only chatbots are simpler.\n• **Channels.** Each extra channel, such as WhatsApp, adds set-up, platform rules and testing.\n• **Languages.** Each language needs its own test questions and review.\n• **Platform or custom.** Configuring your help desk\'s AI costs less than a custom build, but limits what it can do.\n• **Regulated data.** Health, financial or children\'s data adds privacy design, contracts and review.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the questions your team answers, your help content and your systems, tell you whether a chatbot is worth it and which route fits, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Chatbots',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your questions, help content and systems, with a plain answer on chatbot, better content or neither',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single-channel pilot',
          columns: [
            'One chatbot on one channel for an agreed set of questions, tested and launched under supervision',
            'Businesses that want proof before adding actions and channels',
          ],
        },
        {
          title: 'Full chatbot build',
          columns: [
            'Answers, actions, several channels and help desk handover, with the test set and documentation',
            'Teams with high question volume across channels',
          ],
        },
        {
          title: 'Fix an existing chatbot',
          columns: [
            'Review of a chatbot that gives wrong answers or frustrates customers, with content, instruction and handover fixes',
            'Chatbots that were launched but never trusted',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Scope, platform choice, content plan and test set your own team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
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
        'We would rather say no early than build a chatbot your customers will dislike. We are probably not the right partner if:',
        '• **You want to remove every way to reach a person.** We always build a route to a human.\n• **You want the chatbot to pass as a person.** Our chatbots say they are AI.\n• **You want a general-purpose AI companion or open chat.** We build business chatbots with a defined scope.\n• **You want medical, legal or financial advice given without review.** The chatbot can share approved information and route people; professionals advise.\n• **Your questions are few and simple.** A clearer FAQ page or a form will serve customers better and cost less.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Build It Yourself, Hire a Freelancer, or Work With Clickmasters',
      subheading: 'Three common routes to a working chatbot, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself in a chatbot builder',
          columns: [
            'Lowest cash cost. Templates and a visual editor make a first version quick',
            'Testing, content clean-up, handover and ongoing review are easy to skip, and that is where most chatbots fail',
          ],
        },
        {
          title: 'Hire a freelance developer',
          columns: [
            'Quick to start for a single, well-defined chatbot',
            'Test sets, monitoring and fixes after launch are often outside the engagement',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Scope and content first, grounded answers, a test set, handover to your team and monitoring, in accounts you own',
            'Costs more up front than a template. Needs time from someone who knows your customers\' questions',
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
        '• **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI voice agents](/services/ai-voice-agents), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI agent development](/services/ai-agent-development) and [customer support automation](/solutions/customer-support-automation).\n• **Growth:** [AI lead generation services](/services/ai-lead-generation) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Software:** [AI chatbot software](/products/ai-customer-support/ai-chatbot-software), [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation), [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) and [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant).\n• **Ready-made workflows:** [AI chatbots](/solutions/ai-chatbots).\n• **Proof and guides:** [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Chatbot Development Services FAQs',
      items: [
        {
          title: 'What do AI chatbot development services include?',
          description:
            'They cover deciding what the chatbot should handle, preparing your content, building answers from that content, connecting actions such as order lookups or bookings, setting up handover to your team, testing against real questions, a supervised launch and review afterwards. We build on your website, messaging apps or help desk, in accounts you own.',
        },
        {
          title: 'How do you stop the chatbot giving wrong answers?',
          description:
            'It answers only from your approved content, which it searches for each question, and says when that content does not cover something. It cannot offer discounts or change policies. Before launch it must pass a set of real questions with agreed answers, and that test runs again after every change. People review live conversations too.',
        },
        {
          title: 'What is a RAG chatbot?',
          description:
            'RAG stands for retrieval-augmented generation. For each question, the chatbot first retrieves the relevant passages from your own content, such as help articles and policies, and then writes its answer from them. That keeps answers tied to your business instead of the model\'s general knowledge, and lets the chatbot link to its source.',
        },
        {
          title: 'Can customers still reach a person?',
          description:
            'Always. The chatbot hands over when a customer asks, when it is not confident, and for topics you choose, such as complaints or refunds. The conversation goes to your help desk or inbox with the history attached, so the customer does not repeat themselves. Outside working hours it says when someone will reply.',
        },
        {
          title: 'Will customers know they are talking to a chatbot?',
          description:
            'Yes. Our chatbots say they are AI at the start of the conversation. Disclosure is required in some places, such as under the EU AI Act for systems that interact with people and in California for bots used to sell, and customers trust a chatbot more when they know what it is.',
        },
        {
          title: 'Which platforms and tools do you build on?',
          description:
            'We choose by fit. If your help desk, such as Zendesk or Intercom, already includes an AI agent, we often start there. Otherwise we use chatbot platforms or build on language models from providers such as OpenAI or Anthropic, connected to your help desk, CRM, calendar and store. Platform and usage fees are paid by you directly.',
        },
        {
          title: 'Can the chatbot work on WhatsApp?',
          description:
            'Yes, through the WhatsApp Business Platform, as part of your own customer service. Meta\'s rules allow free-form replies within 24 hours of the customer\'s last message and approved templates after that, charge per message, and bar general-purpose AI assistants as the main offering. We design WhatsApp chatbots around these rules and check them at the start of each project.',
        },
        {
          title: 'Is our data used to train AI models?',
          description:
            'Not by default on the business APIs we use. OpenAI and Anthropic both state that they do not train on API customer data unless you opt in, and both keep it for up to 30 days by default, as of December 2026. We check the current terms for your project, send the chatbot only the content it needs, and keep personal data out of prompts where possible.',
        },
        {
          title: 'How much does AI chatbot development cost?',
          description:
            'Cost depends on the state of your content, the actions the chatbot takes, the number of channels and languages, whether we configure a platform or build custom, and any regulated data. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and usage fees are paid by you.',
        },
        {
          title: 'How long does it take to build a chatbot?',
          description:
            'It depends mostly on your content and the actions involved. An answer-only chatbot on clean help pages is much quicker than one that looks up orders across several channels. We test against real questions and launch on part of the traffic first, with a person reviewing conversations. The timeline is agreed in your proposal.',
        },
        {
          title: 'What is the difference between a chatbot and an AI agent?',
          description:
            'A chatbot mainly answers questions and may take one or two simple actions, such as a booking. An AI agent carries out multi-step work across systems, such as checking an order, issuing a return label and updating the CRM. Many projects start as a chatbot and add agent steps once the answers are trusted.',
        },
        {
          title: 'Will a chatbot replace our support team?',
          description:
            'No. It takes the repeated questions, so your team spends time on complaints, judgment calls and customers who need a person. The team also owns the content the chatbot answers from, and reviews its conversations. We design scope and handover rules with the people who answer customers today.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Questions Your Team Answers Every Day',
      subheading:
        'Book a free automation audit. We look at the questions customers ask, your help content and the systems behind them, then send back whether a chatbot is worth it, which route fits, what it should and should not handle, and a scoped proposal. If a better FAQ page would do the job, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
