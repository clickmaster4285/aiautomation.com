// content/Solutions/customer-support-automation.ts
// Solution hub: /solutions/customer-support-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/customer-support-automation/with-zapier and for-<industry> (noindex).
// Primary keyword: "customer support automation", with "customer support automation services", "help desk automation",
// "support ticket automation" and "ticket routing automation".
// Not targeted here (link, do not target): "AI customer support" / "automated customer support" (/products/ai-customer-support),
// "AI customer service automation" (/products/ai-customer-support/ai-customer-service-automation), "AI customer support
// software" / "customer support automation software" (/products/ai-customer-support/ai-customer-support-software).
// See content/seo-content/customer-support-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/customer-support-automation-seo/. Diagrams: scripts/content-images/pages/customer-support-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Laws, platform features and research figures are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/customer-support-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Customer Support Automation Services | Clickmasters';
const DESCRIPTION =
  'Customer support automation in your help desk: tickets classified, routed and answered, SLAs tracked, customers updated, and a person when it matters.';

const pillar: ServiceContent = {
  slug: 'customer-support-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'customer support automation, customer support automation services, help desk automation, support ticket automation, ticket routing automation, zendesk automation, freshdesk automation, intercom automation, support sla automation, support workflow automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Customer Support Automation That Your Customers and Agents Both Trust',
      subheading:
        'Customer support automation is the use of help desk rules, integrations and AI to handle the repetitive parts of support without an agent doing each step by hand: bringing every channel into one help desk, classifying and routing tickets, answering common questions from approved content, keeping customers updated, tracking SLAs and passing anything that needs judgment to the right person with the context attached. Clickmasters builds it inside the help desk you already use.',
      stats: [
        { label: 'WHAT', value: 'Intake, triage, routing, answers, updates, escalation and reporting' },
        { label: 'TOOLS', value: 'Zendesk, Freshdesk, Intercom, HubSpot, Gorgias and your other systems' },
        { label: 'CONTROL', value: 'Your rules and content; a person is always one step away' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all solutions', link: '/solutions' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Customer Support Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the help desk automation around your support team: intake, ticket classification, routing, SLAs, status updates, self-service, AI answers and drafts, escalation and reporting.\n• **Where it runs:** inside the help desk you already use, such as Zendesk, Freshdesk, Intercom, HubSpot or Gorgias, connected to your CRM, order system, billing and product tools, with Zapier, Make or n8n where needed.\n• **Channels:** email, web forms, [website chat](/services/ai-chatbots), [phone](/services/ai-voice-agents), WhatsApp and social messages, all becoming tickets in one place.\n• **Where AI fits:** classifying, summarising, drafting and answering common questions from your approved content. For the AI software side see [AI customer support](/products/ai-customer-support).\n• **Who stays in charge:** your support lead owns the rules and the content, agents approve anything sensitive, and customers can always reach a person.\n• **Start with** a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Customer Support Automation Covers: From First Message to Fewer Repeat Contacts',
      content: [
        'Most support teams lose time in the same places: sorting the inbox, copying order numbers between systems, answering the same five questions, chasing customers for details, reminding colleagues about tickets that are about to go late and building the weekly report by hand. Customer support automation takes on that work in two halves:',
        '• **Every request.** Messages from every channel become tickets in one help desk. Each ticket is classified by topic, product, urgency and customer, routed to the right queue and owner, and its SLA clock starts. Common questions are answered from approved content or with a draft for an agent; the rest reach an agent with the order, account and history already attached.\n• **Around the ticket.** Customers get status updates without having to chase. Tickets at risk of missing their SLA, important accounts and complaints go to a senior person. Solved tickets are confirmed and surveyed, questions the help centre could not answer become new articles, and the report builds itself.',
        'Done well, agents spend their time on the conversations that need a person, and customers get a fast, correct answer or a fast route to someone who can help. Done badly, it is a wall between customers and your team. The rest of this page is about the difference.',
      ],
      figure: fig(
        'ticket-lifecycle',
        'Customer support automation from first message to fewer repeat contacts. Every request: it arrives by email, chat, form, phone or social into one help desk; it is classified by topic, product, urgency and customer tier; it is routed to the right queue and owner and the SLA clock starts; it is answered by self-service, an approved answer or a draft; and an agent checks, sends and solves it. Around the ticket: status updates go out without the customer chasing; SLA risks, VIPs and complaints are escalated to a senior person; the ticket is closed with a confirmation and a short survey; unanswered questions become help articles; and resolution, reopens and satisfaction are reported.',
        1229,
        'Every request and around the ticket: one help desk of record, your rules, a person wherever judgment is needed.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'Help Desk Automation We Build',
      subheading:
        'Most projects start with the ticket type that takes the most agent time, often order status, account access or a single product issue, then add the rest.',
      items: [
        {
          title: 'One Inbox for Every Channel',
          description:
            'Email, forms, chat, phone, WhatsApp and social messages become tickets in one help desk, matched to the right customer record.',
          icon: 'MessageSquare',
          link: '/products/ai-customer-support/ai-customer-support-software',
        },
        {
          title: 'Ticket Triage and Routing',
          description:
            'Topic, product, urgency and customer tier set on arrival, by rules or AI, and the ticket routed to the right queue and owner.',
          icon: 'GitBranch',
          link: '/products/ai-customer-support/ai-customer-service-automation',
        },
        {
          title: 'Answers From Your Own Content',
          description:
            'Common questions answered from your approved help centre and policies, by chat or email, with a clear way to reach a person.',
          icon: 'BookOpen',
          link: '/products/ai-customer-support/ai-chatbot-software',
        },
        {
          title: 'Agent Assist and Drafts',
          description:
            'Summaries, order and account details pulled into the ticket, and suggested replies that agents edit and send.',
          icon: 'Headphones',
          link: '/services/ai-knowledge-assistants',
        },
        {
          title: 'SLAs, Escalations and Updates',
          description:
            'SLA timers, alerts before a breach, escalation for complaints and key accounts, and status updates so customers do not have to chase.',
          icon: 'UserCheck',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'Actions in Your Other Systems',
          description:
            'Order lookups, returns, bug reports, account changes and refunds within limits, done in the right system and logged on the ticket.',
          icon: 'Plug',
          link: '/solutions/crm-automation',
        },
      ],
    },

    // ========== EXAMPLES ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Support Ticket Automation Examples: Trigger, What Happens and Who Checks',
      subheading: 'Common requests from our audits, and where a person stays in the loop.',
      columns: ['Trigger', 'What happens', 'Who checks'],
      items: [
        {
          title: '"Where is my order?"',
          columns: ['Order found from the email or order number; status and tracking sent from the order system', 'An agent if the parcel is late, lost or damaged'],
        },
        {
          title: 'Login or password problem',
          columns: ['Self-service steps and reset link sent; ticket solved if the customer confirms', 'An agent if it happens again or the account looks compromised'],
        },
        {
          title: 'Refund or return request',
          columns: ['Order and policy checked; eligible requests prepared within the limits you set', 'An agent approves anything above the limit or outside policy'],
        },
        {
          title: 'Bug report from a customer',
          columns: ['Ticket summarised, duplicates linked, an issue created for the product team; customer updated when it is fixed', 'The product team triages the issue'],
        },
        {
          title: 'Complaint or cancellation threat',
          columns: ['Priority raised and routed to a senior agent with the account history', 'A senior agent replies personally'],
        },
        {
          title: 'Ticket about to miss its SLA',
          columns: ['Alert to the team lead and the ticket moved up the queue', 'The team lead reassigns or replies'],
        },
        {
          title: 'Waiting on the customer for three days',
          columns: ['A reminder, then the ticket is closed with an easy way to reopen it', 'Nobody, unless the customer replies'],
        },
      ],
    },

    // ========== BY TOOL ==========
    {
      type: 'grid',
      eyebrow: 'By tool',
      tone: 'paper',
      heading: 'Help Desk Automation in Zendesk, Freshdesk, Intercom, HubSpot, Gorgias and Salesforce',
      subheading:
        'Our rule: build inside the help desk your team already uses, and add outside tools only where it cannot reach. Features and billing below are as published in December 2026 and depend on your plan.',
      columns: ['Help desk', 'Built-in automation', 'How its AI is billed', 'Where we add a workflow'],
      items: [
        {
          title: 'Zendesk',
          columns: [
            'Triggers run when a ticket is created or updated; automations are time-based and run about once an hour; macros, SLA policies and routing',
            'AI agents are billed per automated resolution, with a small allowance included per agent on each plan',
            'Taxonomy, SLA design, order and billing lookups, and actions in your other systems',
          ],
        },
        {
          title: 'Freshdesk',
          columns: [
            'Rules for new tickets, rules for updates and time-based rules, plus SLA policies and canned responses',
            'Freddy AI Agent is billed in sessions; Freddy AI Copilot for agents is a per-agent add-on',
            'Routing beyond the built-in rules, data from your store or product, and reporting',
          ],
        },
        {
          title: 'Intercom',
          columns: [
            'Workflows for chat and email, inbox rules, SLAs, and the Fin AI agent, which can also run on top of Zendesk or Salesforce',
            'Fin is billed per outcome, at most once per conversation, including confirmed resolutions and some hand-offs',
            'Procedures that act in your systems, hand-off rules and measuring what Fin resolves',
          ],
        },
        {
          title: 'HubSpot Service Hub',
          columns: [
            'Ticket pipelines, workflows, SLAs and a help centre, with tickets on the same records as sales and marketing',
            'The customer agent is billed in HubSpot credits per resolved conversation',
            'Ticket routing rules, connections to order and product systems, and reporting. See [HubSpot automation](/platforms/hubspot-automation-services)',
          ],
        },
        {
          title: 'Gorgias',
          columns: [
            'Rules, macros and order actions for Shopify and other e-commerce stores',
            'AI Agent is billed per automated interaction; if a person replies within 72 hours it is billed as a normal ticket',
            'Returns and refund rules, carriers and warehouse data, and escalation paths',
          ],
        },
        {
          title: 'Salesforce Service Cloud, or no help desk yet',
          columns: [
            'Service Cloud has omni-channel routing, entitlements and Agentforce; smaller teams often start from a shared inbox',
            'Agentforce is billed in Flex Credits per action, per conversation or per user',
            'For a shared inbox or a help desk that cannot reach your systems, workflows in Zapier, Make or n8n. See [support automation with Zapier](/platforms/zapier-automation-services)',
          ],
        },
      ],
    },

    // ========== TRIAGE AND ROUTING ==========
    {
      type: 'text',
      eyebrow: 'Triage and routing',
      tone: 'secondary',
      heading: 'Ticket Taxonomy, Routing and SLAs: Where Help Desk Automation Succeeds or Fails',
      content: [
        'Switching on a help desk\'s AI takes an afternoon. What decides whether support automation works is the structure underneath it, and most help desks have grown it by accident. We set it up first:',
        '• **A short ticket taxonomy.** A small set of topics that agents and reports both use, each with an owner. Forty overlapping tags make routing and reporting meaningless.\n• **Required fields with sources.** Order number, product, plan and customer tier filled from your systems where possible, not typed by agents or guessed by AI.\n• **Routing rules you can read.** Who gets what by topic, product, language, customer tier and skill, what happens out of hours, and a default queue that someone actually owns.\n• **SLAs per type and tier.** First reply and resolution targets that match what you promise, with business hours, holidays and pauses while waiting on the customer.\n• **Macros and templates kept current.** Standard replies owned and reviewed, because AI drafts and automations reuse them.\n• **A help centre that answers the top questions.** The articles behind your most common tickets checked and rewritten before anything is automated, because AI answers are only as good as the content they read.',
        'We keep these rules in the help desk itself, where your support lead can see and change them, and document every automation so nothing runs that nobody can explain.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Support Automation for an Online Retailer With a Five-Person Team',
      content: [
        'Take an online retailer with five support agents, a Shopify store and one shared inbox. Around half the messages ask where an order is. Returns arrive by email with no order number, chat is answered when someone has a minute, and the Monday backlog means weekend customers wait two days for a reply.',
        '1. **One help desk:** email, the contact form, chat and Instagram messages become tickets in one help desk, each matched to the customer and their orders.\n2. **Classify:** each ticket is tagged as order status, return, damaged item, product question or other, and the order number is found from the message or the customer\'s email address.\n3. **Order status:** order-status questions get the current status and tracking link from the store, by chat or email. Late, lost or stuck parcels go to an agent instead.\n4. **Returns:** return requests inside the policy get the return instructions and label; anything outside it, or over a set value, goes to an agent to approve.\n5. **Damaged items:** the customer is asked for a photo, and the ticket goes to a senior agent with the order and photo attached.\n6. **Agents:** every other ticket reaches an agent with a summary and a suggested reply drawn from the help centre, which they edit and send.\n7. **Learn:** each week, questions the help centre could not answer are listed so someone can write the missing article.',
        'Agents start Monday on damaged items, complaints and product questions instead of tracking numbers. The same pattern suits [e-commerce businesses](/industries/ai-automation-for-ecommerce), [SaaS companies](/industries/ai-automation-for-saas) and anyone with a few dominant ticket types. This example is an illustration, not a client case. For order handling behind the scenes, see [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation).',
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'paper',
      heading: 'Does Customer Support Automation Work? What the Research Says',
      content: [
        'The strongest evidence is about helping agents, not replacing them, and the clearest warnings come from customers:',
        '• **AI assistance for agents.** In a study of 5,172 customer support agents, published in the Quarterly Journal of Economics in 2025, access to an AI assistant raised issues resolved per hour by 15% on average. Less experienced agents improved most in both speed and quality; the most experienced saw small speed gains and a small drop in quality.\n• **What customers say.** In a Gartner survey of 5,728 customers published in July 2024, 64% said they would prefer companies did not use AI for customer service, and their top worry was that it would become harder to reach a person. In August 2026 Gartner reported that 87% of customers say companies using generative AI for service must provide access to a human agent.\n• **What happens when it goes too far.** Klarna announced in February 2024 that its AI assistant was doing the work of 700 full-time agents. In May 2025 its chief executive told Bloomberg that the focus on cost had led to lower quality, and the company began hiring people again so customers could always reach a person.',
        'So we start where the evidence is strongest: routing, summaries, drafts and lookups that make agents faster, and automated answers for the narrow set of questions your content answers well, always with a person one step away.',
        'You will see sharper claims everywhere, such as "AI resolves 80% of tickets", "67% of customers prefer self-service" or "it costs five times more to win a customer than keep one". The first is a Gartner forecast for 2029, not a current result; we could not trace the others to a published study, so we do not use them. In the audit we measure your own figures.',
      ],
    },

    // ========== AI ANSWERS ==========
    {
      type: 'text',
      eyebrow: 'AI answers',
      tone: 'ink',
      heading: 'Where AI Helps in Customer Support, and Where It Must Not Decide',
      content: [
        'AI is useful for the reading and writing in support: working out what a message is about, summarising a long thread, finding the right help article, drafting a reply in your tone, and answering common questions that your content answers well.',
        'It is risky when it is allowed to make things up. In February 2024, a Canadian tribunal ordered Air Canada to compensate a customer after its website chatbot described a refund policy that did not exist. The airline argued the chatbot was responsible for its own words; the tribunal called that a remarkable submission and held the company responsible for everything on its website, chatbot included. OWASP\'s 2026 list of the top risks for AI applications puts prompt injection, where text in a message steers the AI, first.',
        'So our rules are simple:\n• **Answers come only from approved content:** your help centre, policies and the customer\'s own records. If the answer is not there, the customer goes to a person.\n• **Actions have limits.** Refunds, credits and account changes happen only within limits you set in writing, and anything above them needs a person.\n• **A person is always one step away:** on request, when the AI is unsure, when the customer is frustrated, and for complaints, with the conversation and a summary passed on.\n• **Messages cannot give instructions.** Text in a ticket or attachment cannot change what the AI is allowed to do.\n• **Every AI answer is logged and sampled** so your team can check what it said and fix the content behind it.',
        'For the software side of AI support, see [AI customer support](/products/ai-customer-support) and [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation). For how AI agents compare with fixed workflow steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== DISCLOSURE AND LAW ==========
    {
      type: 'text',
      eyebrow: 'Disclosure and law',
      tone: 'paper',
      heading: 'Telling Customers They Are Talking to AI: EU, US and Accessibility Rules',
      content: [
        'Support automation now sits under a few specific rules, as of December 2026:',
        '• **European Union, AI disclosure.** Under [Article 50 of the EU AI Act](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50), people must be told when they are interacting with an AI system unless it is obvious. This has applied since 2 August 2026. The 2026 amendments to the Act (Regulation 2026/1744) delayed the high-risk obligations but did not delay this one.\n• **United States, state laws.** California has banned using a bot to mislead people online about its artificial identity in order to sell something since July 2019, and states including Maine and Utah have added their own chatbot disclosure rules. A clear disclosure at the start of the conversation is the simple way to meet them.\n• **European Union, accessibility.** The European Accessibility Act has applied to e-commerce and other consumer services since 28 June 2025, which covers the websites and support channels customers use to get help. Microenterprises providing services are exempt.\n• **A right to reach a person.** In November 2026 the European Commission proposed a Digital Fairness Act that addresses customers being unable to reach a human for customer service. It is a proposal, not law, but it points the same way as the customer research.',
        'Our default is simple: every AI conversation says it is an AI at the start and offers a person. Your legal adviser confirms the rules for your business and markets. We do not provide legal advice. For data protection, we keep personal data in your help desk and connected systems and set the AI tools up so customer conversations are not used to train their models where the vendor allows it.',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Is Your Support Team Ready to Automate? Five Questions',
      content: [
        'Automating a messy help desk sends customers to the wrong place faster. We ask these questions in the audit, in this order, before recommending anything.',
        'If you are still choosing a help desk or AI tools, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design before anything is built.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating support: if requests arrive in several inboxes and tools, set one help desk of record first; if tickets are tagged inconsistently or not at all, agree a ticket taxonomy with few topics and clear owners; if your help content is out of date, fix the top articles first because AI answers only as well as they read; if you get only a handful of tickets a day, use the help desk\'s own rules; and if answers need refunds, credits or account changes, decide in writing what may be automated and its limits.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Customer Support Automation: Six Phases, Each With a Gate',
      content: [
        'Customer support automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we read a sample of real tickets with your support lead to agree the taxonomy, routing, SLAs and exactly what AI may answer or do. And before go-live, we replay past tickets through the new rules and answers, including the awkward ones: angry customers, mixed questions, wrong order numbers, other languages and messages written to trick an AI.',
        'How long each phase takes depends on the number of channels, ticket types and connected systems, the state of your help content and how quickly access is given, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a customer support automation project with the gate after each: discovery (channels, volumes, top ticket types, help content and current metrics), strategy and design (taxonomy, routing, SLAs, macros, AI scope and hand-off rules approved by the support lead), development (rules, workflows and AI built in your help desk and accounts), testing on real past tickets, edge cases, angry and urgent messages (agents sign off), deployment one channel or ticket type at a time, and monitoring of resolution, reopens, hand-offs, answer quality and content gaps.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Support Team',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We map channels and volumes, read a sample of tickets, find the top ticket types, review the help centre and record current response, resolution and satisfaction figures',
            'Agreement on the first ticket types and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define the taxonomy, fields, routing, SLAs, macros, what AI may answer or do, hand-off rules and the help articles to fix',
            'Your support lead approves the rules and AI scope in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build rules, workflows, integrations and AI in your help desk and accounts your business owns',
            'Automations work on a set of past tickets',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Past tickets replayed, plus edge cases: angry, urgent, mixed and foreign-language messages, missing data and attempts to trick the AI',
            'Agents sign off on routing, answers and hand-offs',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live one channel or ticket type at a time, with agents briefed on what changed and how to override it',
            'A named owner for the rules and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review resolution, reopens, hand-offs, answer quality and content gaps. Scope and terms are agreed per project',
            'Regular review and the next ticket type',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If Support Automation Is Working',
      content: [
        'Products, policies and prices change, and each change touches the help centre, the macros and the AI. These are the measures we review with clients, against your own figures from before launch:',
        '• **Resolution, not deflection:** tickets solved without an agent that stay solved. A conversation that ends without a ticket is not the same as a customer who got their answer.\n• **Reopens and repeat contacts:** customers who come back about the same issue within a few days, by channel and by ticket type.\n• **Satisfaction on automated answers:** survey results for AI and self-service answers compared with agent answers.\n• **Hand-offs:** conversations passed to a person, why, and how long the customer waited.\n• **Routing quality:** tickets reassigned after routing, and tickets left in the default queue.\n• **SLA performance:** first reply and resolution times by type and tier, and breaches.\n• **Content gaps:** questions the help centre and AI could not answer, turned into articles.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your help desk, AI and workflow tool providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Common Support Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons support automation backfires, and customers learn to type "agent" until someone answers.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'A bot with no way out',
          columns: [
            'Customers loop, get angry and come back on another channel, now harder to help',
            'A person on request, on low confidence and on frustration, with the conversation passed on',
          ],
        },
        {
          title: 'Automating a messy taxonomy',
          columns: [
            'Tickets land in the wrong queue and get passed around; SLAs are missed',
            'Agree topics, owners and routing rules first; measure reassignments',
          ],
        },
        {
          title: 'Counting deflection, not resolution',
          columns: [
            'Tickets look closed, but customers return with the same problem',
            'Measure reopens, repeat contacts and satisfaction on automated answers',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common customer support automation mistakes: a bot with no way out, avoided by passing customers to a person on request, on low confidence and on frustration; automating a messy taxonomy, avoided by agreeing topics, owners and routing rules first and measuring reassignments; and counting deflection instead of resolution, avoided by measuring reopens, repeat contacts and satisfaction on automated answers.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Customer Support Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is triage, routing and SLAs in a single help desk, and another is AI answers across chat, email and phone connected to orders, billing and product systems. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Help desk, AI and workflow subscriptions are paid by you directly to each provider, so there is no per-ticket or per-resolution mark-up.',
        'What moves the cost:',
        '• **Channels.** Email and forms are simplest; chat, phone, WhatsApp and social each add a flow.\n• **Ticket types and rules.** Each type with its own routing, SLA and answer adds design and testing.\n• **Connected systems.** Order, billing, CRM, product and identity systems each add connections, and actions such as refunds add controls.\n• **Help content.** A help centre that needs rewriting before AI can use it adds work up front, and pays back every month after.\n• **AI answers and actions.** Answering and acting for customers needs approved content, limits, hand-off rules and more testing than drafting for agents.\n• **Languages and hours.** Several languages, regions and out-of-hours rules add routing and testing.',
        'Also budget for your help desk\'s own AI charges, which several vendors now bill per automated resolution or by usage. The cheapest way to find out is the [free automation audit](/free-automation-audit). We read a sample of your tickets, look at your help desk and content, tell you what to automate first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on Customer Support Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of a sample of tickets, your help desk, content and channels, with a plain answer on what to automate first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Help desk clean-up',
          columns: [
            'Taxonomy, fields, routing, SLAs, macros and the top help articles set up properly, ready for automation',
            'Help desks that grew without a plan',
          ],
        },
        {
          title: 'Single ticket-type automation',
          columns: [
            'One ticket type automated end to end, such as order status or returns, from intake to resolution and reporting',
            'Teams that want proof before going further',
          ],
        },
        {
          title: 'Support automation programme',
          columns: [
            'Several channels and ticket types, AI answers and agent assist, connected to your other systems',
            'Growing teams with high volume across channels',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with content, rule and AI changes as products and policies change',
            'Teams whose products or policies change often',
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
        'We would rather say no early than build a wall between your customers and your team. We are probably not the right partner if:',
        '• **You want to remove the option to reach a person.** Every customer journey we build has a route to a human.\n• **You get only a handful of tickets a day.** Your help desk\'s built-in rules and a good help centre are enough, and we will say so.\n• **You need outsourced agents.** We automate and improve your support operation; we do not staff a support desk.\n• **You need a help desk chosen and migrated.** We build in the help desk you have; we do not run help desk migrations.\n• **You want AI to give medical, legal or financial advice.** Our support AI answers only from approved content and passes the rest to a person.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Help Desk Built-Ins, an AI Support Vendor, More Agents or Clickmasters',
      subheading: 'Four common routes to faster support, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Switch on your help desk\'s built-ins',
          columns: [
            'Triggers, macros, SLAs and AI features already paid for or a click away',
            'Someone still has to design the taxonomy, rules and content, and connections to your other systems are limited',
          ],
        },
        {
          title: 'Buy an AI support product',
          columns: [
            'Fast to try, strong at answering from a help centre',
            'Priced per resolution or by usage, and actions in your own systems, routing and reporting are often left to you',
          ],
        },
        {
          title: 'Hire more agents',
          columns: [
            'People on every ticket, good with exceptions and upset customers',
            'Costly to scale, slow to hire and train, and repetitive work still takes most of their day',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Taxonomy, routing, SLAs, content, AI and connections designed together, on tools you own',
            'Costs more up front than switching on a feature. Needs time from your support lead to agree rules and test',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **AI support software:** [AI customer support](/products/ai-customer-support), [AI customer support software](/products/ai-customer-support/ai-customer-support-software), [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation), [AI chatbot software](/products/ai-customer-support/ai-chatbot-software) and [AI voice agent](/products/ai-customer-support/ai-voice-agent).\n• **Channels and assistants:** [AI chatbot development](/services/ai-chatbots), [AI voice agent development](/services/ai-voice-agents) and [AI knowledge assistants](/services/ai-knowledge-assistants).\n• **By platform:** support automation with Zapier, [Zapier automation](/platforms/zapier-automation-services), [HubSpot automation](/platforms/hubspot-automation-services) and [n8n automation](/platforms/n8n-automation-services).\n• **Next to support:** [CRM automation](/solutions/crm-automation), [appointment booking automation](/solutions/appointment-booking-automation) and [AI workflow automation services](/services/ai-workflow-automation).\n• **Guides:** [support ticket triage automation](/blog/support-ticket-triage-automation), [shared inbox automation](/blog/shared-inbox-automation), [omnichannel customer support](/blog/omnichannel-customer-support), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Customer Support Automation FAQs',
      items: [
        {
          title: 'What is customer support automation?',
          description:
            'Customer support automation uses help desk rules, integrations and AI to handle the repetitive parts of support without an agent doing each step by hand. It brings every channel into one help desk, classifies and routes tickets, answers common questions from approved content, keeps customers updated, tracks SLAs and passes anything that needs judgment to a person with the context attached.',
        },
        {
          title: 'What parts of customer support should be automated first?',
          description:
            'Start with the ticket types that are frequent, predictable and answered from data you already hold, such as order status, password resets, opening hours and simple returns, plus the work around every ticket: tagging, routing, SLA alerts and status updates. Complaints, complex problems and anything involving judgment or exceptions should stay with people.',
        },
        {
          title: 'Do we need to switch help desks to automate support?',
          description:
            'Usually not. Zendesk, Freshdesk, Intercom, HubSpot, Gorgias and Salesforce all have their own rules, SLAs and AI features, and we build inside the one you use. Where it cannot reach a system, such as your store, billing or product database, we connect it with Zapier, Make, n8n or an API.',
        },
        {
          title: 'How does automated ticket routing work?',
          description:
            'Each new ticket is classified by topic, product, urgency, language and customer, using rules, data from your systems or AI, and then assigned to the right queue or person by rules your support lead can read. The quality depends on a short, agreed list of topics with owners, so we set that up first and measure how often tickets are reassigned.',
        },
        {
          title: 'Can AI answer customer questions accurately?',
          description:
            'For questions your help centre and records answer well, yes, if the AI is limited to that approved content and sends everything else to a person. It should not invent policies: in 2024 a Canadian tribunal held Air Canada responsible for a refund policy its chatbot made up. We test AI answers on your past tickets before launch and sample them after.',
        },
        {
          title: 'Will customers still be able to reach a person?',
          description:
            'Yes. Every journey we build has a route to a person: on request, when the AI is not sure, when the customer is frustrated, and for complaints or sensitive topics. The agent receives the conversation and a summary, so the customer does not have to repeat themselves. Customer research consistently shows this matters to people.',
        },
        {
          title: 'Do we have to tell customers they are talking to AI?',
          description:
            'In the EU, Article 50 of the AI Act has required it since 2 August 2026 unless it is obvious, and several US states have chatbot disclosure laws. Our default is to say it is an AI at the start of every conversation and offer a person, which meets these rules and what customers expect. Your legal adviser should confirm the rules for your markets.',
        },
        {
          title: 'What is the difference between deflection and resolution?',
          description:
            'Deflection counts conversations that ended without reaching an agent. Resolution counts customers whose problem was actually solved. A customer who gives up on a chatbot is deflected but not resolved, and often comes back angrier on another channel. We report resolution, reopens and repeat contacts so automation is judged on outcomes.',
        },
        {
          title: 'How do help desk AI pricing models work?',
          description:
            'Most help desks now charge for AI by outcome or usage rather than only by seat: Zendesk per automated resolution, Intercom Fin per outcome, Gorgias per automated interaction, Freshdesk in sessions and HubSpot in credits. Check how each vendor defines a resolution, because it decides your bill. You pay these vendors directly, with no mark-up from us.',
        },
        {
          title: 'Will support automation replace our agents?',
          description:
            'That is not how we design it. Research on AI assistance found the biggest gains come from helping agents, especially newer ones, resolve more issues per hour. Automation takes the repetitive work, such as tagging, lookups and status questions, so agents spend their time on the conversations that need a person.',
        },
        {
          title: 'How much does customer support automation cost?',
          description:
            'It depends on the channels, ticket types, connected systems, the state of your help content, AI answers and actions, and languages. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit, and help desk and AI subscriptions, including per-resolution fees, are paid by you directly.',
        },
        {
          title: 'How long does a support automation project take?',
          description:
            'It depends on the number of channels, ticket types and connected systems, how much help content needs fixing, and how quickly access and approvals are given. Triage, routing and SLAs in one help desk are much quicker than AI answers across chat, email and phone with refunds and account actions. We go live one channel or ticket type at a time, and the timeline is agreed in your proposal.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Tickets Should Never Reach an Agent',
      subheading:
        'Book a free automation audit. We read a sample of your tickets, look at your help desk, channels and help content, and find where agents lose time and customers wait, then send back which ticket types to automate first, where a person must stay in the loop, and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/customer-support-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const customerSupportAutomation: SolutionPageContent = {
  url: '/solutions/customer-support-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'customer support automation',
  sections: {},
  relatedSolutions: [
    { slug: 'ai-chatbots', title: 'AI Chatbots', description: 'AI chatbots that answer common questions, qualify leads, and route conversations to humans when needed.' },
    { slug: 'ai-voice-agents', title: 'AI Voice Agents', description: 'AI voice agents that answer calls, handle common requests, and route callers to the right person or system.' },
    { slug: 'crm-automation', title: 'CRM Automation', description: 'Keep contacts, deals, owners and activity accurate without re-keying, and follow up on time.' },
  ],
  page: { schema: { name: 'Customer Support Automation', serviceType: 'Customer Support Automation' }, blocks: [] },
  pillar,
};
