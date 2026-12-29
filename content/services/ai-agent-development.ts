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
// 29 Dec 2026: positioned as the "hire a company to build it" page. The agent/chatbot/RPA comparison went (the pillar's
// routing table owns it), "At a glance" and the six-part list were replaced by the services we offer, and an engineering
// table, a run-log demonstration, cost levels, an estimate checklist and answers to the buyer questions were added.
// Capabilities (frameworks, systems, retrieval, tracing) repeat only what /products/ai-agents-platforms/* already states.
// Cost levels are relative on purpose: the owner's decision is not to publish prices.
// 29 Dec 2026 (second pass): cost moved up, own control-test results added (public/downloads), link list cut, sources rechecked.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  ogImageAlt: 'AI agent development services from Clickmasters: custom agents that work in your systems with human approval on risky steps',
  schema: { serviceType: 'AI agent development', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-29',
  conversion: {
    formIntro: 'No pitch. A free 30-minute call about one task: the steps, the systems it touches and whether an agent is the right tool at all.',
    messagePlaceholder: 'Which task should the agent take on? e.g. enter emailed orders into our ERP (optional)',
    barNote: 'Free 30-minute call about one task',
    barText: 'Request an Estimate',
  },
  title: 'AI Agent Development Services for Business | Clickmasters',
  metaDescription:
    'AI agent development services: we design, build, integrate and run custom agents in your CRM, inbox and ERP, with human approval and a scoped quote.',
  keywords:
    'ai agent development services, ai agent development company, custom ai agent development, agentic ai development services, ai agents for business automation, ai agents for business operations, ai agents for business applications, best ai agents for business automation, ai agent guardrails, human in the loop ai agent',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Agent Development Services: Custom Agents With Human Approval',
      subheading:
        'We design, build and maintain custom AI agents that take one task off your team, such as entering emailed orders or triaging a shared inbox. Each agent works in your own systems, uses only the tools its task needs, and waits for a person before any risky step.',
      stats: [
        { label: 'WORKS IN', value: 'Your CRM, inbox, help desk and internal tools' },
        { label: 'ACCESS', value: 'Only the tools and data the task needs' },
        { label: 'CONTROL', value: 'A person approves risky or outside actions' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Request a Project Estimate', link: '/free-automation-audit', primary: true },
        { text: 'See what drives the cost', link: '#ai-agent-development-cost-four-levels-of-complexity' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What you can hire us for',
      tone: 'ink',
      heading: 'What Our AI Agent Development Services Include',
      content: [
        'An AI agent is software that works toward a goal by choosing its next step and using tools, such as looking up a customer or drafting a record. Most of the work is not the AI model. It is deciding exactly what the agent may do, connecting it to your systems safely and proving it behaves on real cases. You can bring us in for the whole build or for one part of it:',
        '• **Custom AI agent development:** an agent for one task, built around your rules and systems, from design and build to launch.\n• **Agentic workflow automation:** a workflow that runs the fixed steps, with an agent handling only the step that needs judgment. If every step can be a rule, plain [workflow automation](/services/ai-workflow-automation) is cheaper.\n• **Agents on a platform you own:** set-up, permissions and testing for an agent in software you already license.\n• **Integrations and tools:** connections to your CRM, ERP, help desk, inbox or database through APIs, webhooks or MCP (Model Context Protocol) servers.\n• **Multi-agent designs:** several agents with separate roles, scoped only when one agent cannot do the job reliably. See [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems).\n• **Review of an existing agent:** tests, logging, tighter permissions and documentation for a stalled pilot or an agent another team built.',
        'Not sure an agent is what you need? Our [AI agents and assistants](/services/ai-agents-and-assistants) page compares agents with chatbots, voice agents and knowledge assistants.',
      ],
      figure: fig(
        'agent-anatomy',
        'How a business AI agent works: a trigger such as a new email, form or ticket starts the task; the agent reads the record, history and rules; it chooses from the tools it was given, each with narrow permissions; payments, deletions and anything sent outside wait for a person to approve; the action is taken and every step logged; and the task ends or is handed to a named person with the full context.',
        1153,
        'An agent can only do what its tools allow, so the tools are the real design decision.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'paper',
      heading: 'AI Agents for Business Operations: Six We Build',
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
      tone: 'paper',
      heading: 'AI Agents for Business Applications: An Order Intake Example',
      content: [
        'Take a wholesale distributor that receives purchase orders by email from a few hundred trade customers, as PDFs, spreadsheets or typed emails, and two people spend their mornings keying them into the ERP.',
        '1. **Trigger:** a new email arrives in the orders inbox.\n2. **Read:** the agent identifies the customer, products, quantities and delivery date.\n3. **Look up:** it checks the customer\'s account, price list and product codes in the ERP. It has read access to these, and nothing else.\n4. **Draft:** it creates a draft sales order. It cannot confirm orders, change prices or email customers.\n5. **Exceptions:** an unknown product code, a price that differs from the price list or an order above an agreed value goes to the order desk with a one-line reason.\n6. **Approve and log:** a person confirms each draft in the ERP, and every step the agent took is in the log.',
        'The order desk now checks drafts and handles exceptions instead of typing. Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.',
      ],
      visuals: [
        {
          kind: 'run-log',
          title: 'Agent run log: one order with a price mismatch',
          meta: ['Order PO-2217 (synthetic)', 'Trigger: email with PDF, 08:14', 'Status: waiting for the order desk'],
          steps: [
            { label: 'Read the purchase order', actor: 'AI', detail: 'Customer, delivery date and four order lines found in the PDF.', status: 'done' },
            { label: 'Look up the customer and price list', actor: 'Tool: ERP, read only', detail: 'Customer matched. Lines 1, 2 and 4 agree with the price list.', status: 'done' },
            { label: 'Check line 3', actor: 'Rules', detail: 'The order says 14.20 per unit and the price list says 15.60. The agent may not change prices, so the line is flagged.', status: 'review' },
            { label: 'Create the draft sales order', actor: 'Tool: ERP, drafts only', detail: 'Draft saved with line 3 marked and the original email attached.', status: 'done' },
            { label: 'Approve or correct', actor: 'Person', detail: 'The order desk sees the draft, the reason and the source line, then decides.', status: 'waiting' },
          ],
          note: 'What the order desk would see when the agent stops at a limit. All names, numbers and prices are invented.',
        },
      ],
    },

    // ========== COST ==========
    {
      type: 'grid',
      eyebrow: 'Cost levels',
      tone: 'paper',
      heading: 'AI Agent Development Cost: Four Levels of Complexity',
      subheading: 'Use these levels to judge the size of your project. They compare effort, lowest first. They are not packages or price bands.',
      columns: ['Level', 'Typical scope', 'What adds to the cost'],
      items: [
        { title: 'Level 1: agent on a platform you own', columns: ['One task inside software you already license, or a workflow tool with an AI step', 'Set-up, permissions and testing. The platform\'s own usage charges continue after launch'] },
        { title: 'Level 2: custom agent for one task', columns: ['One or two systems with clean APIs. The agent reads and drafts, and a person approves', 'Building the tools, a test set from your real cases, logging and the approval step'] },
        { title: 'Level 3: agent across several systems', columns: ['Three or more systems, documents to search and records to change', 'More credentials and error handling, retrieval over your documents, and more testing because it can act'] },
        { title: 'Level 4: enterprise or multi-agent system', columns: ['Several departments or cooperating agents, strict access rules and audit needs', 'Security review, single sign-on, hosting in your own cloud, more test cases per role and staged roll-out'] },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Your estimate',
      tone: 'ink',
      heading: 'What Your Budget Should Cover and How to Get an Estimate',
      content: [
        'We do not publish fixed prices, because projects differ too much in scope and risk. Every proposal ties the fee to concrete deliverables. Platform and AI usage are paid by you directly to each provider, so plan for the build and for running it:',
        '• **Integrations:** a clean API is quick. Older systems, or slow access to them, can cost more than the agent itself.\n• **Model choice:** larger models cost more per task. We test whether a smaller one meets the same pass mark before you commit.\n• **Hosting and platform fees:** a low-code plan, or servers and storage in your own cloud account.\n• **Model usage after launch:** an agent calls the model several times per task, so we estimate usage per task in the proposal and measure it in testing. As an illustration, a task that makes five calls of 4,000 input and 400 output tokens each costs about $0.06 on Claude Sonnet 5.6 or $0.003 on Claude Haiku 5.5 at [Anthropic\'s list prices](https://platform.claude.com/docs/en/about-claude/pricing) on 29 December 2026. That is the model\'s charge only, not our fee.\n• **Maintenance:** re-testing when a model or connected system changes, reviewing logs and adjusting rules.\n• **Timeline:** system access, agreed pass marks, real examples and approvals usually set the pace, more than the AI work does.',
        'To estimate your project, it helps to have:',
        '• The task, and roughly how often it happens each week\n• The systems it touches, and whether each has an API\n• Five to ten real examples, including awkward ones (remove personal data first)\n• Which actions need a person\'s approval, and who that person is\n• Any security, hosting or legal requirements',
        'Missing some of that is fine; the first call is where we work it out. [Request a project-specific estimate](/free-automation-audit). You get a plain answer on agent, workflow or neither, and a scoped proposal if there is a fit.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'paper',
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

    // ========== ENGINEERING ==========
    {
      type: 'grid',
      eyebrow: 'Engineering',
      tone: 'ink',
      heading: 'AI Agent Architecture: How We Engineer Each Part',
      subheading: 'The technical decisions behind an agent, and what each one means for the business that relies on it.',
      columns: ['Part of the agent', 'How we build it', 'What it means for you'],
      items: [
        { title: 'Orchestration', columns: ['A workflow runs the fixed steps, and the model decides only where judgment is needed. One agent is the default.', 'Fewer places to go wrong and less model usage per task'] },
        { title: 'Tool calling', columns: ['The model never touches your systems directly. It asks for a named tool with set inputs, and our code checks the request before running it.', 'A request outside the rules is refused before it reaches your CRM or ERP'] },
        { title: 'Retrieval (RAG)', columns: ['The agent looks up the policy, price list or record that applies to each case and keeps a reference to the source.', 'Decisions rest on your current information, and a reviewer can check where they came from'] },
        { title: 'Context and memory', columns: ['Each run receives only what the case needs. Anything kept between runs is stored on purpose, with a rule for deleting it. See [AI agent memory design](/blog/ai-agent-memory-persistent-context).', 'Less of your data exposed, and no surprises from old conversations'] },
        { title: 'Models', columns: ['Models from OpenAI, Anthropic and Google, or open-source models, compared on your own test cases and pinned to a version.', 'You see quality against cost before choosing, and can switch later'] },
        { title: 'Frameworks', columns: ['A low-code platform such as [n8n](/platforms/n8n-automation-services) where it is enough. Code with LangChain, LlamaIndex or a vendor agent SDK where it is not.', 'Your team can maintain what we hand over'] },
        { title: 'Failure handling', columns: ['Time limits, retry limits and a fallback route. A failed step goes to a named person with the case so far, instead of looping.', 'Work is not lost or repeated when a system is down'] },
        { title: 'Observability', columns: ['Every run is traced: the request, each decision, the tools called, what they returned and the cost.', 'You can answer "why did it do that?" for any case'] },
      ],
    },

    // ========== ARCHITECTURE AND INTEGRATION ==========
    {
      type: 'text',
      eyebrow: 'Integrations',
      tone: 'paper',
      heading: 'How We Connect AI Agents for Business Automation to Your Systems',
      content: [
        'We connect agents to CRMs such as Salesforce, HubSpot and Zoho, ERPs such as SAP, NetSuite and Oracle, internal APIs and databases, email, Slack, Microsoft Teams and help desks, wherever the system allows access. Many teams start with an assistant that only reads, then drafts, before any agent acts; our guide to an [AI assistant connected to company data](/blog/ai-assistant-connected-to-company-data) walks through those stages. Connecting the agent to your systems is where most of the engineering goes:',
        '• **Scoped access.** Each connection gets its own OAuth client or API key with only the scopes it needs. Where a system offers an MCP server, we check it first: the MCP specification says authorization is "OPTIONAL" for MCP implementations.\n• **Checked inputs.** Every tool call is checked against a schema and your business rules before it reaches your system.\n• **Rate limits and safe retries.** Calls are queued near a system\'s API limit, and where the API supports it each write carries a unique request key, so a retry does not create a second order or payment.\n• **Systems without an API.** Older software may need [data and integration](/services/data-and-integration) work or [robotic process automation](/services/robotic-process-automation) first, and we check that before quoting.',
      ],
    },

    // ========== GUARDRAILS ==========
    {
      type: 'text',
      eyebrow: 'Guardrails',
      tone: 'ink',
      heading: 'What an Agent May Do: Permissions, Approvals and Limits',
      content: [
        'An agent\'s risk comes from what it can do, not from what it says. The OWASP Top 10 for LLM Applications 2026, published in August 2026, ranks this risk third as "Excessive Agency" (LLM03). OWASP\'s recommended controls are the ones we build with: limit the tools an agent may call "to only the minimum necessary", "require a human to approve high-impact actions", and "implement authorization in logic rather than relying on an LLM to decide if an action is allowed or not."',
        'The most dangerous combination has a name. In June 2025 Simon Willison described the "lethal trifecta": an agent with "access to your private data", "exposure to untrusted content" and "the ability to externally communicate" can be tricked by a hidden instruction into sending your data out. So for every agent we decide:',
        '• **Separate, least-privilege credentials:** the agent gets its own login with the least access its task needs, never a person\'s account or an admin key.\n• **Read, draft or act permission for each tool:** most agents start with read and draft.\n• **Human approval points:** payments, refunds, deletions, anything sent outside your company and anything above a value you set.\n• **Spending and volume limits:** caps on spend, number of actions, recipients and retries.\n• **Outside content and private data kept apart:** if an agent reads outside content and can reach private data, sending anything out needs approval.\n• **A stop switch and a full log:** you can pause the agent at any time, and every tool call is recorded with its inputs and result.',
      ],
    },

    // ========== TESTING ==========
    {
      type: 'text',
      eyebrow: 'Testing',
      tone: 'paper',
      heading: 'How We Test AI Agents Before They Act',
      content: [
        'Agents do not always make the same choice twice, so one good run proves little. We collect real examples of the task, including the messy ones, and run each case several times. We check which tools the agent called and with what inputs, not just the result. The test set includes emails and documents that try to give the agent new instructions, and it runs again after every change to the model, the instructions or the tools.',
        'Failures become new test cases, and your team signs off the results before launch. For a checklist you can use with any builder, with pass marks set in advance, shadow mode and a go-live sign-off, see our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
        'We also test the controls themselves, and the next section shows our own results. That test uses invented data and no AI model, so it shows that the limits hold whatever a model asks for. It does not show how well a model reads your orders; only your own examples can. You can [read and run the code](/downloads/order-agent-control-test.mjs.txt).',
      ],
    },

    // ========== TEST RESULTS ==========
    // Real output of public/downloads/order-agent-control-test.mjs.txt (run 29 Dec 2026, Node 24). If that file changes,
    // run it again and copy the new figures here. It tests the control code with invented data, not a model or a client system.
    {
      type: 'grid',
      eyebrow: 'Test results',
      tone: 'paper',
      heading: 'We Tested These Controls. Here Are the Results',
      subheading:
        'We built the control layer from the order example and sent it 20,000 generated requests in 500 runs, many of them hostile. No run broke a rule. Then we switched off one control at a time to confirm the test notices.',
      columns: ['Control', 'What it stops', 'Runs that broke a rule without it'],
      items: [
        { title: 'Allowed tools only', columns: ['A hidden instruction to change a price', '367 of 500'] },
        { title: 'Input checks', columns: ['Negative or part quantities saved to an order', '358 of 500'] },
        { title: 'Human approval', columns: ['Orders confirmed or messages sent with nobody\'s approval', '344 of 500'] },
        { title: 'Price check', columns: ['A wrong price reaching the order desk with no flag', '274 of 500'] },
        { title: 'Call limit', columns: ['An agent stuck in a loop', '157 of 500'] },
        { title: 'Customer match', columns: ['An order drafted for a different customer', '154 of 500'] },
        { title: 'Duplicate check', columns: ['The same order drafted twice', '47 of 500'] },
        { title: 'All seven controls on', columns: ['All of the above. The 12 hand-written cases also passed, including a system outage and a reused approval', '**0 of 500**'] },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build an AI Agent: Six Phases, Each With a Gate',
      content: [
        'Nothing moves on until its gate is met, and two gates matter most. Before building, you approve in writing the exact list of tools, what each may touch and which actions wait for a person. And before the agent acts on its own, it runs in draft-only or approval mode, so a person checks every decision while the log builds the evidence for widening it. The [AI agent development process](/products/ai-agents-platforms/ai-agent-development) page describes each stage and its deliverables. Your proposal sets the timeline.',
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
      tone: 'ink',
      heading: 'AI Agent Security, Risk and Compliance',
      content: [
        'An agent acts in your systems with your credentials, so its mistakes are your company\'s actions. The sources below were last checked on 29 December 2026, and we check them again for every project.',
        '• **Agent-specific attacks.** OWASP\'s Top 10 for Agentic Applications 2026 sets out a "Least-Agency" principle: "avoid unnecessary autonomy; deploying agentic behavior where it is not needed expands the attack surface without adding value."\n• **Decisions about people.** GDPR Article 22 gives people the right not to be subject to a decision "based solely on automated processing" with legal or similarly significant effects. Our agents prepare such decisions for a person; they do not make them.\n• **Your data and model training.** OpenAI says data sent to its API "is not used to train or improve OpenAI models (unless you explicitly opt in to share data with us)", and Anthropic says it will not use inputs or outputs from its commercial products for training by default. We send the model only the data the task needs.\n• **Laws in your market.** If an agent could fall under the EU AI Act or a US state rule on automated decisions, we check the rules for that project with your legal adviser.',
        'These controls reduce risk; they do not remove it, and none of this is legal advice. **Sources:** [OWASP LLM03:2026 Excessive Agency](https://genai.owasp.org/llm2026/llm032026-excessive-agency/), [OWASP Top 10 for Agentic Applications 2026 (PDF)](https://genai.owasp.org/download/52117/), [the lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/), [MCP authorization](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization), [GDPR Article 22](https://gdpr-info.eu/art-22-gdpr/), [OpenAI: your data](https://developers.openai.com/api/docs/guides/your-data) and [Anthropic model training](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training).',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Monitoring, Model Changes and Ownership',
      content: [
        'Your systems and the AI models change, so we review the measures that point to a fix: the share of tasks finished without a person, drafts a person changed or rejected, tool failures, how long approvals wait, and cost per task. Model versions are pinned, instructions are versioned, and a new version runs the full test set and goes live in approval mode first.',
        'You own what we write for you: the code or configuration, instructions, test set and documentation, and the agent and its logs run in accounts you own or control. The AI models and platforms stay under their providers\' terms, and you pay those providers directly.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Agents',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get'],
      items: [
        { title: 'Free automation audit', columns: ['A review of the task, systems and real cases, with a plain answer on agent, workflow or neither'] },
        { title: 'One-task pilot', columns: ['An agent for one task in draft-only or approval mode, tested on your real cases'] },
        { title: 'Full build', columns: ['Tools, permissions, tests, launch and documentation, on a platform you license or as a custom agent'] },
        { title: 'Monitoring and improvement', columns: ['Log reviews, re-testing on model or system changes and rule updates after launch, with scope and terms agreed per project'] },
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
        '• **You want a "fully autonomous" agent from day one.** We start in draft-only or approval mode and widen with evidence.\n• **The agent would need broad admin access.** We build with narrow, separate credentials.\n• **The task makes decisions about people.** Hiring, credit, insurance or benefit decisions without a person reviewing each one are not something we build.\n• **The process is not settled.** If the steps change every week, run them by hand first.\n• **You need a large multi-agent program.** See [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) for what that involves.',
      ],
    },

    // ========== CHOOSING A PARTNER ==========
    {
      type: 'grid',
      eyebrow: 'Choosing a partner',
      tone: 'ink',
      heading: 'How to Choose an AI Agent Development Company',
      subheading: 'Ask every company on your list these questions and get the answers in writing. Here are ours.',
      columns: ['Question to ask', 'Our answer'],
      items: [
        { title: 'Which task, and what counts as done?', columns: ['One task, with pass marks written down before we build'] },
        { title: 'What may the agent do without a person?', columns: ['Only the actions you approve in writing. It starts in draft-only or approval mode'] },
        { title: 'Whose credentials does it use?', columns: ['Its own, with the least access the task needs'] },
        { title: 'How is it tested?', columns: ['On your real cases, several runs each, including attempts to misuse it. Compare any supplier against our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist)'] },
        { title: 'What do we keep if we part ways?', columns: ['The code or configuration, instructions, test set and documentation we write for you, in accounts you own or control'] },
        { title: 'Can we see how you work?', columns: ['Yes. Our published [AI receptionist and lead response design](/case-studies/ai-receptionist-lead-response-automation) shows the architecture, test method and pass thresholds. It is a reference design, not a client result. You can also run our [agent control test](/downloads/order-agent-control-test.mjs.txt) yourself'] },
        { title: 'Who is behind the work?', columns: [`Clickmasters, founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}). The company has ${COMPANY_FACTS.projectsDeliveredText} across all its services, not only AI agents`] },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Guides',
      tone: 'paper',
      heading: 'Guides to Read Before You Hire Anyone',
      content: [
        '• **Is it an agent at all?** [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants).\n• **How will you test it?** The [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).\n• **What types are there?** [AI agents for business](/products/ai-agents-platforms), [AI agent use cases](/solutions/ai-agents) and [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents).\n• **Need something else?** [Business process automation](/services/business-process-automation), [custom AI development](/services/custom-ai-development) or [HubSpot automation](/platforms/hubspot-automation-services).',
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
          title: 'Can a person approve what the agent does?',
          description:
            'Yes, and we build that in from the start. You choose which actions wait for a person, for example payments, deletions, anything sent to a customer, or anything above a value. The person sees the proposed action, the reason and the source data, and can approve, change or reject it. Every decision is logged.',
        },
        {
          title: 'How reliable are AI agents?',
          description:
            'Less reliable than fixed workflows, which is why we test them differently. The same agent can make different choices on the same input, so each test case is run several times and we measure how often it succeeds. Agents start in draft-only or approval mode and get more room only where the results support it.',
        },
        {
          title: 'Which AI models and frameworks do you use?',
          description:
            'We choose per project from models by OpenAI, Anthropic and Google or open-source models, and from frameworks such as LangChain and LlamaIndex, vendor agent SDKs or a low-code platform such as n8n. We avoid locking the agent to one model where we can, so it can be moved if prices, quality or terms change. The choice is written into the design for you to approve.',
        },
        {
          title: 'How much does AI agent development cost?',
          description:
            'It depends on the level of complexity. An agent set up on a platform you already own costs least, then a custom agent for one task, then one that works across several systems, and an enterprise or multi-agent system costs most. Integrations, risky actions and varied cases push it up. We do not publish fixed prices, so ask for an estimate for your task. You also pay providers directly for platform and model usage.',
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
        text: 'Request a Project Estimate',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
