// content/blog/how-to-scope-an-ai-project.ts
// Research, keyword ownership and sources: content/seo-content/blog-custom-ai-development-topic-seo/README.md (15 Dec 2026).
// Primary keyword: "how to scope an AI project" (with "AI project brief template", "AI project scope template", "how to
// scope an AI development project", "AI project requirements", "acceptance criteria for AI projects", "AI scope of work",
// "success criteria for AI projects").
// Supports /services/custom-ai-development (owner of "custom AI development", "build vs buy AI", the cost FAQ and "AI
// model deprecation"). "custom AI development", "build vs buy AI", "AI development cost" and "AI agent proof of concept"
// must NOT appear in the title, H1, H2s or keywords: anchor text only. Do not repeat the service's build/buy/integrate
// table, its testing method or its three mistakes (building what you could buy, judging by a demo, no plan after launch).
// The worked example (a fictional 40-person commercial property manager) is illustrative, not a client case.
// Pass marks are placeholders set by the reader, never presented as standards.
// Rules: no Clickmasters prices, durations, statistics, clients or results. No links in FAQ answers.
// MODEL PRICES CHANGE OFTEN. Prices read on the Anthropic and OpenAI pricing pages on 15 Dec 2026. Re-check before any
// update. Only gpt-6-luna is used for OpenAI, to keep the table short.
import type { BlogArticle } from './types';

const IMG = '/images/blog/how-to-scope-an-ai-project';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const howToScopeAnAiProject: BlogArticle = {
  slug: 'how-to-scope-an-ai-project',
  title: 'How to Scope an AI Project: Brief Template | Clickmasters',
  metaDescription:
    'Scope a custom AI project before you ask for quotes: the task, real examples, a pass mark, data access, running costs and a stop rule. Free brief template.',
  keywords:
    'how to scope an ai project, ai project brief template, ai project scope template, how to scope an ai development project, ai project requirements, acceptance criteria for ai projects, ai scope of work, success criteria for ai projects',
  h1: 'How to Scope an AI Project: A One-Page Brief Template',
  excerpt:
    'A one-page brief in ten sections that makes AI quotes comparable: the task, real examples, a measure and pass mark, the cost of a wrong answer, data access, running costs, model changes, ownership and a stop rule.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Strategy',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  readMinutes: 14,
  intro: [
    'Ask three developers to quote for "an AI tool that checks our contracts" and you may get three prices that differ several times over, and a fourth answer that says "it depends". They are not being evasive. Each one has imagined a different project, because the request leaves most of the decisions open.',
    'This guide shows how to scope an AI project before you ask for quotes, using a one-page brief in ten sections. It is written for owners, operations leads and department heads in US businesses of roughly 10 to 500 people who have a specific idea in mind and no machine learning team. At the end you will have a brief that developers can price on the same basis, and a way to tell whether the finished system works.',
  ],
  keyTakeaways: [
    'Scope **one task with one measure**, not a tool or a technology.',
    'Collect **real examples with known right answers** before anyone builds. They become the test set.',
    'Agree a **pass mark and a stop rule in advance**, so "it works" is a test result, not an opinion.',
    'Ask for **running costs per month**, not just a build price, and plan for the model being retired.',
    'Put the **code, prompts, test set and accounts in your name**, in writing.',
  ],
  sections: [
    {
      heading: 'How to scope an AI project: the short answer',
      blocks: [
        {
          type: 'p',
          text: 'A good AI project scope settles ten things. Each is a section of the brief template further down:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            'The task, in one sentence.',
            'Who uses it, and where the output goes.',
            'Real examples, and how the task is done today.',
            'The measure, and the pass mark.',
            'The cost of a wrong answer, and who reviews.',
            'Which data it may see, and which it may not.',
            'Which systems it reads from and writes to.',
            'What is out of scope.',
            'Running costs, and what happens when the model changes.',
            'Ownership, hand-over and the stop rule.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/brief-sections-1920.webp`,
          srcSet: srcSet('brief-sections'),
          alt: 'The ten sections of a one-page AI project brief: grouped into the job (task, users, examples), the bar (measure and pass mark, cost of a wrong answer), the boundaries (data, systems, out of scope) and after launch (running costs and model changes, ownership and stop rule)',
          width: 1920,
          height: 3096,
        },
        {
          type: 'p',
          text: 'Why ten things for one tool? Because AI output varies. The same input can produce a different answer tomorrow, so "it works" cannot be checked by trying it a few times. The scope has to say in advance what counts as working.',
        },
      ],
    },
    {
      heading: 'Why AI project scope differs from normal software',
      blocks: [
        {
          type: 'p',
          text: 'A normal software brief lists features, and a feature either works or it does not. An AI feature works some of the time, on some inputs, and the share depends on the data, the prompts and the model. Three things follow.',
        },
      ],
      subsections: [
        {
          heading: 'Results are measured on a set of examples, not one demo',
          blocks: [
            {
              type: 'p',
              text: 'OpenAI’s guide to optimizing accuracy says prompt engineering "is typically the best place to start", and that "a good prompt with an evaluation set of questions and ground truth answers" is the best output of that stage: the baseline for everything after it. In plain terms: a set of real cases where you already know the right answer. Every version of the system is scored against that set, so progress is a number rather than a feeling. A good demo on three hand-picked cases proves very little.',
            },
          ],
        },
        {
          heading: 'Success is defined before building, not after',
          blocks: [
            {
              type: 'p',
              text: 'Google’s guidance for machine learning projects says: "Before starting a project, it’s critical to define your success metrics and agree on deliverables." It adds that "Business metrics are the most important", and that "you might determine the project isn’t viable given the defined success metrics." A scope that sets the bar first makes that a decision you can take early and cheaply.',
            },
          ],
        },
        {
          heading: 'You may not need to build at all',
          blocks: [
            {
              type: 'p',
              text: 'Many tasks are covered by software you already pay for, or by an off-the-shelf tool connected to your systems. Check that before you write a brief for a build. Our [custom AI development](/services/custom-ai-development) page walks through the build, buy or integrate check in the order we apply it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'The one-page AI project brief template',
      blocks: [
        {
          type: 'p',
          text: 'This AI project brief template fits on one page. The table shows what each section asks for and why a developer needs it; the notes below explain how to fill in each one. A copyable version is at the end.',
        },
        {
          type: 'table',
          caption: 'AI project brief template: ten sections',
          head: ['Section', 'What to write', 'Why developers need it'],
          rows: [
            ['1. Task', 'Verb + input + output + who uses it', 'Defines what is being built'],
            ['2. Users and destination', 'Who uses it, in which system or screen', 'Shapes the interface and integrations'],
            ['3. Examples and baseline', 'Real cases with right answers; time, errors and volume today', 'Becomes the test set and the comparison'],
            ['4. Measure and pass mark', 'What is counted, and the score that means "good enough"', 'Sets the acceptance test'],
            ['5. Cost of a wrong answer', 'What a mistake costs; who reviews which outputs', 'Decides how much human review to design in'],
            ['6. Data and permissions', 'Sources it may use; data it must not see', 'Decides architecture, providers and security'],
            ['7. Systems', 'What it reads from and writes to; whether there is an API', 'Can be a large share of the build'],
            ['8. Out of scope', 'What it will not do, in this phase', 'Stops the quote growing'],
            ['9. Running costs and model changes', 'Expected monthly volume; budget per month', 'Lets the developer pick a model and estimate cost'],
            ['10. Ownership and stop rule', 'What you must own; what result ends the project', 'Sets hand-over and the exit'],
          ],
        },
      ],
      subsections: [
        {
          heading: '1. The task, in one sentence',
          blocks: [
            {
              type: 'p',
              text: 'Write a verb, an input, an output and a user: "Check each new lease against our standard clause list and flag deviations for the property manager." Avoid naming a technology ("a chatbot", "an agent", "RAG") at this stage. If the task is answering staff questions from documents, it is an [AI knowledge assistant](/services/ai-knowledge-assistants); if it takes actions in other systems, it is closer to [AI agent development](/products/ai-agents-platforms/ai-agent-development), and the details to gather are the ones a builder needs for an [AI agent estimate](/services/ai-agent-development). Either way, describe the task first.',
            },
          ],
        },
        {
          heading: '2. Who uses it and where the output goes',
          blocks: [
            {
              type: 'p',
              text: 'Name the people and the place: "Two property managers, inside our document system, about 30 leases a month." Output that lands in a tool people already use is more likely to be used. Output that needs a new screen needs that screen built. Passing the output on to the next step, such as a review queue or a CRM record, is often ordinary [AI workflow automation](/services/ai-workflow-automation) around the model.',
            },
          ],
        },
        {
          heading: '3. Real examples and today’s baseline',
          blocks: [
            {
              type: 'p',
              text: 'Collect real cases with known right answers: past leases with a reviewer’s notes, past invoices with the correct fields, past questions with the right replies. OpenAI’s accuracy guide works from "a set of 20+ questions and answers"; covering the normal cases and the awkward ones matters more than the exact number. Then write down how the task is done today: time per case, the errors people make, the volume each month. If the process itself is not written down yet, start with [how to automate a business process](/blog/how-to-automate-a-business-process), which covers mapping it.',
            },
          ],
        },
        {
          heading: '4. Success criteria for AI projects: the measure and the pass mark',
          blocks: [
            {
              type: 'p',
              text: 'Choose what will be counted and the score that means "good enough". Anthropic’s guidance on success criteria says good criteria are "Specific", "Measurable" and "Achievable", with targets based on "industry benchmarks, prior experiments, AI research, or expert knowledge". It also notes that "Most use cases need multidimensional evaluation along several success criteria", so a pass mark may cover accuracy, response time and cost together. If you do not know what is realistic, compare with today’s baseline: the system should at least match the people doing the task now, on the measures that matter to you.',
            },
          ],
        },
        {
          heading: '5. The cost of a wrong answer, and who reviews',
          blocks: [
            {
              type: 'p',
              text: 'OpenAI’s accuracy guide describes an approach in which you "identify the primary success and failure cases, and assign an estimated cost to them." A wrong draft email costs a minute of editing. A missed clause in a lease can cost far more. The cost of a mistake decides how much review to design in: a person checks every output, a sample, or only the cases the system flags as uncertain. The NIST AI Risk Management Framework, a voluntary framework, makes the same point in its MAP function, which lists as an outcome that potential costs "which result from expected or realized AI errors" are "examined and documented".',
            },
          ],
        },
        {
          heading: '6. Data: sources, access and permissions',
          blocks: [
            {
              type: 'p',
              text: 'List where the inputs come from and who may see them. Then list what the system must not see: personal data it does not need, financial records, anything covered by a confidentiality agreement. Say whether data may leave your systems, and require business accounts with the AI provider, not free consumer accounts. Our [custom AI development](/services/custom-ai-development) page summarizes how the main providers treat business data.',
            },
          ],
        },
        {
          heading: '7. Systems and integrations',
          blocks: [
            {
              type: 'p',
              text: 'Name each system the tool reads from or writes to, and whether it has an API. Reading is simpler than writing; writing into a system of record needs more testing and safeguards. Connections are often a large part of the work, which is why [AI integration services](/products/general-ai-automation/ai-integration-services) are often scoped alongside the AI itself.',
            },
          ],
        },
        {
          heading: '8. What is out of scope',
          blocks: [
            {
              type: 'p',
              text: 'This is the cheapest line in the brief. "It flags deviations; it does not negotiate, draft replies or approve leases." Every capability you rule out for the first phase is one nobody has to quote, build or test.',
            },
          ],
        },
        {
          heading: '9. Running costs and model changes',
          blocks: [
            {
              type: 'p',
              text: 'Give the expected monthly volume and a running-cost budget, and ask each developer for a monthly estimate (the next section shows how to check it). Also plan for the model being retired. Anthropic says that "For publicly released models, Anthropic gives at least 60 days’ notice before retirement." OpenAI gives at least six months’ notice for generally available models unless safety or compliance concerns require a faster timeline, and preview models "may be retired with much shorter notice". Your brief should ask how a model change will be handled and re-tested.',
            },
          ],
        },
        {
          heading: '10. Ownership, hand-over and the stop rule',
          blocks: [
            {
              type: 'p',
              text: 'List what you must own at the end: the code, prompts, test set, documentation, configurations and accounts. Agree it in writing, and take legal advice where the outputs matter commercially. Then write the stop rule: the result that ends the project, such as "if the prototype cannot reach the pass mark on the test set after two rounds of changes, we stop." A stop rule agreed at the start is far easier to keep than one argued about at the end.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to write acceptance criteria for AI projects',
      blocks: [
        {
          type: 'p',
          text: 'Acceptance criteria turn the measure and pass mark into checks anyone can run. Vague criteria cannot fail, which means they cannot pass either. The thresholds below are placeholders; set your own from your baseline.',
        },
        {
          type: 'table',
          caption: 'From vague to testable acceptance criteria (illustrative)',
          head: ['Vague', 'Testable'],
          rows: [
            ['"Accurate"', 'Extracts the six named fields correctly on at least [X] of 50 held-back documents; unreadable documents go to review instead of being guessed'],
            ['"Catches problems"', 'Flags at least [X] of the [Y] known deviations in the test leases, with no more than [Z] false flags'],
            ['"Fast"', 'Returns a result within [N] seconds for [X] in 10 requests'],
            ['"Safe"', 'Never shows a user content they cannot open in the source system, across the access test cases'],
            ['"Cheap to run"', 'Average model cost per document below $[X] on the test set at expected volume'],
            ['"Easy to use"', 'Both named users complete the task on 10 real cases without help'],
          ],
        },
        {
          type: 'p',
          text: 'Keep a held-back part of the examples that the developer does not tune against, and re-run the full set after every change to the model, the prompts or the data. NIST’s framework lists the same discipline as an outcome: "Test sets, metrics, and details about the tools used during TEVV are documented." For the testing itself, see our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist), the [RAG evaluation](/blog/rag-evaluation) guide for document question answering, and [AI chatbot testing](/blog/ai-chatbot-testing) for conversations.',
        },
      ],
    },
    {
      heading: 'Estimate AI running costs before you build',
      blocks: [
        {
          type: 'p',
          text: 'Language models are priced per million tokens, with input and output priced separately. The monthly model cost is:',
        },
        {
          type: 'callout',
          title: 'Monthly model cost',
          text: '(Requests a month × input tokens per request × input price) + (requests a month × output tokens per request × output price), with prices per token.',
        },
        {
          type: 'p',
          text: 'Token counts depend on the model. Anthropic notes that the tokenizer in Claude 4.7 and later models "produces approximately 30% more tokens for the same text" than the one in earlier models, so count tokens with each provider’s own tools rather than a rule of thumb. The table uses illustrative volumes: 2,000 documents a month, about 6,000 input tokens and 800 output tokens each, which is 12 million input and 1.6 million output tokens a month.',
        },
        {
          type: 'table',
          caption: 'Illustrative monthly model cost at list prices (15 December 2026)',
          head: ['Model', 'List price per million tokens (input / output)', 'Illustrative monthly model cost'],
          rows: [
            ['Claude Opus 5.5', '$4 / $20', '12 × $4 + 1.6 × $20 = $80'],
            ['Claude Sonnet 5.5', '$2 / $10', '12 × $2 + 1.6 × $10 = $40'],
            ['Claude Haiku 5.5 (prompts up to 100,000 tokens)', '$0.10 / $0.50', '12 × $0.10 + 1.6 × $0.50 = $2'],
            ['OpenAI gpt-6-luna', '$0.10 / $0.50', '12 × $0.10 + 1.6 × $0.50 = $2'],
          ],
        },
        {
          type: 'p',
          text: 'Two lessons. First, the model bill can be small next to the rest: hosting, monitoring, the time people spend reviewing outputs, and support. Ask for those as separate lines. Second, the right model is the cheapest one that passes your test set, which is one more reason to build the test set first. Anthropic’s Batch API, for work that does not need an instant answer, gives "a 50 percent discount on both input and output tokens". For the business case around these numbers, see [how to measure workflow automation ROI](/blog/workflow-automation-roi).',
        },
      ],
    },
    {
      heading: 'Worked example: scoping a lease-clause checker',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case',
          text: 'A 40-person commercial property manager wants new and renewal leases checked against its standard clause list, with deviations flagged for a person. Every detail below is illustrative.',
        },
        {
          type: 'table',
          caption: 'The brief, filled in (illustrative)',
          head: ['Section', 'What the brief says'],
          rows: [
            ['1. Task', 'Check each new or renewal lease against our 35 standard clauses and flag missing or changed clauses for the property manager'],
            ['2. Users', 'Two property managers, inside the document system, about 30 leases a month'],
            ['3. Examples', '40 past leases with the senior manager’s review notes; today each review takes most of an hour, and late-found deviations are logged'],
            ['4. Measure and pass mark', 'Deviations caught and missed on 15 held-back leases; pass mark set by the senior manager before the build starts'],
            ['5. Wrong answers', 'A missed clause has a legal cost, so a person reviews every flag and a sample of "no deviation" results'],
            ['6. Data', 'Lease documents only; no tenant financial records; business accounts with the AI provider'],
            ['7. Systems', 'Reads from the document store; writes a review note; no write access to the lease itself'],
            ['8. Out of scope', 'Negotiating, drafting replies, approving leases'],
            ['9. Running costs', 'Monthly estimate per lease requested; plan for re-testing when the model changes'],
            ['10. Ownership and stop rule', 'Code, prompts, test set and accounts in the company’s name; stop if the pass mark is not met after two rounds'],
          ],
        },
        {
          type: 'p',
          text: 'With this brief, three developers quote for the same thing, and the senior manager can judge the result on the 15 held-back leases rather than on a demo. Extracting clauses from leases is a document task, so [document AI](/products/ai-document-data-intelligence) tools are one of the routes to compare.',
        },
      ],
    },
    {
      heading: 'From brief to proposal: what an AI scope of work should add',
      blocks: [
        {
          type: 'p',
          text: 'Your brief says what you need. A developer’s scope of work should answer it, and add what only the builder can say:',
        },
        {
          type: 'list',
          items: [
            '**The proposed design**, including which model and why, in plain language.',
            '**A test plan** that uses your examples and your pass mark.',
            '**A prototype gate:** a small working version scored on the test set, then a decision to continue, change or stop.',
            '**Milestones with deliverables**, each with something you can check.',
            '**Change control:** how new requests are priced and agreed.',
            '**Running-cost estimate and support terms** after launch, including model changes.',
          ],
        },
        {
          type: 'p',
          text: 'Our own process follows this shape: [how we build custom AI applications](/services/custom-ai-development) sets out six phases, each with a gate.',
        },
      ],
    },
    {
      heading: 'Mistakes to avoid when you scope an AI project',
      blocks: [
        {
          type: 'list',
          items: [
            '**Describing a tool instead of a task.** "We need an AI agent" invites every developer to imagine a different one.',
            '**No real examples.** Without them there is no test set, so the developer guesses what good looks like.',
            '**"Accurate" with no number.** A pass mark nobody wrote down cannot settle a dispute.',
            '**A build price with no running cost.** The monthly bill arrives after the contract is signed.',
            '**No owner after launch.** Nobody re-tests when the documents, the process or the model changes.',
          ],
        },
      ],
    },
    {
      heading: 'Questions to ask when you compare proposals',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'Will you score the system on our examples, against our pass mark, before launch?',
            'Where will our data be processed and stored, and is it used to train models?',
            'Which AI provider terms apply, and on whose account?',
            'What happens when the model is retired or changed, and who pays for re-testing?',
            'What is your monthly running-cost estimate at our volume, line by line?',
            'What exactly do we receive at hand-over?',
            'What support do you offer after launch, and on what terms?',
            'What happens if the prototype does not reach the pass mark?',
          ],
        },
        {
          type: 'p',
          text: 'If you are still choosing which project to start with, rather than scoping one, score your options with our [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist), or start with [AI strategy consulting](/services/ai-strategy-advisory). To see where the brief sits in the wider plan, from choosing the problem to running the finished system, read the [four-stage roadmap from idea to daily use](/blog/ai-implementation-roadmap).',
        },
      ],
    },
    {
      heading: 'Copy the one-page AI project brief',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Task:** [verb] + [input] + [output] for [who].',
            '**Users and destination:** [people], in [system or screen], about [volume] a [period].',
            '**Examples and baseline:** [number] real cases with right answers, from [source]. Today: [time per case], [common errors], [volume].',
            '**Measure and pass mark:** we count [measure]. Good enough is [score] on the held-back examples.',
            '**Cost of a wrong answer:** a mistake costs [impact]. [Who] reviews [all / a sample / flagged] outputs.',
            '**Data:** may use [sources]. Must not see [data]. Data [may / may not] leave our systems. Business accounts only.',
            '**Systems:** reads from [system]; writes to [system]. API available: [yes / no / unknown].',
            '**Out of scope:** it will not [list], in this phase.',
            '**Running costs and model changes:** expected volume [number] a month; running budget [amount] a month. Tell us how model changes are handled.',
            '**Ownership and stop rule:** we own [code, prompts, test set, documentation, accounts]. We stop if [result] after [rounds].',
          ],
        },
        {
          type: 'callout',
          title: 'Bring your brief to a free automation audit',
          text: 'Even half-finished. In the [free automation audit](/free-automation-audit), a 30-minute call with no obligation, we map the workflow with you and give you a straight answer on whether to build, buy or integrate, with a scoped proposal if there is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What should an AI project brief include?',
      answer:
        'Ten things: the task in one sentence, the users and where the output goes, real examples and today’s baseline, the measure and pass mark, the cost of a wrong answer and who reviews, the data it may and may not see, the systems it connects to, what is out of scope, running costs and model changes, and ownership with a stop rule.',
    },
    {
      question: 'How long should an AI project brief be?',
      answer:
        'One page is enough for a first round of quotes. The brief describes what you need; the developer’s scope of work adds the design, test plan, milestones and support terms, and is usually longer.',
    },
    {
      question: 'How many examples do I need before scoping an AI project?',
      answer:
        'Enough to cover the normal cases and the awkward ones, with known right answers. OpenAI’s accuracy guide works from a set of 20 or more questions and answers. Treat that as a starting point, not a statistical standard; some tasks need more.',
    },
    {
      question: 'How do I set a pass mark if I do not know what is realistic?',
      answer:
        'Start from today’s baseline: how accurately and how fast people do the task now. Set the pass mark at or above that on the measures that matter, and let the prototype show whether it is achievable. If it is not, the stop rule saves the rest of the budget.',
    },
    {
      question: 'Should the brief name a specific AI model?',
      answer:
        'Usually not. Describe your constraints instead: data rules, response time, budget and where data may be processed. Let the developer propose a model and justify it against your test set. Models are retired and replaced, so the brief should ask how changes will be handled.',
    },
    {
      question: 'What is the difference between a brief, a scope of work and a PRD?',
      answer:
        'A brief is written by the buyer and says what is needed and how success is judged. A scope of work is written by the developer and says what will be delivered, how and when. A product requirements document is usually written by a product manager for a software team building a product feature.',
    },
    {
      question: 'Who should own the test set?',
      answer:
        'You should. It is made from your examples and it is how you will judge this system and any future change or replacement. Agree in writing that it is handed over with the code and prompts.',
    },
    {
      question: 'Can I share real customer data in the brief?',
      answer:
        'Describe the data in the brief rather than attaching it. Share real samples only under a written agreement, with personal data removed where the task allows, and only with developers you have shortlisted.',
    },
  ],
  related: [
    { label: 'Custom AI Development', href: '/services/custom-ai-development' },
    { label: 'AI Agent Evaluation Checklist', href: '/blog/ai-agent-evaluation-checklist' },
    { label: 'RAG Evaluation', href: '/blog/rag-evaluation' },
    { label: 'AI Strategy Consulting', href: '/services/ai-strategy-advisory' },
    { label: 'Workflow Automation ROI', href: '/blog/workflow-automation-roi' },
    { label: 'How to Automate a Business Process', href: '/blog/how-to-automate-a-business-process' },
  ],
  sources: [
    { label: 'Anthropic: Define success criteria and build evaluations', url: 'https://platform.claude.com/docs/en/test-and-evaluate/define-success', checked: '2026-12-15' },
    { label: 'OpenAI: Optimizing LLM accuracy', url: 'https://developers.openai.com/api/docs/guides/optimizing-llm-accuracy', checked: '2026-12-15' },
    { label: 'Google for Developers: Measuring success (Managing ML projects)', url: 'https://developers.google.com/machine-learning/managing-ml-projects/success', checked: '2026-12-15' },
    { label: 'NIST: AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', checked: '2026-12-15' },
    { label: 'NIST AIRC: AI RMF Core', url: 'https://airc.nist.gov/airmf-resources/airmf/5-sec-core/', checked: '2026-12-15' },
    { label: 'Anthropic: Pricing', url: 'https://platform.claude.com/docs/en/about-claude/pricing', checked: '2026-12-15' },
    { label: 'OpenAI: API pricing', url: 'https://developers.openai.com/api/docs/pricing', checked: '2026-12-15' },
    { label: 'Anthropic: Model deprecations', url: 'https://platform.claude.com/docs/en/about-claude/model-deprecations', checked: '2026-12-15' },
    { label: 'OpenAI: Deprecations', url: 'https://developers.openai.com/api/docs/deprecations', checked: '2026-12-15' },
  ],
};
