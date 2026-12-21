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
  ogImage: `${IMG}/og.jpg`,
  ogImageAlt: 'AI Workflow Automation Services from Clickmasters AI Automation: workflows across your apps on Zapier, Make, n8n or code, with AI steps and human approval.',
  schema: { serviceType: 'AI workflow automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-19',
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
    'AI workflow automation services, AI workflow automation agency, AI workflow automation company, business workflow automation services, human-in-the-loop workflow automation, workflow automation consulting',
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
        { label: 'START', value: 'Free 30-minute audit of one workflow' },
      ],
      ctas: [
        { text: 'Discuss a Workflow Opportunity', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-a-job-to-invoice-workflow-step-by-step' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Workflow Automation Services at a Glance',
      content: [
        '• **What we do:** as an AI workflow automation company, we map one process with the people who run it, then build the workflow that runs it across your tools, with AI steps only where a rule cannot do the job. A small business can start with a single workflow; larger teams usually plan several.\n• **Problems it solves:** details retyped between apps, inquiries waiting in a shared inbox, documents keyed in by hand, approvals chased by email, and reports assembled from several tools every week.\n• **Where it runs:** on [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services), inside your CRM, or in code, in accounts you own, connected to the email, CRM, accounting, store and chat tools you already use.\n• **Who decides:** every workflow keeps a human in the loop at the steps that count. Your team approves anything that commits money, changes an important customer record, or goes out under your name.\n• **What you keep:** working workflows, their documentation and the access to run them. We can monitor and extend them after launch, or hand them to your team.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit) of one workflow.',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What an AI Workflow Automation Service Delivers',
      content: [
        'A workflow is a chain of steps that runs when something happens. A form is submitted, an email arrives, a deal changes stage or a date comes around. Most businesses already have many of these chains, run by people copying details from one screen to another. Workflow automation hands the chain to software. AI workflow automation adds a model at the steps where someone used to have to read: working out what an email is asking for, pulling the order number out of a message, deciding which team a request belongs to, or drafting a reply.',
        'Workflow automation services are different from buying a tool. The tools are easy to sign up for and hard to run well. We deliver custom AI workflows: the working system around the tools, built for your process:',
        '• **Discovery and assessment:** we walk through the workflow with the people who run it, collect real examples and check how each app can be reached.\n• **Workflow architecture:** a map of the trigger, every step, the decision points, the exceptions and who owns each one, agreed in writing before anything is built.\n• **Integrations:** connections to your apps through ready-made connectors, their APIs or webhooks, chosen per step.\n• **AI steps, configured and checked:** each AI step gets instructions and a required output format, and its output is checked against allowed values and your records. Uncertain results go to a person.\n• **Approval points:** a person approves anything that commits money, changes an important record or goes out under your name, in Slack, Teams, your CRM or email.\n• **Failure handling:** retries for temporary errors, alerts to a named person when something keeps failing, a way to re-run failed items without duplicates, and a log of what each run received, decided and changed.\n• **Testing before launch:** real examples and failure cases through every branch, signed off by your team, then a staged switch-on.\n• **Documentation and handover:** a written description of the workflow, its rules and its AI instructions, so your team, or another provider, can maintain it.\n• **Ownership:** the workflows, custom code, configuration and AI instructions are built in accounts you own. The platforms and AI models underneath remain the providers\' products, used under their terms.\n• **Monitoring and maintenance, if you want them:** agreed per project and described under After Launch below.',
        'If you want the concept rather than the service, our page on [AI workflow automation](/solutions/ai-workflow-automation) explains how AI steps fit into rule-based flows, and [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) covers the parts of a workflow tool. When a process spans several teams with approvals and hand-offs, it is usually a job for [business process automation services](/services/business-process-automation). When the only way into a system is its screen, it is [robotic process automation](/services/robotic-process-automation). When an AI system should choose its own steps within set permissions, rather than follow a fixed path, it is [AI agent development](/services/ai-agent-development). Our guide to [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) compares the first three in more depth.',
      ],
      figure: fig(
        'workflow-anatomy',
        'Anatomy of an AI workflow: a trigger starts the run, the workflow fetches context from your apps, an AI step reads and classifies the input, its output is checked against allowed values, rules branch on the result, actions update your apps, a person approves anything that needs judgment, and every run is logged with alerts on failure.',
        1117,
        'The parts of every AI workflow we build. AI does the reading; rules and people make the decisions.'
      ),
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
        'Eight workflows we are often asked to build, shown as illustrations of typical builds rather than client case results. App names are examples; how your systems connect is confirmed in the audit.',
      columns: ['Workflow', 'Trigger and systems', 'What the workflow does', 'Who approves, and the result'],
      items: [
        {
          title: '[Lead capture and CRM updates](/solutions/crm-automation)',
          columns: [
            'A web form, ad lead form or inquiry email. Your CRM, such as HubSpot or GoHighLevel, and Gmail or Outlook',
            'Rules check for an existing contact and create or update the record. **AI reads the free-text message** and pulls out the need, timing and budget. Rules assign the owner by service or territory',
            'Sales checks any field the AI left blank or flagged. Every inquiry reaches the CRM with an owner, and nobody retypes it',
          ],
        },
        {
          title: '[Automated customer follow-ups](/products/ai-marketing-automation/ai-email-automation)',
          columns: [
            'A quote sent with no reply, a deal stage change or a booked appointment. Your CRM and email tool',
            'Rules set the timing and stop the sequence when the customer replies. **AI drafts each message** from the deal notes and your approved templates',
            'A person approves each AI draft before it sends; routine reminders can use fixed templates with no AI step. Follow-ups go out on time and stop when they should',
          ],
        },
        {
          title: '[Automated invoice processing](/solutions/invoice-automation)',
          columns: [
            'A supplier invoice arrives in a shared inbox or folder. Email and your accounting system, such as QuickBooks Online or Xero',
            '**AI extracts** the supplier, invoice number, dates, lines and totals. Rules check them against the supplier record and purchase order, and flag possible duplicates',
            'The budget holder approves, then a draft bill is created for finance to post. Invoices are no longer keyed by hand, and mismatches are caught before payment',
          ],
        },
        {
          title: '[Document extraction and approval](/solutions/document-automation)',
          columns: [
            'An application form, contract or certificate uploaded to Google Drive, SharePoint or a portal',
            '**AI classifies the document and extracts** the fields you need. Rules check formats and required fields, then file the document and its data in the right record',
            'Anything incomplete or failing a check goes to a reviewer with the problem highlighted. Documents are filed consistently and their data can be searched',
          ],
        },
        {
          title: '[Employee onboarding](/products/ai-hr-recruitment/ai-hr-automation)',
          columns: [
            'A signed offer or a new hire added to your HR system. Google Workspace or Microsoft 365, and Slack or Microsoft Teams',
            'Rules create the accounts and tasks, send the right documents and book first-week meetings. **AI checks returned forms** for missing or inconsistent details',
            'HR and IT approve account access. Every new starter gets the same complete setup, and nothing waits on someone remembering a step',
          ],
        },
        {
          title: '[Customer support triage](/solutions/customer-support-automation)',
          columns: [
            'A new email or ticket. A help desk such as Zendesk or Freshdesk, or a shared inbox, plus order or CRM data',
            '**AI reads the message**, sets the topic and urgency, pulls out order numbers and drafts a reply from your help content. Rules route it to the right queue',
            'Agents review drafts before they send; refunds and exceptions stay with people. Tickets arrive in the right queue with the context attached',
          ],
        },
        {
          title: '[Reporting and business intelligence](/services/ai-reporting-automation)',
          columns: [
            'A schedule, such as every Monday morning. Your CRM, accounting system, Google Sheets or a database',
            'Rules pull the figures, total them and compare them with the last period. **AI writes a short summary** of what changed, using only the figures it was given',
            'The report owner reads the AI summary before it is sent; the figures come from rules, not the model. Managers get the same report on time without anyone assembling it',
          ],
        },
        {
          title: '[E-commerce order processing](/products/ai-ecommerce-automation/ai-order-processing-automation)',
          columns: [
            'A new order, return request or failed payment. Shopify, your shipping or warehouse app and your help desk',
            'Rules route orders, sync stock and send status emails. **AI reads customer notes and return reasons** and flags address problems or unusual requests',
            'Staff approve refunds, address changes and anything flagged. Routine orders need no manual handling, so exceptions get attention first',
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
      example: {
        "label": "Illustrative example",
        "situation": "A plumbing and HVAC company whose technicians close jobs in a field service app, with one office manager doing the invoicing.",
        "challenge": "Invoices are typed by hand from technician notes, Friday jobs wait until the next week, and parts missing from the notes are never billed.",
        "approach": "A workflow started by each completed job: AI structures the notes, your price list and rules build the invoice, and the office manager approves it before it is sent.",
        "systems": [
          "Field service app",
          "AI model chosen for the task",
          "Accounting system, such as QuickBooks or Xero",
          "Email",
          "Workflow platform or code",
          "Run log and error alerts"
        ],
        "checks": [
          "Extracted fields checked for gaps: a missing field is reported, never guessed",
          "Every part matched to the price list and every customer to the accounting record",
          "Labor far outside the usual range for the job type is flagged",
          "Lines and totals calculated by rules, never by the model",
          "Each run logged with the values it used"
        ],
        "benefits": [
          "A draft invoice exists as soon as a job is marked complete, instead of waiting for office time",
          "Parts mentioned in the notes are priced and billed rather than missed",
          "The office manager reviews drafts and exceptions instead of typing invoices",
          "A wrong line can be traced back to the note it came from"
        ],
        "oversight": [
          "Nothing reaches a customer without the office manager’s approval",
          "The AI step reads and structures notes; it never sets prices",
          "Unclear notes still need a person, and the workflow says so rather than guessing",
          "The price list and rules have to be kept current by the business"
        ]
      },
      visuals: [
        {
          "kind": "before-after",
          "title": "Job to invoice: the same work, before and after automation",
          "before": {
            "title": "Today: by hand",
            "items": [
              "Technician closes the job with free-text notes",
              "Office manager reads the notes when there is time",
              "Parts and labor are worked out from the notes and memory",
              "Invoice is typed into the accounting system",
              "Invoice is emailed and payment is chased by hand"
            ]
          },
          "after": {
            "title": "Automated, with one approval",
            "items": [
              "A job marked complete starts the workflow",
              "AI turns the notes into fields and marks anything missing",
              "Rules price each line from the price list and flag unknown parts",
              "The draft invoice waits in the accounting system for approval",
              "The approved invoice is sent and a reminder is set for the due date"
            ]
          },
          "note": "Illustrative comparison drawn from the example above. It shows where the steps move, not measured time savings."
        },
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
        'This example is an illustration, not a client case. Take a plumbing and HVAC company whose technicians close jobs in a field service app. Today the office manager reads each technician\'s notes, works out the parts and labor used, types the invoice into the accounting system and emails it to the customer. Jobs finished on Friday afternoon are not invoiced until the next week, and parts left out of the notes are never billed.',
        '1. **Trigger:** a job marked complete in the field service app starts the workflow.\n2. **AI step:** a model, for example from OpenAI, Anthropic or Google, chosen for the task, reads the technician\'s notes and returns structured fields: work done, parts used with quantities, labor hours and anything the customer was told. If a field is missing or unclear, it says so rather than guessing.\n3. **Checks:** every part is matched against your price list and every customer against the record in the accounting system. A part that is not on the list, or labor far outside the usual range for that job type, goes to the office manager with the problem highlighted.\n4. **Invoice draft:** your price list and rules, not the model, calculate the lines and totals. The draft invoice is created in your accounting system, such as QuickBooks or Xero, with the job notes attached.\n5. **Approval:** the office manager approves, edits or rejects the draft in one place. Nothing is sent to the customer without that step.\n6. **Send and follow up:** the approved invoice is emailed, and a payment reminder is scheduled for the due date.\n7. **Log:** every run is logged with the values it used, so a wrong line can be traced back to the note it came from.',
        'The invoice is the last step of a longer job record. For the whole path, from service request to verified closeout, see our guide to [field service work order automation](/blog/field-service-work-order-automation). The same pattern, read, check, act, approve, log, applies to most workflows we build. The next section shows how it looks in different industries. To see it mapped on one of your own workflows, [book a free automation audit](/free-automation-audit).',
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
      columns: ['Industry', 'Where the time goes today', 'A workflow we would typically build'],
      items: [
        {
          title: '[Finance and accounting](/industries/ai-automation-for-finance-accounting)',
          columns: [
            'Chasing clients for documents, keying receipts and invoices, and month-end checklists tracked by email',
            'Document requests that chase automatically, with uploads sorted by type by an AI step and filed to the right client for a person to check. For in-house teams, see [how to automate the month-end close process](/blog/month-end-close-process-automation)',
          ],
        },
        {
          title: '[Real estate](/industries/ai-automation-for-real-estate)',
          columns: [
            'Inquiries arrive from several portals in different formats, and slow replies lose buyers to other agents',
            'Portal inquiries parsed into one CRM, routed to the listing agent, with viewing times offered and reminders sent',
          ],
        },
        {
          title: '[Healthcare](/industries/ai-automation-for-healthcare)',
          columns: [
            'Front-desk staff handle appointment requests, reminders and intake forms between patients',
            'Intake forms checked for missing details before the visit and reminders sent, with each step given only the patient data it needs and only tools your compliance requirements allow',
          ],
        },
        {
          title: '[Law firms](/industries/ai-automation-for-law-firms)',
          columns: [
            'Every new inquiry needs intake and a conflict check before a lawyer can respond, and client documents are chased by hand',
            'Intake forms turned into a matter record with conflict-check details prepared for a person to run, plus document request reminders. Lawyers approve anything that is advice',
          ],
        },
        {
          title: '[E-commerce](/industries/ai-automation-for-ecommerce)',
          columns: [
            'Order exceptions, returns and "where is my order?" emails pile up in busy periods',
            'Status replies drafted from tracking data, return requests checked against your policy, and exceptions routed to staff',
          ],
        },
        {
          title: '[SaaS](/industries/ai-automation-for-saas)',
          columns: [
            'Trial, support and billing data sit in separate tools, so nobody sees the whole customer',
            'Trial and onboarding hand-offs, support routing by plan, and the CRM and billing system kept in step',
          ],
        },
        {
          title: '[Professional services](/industries/ai-automation-for-professional-services)',
          columns: [
            'Proposals, onboarding paperwork and timesheets are chased every week',
            'A won deal that sets up the client folder, project, kick-off tasks and onboarding forms from the CRM, plus timesheet reminders',
          ],
        },
      ],
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'secondary',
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
            'Since August 2025 Make bills in credits, by default one per module operation. Make\'s built-in AI modules can use more credits, and AI modules on your own OpenAI or Claude connection add token charges paid to that provider. Large scenarios get hard for non-specialists to change',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, and data that must stay on infrastructure you control. See [n8n automation](/platforms/n8n-automation-services)',
            'Self-hosting the Community edition is free, but you run the server, updates and backups. Paid plans bill per workflow execution, however many steps. Its Sustainable Use License allows use only for your own internal business purposes or for non-commercial or personal use; running the workflows of your own business on it is internal use',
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

    // ========== INTEGRATION ==========
    {
      type: 'text',
      eyebrow: 'Integration',
      tone: 'paper',
      heading: 'How AI Workflow Integration Works With Your Existing Systems',
      content: [
        'Good business workflow automation services fit the software you already run, so AI workflow integration does not mean replacing your core systems. The workflow platform connects to each app, and the AI model is called like any other step:',
        '• **Connecting your apps.** Zapier, Make and n8n have ready-made connectors for most common tools, such as Gmail and Google Sheets, Outlook and Microsoft Teams, Slack, QuickBooks Online, Xero, Shopify, Airtable and HubSpot. Where a connector does not cover a step, we call the app\'s API or receive its webhooks directly. Systems with no API are reached through scheduled exports or, for that step only, [robotic process automation](/services/robotic-process-automation).\n• **Calling the AI model.** The workflow sends the model only the text and fields the step needs, with instructions and a required output format, and gets back structured data that rules check before anything is saved.\n• **Writing back.** Results go to the system that owns the record: the CRM for contacts, the accounting system for bills, the help desk for tickets. Nothing is kept in a side spreadsheet unless you want one.\n• **Approving where your team works.** An approval can be a button in Slack or Teams, a task in your CRM or an email, so people do not have to learn another tool.',
        'App names are examples, not partnerships; how each of your systems can be reached is confirmed during discovery. For the full range of systems we connect, including CRMs, ERPs and help desks, see [business process automation services](/services/business-process-automation). For connecting AI models to your CRM, ERP and everyday tools outside a single workflow, see [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
    },

    // ========== WHEN TO AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'secondary',
      heading: 'Is This Workflow Worth Automating?',
      content: [
        'Not every workflow should be automated, and the ones that should are not always the most annoying ones. We ask these questions about each candidate in the audit, in this order. A workflow that fails the first two is better written down and simplified than automated.',
        '1. **Is the process stable?** If it changes every month, document and fix it first.\n2. **Does it run often enough?** A task done a few times a month is usually better served by a checklist.\n3. **Is every input structured?** Form fields, deal stages and dates can be handled by plain rules, with no AI.\n4. **Are inputs free text or documents?** Then an AI step reads them, and its output is checked before use.\n5. **Does any step commit money or speak for the business?** Then a person approves that step.',
        'For a broader comparison of fixed workflows and AI agents that decide their own steps, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), and for the kinds of [AI agents for business](/products/ai-agents-platforms), from those built into your software to custom ones, see our overview. For platform trade-offs in more depth, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
      figure: fig(
        'automate-decision',
        'Five questions before automating a workflow: if the process changes every month, fix and document it first; if it runs only a few times a month, keep it manual or use a checklist; if every input is structured, use a rule-based workflow; if inputs are free text or documents, add an AI step with checks; if a step commits money or speaks for the business, keep a person approving it.',
        1321
      ),
    },

    // ========== ROI ==========
    {
      type: 'text',
      eyebrow: 'ROI',
      tone: 'ink',
      heading: 'How We Estimate the Return Before You Commit',
      content: [
        'For each workflow that passes the five questions, we estimate the return by comparing what the workflow costs now with what the automated version costs to build and run:',
        '• **Monthly cost today:** runs per month × minutes per run ÷ 60 × hourly staff cost, plus the time spent fixing errors and chasing missed items.\n• **Monthly cost after:** the time people still spend on reviews and exceptions, plus platform and AI usage, plus any support fee.\n• **Payback in months:** the build cost ÷ (monthly cost today − monthly cost after).',
        'An illustration with invented numbers, not a client result: a workflow that runs 400 times a month at 6 minutes a run takes 40 hours. At $35 an hour that is $1,400 a month. If people still spend 8 hours a month on reviews and exceptions ($280) and platform and AI usage come to $120, the automated version costs $400 a month, a saving of $1,000. Payback in months is then the build cost divided by 1,000. Fewer errors also count, but only when you can measure today\'s error rate.',
        'We work through this estimate with you in the [free automation audit](/free-automation-audit). These are estimates, not promises. Before we build, we record your baseline, such as volume, handling time and error rate, so the result after launch is measured against your own numbers rather than an industry average. Our guide to [workflow automation ROI](/blog/workflow-automation-roi) walks through the full calculation.',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What AI Workflow Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one workflow can be five steps between two apps or forty steps across six apps with AI and approvals. Every proposal ties the fee to concrete deliverables: the audit, the map, the build and any ongoing support. You pay platform and AI usage costs directly to the providers, so there is no mark-up hidden in a license fee.',
        'What moves the cost:',
        '• **Workflow complexity.** Each app, step and branch adds build and test work.\n• **Number of integrations, and how they can be reached.** Modern APIs and webhooks are quicker than systems that only offer exports or need screen automation.\n• **AI model requirements.** Reading free text, extracting fields or drafting each add instructions, output checks and testing. A larger model costs more per run than a smaller one that does the job well enough.\n• **Data volume and processing.** How many items run each day, how large they are, such as long PDFs rather than short emails, and whether files need converting first. This drives platform and AI usage costs.\n• **Security and compliance requirements.** Masking personal data, self-hosting n8n on your own servers, keeping data in a region or keeping detailed audit logs all add work.\n• **Exceptions and approvals.** The more cases that need a person, the more routing, reminders and logging the workflow needs.\n• **Monitoring and maintenance.** A one-off build costs less up front than a build plus ongoing support.',
        'The quickest way to find out is the [free automation audit](/free-automation-audit), which ends with a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Us on Workflow Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A 30-minute call where we map one workflow with you, show where the time goes and give a straight answer on whether to automate it',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Pilot: one workflow',
          columns: [
            'One workflow mapped, built, tested and switched on in stages, with a person checking every output at first, and documentation',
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
            'Workflow automation consulting: process review, platform choice and a build plan your own team can follow. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house operations or IT team',
          ],
        },
      ],
    },

    // ========== WHY CHOOSE ==========
    {
      type: 'grid',
      eyebrow: 'Why Clickmasters',
      tone: 'ink',
      heading: 'Why Choose Clickmasters as Your AI Workflow Automation Agency',
      subheading:
        'Three common routes to automated workflows, compared on what decides whether a workflow is still trusted a year later. Clickmasters AI Automation is the AI automation practice of Clickmasters, founded in 2022, with 1,000+ projects delivered across the company.',
      columns: ['What matters', 'Build it yourself', 'Marketplace freelancer', 'Clickmasters'],
      items: [
        {
          title: 'Workflow architecture',
          columns: [
            'Usually built step by step in the tool, around how one person does the job',
            'Built to the brief you write; mapping the process is often out of scope',
            'Process mapped with the people who run it, with rules, AI steps, approvals and failure paths agreed before the platform is chosen',
          ],
        },
        {
          title: 'Integrations',
          columns: [
            'Limited to the connectors you know',
            'Varies with the freelancer\'s platform skills',
            'Native connectors, direct APIs, webhooks or code, chosen per step across your existing systems',
          ],
        },
        {
          title: 'AI steps',
          columns: [
            'A prompt written once, with the output used as returned',
            'Varies; output checks are added only if the brief asks for them',
            'Instructions and a required output format per step, values checked against allowed values and your records, uncertain cases sent to a person, and reviewer changes tracked if we monitor after launch',
          ],
        },
        {
          title: 'Human approval',
          columns: [
            'Often skipped, so the workflow either does everything or nothing',
            'Added if you ask for it',
            'Designed in: AI reads and drafts; people approve money, commitments and anything sent in your name',
          ],
        },
        {
          title: 'Error handling and monitoring',
          columns: [
            'Often skipped; failures are noticed late',
            'Depends on the freelancer; support after handover is often out of scope',
            'Retries without duplicates, alerts to a named owner and a log of every run, with monitoring after launch if you want it',
          ],
        },
        {
          title: 'Handover',
          columns: [
            'Knowledge sits with the person who built it',
            'Builds may sit in the freelancer\'s own accounts',
            'Built in your accounts and documented so your team or another provider can maintain it. See [why choose Clickmasters](/about/why-clickmasters)',
          ],
        },
        {
          title: 'Cost and fit',
          columns: [
            'Lowest cash cost; best for simple flows and a team that wants to learn the tool',
            'Fast to start for a single, well-defined build',
            'Costs more up front than doing it yourself and needs time from the people who run the process. Not worth it for rare or unstable workflows',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'paper',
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
            'We review the measures listed under After Launch below and adjust rules and AI instructions. Scope and terms are agreed per project',
            'Regular review and the next workflow to build',
          ],
        },
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI workflow automation project with the gate after each: discovery (workflow and owner agreed), strategy and mapping (you approve the map and rules), development (runs on test data), testing with real examples and failure cases (your team signs off), staged deployment (named owner and alerts on) and monitoring of runs, errors and AI outputs.',
        1127
      ),
    },

    // ========== RELIABILITY & RISK ==========
    {
      type: 'text',
      eyebrow: 'Reliability & risk',
      tone: 'ink',
      heading: 'Reliability, Security and AI Risk in Automated Workflows',
      content: [
        'An automated workflow acts on your behalf many times a day, often when nobody is watching. Most problems come from four places, and each has a design answer:',
        '• **Retries that create duplicates.** Platforms retry failed runs for you. Zapier\'s Autoreplay, available on paid plans once switched on, retries an errored run up to five times over roughly ten and a half hours. When storing incomplete executions is switched on (it is off by default), Make retries runs that hit rate-limit, connection or module-timeout errors up to eight times over about eight hours. That is helpful, but a retried "create" step can create a second invoice or a second contact. Our create steps look the record up by ID first, so a retry updates it rather than creating a duplicate.\n• **AI output that looks right but is not.** OpenAI\'s Structured Outputs (August 2024) and Anthropic\'s structured outputs (generally available since 4 February 2026) make a model return data in the exact shape a workflow expects. The shape being right does not make the values right, so we still check them against allowed values and existing records, and send anything uncertain to a person.\n• **Instructions hidden in the text the AI reads.** The OWASP Top 10 for LLM Applications 2026, published in August 2026, lists prompt injection first, excessive agency third and improper output handling tenth. An email that an AI step reads can contain instructions, so AI steps in our workflows read and draft but cannot send, pay, delete or change permissions on their own, and their output is never run as code or used unchecked.\n• **Access and data spread across tools.** Every connection holds credentials to one of your apps. We give each one the narrowest access it needs, keep credentials in your accounts, and send an AI model only the fields a task needs, masking or removing personal details where the task does not need them. Each tool in a workflow that handles personal data should be covered by your data protection agreements, and we confirm which apply during discovery.',
        'Cost is a risk too. AI steps and platform usage are charged per use, so a loop or a sudden rise in volume shows up on the invoice. We set usage alerts and, where the platform allows, limits on AI steps per run.',
        'Platform details above change often, so check them again before you rely on them. Formal compliance, such as GDPR or HIPAA, is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice.',
        '**Sources, checked 17 December 2026:** [Zapier task usage](https://help.zapier.com/hc/en-us/articles/8496196837261), [Zapier polling intervals](https://help.zapier.com/hc/en-us/articles/8496244568589), [Zapier Autoreplay](https://help.zapier.com/hc/en-us/articles/19220226086797), [Make credits](https://help.make.com/credits), [Make incomplete executions](https://help.make.com/incomplete-executions), [Make automatic retry of incomplete executions](https://help.make.com/automatic-retry-of-incomplete-executions), [n8n pricing](https://n8n.io/pricing/), [n8n Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md), [OpenAI Structured Outputs](https://openai.com/index/introducing-structured-outputs-in-the-api/), [Anthropic structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) and the [OWASP Top 10 for LLM Applications 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/).',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Monitoring, Support and What We Measure',
      content: [
        'A workflow that nobody watches drifts. Apps change their fields, people change how they word things, and volumes grow. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Runs and failures:** how many runs completed, how many failed and why, and whether failed items were re-run.\n• **Human review rate:** the share of items sent to a person, by reason. It should fall as rules and instructions improve, without errors rising.\n• **Reviewer changes:** how often people edit or reject what the AI produced. This is the best early signal that an AI step needs better instructions or a rule.\n• **Time from trigger to done:** how long an item takes to get through the workflow, compared with before.\n• **Usage and cost:** platform tasks, credits or executions, and AI usage per workflow, so growth in cost is noticed before the invoice.\n• **What still happens by hand:** the steps people still do around the workflow, which are often the next thing to automate.',
        'Support after launch is agreed per project. It helps to separate four kinds of work:',
        '• **Initial implementation:** discovery to deployment for the agreed workflows, including testing, documentation and handover. Scoped and priced in the proposal.\n• **Monitoring:** reviewing the measures above and responding to alerts, so failures are noticed and dealt with early.\n• **Maintenance:** fixing failures and adapting workflows when an app changes a field, a connection expires or a vendor retires an API version.\n• **New workflows:** each additional workflow is scoped on its own and goes through the same six phases, reusing the connections, logging and alerts already in place.',
        'You can take monitoring and maintenance from us, or hand everything to your team with the documentation. Platform and AI usage is billed to you directly by the providers either way.',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When to Use an Agent, a Chatbot or a Specialist Instead',
      content: [
        'We would rather say no early than build a workflow you cannot trust. Beyond workflows that fail the five questions above, we are probably not the right partner if:',
        '• **You want AI to run the business unsupervised.** We build workflows where people approve what matters. Fully autonomous agents need a different conversation; see [AI agent development services](/services/ai-agent-development).\n• **You need a large ERP or CRM implementation.** We automate around the systems you have; replacing a core platform needs a specialist implementation partner.\n• **You want a chatbot that talks with your customers.** That is a conversation rather than a workflow; see [AI chatbot development services](/services/ai-chatbots).\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **Other AI services:** [AI agents and assistants](/services/ai-agents-and-assistants), [business growth automation](/services/business-growth-automation), [data and integration services](/services/data-and-integration), [custom AI development](/services/custom-ai-development) when one step needs its own AI application, and [AI strategy consulting](/services/ai-strategy-advisory) if you are not yet sure which workflow to start with.\n• **Workflow solutions and software:** [AI workflow automation](/solutions/ai-workflow-automation), [workflow automation with n8n](/platforms/n8n-automation-services), [workflow automation with Zapier](/platforms/zapier-automation-services), [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) and [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation).\n• **Common workflows by topic:** [CRM workflow automation](/solutions/crm-automation), [marketing automation](/solutions/marketing-automation), [AI CRM software](/products/ai-sales-crm/ai-crm-software), [AI finance and accounting automation](/products/ai-finance-accounting) and [AI agents](/solutions/ai-agents).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [law firms](/industries/ai-automation-for-law-firms), [SaaS](/industries/ai-automation-for-saas) and [professional services](/industries/ai-automation-for-professional-services).\n• **Guides:** [how to calculate workflow automation ROI](/blog/workflow-automation-roi), the [AI implementation roadmap](/blog/ai-implementation-roadmap), [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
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
            'Discovery, a written map of the workflow, the build across your apps, AI steps with output checks, approval points, failure handling, testing with real examples, and documentation and handover in accounts you own. Monitoring and maintenance after launch are optional and agreed per project.',
        },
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
          title: 'How do you stop AI steps from making mistakes?',
          description:
            'We limit what AI is used for: reading, classifying, extracting and drafting, not calculating prices or approving anything. Every AI output is checked against formats and allowed values before the workflow uses it. Uncertain results go to a person. Drafts that reach customers are reviewed first. After launch, we track how often reviewers change the AI\'s output and improve instructions or replace the step with a rule.',
        },
        {
          title: 'Is our data safe in automated workflows?',
          description:
            'We design with privacy in mind: narrow access for each connection, credentials kept in your accounts, personal details masked before AI steps where the task does not need them, and a log of every run. Whether an AI provider uses your data for training depends on the provider and your plan or settings, which we confirm during discovery. Formal compliance is confirmed for your project.',
        },
        {
          title: 'How much do AI workflow automation services cost?',
          description:
            'We do not publish fixed prices, because a five-step workflow between two apps and a forty-step one with AI and approvals are very different jobs. The fee is tied to deliverables in a scoped proposal after the free audit. Platform and AI usage fees are paid by you, directly to the providers.',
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
        'Book a free 30-minute automation audit. We map one workflow with you and cover how it runs today, which steps are worth automating, the integrations involved, the approach and platform we would use, and what drives the cost. If there is a fit, you get a scoped proposal. If the workflow is not worth automating, we will tell you.',
      cta: {
        text: 'Book a Free Workflow Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
