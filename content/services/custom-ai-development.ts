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
// Fourth pass (29 Dec 2026): page shortened and proof added. The test-set figures are real output of
// public/downloads/ai-test-set-size.mjs.txt (if it changes, run it again and update them here). "At a glance", measuring, "Not a
// fit" and the related links were merged into other sections; security and legal text cut to what a buyer needs. Prices are the
// model provider's list prices, dated; no Clickmasters prices.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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
    'custom ai development, custom ai development services, ai development services, ai development company, custom ai solutions, ai application development, custom llm application development, build vs buy ai, custom ai software development, custom ai app development, generative ai development services',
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
        { label: 'TESTED', value: 'On your real cases, with enough of them to mean something' },
        { label: 'HANDED OVER', value: 'Code, prompts, test sets and accounts, under your contract' },
      ],
      ctas: [
        { text: 'Discuss a Custom AI Requirement', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-a-proposal-drafting-tool-for-an-engineering-consultancy' },
        { text: 'Start with AI strategy', link: '/services/ai-strategy-advisory' },
      ],
    },

    // ========== WHAT IT INCLUDES ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What Custom AI Development Includes',
      content: [
        'Custom AI rarely means training your own model. The models are bought as a service, and the engineering is everything around them: what the system may see, how it is asked, how its output is checked, and how it keeps working when the model or your data changes. It suits businesses with roughly 10 to 500 staff, one clear repeated task and no tool that does it well enough. You may also see this work sold as custom AI software development or generative AI development. Our custom AI development services cover six parts:',
        '• **Task and measure:** one job, real examples of it done well, and the number that shows whether it works.\n• **Data and retrieval:** the records the system may use, how it finds the right ones, and who may see them.\n• **Model and prompts:** chosen per task on quality, speed, cost and data terms.\n• **Application and integrations:** screens and connections to your CRM, document store or product.\n• **Tests and guardrails:** a test set from your real cases, automatic checks, and a person approving where a mistake would matter.\n• **Run and hand-over:** logs, cost monitoring, model updates, documentation and training.',
        'Some jobs fit another service better. An AI that takes actions on its own is [AI agent development](/services/ai-agent-development), and [AI agents for business](/products/ai-agents-platforms) compares built-in and custom agents. Answers from your documents fit [AI knowledge assistants](/services/ai-knowledge-assistants). Conversations fit [AI chatbots](/services/ai-chatbots) or [AI voice agents](/services/ai-voice-agents), and [AI agents and assistants](/services/ai-agents-and-assistants) explains the difference. Fixed steps between apps fit [AI workflow automation](/services/ai-workflow-automation). If you are still looking for the task, start with [AI strategy](/services/ai-strategy-advisory).',
      ],
      figure: fig(
        'custom-ai-anatomy',
        'Six parts of a custom AI application: the task and a measure, defined with real examples; data and retrieval, limited to the documents and records it may use; the model and prompts, chosen per task on quality, cost and data terms; the application and integrations with your systems; evaluation and guardrails, including a test set, output checks and a person where it matters; and running and hand-over, with logs, costs, model updates, documentation and your own accounts.',
        1117,
        'The model is one part. Most of the work is the task, the data, the tests and what happens after launch.'
      ),
    },

    // ========== TEST SET SIZE ==========
    // Real output of public/downloads/ai-test-set-size.mjs.txt (29 Dec 2026, Node 24): exact one-sided 95% limits 13.9%, 12.1%; 59 and 299
    // cases; 12.2% (0.9^20); 20.9% and 1.0% for a 5% version against a 15% one, each on its own cases.
    {
      type: 'grid',
      eyebrow: 'What a test proves',
      tone: 'paper',
      heading: 'How Much Does an AI Test Prove? We Did the Math',
      subheading:
        'A builder shows you 20 test cases and every one is right. That sounds like proof, but a small test can hide a poor tool. These figures use standard statistics at 95% confidence, and we checked the chances by simulation.',
      columns: ['Test result', 'What it can hide', 'What to ask for'],
      items: [
        {
          title: '20 cases, all correct',
          columns: [
            'The real error rate could still be as high as **13.9%**. A tool that is wrong 1 time in 10 passes this test **12%** of the time',
            'Treat it as a first check, not a launch decision',
          ],
        },
        {
          title: '50 cases, 2 wrong',
          columns: [
            'Measured at 4%, but the real rate could be as high as **12.1%**',
            'Ask for the range, not only the score',
          ],
        },
        {
          title: '59 cases, all correct',
          columns: [
            'Supports an error rate **below 5%**',
            'A sensible minimum when a person reviews every output',
          ],
        },
        {
          title: '299 cases, all correct',
          columns: [
            'Supports an error rate **below 1%**',
            'Aim for this size before you reduce human review',
          ],
        },
        {
          title: 'A new version tested on 20 fresh cases',
          columns: [
            'If errors rose from 5% to 15%, it would still look no worse **21%** of the time. With 100 cases, 1%',
            'Re-run a large test set after every change',
          ],
        },
        {
          title: 'Check your own result',
          columns: [
            'Enter the number of cases and errors to get the range. It assumes the cases are like your real work, awkward ones included',
            '[Download the calculator](/downloads/ai-test-set-size.mjs.txt) (a short script)',
          ],
        },
      ],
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
        'This is an illustration, not a client case. An engineering consultancy has 60 staff, and its senior engineers spend hours on each bid finding and adapting old proposal text. A general chat assistant did not know the firm\'s work, and staff were pasting client documents into personal accounts. Proposal tools were checked first; none could use the firm\'s own project library well.',
        'The custom tool sits inside the intranet. Software extracts the tender requirements and finds past proposals the user may open. The AI writes a first draft and cites the source of each claim. Then software, not the AI, checks the rules: every requirement addressed, word limits met, every cited project real, no client named without approval. The bid lead approves each section, and nothing is submitted automatically.',
        'Success is measured by the time to a reviewable draft and the share of drafts used without major rework. The bid leads score a test set of 60 past proposal sections before launch and after every change. Similar patterns apply in [professional services](/industries/ai-automation-for-professional-services) and [finance and accounting](/industries/ai-automation-for-finance-accounting).',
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
        'Every idea goes through the same five questions, in this order. A "yes" to any of them sends it to a cheaper or safer route first.',
        'Buying is the common answer, even for large companies. In a [Menlo Ventures survey](https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/) of 495 US enterprise AI decision-makers in November 2025, 76% of AI use cases were purchased rather than built. Menlo invests in AI companies, so treat it as a direction, not a rule.',
        'The last question is the one most often skipped. Without someone in your business who owns the measure and reviews the logs, even a good build slowly stops working. To prepare, see [how to scope an AI project](/blog/how-to-scope-an-ai-project), the [AI implementation roadmap](/blog/ai-implementation-roadmap) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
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
        'Grounding a model in your own documents helps, but it does not make it error-free. A [Stanford study](https://law.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools) of AI legal research tools found that each still hallucinated more than 17% of the time. We cannot promise perfect accuracy. We can measure it and agree in advance what is good enough:',
        '• **Real cases.** Examples with known good answers, chosen by the people who do the work, including the awkward ones.\n• **A pass mark agreed first.** The scope says what score is good enough to launch, and what result means stop.\n• **Automatic checks on every output,** such as format, required fields, sources and values within range.\n• **Failure cases on purpose:** missing data, questions it should refuse and attempts to make it ignore its instructions.\n• **Permission tests.** Users see only results from records they may open.\n• **Re-tests on every change,** with errors found in live use added to the test set.',
        'What we measure depends on the application:',
        '• **Document extraction:** accuracy per field, and how often items go to review.\n• **Retrieval (RAG):** whether the right sources are found, and whether answers stay within them.\n• **Agents:** whether the right tool is called, and actions off the list are refused.\n• **Generated text:** reviewer scores against a rubric. Our guide to [customer service QA automation](/blog/customer-service-qa-automation) shows how scoring works for support conversations.',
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
        'Security and privacy are designed in from the first phase. These controls are standard on every build:',
        '• **Least access.** The application reads only what the task needs.\n• **Output treated as untrusted.** It is checked before it is shown, stored or passed on.\n• **Tools on an allowlist.** Actions that change records or reach customers wait for a person.\n• **Logs, limits and business accounts** in your name, with keys stored securely.',
        'We test against the [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/), which starts with prompt injection. Further controls, such as data residency or penetration testing, are agreed per project.',
        'Provider data terms differ, and we record the ones that apply:',
        '• **OpenAI API:** data is not used for training unless you opt in, and abuse logs are kept for up to 30 days by default ([data controls](https://developers.openai.com/api/docs/guides/your-data)).\n• **Anthropic API:** it "may not train models on Customer Content" ([commercial terms](https://www.anthropic.com/legal/commercial-terms)).\n• **Google Gemini API:** on unpaid services, human reviewers may read your data, so we use only paid services for business data ([terms](https://ai.google.dev/gemini-api/terms)).',
        'The rules that most often apply:',
        '• **GDPR and UK GDPR:** data protection by design ([Article 25](https://www.legislation.gov.uk/eur/2016/679/article/25)), and limits on decisions made solely by automation that significantly affect people. We design for meaningful human review.\n• **EU AI Act, transparency:** people must be told when they are dealing with AI, unless it is obvious ([Article 50](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50)). A business that has a system developed and puts it into service under its own name counts as the provider ([Article 3](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-3)).\n• **EU AI Act, high-risk uses,** such as recruitment or credit scoring: the main requirements apply from 2 December 2027 ([Article 113](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113)). We check the classification in the scope.',
        'Your sector may add its own rules. We are not lawyers, we do not certify compliance, and this is not legal advice. Sources on this page were checked on 29 December 2026.',
      ],
    },

    // ========== OWNERSHIP AND RUNNING COSTS ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'Ownership, Model Changes and Running Costs',
      content: [
        'A custom AI application keeps costing money and keeps depending on outside models. Be clear on these points before you commit:',
        '• **Who owns what.** Your contract decides. Code written for your project, its prompts, test sets and documentation are normally assigned to you. Reusable components we bring are licensed to you, open-source libraries keep their licenses, and AI models stay with their providers. The US Copyright Office says copyright "does not extend to purely AI-generated material" ([2025 report](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf)), so people should shape anything you need to protect.\n• **Models retire.** OpenAI gives at least 6 months\' notice for generally available models, with less for some variants and previews ([policy](https://developers.openai.com/api/docs/deprecations)). Anthropic gives at least 60 days ([policy](https://platform.claude.com/docs/en/about-claude/model-deprecations)). We keep the model behind one layer in the code. Prompts and tool calls may still need changes, and a new model goes live only if the test scores hold.\n• **Running costs.** Providers charge per token, a piece of a word. As an example, a draft that uses 10,000 tokens in and 1,500 out costs about 3.5 cents on Claude Sonnet 5.6 and under 0.2 cents on Claude Haiku 5.5, at [Anthropic\'s list prices](https://platform.claude.com/docs/en/about-claude/pricing) on 29 December 2026. Hosting and support are extra. We choose the cheapest model that passes your test set.',
        'You will know it is working when the measure stays better than the baseline on live work, people use the tool without being chased, errors reach a person before a customer, and someone owns the result. Support terms are agreed per project.',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Custom AI Development Services Cost',
      content: [
        'We do not publish fixed prices, because a drafting tool inside an existing system and a new application with several integrations are very different projects. Every proposal ties the fee to a defined first deliverable with a measure. What moves the cost:',
        '• **The task.** Narrow, repeated tasks with clear examples cost less to build and test.\n• **State of your data.** Documents spread across drives and old systems cost more, and [data and integration](/services/data-and-integration) work may come first.\n• **Integrations.** Each system adds work, especially without a usable API.\n• **Risk and review.** Sensitive data and customer-facing output need more testing.\n• **Interface.** Using an existing screen costs less than a new application.',
        'The cheapest way to start is the [free automation audit](/free-automation-audit), a 30-minute call about one task. We tell you whether to build, buy, integrate or wait.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'secondary',
      heading: 'In-House Team, Freelancer, Large Development Firm or Clickmasters',
      subheading:
        'Four common ways to get custom AI built, compared on what buyers ask about most when choosing an AI development company.',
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
            'Priced and staffed for large programs; build-versus-buy advice may favor building',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `Build versus buy checked first, real-case testing, and code and accounts handed over as agreed in your contract. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only custom AI`,
            'Sized for small and mid-sized businesses and one task at a time. Needs time from the people who do the work',
          ],
        },
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'text',
      eyebrow: 'Ways to work',
      tone: 'ink',
      heading: 'Ways to Work With Us, and When to Choose Something Else',
      content: [
        'Every engagement starts with the free automation audit. Scope and terms are agreed per project:',
        '• **Scope and prototype:** a written scope, a design and a prototype scored on your real cases, before you commit to a full build.\n• **Full build:** all six phases, from scope to a launched and measured application.\n• **Review of an existing AI app:** a test set, an error review and a recommendation to fix, rebuild or stop.',
        'Something else fits better if:',
        '• **A tool already does the job.** We will say so and help you set it up.\n• **The work is mostly fixed rules.** See [AI automation](/services/ai-automation), [business process automation services](/services/business-process-automation) or [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software).\n• **You need a new foundation model,** machine learning research or a large engineering team for a long program.\n• **You want AI to decide about people unchecked,** such as hiring, credit or medical decisions.',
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
          title: 'How are custom AI solutions different from ready-made AI tools?',
          description:
            'A ready-made tool is built for many companies, so you adapt your work to it. Custom AI solutions are built around your task, records and checks, and they cost more to build and maintain. Try the ready-made tool first. Custom AI app development is worth it when no tool does the job well enough.',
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
          title: 'How long does it take to build a custom AI application?',
          description:
            'It depends on the task, the data and the systems involved. We start with a prototype tested on your real cases, so you see results before committing to the full build, and launch to a limited group first. The timeline is agreed in your proposal.',
        },
        {
          title: 'How many real examples do we need to start?',
          description:
            'A few dozen are enough to scope the task and test a prototype. To launch with a person reviewing every output, we would aim for about 60 or more test cases, and several hundred before reducing that review. If you do not have that many, we can collect them during a limited launch, while people still check everything.',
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
