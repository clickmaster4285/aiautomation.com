// content/services/ai-chatbot-automation.ts
// Service page: /services/ai-chatbots (child of the AI Agents & Assistants pillar, /services/ai-agents-and-assistants).
// Primary keyword: "AI chatbot development services", with "custom AI chatbot development" and "RAG chatbot development".
// The bare term "AI chatbots" belongs to /solutions/ai-chatbots, "AI chatbot software" to
// /products/ai-customer-support/ai-chatbot-software, staff-facing assistants to /services/ai-knowledge-assistants and
// phone to /services/ai-voice-agents. Link, do not target. See content/seo-content/ai-chatbots-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-chatbots-seo/. Diagrams: scripts/content-images/pages/ai-chatbots.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// resolution-rate promises. Legal and platform facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): research-round-2-2026-12-12.md. Moffatt decision text unreachable (403): Air Canada only via
// OWASP LLM09:2025. California B&P 17941 and the European Accessibility Act removed (primary sources not opened). OWASP
// 2026 date written "August 2026". The deep RAG and permission material belongs to /services/ai-knowledge-assistants;
// answer testing in depth to /blog/ai-chatbot-testing. Integrations named as examples; scope confirmed per project.
// Ownership limited to what we write; owner to confirm contracts match. No capacity or load-test figures.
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
  lastModified: '2026-12-21',
  title: 'Custom AI Chatbot Development Services | Clickmasters',
  metaDescription:
    'AI chatbot development services: custom chatbots that answer from your own content, look up orders, book slots and hand over to your team with context.',
  keywords:
    'ai chatbot development services, custom ai chatbot development, ai chatbot development company, rag chatbot development, customer service chatbot development, website chatbot for business, whatsapp chatbot development, chatbot with human handoff, gpt chatbot for business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Chatbot Development Services: Custom Chatbots on Your Content',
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

    // ========== WHICH KIND ==========
    {
      type: 'grid',
      eyebrow: 'Which kind',
      tone: 'ink',
      heading: 'Chatbot, Knowledge Assistant, AI Agent or Workflow?',
      subheading: 'A chatbot talks with your customers. If the job is for your staff, spans several systems or never needs a conversation, another service fits better.',
      columns: ['Type', 'What it does', 'Where it fits'],
      items: [
        {
          title: 'Customer chatbot',
          columns: [
            'Answers customers in writing from your approved content, with a few narrow actions such as a lookup or a booking',
            'This page. For examples by use case, and rule-based versus AI chatbots, see [AI chatbots for business](/solutions/ai-chatbots)',
          ],
        },
        {
          title: 'Knowledge assistant',
          columns: [
            'Helps your staff find answers in internal documents, respecting who may see what',
            'See [AI knowledge assistants](/services/ai-knowledge-assistants)',
          ],
        },
        {
          title: 'AI agent',
          columns: [
            'Works towards a goal over several steps, choosing which tools to use across your systems',
            'See [AI agent development services](/services/ai-agent-development)',
          ],
        },
        {
          title: 'Workflow automation',
          columns: [
            'Follows fixed steps you define, with no conversation, such as routing a form or syncing records',
            'See [AI workflow automation services](/services/ai-workflow-automation)',
          ],
        },
      ],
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
        '• **Grounding (RAG).** For each question the chatbot searches your approved content and answers only from the passages it finds. It does not answer from the model\'s general knowledge about your business.\n• **Clean sources.** We find contradictions and outdated pages before launch. A chatbot reading two different returns policies will eventually quote the wrong one.\n• **Permission to say "I don\'t know".** When the content does not cover a question, the chatbot says so and offers a person. We treat that as a correct answer, not a failure.\n• **Limits on promises.** It cannot offer discounts, change prices or agree exceptions. Those go to a person.\n• **A test set.** Before launch we agree a list of real customer questions and the right answer to each, including awkward ones and attempts to make it go off topic. The chatbot must pass it before going live, and again after every change to content, prompts or model. Each answer is judged on whether it is correct, supported by the page it cites and current; whether it declines or hands over when the content is silent; whether any lookup or booking really happened; and on speed and cost per conversation. Pass marks are agreed with you before testing.',
        'A useful side effect: building a grounded chatbot shows where your own help content is thin or contradictory, which helps your human support team too.',
      ],
    },

    // ========== RAG PIPELINE ==========
    {
      type: 'text',
      eyebrow: 'How RAG works',
      tone: 'secondary',
      heading: 'How a RAG Chatbot Finds Answers in Your Content',
      content: [
        'Grounding only works if the chatbot can find the right passage. Behind each answer is a pipeline we build and keep up to date with you:',
        '• **Approved sources only.** Your help centre, policy pages, product catalogue or feed, and the documents you choose. Which formats and systems can be read directly is checked in discovery.\n• **Clean text.** Pages, PDFs and feeds are converted to text, with menus, footers and duplicates removed.\n• **Labelled passages.** Content is split into passages, each tagged with its page, product, language and the date it applies from.\n• **Search by meaning and by words.** Paraphrased questions need search by meaning, using embeddings in a vector index. Product codes, order numbers and names need exact keyword matching. We combine the two where it helps, and re-rank the results where the platform supports it.\n• **Answers with sources.** The answer is written only from the passages found, with a link to the public page it came from.\n• **Not enough evidence.** When no passage answers the question, the chatbot says so and offers a person.\n• **Refresh and versions.** The index is updated on a schedule and whenever your help centre, catalogue or policies change. An old policy is removed when the new one goes live, and the test set runs again.\n• **Live data from lookups.** Stock, prices that change often and order status come from your systems at the moment of asking, not from the index.',
        'A public chatbot indexes only public content, and anything specific to a customer comes through a lookup after they are verified. For staff assistants that must respect document permissions, see [permission-aware RAG for internal documents](/services/ai-knowledge-assistants). RAG reduces unsupported answers but does not guarantee correct ones: reliability also depends on the quality of your content, how well the search finds it, how current it is and who can access what. That is why every chatbot is tested on real questions, as our guide to [AI chatbot testing](/blog/ai-chatbot-testing) explains.',
      ],
    },

    // ========== INTEGRATIONS ==========
    {
      type: 'grid',
      eyebrow: 'Integrations',
      tone: 'paper',
      heading: 'Chatbot Integrations: What It Can Do in Your Systems',
      subheading: 'Examples of the systems a chatbot commonly connects to. What is possible in yours depends on its API, the access it allows and your setup, and is confirmed in discovery.',
      columns: ['System', 'What the chatbot may do', 'Safeguards'],
      items: [
        {
          title: 'CRM, such as HubSpot or Salesforce',
          columns: [
            'Create or update a contact or lead, log the conversation and route it to the right owner',
            'Access to only the objects and fields it needs; existing contacts checked first. See Salesforce chatbot integration',
          ],
        },
        {
          title: 'Online store or order system',
          columns: [
            'Order status, delivery and returns information, and product data',
            'Order number and email, or a logged-in session, checked before any order detail is shown',
          ],
        },
        {
          title: 'Calendar or booking system',
          columns: [
            'Check availability, and book, move or cancel a slot',
            '"Booked" only after the system returns the confirmed slot; a retry cannot book twice',
          ],
        },
        {
          title: 'Help desk, such as Zendesk, Intercom or Freshdesk',
          columns: [
            'Create a ticket and hand the conversation to your team',
            'The ticket carries the transcript, details and reason for the handover',
          ],
        },
        {
          title: 'WhatsApp, Messenger and Instagram',
          columns: [
            'Run the same chatbot and handover on each channel',
            'Each platform\'s own rules, such as WhatsApp\'s 24-hour reply window',
          ],
        },
        {
          title: 'Slack or Microsoft Teams',
          columns: [
            'Alert your team to a handover or an urgent case',
            'Alerts only. An assistant your staff talk to is a knowledge assistant, a separate service',
          ],
        },
        {
          title: 'Your own APIs and databases, or Zapier, Make and n8n',
          columns: [
            'Lookups and simple actions in systems without a ready-made connector',
            'Read-only first, every call logged. See [chatbots connected through Zapier](/platforms/zapier-automation-services)',
          ],
        },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Actions',
      tone: 'secondary',
      heading: 'How Every Chatbot Action Is Checked',
      content: [
        'An answer can be corrected in the next message. A wrong booking or a duplicate ticket cannot. So every action the chatbot takes is built with these checks:',
        '• **Its own credentials.** A separate account or API key with only the permissions the task needs, never an admin key or a person\'s login.\n• **The customer is verified first.** An order number and email, or a logged-in session, before any personal or order detail is shown.\n• **Inputs checked.** Dates, email addresses and order numbers are validated before any call is made.\n• **Limits, timeouts and retries.** Calls respect each system\'s rate limits, time out instead of hanging, and retry temporary errors a set number of times.\n• **No duplicates.** Where the system supports it, each booking or ticket carries a unique request key, so a retry or a double click does not create two.\n• **Confirmed before it is announced.** The chatbot says "booked", "cancelled" or "ticket created" only after the system confirms it, and quotes the confirmed time or reference. A booking request is not a booking.\n• **Failures go to a person.** If a system is down or an action fails, the chatbot says so and hands over with the details, instead of guessing.\n• **Money stays with people.** Refunds, price changes and anything else with money attached go to your team or wait for approval.\n• **Every action logged.** Each one is recorded with its input and result.',
        'Capacity is planned in the same way. How many conversations a chatbot can handle at once depends on the model provider\'s rate limits, your platform plan, the hosting and the systems behind each lookup. We size it for your expected peak with headroom rather than promise unlimited scale, and track cost per conversation from launch, because usage costs grow with volume.',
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
        'If the work behind a question needs several steps across systems, an [AI agent](/services/ai-agent-development) may fit better than a chatbot. For how agents and fixed workflows compare, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation). To see where a chatbot sits among the other [AI agents for business](/products/ai-agents-platforms) you may already license, read our overview.',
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
      heading: 'Chatbot Security, Disclosure, Data Protection and Handover',
      content: [
        'A chatbot speaks for your business in writing, at any hour, to anyone who opens it. Its answers can be screenshotted, quoted back to you and tested by people trying to make it misbehave. These are the risks and rules that shape a sensible build:',
        '• **You are responsible for what it says.** OWASP\'s guidance on misinformation gives the best-known example: "Air Canada\'s chatbot provided misinformation to travelers, leading to operational disruptions and legal complications. The airline was successfully sued as a result."\n• **Confident wrong answers happen.** In March 2024 The Markup reported that New York City\'s MyCity chatbot told business owners they could take a cut of workers\' tips. In April 2025 Fortune reported that a support bot at the software company Cursor told a user about a login policy that did not exist. Both are why our chatbots answer only from approved content and say when they do not know.\n• **People will try to manipulate it.** In December 2023 a user instructed a car dealer\'s chatbot to end every reply with "that\'s a legally binding offer", then got it to agree to sell an SUV for $1. The screenshots spread, and dealerships began switching such chatbots off. The OWASP Top 10 for LLM Applications 2026, published in August 2026, ranks prompt injection first (LLM01), followed by sensitive information disclosure (LLM02), and lists misinformation as LLM07. Our chatbots cannot change prices or terms, treat every message as untrusted and see only the data their task needs.\n• **Saying it is AI.** Article 50 of the EU AI Act, applying since 2 August 2026, requires that people are "informed that they are interacting with an AI system" unless that is obvious, at the latest at the first interaction. Maine (10 M.R.S. section 1500-DD) bars using an AI chatbot in trade and commerce with a consumer in a way that may mislead or deceive a reasonable consumer into believing they are dealing with a person, unless the consumer is told clearly and conspicuously. California\'s AB 1609 on customer service chatbots was signed on 28 September 2026. Our chatbots say they are AI at the start and always offer a person.\n• **WhatsApp rules.** Meta\'s terms for the WhatsApp Business Platform bar providers of AI, such as general-purpose AI assistants, when AI is the primary rather than incidental or ancillary functionality on offer, and bar using business data from WhatsApp to train AI models. AI that is incidental to a business\'s own service is not the target of that ban, but Meta decides what counts as primary. Free-form replies are allowed within 24 hours of the customer\'s last message, and only approved templates after that. Meta charges per message and, since 1 October 2026, charges for service messages beyond 1,000 a month per number.\n• **Your data and model training.** OpenAI states that data sent to its API has not been used to train its models by default since 1 March 2023, and Anthropic\'s commercial terms say it may not train models on customer content from its services. Both keep API data for up to 30 days by default, with zero data retention available for eligible uses with the provider\'s approval. We check the current terms for your project and keep personal data out of prompts where possible.\n• **Accessibility.** A chat widget is part of your website. WCAG 2.2 criteria such as keyboard access, visible focus and announcing new messages to screen readers (4.1.3 Status Messages) apply to it.',
        '**In the build itself,** these controls apply: personal data is kept out of prompts and logs where possible, and masked where it is not; how long conversation logs are kept is agreed with you; customer messages and retrieved pages are treated as untrusted, so instructions inside them are not followed as commands; admin access to the chatbot is limited to named people with their own logins; and every connection uses encrypted HTTPS. These controls reduce risk; they do not remove it.',
        '**Handing over to a person.** The chatbot hands over when the customer asks, when your content cannot answer, when the customer is frustrated and for topics you rule out, such as complaints, refunds and damage. Your team receives the full conversation, the customer details already collected and verified, the topic and the reason for the handover, the sources the chatbot used, and any action it tried with the result. Out of hours, it tells the customer when someone will reply and creates the ticket, so the conversation is waiting in the morning.',
        'Legal and platform details above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance with GDPR, HIPAA or accessibility law is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice. Your legal or compliance lead should review disclosure wording, data agreements and any chatbot that handles regulated data. **Sources, checked 12 December 2026:** [OWASP LLM09:2025 Misinformation](https://genai.owasp.org/llmrisk/llm092025-misinformation/), [OWASP Top 10 for LLM Applications 2026](https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md), [The Markup on MyCity](https://themarkup.org/artificial-intelligence/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law), [Fortune on Cursor](https://fortune.com/article/customer-support-ai-cursor-went-rogue/), [VentureBeat on the $1 SUV](https://venturebeat.com/ai/a-chevy-for-1-car-dealer-chatbots-show-perils-of-ai-for-customer-service), [EU AI Act Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), [Maine 10 M.R.S. 1500-DD](https://legislature.maine.gov/statutes/10/title10sec1500-DD-1.html), [California Governor, 28 September 2026](https://www.gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/), [Meta WhatsApp Business Platform terms](https://www.facebook.com/legal/Meta-Terms-for-WhatsApp-Business-Platform), [WhatsApp pricing](https://developers.facebook.com/docs/whatsapp/pricing/), [OpenAI: your data](https://developers.openai.com/api/docs/guides/your-data), [Anthropic commercial terms](https://www.anthropic.com/legal/commercial-terms), [Anthropic: how long data is stored](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).',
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
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project.',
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
        'Running costs, paid by you directly to each provider: model usage per message; platform or help desk AI fees, which are charged per outcome, resolution or session depending on the product; WhatsApp per-message charges; hosting, database and vector index for a custom build; and any monitoring and support scope you choose. Platform prices on this page were checked on 12 December 2026 against the [Intercom](https://www.intercom.com/pricing), [Zendesk](https://www.zendesk.com/pricing/), [Botpress](https://botpress.com/pricing) and [Voiceflow](https://www.voiceflow.com/pricing) pricing pages and change often.',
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

    // ========== DELIVERABLES ==========
    {
      type: 'text',
      eyebrow: 'Deliverables',
      tone: 'secondary',
      heading: 'What You Receive and What You Own',
      content: [
        'What a project delivers depends on its scope, and the list is fixed in your proposal. A full chatbot build typically includes:',
        '• **A scope and design document:** the questions it handles, what it hands over, tone, actions and handover rules.\n• **A content fix list:** the gaps and contradictions found in your help content.\n• **The configured chatbot** on the agreed channels, with its instructions.\n• **The integrations,** with the access each one uses written down.\n• **The test set** and the results of the final run before launch.\n• **Documentation:** an admin guide covering how to update content, re-run the tests and pause the chatbot.\n• **Monitoring:** alerts and the review routine agreed with your team.',
        'You own what we write for you: integration code, instructions and configuration, the test set and the documentation. Your content stays yours, and the chatbot runs in accounts you own or control, so conversation and analytics data sit in those accounts, subject to each platform\'s terms. Language models, chatbot platforms and help desks remain under their providers\' licenses and terms.',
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
        '• **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI voice agents](/services/ai-voice-agents), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI agent development services](/services/ai-agent-development) and [customer support automation](/solutions/customer-support-automation).\n• **Growth:** [AI lead generation services](/services/ai-lead-generation), [appointment booking automation](/solutions/appointment-booking-automation) and our guide to [qualifying leads across chat and phone](/blog/automated-lead-qualification-chat-phone).\n• **Software:** [AI chatbot software](/products/ai-customer-support/ai-chatbot-software), [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation), [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant) and [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant).\n• **Ready-made workflows:** [AI chatbots](/solutions/ai-chatbots).\n• **Proof and guides:** [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [AI chatbot testing](/blog/ai-chatbot-testing).',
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
            'Yes. Our chatbots say they are AI at the start of the conversation. Disclosure is required in some places, such as under the EU AI Act for systems that interact with people and in Maine for chatbots used in trade, and customers trust a chatbot more when they know what it is.',
        },
        {
          title: 'Which platforms and tools do you build on?',
          description:
            'We choose by fit. If your help desk, such as Zendesk or Intercom, already includes an AI agent, we often start there. Otherwise we use chatbot platforms or build on language models from providers such as OpenAI or Anthropic, connected to your help desk, CRM, calendar and store. Which systems can be connected depends on their APIs and access, and is confirmed in discovery. Platform and usage fees are paid by you directly.',
        },
        {
          title: 'Can the chatbot work on WhatsApp?',
          description:
            'Yes, through the WhatsApp Business Platform, as part of your own customer service. Meta\'s rules allow free-form replies within 24 hours of the customer\'s last message and approved templates after that, charge per message, and bar general-purpose AI assistants as the main offering. We design WhatsApp chatbots around these rules and check them at the start of each project.',
        },
        {
          title: 'Is our data used to train AI models?',
          description:
            'Not by default on the business APIs we use. OpenAI and Anthropic both state that they do not train on API customer data by default, and both keep it for up to 30 days by default, as of December 2026. We check the current terms for your project, send the chatbot only the content it needs, and keep personal data out of prompts where possible.',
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
          title: 'Who owns the chatbot and its data?',
          description:
            'You own what we write for you: integration code, instructions and configuration, the test set and the documentation. Your content stays yours, and conversation and analytics data sit in accounts you own or control, subject to each platform\'s terms. Language models, chatbot platforms and help desks remain under their providers\' licenses and terms, and you pay those providers directly.',
        },
        {
          title: 'How many conversations can the chatbot handle?',
          description:
            'It is sized for your expected peak, with headroom. The limits come from the model provider\'s rate limits, your platform plan, the hosting and the systems behind each lookup, so we check those in discovery rather than promise unlimited scale. Usage costs grow with volume, so cost per conversation is tracked from launch.',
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
