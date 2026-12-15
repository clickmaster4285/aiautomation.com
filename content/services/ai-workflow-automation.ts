// content/services/ai-workflow-automation.ts
// Service page: /services/ai-workflow-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "AI workflow automation services" (the done-for-you service). The bare term "ai workflow
// automation" is declared by /solutions/ai-workflow-automation, and "AI workflow automation software" belongs to
// /products/ai-workflow-business-process-automation/ai-workflow-automation-software. Link to them; do not target them.
// See seo-content/ai-workflow-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-workflow-automation-seo/. Diagrams: scripts/content-images/pages/ai-workflow-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Platform facts are dated and sourced in file 06; re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-workflow-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiWorkflowAutomation: ServiceContent = {
  slug: 'ai-workflow-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Workflow Automation Services | Clickmasters',
  metaDescription:
    'AI workflow automation services: we design, build and run workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval.',
  keywords:
    'AI workflow automation services, AI workflow automation, workflow automation services, Zapier, Make and n8n workflows, workflow automation with human approval',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Workflow Automation Services for Multi-Step Work Across Your Apps',
      subheading:
        'AI workflow automation services design, build and run the workflows that move work between your apps: a trigger starts the run, rules handle the fixed steps, an AI model reads, sorts or drafts where text is involved, and a person approves anything that needs judgment. Clickmasters builds them in your own accounts, then monitors and improves them.',
      stats: [
        { label: 'BUILT ON', value: 'Zapier, Make, n8n, your CRM or code' },
        { label: 'AI STEPS', value: 'Read, classify, extract and draft inside the flow' },
        { label: 'CONTROL', value: 'Approvals, error alerts and a log of every run' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI automation services', link: '/services/ai-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Workflow Automation Services at a Glance',
      content: [
        '• **What we do:** as an AI automation agency, we map one process, then build the workflow that runs it across your tools, with AI steps only where a rule cannot do the job. A small business can start with a single workflow; larger teams usually plan several.\n• **Typical workflows:** inbox triage and routing, inquiry to quote, document intake, approvals, record updates between apps, and scheduled summaries.\n• **Where it runs:** on [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services), inside your CRM, or in code, in accounts you own.\n• **Who decides:** your team approves anything that commits money, changes a customer record in a way that matters, or goes out under your name.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What an AI Workflow Automation Service Delivers',
      content: [
        'A workflow is a chain of steps that runs when something happens. A form is submitted, an email arrives, a deal changes stage or a date comes round. Most businesses already have dozens of these chains, run by people copying details from one screen to another. Workflow automation hands the chain to software. AI workflow automation adds a model at the steps where someone used to have to read: working out what an email is asking for, pulling the order number out of a message, deciding which team a request belongs to, or drafting a reply.',
        'A service is different from buying a tool. The tools are easy to sign up for and hard to run well. What we deliver is the working system around them:',
        '• **A mapped process:** the trigger, every step, the decision points, the exceptions and who owns each one, agreed before anything is built.\n• **The build:** connections to your apps, the rules, the AI steps with their instructions and output checks, and the approval points.\n• **Failure handling:** retries for temporary errors, alerts to a named person when something keeps failing, and a way to re-run failed items without duplicates.\n• **A record:** a log of what each run received, decided and changed, so you can answer "why did this happen?".\n• **Documentation and ownership:** the workflows, custom code, configuration and AI instructions are built in accounts you own and written up so your team, or another provider, can maintain them. The platforms and AI models underneath remain the providers\' products, used under their terms.',
        'If you want the concept rather than the service, our page on [AI workflow automation](/solutions/ai-workflow-automation) explains how AI steps fit into rule-based flows, and [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) covers the parts of a workflow tool. When a process spans several teams with approvals and hand-offs, it is usually a job for [business process automation services](/services/business-process-automation). When the only way into a system is its screen, it is [robotic process automation](/services/robotic-process-automation). When an AI system should choose its own steps within set permissions, rather than follow a fixed path, it is [AI agent development](/services/ai-agent-development).',
      ],
      figure: fig(
        'workflow-anatomy',
        'Anatomy of an AI workflow: a trigger starts the run, the workflow fetches context from your apps, an AI step reads and classifies the input, its output is checked against allowed values, rules branch on the result, actions update your apps, a person approves anything that needs judgment, and every run is logged with alerts on failure.',
        1117,
        'The parts of every AI workflow we build. AI does the reading; rules and people make the decisions.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Workflows We Build Most Often',
      subheading:
        'These are starting points, not packages. Each one is scoped to your process and tools during discovery.',
      items: [
        {
          title: 'Inbox Triage and Routing',
          description:
            'A shared inbox where an AI step reads each message, works out what it is about, pulls out the key details and sends it to the right person or queue, with uncertain ones left for a human.',
          icon: 'MessageSquare',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Inquiry to Quote',
          description:
            'Form or email inquiries turned into a CRM record, checked against your service area and rules, with a quote draft prepared for someone to review and send.',
          icon: 'Target',
          link: '/services/ai-lead-generation',
        },
        {
          title: 'Document Intake',
          description:
            'Invoices, orders and forms read on arrival, fields checked, and the data written to the system it belongs in, with a review step for anything unclear.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Approvals',
          description:
            'Requests routed to the right approver by amount, type or team, with reminders, a clear audit trail and an escalation path when nobody responds.',
          icon: 'GitBranch',
          link: '/services/business-process-automation',
        },
        {
          title: 'Record Updates Between Apps',
          description:
            'A change in one tool, such as a won deal or a paid invoice, updates the others: project created, customer tagged, team notified, nothing retyped.',
          icon: 'Database',
          link: '/services/data-and-integration',
        },
        {
          title: 'Scheduled Summaries',
          description:
            'Daily or weekly digests that pull figures from several tools and add a short AI summary of what changed, sent to the people who need them.',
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
      heading: 'Example: A Job-to-Invoice Workflow, Step by Step',
      content: [
        'This example is an illustration, not a client case. Take a plumbing and HVAC company whose technicians close jobs in a field service app. Today the office manager reads each technician\'s notes, works out the parts and labor used, types the invoice into the accounting system and emails it to the customer. Jobs finished on Friday afternoon are not invoiced until the next week, and parts left out of the notes are never billed.',
        '1. **Trigger:** a job marked complete in the field service app starts the workflow.\n2. **AI step:** a model, for example from OpenAI, Anthropic or Google, chosen for the task, reads the technician\'s notes and returns structured fields: work done, parts used with quantities, labor hours and anything the customer was told. If a field is missing or unclear, it says so rather than guessing.\n3. **Checks:** every part is matched against your price list and every customer against the record in the accounting system. A part that is not on the list, or labor far outside the usual range for that job type, goes to the office manager with the problem highlighted.\n4. **Invoice draft:** your price list and rules, not the model, calculate the lines and totals. The draft invoice is created in your accounting system, such as QuickBooks or Xero, with the job notes attached.\n5. **Approval:** the office manager approves, edits or rejects the draft in one place. Nothing is sent to the customer without that step.\n6. **Send and follow up:** the approved invoice is emailed, and a payment reminder is scheduled for the due date.\n7. **Log:** every run is logged with the values it used, so a wrong line can be traced back to the note it came from.',
        'The same pattern, read, check, act, approve, log, applies to most workflows we build. The next section shows how it looks in different industries.',
      ],
    },

    // ========== BY INDUSTRY ==========
    {
      type: 'grid',
      eyebrow: 'By industry',
      tone: 'secondary',
      heading: 'AI Workflow Automation by Industry',
      subheading:
        'The pattern stays the same; the inputs, rules and approval points change. These are typical starting points, scoped to your process in the audit.',
      columns: ['Industry', 'Typical workflows', 'Learn more'],
      items: [
        {
          title: 'Finance and accounting',
          columns: [
            'Invoice and receipt intake prepared for review, client document chasing, and month-end reminders and checklists.',
            '[AI automation for accounting firms](/industries/ai-automation-for-finance-accounting)',
          ],
        },
        {
          title: 'Real estate',
          columns: [
            'Inquiry triage, lead routing to the right agent, viewing bookings and follow-up reminders.',
            '[AI automation for real estate](/industries/ai-automation-for-real-estate)',
          ],
        },
        {
          title: 'Healthcare',
          columns: [
            'Appointment requests, reminders and form intake, with each step given only the patient data it needs.',
            '[AI automation for healthcare](/industries/ai-automation-for-healthcare)',
          ],
        },
        {
          title: 'Law firms',
          columns: [
            'New inquiry intake, document requests to clients and matter updates, with lawyers approving anything that is advice.',
            '[AI automation for law firms](/industries/ai-automation-for-law-firms)',
          ],
        },
        {
          title: 'E-commerce',
          columns: [
            'Support inbox triage, order exceptions, returns and product listing updates across the store and its apps.',
            '[AI automation for e-commerce](/industries/ai-automation-for-ecommerce)',
          ],
        },
        {
          title: 'SaaS',
          columns: [
            'Trial and onboarding hand-offs, support ticket routing, and keeping the CRM and billing system in step.',
            '[AI automation for SaaS](/industries/ai-automation-for-saas)',
          ],
        },
        {
          title: 'Professional services',
          columns: [
            'Proposal and onboarding paperwork, timesheet reminders and scheduled client reports.',
            '[AI automation for professional services](/industries/ai-automation-for-professional-services)',
          ],
        },
      ],
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'paper',
      heading: 'Which Steps Should AI Handle, and Which Should Not?',
      subheading:
        'Most of a good workflow is plain rules. AI is added at the steps that need reading, and people keep the decisions.',
      columns: ['Step', 'Best handled by', 'Why'],
      items: [
        {
          title: 'Moving a value from one app to another',
          columns: ['Rules', 'The same input should always give the same output. AI adds cost and a small chance of error for no gain'],
        },
        {
          title: 'Working out what a free-text email or form is asking for',
          columns: ['AI, with a confidence check', 'Wording varies too much for keyword rules. Unclear cases go to a person'],
        },
        {
          title: 'Pulling fields out of messages and documents',
          columns: ['AI, with validation', 'The output is checked against formats and allowed values before anything is saved'],
        },
        {
          title: 'Calculating a price, discount or due date',
          columns: ['Rules', 'Money and dates need to be exact and explainable. Models are not calculators'],
        },
        {
          title: 'Drafting a reply or summary',
          columns: ['AI, reviewed by a person', 'Drafting saves time; the person checks tone, facts and promises before it is sent'],
        },
        {
          title: 'Approving a payment, refund, contract or exception',
          columns: ['A person', 'The workflow prepares the facts and records the decision. It does not make it'],
        },
      ],
    },

    // ========== PLATFORMS ==========
    {
      type: 'grid',
      eyebrow: 'Platforms',
      tone: 'ink',
      heading: 'Zapier, Make, n8n or Custom Code: Choosing the Platform',
      subheading:
        'We are not tied to any platform. The choice depends on your apps, volume, logic and where your data is allowed to go.',
      columns: ['Platform', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Zapier',
          columns: [
            'Many popular apps, simple to moderate logic, and a team that wants to make small changes itself. See [Zapier automation](/platforms/zapier-automation-services)',
            'Billing is per task: each successful action step counts, while triggers, filters, formatting and delays do not. Polling triggers check every 15 minutes on Free, every 2 on Professional and every minute on Team and Enterprise, so use instant (webhook) triggers where speed matters',
          ],
        },
        {
          title: 'Make',
          columns: [
            'Branching, loops and data transformation, with a visual editor that shows the whole flow. See [Make automation](/platforms/make-automation-services)',
            'Since 27 August 2025 Make bills in credits, by default one per module operation. Make\'s built-in AI modules can use more credits, and AI modules on your own OpenAI or Claude connection add token charges paid to that provider. Large scenarios get hard for non-specialists to change',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, and data that must stay on infrastructure you control. See [n8n automation](/platforms/n8n-automation-services)',
            'Self-hosting the Community edition is free, but you run the server, updates and backups. Paid plans bill per workflow execution, however many steps. Its Sustainable Use License allows use only for your own internal business purposes or non-commercial use',
          ],
        },
        {
          title: 'Your CRM\'s own workflows',
          columns: [
            'The whole workflow stays inside one system, such as [HubSpot](/platforms/hubspot-automation-services) or [GoHighLevel](/platforms/gohighlevel-automation-services)',
            'Steps that reach other tools often end up needing a second platform anyway',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'High volumes, unusual systems or logic too complex for a visual builder. See [custom AI development](/services/custom-ai-development)',
            'Costs more to change and needs developers to maintain',
          ],
        },
      ],
    },

    // ========== WHEN TO AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'paper',
      heading: 'Is This Workflow Worth Automating? Five Questions',
      content: [
        'Not every workflow should be automated, and the ones that should are not always the most annoying ones. We ask these questions about each candidate in the audit, in this order. A workflow that fails the first two is better written down and simplified than automated.',
        'To estimate what a workflow costs you today, we multiply how often it runs by how long each run takes, then add the time spent fixing errors and chasing missed items. That figure is an estimate, not a promise. Before we build, we record your baseline, such as volume, handling time and error rate, so the result after launch is measured against your own numbers rather than an industry average. Our guide to [workflow automation ROI](/blog/workflow-automation-roi) walks through the full calculation, including platform, AI and review costs.',
        'For a broader comparison of fixed workflows and AI agents that decide their own steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation). For platform trade-offs in more depth, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
      figure: fig(
        'automate-decision',
        'Five questions before automating a workflow: if the process changes every month, fix and document it first; if it runs only a few times a month, keep it manual or use a checklist; if every input is structured, use a rule-based workflow; if inputs are free text or documents, add an AI step with checks; if a step commits money or speaks for the business, keep a person approving it.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our AI Workflow Automation Process: Six Phases, Each With a Gate',
      content: [
        'Every workflow follows the same published process as all our work, from audit to production. Two things matter most for workflows. We test with real examples from your inbox and systems, including the awkward ones, before anything runs on live data. And we switch workflows on in stages, often with a person checking every output at first, then only the exceptions once the results hold up.',
        'How long each phase takes depends on the number of apps and steps, whether AI steps are involved and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI workflow automation project with the gate after each: discovery (workflow and owner agreed), strategy and mapping (you approve the map and rules), development (runs on test data), testing with real examples and failure cases (your team signs off), staged deployment (named owner and alerts on) and monitoring of runs, errors and AI outputs.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Workflow',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We walk through the workflow with the people who run it, collect real examples, and check which apps offer an API or webhook',
            'Agreement on the first workflow to build, and who owns it',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We map the trigger, steps, rules, AI steps and their checks, approval points, failure handling and the platform',
            'You approve the map and rules in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build in your accounts: connections, rules, AI instructions, output validation, logging and alerts',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real examples through every branch, plus failure cases: missing fields, odd wording, duplicates, timeouts and app errors',
            'Your team signs off on results and on the approval steps',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages, with closer human checks at first. Documentation and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch runs, errors, AI outputs that reviewers changed and usage, and adjust rules and instructions. Scope and terms are agreed per project',
            'Regular review and the next workflow to build',
          ],
        },
      ],
    },

    // ========== RELIABILITY & RISK ==========
    {
      type: 'text',
      eyebrow: 'Reliability & risk',
      tone: 'paper',
      heading: 'Reliability, Security and AI Risk in Automated Workflows',
      content: [
        'An automated workflow acts on your behalf many times a day, often when nobody is watching. Most problems come from four places, and each has a design answer:',
        '• **Retries that create duplicates.** Platforms retry failed runs for you. Zapier\'s Autoreplay retries an errored run up to five times over roughly ten and a half hours, and Make automatically retries runs that hit rate limits, connection errors or timeouts up to eight times. That is helpful, but a retried "create" step can create a second invoice or a second contact. We match records by ID before creating anything, so a retry updates rather than duplicates.\n• **AI output that looks right but is not.** OpenAI\'s Structured Outputs (August 2024) and Anthropic\'s structured outputs (generally available since 4 February 2026) make a model return data in the exact shape a workflow expects. The shape being right does not make the values right, so we still check them against allowed values and existing records, and send anything uncertain to a person.\n• **Instructions hidden in the text the AI reads.** The OWASP Top 10 for LLM Applications 2026, published in August 2026, lists prompt injection first, excessive agency third and improper output handling tenth. An email that an AI step reads can contain instructions, so AI steps in our workflows read and draft but cannot send, pay, delete or change permissions on their own, and their output is never run as code or used unchecked.\n• **Access and data spread across tools.** Every connection holds credentials to one of your apps. We give each one the narrowest access it needs, keep credentials in your accounts, and send an AI model only the fields a task needs, masking or removing personal details where the task does not need them. Each tool in a workflow that handles personal data should be covered by your data protection agreements, and we confirm which apply during discovery.',
        'Cost is a risk too. AI steps and platform usage are charged per use, so a loop or a sudden rise in volume shows up on the invoice. We set usage alerts and, where the platform allows, limits on AI steps per run.',
        'Platform details above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance, such as GDPR or HIPAA, is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If a Workflow Is Working',
      content: [
        'A workflow that nobody watches drifts. Apps change their fields, people change how they word things, and volumes grow. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Runs and failures:** how many runs completed, how many failed and why, and whether failed items were re-run.\n• **Human review rate:** the share of items sent to a person, by reason. It should fall as rules and instructions improve, without errors rising.\n• **Reviewer changes:** how often people edit or reject what the AI produced. This is the best early signal that an AI step needs better instructions or a rule.\n• **Time from trigger to done:** how long an item takes to get through the workflow, compared with before.\n• **Usage and cost:** platform tasks, credits or executions, and AI usage per workflow, so growth in cost is noticed before the invoice.\n• **What still happens by hand:** the steps people still do around the workflow, which are often the next thing to automate.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their workflows. Others take full ownership after handover, using the documentation we leave. Either way, the workflows we build and the accounts they run in are yours. The platforms and AI models stay the providers\', and you pay their usage costs directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Workflow Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons workflows get switched off, or quietly do the wrong thing for weeks.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating a process nobody agrees on',
          columns: [
            'The workflow encodes one person\'s version of the process, exceptions pile up, and the team works around it',
            'Map the process with the people who run it, agree the exceptions and the owner, then build',
          ],
        },
        {
          title: 'Using AI where a rule would do',
          columns: [
            'Prices, dates or routing vary from run to run, costs rise, and nobody can explain a result',
            'Rules for anything exact. AI only for reading and drafting, with its output checked before use',
          ],
        },
        {
          title: 'No owner and no alerts',
          columns: [
            'A connection expires or a field changes, the workflow stops, and someone notices weeks later',
            'A named owner, alerts on failure, a log of every run, and failed items kept for re-run',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common workflow automation mistakes: automating a process nobody agrees on, which leads to workarounds, avoided by mapping it with the people who run it; using AI where a rule would do, which makes prices and routing inconsistent, avoided by keeping exact steps in rules; and no owner or alerts, which lets failures go unnoticed, avoided with a named owner, alerts, logs and re-runnable failed items.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Workflow Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one workflow can be five steps between two apps or forty steps across six apps with AI and approvals. Every proposal ties the fee to concrete deliverables: the audit, the map, the build and any ongoing support. You pay platform and AI usage costs directly to the providers, so there is no mark-up hidden in a license fee.',
        'What moves the cost:',
        '• **Number of apps and steps.** Each connection and branch adds build and test work.\n• **How the apps can be reached.** Modern APIs and webhooks are quicker than systems that only offer exports or need screen automation.\n• **AI steps.** Reading free text, extracting fields or drafting add instructions, output checks, testing and usage costs.\n• **Exceptions and approvals.** The more cases that need a person, the more routing, reminders and logging the workflow needs.\n• **Volume and platform.** Running costs depend on how each platform counts usage and on how often the workflow runs.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the workflows your team runs by hand, tell you which are worth automating and which are not, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Workflow Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the workflows your team runs by hand, with a plain answer on which to automate first and which to leave alone',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single workflow build',
          columns: [
            'One workflow mapped, built, tested and switched on in stages, with documentation',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Workflow program',
          columns: [
            'Several workflows built in order of return, on shared connections, logging and alerting',
            'Teams with many manual hand-offs across several tools',
          ],
        },
        {
          title: 'Fix and take over',
          columns: [
            'A review of workflows you or someone else already built, with failures, duplicates and missing alerts fixed and documented, or moved to a better-suited platform, for example from Zapier to Make or n8n',
            'Businesses with automations nobody fully understands any more',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Process review, platform choice and a build plan your own team can follow. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house operations or IT team',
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
        'We would rather say no early than build a workflow you cannot trust. We are probably not the right partner if:',
        '• **You want AI to run the business unsupervised.** We build workflows where people approve what matters. Fully autonomous agents need a different conversation; see [AI agent development](/services/ai-agent-development).\n• **The process changes every few weeks.** Automating a moving target costs more than it saves. We will suggest documenting it first.\n• **The workflow runs a handful of times a month.** A checklist may serve you better. We will say so in the audit.\n• **You need a large ERP or CRM implementation.** We automate around the systems you have; replacing a core platform needs a specialist implementation partner.\n• **You want a chatbot that talks with your customers.** That is a conversation rather than a workflow; see [AI chatbot development services](/services/ai-chatbots).\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Build It Yourself, Hire a Freelancer, or Work With Clickmasters',
      subheading: 'Three common routes to automated workflows, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself on a no-code platform',
          columns: [
            'Lowest cash cost. Quick for simple flows. Your team learns the tool',
            'Error handling, logging and documentation are often skipped. Knowledge sits with one person, and failures go unnoticed',
          ],
        },
        {
          title: 'Hire a freelancer from a marketplace',
          columns: [
            'Fast to start and flexible for a single, well-defined build',
            'Quality varies. Process mapping, testing and support after handover are often out of scope. Builds may sit in the freelancer\'s accounts',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'A done-for-you service: process mapping, build, testing, monitoring and documentation from one team, rather than a consultant who only advises. Platform-neutral. Built and documented in accounts you own',
            'Costs more up front than doing it yourself. Needs time from the people who run the process. Not worth it for rare or unstable workflows',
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
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **Other AI services:** [AI agents and assistants](/services/ai-agents-and-assistants), [business growth automation](/services/business-growth-automation) and [data and integration services](/services/data-and-integration).\n• **Workflow solutions and software:** [AI workflow automation](/solutions/ai-workflow-automation), [workflow automation with n8n](/platforms/n8n-automation-services), [workflow automation with Zapier](/platforms/zapier-automation-services), [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) and [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [law firms](/industries/ai-automation-for-law-firms), [SaaS](/industries/ai-automation-for-saas) and [professional services](/industries/ai-automation-for-professional-services).\n• **Guides:** [how to calculate workflow automation ROI](/blog/workflow-automation-roi), the [AI implementation roadmap](/blog/ai-implementation-roadmap), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Workflow Automation Services FAQs',
      items: [
        {
          title: 'What do AI workflow automation services include?',
          description:
            'They cover the whole job, not just the tool: mapping the process with the people who run it, building the workflow across your apps, adding AI steps where text needs reading or drafting, setting approval points, testing with real examples, and handling failures with retries, alerts and logs. Good services also document the workflow and monitor it after launch, so it keeps working when your apps change.',
        },
        {
          title: 'What is the difference between workflow automation and AI workflow automation?',
          description:
            'Workflow automation follows fixed rules: when this happens, do that. It works well when inputs are structured, such as a form field or a deal stage. AI workflow automation adds a model at the steps where someone used to have to read, such as working out what an email is asking for or pulling details out of a document. The rest of the workflow still runs on rules.',
        },
        {
          title: 'Which workflows should we automate first?',
          description:
            'Start with a workflow that runs often, follows a process your team agrees on, and costs real time or causes errors today. Inbox triage, inquiry handling, document intake and record updates between apps are common first choices. Avoid processes that change every few weeks or run only a few times a month. The free audit ranks your candidates by return.',
        },
        {
          title: 'Do you use Zapier, Make or n8n?',
          description:
            'All three, plus CRM-native workflows and custom code. We choose per workflow, based on your apps, the complexity of the logic, expected volume, running cost and where your data is allowed to go. n8n can be self-hosted when data must stay on your infrastructure. If you already use a platform and it fits, we build on it rather than moving you.',
        },
        {
          title: 'Do you work with businesses in the US, UK and Pakistan?',
          description:
            'Yes. We work remotely with businesses in the United States, the United Kingdom and Pakistan, and build in your own accounts, so it does not matter where your team sits. Data protection rules, such as the UK GDPR or US state privacy laws, depend on your setup and the data involved, and the requirements are confirmed for your project. We do not provide legal advice.',
        },
        {
          title: 'Can you fix automations someone else built?',
          description:
            'Yes. We review existing workflows on any of the common platforms, find the steps that fail silently, create duplicates or depend on one person, and fix and document them. Sometimes the right answer is to rebuild a fragile workflow in a simpler way. We tell you what we find before changing anything, and changes go through the same testing as a new build.',
        },
        {
          title: 'How do you stop AI steps from making mistakes?',
          description:
            'We limit what AI is used for: reading, classifying, extracting and drafting, not calculating prices or approving anything. Every AI output is checked against formats and allowed values before the workflow uses it. Uncertain results go to a person. Drafts that reach customers are reviewed first. After launch, we track how often reviewers change the AI\'s output and improve instructions or replace the step with a rule.',
        },
        {
          title: 'Is our data safe in automated workflows?',
          description:
            'We design with privacy in mind: each connection gets only the access it needs, credentials stay in your accounts, only the fields a task needs are sent to an AI model, and runs are logged. Whether an AI provider uses your data for training depends on the provider and your plan or settings, which we confirm during discovery. Formal compliance is confirmed for your project.',
        },
        {
          title: 'What happens when a workflow fails?',
          description:
            'A well-built workflow fails visibly. Temporary errors are retried, persistent ones alert a named owner, and the failed item is kept so it can be re-run once the cause is fixed, without creating duplicates. Every run is logged, so you can see what came in and what happened. Silent failure is the most common reason teams lose trust in their automations.',
        },
        {
          title: 'How much do AI workflow automation services cost?',
          description:
            'Cost depends on the number of apps and steps, how each app can be reached, AI steps, exceptions and approvals, volume and platform, and whether we run the workflow after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and AI usage fees are paid by you, directly to the providers.',
        },
        {
          title: 'How long does it take to build a workflow?',
          description:
            'It depends on how many apps and steps are involved, whether AI steps are needed and how quickly we get access. A simple workflow between two modern apps is much quicker than one with AI steps, approvals and an older system. We also switch on in stages. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'Will we be able to change the workflows ourselves?',
          description:
            'Yes, if you want to. Workflows are built in your accounts and documented, and on visual platforms such as Zapier and Make your team can make small changes like editing a message or adding a recipient. We point out which parts are safe to change and which need testing. Larger changes can go through us or your own team.',
        },
        {
          title: 'Who owns the workflows?',
          description:
            'You do. The workflows, connections, accounts and the AI instructions (prompts) are yours, and you receive the documentation and access at deployment. The platforms underneath, such as Zapier, Make, n8n or an AI model, are not: you use them under each provider\'s terms and pay their usage costs directly. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Workflow Your Team Repeats Most',
      subheading:
        'Book a free automation audit. We look at the workflows your team runs by hand and the tools you already use, then send back which are worth automating first, where AI helps and where rules are enough, the platform we would use and a scoped proposal. If a workflow is not worth automating, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
