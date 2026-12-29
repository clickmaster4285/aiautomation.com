// content/products/ai-agents-platforms/ai-agent-development.ts
// Copy + SEO for /products/ai-agents-platforms/ai-agent-development.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-agent-development-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI agent development", covered as the PRACTICE of building agents: scoping and success
//   criteria, proof of concept, tool design, evaluation and testing, security testing, observability, running
//   cost, timeline drivers and maintenance. Do NOT target the service terms owned by /services/ai-agent-development
//   ("AI agent development services/company", "custom AI agent development", "build AI agents for business",
//   "AI agent developers", and since 29 Dec 2026 "AI agent development cost" and "how long does it take to build an
//   AI agent"; this page keeps running cost per task and what sets the pace), frameworks and the agent stack (ai-agent-platform), autonomy levels and guardrails
//   (autonomous-ai-agents), orchestration (multi-agent-systems), governance (enterprise-ai-agents), or "AI agents
//   vs workflow automation" (blog). Link to them instead.
// - Do NOT reuse the testimonials, case results or "leading company" claims on /services/ai-agent-development.
// - Agents are custom, narrow in scope, with human approval before high-impact actions, escalation with context
//   and logged actions. Never "fully autonomous".
// - No prices, cost figures, durations or week ranges for Clickmasters work (cost and timeline are explained by
//   their drivers only). No statistics about Clickmasters, testimonials, case results, customer names,
//   "leading/best" claims, certifications, uptime or guarantees. Support after launch: "monitoring and improvement
//   after launch is part of our process; scope and terms are agreed per project". The client pays platform and AI
//   usage costs directly and owns the agents, evaluation sets and documentation.
// - Third-party facts (OpenAI practical guide, evals guide, Agents SDK tracing and guardrails, prompt caching;
//   Anthropic "Building effective agents", "Writing effective tools for agents", success criteria and eval docs,
//   prompt caching; Google ADK evaluation; OpenTelemetry GenAI conventions status; MCP spec 2026-07-28 and
//   security best practices; τ-bench 2024; Microsoft Agent Framework; OpenAI Agent Builder retirement) and rules
//   (OWASP LLM01 and LLM06 2025, OWASP Top 10 for Agentic Applications 2026, NCSC prompt injection blog Dec 2025,
//   NIST CAISI agent hijacking blog, GDPR Art 22 and 25, UK DUAA s.80 Art 22A, AI Act Art 14, 50 and 113) were
//   opened on 9 December 2026 and are listed in the package's 06 file and in content/products/sources.ts.
//   Not used: Moffatt v Air Canada (403), Gartner agentic AI prediction (403), every agency cost or timeline
//   figure in the search results, CAISI's percentage findings (returned paraphrased).
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_AGENT_DEVELOPMENT_PATH = '/products/ai-agents-platforms/ai-agent-development';

export const aiAgentDevelopmentSeo: HubSeo = {
  name: 'AI Agent Development',
  path: AI_AGENT_DEVELOPMENT_PATH,
  title: 'AI Agent Development Process and Testing | Clickmasters',
  description:
    'AI agent development in practice: success criteria and a proof of concept, tool design, evals, security testing, observability, running cost and upkeep.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Agents & Platforms', path: '/products/ai-agents-platforms' },
    { name: 'AI Agent Development', path: AI_AGENT_DEVELOPMENT_PATH },
  ],
};

export const aiAgentDevelopmentKeywords = [
  'AI agent development',
  'AI agent development process',
  'AI agent development lifecycle',
  'AI agent proof of concept',
  'AI agent success criteria',
  'AI agent tool design',
  'AI agent evaluation',
  'how to test AI agents',
  'AI agent evaluation metrics',
  'AI agent security testing',
  'AI agent observability',
  'AI agent running costs',
  'AI agent maintenance',
  'AI agent cost per task',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI agents for business', href: '/products/ai-agents-platforms', section: 'What AI Agent Development Involves' },
  { anchor: 'AI agent development services', href: '/services/ai-agent-development', section: 'What AI Agent Development Involves' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'What AI Agent Development Involves' },
  { anchor: 'AI agent platform', href: '/products/ai-agents-platforms/ai-agent-platform', section: 'What Each Stage Produces' },
  { anchor: 'multi-agent systems', href: '/products/ai-agents-platforms/multi-agent-systems', section: 'What Each Stage Produces' },
  { anchor: 'autonomous AI agents', href: '/products/ai-agents-platforms/autonomous-ai-agents', section: 'What the Agent Does and What People Decide' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'AI Agent Proof of Concept: Scoping and Success Criteria' },
  { anchor: 'AI agent use cases by team', href: '/solutions/ai-agents', section: 'AI Agent Proof of Concept: Scoping and Success Criteria' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'AI Agent Tool Design' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'AI Agent Tool Design' },
  { anchor: 'AI agent evaluation checklist', href: '/blog/ai-agent-evaluation-checklist', section: 'AI Agent Evaluation: How to Test AI Agents' },
  { anchor: 'enterprise AI agents', href: '/products/ai-agents-platforms/enterprise-ai-agents', section: 'AI Agent Observability' },
  { anchor: 'AI automation tools for business', href: '/products/general-ai-automation/ai-automation-tools-for-businesses', section: 'AI Agent Running Costs: Measuring Cost per Task' },
  { anchor: 'AI agent development cost', href: '/services/ai-agent-development', section: 'AI Agent Running Costs: Measuring Cost per Task' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'AI Agent Running Costs: Measuring Cost per Task' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'AI Agent Maintenance After Launch' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'Rules That Shape How Agents Are Built' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How to Start an AI Agent Project' },
  { anchor: 'AI agents and assistants', href: '/services/ai-agents-and-assistants', section: 'How to Start an AI Agent Project' },
] as const;

export const aiAgentDevelopment: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Agent Development',
    heading: 'AI Agent Development: How Agents Are Scoped, Tested and Run',
    accentWords: 4,
    subheading:
      'A working demo is the easy part of AI agent development. The hard parts are deciding what the agent may do, designing the tools it uses, proving it works on real cases, testing it against attack, and keeping it reliable after launch. This page explains how that work is done, stage by stage.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Process', href: '#how-it-works' },
    image: '/images/products/ai-agent-development/og.webp',
    imageAlt:
      'AI agent development by Clickmasters: success criteria, proof of concept, tool design, evaluation, security testing, staged launch and monitoring as one lifecycle',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Success criteria', 'Proof of concept', 'Tool design', 'Evals', 'Security testing', 'Tracing', 'Cost per task', 'Maintenance'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What AI Agent Development Involves',
    paragraphs: [
      'OpenAI describes agents as “systems that independently accomplish tasks on your behalf”, built from three parts: a model that reasons and decides, tools the agent can use to take action, and instructions that set out how it behaves. AI agent development is the work of choosing and shaping those three parts for one job, then proving the result is reliable enough to trust with real customers, records and money.',
      'Not every job needs an agent. Anthropic draws a useful line: workflows are systems where models and tools follow predefined code paths, while agents direct their own process and tool use. It recommends “finding the simplest solution possible, and only increasing complexity when needed”, and notes that for many applications a single, well-prepared model call is enough. Good agent development often starts by ruling the agent out. Our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) covers that choice.',
      'This page is about how the build is done. For what agents can do across a business, see [AI agents for business](/products/ai-agents-platforms). To hire us for a build, see our [AI agent development services](/services/ai-agent-development) page, which covers the agents we build most often and how we work with clients.',
    ],
    problems: [
      'The demo worked, but nobody can say how often the agent gets real cases right.',
      'The agent has access to far more systems and actions than its task needs.',
      'Tools return huge, messy data, and the agent gets confused or expensive.',
      'There is no record of why the agent did what it did.',
      'Running costs were never measured per task.',
      'A model update changed behaviour, and nobody noticed for weeks.',
    ],
  },

  explainer: {
    eyebrow: 'Lifecycle',
    heading: 'The AI Agent Development Process and Lifecycle',
    paragraphs: [
      'The AI agent development process runs in a loop, not a straight line. It starts with written success criteria: what a correct outcome looks like, how it will be measured and which actions are off limits. A proof of concept then tests the idea on real examples. If it passes, the tools are designed properly, the agent is built, and it is evaluated against a growing set of test cases and attacked on purpose before anyone relies on it.',
      'Launch is staged. The agent starts with people approving its actions, and its runs are traced so every decision can be reviewed. After launch, the AI agent development lifecycle keeps turning: new failure cases join the test set, model and tool changes are re-tested, and the agent’s permissions are widened only when the evidence supports it.',
    ],
    points: [
      { title: 'Success Criteria', description: 'What correct looks like, and how it is measured.' },
      { title: 'Proof of Concept', description: 'Real examples, a clear go or no-go.' },
      { title: 'Tool Design', description: 'Few, clear tools with the least access needed.' },
      { title: 'Evaluation', description: 'A test set run on every change.' },
      { title: 'Security Testing', description: 'Prompt injection and misuse tried on purpose.' },
      { title: 'Staged Launch', description: 'Approvals first, wider permissions later.' },
      { title: 'Observability', description: 'Every run traced and reviewable.' },
      { title: 'Maintenance', description: 'Re-tested when models or tools change.' },
    ],
  },

  features: {
    eyebrow: 'Deliverables',
    heading: 'What Each Stage Produces',
    intro:
      'Each stage leaves something you keep, so the agent can be understood, tested and changed by someone other than the person who built it. The parts of the software stack are explained on our [AI agent platform](/products/ai-agents-platforms/ai-agent-platform) page. Most projects need one agent with good tools; when several cooperating agents are justified, see [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems).',
    items: [
      { title: 'Success Criteria', description: 'A short document stating the task, the measures of success and the actions that are not allowed.' },
      { title: 'Evaluation Set', description: 'Real and edge-case examples with expected outcomes, scored automatically where possible.' },
      { title: 'Proof-of-Concept Report', description: 'Results on real examples and a recommendation to go ahead, change course or stop.' },
      { title: 'Tool Specifications', description: 'Each tool’s purpose, inputs, outputs, permissions and limits.' },
      { title: 'Security Test Results', description: 'Prompt injection and misuse tests, with what was fixed.' },
      { title: 'Approval Rules', description: 'Which actions need a person, and who that person is.' },
      { title: 'Traces and Dashboards', description: 'A record of each run, with cost, errors and escalations.' },
      { title: 'Runbook and Documentation', description: 'How the agent works, how to pause it and how to change it.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'From Proof of Concept to Production: A Typical Path',
    intro:
      'Every project is scoped individually, but most follow this path. Nothing moves to the next step until the one before has met its agreed criteria.',
    steps: [
      { title: 'Define Success', description: 'Agree the task, the measures and the actions the agent may never take.' },
      { title: 'Collect Examples', description: 'Gather real cases, including awkward ones, to build the first test set.' },
      { title: 'Prototype', description: 'Build a quick version on a capable model and score it on the test set.' },
      { title: 'Go or No-Go', description: 'Decide on the evidence: continue, change the approach or stop.' },
      { title: 'Build the Tools', description: 'Design narrow tools with clear inputs, outputs and permissions.' },
      { title: 'Evaluate and Attack', description: 'Run the full test set and security tests, fix and repeat.' },
      { title: 'Launch With Approvals', description: 'Go live with people approving high-impact actions and every run traced.' },
      { title: 'Widen Carefully', description: 'Relax approvals only where the results support it, and keep testing.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'Why Build Agents This Way',
    intro: 'Disciplined development costs a little more at the start and saves a lot later.',
    items: [
      { title: 'Measured Reliability', description: 'You know how often the agent gets real cases right.' },
      { title: 'Smaller Blast Radius', description: 'Narrow tools and permissions limit what can go wrong.' },
      { title: 'Safe Changes', description: 'Model and tool updates are tested before they reach customers.' },
      { title: 'Known Costs', description: 'Cost per task is measured, not guessed.' },
      { title: 'Easy Handover', description: 'Documentation and tests let others maintain the agent.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'People and Agents',
    heading: 'What the Agent Does and What People Decide',
    paragraphs: [
      'OpenAI’s guide to building agents names two triggers that typically warrant handing over to a person: exceeding failure thresholds, such as failing to understand a request after several attempts, and high-risk actions that are sensitive, irreversible or high-stakes, such as cancelling orders, authorising large refunds or making payments. It recommends keeping people in charge of those actions until confidence in the agent’s reliability grows. We build both triggers into every agent.',
      'The same guide describes guardrails as “a layered defense mechanism”, and says they should be coupled with authentication, strict access controls and standard software security. No single check is enough, so agents get several: limits on what they can see and do, checks on inputs and outputs, and approval steps. How much freedom an agent should eventually have is a separate question, covered on our page on [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents).',
    ],
    aiDoes: [
      'Reads requests and gathers context',
      'Uses approved tools to look things up',
      'Drafts replies, updates and summaries',
      'Proposes actions with its reasoning',
      'Escalates when unsure or blocked',
    ],
    peopleDo: [
      'Set the success criteria and limits',
      'Approve high-risk and irreversible actions',
      'Review traces and failure cases',
      'Decide when to widen permissions',
    ],
  },

  spotlight: {
    eyebrow: 'Evaluation',
    heading: 'AI Agent Evaluation: How to Test AI Agents',
    paragraphs: [
      'AI agent evaluation is how you know an agent works, rather than hoping it does. OpenAI describes evals as “structured tests for measuring a model’s performance” and recommends eval-driven development: “Evaluate early and often.” Anthropic’s guidance starts one step earlier, with success criteria that are specific, measurable, achievable and relevant, and test sets that mirror the real mix of tasks, edge cases included. It suggests automated grading where possible, with code-based checks the fastest and most reliable, model-based grading for complex judgements once it has been tested, and human grading kept for where it is really needed.',
      'Agents need more than a check on the final answer. Google’s Agent Development Kit, for example, evaluates both the trajectory, meaning the steps and tool calls the agent took, and the quality of the final response, because model output varies and simple pass-or-fail assertions are often unsuitable. Consistency matters too. In the 2024 τ-bench paper, researchers proposed a pass^k measure of whether an agent succeeds on the same task across repeated trials, and found that even leading function-calling agents at the time succeeded on fewer than half of the tasks and were quite inconsistent. So we run important cases several times, not once.',
      'Useful AI agent evaluation metrics include task success rate, correct tool use, consistency across repeated runs, escalation rate, cost per task and time per task. Which matter most depends on the success criteria agreed at the start. Before go-live, they become pass marks on a written [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist), signed off by the owner of the task.',
    ],
    points: [
      { title: 'Task Success', description: 'Did the agent reach the right outcome?' },
      { title: 'Trajectory', description: 'Did it use the right tools in a sensible order?' },
      { title: 'Consistency', description: 'Does it succeed across repeated runs?' },
      { title: 'Escalation Rate', description: 'How often does it hand over, and was it right to?' },
      { title: 'Cost and Time', description: 'What does each task cost, and how long does it take?' },
    ],
  },

  extras: [
    {
      eyebrow: 'Scoping',
      heading: 'AI Agent Proof of Concept: Scoping and Success Criteria',
      accentWords: 4,
      paragraphs: [
        'An AI agent proof of concept answers one question: can this approach handle our real cases well enough to be worth building properly? It uses real examples, not invented ones, and it is judged against the AI agent success criteria written at the start. OpenAI suggests building the prototype with the most capable model to set a performance baseline, then trying smaller models to see whether they still meet the target. That keeps the first test about whether the job can be done, and leaves cost tuning for later.',
        'A good proof of concept can end in three ways: go ahead, change the approach, or stop. Stopping is a useful result. Sometimes the work turns out to need a fixed workflow rather than an agent, or a question-answering assistant rather than one that acts; our [AI knowledge assistants](/services/ai-knowledge-assistants) cover that case. For ideas on where agents tend to fit, see [AI agent use cases by team](/solutions/ai-agents).',
      ],
      points: [
        { title: 'Real Examples', description: 'Cases from your own records, edge cases included.' },
        { title: 'Written Criteria', description: 'Agreed before the prototype is built.' },
        { title: 'Capable Model First', description: 'Prove it can work, then tune for cost.' },
        { title: 'Three Outcomes', description: 'Go, change course or stop.' },
      ],
    },
    {
      eyebrow: 'Tools',
      heading: 'AI Agent Tool Design: The Part Most Projects Underestimate',
      accentWords: 4,
      paragraphs: [
        'An agent is only as safe and useful as the tools it can call. Anthropic’s engineering guidance on tools warns that more tools don’t always lead to better outcomes, and that too many or overlapping tools can distract an agent. It recommends a few thoughtful tools aimed at specific high-impact workflows rather than tools that merely wrap existing API endpoints, clear names that separate related tools, and responses that return only high-signal information, with pagination, filtering or truncation to keep them small. It also suggests describing each tool the way you would explain it to a new hire, and changing a tool’s arguments so that mistakes are harder to make.',
        'Many tools are now exposed through the Model Context Protocol. Its specification says tools represent arbitrary code execution and must be treated with caution, and that there should always be a human in the loop with the ability to deny tool invocations. So each tool gets the narrowest permission that does the job: a tool that reads an order cannot refund it. Connecting tools to your systems is covered by our [AI integration services](/products/general-ai-automation/ai-integration-services) and [data and integration](/services/data-and-integration) work.',
      ],
      points: [
        { title: 'Few, Clear Tools', description: 'Built for the task, not one per API endpoint.' },
        { title: 'Small Responses', description: 'Only the information the agent needs.' },
        { title: 'Hard to Misuse', description: 'Arguments designed to prevent mistakes.' },
        { title: 'Least Permission', description: 'Read tools cannot write; write tools are narrow.' },
      ],
    },
    {
      eyebrow: 'Security',
      heading: 'AI Agent Security Testing Before Launch',
      accentWords: 4,
      paragraphs: [
        'Agents read text from outside the business: emails, web pages, documents. OWASP calls the resulting risk indirect prompt injection, which occurs when a model accepts input from external sources such as websites or files, and says it is unclear whether there are fool-proof methods of prevention. The UK’s National Cyber Security Centre wrote in December 2025 that prompt injection attacks may never be totally mitigated in the way SQL injection can be. The aim is therefore to reduce both the chance and the impact of an attack.',
        'That shapes AI agent security testing. OWASP’s guidance on excessive agency is to limit the tools an agent can call, the functions inside them and their permissions to the minimum necessary, and to require a person to approve high-impact actions. Its Top 10 for Agentic Applications, published in December 2025, lists risks such as agent goal hijack, tool misuse and identity and privilege abuse. NIST’s AI safety team has shown that running each attack many times, rather than once, gives a truer picture of the risk. So before launch we try to hijack the agent through the content it reads, attempt to make it misuse its tools, repeat important attacks, and fix what we find. We published [test results for the controls around an order agent](/services/ai-agent-development), with code you can run.',
      ],
      points: [
        { title: 'Injection Tests', description: 'Hostile instructions hidden in emails and documents.' },
        { title: 'Tool Misuse Tests', description: 'Attempts to push tools beyond their purpose.' },
        { title: 'Repeated Attacks', description: 'Important attacks run many times, not once.' },
        { title: 'Re-Test on Change', description: 'Security tests rerun after updates.' },
      ],
    },
    {
      eyebrow: 'Visibility',
      heading: 'AI Agent Observability: Seeing What the Agent Did',
      accentWords: 3,
      paragraphs: [
        'AI agent observability means you can see, for any run, what the agent was asked, what it decided, which tools it called, what they returned, what it cost and where it stopped. OpenAI’s Agents SDK, for example, has built-in tracing that is enabled by default and records model generations, tool calls, handoffs and guardrail checks. OpenTelemetry, the open standard for software telemetry, is defining shared conventions for generative AI, including agent and tool spans; as of December 2026 those conventions are still marked as in development, so we use them where tools support them and keep our own run logs as well.',
        'Traces are also where the next test cases come from. OpenAI’s evaluation guidance recommends logging as you develop so you can mine the logs for good eval cases. For organisations running many agents, our page on [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) covers oversight across departments.',
      ],
      points: [
        { title: 'Full Traces', description: 'Inputs, decisions, tool calls and outputs.' },
        { title: 'Cost per Run', description: 'Tokens and tool usage recorded.' },
        { title: 'Alerts', description: 'Errors and unusual behaviour flagged.' },
        { title: 'New Test Cases', description: 'Failures added to the evaluation set.' },
      ],
    },
    {
      eyebrow: 'Cost',
      heading: 'AI Agent Running Costs: Measuring Cost per Task',
      accentWords: 4,
      paragraphs: [
        'The build effort depends mostly on four things: how many systems the agent must connect to, how much access work those systems need, how large the evaluation set must be, and how much security testing and approval design the risk calls for. Our service page sets out [AI agent development cost](/services/ai-agent-development) by level of complexity. This section covers what an agent costs to run.',
        'AI agent running costs are mainly model usage, measured in tokens, plus any platform and hosting fees, all paid directly by you to the providers. Anthropic notes that agentic systems often trade latency and cost for better task performance, so the cost per task is measured from the first prototype. The usual levers are smaller models for simpler steps, as OpenAI recommends once a baseline is set; prompt caching, which OpenAI and Anthropic both say reduces cost and processing time for repeated prompt prefixes; and tools that return only what the agent needs. Some agents are best run inside a low-code platform such as [n8n](/platforms/n8n-automation-services); our guide to [AI automation tools for business](/products/general-ai-automation/ai-automation-tools-for-businesses) compares the options.',
      ],
      points: [
        { title: 'Build Drivers', description: 'Systems, access, test set size and risk.' },
        { title: 'Model Usage', description: 'Tokens per task, paid to the provider.' },
        { title: 'Cost Levers', description: 'Smaller models, caching and lean tools.' },
        { title: 'Measured Early', description: 'Cost per task tracked from the prototype.' },
      ],
    },
    {
      eyebrow: 'Timeline',
      heading: 'What Sets the Pace of an AI Agent Build',
      accentWords: 4,
      paragraphs: [
        'The pace depends less on the model than on the business around it. The things that most often slow AI agent development are access to systems and test environments, agreement on what a correct outcome is, collecting enough real examples, security review, and deciding who approves what. The model work itself is rarely the longest part.',
        'Two habits keep timelines honest. A proof of concept comes first, so the main build starts only when the approach has been shown to work on real cases. And launch is staged, so the agent can start helping with approvals in place while its permissions are widened step by step. We give a timeline estimate after discovery, once systems, examples and approvals are known.',
      ],
      points: [
        { title: 'System Access', description: 'APIs, credentials and test environments.' },
        { title: 'Agreed Criteria', description: 'What correct means, written down.' },
        { title: 'Real Examples', description: 'Enough cases to test properly.' },
        { title: 'Approvals', description: 'Named people for high-impact actions.' },
      ],
    },
    {
      eyebrow: 'After Launch',
      heading: 'AI Agent Maintenance After Launch',
      accentWords: 3,
      paragraphs: [
        'AI agent maintenance is mostly about change. Models are updated and retired, and a new version can behave differently on the same prompt, so the evaluation set is rerun before any model change goes live. The systems behind each tool change their APIs. Standards move too: the Model Context Protocol’s latest specification revision is dated 28 July 2026. Frameworks evolve: Microsoft describes its Agent Framework as the direct successor to Semantic Kernel and AutoGen, and OpenAI’s Agent Builder was no longer available on its platform from 30 November 2026.',
        'Agents built with their own tests, traces and documentation absorb these changes as routine work. Agents built without them tend to break quietly. Where an agent outgrows the tools it started on, parts of it may move into code; our [custom AI development](/services/custom-ai-development) service covers that work.',
      ],
      points: [
        { title: 'Model Updates', description: 'Evaluation set rerun before switching.' },
        { title: 'API Changes', description: 'Tools checked when systems change.' },
        { title: 'New Failure Cases', description: 'Added to the tests as they appear.' },
        { title: 'Permission Reviews', description: 'Access checked against the task.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Rules That Shape How Agents Are Built',
      accentWords: 3,
      paragraphs: [
        'Law shapes design choices from the start. Under the EU GDPR, people have the right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects. In the UK, that article was replaced by new Articles 22A to 22D, fully in force from 5 February 2026, which treat a decision as solely automated when there is no meaningful human involvement. The GDPR also requires data protection by design and by default. For agents that affect people’s rights, money or access to services, that means a real person reviews the decision, not a rubber stamp.',
        'The EU AI Act adds two layers. Article 50 has required since 2 August 2026 that people are told when they are interacting with an AI system, unless that is obvious. For high-risk systems, Article 14 requires that people overseeing them can override or reverse the output and stop the system; under the amended timetable those rules apply from 2 December 2027 for stand-alone high-risk systems. Our [AI strategy advisory](/services/ai-strategy-advisory) service helps decide which uses need that level of control.',
      ],
      points: [
        { title: 'Meaningful Review', description: 'Real human involvement in significant decisions.' },
        { title: 'Privacy by Design', description: 'Only the data the task needs.' },
        { title: 'AI Disclosure', description: 'People told when they deal with an agent.' },
        { title: 'Override and Stop', description: 'People can reverse output and pause the agent.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who This Guide to AI Agent Development Is For',
    items: [
      { title: 'Product and Operations Leads', description: 'People deciding whether an agent is worth building.' },
      { title: 'Technical Leads', description: 'Teams who want a clear process for testing and running agents.' },
      { title: 'Security and Risk', description: 'Reviewers who need to know how agents are tested and limited.' },
      { title: 'Teams With a Stalled Pilot', description: 'Businesses whose demo never made it to production.' },
      { title: 'Owners of Existing Agents', description: 'Teams that need tests, traces or documentation added.' },
      { title: 'Buyers Comparing Builders', description: 'People who want to know what good development looks like.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Systems We Connect During Development',
    paragraphs: [
      'Integration is often the largest part of an agent build. We connect agents to CRMs such as Salesforce, HubSpot and Zoho, ERPs such as SAP, NetSuite and Oracle, internal APIs and databases, email, Slack, Microsoft Teams, helpdesks and cloud storage, wherever an API exists. Connections use REST APIs, webhooks and MCP connectors, each with the narrowest permissions the task needs.',
      'Agents use models from OpenAI, Anthropic and Google, or open-source models, chosen per task and cost, and run on AWS, Azure or GCP or inside a low-code platform. What can be connected in your stack is confirmed in discovery.',
    ],
    groups: [
      { label: 'CRMs', items: ['Salesforce', 'HubSpot', 'Zoho'] },
      { label: 'ERPs and Data', items: ['SAP', 'NetSuite', 'Oracle', 'Internal APIs', 'Databases'] },
      { label: 'Communication', items: ['Email', 'Slack', 'Microsoft Teams', 'Helpdesks'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
      { label: 'Frameworks', items: ['OpenAI Agents SDK', 'Claude Agent SDK', 'LangChain', 'LlamaIndex'] },
      { label: 'Cloud and Connectors', items: ['AWS', 'Azure', 'GCP', 'REST APIs', 'Webhooks', 'MCP'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'How Clickmasters Approaches AI Agent Development',
    intro: 'We treat an agent as software that must be tested, monitored and maintained, not as a demo.',
    items: [
      { title: 'Criteria Before Code', description: 'Success measures and limits agreed before anything is built.' },
      { title: 'Proof of Concept First', description: 'A go or no-go decision on real examples, including the option to stop.' },
      { title: 'Tested and Attacked', description: 'Evaluation sets and security tests run before launch and after changes.' },
      { title: 'Yours to Keep', description: 'You own the agent, tests and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How to Start an AI Agent Project',
    intro:
      'It starts with a [free automation audit](/free-automation-audit), where we look at the task, the systems involved and whether an agent is the right tool at all. For the wider range of assistants and agents we build, see [AI agents and assistants](/services/ai-agents-and-assistants).',
    steps: [
      { title: 'Discovery', description: 'The task, systems, data, risks and who approves what.' },
      { title: 'Strategy and Design', description: 'Success criteria, tool design and approval rules, signed off before any build.' },
      { title: 'Development', description: 'Proof of concept, then the full build in your environment.' },
      { title: 'Testing', description: 'Evaluation set and security tests, fixed and repeated.' },
      { title: 'Deployment', description: 'Staged launch with approvals and tracing in place.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'Already have an agent or a stalled pilot? We can review it and add the tests, traces and limits it needs.',
  },

  cta: {
    bandHeading: 'Build an agent you can measure',
    heading: 'Talk to Us About Your AI Agent',
    description:
      'Tell us the task you have in mind. We will tell you whether an agent is the right tool, what a proof of concept would need to show, which systems and approvals are involved, and what drives the cost to run it. There is no obligation to proceed.',
    primary: { text: 'Get Your Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Agent Development: Common Questions',
  faqSideText: 'Not sure an agent is the right tool? Book a free automation audit and we will tell you.',
  faqs: [
    {
      question: 'What does AI agent development involve?',
      answer:
        'Defining success criteria, testing the idea in a proof of concept, designing the tools the agent uses, building and evaluating it, testing it against attack, launching with approvals and tracing, and maintaining it as models and systems change.',
    },
    {
      question: 'How long does it take to build an AI agent?',
      answer:
        'It depends mostly on system access, agreed success criteria, real examples, security review and approvals, rather than the model. We give an estimate after discovery, and a proof of concept comes first.',
    },
    {
      question: 'What should an AI agent proof of concept prove?',
      answer:
        'That the approach handles your real cases well enough against criteria agreed in advance. It should end with a clear decision: go ahead, change the approach or stop.',
    },
    {
      question: 'How do you test an AI agent?',
      answer:
        'With an evaluation set of real and edge-case examples, scored automatically where possible. We check the final result and the steps the agent took, and run important cases several times because output varies.',
    },
    {
      question: 'Which metrics show an agent is working?',
      answer:
        'Task success rate, correct tool use, consistency across repeated runs, escalation rate, cost per task and time per task. The success criteria decide which matter most.',
    },
    {
      question: 'How do you protect an agent from prompt injection?',
      answer:
        'It cannot be fully prevented, so we limit the impact: narrow tools and permissions, checks on inputs and outputs, human approval for high-impact actions, and repeated attack testing before launch and after changes.',
    },
    {
      question: 'What drives the cost of running an agent?',
      answer:
        'Mainly model usage in tokens, plus platform and hosting fees, which you pay directly to providers. Smaller models for simple steps, prompt caching and lean tool responses keep the cost per task down.',
    },
    {
      question: 'Do we need an agent, or would a workflow do?',
      answer:
        'If the steps are known in advance, a workflow is usually simpler, cheaper and more reliable. Agents suit tasks where the steps vary from case to case. Discovery tells you which you need.',
    },
    {
      question: 'What happens when the AI model is updated?',
      answer:
        'The evaluation set is rerun on the new model before it goes live. If results drop, the change waits until instructions or tools are adjusted.',
    },
    {
      question: 'Can you see why an agent did something?',
      answer:
        'Yes. Every run is traced: the request, the agent’s decisions, the tools it called, what they returned, the cost and the outcome.',
    },
    {
      question: 'Can you take over or fix an agent another team built?',
      answer:
        'Yes. We review it, build an evaluation set from its real cases, add tracing and tighter permissions where needed, and document how it works.',
    },
    {
      question: 'Who owns the agent once it is built?',
      answer:
        'You do: the agent, its evaluation set, its documentation and the accounts it runs in. You pay platform and AI usage costs directly.',
    },
  ],
};
