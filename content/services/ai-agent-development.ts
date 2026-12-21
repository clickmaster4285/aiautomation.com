// content/services/ai-agent-development.ts
// Service page: /services/ai-agent-development (child of the AI Agents & Assistants pillar, /services/ai-agents-and-assistants).
// Primary keyword: "AI agent development services", with "AI agent development company", "custom AI agent development"
// and "agentic AI development services". Roadmap AIA-02 also gives this page "AI agents for business automation",
// "AI agents for business operations", "AI agents for business applications" and "best AI agents for business automation"
// (each now in an H2). The bare term "AI agents" belongs to /solutions/ai-agents and "AI agents for business" to the
// pillar /products/ai-agents-platforms; the build process and deliverables to /products/ai-agents-platforms/ai-agent-development;
// the agent stack, autonomy levels, enterprise rollout and multi-agent systems to their /products/ai-agents-platforms/* pages.
// Link, do not target. See content/seo-content/ai-agent-development-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-agent-development-seo/. Diagrams: scripts/content-images/pages/ai-agent-development.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old page's testimonials and case studies were unattributed and have been removed.
// Platform and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): research-round-2-2026-12-12.md. Gartner 40% removed (primary 403); EU AI Act Art 14 and
// Annex III examples removed (EUR-Lex not readable); OWASP 2026 date written as "August 2026" (OWASP sources say 3 and
// 4 Aug). Ownership limited to what we write; owner to confirm contracts match. Pass marks, shadow mode and sign-off
// belong to /blog/ai-agent-evaluation-checklist; keep the testing section to how we test.
// 18 Dec 2026 (roadmap AIA-02): cut to about 3,000 words. Removed the phase-gate table, the three-mistakes grid, the
// build/freelancer/us comparison, vendor price figures, the Invariant Labs, tau-bench, EU AI Act and Colorado detail,
// and the four FAQs that repeated the pillar (what is an agent, agent vs workflow, agent vs chatbot, which systems).
// Definitions and agent-vs-chatbot/workflow explanations now live on the pillar; this page keeps build, permissions,
// testing, connection, cost and engagement content. Every fact that remains is unchanged from the checked version.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-agent-development';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiAgentDevelopment: ServiceContent = {
  slug: 'ai-agent-development',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Agent Development Services for Business | Clickmasters',
  metaDescription:
    'AI agent development services: custom agents that read, decide and act in your CRM, inbox and help desk, with narrow access and approval on risky steps.',
  keywords:
    'ai agent development services, ai agent development company, custom ai agent development, agentic ai development services, ai agents for business automation, ai agents for business operations, ai agents for business applications, best ai agents for business automation, ai agent guardrails, human in the loop ai agent',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Agent Development Services: Custom Agents With Human Approval',
      subheading:
        'An AI agent is software that works towards a goal by deciding its next step and using tools, such as looking up a customer, drafting a reply or updating a record. Clickmasters builds agents for one clearly defined task, with access to only the tools that task needs, a person approving risky actions, and a log of every step.',
      stats: [
        { label: 'WORKS IN', value: 'Your CRM, inbox, help desk and internal tools' },
        { label: 'ACCESS', value: 'Only the tools and data the task needs' },
        { label: 'CONTROL', value: 'A person approves risky or outside actions' },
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
      heading: 'AI Agent Development Services at a Glance',
      content: [
        '• **What we build:** agents that handle one task from start to finish inside the systems you already use, such as triaging a shared inbox, preparing orders from emailed purchase orders or updating leads in your CRM.\n• **When an agent is the right tool:** when a step needs judgment. Where every step can be written as a rule, [workflow automation](/services/ai-workflow-automation) is cheaper and more predictable, and we will say so.\n• **How risk is limited:** narrow tools, least-privilege access, human approval on payments, deletions and anything sent outside, and a log of every action.\n• **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Agent Development Services Include',
      content: [
        'Most of the work is not the AI model. It is deciding exactly what the agent may do, connecting it to your systems safely and proving it behaves on real cases. Whether it is called custom AI agent development or agentic AI development services, the work covers six parts:',
        '• **Task and boundaries:** one task with a clear start, finish and list of things the agent must never do.\n• **Tools and integrations:** connections to your CRM, inbox, help desk, ERP or database through their APIs, or through MCP (Model Context Protocol) servers where they fit.\n• **Permissions:** separate credentials for the agent with the least access the task needs.\n• **Approvals and hand-over:** which actions wait for a person, who that person is, and how the case reaches them with full context.\n• **Testing:** a test set of real cases, including the awkward ones, run repeatedly.\n• **Logs and monitoring:** every tool call, approval and failure recorded, with cost per task.',
        'If you are still working out what an agent is and which kind you need, start with our guide to [AI agents for business](/products/ai-agents-platforms), which compares the agents your staff already use, the ones built into your software and custom agents. This page is about building one.',
      ],
      figure: fig(
        'agent-anatomy',
        'How a business AI agent works: a trigger such as a new email, form or ticket starts the task; the agent reads the record, history and rules; it chooses from the tools it was given, each with narrow permissions; payments, deletions and anything sent outside wait for a person to approve; the action is taken and every step logged; and the task ends or is handed to a named person with the full context.',
        1153,
        'An agent can only do what its tools allow, so the tools are the real design decision.'
      ),
    },

    // ========== WHICH KIND OF AI ==========
    {
      type: 'grid',
      eyebrow: 'Which kind of AI',
      tone: 'ink',
      heading: 'AI Agent, Chatbot, Knowledge Assistant, Workflow or RPA?',
      subheading: 'We build all of these. An agent is the right one only when the next step changes from case to case.',
      columns: ['Type', 'Choose it when'],
      items: [
        { title: 'AI chatbot', columns: ['Customers need answers and simple hand-offs. See [AI chatbot development](/services/ai-chatbots)'] },
        { title: 'Knowledge assistant', columns: ['Staff need answers from policies, manuals or past work. See [AI knowledge assistants](/services/ai-knowledge-assistants)'] },
        { title: 'Voice agent', columns: ['The work happens on the phone. See [AI voice agent development](/services/ai-voice-agents)'] },
        { title: 'Workflow with an AI step', columns: ['Every step but one can be written as a rule. See [AI workflow automation services](/services/ai-workflow-automation)'] },
        { title: 'Robotic process automation (RPA)', columns: ['A system has no API and the steps are fixed. See [processes suitable for RPA](/blog/processes-suitable-for-rpa)'] },
        { title: 'AI agent', columns: ['The steps vary from case to case and need judgment, which is what this page covers'] },
        { title: 'Multi-agent system', columns: ['One agent cannot reliably hold all the tools or roles. See [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems)'] },
      ],
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'AI Agents for Business Operations We Build Most Often',
      subheading:
        'AI agents for business processes work best on one task that is done often, follows known steps and has a person who owns the result. Most projects start there.',
      items: [
        {
          title: 'Inbox and Request Triage Agent',
          description:
            'Reads a shared inbox or web form, works out what each request is, looks up the customer, drafts the reply and opens the right ticket or record for a person to check.',
          icon: 'MessageSquare',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Order and Document Intake Agent',
          description:
            'Turns emailed purchase orders, forms or PDFs into draft orders or records, checks them against your price lists and customer data, and sends mismatches to a person.',
          icon: 'FileText',
          link: '/products/ai-document-data-intelligence/intelligent-document-processing',
        },
        {
          title: 'Lead Research and CRM Agent',
          description:
            'Researches new leads from approved sources, fills in missing CRM fields, flags duplicates and drafts first messages for a rep to send.',
          icon: 'TrendingUp',
          link: '/services/ai-lead-generation',
        },
        {
          title: 'Support Resolution Agent',
          description:
            'Looks up orders and account history, proposes a refund, replacement or reply within your policy, and waits for approval above limits you set.',
          icon: 'Headphones',
          link: '/products/ai-customer-support/ai-customer-service-automation',
        },
        {
          title: 'Finance Operations Agent',
          description:
            'Matches invoices to orders and receipts, explains each exception in plain words, and prepares the entry for an accountant to approve.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Reporting and Analysis Agent',
          description:
            'Answers "why did this number move?" by querying approved data sources, then writes a short explanation with the figures it used.',
          icon: 'BarChart3',
          link: '/services/ai-reporting-automation',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'AI Agents for Business Applications: An Order Intake Example',
      content: [
        'Take a wholesale distributor that receives purchase orders by email from a few hundred trade customers, as PDFs, spreadsheets or typed emails, and two people spend their mornings keying them into the ERP.',
        '1. **Trigger:** a new email arrives in the orders inbox.\n2. **Read:** the agent identifies the customer, products, quantities and delivery date.\n3. **Look up:** it checks the customer\'s account, price list and product codes in the ERP. It has read access to these, and nothing else.\n4. **Draft:** it creates a draft sales order. It cannot confirm orders, change prices or email customers.\n5. **Exceptions:** an unknown product code, a price that differs from the price list or an order above an agreed value goes to the order desk with a one-line reason.\n6. **Approve and log:** a person confirms each draft in the ERP, and every step the agent took is in the log.',
        'The order desk now checks drafts and handles exceptions instead of typing. Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.',
      ],
    },

    // ========== GUARDRAILS ==========
    {
      type: 'text',
      eyebrow: 'Guardrails',
      tone: 'paper',
      heading: 'What an Agent May Do: Permissions, Approvals and Limits',
      content: [
        'An agent\'s risk comes from what it can do, not from what it says. The OWASP Top 10 for LLM Applications 2026, published in August 2026, ranks this risk third as "Excessive Agency" (LLM03). OWASP\'s recommended controls are the ones we build with: limit the tools an agent may call "to only the minimum necessary", "require a human to approve high-impact actions", and "implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not."',
        'The most dangerous combination has a name. In June 2025 Simon Willison described the "lethal trifecta": an agent with "access to your private data", "exposure to untrusted content" and "the ability to externally communicate" can be tricked by a hidden instruction into sending your data out. So for every agent we decide:',
        '• **Its own credentials,** with the least access its task needs, never a person\'s login or an admin key.\n• **Read, draft or act** for each tool. Most agents start with read and draft.\n• **Approval points** for payments, refunds, deletions, anything sent outside your company and anything above a value you set.\n• **Limits** on spend, volume, recipients and retries.\n• **No full trifecta without a person:** if an agent reads outside content and can reach private data, sending anything out needs approval.\n• **A stop switch and a full log** of every tool call with its inputs and result.',
      ],
    },

    // ========== TESTING ==========
    {
      type: 'text',
      eyebrow: 'Testing',
      tone: 'secondary',
      heading: 'How We Test AI Agents Before They Act',
      content: [
        'Agents do not always make the same choice twice, so one good run proves little. We collect real examples of the task, including the messy ones, and run each case several times. We check which tools the agent called and with what inputs, not just the result. The test set includes emails and documents that try to give the agent new instructions, and it runs again after every change to the model, the instructions or the tools.',
        'For a checklist you can use with any builder, with pass marks set in advance, shadow mode and a go-live sign-off, see our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
      ],
    },

    // ========== ARCHITECTURE AND INTEGRATION ==========
    {
      type: 'text',
      eyebrow: 'Architecture',
      tone: 'paper',
      heading: 'How We Connect AI Agents for Business Automation to Your Systems',
      content: [
        'Every agent we build has a pinned model, narrow tools, a short memory, a workflow that runs the fixed steps, guardrails and logs. Many teams start with an assistant that only reads, then drafts, before any agent acts; our guide to an [AI assistant connected to company data](/blog/ai-assistant-connected-to-company-data) walks through those stages. Connecting the agent to your systems is where most of the engineering goes:',
        '• **Scoped access.** Each connection gets its own OAuth client or API key with only the scopes it needs. Where a system offers an MCP server, we check it first: the MCP specification says authorization is "OPTIONAL" for MCP implementations.\n• **Checked inputs.** Every tool call is checked against a schema and your business rules before it reaches your system.\n• **Rate limits and safe retries.** Calls are queued near a system\'s API limit, and where the API supports it each write carries a unique request key, so a retry does not create a second order or payment.\n• **Errors become hand-overs.** A failed tool call goes to a person with the context, instead of looping.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'ink',
      heading: 'Choosing the Best AI Agents for Business Automation: Platform or Custom?',
      subheading: 'There is no single best agent. The best route is the simplest one that handles your real cases reliably, and you may already pay for a platform that can run agents.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Workflow tool with AI steps (Zapier, Make, n8n)',
          columns: [
            'Most steps are fixed and one or two need AI',
            'Usage limits and credits per run. Compare them in [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make)',
          ],
        },
        {
          title: 'Microsoft Copilot Studio',
          columns: [
            'Your work runs on Microsoft 365',
            'Credits are consumed per task or response, so cost grows with use, and systems outside Microsoft need connectors',
          ],
        },
        {
          title: 'Salesforce Agentforce',
          columns: [
            'Your customer data and processes live in Salesforce',
            'Billed per conversation or by credits. Work outside Salesforce needs integration. See our [CRM automation](/solutions/crm-automation) work',
          ],
        },
        {
          title: 'Custom agent (what we build)',
          columns: [
            'The task spans several systems, needs rules or approvals a platform cannot express, or data must stay in your own cloud account',
            'You pay for the build and model usage. Vendor tools change: OpenAI shut down its Assistants API on 26 August 2026, so we avoid tying an agent to one vendor\'s tooling',
          ],
        },
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Do you need one?',
      tone: 'paper',
      heading: 'Do You Need an AI Agent? Five Questions First',
      content: [
        'Anthropic\'s "Building effective agents" (December 2024) recommends "finding the simplest solution possible, and only increasing complexity when needed". We ask these five questions in the audit before recommending an agent. The first one sends more projects to plain [workflow automation](/services/ai-workflow-automation) than any other, and the third often points to [robotic process automation](/services/robotic-process-automation) or [data and integration](/services/data-and-integration) work first.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before building an AI agent: if every step fits a fixed flowchart, use workflow automation; if the task is rare or still changing, keep it manual and write the steps down; if the systems lack an API, fix access first with integration or RPA; if one wrong action would be costly or irreversible, have a person approve it; and if a platform you already pay for offers agents, try it on real cases first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Build an AI Agent: Six Phases, Each With a Gate',
      content: [
        'Discovery, design, development, testing, deployment and monitoring, and nothing moves on until its gate is met. Two gates matter most. Before building, you approve in writing the exact list of tools, what each may touch and which actions wait for a person. And before the agent acts on its own, it runs in draft-only or approval mode, so a person checks every decision while the log builds the evidence for widening it. The [AI agent development process](/products/ai-agents-platforms/ai-agent-development) page describes each stage and its deliverables. Timelines depend on the task and the systems, so they are set in your proposal.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI agent project with the gate after each: discovery (real cases, steps, systems and exceptions mapped), strategy and design (you approve tools, permissions, approval points and hand-over), development (narrowly scoped tools, logging and test cases), testing with real and awkward cases run repeatedly (owners sign off), deployment in draft-only or approval mode first (named owner) and monitoring of actions, overrides, failures and cost per task.',
        1163
      ),
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'AI Agent Security, Risk and Compliance',
      content: [
        'An agent acts in your systems with your credentials, so its mistakes are your company\'s actions. Facts were checked on 12 December 2026, and we re-check them for every project.',
        '• **Agent-specific attacks.** OWASP\'s Top 10 for Agentic Applications 2026 sets out a "Least-Agency" principle: "avoid unnecessary autonomy; deploying agentic behavior where it is not needed expands the attack surface without adding value."\n• **Decisions about people.** GDPR Article 22 gives people the right not to be subject to a decision "based solely on automated processing" with legal or similarly significant effects. Our agents prepare such decisions for a person; they do not make them.\n• **Your data and model training.** OpenAI says API data "isn\'t used for training our models, unless you have explicitly opted in", and Anthropic says it will not use inputs or outputs from its commercial products for training by default. We send the model only the data the task needs.\n• **Laws in your market.** If an agent could fall under the EU AI Act or a US state rule on automated decisions, we check the rules for that project with your legal adviser.',
        'These controls reduce risk; they do not remove it, and none of this is legal advice. **Sources:** [OWASP LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), [OWASP Top 10 for Agentic Applications 2026 (PDF)](https://genai.owasp.org/download/52117/), [the lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), [MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [GDPR Article 22](https://gdpr-info.eu/art-22-gdpr/), [OpenAI: your data](https://developers.openai.com/api/docs/guides/your-data) and [Anthropic model training](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: Monitoring, Model Changes and Ownership',
      content: [
        'Your systems and the AI models change, so we review the measures that point to a fix: the share of tasks finished without a person, drafts a person changed or rejected, tool failures, how long approvals wait, and cost per task. Model versions are pinned, instructions are versioned, and a new version runs the full test set and goes live in approval mode first.',
        'You own what we write for you: the code or configuration, instructions, test set and documentation, and the agent and its logs run in accounts you own or control. The AI models and platforms stay under their providers\' terms, and you pay those providers directly.',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'secondary',
      heading: 'What AI Agent Development Costs',
      content: [
        'We do not publish fixed prices, because one project is a single triage agent on a tidy inbox and another touches several systems with strict approval rules. Every proposal ties the fee to concrete deliverables, and platform and AI usage are paid by you directly to each provider. What moves the cost:',
        '• **Number of systems and tools,** each with its own credentials, error handling and tests.\n• **How systems can be reached:** a clean API is quick; older systems may need integration or RPA first.\n• **Risk of the actions:** agents that change records need approval flows and more testing than read-and-draft agents.\n• **Variety of cases,** which sets the size of the test set.\n• **Platform or custom:** configuring a platform you already pay for costs less than a custom build, but limits what it can do.\n• **Running cost:** agents call the model several times per task, so usage per task is estimated in the proposal.',
        'The [free automation audit](/free-automation-audit) tells you whether an agent, a workflow or neither is the right answer, and ends with a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'ink',
      heading: 'Ways to Work With Us on AI Agents',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get'],
      items: [
        { title: 'Free automation audit', columns: ['A review of the task, systems and real cases, with a plain answer on agent, workflow or neither'] },
        { title: 'One-task pilot', columns: ['An agent for one task in draft-only or approval mode, tested on your real cases'] },
        { title: 'Platform agent set-up', columns: ['Tools, permissions, test set and roll-out for an agent on a platform you already license'] },
        { title: 'Custom agent', columns: ['A custom agent across several systems, with its own tools, approvals, logging and documentation'] },
        { title: 'Advisory only', columns: ['Task selection, permission design and a test set your team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)'] },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right Fit',
      content: [
        '• **You want a "fully autonomous" agent from day one.** We start in draft-only or approval mode and widen with evidence.\n• **The agent would need broad admin access.** We build with narrow, separate credentials.\n• **The task makes decisions about people.** Hiring, credit, insurance or benefit decisions without a person reviewing each one are not something we build.\n• **The process is not settled.** If the steps change every week, run them by hand first.\n• **You need a large multi-agent programme.** See [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) for what that involves.',
      ],
    },

    // ========== CHOOSING A PARTNER ==========
    {
      type: 'text',
      eyebrow: 'Choosing a partner',
      tone: 'secondary',
      heading: 'How to Choose an AI Agent Development Company',
      content: [
        'Whoever builds your agent, a good AI agent development company will answer these in writing before you sign:',
        '1. **Which task, and what counts as done?**\n2. **What may the agent do,** and which actions wait for a person?\n3. **Whose credentials does it use?**\n4. **How is it tested,** on which real cases and against which pass marks?\n5. **What does each task cost to run?**\n6. **What happens when the model changes?**\n7. **What do you keep if you part ways?**',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'ink',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), [AI chatbot development](/services/ai-chatbots), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI voice agent development](/services/ai-voice-agents) and [AI lead generation](/services/ai-lead-generation).\n• **When an agent is not the answer:** [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [custom AI development](/services/custom-ai-development).\n• **Agent topics in depth:** [AI agents for business](/products/ai-agents-platforms), [AI agents](/solutions/ai-agents) and [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents).\n• **Platforms:** [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) and [HubSpot](/platforms/hubspot-automation-services) automation services.\n• **Guides:** [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants), the [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist) and [AI agent memory design](/blog/ai-agent-memory-persistent-context).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Agent Development Services FAQs',
      items: [
        {
          title: 'What do AI agent development services include?',
          description:
            'Choosing one task and its boundaries, building tools that connect to your systems with narrow access, deciding which actions need approval, writing the instructions, building a test set of real cases, launching in draft-only or approval mode, and monitoring actions, overrides and cost after launch. You own what we write for you: the code or configuration, instructions, test set and documentation.',
        },
        {
          title: 'What are the best AI agents for business automation?',
          description:
            'There is no single best one. For a task that lives inside one system, that software\'s built-in agent is usually the quickest option. For mostly fixed steps, a workflow with one AI step is cheaper and more predictable. A custom agent is worth building when the task crosses several systems or needs rules a platform cannot follow. Judge any option on your own real cases.',
        },
        {
          title: 'Can a person approve what the agent does?',
          description:
            'Yes, and we build that in from the start. You choose which actions wait for a person, for example payments, deletions, anything sent to a customer, or anything above a value. The person sees the proposed action, the reason and the source data, and can approve, change or reject it. Every decision is logged.',
        },
        {
          title: 'How do you stop an agent doing something harmful?',
          description:
            'By limiting what it can do rather than trusting what it decides. Each tool does one job with its own narrow credentials, risky actions need approval, spending and volume have limits, and text from emails or documents is treated as data, not as instructions. We test with attempts to misuse it before launch.',
        },
        {
          title: 'How reliable are AI agents?',
          description:
            'Less reliable than fixed workflows, which is why we test them differently. The same agent can make different choices on the same input, so each test case is run several times and we measure how often it succeeds. Agents start in draft-only or approval mode and get more room only where the results support it.',
        },
        {
          title: 'Which AI models and frameworks do you use?',
          description:
            'We choose per project from models by OpenAI, Anthropic and Google, and from frameworks and platforms that fit your systems and team, rather than a fixed stack. We avoid locking the agent to one model where we can, so it can be moved if prices, quality or terms change. The choice is written into the design for you to approve.',
        },
        {
          title: 'How much does AI agent development cost?',
          description:
            'Cost depends on the number of systems and tools, how they can be reached, how risky the actions are, how varied the cases are, and whether we configure a platform agent or build a custom one. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and model usage are paid by you.',
        },
        {
          title: 'How long does it take to build an AI agent?',
          description:
            'It depends mostly on the systems and how quickly access is granted. One task on a system with a clean API is much quicker than several older systems. We launch in draft-only or approval mode first, so you see real results early. The timeline is agreed in your proposal.',
        },
        {
          title: 'Who owns the agent and its data?',
          description:
            'What we write for you is yours: the code or configuration, instructions, test set and documentation. The agent and its logs run in accounts you own or control. The AI models, platforms and connectors stay under their providers\' licenses and terms, and you pay those providers directly. If you stop working with us, your team or another partner can take it over using the documentation we hand over.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With One Task Your Team Does Every Day',
      subheading:
        'Book a free automation audit. We look at the task, the systems it touches and real examples of the work, then tell you whether an agent, a plain workflow or neither is the right answer, and send a scoped proposal. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
