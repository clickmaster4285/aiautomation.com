// content/services/custom-ai-development.ts
// Service page: /services/custom-ai-development (AI Strategy & Development category).
// Primary keyword cluster: "custom AI development", "AI development services", "AI development company",
// "AI application development" (see content/solution-index.ts). /custom-ai-development redirects here (next.config.ts).
// Ownership: "custom AI automation software" belongs to /products/general-ai-automation/custom-ai-automation-software;
// AI agents to /services/ai-agent-development; document Q&A assistants to /services/ai-knowledge-assistants.
// See seo-content/custom-ai-development-seo/05-cannibalization-audit.md.
// Source package: seo-content/custom-ai-development-seo/. Diagrams: scripts/content-images/pages/custom-ai-development.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old "500+ projects / 120+ clients" stats were never approved and have been removed.
// Third-party statistics and legal facts are dated and sourced in file 06; re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/services/custom-ai-development';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const customAiDevelopment: ServiceContent = {
  slug: 'custom-ai-development',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Custom AI Development Services for Business | Clickmasters',
  metaDescription:
    'Custom AI development for small and mid-sized businesses: AI applications built on your data and systems, tested on real cases and owned by you.',
  keywords:
    'custom ai development, custom ai development services, ai development services, ai development company, custom ai solutions, ai application development, custom llm application development, build vs buy ai',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Custom AI Development Services: AI Applications Built on Your Data, Tested and Owned by You',
      subheading:
        'Custom AI development means building an AI application around one specific job in your business, using your own documents, records and systems, when no off-the-shelf tool does it well enough. Clickmasters builds these for small and mid-sized businesses: scoped to a measurable task, tested on your real cases before launch, connected to the tools your team already uses, and handed over with the code and accounts in your name.',
      stats: [
        { label: 'WE BUILD', value: 'AI features, internal AI tools and document AI' },
        { label: 'ON', value: 'Your data, your systems, models chosen per task' },
        { label: 'TESTED', value: 'On your real cases, before and after launch' },
        { label: 'YOU OWN', value: 'Code, prompts, test sets and accounts' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'Start with AI strategy', link: '/services/ai-strategy-advisory' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Custom AI Development at a Glance',
      content: [
        '• **What it is:** designing, building and running an AI application for one defined job, such as drafting proposals from past work, classifying and extracting data from documents, or adding AI features to your own software.\n• **What it is not:** training a new AI model from scratch. Almost every business application today is built on an existing model, with your data, logic, interface and tests around it.\n• **Who it is for:** businesses with roughly 10 to 500 staff that have a clear, repeated task, the data to support it, and no tool that does it well enough.\n• **What makes it different:** we check build versus buy first, test on your real cases rather than demos, and hand over everything, including the test set, so the system can be maintained without us.\n• **Where it fits:** after [AI strategy](/services/ai-strategy-advisory) has found the task, or when a [free automation audit](/free-automation-audit) shows that nothing off the shelf fits.',
      ],
    },

    // ========== WHAT IT INCLUDES ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Custom AI Development Includes',
      content: [
        'A few years ago, custom AI usually meant training your own model. Today the models are bought as a service, and the engineering is everything around them: what the system is allowed to see, how it is asked, how its output is checked, and how it keeps working when the model or your data changes.',
        'Our custom AI development covers six parts:',
        '• **Task and measure:** one job, real examples of it done well, and the number that will show whether the system works, such as time per document, error rate or share of drafts used without major edits.\n• **Data and retrieval:** the documents and records the system may use, how it finds the right ones for each request, and permissions so people only see what they are allowed to see.\n• **Model and prompts:** the model chosen per task on quality, speed, cost and data terms, with prompts and instructions kept in version control like code.\n• **Application and integrations:** the screens, APIs and connections to your CRM, document store, database or product, so the output lands where people work.\n• **Tests and guardrails:** a test set built from your real cases, automatic checks on output, and a person approving anything where a mistake would matter.\n• **Run and hand-over:** logging, cost monitoring, updates when models change, documentation and training, with all accounts in your name.',
        'Some jobs have a dedicated service: [AI agents](/services/ai-agent-development) that take actions in your systems, [AI knowledge assistants](/services/ai-knowledge-assistants) that answer questions from your documents, and [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software) for coded workflows. This page covers the rest: AI applications and features built around a specific task.',
      ],
      figure: fig(
        'custom-ai-anatomy',
        'Six parts of a custom AI application: the task and a measure, defined with real examples; data and retrieval, limited to the documents and records it may use; the model and prompts, chosen per task on quality, cost and data terms; the application and integrations with your systems; evaluation and guardrails, including a test set, output checks and a person where it matters; and running and hand-over, with logs, costs, model updates, documentation and your own accounts.',
        1117,
        'The model is one part. Most of the work is the task, the data, the tests and what happens after launch.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Custom AI Applications We Build Most Often',
      subheading: 'Each one is scoped to a single task with a measure, then extended once it proves itself.',
      items: [
        {
          title: 'Drafting Tools',
          description:
            'First drafts of proposals, reports, quotes or letters from your past work and templates, reviewed by a person before they go out.',
          icon: 'FileText',
        },
        {
          title: 'Document AI',
          description:
            'Classifying incoming documents and extracting the fields you need into your systems, with low-confidence items sent for review.',
          icon: 'Database',
          link: '/products/ai-document-data-intelligence',
        },
        {
          title: 'AI Features in Your Software',
          description:
            'Summaries, search, drafting or classification added to your own product or internal portal, behind your login and permissions.',
          icon: 'Code',
          link: '/products/general-ai-automation/ai-powered-business-software',
        },
        {
          title: 'Review and Checking Tools',
          description:
            'AI that checks documents against a checklist or policy and flags what a person should look at, rather than deciding on its own.',
          icon: 'UserCheck',
        },
        {
          title: 'Model Integrations',
          description:
            'Connecting AI models to your CRM, ERP, databases and documents when the job is mostly integration, not a new application.',
          icon: 'Plug',
          link: '/products/general-ai-automation/ai-integration-services',
        },
        {
          title: 'Agents and Assistants',
          description:
            'When the system needs to take actions or answer open questions, the build follows our agent and assistant services.',
          icon: 'Bot',
          link: '/services/ai-agents-and-assistants',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Proposal Drafting Tool for an Engineering Consultancy',
      content: [
        'Take an engineering consultancy with 60 staff. Senior engineers spend hours on each bid, mostly finding and adapting text from past proposals. A general chat assistant was tried, but it did not know the firm\'s past work and staff were pasting client documents into a personal account.',
        '1. **Scope:** the task is a first draft of the method statement and relevant experience sections for a new bid. The measure is time to a reviewable draft and the share of drafts the bid lead uses without major rework. Off-the-shelf proposal tools were checked first; none could use the firm\'s own project library well.\n2. **Data:** past proposals and project sheets are indexed with their sector, client type and date. Confidential client documents are excluded, and access follows the firm\'s existing permissions.\n3. **Prototype:** the tool drafts sections for twenty past bids. Bid leads score each draft against what was actually submitted, which becomes the test set.\n4. **Build:** a simple screen inside the firm\'s existing intranet, with every claim in the draft linked to the past proposal it came from, so reviewers can check it.\n5. **Launch:** one team uses it for live bids, every draft is reviewed by a bid lead, and the measure is tracked against the previous quarter.\n6. **Run:** the test set is re-run whenever the model or prompts change, and the bid team owns the tool with documentation and training.',
        'The firm ends with one tool that does one job, a test set that shows whether it still works, and a policy staff can follow. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.',
      ],
    },

    // ========== BUILD, BUY OR INTEGRATE ==========
    {
      type: 'grid',
      eyebrow: 'Choosing a route',
      tone: 'paper',
      heading: 'Build, Buy or Integrate: Which Route Fits Your AI Project?',
      subheading: 'We check these routes in this order. Custom development is the last one, not the default.',
      columns: ['Route', 'Fits when', 'Watch out for'],
      items: [
        {
          title: 'Switch on a feature you already own',
          columns: [
            'Your office suite, CRM or helpdesk already includes AI that covers the task',
            'Limited control over prompts, data and testing; check the data terms of your plan',
          ],
        },
        {
          title: 'Buy a specialist tool',
          columns: [
            'A product is built for exactly this job in your sector, and your volumes fit its pricing',
            'Per-seat or per-use costs at scale, data location, and whether you can export your data',
          ],
        },
        {
          title: 'Integrate a model into existing systems',
          columns: [
            'The capability exists; what is missing is the connection to your data and workflow. See [AI integration services](/products/general-ai-automation/ai-integration-services)',
            'Still needs permissions, logging and tests; less work than a new application',
          ],
        },
        {
          title: 'Build a custom AI application',
          columns: [
            'The task depends on your own data, logic or interface, and no tool does it well enough',
            'Needs an owner, a test set and a budget for running costs and model changes',
          ],
        },
        {
          title: 'Train or fine-tune a model',
          columns: [
            'Rarely the first step: only after prompting and retrieval have been tried and measured',
            'Needs large amounts of good examples, more testing, and retraining when the base model changes',
          ],
        },
      ],
    },

    // ========== SHOULD YOU BUILD ==========
    {
      type: 'text',
      eyebrow: 'Before you build',
      tone: 'secondary',
      heading: 'Should You Build Custom AI? Five Questions First',
      content: [
        'Every custom AI idea goes through the same five questions, in this order. A "yes" to any of them sends the idea to a cheaper or safer route first. Ideas that pass all five are good candidates for a custom build.',
        'Buying is the common answer, even for large companies. In Menlo Ventures\' 2025 survey of 495 US enterprise AI decision-makers, 76% of AI use cases were purchased rather than built internally, up from 53% in 2024. Menlo is a venture investor in AI companies and the sample is large US firms, so treat it as a direction rather than a rule for your business.',
        'The last question is the one most often skipped. A custom AI application is software: it needs someone in your business who owns the measure, reviews the logs and decides what changes. Without that owner, even a good build slowly stops working.',
      ],
      figure: fig(
        'build-questions',
        'Five questions before any custom AI build: if a tool you own or can buy could do most of it, buy or switch it on and build only the gap; if the task is vague with no real examples, define it first; if the data is missing, scattered or off-limits, fix the data first; if a wrong output could harm someone unchecked, have a person approve; and if no one will own it after launch, wait until there is an owner.',
        1321
      ),
    },

    // ========== TESTING ==========
    {
      type: 'text',
      eyebrow: 'Testing',
      tone: 'ink',
      heading: 'How We Test Custom AI Before and After Launch',
      content: [
        'AI output varies from one request to the next, so a few good examples in a demo prove very little. Grounding a model in your own documents helps, but it does not make it error-free. A Stanford study published in the Journal of Empirical Legal Studies in 2025 tested AI legal research tools built on the vendors\' own legal databases. They made fewer errors than a general chatbot, but each still gave false or misleading answers between 17% and 33% of the time.',
        'So we test custom AI the way you would test any system that can be wrong:',
        '• **A test set from your real cases.** Before building, we collect examples with known good answers, chosen by the people who do the work, including the awkward and unusual ones.\n• **A pass mark agreed in advance.** The scope says what score on the test set is good enough to launch, and what result means stop.\n• **Automatic checks on every output.** Format, required fields, sources cited, values within range, and nothing sent outside the system that should not be.\n• **People where it matters.** Anything that reaches a customer, moves money or affects a person is approved by someone before it is used, at least until the measured error rate justifies less review.\n• **Re-tests on every change.** The test set is run again whenever the model, prompts, documents or code change, and the results are compared before the change goes live.\n• **Corrections feed back.** Errors found in live use are added to the test set, so the same mistake is caught next time.',
        'This follows the providers\' own advice. OpenAI\'s guide to optimising accuracy says prompt engineering "is typically the best place to start" and recommends having "a solid evaluation set" to use as a baseline before trying retrieval or fine-tuning.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Custom AI: Six Phases, Each With a Gate',
      content: [
        'Custom AI follows the same published process as all our work, with each phase ending in a gate you approve. Two things matter most here. The prototype is tested on your real cases before the full build starts, so you see real results before committing to the rest. And launch starts small, with people checking output, before the system takes on more work.',
        'How long each phase takes depends on the task, the state of your data, the systems involved and how quickly your team can review results, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a custom AI build with the gate after each: scope (task, users, examples, measure, build versus buy), data and design (data access, architecture, model choice, guardrails), a prototype run on real cases, the build (interface, integrations, permissions, logging), a limited launch with people checking output, and running and hand-over with monitoring, model updates, documentation and re-tests on every change.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'secondary',
      heading: 'What Each Phase Delivers',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Scope',
          columns: [
            'The task, users, real examples and measure are defined, and owned or bought tools are checked first',
            'A written scope with the measure and a stop rule',
          ],
        },
        {
          title: '2. Data and design',
          columns: [
            'Data sources and permissions mapped, architecture and model choice documented, guardrails and review points agreed',
            'You approve the design and the data it will use',
          ],
        },
        {
          title: '3. Prototype',
          columns: [
            'A working version run on a test set of your real cases, scored by the people who do the work',
            'Test results reviewed; continue, change or stop',
          ],
        },
        {
          title: '4. Build',
          columns: [
            'Interface, integrations, permissions, logging and cost controls built; acceptance tests written',
            'Acceptance tests pass on the test set',
          ],
        },
        {
          title: '5. Launch',
          columns: [
            'Released to one team or a share of the work, with people checking output and the measure tracked',
            'A measured result on live work and a named owner',
          ],
        },
        {
          title: '6. Run and hand-over',
          columns: [
            'Monitoring, model and prompt updates with re-tests, documentation and training. Support terms are agreed per project',
            'You hold the code, prompts, test set and accounts',
          ],
        },
      ],
    },

    // ========== SECURITY AND DATA ==========
    {
      type: 'text',
      eyebrow: 'Security and data',
      tone: 'ink',
      heading: 'Security, Privacy and AI Rules for Custom AI Applications',
      content: [
        'A custom AI application can see your documents, your customers\' details and sometimes your systems, so security and privacy are designed in from the first phase rather than added at the end.',
        '• **Least access.** The application can only read the data the task needs, and users only see results from documents they are already allowed to open.\n• **Known AI risks.** We design and test against the OWASP Top 10 for LLM Applications 2026, published 3 August 2026, including prompt injection, sensitive information disclosure, excessive agency, unbounded consumption and improper output handling.\n• **Output treated as untrusted.** Model output is checked before it is shown, stored or passed to another system, and the AI cannot take actions beyond what the task requires.\n• **Logs and limits.** Requests, sources, outputs and approvals are logged, and usage limits stop runaway costs.\n• **Secrets and accounts.** Keys are stored in secure configuration, and provider accounts are business accounts in your name.',
        'Provider data terms differ, and we record the ones that apply in the design:',
        '• **OpenAI API:** data sent to the API "is not used to train or improve OpenAI models" unless you opt in. Abuse monitoring logs are kept for up to 30 days by default, and zero data retention is available to eligible customers with OpenAI\'s approval.\n• **Anthropic API:** the commercial terms say Anthropic "may not train models on Customer Content from Services".\n• **Google Gemini API:** on paid services, prompts and responses are not used to improve Google\'s products. On unpaid services, they can be used to improve products and may be read by human reviewers, so we do not use the free tier for business data.',
        'The rules that most often apply:',
        '• **GDPR and UK GDPR, Article 25:** data protection by design and by default, meaning only the personal data needed for each purpose is processed.\n• **GDPR, Article 22:** people have the right not to be subject to decisions based solely on automated processing that have legal or similarly significant effects, so decisions about people keep a person in the loop.\n• **EU AI Act, Article 50:** since 2 August 2026, people must be told when they are interacting with an AI system, unless it is obvious. The Act defines a "provider" to include a business that has an AI system developed and puts it into service under its own name, so a custom system built for you may make you the provider. High-risk obligations now apply from 2 December 2027 for most stand-alone systems, after the July 2026 amendment.\n• **Your sector rules,** such as health, financial or legal confidentiality, set in the scope with your advisers. We are not lawyers, and this is not legal advice.',
      ],
    },

    // ========== OWNERSHIP AND RUNNING COSTS ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'Ownership, Model Changes and Running Costs',
      content: [
        'A custom AI application keeps costing money and keeps depending on outside models after launch. Three things should be clear before you commit.',
        '• **Who owns what.** You own the code, prompts, test sets, documentation, configurations and accounts we build. OpenAI\'s and Anthropic\'s business terms say the customer owns the outputs, and assign the provider\'s rights in them "if any". That is not the same as copyright: the US Copyright Office concluded in January 2025 that copyright "does not extend to purely AI-generated material", and that prompts alone do not make the user the author. Where it matters, such as product code or published content, people should shape and edit the result.\n• **Models change and retire.** OpenAI\'s policy is at least six months\' notice before retiring a generally available model, and Anthropic\'s is at least 60 days. For example, Anthropic retired Claude Sonnet 4.5 on 30 November 2026, about two months after announcing it. We keep the model behind a single layer in the code, so switching is a configuration change followed by a re-run of the test set, not a rewrite.\n• **Running costs.** Model providers charge per token, roughly per word read and written. On 7 December 2026, list prices per million input tokens ranged from $0.10 for Claude Haiku 5.5 to $2 for Claude Sonnet 5.5, with output priced higher. Prices change often, so we estimate the monthly cost per task from your volumes, set alerts, and choose the cheapest model that passes the test set.',
        'Hosting, monitoring and support are separate from model usage, and are included in the running-cost estimate in your proposal.',
      ],
    },

    // ========== MEASURING ==========
    {
      type: 'text',
      eyebrow: 'Measuring it',
      tone: 'secondary',
      heading: 'How to Tell If Your Custom AI Is Working',
      content: [
        'A custom AI application is working when the measure agreed at scope moves and stays moved, not when the demo impresses. These are the signs we review with clients:',
        '• **The measure moved.** Time per task, error rate or share of drafts used without major edits is better than the baseline on live work, not just on the test set.\n• **People use it.** The team it was built for uses it for the task without being chased, and their corrections are logged.\n• **Test scores hold.** The test set is re-run after every model, prompt or data change, and scores stay within the agreed range.\n• **Errors are caught.** Wrong or low-confidence outputs reach a person before they reach a customer, and each one is reviewed.\n• **Costs are predictable.** Model and hosting costs per task are tracked and stay within budget.\n• **Someone owns it.** A named person reports the measure and decides on changes.',
        'Reviews after launch are part of our process, and support terms are agreed per project. The code, prompts, test sets and accounts belong to you.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Custom AI Mistakes and How to Avoid Them',
      subheading: 'These are the reasons custom AI projects stall or quietly stop working.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Building what you could buy',
          columns: [
            'Months spent rebuilding a feature a tool already offers',
            'Check owned and bought tools first, and build only the gap',
          ],
        },
        {
          title: 'Judging it by a demo',
          columns: [
            'It looks right on five examples and fails on real work',
            'A test set of real cases, scored before launch and after every change',
          ],
        },
        {
          title: 'No plan for after launch',
          columns: [
            'Model updates, costs and errors drift with nobody watching',
            'A named owner, logs, cost alerts and re-tests on every change',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common custom AI mistakes: building what you could buy, avoided by checking owned and bought tools first; judging it by a demo, avoided with a test set of real cases scored before launch and after changes; and no plan for after launch, avoided with a named owner, logs, cost alerts and re-tests on every change.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Custom AI Development Costs',
      content: [
        'We do not publish fixed prices, because a drafting tool inside an existing system and a new application with several integrations and sensitive data are very different projects. Every proposal ties the fee to a defined first deliverable with a measure, and expansion is scoped only after it proves itself.',
        'What moves the cost:',
        '• **The task.** Narrow, repeated tasks with clear examples cost less to build and test than open-ended ones.\n• **Data.** Clean, reachable data costs less than documents spread across drives, inboxes and old systems.\n• **Integrations.** Each system the application reads from or writes to adds work, especially without a usable API.\n• **Risk and review.** Personal, financial or health data, and outputs that reach customers, need more testing, logging and review steps.\n• **Interface.** Using an existing screen or tool costs less than a new application.\n• **Running costs.** Model usage, hosting and support continue after launch, so we estimate them per task before you commit.',
        'The cheapest way to start is the [free automation audit](/free-automation-audit). We look at the task, your data and your current tools, tell you whether to build, buy or integrate, and give you a scoped proposal if a build makes sense.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Custom AI',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the task, data and tools, with a plain answer on build, buy, integrate or wait',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Scope and prototype',
          columns: [
            'Phases 1 to 3: a written scope, a design and a prototype scored on your real cases',
            'Businesses that want evidence before committing to a full build',
          ],
        },
        {
          title: 'Full build',
          columns: [
            'All six phases, from scope to a launched, measured application handed over to you',
            'A clear task with data and an owner in place',
          ],
        },
        {
          title: 'Review of an existing AI app',
          columns: [
            'A test set, an error review and a fix, rebuild or stop recommendation for an AI tool that is not delivering',
            'Teams whose first build or vendor tool did not work as hoped',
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
        'We would rather say no early than build something that will not be used. We are probably not the right partner if:',
        '• **You need a new foundation model** or machine learning research. We build applications on existing models.\n• **A tool already does the job.** If an off-the-shelf product fits, we will tell you and help you set it up or connect it instead.\n• **There is no task yet.** If you are still deciding where AI fits, start with [AI strategy consulting](/services/ai-strategy-advisory).\n• **You want AI to make decisions about people unchecked,** such as hiring, credit or medical decisions without human review.\n• **You need a large engineering team** for a long programme across many products and countries.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'In-House Team, Freelancer, Large Development Firm or Clickmasters',
      subheading: 'Four common ways to get custom AI built, compared on the points buyers ask about most.',
      columns: ['Option', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Your own developers',
          columns: [
            'Know your systems and stay after launch',
            'AI testing, retrieval and model changes are new skills; time comes from other work',
          ],
        },
        {
          title: 'Freelance AI developer',
          columns: [
            'Affordable and quick to start, often strong on one framework',
            'Ask about test sets, data handling, documentation and who supports it later',
          ],
        },
        {
          title: 'Large development firm',
          columns: [
            'Big teams, broad technology range and formal processes',
            'Priced and staffed for large programmes; build-versus-buy advice may favour building',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Build-versus-buy checked first, real-case testing, integration with your tools, and everything handed over in your name',
            'Sized for small and mid-sized businesses and one task at a time. Needs time from the people who do the work',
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
        '• **Before you build:** [AI strategy consulting](/services/ai-strategy-advisory) and the [free automation audit](/free-automation-audit).\n• **AI agents and assistants:** [AI agents and assistants](/services/ai-agents-and-assistants), [AI agent development](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI chatbot development](/services/ai-chatbots) and [AI voice agents](/services/ai-voice-agents).\n• **Automation:** [AI automation](/services/ai-automation), [AI workflow automation](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation) and [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software).\n• **Data and integration:** [data and integration](/services/data-and-integration), [AI integration services](/products/general-ai-automation/ai-integration-services) and [AI document and data intelligence](/products/ai-document-data-intelligence).\n• **Guides:** [how to scope an AI project](/blog/how-to-scope-an-ai-project), the [AI implementation roadmap](/blog/ai-implementation-roadmap) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Custom AI Development FAQs',
      items: [
        {
          title: 'What is custom AI development?',
          description:
            'Custom AI development is designing and building an AI application for a specific task in your business, using your own data and systems, when no off-the-shelf tool does it well enough. It usually means building on an existing AI model, with your data, logic, interface, tests and integrations around it, not training a new model.',
        },
        {
          title: 'What do custom AI development services include?',
          description:
            'Ours include scoping the task and measure, checking build versus buy, data access and retrieval, model choice, the application and integrations, a test set from your real cases, guardrails and human review where it matters, a limited launch, monitoring, documentation and hand-over with everything in your name.',
        },
        {
          title: 'Should we build custom AI or buy a tool?',
          description:
            'Buy or switch on a feature you already own if it does most of the job. Integrate a model into your systems if the capability exists but the connection is missing. Build custom only when the task depends on your own data, logic or interface and no tool does it well enough, and when someone will own it after launch.',
        },
        {
          title: 'Do we need to train our own AI model?',
          description:
            'Almost never at the start. Most business applications work by giving an existing model the right instructions and the right documents for each request. Fine-tuning is considered only after that has been tried and measured, and training a model from scratch is rarely justified for a small or mid-sized business.',
        },
        {
          title: 'Which AI models do you use?',
          description:
            'We choose per task, based on quality on your test set, speed, cost and the provider\'s data terms. We build with models from several providers and keep the application able to switch, so you are not tied to one vendor if prices, terms or quality change.',
        },
        {
          title: 'How do you stop the AI from making things up?',
          description:
            'By limiting what it may answer from, showing the source for each claim, checking outputs automatically, and sending anything uncertain or important to a person. No method removes errors entirely, so we measure the error rate on a test set of your real cases before launch and keep measuring after it.',
        },
        {
          title: 'Is our data used to train the AI provider\'s models?',
          description:
            'It depends on the provider and the plan. Business API plans from the main providers generally do not train on your data by default, but retention periods and options differ. We check the current terms for the providers we propose and record them in the design, and we use business accounts in your name.',
        },
        {
          title: 'Who owns the code and the system?',
          description:
            'You do. The code, prompts, test sets, documentation, configurations and accounts are handed over and held in your name. The AI models themselves belong to their providers and are used under their terms, so the design records which providers are used and how to switch if needed.',
        },
        {
          title: 'Can custom AI work with our existing software?',
          description:
            'Usually, yes. We connect to CRMs, ERPs, document stores, databases and your own products through their APIs, and through database access or file exchange where there is no API. Where the task is mainly connecting a model to existing systems, an integration project is often enough.',
        },
        {
          title: 'How much does custom AI development cost?',
          description:
            'Cost depends on the task, the state of your data, the number of integrations, the level of risk and review, the interface and the running costs after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal for a defined first deliverable if a build makes sense.',
        },
        {
          title: 'How long does it take to build a custom AI application?',
          description:
            'It depends on the task, the data and the systems involved. We start with a prototype tested on your real cases, so you see results before committing to the full build, and launch to a limited group first. The timeline is agreed in your proposal.',
        },
        {
          title: 'What happens when the AI model changes or is retired?',
          description:
            'Providers update and retire models regularly, so the application is built to switch models without a rewrite. When a model changes, we re-run the test set, compare the results with the current version and only switch when the scores hold. Support terms for this are agreed per project.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Whether to Build, Buy or Integrate',
      subheading:
        'Book a free automation audit. We look at the task, your data and the tools you already pay for, then send back whether a custom build makes sense, what the first deliverable and its measure would be, and a scoped proposal. If a tool you can buy already does the job, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
