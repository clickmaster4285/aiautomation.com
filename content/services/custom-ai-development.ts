// content/services/custom-ai-development.ts
// Service page: /services/custom-ai-development (AI Strategy & Development category).
// Primary keyword cluster: "custom AI development", "AI development services", "AI development company",
// "AI application development" (see content/solution-index.ts). /custom-ai-development redirects here (next.config.ts).
// Ownership: "custom AI automation software" belongs to /products/general-ai-automation/custom-ai-automation-software;
// AI agents to /services/ai-agent-development; document Q&A assistants to /services/ai-knowledge-assistants.
// See content/seo-content/custom-ai-development-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/custom-ai-development-seo/. Diagrams: scripts/content-images/pages/custom-ai-development.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. The old "500+ projects / 120+ clients" stats were never approved and have been removed.
// Third-party statistics and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Third pass (17 Dec 2026): reports/custom-ai-development/. Single-markup tables, process prose merged into the phase
// table, Common Mistakes removed (covered by routes, testing, measuring), model switching and ownership qualified,
// prices and legal facts re-verified on primary sources, evaluation by application type, which-service-fits routing.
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
  ogImageAlt:
    'Custom AI Development Services from Clickmasters AI Automation: AI applications built on your data and systems, tested on your real cases before launch.',
  schema: { serviceType: 'Custom AI development', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-19',
  singleTables: true,
  conversion: {
    "formIntro": "No pitch. A free 30-minute call about one AI requirement: the task, the data you have and the tools you already pay for. If a product already does it, we will say so.",
    "messagePlaceholder": "What should the AI do? e.g. draft proposals from past bids (optional)",
    "barNote": "Free 30-minute call: build, buy or integrate",
    "barText": "Discuss a Requirement"
  },
  title: 'Custom AI Development Services | Clickmasters',
  metaDescription:
    'Custom AI development services for small and mid-sized businesses: AI applications built on your data and systems, tested on your real cases before launch.',
  keywords:
    'custom ai development, custom ai development services, ai development services, ai development company, custom ai solutions, ai application development, custom llm application development, build vs buy ai',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Custom AI Development Services: AI Applications Built on Your Data',
      subheading:
        'Custom AI development means building an AI application around one specific job in your business, using your own documents, records and systems, when no off-the-shelf tool does it well enough. Clickmasters builds these for small and mid-sized businesses: scoped to a measurable task, tested on your real cases before launch, connected to the tools your team already uses, and handed over with the code, documentation and accounts in your name.',
      stats: [
        { label: 'WE BUILD', value: 'AI features, internal AI tools and document AI' },
        { label: 'ON', value: 'Your data, your systems, models chosen per task' },
        { label: 'TESTED', value: 'On your real cases, before and after launch' },
        { label: 'HANDED OVER', value: 'Code, prompts, test sets and accounts, under your contract' },
      ],
      ctas: [
        { text: 'Discuss a Custom AI Requirement', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-a-proposal-drafting-tool-for-an-engineering-consultancy' },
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
        '• **What it is:** designing, building and running an AI application for one defined job, such as drafting proposals from past work, classifying and extracting data from documents, or adding AI features to your own software.\n• **What it is not:** training a new AI model from scratch, or simply calling an AI API. Almost every business application today is built on an existing model; the custom work is your data, business logic, interface, integrations and tests around it.\n• **Who it is for:** businesses with roughly 10 to 500 staff that have a clear, repeated task, the data to support it, and no tool that does it well enough.\n• **What makes it different:** we check build versus buy first, test on your real cases rather than demos, and hand over the code, documentation and test set, so the system can be maintained without us.\n• **Where it fits:** after [AI strategy](/services/ai-strategy-advisory) has found the task, or when a [free automation audit](/free-automation-audit), a 30-minute call about one task, shows that nothing off the shelf fits.',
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
        'Our custom AI development services cover six parts:',
        '• **Task and measure:** one job, real examples of it done well, and the number that will show whether the system works, such as time per document, error rate or share of drafts used without major edits.\n• **Data and retrieval:** the documents and records the system may use, how it finds the right ones for each request, and permissions so people only see what they are allowed to see.\n• **Model and prompts:** the model chosen per task on quality, speed, cost and data terms, with prompts and instructions kept in version control like code.\n• **Application and integrations:** the screens, APIs and connections to your CRM, document store, database or product, so the output lands where people work.\n• **Tests and guardrails:** a test set built from your real cases, automatic checks on output, and a person approving anything where a mistake would matter.\n• **Run and hand-over:** logging, cost monitoring, updates when models change, documentation and training, with all accounts in your name.',
        'Some jobs fit a dedicated service better, and we will point you to it:',
        '• **Actions across your systems:** an AI that works through tasks and takes actions on its own fits [AI agent development](/services/ai-agent-development); our guide to [AI agents for business](/products/ai-agents-platforms) compares built-in and custom agents first.\n• **Answers from your documents:** people asking questions of your documents and knowledge base fit [AI knowledge assistants](/services/ai-knowledge-assistants).\n• **Document processing at volume:** reading, classifying and extracting data from many documents fits [AI document and data intelligence](/products/ai-document-data-intelligence).\n• **Workflows between apps:** multi-step work across your business applications fits [AI workflow automation](/services/ai-workflow-automation).\n• **Connecting a model:** when a model only needs connecting to a system you already run, [AI integration services](/products/general-ai-automation/ai-integration-services) are enough.\n• **A standard tool:** if an off-the-shelf AI tool already does the job, we will say so and help you set it up.',
        'This page covers the rest: custom AI applications and AI features built around a specific task, with your own business logic, interface and tests.',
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
          title: 'Generative AI Drafting Tools',
          description:
            'First drafts of proposals, reports, quotes or letters generated from your past work and templates, reviewed by a person before they go out.',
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
          title: 'RAG Applications on Your Data',
          description:
            'Retrieval-augmented generation (RAG): the application finds the relevant records or documents for each request, respecting user permissions, and answers or drafts from them with sources shown.',
          icon: 'Brain',
        },
        {
          title: 'Review and Checking Tools',
          description:
            'AI that checks documents against a checklist or policy and flags what a person should look at, rather than deciding on its own.',
          icon: 'UserCheck',
        },
        {
          title: 'AI-Powered Internal Tools',
          description:
            'Small internal applications with an AI step at their core, such as a triage screen or a quoting helper, built on your data and logins.',
          icon: 'Layers',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Proposal Drafting Tool for an Engineering Consultancy',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      example: {
        "label": "Illustrative example",
        "situation": "An engineering consultancy with 60 staff whose senior engineers write a long proposal for every bid.",
        "challenge": "Most of the time goes on finding and adapting past proposal text. A general chat assistant did not know the firm’s work, and staff pasted client documents into personal accounts.",
        "approach": "A drafting tool inside the intranet that extracts tender requirements, retrieves past proposals the user may open, drafts sections with citations and checks them against rules before the bid lead reviews.",
        "systems": [
          "Intranet and single sign-on",
          "Library of past proposals and project sheets",
          "Document extraction",
          "Permission-aware retrieval",
          "Language model API",
          "Rule-check service",
          "Bid template export",
          "Test set and logging"
        ],
        "checks": [
          "A test set of twenty past bids, scored by bid leads, run before launch and after every change",
          "Retrieval limited to documents the user may open; confidential client files excluded",
          "Every claim in the draft cites the past proposal it came from",
          "Software checks requirement coverage, word limits, cited projects and client names",
          "Edits and rejected sections are logged"
        ],
        "benefits": [
          "Bid leads start from a reviewable draft instead of a blank page",
          "Past work is reused consistently, with its source shown",
          "Client documents stay in an approved tool instead of personal accounts",
          "The test set shows whether the tool still works after a change"
        ],
        "oversight": [
          "The bid lead approves every section; nothing is submitted automatically",
          "The AI writes text; the software checks rules; a person decides",
          "Draft quality depends on the proposal library being kept current",
          "A model or provider change means re-running the test set"
        ]
      },
      visuals: [
        {
          "kind": "assistant",
          "title": "Proposal drafting tool: section review screen",
          "context": [
            "Tender: bridge inspection framework (synthetic)",
            "Section 2 of 5: relevant experience",
            "Signed in as: bid lead"
          ],
          "requirements": [
            {
              "label": "R1 Structural inspection experience in the last five years",
              "status": "done"
            },
            {
              "label": "R2 Named lead engineer with chartered status",
              "status": "done"
            },
            {
              "label": "R3 Approach to lane closures and traffic management",
              "status": "done"
            },
            {
              "label": "R4 Format of digital inspection records",
              "status": "review"
            }
          ],
          "sources": [
            {
              "ref": "1",
              "title": "Proposal P-0412, highway structures framework (synthetic)"
            },
            {
              "ref": "2",
              "title": "Project sheet PS-118, footbridge inspections (synthetic)"
            },
            {
              "ref": "3",
              "title": "Staff profile, proposed lead engineer (synthetic)"
            }
          ],
          "draft": {
            "heading": "Relevant experience",
            "text": "Over the last five years the team has carried out principal and general inspections of highway structures under a regional framework [1], including footbridge inspections at night under lane closures [2]. The proposed lead engineer is chartered and led both commissions [3]."
          },
          "checks": [
            {
              "label": "Every tender requirement addressed: 3 of 4, R4 not covered",
              "status": "review"
            },
            {
              "label": "Within the 500-word limit for this section",
              "status": "done"
            },
            {
              "label": "Every cited project exists in the library",
              "status": "done"
            },
            {
              "label": "No client named without approval",
              "status": "done"
            }
          ],
          "status": "Waiting for the bid lead to review · not submitted",
          "note": "Synthetic data for demonstration: the tender, proposals and staff are invented and this is not a client system. It shows the review steps the example describes: cited sources, rule checks by software and a person who approves."
        }
      ],
      content: [
        'This example is an illustration, not a client case. Take an engineering consultancy with 60 staff. Senior engineers spend hours on each bid, mostly finding and adapting text from past proposals. A general chat assistant was tried, but it did not know the firm\'s past work and staff were pasting client documents into a personal account. Off-the-shelf proposal tools were checked first; none could use the firm\'s own project library well. The task is a first draft of the method statement and relevant experience sections, measured by time to a reviewable draft and the share of drafts the bid lead uses without major rework.',
        '1. **Business data in:** the bid lead uploads the tender documents and picks the sector and client type.\n2. **Extraction:** the software extracts the requirements, deadlines and evaluation criteria from the tender into fields the bid lead can correct.\n3. **Retrieval:** it searches past proposals and project sheets for the most relevant sections, using only documents the user is allowed to open. Confidential client files are excluded.\n4. **AI draft:** the model writes a first draft of each section from the retrieved text, citing the past proposal each claim came from. This is the only step the AI generates.\n5. **Rule checks:** the software, not the AI, checks the draft against business rules: every requirement addressed, word limits met, every cited project present in the library, and no client named without approval. Failures are flagged on the screen.\n6. **Human review:** the bid lead edits the draft, checks the flagged items and the sources, and approves each section. Nothing is submitted without that step.\n7. **Final output:** the approved sections are exported into the firm\'s bid template, inside its existing intranet.\n8. **Monitoring and improvement:** edits and rejected sections are logged; the test set of twenty past bids, scored by bid leads, is re-run whenever the model, prompts or library change; and the bid team owns the tool with documentation and training.',
        'The firm ends with one tool that does one job, a test set that shows whether it still works, and a policy staff can follow. The AI writes the words; the software checks them against the rules and sources; a person decides. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [finance and accounting](/industries/ai-automation-for-finance-accounting).',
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
            'Your office suite, CRM or helpdesk already includes AI that covers the task. See [AI-powered business software](/products/general-ai-automation/ai-powered-business-software)',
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
      heading: 'Should You Build Custom AI? Check These First',
      content: [
        'Every custom AI idea goes through the same five questions, in this order. A "yes" to any of them sends the idea to a cheaper or safer route first. Ideas that pass all five are good candidates for a custom build.',
        'Buying is the common answer, even for large companies. In Menlo Ventures\' December 2025 report, based on a survey of 495 US enterprise AI decision-makers, 76% of AI use cases were purchased rather than built internally, up from 53% in 2024. Menlo is a venture investor in AI companies and the sample is large US firms, so treat it as a direction rather than a rule for your business.',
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
        'AI output varies from one request to the next, so a few good examples in a demo prove very little. Grounding a model in your own documents helps, but it does not make it error-free. A Stanford study published in the Journal of Empirical Legal Studies in 2025 tested AI legal research tools built on the vendors\' own legal databases. They made fewer errors than a general chatbot, but each still hallucinated more than 17% of the time.',
        'So we test custom AI the way you would test any system that can be wrong. We cannot promise perfect accuracy; we can measure it and decide in advance what is good enough:',
        '• **A test set from your real cases.** Before building, we collect examples with known good answers, chosen by the people who do the work, including the awkward and unusual ones.\n• **A pass mark agreed in advance.** The scope says what score on the test set is good enough to launch, and what result means stop.\n• **Automatic checks on every output.** Format, required fields, sources cited, values within range, and nothing sent outside the system that should not be.\n• **People where it matters.** Anything that reaches a customer, moves money or affects a person is approved by someone before it is used, at least until the measured error rate justifies less review.\n• **Failure cases on purpose.** Missing data, documents in the wrong format, questions the system should refuse, and attempts to make it ignore its instructions.\n• **Permission tests.** Users are checked to see only results from documents and records they are allowed to open.\n• **Re-tests on every change.** The test set is run again as a regression test whenever the model, prompts, documents or code change, and the results are compared before the change goes live.\n• **Corrections feed back.** Errors found in live use are added to the test set, so the same mistake is caught next time, and live monitoring tracks error, review and cost rates.',
        'What is measured depends on the application:',
        '• **Document extraction:** accuracy per field against the correct values, and how often low-confidence items are sent for review.\n• **RAG applications:** whether the right sources are retrieved for each question, whether answers stay within those sources, and how often the system invents an answer (hallucination) or says it does not know.\n• **Agents and tool use:** whether the right tool is called with the right inputs, and that actions outside the permitted list are refused.\n• **Generated text:** reviewers score drafts against a rubric and against the version a person actually used.\n• **Conversation scoring:** agreement with trained reviewers on each criterion, and how often reviewers override the AI. Our guide to [customer service QA automation](/blog/customer-service-qa-automation) shows how this works for support calls, chats and emails.',
        'This follows the providers\' own advice. OpenAI\'s guide to optimising accuracy says prompt engineering "is typically the best place to start" and recommends having "a solid evaluation set" to use as a baseline before trying retrieval or fine-tuning.',
      ],
    },

    // ========== PROCESS AND PHASE GATES ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Custom AI, From Scope and Test Set to Hand-Over',
      subheading:
        'Each phase ends with something you approve. The prototype is tested on your real cases before the full build, and launch starts small with people checking output. The timeline depends on the task, data, systems and review time, so it is set in your proposal.',
      columns: ['Phase', 'What we do', 'What you approve before the next phase'],
      items: [
        {
          title: 'Scope',
          columns: [
            'The task, users, real examples and measure are defined, and owned or bought tools are checked first',
            'You approve a written scope with the measure and a stop rule',
          ],
        },
        {
          title: 'Data and design',
          columns: [
            'Data sources and permissions mapped, architecture and model choice documented, guardrails and review points agreed',
            'You approve the design and the data it will use',
          ],
        },
        {
          title: 'Prototype',
          columns: [
            'A working version run on a test set of your real cases, scored by the people who do the work',
            'You review the test results and decide: continue, change or stop',
          ],
        },
        {
          title: 'Build',
          columns: [
            'Interface, integrations, permissions, logging and cost controls built; acceptance tests written',
            'Acceptance tests pass on the test set, and you sign off',
          ],
        },
        {
          title: 'Launch',
          columns: [
            'Released to one team or a share of the work, with people checking output and the measure tracked',
            'A measured result on live work, and you name an owner',
          ],
        },
        {
          title: 'Run and hand-over',
          columns: [
            'Monitoring, model and prompt updates with re-tests, documentation and training. Support terms are agreed per project',
            'Code, prompts, test set, documentation and accounts handed over as agreed in your contract',
          ],
        },
      ],
    },

    // ========== SECURITY AND DATA ==========
    {
      type: 'text',
      eyebrow: 'Security and data',
      tone: 'secondary',
      heading: 'Security, Privacy and AI Rules for Custom AI Applications',
      content: [
        'A custom AI application can see your documents, your customers\' details and sometimes your systems, so security and privacy are designed in from the first phase rather than added at the end. These controls are standard on every build:',
        '• **Least access.** The application can only read the data the task needs, and users only see results from documents they are already allowed to open.\n• **Inputs and outputs validated.** Inputs are checked before they reach the model, and model output is treated as untrusted: validated before it is shown, stored or passed to another system.\n• **Tools on an allowlist.** Where the AI can call tools, it can call only those approved for the task, with the task\'s permissions, and actions that change records or reach customers wait for a person.\n• **Logs and limits.** Requests, sources, outputs and approvals are logged, and rate and usage limits stop runaway costs.\n• **Secrets and accounts.** Keys are stored in secure configuration, and provider accounts are business accounts in your name.',
        'We test against the OWASP Top 10 for LLM Applications 2026, released in August 2026. Its risks are prompt injection (LLM01), sensitive information disclosure (LLM02), excessive agency (LLM03), supply-chain weaknesses (LLM04), data and model poisoning (LLM05), unbounded consumption (LLM06), misinformation (LLM07), hidden context exposure such as leaked system prompts (LLM08), vector and embedding weaknesses (LLM09) and improper output handling (LLM10). Which apply, and how far testing goes, depends on what the system can see and do, so further controls are agreed per project: separating data between clients or departments, penetration testing, data residency, or approval steps your sector requires.',
        'Provider data terms differ, and we record the ones that apply in the design:',
        '• **OpenAI API:** data sent to the API "is not used to train or improve OpenAI models" unless you opt in. Abuse monitoring logs are kept for up to 30 days by default, and zero data retention is available to eligible customers with OpenAI\'s approval.\n• **Anthropic API:** the commercial terms say Anthropic "may not train models on Customer Content from Services". API inputs and outputs are deleted within 30 days by default, with exceptions such as content flagged in a policy review, and zero data retention is arranged through Anthropic\'s sales team, though not for every feature or model.\n• **Google Gemini API:** on paid services, prompts and responses are not used to improve Google\'s products, but are logged for a limited period to detect abuse. On unpaid services, they can be used to improve products and may be read by human reviewers, so we do not use the free tier for business data. In the EEA, Switzerland and the UK, only paid services may be used for applications offered to users there.\n• **Consumer apps are different.** Personal ChatGPT and Claude accounts have their own terms and may use chats for training unless you opt out, which is one reason staff should not paste client documents into them.',
        'A business API does not by itself make an application compliant; it is one input to the design.',
        'The rules that most often apply:',
        '• **GDPR and UK GDPR, Article 25:** controllers must build data protection in from the design stage and, by default, process only the personal data needed for each purpose. As the controller, your business carries this duty; we design to support it.\n• **GDPR, Article 22:** people have the right not to be subject to solely automated decisions with legal or similarly significant effects, unless an exception applies, such as a contract, a law or explicit consent; even then they must be able to obtain human intervention, give their view and contest the decision. In the UK, the Data (Use and Access) Act 2025 replaced this with Articles 22A to 22D from 5 February 2026. Not every AI-assisted decision falls under these rules, but we design for meaningful human review wherever a decision significantly affects a person.\n• **EU AI Act, Article 50:** since 2 August 2026, providers must design AI systems that interact directly with people so that those people know they are dealing with AI, unless it is obvious, and generative systems must mark synthetic audio, images, video and text in a machine-readable way. Deployers must disclose deepfakes, and AI-written text published to inform the public on matters of public interest unless a person holds editorial responsibility for it. Under Article 3(3), a business that has an AI system developed for it and puts it into service under its own name or trademark is its provider, so a custom system built for you may make you the provider rather than only a deployer.\n• **EU AI Act, high-risk systems:** after the Digital Omnibus on AI (Regulation (EU) 2026/1744), the high-risk requirements apply from 2 December 2027 for stand-alone systems listed in Annex III, such as recruitment or credit scoring, and from 2 August 2028 for AI built into products covered by EU product-safety law (Annex I). Most business applications are not high-risk, but the classification is checked in the scope.\n• **Your sector rules,** such as health, financial or legal confidentiality, set in the scope with your advisers. Obligations depend on what the system does and who uses it. We are not lawyers, we do not certify compliance, and this is not legal advice.',
      ],
    },

    // ========== OWNERSHIP AND RUNNING COSTS ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'Ownership, Model Changes and Running Costs',
      content: [
        'A custom AI application keeps costing money and keeps depending on outside models after launch. Three things should be clear before you commit.',
        '• **Who owns what.** Ownership is set by your contract, and different parts have different owners. Code written for your project, its prompts, test sets, configurations and documentation are normally assigned to you. Reusable components we bring from earlier work are licensed to you for the project rather than sold. Open-source libraries keep their own licences, and AI models and APIs stay with their providers under their terms. Material you provide stays yours. For outputs, OpenAI\'s and Anthropic\'s business terms say the customer owns them and assign the provider\'s rights "if any", to the extent the law allows. That is not the same as copyright: the US Copyright Office concluded in January 2025 that copyright "does not extend to purely AI-generated material", and that prompts alone do not make the user the author. Where it matters, such as product code or published content, people should shape and edit the result. This is not legal advice.\n• **Models change and retire.** OpenAI\'s policy is at least six months\' notice before retiring a generally available model, and Anthropic\'s is at least 60 days; preview models can go at much shorter notice. Anthropic, for example, retired Claude Sonnet 4.5 on 30 November 2026, 61 days after announcing it. We keep the model behind one layer in the code, which contains the work of a switch but does not remove it: providers differ in how they request structured output and tool calls, which files and images they accept, and their limits, so the adapter, prompts and integrations may need changes. The test set and regression tests are re-run, and the new model goes live only if the scores hold.\n• **Running costs.** Model providers charge per token, and input and output are priced separately. A token is a piece of a word: about three-quarters of an English word on OpenAI\'s models, and around half a word on Anthropic\'s current models, varying by model and language. As an example, on 17 December 2026 Anthropic listed Claude Haiku 5.5 at $0.10 per million input tokens and $0.50 per million output tokens, and Claude Sonnet 5.5 at $2 and $10. Batch processing halves those prices, and prompt caching cuts the cost of repeated input. Prices change often, so we estimate the monthly cost per task from your volumes using the provider\'s current pricing, set alerts, and choose the cheapest model that passes the test set.',
        'Hosting, monitoring and support are separate from model usage, and are included in the running-cost estimate in your proposal.',
        '**Sources, checked 17 December 2026:** [EU AI Act](https://eur-lex.europa.eu/eli/reg/2024/1689/oj), [Digital Omnibus on AI, Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj), [GDPR Article 22](https://www.legislation.gov.uk/eur/2016/679/article/22/2020-01-31), [UK commencement of the automated decision-making rules](https://www.legislation.gov.uk/uksi/2026/82/regulation/2/made), [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/), [OpenAI API data controls](https://developers.openai.com/api/docs/guides/your-data), [Anthropic commercial terms](https://www.anthropic.com/legal/commercial-terms), [Gemini API terms](https://ai.google.dev/gemini-api/terms), [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing), [Anthropic model deprecations](https://platform.claude.com/docs/en/about-claude/model-deprecations), [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations), [OpenAI: Optimizing LLM Accuracy](https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy), [US Copyright Office: Copyrightability report](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf), [Stanford: Hallucination-Free?](https://law.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools) and [Menlo Ventures: 2025 State of Generative AI in the Enterprise](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/).',
      ],
    },

    // ========== MEASURING ==========
    {
      type: 'text',
      eyebrow: 'Measuring it',
      tone: 'paper',
      heading: 'How to Tell If Your Custom AI Is Working',
      content: [
        'A custom AI application is working when the measure agreed at scope moves and stays moved, not when the demo impresses. These are the signs we review with clients:',
        '• **The measure moved.** Time per task, error rate or share of drafts used without major edits is better than the baseline on live work, not just on the test set.\n• **People use it.** The team it was built for uses it for the task without being chased, and their corrections are logged.\n• **Test scores hold.** The test set is re-run after every model, prompt or data change, and scores stay within the agreed range.\n• **Errors are caught.** Wrong or low-confidence outputs reach a person before they reach a customer, and each one is reviewed.\n• **Costs are predictable.** Model and hosting costs per task are tracked and stay within budget.\n• **Someone owns it.** A named person reports the measure and decides on changes.',
        'Reviews after launch are part of our process, and support terms are agreed per project. The code, prompts, test sets and accounts belong to you.',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'secondary',
      heading: 'What Custom AI Development Services Cost',
      content: [
        'We do not publish fixed prices, because a drafting tool inside an existing system and a new application with several integrations and sensitive data are very different projects. Every proposal ties the fee to a defined first deliverable with a measure, and expansion is scoped only after it proves itself.',
        'What moves the cost:',
        '• **The task.** Narrow, repeated tasks with clear examples cost less to build and test than open-ended ones.\n• **State of your data.** Clean, reachable data costs less than documents spread across drives, inboxes and old systems.\n• **Integrations.** Each system the application reads from or writes to adds work, especially without a usable API.\n• **Risk and review.** Personal, financial or health data, and outputs that reach customers, need more testing, logging and review steps.\n• **Interface.** Using an existing screen or tool costs less than a new application.\n• **Costs after launch.** Model usage, hosting and support continue after launch, so we estimate them per task before you commit.',
        'The cheapest way to start is the [free automation audit](/free-automation-audit): a 30-minute call about one task. We look at the business requirement, the software you already run, the data available and whether the idea is technically feasible, tell you whether to build, buy or integrate, suggest a sensible first milestone, and send a scoped proposal if a build makes sense.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'ink',
      heading: 'Ways to Work With Us on Custom AI Development Services',
      subheading: 'Every engagement starts with the free automation audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A 30-minute call about one task, with a plain answer on build, buy, integrate or wait, and a suggested first milestone',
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
            'All six phases, from scope to a launched, measured application handed over as agreed in your contract',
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
      tone: 'paper',
      heading: 'When to Buy a Tool or Hire a Larger Team Instead',
      content: [
        'We would rather say no early than build something that will not be used. We are probably not the right partner if:',
        '• **You need a new foundation model** or machine learning research. We build applications on existing models.\n• **A tool already does the job.** If an off-the-shelf product fits, we will tell you and help you set it up or connect it instead.\n• **There is no task yet.** If you are still deciding where AI fits, start with [AI strategy consulting](/services/ai-strategy-advisory).\n• **You want AI to make decisions about people unchecked,** such as hiring, credit or medical decisions without human review.\n• **You need a large engineering team** for a long programme across many products and countries.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'secondary',
      heading: 'In-House Team, Freelancer, Large Development Firm or Clickmasters',
      subheading: 'Four common ways to get custom AI built, compared on the points buyers ask about most when choosing a custom AI development company.',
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
            'Build-versus-buy checked first, real-case testing, integration with your tools, and code, documentation and accounts handed over as agreed in your contract',
            'Sized for small and mid-sized businesses and one task at a time. Needs time from the people who do the work',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'ink',
      heading: 'Related Services and Guides',
      content: [
        '• **Before you build:** [AI strategy consulting](/services/ai-strategy-advisory) and the [free automation audit](/free-automation-audit).\n• **AI agents and assistants:** [AI agents and assistants](/services/ai-agents-and-assistants), [AI agent development services](/services/ai-agent-development), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI chatbot development](/services/ai-chatbots) and [AI voice agent development](/services/ai-voice-agents).\n• **Automation:** [AI automation](/services/ai-automation), [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation) and [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software).\n• **Data and integration:** [data and integration](/services/data-and-integration), [AI integration services](/products/general-ai-automation/ai-integration-services) and [AI document and data intelligence](/products/ai-document-data-intelligence).\n• **Guides:** [how to scope an AI project](/blog/how-to-scope-an-ai-project), the [AI implementation roadmap](/blog/ai-implementation-roadmap) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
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
            'We choose per task, based on quality on your test set, speed, cost and the provider\'s data terms. The model sits behind one layer in the code, so a change of model or provider is a contained piece of work rather than a rebuild, though prompts, tool calls and output formats may need adapting and the test set decides whether the switch goes live.',
        },
        {
          title: 'How do you stop the AI from making things up?',
          description:
            'By limiting what it may answer from, showing the source for each claim, checking outputs automatically, and sending anything uncertain or important to a person. No method removes errors entirely, so we measure the error rate on a test set of your real cases before launch and keep measuring after it.',
        },
        {
          title: 'Is our data used to train the AI provider\'s models?',
          description:
            'It depends on the provider and the plan. The OpenAI, Anthropic and paid Google Gemini APIs say they do not train on API data by default, but each may keep it for a limited period, often up to 30 days, for abuse monitoring, and zero-retention options need the provider\'s approval. Consumer apps such as personal ChatGPT or Claude accounts have different terms and may use chats for training unless you opt out. We record the terms of the providers we propose in the design, and use business accounts in your name. A business API does not by itself make an application compliant.',
        },
        {
          title: 'Who owns the code and the system?',
          description:
            'Ownership is set by your contract. Code written for your project, its prompts, test sets, configurations and documentation are normally assigned to you, and accounts are opened in your name. Reusable components we bring are licensed for your use, open-source libraries keep their own licences, and AI models stay with their providers under their terms. The design records which third-party services and licences are used.',
        },
        {
          title: 'Can custom AI work with our existing software?',
          description:
            'Usually, yes. We connect to CRMs, ERPs, document stores, databases and your own products through their APIs, and through database access or file exchange where there is no API. Where the task is mainly connecting a model to existing systems, an integration project is often enough.',
        },
        {
          title: 'What does the free audit cover for a custom AI idea?',
          description:
            'A 30-minute call about one task. We go through the business requirement, the software you already run, the data that is available, whether the idea is technically feasible, and whether to build, buy or integrate, and suggest a sensible first milestone. Bring a description of the task and a few real examples if you can. After you send the form, we contact you to arrange the call. If a build makes sense, we follow up with a scoped proposal. It is advice, not a technical audit: we do not need access to your systems, and there is no obligation.',
        },
        {
          title: 'How much do custom AI development services cost?',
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
            'Providers update and retire models regularly, with notice periods that differ by provider. The model sits behind one layer in the code, which keeps the change contained, but prompts, tool calls or output formats may need adapting. We re-run the test set and regression tests, compare the results with the current version and only switch when the scores hold. Support terms for this are agreed per project.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Whether to Build, Buy or Integrate',
      subheading:
        'Book a free automation audit: a 30-minute call about one task. We look at the requirement, your data and the tools you already pay for, then tell you whether a custom build makes sense and what a first milestone and its measure would be. If a build makes sense, we send a scoped proposal; if a tool you can buy already does the job, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Discuss Your AI Requirement',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
