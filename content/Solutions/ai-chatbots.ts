// content/Solutions/ai-chatbots.ts
// Solution hub: /solutions/ai-chatbots, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/ai-chatbots/for-<industry> (noindex).
// Primary keyword: "ai chatbots" (bare, informational), angled on examples and use cases, the kinds of chatbot,
// channels, how to pick the first use case and the content it answers from: "ai chatbot examples", "ai chatbot use
// cases", "ai chatbots for business", "ai chatbot for website", "rule-based vs ai chatbot", "chatbot vs ai agent".
// Not targeted here (link, do not target): "AI chatbot development (services/company)", "custom AI chatbot",
// "RAG chatbot development" (/services/ai-chatbots), "AI chatbot software" (/products/ai-customer-support/ai-chatbot-software),
// help desk and ticket automation (/solutions/customer-support-automation), staff assistants (/services/ai-knowledge-assistants),
// phone (/solutions/ai-voice-agents). See content/seo-content/ai-chatbots-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-chatbots-solution-seo/. Diagrams: scripts/content-images/pages/ai-chatbots-solution.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/ai-chatbots';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'AI Chatbots: Examples and Use Cases | Clickmasters';
const DESCRIPTION =
  'AI chatbots explained with examples by use case and industry, how to pick the first one, the content it needs, and the rules on disclosure and liability.';

const pillar: ServiceContent = {
  slug: 'ai-chatbots',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'ai chatbots, ai chatbot examples, ai chatbot use cases, ai chatbots for business, ai chatbot for website, rule-based vs ai chatbot, chatbot vs ai agent, whatsapp ai chatbot, ai chatbot for small business',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Chatbots: Worked Examples, Use Cases and How to Pick the First One',
      subheading:
        'AI chatbots hold written conversations with your customers on your website, in your app and on messaging channels. They understand questions in the customer\'s own words, answer from content you have approved, complete simple tasks and hand over to a person when they should. This page shows what they handle well by use case and industry, how to pick the first use case, the content they need, and the rules that apply to every chat.',
      stats: [
        { label: 'WHAT', value: 'Written conversations, answered from your content' },
        { label: 'BEST FOR', value: 'Repeated questions with written answers' },
        { label: 'CONTROL', value: 'A person one message away' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI chatbot development', link: '/services/ai-chatbots' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Chatbots at a Glance',
      content: [
        '• **What they are:** software that chats in writing, using a language model to understand the question, your approved content to answer it and fixed connections to your systems to act on it.\n• **Common examples:** answering website questions, helping buyers choose, taking enquiries and booking calls, order and booking status, onboarding help inside an app, and after-hours cover on WhatsApp or Messenger.\n• **How to pick the first use case:** score each candidate on repeat questions, written answers, whether typing suits it, system access, the stakes and a clear end point, and start with one.\n• **What decides the quality:** the content it answers from. A chatbot is only as accurate as the pages you let it use.\n• **What people keep:** complaints, advice, exceptions to policy and anything the chatbot is unsure about.\n• **If you want one built:** see our [AI chatbot development](/services/ai-chatbots) or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== HOW IT WORKS ==========
    {
      type: 'text',
      eyebrow: 'How they work',
      tone: 'paper',
      heading: 'How an AI Chatbot Works in a Conversation',
      content: [
        'An AI chatbot does two jobs at once. In front, it holds a conversation: the customer types in their own words, often two questions at once, and gets a short, direct answer. Behind, it decides what it is allowed to say and do:',
        '• **Understand.** A language model works out what the customer is asking, even when the wording does not match any page.\n• **Retrieve.** The chatbot searches only the content you have approved, such as help articles, policies and product data, and finds the passages that answer the question. This approach is called retrieval-augmented generation, described by Lewis and colleagues at NeurIPS 2020.\n• **Check.** If the approved content does not cover the question, it says so and offers a person, instead of guessing.\n• **Act.** Where you allow it, it uses fixed tools to look up an order, book a slot or open a ticket, with every value checked.\n• **Hand over and log.** When the rules say so, it passes the chat to a person with the history attached, and every conversation is saved so gaps can be found and fixed.',
        'For how the software itself works feature by feature, see our page on [AI chatbot software](/products/ai-customer-support/ai-chatbot-software).',
      ],
      figure: fig(
        'chat-anatomy',
        'What happens in an AI chatbot conversation, in front and behind. What the customer sees: they open the chat and are told it is an AI and how to reach a person; they ask in their own words; they get a short answer with a link to the source page; they get a task done, such as a booking or an order check, where allowed; or they are handed to a person with the chat attached. What happens behind it: the chatbot works out what is being asked, searches only approved content, answers only if those sources cover the question, acts only through fixed tools such as look-ups, bookings and tickets, and logs the chat, the outcome and any gaps for review.',
        1265,
        'The customer sees a conversation. Behind it, the chatbot answers only from approved content and acts only through tools you allowed.'
      ),
    },

    // ========== KINDS ==========
    {
      type: 'grid',
      eyebrow: 'Kinds of chatbot',
      tone: 'secondary',
      heading: 'Rule-Based Chatbot, AI Chatbot or AI Agent?',
      subheading: 'Three kinds of chatbot are sold under the same name. They differ in how they understand people and how much they can do.',
      columns: ['Kind', 'How it works', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Rule-based chatbot',
          columns: [
            'Buttons and scripted paths; keywords trigger set replies',
            'A few fixed choices, such as picking a department or a time slot',
            'Breaks as soon as a customer types something the script did not expect',
          ],
        },
        {
          title: 'AI chatbot',
          columns: [
            'A language model understands free text and answers from your approved content',
            'Questions asked many different ways, answered from pages you keep current',
            'Only as accurate as its content; needs limits so it does not guess',
          ],
        },
        {
          title: 'AI agent in chat',
          columns: [
            'An AI chatbot that can also take actions in your systems through tools',
            'Order look-ups, bookings, changes and returns started within your rules',
            'Every action needs permissions, checks and a log; more to test',
          ],
        },
      ],
    },

    // ========== EXAMPLES BY USE CASE ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'paper',
      heading: 'AI Chatbot Examples by Use Case',
      subheading: 'The use cases we see most often in audits, with a typical question, what the chatbot does and what stays with a person.',
      columns: ['Use case', 'A typical question', 'What the chatbot does', 'Stays with a person'],
      items: [
        {
          title: 'Website questions',
          columns: [
            '"Do you deliver to Ireland, and how long does it take?"',
            'Answers from your policy pages, with a link to the source',
            'Exceptions to policy and anything the pages do not cover',
          ],
        },
        {
          title: 'Helping buyers choose',
          columns: [
            '"Which plan do I need for three users and an API?"',
            'Compares options from your product data and links to the right page',
            'Custom quotes, discounts and contract terms',
          ],
        },
        {
          title: 'Enquiries and booking a call',
          columns: [
            '"Can someone talk me through this for my team?"',
            'Asks the questions your team would ask, books a call and creates the CRM record',
            'Pricing negotiations and anything outside your service area',
          ],
        },
        {
          title: 'Order and booking status',
          columns: [
            '"Where is my order?"',
            'Confirms who the customer is, then reads the status from your systems',
            'Lost parcels, damaged goods and refunds outside policy',
          ],
        },
        {
          title: 'Onboarding inside an app',
          columns: [
            '"How do I connect my calendar?"',
            'Walks the user through the steps from your help centre',
            'Bugs, account problems and data issues, passed on as a ticket',
          ],
        },
        {
          title: 'After-hours cover on messaging',
          columns: [
            'A WhatsApp or Messenger message sent at 11 pm',
            'Answers what it can, collects details and sets expectations for the morning',
            'Anything urgent, routed to the on-call person if you have one',
          ],
        },
      ],
    },

    // ========== EXAMPLES BY INDUSTRY ==========
    {
      type: 'grid',
      eyebrow: 'By industry',
      tone: 'ink',
      heading: 'AI Chatbot Use Cases by Industry',
      subheading: 'The same building blocks, with different questions and different lines that the chatbot must not cross.',
      columns: ['Industry', 'Questions it answers well', 'Where it must hand over'],
      items: [
        {
          title: 'Online shops',
          columns: ['Delivery, returns, sizing, stock and order status', 'Refunds outside policy, fraud concerns and upset customers'],
        },
        {
          title: 'Software and SaaS',
          columns: ['Plans, features, set-up steps, integrations and billing questions', 'Bugs, security questions and contract changes'],
        },
        {
          title: 'Clinics and dental practices',
          columns: ['Opening hours, services offered, booking and preparing for a visit', 'Symptoms, results and anything clinical'],
        },
        {
          title: 'Accounting and law firms',
          columns: ['Services, what to bring, deadlines from approved pages, booking a consultation', 'Tax or legal advice on someone\'s own situation'],
        },
        {
          title: 'Real estate and lettings',
          columns: ['Listing details, viewing bookings, application steps and documents needed', 'Offers, negotiation and disputes'],
        },
        {
          title: 'Education and training',
          columns: ['Courses, entry requirements, dates and how to apply', 'Admissions decisions, fee disputes and student welfare'],
        },
        {
          title: 'Hotels, travel and hospitality',
          columns: ['Facilities, check-in times, directions, booking changes within policy', 'Complaints, compensation and special requests outside policy'],
        },
      ],
    },

    // ========== CHANNELS ==========
    {
      type: 'grid',
      eyebrow: 'Channels',
      tone: 'secondary',
      heading: 'Where AI Chatbots Run: Website, App and Messaging Channels',
      subheading: 'One chatbot can serve several channels from the same content, but each channel has its own rules.',
      columns: ['Channel', 'Suits', 'Rules to know'],
      items: [
        {
          title: 'Website chat widget',
          columns: [
            'Pre-sales questions, policy questions and enquiries from visitors',
            'Must be usable by keyboard and screen reader; check what it stores against your cookie consent',
          ],
        },
        {
          title: 'In-app or logged-in portal',
          columns: [
            'Onboarding, how-to questions and account-specific answers',
            'The customer is already identified, so it can show their own data, and only theirs',
          ],
        },
        {
          title: 'WhatsApp',
          columns: [
            'Customers who already message you there, often on mobile',
            'Free-form replies only within 24 hours of the customer\'s last message; approved templates after that; Meta\'s AI provider rules apply',
          ],
        },
        {
          title: 'Messenger and Instagram',
          columns: [
            'Questions that arrive through your social pages',
            'Meta\'s messaging window and policies apply; keep a route to a person',
          ],
        },
        {
          title: 'Slack or Microsoft Teams',
          columns: [
            'Staff questions about policies, IT and HR, rather than customers',
            'Answers must respect who can see which documents',
          ],
        },
      ],
    },

    // ========== CHOOSING ==========
    {
      type: 'text',
      eyebrow: 'Choosing a use case',
      tone: 'paper',
      heading: 'How to Choose Your First Chatbot Use Case: Six Factors',
      content: [
        'Start with the questions you already get. Export a few weeks of chats, contact-form messages and support emails, group them by reason and count them. Then score each candidate use case on six factors and start where most of the left-hand column is true. The first use case should end in something you can check, such as "answered with a source", "call booked" or "handed over with details", so you can tell whether the chatbot did its job.',
        'The most common question is not always the best start. "Where is my order?" is frequent but needs a working connection to your order system and a way to confirm who is asking. A slightly smaller set of policy questions with clear written answers can go live sooner, and the content and testing carry over to the next use case.',
      ],
      figure: fig(
        'use-case-priority',
        'Six factors for choosing the first AI chatbot use case. Repeat questions: start here if the same questions arrive every day, wait if each conversation is different. Written answers: start if the answers exist in pages you keep current, wait if they live in people\'s heads. Typing suits it: start if customers are happy to type at any hour, wait if people want to talk or need to show something. System access: start if orders or calendars can be reached by API, wait if staff check several screens. Stakes: start if a wrong answer is easy to put right, wait if it affects health, money or legal rights. Clear end point: start if a chat ends answered, booked or handed over, wait if success is hard to tell.',
        1100
      ),
    },

    // ========== CONTENT ==========
    {
      type: 'text',
      eyebrow: 'Content first',
      tone: 'secondary',
      heading: 'The Content an AI Chatbot Answers From',
      content: [
        'Most chatbot problems are content problems. If your returns page says 30 days and an old PDF says 14, the chatbot will eventually quote the wrong one. Before building, we work through your content with the people who answer customers today:',
        '• **Pick the sources.** A short list of current pages: help articles, policies, product or service data and approved answers to common questions. Old drafts, internal notes and anything you would not show a customer stay out.\n• **Fix contradictions.** Where two sources disagree, one is corrected or retired before the chatbot sees either.\n• **Fill the gaps.** Questions customers ask that no page answers get a written answer, owned by someone, or a rule that sends them to a person.\n• **Give every source an owner.** Prices, opening hours and policies change. Someone has to update the page, and the chatbot reads the new version.\n• **Write down what it must never do.** Give advice, promise refunds or discounts, quote prices it has not been given or ask for card numbers.\n• **Agree the opening.** How it greets people, says it is an AI and shows how to reach a person.\n• **Record a baseline.** Today\'s response times, enquiry numbers and repeat contacts, so the result can be measured honestly.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: A Website Chatbot for an Accounting Firm in Tax Season',
      content: [
        'Take an accounting firm with a busy website before the tax deadline. The same questions arrive through the contact form and email every day: what services they offer, which documents to send, when deadlines are, and whether someone can take on a new client. Staff answer them between client work, and enquiries wait.',
        '1. **Open and disclose:** the chatbot says it is an AI assistant for the firm, that it can answer general questions and book a call, and that a person is available.\n2. **Answer from approved pages:** services, the documents to send by client type and published deadlines, each answer with a link to the page it came from.\n3. **Stop at advice:** "Can I claim my home office?" depends on the person\'s situation, so the chatbot explains that an accountant needs to advise and offers a consultation instead of answering.\n4. **Take the enquiry:** for new clients it asks the questions the firm would ask, such as the type of business and the service needed, and books a call into the right calendar, creating the record in the CRM.\n5. **Protect existing clients\' data:** "Where is my return?" is not answered in the open chat. The chatbot points to the secure client portal or takes a message for the team.\n6. **Log and review:** every chat is saved. Each week a person reads a sample, and unanswered questions become new approved answers or new rules.',
        'Staff get complete enquiries instead of half-filled forms, and advice stays with accountants. This example is an illustration, not a client case. The same pattern suits [finance and accounting firms](/industries/ai-automation-for-finance-accounting), [law firms](/industries/ai-automation-for-law-firms) and other [professional services](/industries/ai-automation-for-professional-services).',
      ],
    },

    // ========== BY PLATFORM ==========
    {
      type: 'grid',
      eyebrow: 'By platform',
      tone: 'ink',
      heading: 'AI Chatbot Platforms and How Each Bills',
      subheading:
        'Most AI chatbots are built on one of these. Billing bases as published in December 2026; the platform, the language model and the messaging channel are often billed separately, so check every part.',
      columns: ['Platform', 'What it is', 'How it bills'],
      items: [
        {
          title: 'Intercom Fin',
          columns: [
            'An AI agent inside Intercom\'s help desk, or added to another help desk',
            'Per outcome, such as a resolved conversation, on top of the help desk plan',
          ],
        },
        {
          title: 'Zendesk AI agents',
          columns: [
            'AI agents inside Zendesk\'s help desk',
            'Per automated resolution, with some included in each plan',
          ],
        },
        {
          title: 'HubSpot customer agent',
          columns: [
            'An AI agent inside HubSpot\'s customer service tools',
            'HubSpot Credits per resolved conversation, with credits included in some plans',
          ],
        },
        {
          title: 'Tidio Lyro',
          columns: [
            'An AI agent in Tidio\'s chat tool, popular with online shops',
            'Counted by the conversations it replies in; check the plan, as billing rules differ',
          ],
        },
        {
          title: 'Voiceflow and Botpress',
          columns: [
            'Builders for designing chatbots and agents across channels',
            'A plan fee, with AI usage on top; Voiceflow quotes business plans on request',
          ],
        },
        {
          title: 'OpenAI or Anthropic models, custom build',
          columns: [
            'A chatbot built on a language model API, with your own retrieval and tools',
            'Per token in and out, plus hosting and the build itself',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What Research Says About AI Chatbot Accuracy and Trust',
      content: [
        'AI chatbots are sold with claims such as "no hallucinations" and "resolves most questions". What the better sources say:',
        '• **Grounding helps, but does not remove errors.** Retrieval-augmented generation, introduced by Lewis and colleagues at NeurIPS 2020, makes a model answer from documents it retrieves rather than from memory alone. It reduces made-up answers but does not stop them. In a preregistered study published in the Journal of Empirical Legal Studies in 2025, Magesh and colleagues at Stanford found that legal research tools built this way, and marketed as hallucination-free, still gave incorrect or misgrounded answers to more than one query in six.\n• **Many customers are wary of AI service.** In a survey of 5,728 customers published by Gartner on 9 July 2024, 64% said they would prefer companies did not use AI for customer service, and the top concern was that it would make it harder to reach a person.\n• **Regulators look at what you claim about AI.** In September 2024 the US Federal Trade Commission announced action against DoNotPay, which marketed its chatbot as "the world\'s first robot lawyer" without testing it against the work of real lawyers. The order, finalised in January 2025, required a payment of $193,000 and bans claims the company cannot back up.\n• **Security is still unsolved.** The OWASP Top 10 for LLM Applications 2026, released in August 2026, keeps prompt injection, where someone writes a message designed to override the chatbot\'s instructions, as the top risk.',
        'The lesson across all four: a chatbot earns trust by answering only from good content, saying when it does not know, making a person easy to reach, and being described honestly.',
        'You will see figures such as "chatbots resolve 80% of questions" or "chatbots cut support costs by 30%" quoted widely. We could not find independent sources for them, and results depend heavily on the questions and the content, so we do not use them. In the audit we look at your own questions.',
      ],
    },

    // ========== RULES ==========
    {
      type: 'text',
      eyebrow: 'Rules for chatbots',
      tone: 'ink',
      heading: 'Disclosure, Liability, Privacy and Accessibility Rules for AI Chatbots',
      content: [
        'A chatbot speaks for your business in writing, and its answers can be screenshotted and quoted back to you. The rules most businesses doing this meet, as of December 2026:',
        '• **You are responsible for what it says.** In Moffatt v. Air Canada (2024 BCCRT 149, 14 February 2024), a Canadian tribunal ordered the airline to compensate a passenger after its website chatbot described its bereavement fare policy wrongly, and rejected the argument that the chatbot was responsible for its own answers.\n• **Saying it is AI.** In the EU, [Article 50 of the AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), applying from 2 August 2026, requires people to be told they are interacting with an AI system unless it is obvious. In California, Business and Professions Code section 17941 bans using a bot to mislead people about its artificial identity to sell goods or influence a vote, and Maine has a similar law. California\'s AB 1609, signed in September 2026, adds rules for customer service chatbots from 1 January 2027, including access to a live agent. California\'s separate companion chatbot law, SB 243, is aimed at bots that form social relationships rather than customer service.\n• **WhatsApp.** Meta\'s WhatsApp Business terms, in force for existing users since 15 January 2026, bar providers whose main offering is a general-purpose AI assistant, while businesses can still use AI to serve their own customers.\n• **Personal data.** Under GDPR, people must be told how chat data is used when it is collected, chats should be kept only as long as needed, and the chatbot should ask only for what the task needs. We check whether your model provider uses data sent to it for training, and keep personal data out of prompts where possible.\n• **Cookies and scripts.** Many chat widgets load scripts and store data before anyone opens them. Under the ePrivacy rules (PECR in the UK), storage that is not strictly necessary needs consent, so the widget is set up to match your cookie consent.\n• **Accessibility.** A chat widget is part of your website. WCAG 2.2 covers keyboard use, focus and status messages, and in the EU the European Accessibility Act has applied to e-commerce and consumer banking services since 28 June 2025.',
        'Our defaults: the chatbot says it is an AI at the start, a person is always reachable, it answers only from approved content, it never asks for card numbers, and your legal adviser confirms the rules for your sector and countries. We do not provide legal advice.',
      ],
    },

    // ========== TESTING ==========
    {
      type: 'text',
      eyebrow: 'Testing',
      tone: 'paper',
      heading: 'How to Test an AI Chatbot Before Customers See It',
      content: [
        'A chatbot that answers a demo question well can still fail on the hundredth real one. Before launch we test it against a written set of questions, agreed with your team:',
        '• **Real questions.** Taken from your own chats and emails, worded the way customers write, with typos and two questions in one.\n• **Questions it should not answer.** Advice, questions outside your business and anything the content does not cover. The right result is "I don\'t know" and a route to a person.\n• **Attempts to misuse it.** Messages that try to change its instructions, get a discount, reveal other customers\' data or make it say something offensive. Its permissions are limited so that a clever message cannot unlock an action.\n• **Every hand-over.** In hours and out of hours, so a person really receives the chat with its history.\n• **Every action.** Bookings, look-ups and tickets, including wrong details and system outages.\n• **Every device.** Mobile, desktop, keyboard only and a screen reader.',
        'The test set is kept and run again whenever the content, the model or the platform changes, so a fix in one place does not quietly break another. For a full test plan with an answer rubric and a worked example, see our guide to [AI chatbot testing](/blog/ai-chatbot-testing).',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From Real Questions to a Live Chatbot: Six Phases, Each With a Gate',
      content: [
        'AI chatbots follow the same published process as all our work, from audit to production. Two things matter most here. Before building, you approve the use case, the sources it answers from, what it may do, the hand-over rules and its opening message. And at launch, the chatbot usually goes live on one page, one channel or one group of customers first, before it is rolled out more widely.',
        'How long each phase takes depends on the use cases, the state of your content, the systems involved, the channels and the languages, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI chatbot project with the gate after each: discovery reviews real chats and emails for questions, volumes, outcomes and systems; strategy and design set the approved sources, actions, hand-over rules and opening message, approved by you; development builds the chatbot, the content index and its tools in your accounts; testing runs real, unanswerable and hostile questions and checks keyboard and mobile use until your team signs off; deployment starts on one page, channel or audience; and monitoring reviews chats, hand-overs and content gaps.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for a Chatbot',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We read real chats, forms and emails with the people who answer them and list questions, volumes, outcomes, systems and today\'s baseline',
            'Agreement on the first use case and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We choose and clean the sources, and write the actions, hand-over rules, opening message and what the chatbot must never do',
            'You approve them in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the chatbot, its content index and its connections to your CRM, help desk, calendar or store in accounts your business owns',
            'The chatbot answers the agreed test questions correctly',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real, unanswerable and hostile questions, every hand-over and action, on mobile, desktop, keyboard and screen reader',
            'Your team signs off after using it themselves',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live on one page, channel or group of customers first, then extended',
            'A named owner, working alerts and a tested route to a person',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review chat samples, hand-overs, unanswered questions and feedback, and update content and rules. Scope and terms are agreed per project',
            'Regular review and the next use case',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Measuring Whether a Chatbot Helps',
      content: [
        'Vendors count success in different ways, such as "resolutions", "outcomes" or "deflections", and a chat can count as resolved simply because the customer stopped typing. These are the measures we review with clients instead, against the baseline recorded at the start:',
        '• **Answered with a source:** the share of questions answered from approved content, checked in reviewed chats.\n• **Wrong answers:** errors found in a weekly sample, and how fast the content was fixed.\n• **Hand-overs:** how often chats go to a person, why, and whether the person had what they needed.\n• **Repeat contacts:** customers who chatted and then emailed or called about the same thing.\n• **Unanswered questions:** the list of questions the content did not cover, which becomes the next content to write.\n• **Outcomes:** calls booked, enquiries created or orders found, checked against the records.\n• **Customer feedback:** ratings and comments on chats, and what your staff hear afterwards.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where AI Chatbots Go Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons chatbots give conflicting answers, frustrate customers or quietly fail.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Feeding it everything you have',
          columns: [
            'Old PDFs and drafts contradict current policy, so answers conflict',
            'A short list of current, owned sources; retire the rest first',
          ],
        },
        {
          title: 'Counting deflection as success',
          columns: [
            'Customers give up, and the chat still counts as resolved',
            'Measure outcomes, repeat contacts and reviewed chats, not chats closed',
          ],
        },
        {
          title: 'A widget that gets in the way',
          columns: [
            'It pops up over checkout or traps keyboard users',
            'Opens on request, works by keyboard and screen reader, loads after the page',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI chatbot mistakes: feeding it everything you have, so old documents contradict current policy, avoided with a short list of current, owned sources; counting deflection as success, so customers who give up still count as resolved, avoided by measuring outcomes, repeat contacts and reviewed chats; and a widget that gets in the way, popping up over checkout or trapping keyboard users, avoided by opening on request, working by keyboard and screen reader and loading after the page.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of an AI Chatbot',
      content: [
        'We do not publish fixed prices, because one project is a website chatbot answering policy questions from a dozen pages and another answers, books and looks up orders across the website, WhatsApp and an app in several languages. Every proposal ties the fee to concrete deliverables. Software and usage are paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **Use cases.** Each use case adds design, content and testing.\n• **Content work.** Sources that are scattered, out of date or contradictory need cleaning before the chatbot can use them.\n• **Actions and systems.** Each order system, CRM, calendar or help desk the chatbot reads or updates adds connection work.\n• **Channels.** Each channel has its own set-up, rules and testing.\n• **Languages.** Each language needs its content checked and tested.\n• **Rules and risk.** Health, finance and legal topics need stricter limits, data handling and review.\n• **Running costs.** Platform fees, model usage and messaging charges, paid to each provider.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your questions and content, tell you which use case to start with and which to leave with people, and give you a scoped proposal if there is a fit. For how we build them, see [AI chatbot development](/services/ai-chatbots).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When an AI Chatbot Is the Wrong Answer',
      content: [
        'We would rather say no early than put a chatbot where it gets in the way. An AI chatbot is probably not right if:\n• **You get few questions.** A clear FAQ page and a fast reply to the contact form are cheaper.\n• **Your answers are not written down.** Write and approve them first; the chatbot can only be as good as its content.\n• **Most conversations need judgement.** Complaints, advice and negotiations belong with people.\n• **Customers want to talk.** If they mostly call, look at [AI voice agents](/solutions/ai-voice-agents) or better phone cover instead.\n• **The real problem is behind the chat.** If answers are slow because tickets pile up, [customer support automation](/solutions/customer-support-automation) may help more than a new front door.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **Having one built:** [AI chatbot development](/services/ai-chatbots), [AI agents and assistants](/services/ai-agents-and-assistants), [AI knowledge assistants](/services/ai-knowledge-assistants) and [AI voice agent development](/services/ai-voice-agents).\n• **Software:** [AI chatbot software](/products/ai-customer-support/ai-chatbot-software), [AI virtual assistant](/products/ai-customer-support/ai-virtual-assistant), [AI customer support](/products/ai-customer-support) and [AI shopping assistant](/products/ai-ecommerce-automation/ai-shopping-assistant).\n• **Related solutions:** [customer support automation](/solutions/customer-support-automation), [appointment booking automation](/solutions/appointment-booking-automation), [lead generation automation](/solutions/lead-generation-automation), [AI voice agents](/solutions/ai-voice-agents), [AI agents](/solutions/ai-agents) and [CRM automation](/solutions/crm-automation).\n• **Industries and guides:** [AI automation for e-commerce](/industries/ai-automation-for-ecommerce), [AI automation for SaaS](/industries/ai-automation-for-saas), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) and [keeping context when customers switch from chat to WhatsApp or phone](/blog/omnichannel-customer-support).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Chatbots FAQs',
      items: [
        {
          title: 'What are AI chatbots?',
          description:
            'AI chatbots are software that holds written conversations with people on a website, in an app or on messaging channels. They use a language model to understand questions in the customer\'s own words, answer from content the business has approved, complete simple tasks and hand the chat to a person when they should.',
        },
        {
          title: 'What are some examples of AI chatbot use cases?',
          description:
            'Common examples are answering website questions about delivery, returns or services, helping buyers choose a product or plan, taking enquiries and booking calls, checking order or booking status, guiding new users inside an app and covering messages after hours on WhatsApp or Messenger.',
        },
        {
          title: 'What is the difference between a rule-based chatbot and an AI chatbot?',
          description:
            'A rule-based chatbot follows buttons and scripted paths and breaks when someone types something unexpected. An AI chatbot understands free text, so it can answer the same question asked many different ways, as long as the answer is in the content it is allowed to use.',
        },
        {
          title: 'What is the difference between an AI chatbot and an AI agent?',
          description:
            'An AI chatbot mainly answers questions. An AI agent can also take actions in your systems, such as looking up an order, booking a slot or starting a return, through tools with set permissions. Many business chatbots today are a mix: they answer most questions and take a few safe actions.',
        },
        {
          title: 'Which use case should an AI chatbot start with?',
          description:
            'Score each candidate on how often the questions repeat, whether the answers are written down, whether customers are happy to type, whether the systems can be reached, the stakes of a wrong answer and whether there is a clear end point. Start with one frequent, well-documented use case, such as policy questions or booking a call.',
        },
        {
          title: 'How do you stop an AI chatbot from making things up?',
          description:
            'By letting it answer only from approved content, telling it to say when the content does not cover a question, limiting what it can do, and testing it against real and awkward questions before launch. Research shows grounding in documents reduces errors but does not remove them, so chats are also reviewed after launch.',
        },
        {
          title: 'Is a business responsible for what its chatbot says?',
          description:
            'Yes. In Moffatt v. Air Canada in 2024, a Canadian tribunal held the airline responsible for wrong information its website chatbot gave a passenger, and rejected the argument that the chatbot was responsible for its own answers. Treat chatbot answers like any other page on your website.',
        },
        {
          title: 'Do AI chatbots have to say they are AI?',
          description:
            'In the EU, the AI Act requires people to be told they are interacting with an AI system unless it is obvious, from 2 August 2026. California and Maine ban using bots to mislead people into thinking they are human in commercial settings. We make every chatbot say it is an AI at the start.',
        },
        {
          title: 'Can an AI chatbot work on WhatsApp?',
          description:
            'Yes, for a business serving its own customers. Free-form replies are allowed within 24 hours of the customer\'s last message, and approved templates are needed after that. Meta\'s terms bar providers whose main product is a general-purpose AI assistant, but not businesses using AI for their own customer service.',
        },
        {
          title: 'What content does an AI chatbot need?',
          description:
            'A short list of current sources, such as help articles, policies, product or service data and approved answers to common questions, each with an owner who keeps it up to date. Contradictions are fixed first, and gaps are filled with new answers or a rule to hand over to a person.',
        },
        {
          title: 'How do you measure whether an AI chatbot is working?',
          description:
            'Look beyond chats closed. Review a sample of chats for wrong answers, track how often and why chats are handed over, check whether customers contact you again about the same thing, keep a list of unanswered questions and compare outcomes such as calls booked with the baseline from before launch.',
        },
        {
          title: 'How much do AI chatbots cost?',
          description:
            'It depends on the use cases, the state of your content, the systems and channels involved, languages and the rules for your sector. Platforms bill per resolution, per conversation, per credit or per token, on top of a plan. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and software is paid by you directly to each provider.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Where an AI Chatbot Would Help',
      subheading:
        'Book a free automation audit. We look at the questions you get and the content you have, score each use case on repeat questions, written answers, channel fit, system access, stakes and a clear end point, then send back which use case to start with, what content to fix first and a scoped proposal. If a chatbot is not the answer, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/ai-chatbots: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const aiChatbots: SolutionPageContent = {
  url: '/solutions/ai-chatbots',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'ai chatbots',
  sections: {},
  relatedSolutions: [
    { slug: 'customer-support-automation', title: 'Customer Support Automation', description: 'Tickets triaged, routed and answered from approved information, with people on the hard cases.' },
    { slug: 'ai-voice-agents', title: 'AI Voice Agents', description: 'Phone calls answered in natural speech, with bookings, look-ups and a person one sentence away.' },
    { slug: 'appointment-booking-automation', title: 'Appointment Booking Automation', description: 'Bookings, reminders and rescheduling across web, phone and messages, with the rules you already use.' },
  ],
  page: { schema: { name: 'AI Chatbots', serviceType: 'AI Chatbot' }, blocks: [] },
  pillar,
};
