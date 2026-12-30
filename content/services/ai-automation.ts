// content/services/ai-automation.ts
// Pillar page for the "AI Automation" group in the AI Services menu: /services/ai-automation
// Primary keyword: "AI process automation" (not owned by any other page; see
// content/seo-content/ai-automation-seo/05-cannibalization-audit.md). Routes to the six child services.
// Source package: content/seo-content/ai-automation-seo/. Diagrams: scripts/content-images/pages/ai-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications.
// 18 Dec 2026 (verification brief Stage 12, ticket AIA-05): the cost H2 is now "AI Automation Agency Pricing: What Does
// It Cost?" with how each engagement type is priced and an AI-models/security cost factor. No price ranges: the owner
// has not approved any. Add ranges here only once the owner supplies them. Contextual link to /products/ai-agents-platforms added.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiAutomation: ServiceContent = {
  slug: 'ai-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  lastModified: '2026-12-21',
  title: 'AI Process Automation Services | Clickmasters',
  metaDescription:
    'AI process automation: workflows, RPA bots, reporting, custom AI and strategy, built in your own tools, with a person approving judgment calls.',
  keywords:
    'ai process automation, ai process automation services, ai automation, ai workflow automation vs rpa, automate business processes with ai, process automation with ai, ai automation consulting, ai automation services for small businesses, ai process automation consultant',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Process Automation Services: Workflows, Bots, Reports, Custom AI',
      subheading:
        'AI process automation connects the systems your team already uses and moves routine work between them. Rules handle the predictable steps, AI reads and sorts the messy inputs, and a person approves anything that needs judgment. Clickmasters plans, builds and maintains these processes inside your own tools and accounts.',
      stats: [
        { label: 'SCOPE', value: 'Six services, one team: plan, build and maintain' },
        { label: 'OWNERSHIP', value: 'Built in your tools and accounts, which you own' },
        { label: 'OVERSIGHT', value: 'A person approves anything that needs judgment' },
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
      heading: 'AI Process Automation at a Glance',
      content: [
        '• **What it is:** software that runs a business process end to end, using rules for fixed steps and AI for reading, sorting and drafting.\n• **What we build:** [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [robotic process automation (RPA)](/services/robotic-process-automation), [AI reporting automation](/services/ai-reporting-automation), [custom AI development](/services/custom-ai-development) and [AI strategy and advisory](/services/ai-strategy-advisory).\n• **Where it runs:** on Zapier, Make, n8n, your CRM or ERP, or custom code, chosen per process.\n• **Who decides:** a person signs off on anything that needs judgment. Exceptions go to a named owner with the context attached.\n• **How to start:** a [free automation audit](/free-automation-audit) of one process, with no obligation to go further.',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Process Automation Is, and What It Is Not',
      content: [
        'A business process is a chain of steps that repeats: an enquiry arrives, someone checks it, updates a record, asks for approval and sends a reply. AI process automation runs that chain in software. Fixed steps such as moving data between systems follow rules. Steps that used to need a person to read something, such as an email, a PDF invoice or a support ticket, use an AI model to extract, classify or draft. Steps that need a decision stop and wait for a person.',
        'Buyers often meet several overlapping terms. They describe parts of the same toolkit, not rival products:',
        '• **Workflow automation:** connects apps through their APIs so a trigger in one tool causes actions in others. Our [AI workflow automation service](/services/ai-workflow-automation) adds AI steps inside those flows.\n• **Business process automation (BPA):** the whole process across teams, including approvals, hand-offs and exceptions, not just one integration.\n• **Robotic process automation (RPA):** software bots that click and type through screens, for systems with no usable API.\n• **AI agents:** software that chooses its own next step towards a goal. Useful for open-ended work, but harder to test. Our page on [AI agent development services](/services/ai-agent-development) covers that work separately, and our overview of [AI agents for business](/products/ai-agents-platforms) compares custom agents with the ones built into software you already license.\n• **Intelligent process automation:** the industry name for combining RPA, workflow and AI. Our [intelligent process automation product page](/products/ai-workflow-business-process-automation/intelligent-process-automation) covers it as packaged software.',
        'AI process automation is not a single tool you buy, and it is not a chatbot bolted onto a website. It is also not a replacement for the people who own decisions. Clinical, legal, financial and hiring decisions stay with people. The automation does the preparation and the paperwork around them.',
      ],
      figure: fig(
        'services-map',
        'Map of the six AI process automation services: AI workflow automation for multi-step flows between apps, business process automation for processes across teams, RPA bots for systems without an API, AI reporting automation for scheduled reports, custom AI development for features off-the-shelf tools cannot do, and AI strategy and advisory for choosing what to automate first.',
        1277,
        'The six services in the AI Automation group and the job each one does.'
      ),
    },

    // ========== ROUTING TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Which service',
      tone: 'secondary',
      heading: 'Which AI Automation Service Do You Need?',
      subheading:
        'Start from the problem, not the tool. Find the row closest to your situation. If two rows fit, the audit will tell you which one comes first.',
      columns: ['If you need to…', 'Service', 'Typical example'],
      items: [
        {
          title: 'Move work between apps without copy-paste, with AI reading or sorting along the way',
          columns: [
            '[AI workflow automation services](/services/ai-workflow-automation)',
            'A web enquiry is classified, enriched, logged in the CRM and routed to the right person',
          ],
        },
        {
          title: 'Fix a process that spans several teams, approvals and systems',
          columns: [
            '[Business process automation services](/services/business-process-automation)',
            'Client onboarding from signed contract to first invoice, with approvals at each gate',
          ],
        },
        {
          title: 'Automate a system that has no API, such as a legacy ERP or a supplier portal',
          columns: [
            '[Robotic process automation services](/services/robotic-process-automation)',
            'A bot logs in to a portal each morning, downloads statements and posts them to accounting',
          ],
        },
        {
          title: 'Stop building the same report by hand every week or month',
          columns: [
            '[AI reporting automation](/services/ai-reporting-automation)',
            'A Monday pipeline and cash report, pulled from source systems with a short AI-written summary',
          ],
        },
        {
          title: 'Add an AI feature or tool that off-the-shelf platforms cannot handle',
          columns: [
            '[Custom AI development](/services/custom-ai-development)',
            'A document-review tool that checks contracts against your own rules and flags exceptions',
          ],
        },
        {
          title: 'Decide what to automate first, which tools to use and what it should return',
          columns: [
            '[AI strategy and advisory](/services/ai-strategy-advisory)',
            'A ranked list of processes, a tool recommendation and a plan for the first build',
          ],
        },
        {
          title: 'Answer customers or staff in conversation, by chat or phone',
          columns: [
            'Not this group: see [AI agents and assistants](/services/ai-agents-and-assistants), including [AI chatbot development](/services/ai-chatbots) and [AI voice agent development](/services/ai-voice-agents)',
            'Website chat that answers from your help content and books appointments',
          ],
        },
      ],
    },

    // ========== THE SIX SERVICES ==========
    {
      type: 'features',
      eyebrow: 'The six services',
      tone: 'paper',
      heading: 'The Six Services in AI Process Automation',
      subheading:
        'Each service has its own page with scope, examples and FAQs. Here is how they differ and when each one leads.',
      items: [
        {
          title: 'AI Workflow Automation',
          description:
            'Multi-step flows between your apps, with AI steps that read, classify or draft. Best when your systems have APIs and the work moves in a clear sequence.',
          icon: 'GitBranch',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'Business Process Automation',
          description:
            'The whole process across teams: intake, approvals, hand-offs and exceptions. Best when the problem is the gaps between departments rather than one task.',
          icon: 'Layers',
          link: '/services/business-process-automation',
        },
        {
          title: 'Robotic Process Automation (RPA)',
          description:
            'Bots that work through the same screens your staff use. Best for legacy desktop software, portals and systems where no API exists.',
          icon: 'Bot',
          link: '/services/robotic-process-automation',
        },
        {
          title: 'AI Reporting Automation',
          description:
            'Scheduled reports and dashboards pulled straight from source systems, with plain-language summaries. Best when people spend days each month assembling numbers.',
          icon: 'BarChart3',
          link: '/services/ai-reporting-automation',
        },
        {
          title: 'Custom AI Development',
          description:
            'Bespoke AI features, internal tools and integrations built in code on proven models. Best when a platform cannot meet your volume, data or logic needs.',
          icon: 'Code',
          link: '/services/custom-ai-development',
        },
        {
          title: 'AI Strategy & Advisory',
          description:
            'Use-case selection, tool choice and a roadmap tied to your processes. Best before a first build, or after tools were bought and did not deliver.',
          icon: 'Target',
          link: '/services/ai-strategy-advisory',
        },
      ],
    },

    // ========== HOW THE SERVICES FIT TOGETHER ==========
    {
      type: 'text',
      eyebrow: 'Working together',
      tone: 'ink',
      heading: 'How the Services Work Together on One Process',
      content: [
        'Most real projects use more than one service. Take a finance team that receives supplier invoices by email. [AI workflow automation](/services/ai-workflow-automation) watches the inbox and uses a model to read each invoice. If the accounting system has an API, the workflow posts the bill directly. If it only has a desktop screen, an [RPA bot](/services/robotic-process-automation) enters it instead. Invoices above an approval limit wait for a manager. At month end, [AI reporting automation](/services/ai-reporting-automation) builds the payables summary from the same data.',
        'Seen from the top, that is what our [business process automation services](/services/business-process-automation) deliver: one process, owned end to end, with each step built using the tool that fits it. [Custom AI development](/services/custom-ai-development) comes in when a step needs logic no platform offers, such as matching invoices against contracts with your own rules. [Strategy and advisory](/services/ai-strategy-advisory) is where the order is decided: which process first, which tools, and what the business case is.',
        'Industry pages show the same pattern in context, for example [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting) and [AI automation for professional services](/industries/ai-automation-for-professional-services). For packaged software built on these services, see [AI automation for business](/products/general-ai-automation).',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How an AI Process Automation System Works',
      content: [
        'Every process we build, whatever the platform, has the same five layers. Naming them makes it easier to see where a project can go wrong and what you are paying for.',
        '1. **Triggers:** what starts a run. A form submission, a new email, a record change, a file in a folder or a schedule.\n2. **Connections:** how the automation reads and writes data. APIs and webhooks where the system offers them, confirmed during discovery. RPA where it does not. MCP connectors where an AI model needs tool access.\n3. **Logic and AI steps:** rules for fixed decisions, and AI models such as OpenAI GPT, Anthropic Claude or Google Gemini for reading, classifying, extracting and drafting. Each AI step has a confidence check.\n4. **Human approval:** a person approves anything above a threshold, anything low-confidence and anything that needs judgment. They see the context, not just a yes/no button.\n5. **Logging and monitoring:** every run is recorded, failures raise an alert, and someone named on your side owns the process.',
        'The platform sits underneath these layers. For many teams that is [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), which can be self-hosted when data must stay on your servers. Our [n8n vs Zapier vs Make comparison](/blog/n8n-vs-zapier-vs-make) explains the trade-offs. Heavier or more sensitive work runs in custom code on your cloud account.',
      ],
      figure: fig(
        'system-layers',
        'The five layers of an AI process automation system: 1 triggers such as forms, emails and schedules; 2 connections through APIs, webhooks, RPA or MCP; 3 logic and AI steps with confidence checks; 4 human approval for thresholds, low-confidence items and judgment calls; 5 logging and monitoring with alerts and a named owner.',
        1229
      ),
    },

    // ========== DECISION: WHICH APPROACH ==========
    {
      type: 'text',
      eyebrow: 'Choosing an approach',
      tone: 'ink',
      heading: 'Rules, RPA, AI or an Agent: Choosing the Right Approach',
      content: [
        'The cheapest automation that works is the right one. We ask the same questions, in the same order, for every step of a process. A plain integration beats a bot. A bot beats an AI step when the input is fixed. An AI step beats an agent when the path is known. Our guide to [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) goes deeper on that last choice.',
      ],
      figure: fig(
        'approach-decision',
        'Decision chain for choosing an automation approach: if the task changes often or runs rarely, do not automate yet; if both systems have an API, use a workflow integration; if the screen is stable but there is no API, use an RPA bot; if inputs are unstructured text or documents, add an AI step with a confidence check; if the path to the goal varies each time, consider an AI agent with approval gates.',
        1337
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Approaches compared',
      tone: 'paper',
      heading: 'When to Use Each Automation Approach',
      subheading: 'Including the option most vendors leave out: not automating at all.',
      columns: ['Approach', 'Use it when', 'Avoid it when'],
      items: [
        {
          title: 'Do not automate (yet)',
          columns: [
            'The process changes every few weeks, runs only a few times a month, or nobody agrees how it should work',
            'The same steps repeat every day and the rules are written down',
          ],
        },
        {
          title: 'Workflow integration',
          columns: [
            'Both systems have APIs or webhooks and the steps are known in advance',
            'A key system has no API, or each run needs a different path',
          ],
        },
        {
          title: 'RPA bot',
          columns: [
            'A legacy system or portal has no API, and its screens rarely change',
            'An API exists. Screens change often. Volume is too low to justify upkeep',
          ],
        },
        {
          title: 'AI step in a workflow',
          columns: [
            'Inputs are free text, emails, PDFs or scans that rules cannot parse',
            'A wrong answer cannot be caught by a confidence check or a person',
          ],
        },
        {
          title: 'AI agent',
          columns: [
            'The goal is clear but the steps vary each time, and every action can be logged and limited',
            'The path is predictable. A workflow is cheaper, faster and easier to test',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Volume, latency, data residency or logic exceeds what a platform handles well',
            'A platform workflow does the job and your team can maintain it',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our AI Process Automation Process: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same published process, from audit to production. You approve the plan before anything is built. How long each phase takes depends on the process, the number of systems and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'The six phases of an AI process automation project and the gate after each: 1 discovery ends with an agreed process to automate; 2 strategy and mapping ends with a plan you approve; 3 development ends with a working build; 4 testing covers edge cases and failure scenarios; 5 deployment hands over documentation and access; 6 monitoring and improvement continues after launch.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We review the current process, the tools involved, volumes and where errors happen today',
            'Agreement on which process to automate first, and which to leave alone',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We map triggers, decision points, actions, integrations and approval points, and confirm which systems offer an API',
            'You approve the plan and scope in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build in your accounts, on the platform agreed in the plan',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'We test normal cases, edge cases and failure scenarios, including bad inputs and system outages',
            'Your team signs off on results from realistic data',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'The automation goes live in your environment. Documentation and access are handed over',
            'A named owner on your side and a working alert route',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch runs, fix what breaks and adjust as your process changes. Scope and terms are agreed per project',
            'Regular review of exceptions and what to automate next',
          ],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Risk, Security and Compliance in AI Process Automation',
      content: [
        'Most automation failures are not dramatic. A field changes name and records stop syncing. An AI step reads a total wrong and nobody checks. A bot keeps running with an ex-employee\'s login. Three external frameworks are worth knowing, because they shape what a sensible build looks like:',
        '• **Prompt injection.** The OWASP Top 10 for LLM Applications ranks prompt injection first (LLM01) in its 2026 edition, published 3 August 2026. Text inside an email or document can try to instruct the model. We treat every AI input as untrusted and limit what each AI step is allowed to do.\n• **Automated decisions about people.** Under Article 22 of the EU GDPR, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects on them, with limited exceptions. Where a process touches credit, hiring or similar decisions, a person makes the call.\n• **The EU AI Act.** Regulation (EU) 2024/1689 [entered into force on 1 August 2024](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai). Its bans on prohibited practices have applied since 2 February 2025, and obligations for general-purpose AI models since 2 August 2025. The Digital Omnibus on AI, Regulation (EU) 2026/1744 (in force since 27 July 2026), moved the rules for stand-alone high-risk uses listed in Annex III, such as AI used in recruitment or credit scoring, to 2 December 2027, and for AI built into regulated products to 2 August 2028. These dates are correct as of December 2026, so check them again before you rely on them.',
        'The controls we build in are plain: least-privilege service accounts instead of personal logins, secrets in a vault rather than in workflow steps, confidence thresholds on AI outputs, approval steps for money and people decisions, a log of every run, and a named owner for every process. For a structured way to assess AI risk, the NIST AI Risk Management Framework (AI RMF 1.0, January 2023) and its Generative AI Profile (NIST AI 600-1, July 2024) are free and widely used.',
        'We design with privacy in mind. Formal compliance such as HIPAA or GDPR is a shared responsibility that depends on your specific setup and is confirmed for your project. We do not provide legal advice. Your legal or compliance lead should review any process that handles regulated data.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: What Running AI Automation Looks Like',
      content: [
        'An automation is a small piece of software, and software needs an owner. After launch, the work is mostly routine. Someone reviews the exception queue, answers approval requests and checks the weekly run summary. Every few months the process changes, a vendor updates its API or a new form field appears, and the automation needs a small change.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their automations. Others take full ownership after handover, using the documentation we leave. Either way, the accounts, workflows and documentation belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common AI Automation Mistakes and How to Avoid Them',
      subheading: 'These show up again and again in automation projects that stall after launch.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating a broken process',
          columns: [
            'The automation repeats the same delays and errors faster, and people work around it',
            'Map and simplify the process first. If it cannot be written down, it is not ready. See [AI process optimization](/products/general-ai-automation/ai-process-optimization)',
          ],
        },
        {
          title: 'No human checkpoint on AI output',
          columns: [
            'An AI step misreads a document and the error flows into invoices, records or customer emails',
            'Add confidence thresholds and route low-confidence items to a person with the source attached',
          ],
        },
        {
          title: 'Nobody owns it after launch',
          columns: [
            'A login expires or an API changes, runs fail quietly, and the team goes back to manual work',
            'Name an owner, send failure alerts to a shared channel and review the exception log on a schedule',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common AI automation mistakes: automating a broken process, which repeats errors faster, avoided by mapping and simplifying first; no human checkpoint on AI output, which lets misreads flow into records, avoided with confidence thresholds and review; and nobody owning it after launch, which leads to silent failures, avoided with a named owner, alerts and scheduled reviews.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'AI Automation Agency Pricing: What Does It Cost?',
      content: [
        'AI automation agency pricing is usually quoted per project rather than taken from a price list, and ours works the same way. We do not publish fixed prices, because the same request can be a single workflow or a multi-team programme. Every proposal ties the fee to concrete deliverables: the audit, the plan, the build and any ongoing support. You pay platform subscriptions and AI usage directly to the providers, so there is no mark-up hidden in a licence fee.',
        'How each type of engagement is priced:',
        '• **Discovery and assessment:** the free automation audit of one process costs nothing. A wider assessment of several processes, with a roadmap your own team can build from, is quoted on the number of processes and teams involved.\n• **Small workflow automation:** one process across a few apps, quoted on the number of steps, systems and AI steps it needs.\n• **Multi-system business automation:** several processes or teams, quoted in phases, each with its own deliverable that you approve before the next phase starts.\n• **Custom AI agent or enterprise automation:** quoted with testing, permissions, approval steps and monitoring included from the start, because they are a large part of the work.',
        'What moves the cost:',
        '• **Number of systems and how they connect.** APIs are cheaper to work with than screens. Each RPA bot adds build and upkeep.\n• **Input variety.** Clean form data is simple. Scanned documents in many layouts need AI steps, testing and review queues.\n• **Approvals and exceptions.** Each decision point needs a route, a notification and a fallback.\n• **Volume and data rules.** High volume or data that must stay on your servers can mean self-hosted n8n or custom code instead of a hosted platform.\n• **AI models, security and compliance.** Tasks that need a larger model, more test cases, audit logs or a data-protection review take more work to build and cost more to run.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at one process, tell you what is worth automating and what is not, and give you a scoped proposal if there is a fit. If you are comparing outside partners, our guide to [what an AI automation agency does](/blog/what-is-an-ai-automation-agency) lists the questions to ask any of them.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on AI Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of one process and the tools around it, with a plain answer on what to automate first and what to leave alone',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single-process build',
          columns: [
            'One process mapped, built, tested and launched, with documentation handed over',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Multi-process programme',
          columns: [
            'Several processes across teams, built in order of return, with shared monitoring and exception handling',
            'Operations, finance or support teams with many repetitive tasks',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Process assessment, tool selection and a roadmap for your own team to build. See [AI strategy and advisory](/services/ai-strategy-advisory)',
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
        'We would rather say no early than sell a project that will not pay back. We are probably not the right partner if:',
        '• **You need a licensed software product.** We build inside your tools, not on a platform we sell. If you want a ready-made SaaS app, buy one.\n• **Your process runs a few times a month.** The build and upkeep will usually cost more than the time saved. We will say so in the audit.\n• **You want AI to make final decisions about people or money without review.** We keep a person in the loop for those, and we will not remove that step.\n• **You need model training from scratch or research-grade AI.** We build on proven models from OpenAI, Anthropic, Google and open-source providers.\n• **You want a single tool installed and nothing else.** A one-off Zapier zap may not need an agency. Our [platform pages](/platforms/zapier-automation-services) explain when it does.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Doing It Yourself, Buying a Platform, or Working With Clickmasters',
      subheading: 'Three common routes to AI process automation, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself on a no-code tool',
          columns: [
            'Lowest cash cost. Fast for simple, single-team flows. Your team learns the tool',
            'Approvals, error handling and monitoring are often skipped. Knowledge sits with one person',
          ],
        },
        {
          title: 'Buy a packaged automation platform',
          columns: [
            'Polished features for a specific job, with vendor support',
            'Your process has to fit the product. Data and workflows live in the vendor\'s system. Licence costs scale with seats or volume',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'One team across workflow, RPA, reporting, custom AI and strategy. Vendor-neutral tool choice. You own the accounts and documentation',
            'An outside team needs access and time from your process owners. Not worth it for very small or one-off tasks',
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
        '• **Leads, sales and marketing:** [business growth automation](/services/business-growth-automation) for lead response, booking, follow-up, nurture and CRM.\n• **Documents and connected systems:** [data and integration services](/services/data-and-integration) for document automation, app-to-app sync and AI connected to your data.\n• **Conversational AI:** [AI agents and assistants](/services/ai-agents-and-assistants), covering [AI chatbot development](/services/ai-chatbots), [AI voice agent development](/services/ai-voice-agents) and [AI knowledge assistants](/services/ai-knowledge-assistants) that answer from your documents.\n• **Connecting AI to your systems:** [AI integration services](/products/general-ai-automation/ai-integration-services).\n• **Common starting points:** [document automation](/solutions/document-automation), [invoice automation](/solutions/invoice-automation) and [CRM automation](/solutions/crm-automation).\n• **By industry:** [all industries we work with](/industries).\n• **Guides:** [what an AI automation agency is and does](/blog/what-is-an-ai-automation-agency), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).\n• **Everything we offer:** [all AI automation services](/services) and [how we work](/about/our-approach).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Process Automation FAQs',
      items: [
        {
          title: 'What is AI process automation?',
          description:
            'AI process automation is software that runs a repeating business process from start to finish. Rule-based steps move data between systems. AI models handle the steps that used to need a person to read something, such as emails, invoices or tickets. Decisions that need judgment are routed to a person for approval. The aim is fewer manual hand-offs, not fewer people making decisions.',
        },
        {
          title: 'Do you offer AI automation services for small businesses?',
          description:
            'Yes. A small business usually starts with one process, such as sorting inquiries or entering invoices, rather than a large program. The task should repeat often and follow rules someone can explain. If it is rare, or a setting in your current software solves it, we will say so.',
        },
        {
          title: 'What does an AI process automation consultant do?',
          description:
            'A consultant maps how the work is done today, finds the steps worth automating and picks the simplest method for each: a rule, a bot, an AI step or no change. AI automation consulting should end with a written plan you can use with any provider, not only the one who wrote it.',
        },
        {
          title: 'What is the difference between AI workflow automation and RPA?',
          description:
            'Workflow automation connects applications through their APIs, so it is fast and stable when both systems support it. RPA uses software bots that click and type through screens, which makes it the option for legacy software and portals with no API. RPA breaks more easily when screens change, so we use it only where an API is not available.',
        },
        {
          title: 'Which business processes should we automate first?',
          description:
            'Start with a process that repeats often, follows written rules and causes visible pain when it is late or wrong. Common first picks are lead capture and routing, data entry between systems, invoice and document processing, scheduled reporting, and internal approvals. Avoid processes that change every few weeks or that nobody can describe in a consistent way.',
        },
        {
          title: 'Do we need to replace our current software?',
          description:
            'Usually not. We build inside the tools you already use, such as your CRM, accounting system, help desk and email, connecting them through APIs where they exist and through RPA where they do not. Integrations depend on what each system offers, which we confirm during discovery. Replacement only comes up if a system cannot be connected at all.',
        },
        {
          title: 'How much do AI automation services cost?',
          description:
            'We do not publish fixed prices. Cost depends on the number of workflows and systems involved, how varied the inputs are, how much AI decision-making and how many approvals the process needs, and whether you want us to run it after launch. After the free automation audit you receive a written quote that lists the scope, deliverables, platform and usage costs, and support terms. Platform and AI usage fees are paid directly by you.',
        },
        {
          title: 'How long does an AI automation project take?',
          description:
            'It depends on the process and how many systems it touches. A single workflow between two systems with APIs is much quicker than a process across several teams with legacy software. Access to systems and availability of the process owner are often the biggest factors. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'Will AI make decisions without a person checking?',
          description:
            'Only where you decide it should, and only for low-risk, well-tested steps such as tagging an email. Anything above a set threshold, anything the model is unsure about, and anything involving money, legal, medical or hiring decisions goes to a person with the context attached. Every run is logged so you can see what the automation did and why.',
        },
        {
          title: 'Is our data safe with AI automation?',
          description:
            'We use service accounts with the minimum access each step needs, keep credentials in a secrets store, and limit what each AI step can do. Where data must stay on your servers, n8n can be self-hosted or the work can run in your own cloud. Formal compliance such as GDPR or HIPAA is a shared responsibility that depends on your setup and is confirmed for your project.',
        },
        {
          title: 'Which platforms and AI models do you use?',
          description:
            'We are vendor-neutral and choose per process. Common platforms are Zapier, Make and n8n, plus CRMs such as HubSpot and Salesforce. For AI steps we use models from OpenAI, Anthropic and Google, and open-source models where data or cost calls for it. Heavier or more sensitive work runs in custom code on your cloud account.',
        },
        {
          title: 'Who owns the automations when the project ends?',
          description:
            'You do. The automations run in your accounts, and you receive the documentation and access at deployment. You pay platform and AI usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
        {
          title: 'What happens when an automation breaks?',
          description:
            'Each automation logs its runs and sends failure alerts to a named owner or a shared channel. Items it cannot process go to an exception queue instead of being dropped. Most breaks come from outside changes, such as a renamed field, an expired login or an API update. Monitoring and improvement after launch is part of our process, with scope agreed per project.',
        },
        {
          title: 'Is AI process automation the same as using an AI agent?',
          description:
            'No. Process automation follows a path you define, with AI used for specific steps. An AI agent decides its own next steps towards a goal, which suits open-ended work but is harder to test and control. Most business processes are better served by a defined workflow with AI steps. We recommend an agent only when the path varies too much to map.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With One Process',
      subheading:
        'Book a free automation audit. We review one process with you, then send back what is worth automating, what is not, the approach we would use and a scoped proposal. If automation is not worth it, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
