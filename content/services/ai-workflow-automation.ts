// content/services/ai-workflow-automation.ts
// Service page: /services/ai-workflow-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "AI workflow automation services" (the done-for-you service). The bare term "ai workflow
// automation" is declared by /solutions/ai-workflow-automation, and "AI workflow automation software" belongs to
// /products/ai-workflow-business-process-automation/ai-workflow-automation-software. Link to them; do not target them.
// See content/seo-content/ai-workflow-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-workflow-automation-seo/. Diagrams: scripts/content-images/pages/ai-workflow-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Company facts only from lib/company-facts.ts wording. Audit 17 Dec 2026:
// content/seo-audits/ai-workflow-automation/. Platform facts are dated and sourced in file 06; re-check them before relying on them.
// 29 Dec 2026 (second pass): page shortened and proof added. Own test results moved to third place
// (public/downloads/job-to-invoice-workflow-test.mjs.txt; if that file changes, run it again and update the figures here), a usage
// comparison added from vendor billing rules (units only, no prices), "At a glance", ROI, "Not a fit" and the related-links list
// merged into other sections (all links kept in the text), Zapier facts limited to Classic Zaps as its help page now does.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  ogImage: `${IMG}/og.jpg`,
  ogImageAlt: 'AI Workflow Automation Services from Clickmasters AI Automation: workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval.',
  schema: { serviceType: 'AI workflow automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-30',
  singleTables: true,
  leadOffer: 'workflow automation audit',
  conversion: {
    "formIntro": "No pitch. We arrange a free 30-minute call to map one workflow with you: what starts it, the apps it crosses and where a person must approve.",
    "messagePlaceholder": "Which workflow? e.g. job notes to invoices, web leads to CRM (optional)",
    "barNote": "Free 30-minute audit of one workflow",
    "barText": "Discuss a Workflow"
  },
  title: 'AI Workflow Automation Services | Clickmasters',
  metaDescription:
    'AI workflow automation services from Clickmasters: custom workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval.',
  keywords:
    'AI workflow automation services, AI workflow automation agency, AI workflow automation company, business workflow automation services, human-in-the-loop workflow automation, workflow automation consulting, AI workflow automation services for SMBs',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Workflow Automation Services for Multi-Step Work Across Your Apps',
      subheading:
        'We design, build and maintain workflows that move work between the apps you already use. Rules handle the fixed steps, AI reads, sorts and drafts where text is involved, and your team approves what needs judgment. Built in your accounts, documented and monitored after launch.',
      stats: [
        { label: 'BUILT ON', value: 'Zapier, Make, n8n, your CRM or code' },
        { label: 'AI STEPS', value: 'Read, classify, extract and draft inside the flow' },
        { label: 'CONTROL', value: 'Approvals, error alerts and a log of every run' },
        { label: 'TESTED', value: 'Checks held on 20,000 test jobs. Run the code yourself' },
      ],
      ctas: [
        { text: 'Discuss a Workflow Opportunity', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-a-job-to-invoice-workflow-step-by-step' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What you get',
      tone: 'ink',
      heading: 'What Our AI Workflow Automation Services Include',
      content: [
        'A workflow is a chain of steps that runs when something happens: a form is submitted, an email arrives or a deal changes stage. Most businesses already have many, run by people copying details from one screen to another. Workflow automation consulting comes first: we map one of them with the people who run it. Then we build the workflow that runs it across your tools. Rules handle the fixed steps, and an AI step is added only where someone used to have to read. Our AI workflow automation services for SMBs (small and mid-sized businesses) can start with one workflow; larger teams usually plan several.',
        '• **A written map** of the trigger, steps, decisions, exceptions and owners, agreed before anything is built.\n• **Integrations** with the apps you already use, through ready-made connectors, APIs or webhooks.\n• **AI steps that are checked.** Each has instructions and a required output format, and its output is compared with allowed values and your records.\n• **Approval points.** A person approves anything that commits money, changes an important record or goes out under your name.\n• **Failure handling.** Retries, alerts to a named person, a safe way to re-run failed items and a log of every run.\n• **Testing and handover.** Real examples through every branch, a staged switch-on and documentation your team or another provider can use.\n• **Ownership.** Workflows, code and AI instructions sit in accounts you own. The platforms and AI models stay the providers\' products, used under their terms.',
        'This is one part of our [AI process automation services](/services/ai-automation). For the concept and examples by team, see [AI workflow automation](/solutions/ai-workflow-automation); for the parts of a workflow tool, see [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software). A process that spans several teams is usually a job for [business process automation services](/services/business-process-automation) or [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation), and one person\'s repeated task may only need [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation). Our guide to [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) compares the types.',
      ],
      figure: fig(
        'workflow-anatomy',
        'Anatomy of an AI workflow: a trigger starts the run, the workflow fetches context from your apps, an AI step reads and classifies the input, its output is checked against allowed values, rules branch on the result, actions update your apps, a person approves anything that needs judgment, and every run is logged with alerts on failure.',
        1117,
        'The parts of every AI workflow we build. AI does the reading; rules and people make the decisions.'
      ),
    },

    // ========== TEST RESULTS ==========
    // Real output of public/downloads/job-to-invoice-workflow-test.mjs.txt (run 29 Dec 2026, Node 24). If that file changes, run it
    // again and copy the new figures here. It tests rules with invented data, not a model, a platform or a client system.
    {
      type: 'grid',
      eyebrow: 'Test results',
      tone: 'paper',
      heading: 'We Tested the Checks in One Workflow. Here Are the Results',
      subheading:
        'We ran 20,000 invented jobs through the rules of the job-to-invoice workflow below, and 6,803 had at least one fault. None was handled wrongly. Then we switched off one check at a time. The counts depend on how many faults we put in, not on how often they happen in a real business, and no AI model was tested.',
      columns: ['Check', 'What goes wrong without it', 'Jobs wrong without it'],
      items: [
        {
          title: 'Human approval',
          columns: [
            'An invoice is sent that nobody approved',
            '9,511 of 20,000',
          ],
        },
        {
          title: 'Prices from your price list',
          columns: [
            'A price misread from the notes is billed with no flag',
            '1,907 of 20,000',
          ],
        },
        {
          title: 'Look before creating',
          columns: [
            'A repeated trigger or a timeout creates a second invoice',
            '1,870 of 20,000',
          ],
        },
        {
          title: 'List of failed items',
          columns: [
            'The accounting system is down and the job disappears with no alert',
            '981 of 20,000',
          ],
        },
        {
          title: 'Customer match',
          columns: [
            'The invoice goes to the wrong customer, with no flag',
            '959 of 20,000',
          ],
        },
        {
          title: 'Missing-field check',
          columns: [
            'Labor hours missing from the notes are billed as zero',
            '938 of 20,000',
          ],
        },
        {
          title: 'Usual-range check',
          columns: [
            '15 hours of labor instead of 1.5 is billed with no flag',
            '882 of 20,000',
          ],
        },
        {
          title: 'All seven checks on',
          columns: [
            'None of the above. The 12 hand-written cases also passed, including a long outage and an invoice edited after approval. [Read and run the code](/downloads/job-to-invoice-workflow-test.mjs.txt) yourself',
            '**0 of 20,000**',
          ],
        },
      ],
    },

    // ========== WHAT WE BUILD ==========
    // Illustrations of typical builds, not client cases. The examples intent ("AI workflow automation examples")
    // belongs to /solutions/ai-workflow-automation; each row here links to the page that owns its topic.
    {
      type: 'grid',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Workflows We Build, From Trigger to Result',
      subheading:
        'Eight workflows we are often asked to build, shown as illustrations of typical builds rather than client results. App names are examples.',
      columns: ['Workflow', 'What the workflow does', 'What stays with a person'],
      items: [
        {
          title: '[Lead capture and CRM updates](/solutions/crm-automation)',
          columns: [
            'A web form, ad lead or inquiry email starts it. Rules find or create the contact in your CRM, such as HubSpot or GoHighLevel. **AI reads the message** for need, timing and budget, and rules assign an owner',
            'Sales checks any field the AI left blank or flagged',
          ],
        },
        {
          title: '[Automated customer follow-ups](/products/ai-marketing-automation/ai-email-automation)',
          columns: [
            'A quote with no reply or a booked appointment starts it. Rules set the timing and stop when the customer answers. **AI drafts each message** from the deal notes and your templates',
            'Approving each AI draft. Routine reminders can use fixed templates with no AI step',
          ],
        },
        {
          title: '[Automated invoice processing](/solutions/invoice-automation)',
          columns: [
            'A supplier invoice arrives by email. **AI extracts** the supplier, number, dates, lines and totals. Rules check them against the purchase order and flag possible duplicates',
            'The budget holder approves, then finance posts the draft bill',
          ],
        },
        {
          title: '[Document extraction and approval](/solutions/document-automation)',
          columns: [
            'A form, contract or certificate is uploaded. **AI classifies it and extracts** the fields. Rules check formats and required fields, then file it in the right record',
            'Reviewing anything incomplete, with the problem highlighted',
          ],
        },
        {
          title: '[Employee onboarding](/products/ai-hr-recruitment/ai-hr-automation)',
          columns: [
            'A signed offer starts it. Rules prepare accounts and tasks, send documents and book first-week meetings. **AI checks returned forms** for missing or inconsistent details',
            'HR and IT approve account access',
          ],
        },
        {
          title: '[Customer support triage](/solutions/customer-support-automation)',
          columns: [
            'A new email or ticket arrives. **AI reads it**, sets topic and urgency, finds order numbers and drafts a reply from your help content. Rules route it',
            'Agents review drafts before they send. Refunds and exceptions stay with people',
          ],
        },
        {
          title: '[Reporting and business intelligence](/services/ai-reporting-automation)',
          columns: [
            'A schedule starts it. Rules pull the figures, total them and compare them with the last period. **AI writes a short summary** using only those figures',
            'The report owner reads the summary before it goes out',
          ],
        },
        {
          title: '[E-commerce order processing](/products/ai-ecommerce-automation/ai-order-processing-automation)',
          columns: [
            'A new order, return or failed payment starts it. Rules route orders, sync stock and send status emails. **AI reads customer notes and return reasons** and flags unusual requests',
            'Refunds, address changes and anything flagged',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Job-to-Invoice Workflow, Step by Step',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      visuals: [
        {
          "kind": "run-log",
          "title": "Workflow run log: one completed job",
          "meta": [
            "Job J-1048 (synthetic)",
            "Trigger: job marked complete, Friday 16:42",
            "Status: waiting for approval"
          ],
          "steps": [
            {
              "label": "Trigger received",
              "actor": "Rules",
              "detail": "Job J-1048 marked complete in the field service app.",
              "status": "done"
            },
            {
              "label": "Read technician notes",
              "actor": "AI",
              "detail": "Work done, two parts and 1.5 labor hours extracted. \"What the customer was told\" is empty, so it is marked missing.",
              "status": "done"
            },
            {
              "label": "Match parts and customer",
              "actor": "Rules",
              "detail": "Customer matched. The part \"TXV valve, 3-ton\" is not on the price list, so its line is highlighted.",
              "status": "review"
            },
            {
              "label": "Create draft invoice",
              "actor": "Rules",
              "detail": "Known lines priced from the price list; the unmatched part is left unpriced and marked.",
              "status": "done"
            },
            {
              "label": "Approve the draft",
              "actor": "Person",
              "detail": "Office manager prices the valve line, checks the wording and approves or rejects.",
              "status": "waiting"
            },
            {
              "label": "Send and schedule reminder",
              "actor": "Rules",
              "detail": "Runs only after approval.",
              "status": "skipped"
            },
            {
              "label": "Write run log",
              "actor": "Rules",
              "detail": "Inputs, extracted values and the flagged part are recorded against the job.",
              "status": "done"
            }
          ],
          "note": "Synthetic data for demonstration: the job, part and times are invented. It shows what a run log records, not a client system."
        }
      ],
      content: [
        'An illustration, not a client case. A plumbing and HVAC company closes jobs in a field service app. The office manager types each invoice from the technician\'s notes, so Friday jobs wait until the next week and parts left out of the notes are never billed.',
        'In the automated version, a completed job starts the workflow. An AI model, for example from OpenAI, Anthropic or Google, turns the notes into fields and says when one is missing. Your price list and rules, not the model, work out the lines and total. The draft waits in your accounting system, such as QuickBooks or Xero, until the office manager approves, edits or rejects it. Only then is it sent and a payment reminder set. The run log shows one job that needed a person.',
        'The invoice is the last step of a longer job record. For the whole path, see our guide to [field service work order automation](/blog/field-service-work-order-automation).',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What AI Workflow Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one workflow can be five steps between two apps or forty steps across six apps with AI and approvals. Every proposal ties the fee to concrete deliverables. You pay platform and AI usage directly to the providers, so there is no mark-up hidden in a license fee. What moves the cost:',
        '• **Steps and branches.** Each app, step and exception adds build and test work.\n• **How each app can be reached.** Modern APIs and webhooks are quicker than exports or screen automation.\n• **AI steps.** Each needs instructions, output checks and testing, and a larger model costs more per run.\n• **Volume.** Items per day and their size, such as long PDFs, drive platform and AI usage.\n• **Security needs.** Masking personal data, self-hosting or detailed audit logs add work.\n• **Support.** A one-off build costs less up front than a build plus monitoring.',
        'The quickest way to find out is the [free automation audit](/free-automation-audit), which ends with a scoped proposal if there is a fit.',
      ],
    },

    // ========== WHEN TO AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Is it worth it?',
      tone: 'secondary',
      heading: 'Is This Workflow Worth Automating?',
      content: [
        'We ask five questions about each candidate, in this order. A workflow that fails the first two is better written down and simplified than automated.',
        '1. **Is the process stable?** If it changes every month, document and fix it first.\n2. **Does it run often enough?** A task done a few times a month is usually better served by a checklist.\n3. **Is every input structured?** Form fields, deal stages and dates need plain rules, with no AI.\n4. **Are inputs free text or documents?** Then an AI step reads them, and its output is checked before use.\n5. **Does any step commit money or speak for the business?** Then a person approves that step.',
        'If it passes, we estimate the return with you: **monthly cost today** (runs × minutes ÷ 60 × hourly staff cost) minus **monthly cost after** (time still spent on reviews, plus usage and support). An illustration with invented numbers: 400 runs a month at 6 minutes is 40 hours, or $1,400 at $35 an hour. If reviews still take 8 hours ($280) and usage is $120, the saving is $1,000 a month, and payback in months is the build cost divided by 1,000. These are estimates, not promises, so we record your baseline before we build. Our [workflow automation ROI](/blog/workflow-automation-roi) guide has the full calculation, and the [AI implementation roadmap](/blog/ai-implementation-roadmap) covers what to do after the first workflow.',
      ],
      figure: fig(
        'automate-decision',
        'Five questions before automating a workflow: if the process changes every month, fix and document it first; if it runs only a few times a month, keep it manual or use a checklist; if every input is structured, use a rule-based workflow; if inputs are free text or documents, add an AI step with checks; if a step commits money or speaks for the business, keep a person approving it.',
        1321
      ),
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'ink',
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
      tone: 'paper',
      heading: 'Zapier, Make, n8n or Custom Code: Choosing the Platform',
      subheading:
        'We are not tied to any platform. The choice depends on your apps, volume, logic and where your data is allowed to go.',
      columns: ['Platform', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Zapier',
          columns: [
            'Many popular apps, simple to moderate logic, and a team that wants to make small changes itself. See [Zapier automation](/platforms/zapier-automation-services)',
            'In Classic Zaps, each successful action counts as a task, while triggers, filters, formatting and delays do not. Polling triggers check every 15 minutes on Free, every 2 on Professional and every minute on Team and Enterprise, so use instant triggers where speed matters',
          ],
        },
        {
          title: 'Make',
          columns: [
            'Branching, loops and data transformation, with a visual editor that shows the whole flow. See [Make automation](/platforms/make-automation-services)',
            'Make bills in credits, by default one per operation, and trigger modules count too. Its built-in AI modules can use more, and your own OpenAI or Claude connection adds token charges from that provider. Large scenarios get hard for non-specialists to change',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, and data that must stay on infrastructure you control. See [n8n automation](/platforms/n8n-automation-services)',
            'Self-hosting the Community edition is free, but you run the server, updates and backups. Paid plans count workflow executions, however many steps. Its license allows use only for your own internal business purposes or for non-commercial or personal use',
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

    // ========== PLATFORM USAGE ==========
    // Our own count from the vendor rules cited in the Reliability section, checked 29 Dec 2026. Assumes one part per job, an AI step on
    // your own provider connection (tokens billed separately), Zapier searches set to proceed when nothing is found, no retries.
    {
      type: 'grid',
      eyebrow: 'Usage compared',
      tone: 'secondary',
      heading: 'The Same Workflow Counted on Zapier, Make and n8n',
      subheading:
        'We counted the job-to-invoice workflow under each vendor\'s own billing rules. These are units, not prices: a task, a credit and an execution cost different amounts.',
      columns: ['Platform', 'What it counts', 'Used per job, and at 400 jobs a month'],
      items: [
        { title: 'Zapier (Classic Zaps)', columns: ['Each successful action. Triggers are free', '**9 tasks,** or 3,600 a month'] },
        { title: 'Make', columns: ['Each module run, including triggers (instant ones here)', '**11 credits,** or 4,400 a month'] },
        { title: 'n8n (paid plans)', columns: ['Each run of a whole workflow, whatever its length', '**2 executions,** or 800 a month'] },
        {
          title: 'What we counted',
          columns: [
            'Read the notes, find the customer, look up one part, check for an existing invoice, create the draft and ask for approval. Then send, set a reminder and log',
            'Nine actions and two triggers, as two linked workflows. AI tokens and retries are extra. For the wider trade-offs, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make)',
          ],
        },
      ],
    },

    // ========== INTEGRATION ==========
    {
      type: 'text',
      eyebrow: 'Integration',
      tone: 'ink',
      heading: 'How AI Workflow Integration Works With Your Existing Systems',
      content: [
        'AI workflow integration does not mean replacing your core systems. The workflow platform connects to each app, and the AI model is called like any other step:',
        '• **Connecting your apps.** Ready-made connectors cover most common tools, such as Gmail, Google Sheets, Outlook, Teams, Slack, QuickBooks Online, Xero, Shopify, Airtable and HubSpot. Where one is missing we use the app\'s API or webhooks, and for a system with only a screen, [robotic process automation](/services/robotic-process-automation).\n• **Calling the AI model.** It receives only the text and fields the step needs and returns structured data that rules check before anything is saved.\n• **Writing back.** Results go to the system that owns the record, such as an [AI CRM](/products/ai-sales-crm/ai-crm-software) for contacts or your [finance and accounting tools](/products/ai-finance-accounting) for bills.\n• **Approving where your team works.** An approval can be a button in Slack or Teams, a CRM task or an email.',
        'App names are examples, not partnerships; how each system can be reached is confirmed during discovery. If your data is scattered or inconsistent, [data and integration services](/services/data-and-integration) may come first. For connecting AI models to your systems outside a single workflow, see [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
    },

    // ========== BY INDUSTRY ==========
    {
      type: 'grid',
      eyebrow: 'By industry',
      tone: 'paper',
      heading: 'AI Workflow Automation by Industry',
      subheading:
        'The pattern stays the same; the inputs, rules and approval points change. These are typical starting points, scoped to your process in the audit.',
      columns: ['Industry', 'A workflow we would typically build'],
      items: [
        {
          title: '[Finance and accounting](/industries/ai-automation-for-finance-accounting)',
          columns: [
            'Document requests that chase clients automatically, with uploads sorted by AI and filed for a person to check. For in-house teams, see [how to automate the month-end close process](/blog/month-end-close-process-automation)',
          ],
        },
        {
          title: '[Real estate](/industries/ai-automation-for-real-estate)',
          columns: [
            'Inquiries from several portals brought into one CRM and routed to the listing agent, with viewing times offered and reminders sent',
          ],
        },
        {
          title: '[Healthcare](/industries/ai-automation-for-healthcare)',
          columns: [
            'Intake forms checked for missing details before the visit, with each step given only the patient data it needs and only tools your compliance requirements allow',
          ],
        },
        {
          title: '[Law firms](/industries/ai-automation-for-law-firms)',
          columns: [
            'Intake forms turned into a matter record, with conflict-check details prepared for a person to run. Lawyers approve anything that is advice',
          ],
        },
        {
          title: '[E-commerce](/industries/ai-automation-for-ecommerce)',
          columns: [
            'Status replies drafted from tracking data, return requests checked against your policy and exceptions routed to staff',
          ],
        },
        {
          title: '[SaaS](/industries/ai-automation-for-saas)',
          columns: [
            'Trial and onboarding hand-offs, support routing by plan, and the CRM and billing system kept in step',
          ],
        },
        {
          title: '[Professional services](/industries/ai-automation-for-professional-services)',
          columns: [
            'A won deal that sets up the client folder, project, kick-off tasks and onboarding forms, plus timesheet reminders',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our AI Workflow Automation Process, From Discovery to Monitoring',
      subheading:
        'Nothing moves to the next phase until its gate is met. Timelines depend on the number of apps and steps, AI steps and how quickly access is granted, so they are set in your proposal rather than quoted here.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We walk through the workflow with the people who run it, collect real examples, and check which apps offer an API or webhook. Every project follows the same six phases; see [our development process](/about/our-process)',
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
            'Real examples from your inbox and systems through every branch, including the awkward ones, plus failure cases: missing fields, odd wording, duplicates, timeouts and app errors',
            'Your team signs off on results and on the approval steps',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages: a person checks every output at first, then only the exceptions once the results hold up. Documentation and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review the measures listed under After Launch and adjust rules and AI instructions. Scope and terms are agreed per project',
            'Regular review and the next workflow to build',
          ],
        },
      ],
    },

    // ========== RELIABILITY & RISK ==========
    {
      type: 'text',
      eyebrow: 'Reliability & risk',
      tone: 'ink',
      heading: 'Reliability, Security and AI Risk in Automated Workflows',
      content: [
        'An automated workflow acts for you many times a day, often when nobody is watching. Most problems come from four places:',
        '• **Retries that create duplicates or hide a failure.** With Zapier\'s Autoreplay (paid plans, once enabled), an errored step in a Classic Zap is retried up to five times over about ten and a half hours, and no error email is sent until the last try fails. Make can retry rate-limit, connection and timeout errors up to eight times over about eight hours, but storing incomplete runs is off by default. So our create steps look the record up first, and urgent workflows get their own alert.\n• **AI output that looks right but is not.** OpenAI (August 2024) and Anthropic (generally available since 4 February 2026) can make a model return data in an exact shape. The right shape does not make the values right, so we check them against allowed values and your records.\n• **Instructions hidden in the text the AI reads.** The OWASP Top 10 for LLM Applications 2026 lists prompt injection first and excessive agency third. AI steps in our workflows read and draft, but cannot send, pay, delete or change permissions on their own.\n• **Access and data spread across tools.** Each connection gets the narrowest access it needs, credentials stay in your accounts, and personal details are masked before an AI step where the task does not need them. Usage alerts catch loops and sudden jumps in volume.',
        'Platform details change often, so check them again before you rely on them. Compliance, such as GDPR or HIPAA, is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice.',
        '**Sources, checked 29 December 2026:** [Zapier task usage](https://help.zapier.com/hc/en-us/articles/8496196837261), [Zapier polling intervals](https://help.zapier.com/hc/en-us/articles/8496244568589), [Zapier Autoreplay](https://help.zapier.com/hc/en-us/articles/19220226086797), [Make credits](https://help.make.com/credits), [Make operations](https://help.make.com/operations), [Make incomplete executions](https://help.make.com/incomplete-executions), [Make automatic retry of incomplete executions](https://help.make.com/automatic-retry-of-incomplete-executions), [n8n pricing](https://n8n.io/pricing/), [n8n Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md), [OpenAI Structured Outputs](https://openai.com/index/introducing-structured-outputs-in-the-api/), [Anthropic structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Anthropic\'s release note](https://claude.com/blog/structured-outputs-on-the-claude-developer-platform) and the [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/).',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Monitoring, Support and What We Measure',
      content: [
        'A workflow that nobody watches drifts. Apps change their fields, people change how they word things, and volumes grow. These are the measures we review, because each one points to a specific fix:',
        '• **Runs and failures:** how many completed, how many failed and why, and whether failed items were re-run.\n• **Human review rate:** the share of items sent to a person, by reason. It should fall without errors rising.\n• **Reviewer changes:** how often people edit or reject what the AI produced. This is the best early sign that an AI step needs better instructions or a rule.\n• **Time from trigger to done,** compared with before.\n• **Usage per workflow,** so growth in cost is noticed before the invoice.',
        'You can take monitoring and maintenance from us, or hand everything to your team with the documentation. Maintenance covers failures, changed fields, expired connections and retired API versions. Support terms are agreed per project, and each new workflow is scoped on its own, reusing the connections, logging and alerts already in place.',
      ],
    },

    // ========== WHY CHOOSE ==========
    {
      type: 'grid',
      eyebrow: 'Why Clickmasters',
      tone: 'ink',
      heading: 'Why Choose Clickmasters as Your AI Workflow Automation Agency',
      subheading:
        'Three common routes to automated workflows, compared on what decides whether a workflow is still trusted a year later.',
      columns: ['What matters', 'Build it yourself', 'Marketplace freelancer', 'Clickmasters'],
      items: [
        {
          title: 'Planning',
          columns: [
            'Usually built step by step in the tool, around how one person does the job',
            'Built to the brief you write; mapping the process is often out of scope',
            'Process mapped with the people who run it, with rules, AI steps, approvals and failure paths agreed first',
          ],
        },
        {
          title: 'AI steps and approval',
          columns: [
            'A prompt written once, with the output used as returned',
            'Checks and approvals are added if the brief asks for them',
            'Output checked against allowed values and your records, uncertain cases sent to a person, and people approving money and anything sent in your name',
          ],
        },
        {
          title: 'Failures',
          columns: [
            'Often noticed late',
            'Support after handover is often out of scope',
            'Retries without duplicates, alerts to a named owner and a log of every run. Our [test code](/downloads/job-to-invoice-workflow-test.mjs.txt) is public',
          ],
        },
        {
          title: 'Handover',
          columns: [
            'Knowledge sits with the person who built it',
            'Builds may sit in the freelancer\'s own accounts',
            'Built in your accounts and documented. See [why choose Clickmasters](/about/why-clickmasters)',
          ],
        },
        {
          title: 'Who is responsible',
          columns: [
            'You',
            'One person',
            `Clickmasters, founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}). The company has ${COMPANY_FACTS.projectsDeliveredText} across all its services, not only workflow automation`,
          ],
        },
        {
          title: 'Cost and fit',
          columns: [
            'Lowest cash cost; best for simple flows and a team that wants to learn the tool',
            'Fast to start for a single, well-defined build',
            'Costs more up front and needs time from the people who run the process. Not worth it for rare or unstable workflows',
          ],
        },
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'text',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us, and When Something Else Fits Better',
      content: [
        'Every engagement starts with the free audit: a 30-minute call where we map one workflow with you and give a straight answer on whether to automate it. After that you can choose:',
        '• **Pilot:** one workflow mapped, built, tested and switched on in stages, with a person checking every output at first.\n• **Workflow program:** several workflows built in order of return, on shared connections, logging and alerting. Sales and [marketing automation](/solutions/marketing-automation) often go together here, as part of [business growth automation](/services/business-growth-automation).\n• **Fix and take over:** a review of workflows someone else built, with failures, duplicates and missing alerts fixed, or a move to a better-suited platform, for example from Zapier to Make or n8n.\n• **Advisory only:** workflow automation consulting for teams that build themselves. See [AI strategy consulting](/services/ai-strategy-advisory).',
        'Something else fits better if:',
        '• **The AI should choose its own steps.** That is [AI agent development](/services/ai-agent-development). Compare them in [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), or see [AI agents](/solutions/ai-agents) and [AI agents for business](/products/ai-agents-platforms).\n• **You want a chatbot that talks with customers.** See [AI chatbot development services](/services/ai-chatbots) and the wider range of [AI agents and assistants](/services/ai-agents-and-assistants).\n• **One step needs its own AI application.** See [custom AI development](/services/custom-ai-development).\n• **You are replacing a core ERP or CRM.** That needs a specialist implementation partner; we automate around the systems you have.\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Workflow Automation Services FAQs',
      items: [
        {
          title: 'What is the difference between workflow automation and AI workflow automation?',
          description:
            'Workflow automation follows fixed rules: when this happens, do that. It works well when inputs are structured, such as a form field or a deal stage. AI workflow automation adds a model at the steps where someone used to have to read, such as working out what an email is asking for or pulling details out of a document. The rest of the workflow still runs on rules.',
        },
        {
          title: 'Which workflows should we automate first?',
          description:
            'Start with a workflow that runs often, follows a process your team agrees on, and costs real time or causes errors today. Inbox triage, inquiry handling, document intake and record updates between apps are common first choices. Avoid processes that change every few weeks or run only a few times a month. In the free audit we look at the workflow you bring and tell you whether it is the right one to start with.',
        },
        {
          title: 'Do you use Zapier, Make or n8n?',
          description:
            'All three, plus CRM-native workflows and custom code. We choose per workflow, based on your apps, the complexity of the logic, expected volume, running cost and where your data is allowed to go. n8n can be self-hosted when data must stay on your infrastructure. If you already use a platform and it fits, we build on it rather than moving you.',
        },
        {
          title: 'Do you work with businesses in the US, UK and Pakistan?',
          description:
            'Yes. We work remotely with businesses in the United States, the United Kingdom and Pakistan, so it does not matter where your team sits. Data protection rules, such as the UK GDPR or US state privacy laws, depend on your setup and the data involved, and the requirements are confirmed for your project. We do not provide legal advice.',
        },
        {
          title: 'Can you fix automations someone else built?',
          description:
            'Yes. We review existing workflows on any of the common platforms, find the steps that fail silently, create duplicates or depend on one person, and fix and document them. Sometimes the right answer is to rebuild a fragile workflow in a simpler way. We tell you what we find before changing anything, and changes go through the same testing as a new build.',
        },
        {
          title: 'Is our data safe in automated workflows?',
          description:
            'We design with privacy in mind: narrow access for each connection, credentials kept in your accounts, personal details masked before AI steps where the task does not need them, and a log of every run. Whether an AI provider uses your data for training depends on the provider and your plan or settings, which we confirm during discovery. Formal compliance is confirmed for your project.',
        },
        {
          title: 'What do we get from the free automation audit?',
          description:
            'A 30-minute call in which we map one workflow with you: how it runs today and where the time goes, which steps are worth automating and which are not, the apps and integrations involved, and the approach and platform we would use. If there is a fit, you get a written proposal with scope, platforms, deliverables, usage costs and timeline. There is no obligation to go further.',
        },
        {
          title: 'How long does it take to build a workflow?',
          description:
            'It depends on how many apps and steps are involved, whether AI steps are needed and how quickly we get access. A simple workflow between two modern apps is much quicker than one with AI steps, approvals and an older system. We also switch on in stages. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'What do you need from us to start?',
          description:
            'Access to the apps the workflow touches, or someone who can grant it; a set of real examples, such as recent emails, forms or documents, including awkward ones; a named owner for the process on your side; and some time from the people who run it today, mainly in discovery and testing. We confirm the exact list in the audit.',
        },
        {
          title: 'Will the workflow break when our tools update?',
          description:
            'Sometimes it will: an app changes a field, a connection expires or a vendor retires an API version, and a step stops working. That is why every workflow has alerts to a named owner, a log of each run and failed items kept for re-run, so a change is noticed and fixed rather than discovered weeks later. If we support the workflow after launch, we make those fixes; if not, the documentation shows your team where to look.',
        },
        {
          title: 'Will we be able to change the workflows ourselves?',
          description:
            'Yes, if you want to. Workflows are built in your accounts and documented, and on visual platforms such as Zapier and Make your team can make small changes like editing a message or adding a recipient. We point out which parts are safe to change and which need testing. Larger changes can go through us or your own team.',
        },
        {
          title: 'What happens to our work if a workflow stops?',
          description:
            'Items that fail are kept on a list, not lost, and a named person is alerted. Once the cause is fixed they can be run again, and the workflow looks for an existing record first so nothing is created twice. During discovery we also agree how your team does the job by hand if an app is down for longer.',
        },
        {
          title: 'Can we test the workflow before it touches live records?',
          description:
            'Yes. We build and test with sample data or a test account where the app offers one, then run your real examples through every branch. At launch, a person checks every output first. Automatic steps are switched on only when your team has signed off the results.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Workflow Your Team Repeats Most',
      subheading:
        'Book a free 30-minute automation audit. We map one workflow with you and cover how it runs today, which steps are worth automating, the integrations involved, the approach and platform we would use, and what drives the cost. If there is a fit, you get a scoped proposal. If the workflow is not worth automating, we will tell you.',
      cta: {
        text: 'Book a Free Workflow Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
