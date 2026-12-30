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
// 29 Dec 2026: page shortened and proof added. The search figures are real output of public/downloads/chatbot-search-test.mjs.txt
// (if it changes, run it again and update them here and in the FAQ). "At a glance", RAG pipeline, phase gates, deliverables,
// "Not a fit" and the related links were merged into other sections; risk text cut to what a buyer needs, each source linked where
// it is used. Sources re-read on 29 Dec 2026 (WCAG 2.2 refuses scripts; it stands from 12 Dec). Zendesk's $1.50 extra-resolution
// price and Voiceflow pricing removed: no longer shown on their pages.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
  title: 'Custom AI Chatbot Development Services | Clickmasters',
  metaDescription:
    'AI chatbot development services: custom chatbots that answer from your own content, look up orders, book slots and hand over to your team with context.',
  keywords:
    'ai chatbot development services, custom ai chatbot development, ai chatbot development company, rag chatbot development, customer service chatbot development, website chatbot for business, whatsapp chatbot development, chatbot with human handoff, gpt chatbot for business, custom ai chatbot for business, ai chatbot with custom knowledge base',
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

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Chatbot Development Services Include',
      content: [
        'A good custom AI chatbot for business is a language model connected to three things you control: your approved content, the systems it may use, and rules for when it must stop and hand over. Building one well is mostly about those three things, not about the model. Our work covers:',
        '• **Scope:** which questions it handles, which it hands over, and who on your team receives them.\n• **Content:** a custom knowledge base of help articles, policies and product information, cleaned up and kept current.\n• **Answers:** a search of your content for each question, and a reply written only from what is found.\n• **Actions:** looking up an order, booking a slot or creating a ticket, with the narrowest access that works.\n• **Handover:** a route to a person, with the conversation passed on.\n• **Testing and review:** real questions with agreed answers, run before launch and after every change.',
        'It is one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. For the software side, see [AI chatbot software](/products/ai-customer-support/ai-chatbot-software).',
      ],
      figure: fig(
        'chatbot-anatomy',
        'How a grounded AI chatbot answers: a customer asks in a website or messaging channel, the chatbot searches your approved content, answers only from what it finds with a link to the source, takes an allowed action such as an order lookup or booking, and hands over to a person with the full conversation when the content is silent, the topic is sensitive or the customer asks, with every conversation logged for review.',
        1117,
        'Grounded answers, narrow actions and a route to a person: the three things that make a chatbot safe to put in front of customers.'
      ),
    },

    // ========== SEARCH TEST ==========
    // Real output of public/downloads/chatbot-search-test.mjs.txt (29 Dec 2026, Node 24), two identical runs. Words = BM25 without a stop-word
    // list. With one: words 19, both 35 of 60, everyday 25, codes 10; the conclusion is the same. Cut-off row = 0.4. Old pages = by meaning.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Does a Chatbot Find the Right Page Before It Answers? We Tested It',
      subheading:
        'A chatbot that answers from your content has to search it first. If the search picks the wrong page, the answer is wrong too. We ran 80 customer questions against 40 help passages from a made-up furniture shop.',
      columns: ['What we checked', 'Result', 'What it means for you'],
      items: [
        {
          title: 'Was the right passage found first?',
          columns: [
            'Search by meaning: **40 of 60.** Search by matching words: 17 of 60',
            'Adding your help pages is not enough. Someone has to test real questions',
          ],
        },
        {
          title: 'Was it in the top three?',
          columns: [
            'By meaning: **53 of 60.** By words: 31 of 60',
            'A chatbot should read several passages, not only the first',
          ],
        },
        {
          title: 'Does combining both searches help?',
          columns: [
            'For product codes, yes: 9 of 10 against 7. For everyday questions, no: **22 of 50 against 33**',
            'The usual advice does not suit all content, so compare set-ups on yours',
          ],
        },
        {
          title: '20 questions the pages do not answer',
          columns: [
            'The search returned something to read **all 20 times**',
            '"I don\'t know" does not happen by itself. It has to be built and tested',
          ],
        },
        {
          title: 'Refusing weak matches',
          columns: [
            'A strict cut-off stopped 14 of those 20, but also **refused 24 of 60 good questions**',
            'A score alone cannot decide. The chatbot must also check that the passage answers the question',
          ],
        },
        {
          title: 'Ten old pages left online',
          columns: [
            'The old version ranked above the current one for **10 of 20 questions**',
            'Remove outdated pages before launch',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'We wrote the pages and questions and used one small open search model. It tests the search, not the written replies',
            '[Download the test](/downloads/chatbot-search-test.mjs.txt) (a short script; needs Node)',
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
            'Onboarding and how-to help inside a software product, answering from your documentation and release notes. See [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant).',
          icon: 'Globe',
        },
      ],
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
            'Follows fixed steps you define, with no conversation, such as routing a form or syncing records. For phone calls, see [AI voice agents](/services/ai-voice-agents)',
            'See [AI workflow automation services](/services/ai-workflow-automation)',
          ],
        },
      ],
    },

    // ========== ACCURACY ==========
    {
      type: 'text',
      eyebrow: 'Accuracy',
      tone: 'paper',
      heading: 'How We Keep Chatbot Answers Accurate: RAG, Limits and Testing',
      content: [
        'Language models write fluent text whether or not it is true, so accuracy has to be designed in. The main method is called RAG (retrieval-augmented generation): the chatbot first finds the relevant passages, then answers only from them. These controls sit around it:',
        '• **Clean sources.** We find contradictions and old pages before launch. Our guide shows how to [prepare documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base).\n• **Search that fits your content.** Everyday questions need search by meaning. Product codes and names need exact matching. We compare both on your real questions.\n• **Permission to say "I don\'t know".** When the content does not cover a question, the chatbot says so and offers a person. We count that as a correct answer.\n• **Limits on promises.** It cannot offer discounts, change prices or agree exceptions.\n• **Live data from lookups.** Stock and order status come from your systems at the moment of asking.\n• **A test set.** The chatbot must pass agreed questions before launch, and again after every change. Pass marks are set with you first.',
        'RAG reduces unsupported answers, but it does not guarantee correct ones. Our guide to [AI chatbot testing](/blog/ai-chatbot-testing) explains how to check.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A Support Chatbot for an Online Furniture Retailer',
      content: [
        'This is an illustration, not a client case. An online furniture retailer gets the same questions all day by website chat and WhatsApp: where is my order, when will it come, how do returns work. Evening questions wait until morning.',
        '• **Answer.** A customer asks if a sofa will fit through a 30-inch door. The chatbot answers from the listed dimensions and links the product page.\n• **Look up.** For "where is my order", it asks for the order number and email, checks that they match, and reports that order only.\n• **Hand over.** A table arrived scratched. The chatbot asks for photos and creates a ticket with the order, photos and conversation attached.\n• **Admit it does not know.** Asked about a discount that does not exist, it says it has no information and offers a person.',
        'Damage claims, refunds and complaints always go to people; our guide to [managing a complaint from intake to closure](/blog/customer-complaint-management-automation) covers what happens after the handover. Each week the team reviews unanswered questions and fixes the content behind them. Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce), [healthcare](/industries/ai-automation-for-healthcare) and [real estate](/industries/ai-automation-for-real-estate).',
      ],
    },

    // ========== INTEGRATIONS ==========
    {
      type: 'grid',
      eyebrow: 'Integrations',
      tone: 'ink',
      heading: 'Chatbot Integrations: What It Can Do in Your Systems',
      subheading:
        'Common connections. What is possible in yours depends on its API and the access it allows, which we confirm in discovery.',
      columns: ['System', 'What the chatbot may do', 'Safeguards'],
      items: [
        {
          title: 'CRM, such as HubSpot or Salesforce',
          columns: [
            'Create or update a lead, log the conversation and route it. See [lead qualification across chat and phone](/blog/automated-lead-qualification-chat-phone)',
            'Access to only the fields it needs. Existing contacts checked first',
          ],
        },
        {
          title: 'Online store or order system',
          columns: [
            'Order status, delivery and returns information, and product data',
            'Order number and email, or a logged-in session, checked before any detail is shown',
          ],
        },
        {
          title: 'Calendar or booking system',
          columns: [
            'Check availability, and book, move or cancel a slot. See [appointment booking automation](/solutions/appointment-booking-automation)',
            '"Booked" only after the system confirms. A retry cannot book twice',
          ],
        },
        {
          title: 'Help desk, such as Zendesk or Intercom',
          columns: [
            'Create a ticket and hand the conversation to your team',
            'The ticket carries the transcript, the details and the reason',
          ],
        },
        {
          title: 'WhatsApp, Messenger and Instagram',
          columns: [
            'Run the same chatbot and handover on each channel',
            'Each platform\'s own rules apply',
          ],
        },
        {
          title: 'Your own systems, or Zapier, Make and n8n',
          columns: [
            'Lookups and simple actions without a ready-made connector. See [chatbots connected through Zapier](/platforms/zapier-automation-services) and [how the tools compare](/blog/n8n-vs-zapier-vs-make)',
            'Read-only first, and every call logged',
          ],
        },
      ],
    },

    // ========== ACTIONS ==========
    {
      type: 'text',
      eyebrow: 'Actions',
      tone: 'paper',
      heading: 'How Every Chatbot Action Is Checked',
      content: [
        'An answer can be corrected in the next message. A wrong booking or a duplicate ticket is harder to undo. So every action has these checks:',
        '• **Its own login,** with only the permissions the task needs.\n• **The customer is verified** before any personal or order detail is shown.\n• **Confirmed before it is announced.** It says "booked" or "ticket created" only after the system confirms it.\n• **No duplicates.** Where the system supports it, each request carries a unique key.\n• **Failures go to a person,** with the details, instead of a guess.\n• **Money stays with people.** Refunds and price changes wait for approval.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'secondary',
      heading: 'Help Desk AI, a Chatbot Builder or a Custom Build?',
      subheading:
        'We recommend the simplest route that fits, including the one you may already pay for. Vendor prices were checked on 29 December 2026.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'The AI agent in your help desk',
          columns: [
            'You already use one and your help center answers most questions. Intercom Fin costs [$0.99 per outcome](https://www.intercom.com/pricing). Zendesk bills [per automated resolution](https://www.zendesk.com/pricing/), with some included in each plan',
            'Costs grow with every resolved conversation, and actions in other systems can be limited',
          ],
        },
        {
          title: 'A chatbot builder platform',
          columns: [
            'You want several channels, and someone on your team will maintain it. [Botpress](https://botpress.com/pricing) has a free plan with 100 conversations, and Plus at $150 a month, billed yearly',
            'It makes building easier, not the content, testing or handover. Your flows live in the vendor\'s product',
          ],
        },
        {
          title: 'A custom build on a language model',
          columns: [
            'You need deep connections, strict data controls or a flow no platform supports. See [custom AI development](/services/custom-ai-development)',
            'More to build, host and maintain',
          ],
        },
        {
          title: 'No chatbot',
          columns: [
            'Questions are few, or a clearer FAQ page or form would answer them',
            'Nothing to maintain. We will say so if this is the answer',
          ],
        },
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'ink',
      heading: 'Do You Need an AI Chatbot? Five Questions First',
      content: [
        'A chatbot on top of thin or contradictory content gives wrong answers faster. We ask these questions in the audit, in this order.',
        'We are not the right fit if you want to remove every way to reach a person, or want the chatbot to pass as one. It can share approved medical, legal or financial information, but it should not give advice without review.',
        'If a question needs several steps across systems, an [AI agent](/services/ai-agent-development) may fit better. See [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and the [AI agents for business](/products/ai-agents-platforms) you may already license.',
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
        'Two things matter most. Before building, we read a sample of real customer conversations, so the chatbot handles the questions people actually ask, in their words. And after passing the agreed test set, it starts on a limited share of traffic, with a person reviewing conversations.',
        'You receive the working chatbot, its integrations, the test set with results, a list of content to fix and an admin guide. You own what we write for you, and the chatbot runs in accounts you own or control. AI models and platforms stay under their providers\' terms.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI chatbot project with the gate after each: discovery (real conversations and tickets read, scope agreed), strategy and design (you approve scope, tone, actions and handover rules), development (content indexed, actions connected, test set written), testing against the agreed questions and off-topic attempts (your team signs off), supervised launch on part of the traffic (named owner, alerts on) and monitoring of wrong answers, handovers and content gaps.',
        1127
      ),
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'secondary',
      heading: 'Chatbot Security, Disclosure, Data Protection and Handover',
      content: [
        'A chatbot speaks for your business in writing, at any hour. These cases show what goes wrong:',
        '• **You answer for what it says.** Air Canada was [successfully sued](https://genai.owasp.org/llmrisk/llm092025-misinformation/) after its chatbot misinformed travelers.\n• **Confident wrong answers.** New York City\'s chatbot told businesses they could [take workers\' tips](https://themarkup.org/artificial-intelligence/2024/03/29/nycs-ai-chatbot-tells-businesses-to-break-the-law). A support bot at the software company Cursor [invented a login policy](https://fortune.com/article/customer-support-ai-cursor-went-rogue/).\n• **Manipulation.** A user got a car dealer\'s chatbot to [agree to sell an SUV for $1](https://venturebeat.com/ai/a-chevy-for-1-car-dealer-chatbots-show-perils-of-ai-for-customer-service). Prompt injection is first on the [OWASP 2026 list](https://raw.githubusercontent.com/GenAI-Security-Project/GenAI-LLM-Top10/main/README.md) of AI application risks.',
        'So ours treat every message as untrusted, cannot change prices or terms, and see only the data the task needs. The rules that most often apply:',
        '• **Saying it is AI.** The [EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50) requires it at the first interaction, unless it is obvious. [Maine](https://legislature.maine.gov/statutes/10/title10sec1500-DD-1.html) bars misleading consumers about it, and California [signed a law](https://www.gov.ca.gov/2026/09/28/governor-newsom-signs-commonsense-legislation-to-make-your-life-easier/) on customer service chatbots in September 2026. Our chatbots say so at the start.\n• **WhatsApp.** Meta bars general-purpose AI assistants [as the main offering](https://www.whatsapp.com/legal/business-solution-terms). Free-form replies are allowed for 24 hours after the customer\'s last message, and Meta [charges for service messages](https://developers.facebook.com/docs/whatsapp/pricing/) beyond 1,000 a month per number.\n• **Your data.** [OpenAI](https://developers.openai.com/api/docs/guides/your-data) does not train on API data unless you opt in, and [Anthropic](https://www.anthropic.com/legal/commercial-terms) may not train on customer content. Anthropic deletes most API data [within 30 days](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data).\n• **Accessibility.** [WCAG 2.2](https://www.w3.org/TR/WCAG22/) covers keyboard use and announcing new messages to screen readers.',
        '**Handover** happens when the customer asks, when your content has no answer, when the customer is frustrated, and for topics you rule out. Your team gets the full conversation and the reason. Out of hours, the chatbot says when someone will reply. We do not provide legal advice, so your compliance lead should review any chatbot that handles regulated data.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: Common AI Chatbot Mistakes and What to Watch',
      content: [
        'Your prices and policies change, and customers find new ways to ask. A chatbot nobody reviews drifts out of date. Watch these measures, because each points to a fix:',
        '• **Resolved, confirmed:** the customer said it was answered. Someone who gives up is not a resolution.\n• **Wrong answers:** each one traces to missing content, a confusing page or an instruction to fix.\n• **Handovers:** how often, why, and how fast a person picked them up.\n• **Unanswered questions:** your list of help pages to write.',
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
      tone: 'paper',
      heading: 'What AI Chatbot Development Costs, and Ways to Start',
      content: [
        'We do not publish fixed prices, because a support chatbot on one website and an assistant across three channels are very different projects. Platform, messaging and AI usage are paid by you directly to each provider. What moves the cost:',
        '• **State of your content.** Clean, current help pages are quick to use.\n• **Actions.** Each lookup or booking needs a connection, access rules and tests.\n• **Channels and languages.** Each one adds set-up and its own test questions.\n• **Platform or custom.** Using your help desk\'s AI costs less, but limits what it can do.\n• **Regulated data.** Health, financial or children\'s data adds design and review.',
        'Every engagement starts with the [free automation audit](/free-automation-audit).',
        'After that, you can choose:',
        '• **Single-channel pilot:** one chatbot for an agreed set of questions, launched under supervision.\n• **Full build:** answers, actions, several channels and help desk handover.\n• **Fix an existing chatbot** that gives wrong answers or frustrates customers.\n• **Advice only:** scope, platform choice and a test set for your own team. See [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'AI Chatbot Development Company, Freelancer or Build It Yourself?',
      subheading:
        'Three common routes to a working chatbot, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'Lowest cash cost. Templates make a first version quick',
            'Testing, content clean-up and review are easy to skip',
          ],
        },
        {
          title: 'Freelance developer',
          columns: [
            'Quick to start for a single, well-defined chatbot',
            'Ask about test sets, monitoring and fixes after launch',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `Scope and content first, tested answers and handover to your team. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only chatbots. See our [AI receptionist reference design](/case-studies/ai-receptionist-lead-response-automation)`,
            'Costs more up front than a template. Needs time from someone who knows your customers\' questions',
          ],
        },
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
          title: 'What is a RAG chatbot?',
          description:
            'RAG stands for retrieval-augmented generation. For each question, the chatbot first retrieves the relevant passages from your own content, such as help articles and policies, and then writes its answer from them. That keeps answers tied to your business instead of the model\'s general knowledge, and lets the chatbot link to its source.',
        },
        {
          title: 'Is it enough to upload our help pages to a chatbot?',
          description:
            'Usually not. In our own test on a made-up help center, the best search we tried found the right passage first for 40 of 60 customer questions, and in its top three for 53. For 20 questions the pages did not answer, it still returned something to read every time. The content needs cleaning, and the chatbot needs testing on real questions. The test was small, so treat it as a demonstration.',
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
