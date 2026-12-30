// content/services/business-process-automation.ts
// Service page: /services/business-process-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "business process automation services" (the done-for-you service). The bare term
// "business process automation" is declared by /solutions/business-process-automation, and "business process
// automation software" by the product page. Link to them; do not target them.
// See content/seo-content/business-process-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/business-process-automation-seo/. Diagrams: scripts/content-images/pages/business-process-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Platform and regulatory facts are dated and sourced in file 06; re-check them before relying on them.
// Revised 12 Dec 2026 (research-round-2 and fact-check-round-2 files in the package): added the service-inclusions
// cards, the process table by department, the AI row, systems we connect, reliability and security, ROI and three
// FAQs. Named systems are examples already used on other Clickmasters pages, never partnerships.
// Second pass 17 Dec 2026: content/seo-audits/business-process-automation/ (tables rendered once, process and
// phase gates merged, reliability/controls de-duplicated, cost types, ROI wording, audit CTA, fact fixes).
import { ServiceContent } from '../type';

const IMG = '/images/services/business-process-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const businessProcessAutomation: ServiceContent = {
  slug: 'business-process-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.jpg`,
  ogImageAlt: 'Business Process Automation Services from Clickmasters AI Automation: processes mapped, fixed and automated across teams and systems, with approvals and exception handling.',
  schema: { serviceType: 'Business process automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-30',
  singleTables: true,
  leadOffer: 'process automation audit',
  conversion: {
    "formIntro": "No pitch. A free 30-minute call to walk through one process: who starts it, who approves it, which systems it touches and where it stalls.",
    "messagePlaceholder": "Which process? e.g. purchase approvals, employee onboarding (optional)",
    "barNote": "Free 30-minute audit of one process",
    "barText": "Assess a Process"
  },
  title: 'Business Process Automation Services | Clickmasters',
  metaDescription:
    'Business process automation services from Clickmasters: we map, fix and automate processes across teams and systems, with approvals and exceptions.',
  keywords:
    'business process automation services, business process automation company, business process automation consulting, business process automation solutions, end-to-end process automation, approval workflow automation, purchase-to-payment automation, order-to-cash automation, employee onboarding automation, BPA services, business process automation with AI',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Business Process Automation Services Across Teams and Systems',
      subheading:
        'Business process automation services take a whole process, such as purchase-to-payment, order-to-cash or employee onboarding, and run it end to end across the people and systems involved: requests, checks, approvals, updates in each system, exceptions and the record of what happened. Clickmasters maps the process with the people who run it, fixes it, then automates it in tools you own.',
      stats: [
        { label: 'PROCESSES', value: 'Purchasing, orders, onboarding, approvals, month-end' },
        { label: 'CONTROL', value: 'Approval rules and an audit trail built in' },
        { label: 'EXCEPTIONS', value: 'Unusual cases routed to a named person' },
        { label: 'START', value: 'A free 30-minute audit of one process' },
      ],
      ctas: [
        { text: 'Assess a Process for Automation', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-purchase-to-payment-for-a-growing-company' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Business Process Automation Services at a Glance',
      content: [
        '• **What we do:** end-to-end process automation. We map a process that crosses teams, fix the steps that should not exist, then automate the rest from request to record. These are business process automation solutions built in your own tools, not a software license.\n• **Typical processes:** purchase-to-payment, order-to-cash, employee and client onboarding, approvals and requests, and month-end tasks.\n• **How it runs:** on platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), connected to your CRM, accounting, HR and operations systems, with AI steps where inputs are documents or free text.\n• **Who decides:** rules handle the routine path; approvals and exceptions go to named people, and every step is logged.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Business Process Automation Services Cover',
      content: [
        'A business process is the whole journey from a trigger to an outcome, usually across several teams: a purchase request becomes an approved order, a received invoice and a payment; a signed client becomes an account, a project and a first invoice. Each process has an owner, rules, approvals, exceptions and records. Most of the delay is not in any single task but in the handoffs between people and systems: waiting in an inbox, re-keying data, chasing an approval, finding out who has the latest version.',
        'Business process automation (BPA) takes over those handoffs. A process automated through our BPA services has six parts:',
        '• **Trigger:** a form, an email, a new record or a schedule starts the process with the information it needs.\n• **Checks:** required fields, duplicates, budgets and policy rules are checked before anyone is asked to act.\n• **Approvals:** requests go to the right approver by amount, team or type, with reminders and escalation, and the requester cannot approve their own request.\n• **Actions in your systems:** records are created and updated in the CRM, accounting, HR or operations tools without re-keying.\n• **Exceptions:** anything that does not fit the rules goes to a named person with the context to decide, instead of failing quietly.\n• **Record:** every step, decision and approver is logged, so you can see where each case is and prove what happened.',
        'BPA is broader than a single workflow and different from screen-level bots. For the general idea, see [business process automation](/solutions/business-process-automation). For the software side, see [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software). If a single multi-step flow between apps is all you need, [AI workflow automation](/services/ai-workflow-automation) is a better fit, and where a system has no API, [robotic process automation](/services/robotic-process-automation) can operate its screens.',
      ],
      figure: fig(
        'process-anatomy',
        'Anatomy of an automated business process: a trigger starts the case, checks validate data and policy, approvals are routed by rule with the requester unable to approve their own request, actions update the CRM, accounting, HR and operations systems, exceptions go to a named person with context, and every step is recorded in an audit trail.',
        1117,
        'The six parts of every business process we automate. Rules run the routine path; people handle approvals and exceptions.'
      ),
    },

    // ========== WHAT THE SERVICE INCLUDES ==========
    {
      type: 'features',
      eyebrow: 'What the service includes',
      tone: 'secondary',
      heading: 'What Our Business Process Automation Services Include',
      subheading:
        'Eight pieces of work. The final scope depends on your process and is agreed in the proposal: a small project may need only some of them, and a process that crosses several teams usually needs most of them.',
      items: [
        {
          title: 'Process Discovery and Assessment',
          description:
            'Interviews and walkthroughs with the people who run the process, a map of how it works today, where cases wait, and a baseline of volumes, handling time and errors.',
          icon: 'Target',
          link: '/products/general-ai-automation/ai-process-optimization',
        },
        {
          title: 'Process Redesign',
          description:
            'Duplicate approvals, re-keyed data and steps nobody can explain are removed before anything is built, and the rules, limits and owner are agreed in writing.',
          icon: 'Layers',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'End-to-End Workflow Automation',
          description:
            'Triggers, checks, task order, approvals, handoffs and reminders built as one process, often from several connected workflows.',
          icon: 'GitBranch',
          link: '/services/ai-workflow-automation',
        },
        {
          title: 'System Integration',
          description:
            'API connections, data sync and custom connectors, with one system agreed as the owner of each record so the systems do not overwrite each other.',
          icon: 'Plug',
          link: '/services/data-and-integration',
        },
        {
          title: 'RPA for Legacy Systems',
          description:
            'Software bots for steps in older systems that have no API or export, used for that step only, with the rest of the process on integrations.',
          icon: 'Bot',
          link: '/services/robotic-process-automation',
        },
        {
          title: 'AI Document Processing and AI Steps',
          description:
            'AI reads invoices, forms, contracts and emails, classifies requests and drafts replies. Its output is checked against your records, and uncertain cases go to a person.',
          icon: 'Brain',
          link: '/solutions/document-automation',
        },
        {
          title: 'Monitoring and Ongoing Support',
          description:
            'Logs, alerts, retries and an exception queue, plus reports on cycle time and stuck cases, and rule changes agreed with the process owner.',
          icon: 'BarChart3',
          link: '/services/ai-reporting-automation',
        },
        {
          title: 'Testing, Documentation and Handover',
          description:
            'Each build is tested on real past cases before launch, with a process map, rules, a run guide and training for the people who run it, so your team can operate or change it after handover. See [how we work on every project](/about/our-process).',
          icon: 'BookOpen',
        },
      ],
    },

    // ========== PROCESSES WE AUTOMATE ==========
    {
      type: 'grid',
      eyebrow: 'Processes we automate',
      tone: 'ink',
      heading: 'Business Processes We Automate, Step by Step',
      subheading: 'Eight starting points by department: the problem, what starts the process, what runs automatically and where a person decides. Each is mapped with the people who run it and scoped to your systems and approval rules. Named systems are examples, not vendor partnerships, and each result describes what the process is designed to do, not a client outcome.',
      columns: ['Process', 'The problem today', 'Trigger and systems', 'What runs automatically', 'Where a person decides, and the result'],
      items: [
        {
          title: 'Finance: [purchase-to-payment](/solutions/invoice-automation)',
          columns: [
            'Purchases requested by email, approvals that depend on who replies, invoices keyed in by hand, and duplicates found after payment',
            'A purchase request form. Accounting software such as Xero, QuickBooks Online, NetSuite or Business Central, plus email and document storage',
            'Budget and supplier checks, [supplier quote comparison](/blog/ai-supplier-quote-comparison-automation), routing by amount, purchase orders, invoice reading, [three-way matching](/blog/ai-three-way-invoice-matching) and invoice approval reminders',
            'Approving spend above a limit, resolving mismatches and possible duplicates, and releasing the payment run. Result: matched invoices reach the payment run without re-keying, with every approval on record',
          ],
        },
        {
          title: 'Finance: month-end and [reporting](/services/ai-reporting-automation)',
          columns: [
            'Figures collected by hand from several systems, close checklists kept in spreadsheets, and missing items chased by email',
            'A date in the close calendar. Accounting software, bank feeds, spreadsheets and BI or reporting tools',
            'Collecting figures, reconciliation checklists, chasing missing items, building the standard reports',
            'Signing off adjustments and journals, explaining variances. Result: the close starts from complete data, and finance reviews figures rather than collecting them. See [month-end close process automation](/blog/month-end-close-process-automation) for the full sequence',
          ],
        },
        {
          title: 'Sales and customer operations: [lead-to-client handoff](/solutions/crm-automation)',
          columns: [
            'A won deal is typed again into project and accounting tools, and the kickoff waits until someone notices',
            'A new lead, then a deal marked won, in a CRM such as HubSpot, Salesforce, Pipedrive or Zoho, plus e-signature, project and accounting tools',
            'Lead routing and quote approvals, then the won deal creates the account, project, first invoice and kickoff booking. See [customer onboarding automation](/blog/customer-onboarding-automation)',
            'Approving discounts and non-standard terms, assigning the account owner where rules do not fit. Result: every new client gets the same setup, with nothing typed twice',
          ],
        },
        {
          title: 'Sales and customer operations: order-to-cash',
          columns: [
            'Orders entered again into accounting, invoices sent late, and overdue accounts noticed only at month-end',
            'An order in an online store such as Shopify, or in a CRM, plus accounting, stock and shipping tools',
            'Orders checked and entered, [customer order changes](/blog/sales-order-change-management-automation) checked against fulfillment status, stock reserved, invoices raised, payment reminders, overdue accounts flagged',
            'Credit holds, disputed invoices and write-offs. Result: invoices go out when orders ship, and overdue accounts are flagged as they fall due',
          ],
        },
        {
          title: 'HR: [employee onboarding and offboarding](/products/ai-hr-recruitment/ai-hr-automation)',
          columns: [
            'New starters wait for accounts and equipment, and leavers keep access after their last day',
            'A signed offer or a leaving date in an HR system such as BambooHR or Personio, plus Google Workspace or Microsoft 365, payroll and IT tools',
            'Contract and document collection, account and equipment requests, training tasks, access removed on the leaving date. See [employee lifecycle automation](/blog/employee-lifecycle-automation)',
            'Hiring decisions, exceptions to access rules and anything that affects pay. Result: every starter gets the same setup, and access ends on time',
          ],
        },
        {
          title: 'Operations and procurement: requests and approvals',
          columns: [
            'Requests sit in inboxes and chat threads, and nobody can see who is holding them up',
            'A request form, an email, or a message in Slack or Microsoft Teams, plus accounting and supplier records',
            'Automated approval workflows for [purchase requisitions](/blog/purchase-requisition-approval-workflow), [customer record changes](/blog/customer-master-data-change-automation), [fixed asset transfers and disposals](/blog/fixed-asset-management-automation) and other change requests, [supplier onboarding](/blog/vendor-onboarding-automation) documents collected and checked, [vendor risk alerts](/blog/vendor-risk-monitoring-automation) routed to an owner, escalation when approvers do not respond. For on-site work, service requests become checked work orders: see [field service work order automation](/blog/field-service-work-order-automation)',
            'Approving new suppliers, spend and policy exceptions. Result: every request has a visible status and a named owner',
          ],
        },
        {
          title: 'Customer support: [case handling](/products/ai-customer-support/ai-customer-service-automation)',
          columns: [
            'Tickets are sorted by hand, order details are looked up in another system, and overdue cases are missed',
            'A new ticket in a help desk such as Zendesk, Freshdesk or Intercom, plus the CRM and order system',
            'Requests classified and routed, order details attached, status updates sent, overdue cases escalated',
            'Refunds, [complaints that need investigation](/blog/customer-complaint-management-automation) and anything outside policy. Result: agents start each case with the order details already attached. Checking how cases were handled afterwards is covered in [customer service QA automation](/blog/customer-service-qa-automation)',
          ],
        },
        {
          title: 'Document-heavy steps: [contract and form intake](/solutions/document-automation)',
          columns: [
            'Contracts and forms are read and keyed in by hand, and files are named inconsistently',
            'A document arriving by email or in storage such as SharePoint or Google Drive, and the system the data goes into',
            'Documents classified, key fields extracted by an AI step, values checked against your records, files named and stored',
            'Low-confidence readings, missing documents and contract terms that need a decision. Result: data reaches the right system already checked, and files are stored where they can be found',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'paper',
      heading: 'Example: Purchase-to-Payment for a Growing Company',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      example: {
        "label": "Illustrative example",
        "situation": "A company with fifty staff across two sites, where purchases are requested by email and supplier invoices arrive in a shared inbox.",
        "challenge": "Approval goes to whoever replies first, finance keys every invoice and chases managers, and duplicates are found after they are paid.",
        "approach": "One purchase-to-payment process: a request form, budget and supplier checks, approval by amount, purchase orders, AI-assisted invoice matching and an exception queue.",
        "systems": [
          "Request form",
          "Accounting or ERP system",
          "Approved supplier list",
          "Budgets by cost center",
          "Shared invoice inbox",
          "AI document reading",
          "Exception queue"
        ],
        "checks": [
          "Budget and approved-supplier checks before anyone approves",
          "Nobody can approve their own request",
          "Approval limits set by you, with reminders and escalation",
          "Invoices matched to the purchase order and goods received note",
          "Possible duplicates and price differences held before payment",
          "Every step, approver and document kept with the transaction"
        ],
        "benefits": [
          "One route for every purchase instead of email threads",
          "Finance works on exceptions rather than keying and chasing",
          "Duplicates and price differences are caught before payment, not after",
          "A complete record for month-end and audits"
        ],
        "oversight": [
          "Finance approves every payment run",
          "Exceptions go to a named accounts payable clerk with both documents side by side",
          "AI reads invoices; rules and people decide what is paid",
          "Approval limits and the supplier list stay the business’s decisions and need upkeep"
        ]
      },
      visuals: [
        {
          "kind": "before-after",
          "title": "Purchase-to-payment, before and after the process is automated",
          "before": {
            "title": "Today: email and keying",
            "items": [
              "A purchase is requested by email",
              "Whoever replies first approves it",
              "The invoice lands in a shared inbox",
              "Finance keys it and chases the manager",
              "A duplicate is found after it is paid"
            ]
          },
          "after": {
            "title": "One process, end to end",
            "items": [
              "The request is raised through one form",
              "Budget and supplier are checked automatically",
              "It routes by amount, and nobody approves their own request",
              "The invoice is read and matched to the order and goods received",
              "Exceptions are held for the clerk; matched invoices join the payment run"
            ]
          },
          "note": "Illustrative comparison drawn from the example above. It shows how the process changes, not measured results."
        },
        {
          "kind": "run-log",
          "title": "Process trace: one purchase request",
          "meta": [
            "Request PR-2207 (synthetic)",
            "Laptops for a new team, $6,800",
            "Finance approval above $5,000 in this demo"
          ],
          "steps": [
            {
              "label": "Request raised",
              "actor": "Requester",
              "detail": "Supplier, amount, cost center and reason captured in the form.",
              "status": "done"
            },
            {
              "label": "Budget and supplier check",
              "actor": "Rules",
              "detail": "Within the IT cost center budget; the supplier is on the approved list.",
              "status": "done"
            },
            {
              "label": "Budget holder approval",
              "actor": "Person",
              "detail": "Approved by the IT manager, who did not raise the request.",
              "status": "done"
            },
            {
              "label": "Finance approval",
              "actor": "Person",
              "detail": "Needed because the amount is above the limit set for this demo.",
              "status": "done"
            },
            {
              "label": "Purchase order",
              "actor": "System",
              "detail": "Order created in the accounting system and sent to the supplier.",
              "status": "done"
            },
            {
              "label": "Invoice match",
              "actor": "AI + rules",
              "detail": "Invoice read and matched to the order: the total is $120 above it, so it is held.",
              "status": "review"
            },
            {
              "label": "Resolve the exception",
              "actor": "Person",
              "detail": "Accounts payable clerk sees the order and invoice side by side and contacts the supplier.",
              "status": "waiting"
            },
            {
              "label": "Payment run",
              "actor": "Finance",
              "detail": "Waits until the exception is resolved and finance approves the run.",
              "status": "skipped"
            }
          ],
          "note": "Synthetic data for demonstration: the request, amounts and approval limit are invented. Your own limits are set by you."
        }
      ],
      content: [
        'This example is an illustration, not a client case. Take a company with fifty staff across two sites. Purchases are requested by email, approved by whoever replies first, and invoices arrive in a shared inbox. Finance keys each invoice into the accounting system, chases managers for approval and finds out about duplicates after they are paid.',
        '1. **Request:** staff raise a purchase through one form, which captures supplier, amount, cost center and reason.\n2. **Check:** the request is checked against the budget for that cost center and the approved supplier list. Missing details go back to the requester.\n3. **Approve:** requests route by amount, to the budget holder or to finance as well above a limit you set. Nobody can approve their own request, and reminders and escalation stop requests sitting in an inbox.\n4. **Order:** the approved request creates the purchase order in the accounting system and sends it to the supplier.\n5. **Match:** when the invoice arrives, an AI step reads supplier, amounts and order number, and the workflow matches it to the purchase order and the goods received note.\n6. **Handle exceptions:** a price difference, a missing order or a possible duplicate goes to the accounts payable clerk with both documents side by side. Matched invoices go straight to the payment run.\n7. **Pay and record:** finance approves the payment run, and every step, approver and document is kept with the transaction.',
        'Finance now works on the exceptions rather than on keying and chasing. The same pattern applies to [invoice automation](/solutions/invoice-automation) on its own, to [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), and to processes in [finance and accounting](/industries/ai-automation-for-finance-accounting) and [professional services](/industries/ai-automation-for-professional-services) firms.',
      ],
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'secondary',
      heading: 'Which Steps Should Rules, AI or People Handle?',
      subheading:
        'Most of a business process is rules. AI helps where inputs are unstructured, and people stay responsible for decisions that commit money or affect someone.',
      columns: ['Step in the process', 'Best handled by', 'Why'],
      items: [
        {
          title: 'Routing, reminders and status updates',
          columns: ['Rules', 'The same case should take the same path every time'],
        },
        {
          title: 'Checking budgets, limits and required fields',
          columns: ['Rules', 'Policies must be applied exactly and explainably'],
        },
        {
          title: 'Reading invoices, emails and forms',
          columns: ['AI with checks', 'Inputs vary in layout and wording. Extracted values are checked against your records before use'],
        },
        {
          title: 'Spotting possible duplicates or odd requests',
          columns: ['Rules first, AI to flag', 'Rules catch exact matches; AI can flag near-matches for a person to look at'],
        },
        {
          title: 'Approving spend, hires or exceptions',
          columns: ['A person', 'Commitments of money and decisions about people need an accountable approver'],
        },
        {
          title: 'Changing the process itself',
          columns: ['The process owner', 'Rules change through an agreed owner, not by whoever edits the automation'],
        },
      ],
    },

    // ========== BPA VS WORKFLOW VS RPA ==========
    {
      type: 'grid',
      eyebrow: 'BPA, workflow, RPA or AI',
      tone: 'ink',
      heading: 'Where Business Process Automation Fits Next to Workflow Automation, RPA and AI',
      subheading: 'Most projects use more than one of these. Business process automation designs the whole process; workflows and integrations run its steps, RPA reaches systems with no API, and AI handles the steps that need reading. Rules stay the default, and AI is added only where a rule cannot do the job.',
      columns: ['Approach', 'What it covers', 'Use it when'],
      items: [
        {
          title: 'Business process automation',
          columns: [
            'A whole process across teams and systems, with owners, approvals, exceptions and records',
            'Work crosses departments and the delay is in handoffs, approvals and re-keying. Our guide to [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) builds one process all three ways',
          ],
        },
        {
          title: '[Workflow automation](/services/ai-workflow-automation)',
          columns: [
            'One multi-step flow between apps, such as inquiry to quote or form to CRM, often called business workflow automation',
            'A single repeated sequence, owned by one team, needs to run without copying and pasting',
          ],
        },
        {
          title: '[Robotic process automation](/services/robotic-process-automation)',
          columns: [
            'Software bots that use a system\'s screens the way a person would',
            'A step depends on a system with no API or export. Usually one part of a larger process',
          ],
        },
        {
          title: '[System integration](/services/data-and-integration)',
          columns: [
            'APIs, webhooks and data sync that keep records consistent between systems',
            'The process keeps breaking because systems disagree about customers, products or numbers',
          ],
        },
        {
          title: 'AI-assisted automation',
          columns: [
            'AI steps inside the process that read documents and messages, classify requests or draft replies',
            'Inputs are unstructured or vary in layout and wording. Rules check the output, and a person approves what matters',
          ],
        },
        {
          title: '[Custom AI agents](/services/ai-agent-development)',
          columns: [
            'Software that chooses its own next step towards a goal, within the permissions it is given',
            'The path varies case by case and cannot be written as rules. Usually one step in a process, with approvals around it. Our overview of [AI agents for business](/products/ai-agents-platforms) covers the kinds of agent',
          ],
        },
      ],
    },

    // ========== SYSTEMS WE CONNECT ==========
    {
      type: 'grid',
      eyebrow: 'Systems we connect',
      tone: 'paper',
      heading: 'Business Systems and Platforms We Integrate',
      subheading:
        'Business process integration means the process runs across the tools you already have. For each system we use, in this order of preference, a native connector, its API or webhooks, a scheduled export, a small custom integration, and RPA only for a step with no other way in. Named systems are examples, not a complete list and not vendor partnerships; we confirm how each can be reached during discovery.',
      columns: ['Type of system', 'Examples', 'How we usually connect'],
      items: [
        {
          title: 'Automation platforms',
          columns: [
            '[Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services)',
            'The process runs here, in an account you own. The choice depends on volume, steps per run and where data may be processed',
          ],
        },
        {
          title: 'CRM',
          columns: [
            '[HubSpot](/platforms/hubspot-automation-services), Salesforce, Pipedrive, Zoho and [GoHighLevel](/platforms/gohighlevel-automation-services)',
            'Native connectors where they cover the step, otherwise the CRM\'s API',
          ],
        },
        {
          title: 'Accounting and ERP',
          columns: [
            'Xero, QuickBooks Online, NetSuite and Microsoft Dynamics 365 Business Central',
            'APIs, with the accounting system or ERP kept as the owner of invoices, payments and stock. See [CRM and ERP integration](/blog/crm-erp-integration)',
          ],
        },
        {
          title: 'HR, help desk and commerce',
          columns: [
            'BambooHR and Personio; Zendesk, Freshdesk and Intercom; Shopify',
            'Native connectors or APIs. HR data is limited to the fields each step needs',
          ],
        },
        {
          title: 'Documents and collaboration',
          columns: [
            'Google Workspace, Microsoft 365, SharePoint, Slack, Microsoft Teams and email',
            'Connectors for files, approvals in chat, and notifications to named people',
          ],
        },
        {
          title: 'Databases and in-house systems',
          columns: [
            'SQL databases, [Airtable](/platforms/airtable-automation-services) and internal tools with an API',
            'Custom API calls, webhooks or a small piece of code where no connector exists',
          ],
        },
        {
          title: 'Legacy systems with no API',
          columns: [
            'Older desktop or web applications',
            'Scheduled exports where they exist, otherwise [robotic process automation](/services/robotic-process-automation) for that step',
          ],
        },
      ],
    },

    // ========== SHOULD YOU AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'secondary',
      heading: 'Is This Process Ready to Automate?',
      content: [
        'Automating a confused process makes the confusion faster. We ask these questions about each process in the audit, in this order. The first two often matter more than the technology.',
        '1. **Does the process have an owner?** If not, agree one before anything is built.\n2. **Does every team run it the same way?** If not, agree one version and map it.\n3. **Does it run often enough?** A process that runs only a few times a month is usually better kept manual, with a checklist.\n4. **Can each system be reached?** A step in a system with no API needs a planned integration, an export or RPA.\n5. **Does a step commit money or affect a person?** Then a named approver stays in the process.',
        'Process improvement comes first, and it is part of the work, not a separate project. Where a process needs redesign before it can be automated, see [AI process optimization](/products/general-ai-automation/ai-process-optimization). For a comparison of the platforms, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make). If you want to try a first process yourself, our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) walks one example through every step.',
      ],
      figure: fig(
        'process-decision',
        'Five questions before automating a business process: if nobody owns it, agree an owner first; if each team runs it differently, agree one version and map it; if it runs only a few times a month, keep it manual with a checklist; if a step depends on a system with no API, plan an integration or RPA for that step; and if a step commits money or affects a person, keep a named approver in the process.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'ink',
      heading: 'Our Business Process Automation Implementation, From Process Map to Pilot and Go-Live',
      subheading:
        'Nothing moves to the next phase until its gate is met. Two gates matter most when a process crosses teams: one agreed owner before anything is built, and a pilot in which real cases run through the new process alongside the manual one before the old way is switched off. Timelines depend on the teams, systems and access involved, so they are set in your proposal.',
      columns: ['Phase', 'What we do', 'What you provide or approve (the gate)', 'What you receive'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'Talk to the people who run the process, list its steps, systems, approvers and exceptions, check how each system can be reached, and record a baseline. Every project follows the same six phases; see [our development process](/about/our-process)',
            'Time with the people who run the process and read access to sample cases. You agree the process to automate first and its owner',
            'A current-state summary, the baseline, a list of systems with how each can be reached, and a plain go or no-go on automating the process',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'Map the current process, remove steps that should not exist, choose the platform, and design the rules, approval limits, exceptions and records for the new one',
            'Decisions on rules and approvers. You approve the map, rules and approvers in writing',
            'The future-state process map, the rules and approval matrix, and the automation architecture',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'Build the triggers, checks, approvals, system updates, AI steps, exception queue and logging in your accounts',
            'Access to each system through accounts with only the permissions the process needs',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing and pilot',
          columns: [
            'Real cases run through the new process alongside the manual one, including the awkward ones: missing data, rejected approvals, duplicates and system outages',
            'Real cases and the people to check them. The process owner signs off',
            'Test results and a list of fixes made',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switch on in stages, by team, site or case type, and hand over documentation, training and access',
            'A named owner on your side who receives the alerts',
            'Documentation, a runbook for common failures, training for the people who run the process, and full access',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'Watch cycle time, exceptions and stuck cases, and adjust rules with the owner. Scope and terms are agreed per project',
            'Rule changes approved by the owner',
            'Regular reviews and a recommendation for the next process to automate',
          ],
        },
      ],
    },

    // ========== RELIABILITY & SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Reliability & security',
      tone: 'paper',
      heading: 'Reliability, Security and Human Oversight',
      content: [
        'A business process runs every day, often unattended, across systems that change and go down. Most of the engineering is about what happens when something goes wrong. These are the practices we build in:',
        '• **Least-privilege access.** Each connection uses an account with only the permissions its steps need, created in your systems, so access can be reviewed or revoked without breaking anything else. Credentials stay in your automation platform\'s credential store, not in documents or messages.\n• **Data validation.** Required fields, formats and allowed values are checked when a case enters, so bad data is stopped at the door rather than three systems later.\n• **Duplicate prevention.** Before creating a record, the process looks for an existing one using a stable ID, so a retried step or a resent email does not create a second invoice or account.\n• **Rate limits and retries.** Calls to each system are paced within its limits. A failed call is retried after a pause, and if it keeps failing the case moves to the exception queue instead of being lost.\n• **Failure alerts and exception queues.** A failed run or a case stuck past its deadline alerts a named person, with the case and the error attached.\n• **Audit logs.** Every step, decision, approver and change records who or what did it and when.\n• **Data retention and sensitive data.** Logs and copies keep only the fields they need, for as long as you decide. Payment details, health data and personal documents are kept out of logs and notifications.\n• **Human approval and AI checks.** An AI step can misread a document or be steered by instructions hidden in it. Its output is checked against purchase orders, supplier records and allowed values before use, it cannot approve or pay anything, and uncertain cases and consequential actions wait for a named person.',
        'Security is shared: the platforms and systems you use carry their own controls and terms, and we design the process to fit them. If your auditors or clients set specific security requirements, tell us during discovery and we will say plainly whether we can meet them.',
      ],
    },

    // ========== CONTROLS & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Controls & compliance',
      tone: 'secondary',
      heading: 'Financial Controls and Compliance in Automated Processes',
      content: [
        'An automated process acts on money, records and people many times a day. Controls that were informal when people did the work have to be written into the automation. These are the ones we design in from the start; how AI steps are checked is covered under reliability above:',
        '• **Segregation of duties.** The US Government Accountability Office\'s Green Book (2025 edition), which adapts the COSO internal control principles for government, says incompatible duties should be segregated and, where that is not practical, management should design alternative control activities. In an automated process, the person who requests a payment cannot approve it, approval limits apply every time, and rule changes need the process owner.\n• **Matching before paying.** Three-way matching compares the invoice price with the purchase order and the invoice quantity with what was received, as Microsoft\'s Dynamics 365 documentation describes it. Automation runs the match on every invoice and sends mismatches to a person, instead of relying on someone noticing.\n• **Decisions about people.** Under EU GDPR Article 22, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects. Exceptions apply, for example where the decision is necessary for a contract or based on explicit consent, and then the organization must provide safeguards, including at least the right to obtain human intervention, to express a view and to contest the decision. In the UK, the Data (Use and Access) Act 2025 replaced Article 22 with Articles 22A to 22D, fully in force from 5 February 2026. In hiring, credit and similar processes we build, a person makes the decision.',
        'Some regulatory dates change how finance processes must run:',
        '• **E-invoicing.** Belgium made structured e-invoices, sent over the Peppol network, mandatory for B2B invoices between Belgian VAT-registered businesses from 1 January 2026. Poland\'s KSeF system became mandatory for receiving invoices from 1 February 2026, with issuing phased in from February 2026 to January 2027 by company size. In France, all VAT-registered businesses must be able to receive domestic B2B e-invoices through an approved platform (plateforme agréée) from 1 September 2026; large and mid-size companies must also issue them from that date, and smaller firms from 1 September 2027. Purchase-to-payment and order-to-cash automation in these countries has to read and send the required formats.\n• **Payment terms.** The EU Late Payment Directive (2011/7/EU) limits business-to-business payment terms to 60 days unless expressly agreed and not grossly unfair, and public authorities to 30 days in most cases. A proposed regulation to tighten this stalled amid opposition from a sizeable number of Member States, and on 4 November 2026 the European Commission listed it for withdrawal in its 2027 work programme. In the UK, statutory interest on late business-to-business payments is 8% above the Bank of England base rate. Payment-run automation can flag invoices approaching their terms.',
        'Regulatory details above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal, tax or accounting advice.',
        '**Sources, checked 17 December 2026:** [GAO Green Book (GAO-25-107721), paragraph 10.21](https://www.gao.gov/assets/gao-25-107721.pdf), [Microsoft: accounts payable invoice matching](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching), [GDPR Article 22](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted), [UK Data (Use and Access) Act 2025, section 80](https://www.legislation.gov.uk/ukpga/2025/18/section/80) and its [commencement regulations](https://www.legislation.gov.uk/uksi/2026/82/regulation/2), [European Commission: eInvoicing in Belgium](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium), [France e-invoicing (impots.gouv.fr)](https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiche-1_que-va-t-il-se-passer-pour-mon-entreprise.pdf), [Poland KSeF](https://ksef.podatki.gov.pl/wyjasnienia/krajowy-system-e-faktur-wystartowal/) and its [implementation stages](https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/), [Late Payment Directive 2011/7/EU, Article 3](https://www.legislation.gov.uk/eudr/2011/7/article/3/adopted) and [Article 4](https://www.legislation.gov.uk/eudr/2011/7/article/4/adopted), [European Commission work programme 2027, annexes](https://commission.europa.eu/document/download/9ad0afe2-f9a8-46e9-bd3b-74c2de496c48_en?filename=COM_2026_710_1_annexe_EN.pdf) and [UK late payment interest](https://www.gov.uk/late-commercial-payments-interest-debt-recovery/charging-interest-commercial-debt).',
      ],
    },

    // ========== ROI ==========
    {
      type: 'text',
      eyebrow: 'ROI',
      tone: 'ink',
      heading: 'How We Measure Business Process Automation ROI',
      content: [
        'Return is measured against a baseline taken in discovery, before anything is built. Without the "before" numbers, nobody can say later whether the automation paid for itself. We record:',
        '• **Processing time:** from trigger to outcome, per case.\n• **Manual handling time:** the minutes people actually spend on each case, including chasing and re-keying.\n• **Cost per case:** handling time at a fully loaded hourly cost, plus platform and AI usage.\n• **Error and rework rate:** cases with wrong data, and cases sent back for more information.\n• **Approval cycle time:** how long cases wait for each approver.\n• **Exception and completion rates:** the share of cases that leave the routine path, and the share that finish without help.\n• **Running and maintenance costs:** platform fees, AI usage, and the hours spent reviewing exceptions and keeping the automation working.',
        'The calculation: first-year ROI is the first year\'s net benefit minus the build cost, divided by the build cost, where net benefit is the value of the time saved after platform, AI and maintenance costs. Payback in months is the build cost divided by the net monthly benefit. An illustration, with every number an assumption rather than a quote or a client result: a process handles 300 cases a month at 12 minutes each, which is 60 hours. After automation, people spend an average of 3 minutes per case, mostly on exceptions, which is 15 hours. At an assumed fully loaded cost of $45 an hour, the 45 hours saved are worth $2,025 a month. Take off an assumed $400 a month for platform fees, AI usage and maintenance, and the net benefit is $1,625 a month. With an assumed build cost of $12,000, payback is about 7.4 months. Over the first year the net benefit is $19,500, so first-year ROI is ($19,500 − $12,000) ÷ $12,000, about 63%.',
        'Two cautions. Hours saved are only money saved if they let you avoid a hire, overtime or outside costs; otherwise report them as capacity. And run the same sum with half the expected saving: if the case still holds, it is solid. For the full method, including AI token costs and review time, see [how to calculate automation ROI](/blog/workflow-automation-roi). We do not promise a percentage improvement, because it depends entirely on the process.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: How to Tell If an Automated Process Is Working',
      content: [
        'Teams reorganize, approval limits change, new suppliers and systems appear. These are the measures we review after launch, because each one points to a specific fix:',
        '• **Cycle time:** how long a case takes from trigger to outcome, and which step it waits in longest.\n• **Exception rate:** the share of cases that leave the routine path, and why. A rising rate usually means a rule or a source system changed.\n• **Stuck cases:** cases waiting past their deadline, and on whom.\n• **Rework:** cases sent back for missing or wrong information. Each cause is usually a form field or a check to add.\n• **Approval time:** how long approvers take, and whether limits or delegates need changing.\n• **Work outside the process:** requests that still arrive by email or chat and bypass the automation.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. You can keep us on to maintain and extend your processes, or take full ownership after handover, using the documentation we leave. Either way, the automations, rules and records belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'secondary',
      heading: 'Three Business Process Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons automated processes get worked around, or stop being trusted.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating the process as it is',
          columns: [
            'Unnecessary steps and duplicate approvals now run faster, and people build workarounds around the gaps',
            'Map the process with the people who run it and remove steps before automating the rest',
          ],
        },
        {
          title: 'Designing only the happy path',
          columns: [
            'The first missing field or rejected approval stops the case, and nobody notices for days',
            'Design the exceptions first: who gets them, with what context, and by when',
          ],
        },
        {
          title: 'No process owner',
          columns: [
            'Rules drift as different people edit the automation, and nobody can say how the process should work',
            'Name one owner who approves rule changes, with alerts and a monthly review',
          ],
        },
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Business Process Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one process can be a single team\'s approval flow or a purchase-to-payment process across three departments and four systems. Every proposal ties the fee to concrete deliverables, such as the process map, the build and any ongoing support; the audit itself is free. You pay platform and AI usage costs directly to the providers, so there is no mark-up hidden in a license fee.',
        'What you pay for, and to whom:',
        '• **Implementation fee, to us:** discovery, mapping, build, testing, deployment, documentation and training for the agreed processes, tied to deliverables in the proposal.\n• **Platform subscriptions, to the providers:** the automation platform and any paid connectors, on your own accounts.\n• **AI usage, to the providers:** charged per use for steps that read documents or free text.\n• **Monitoring, optional:** watching cycle time, exceptions, stuck cases and alerts after launch.\n• **Maintenance, optional:** fixing failures and adapting the process when your systems, teams or rules change.\n• **Additional development:** each new process is scoped on its own and reuses the connections and records already built.',
        'What moves the cost:',
        '• **Teams and approvers involved.** Each team adds mapping sessions, rules and sign-off.\n• **Systems and how they can be reached.** APIs are quicker than systems that only export files or need screen automation.\n• **How much the process needs fixing.** A process that is already agreed and documented is quick to build on.\n• **Exceptions and controls.** Finance and HR processes need more approval rules, checks and records than an internal request flow.\n• **AI steps.** Reading documents or free text adds instructions, testing and a review queue.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'Platforms charge differently, so running costs depend on volume. Zapier bills by task (each successful action), Make by credits (since 27 August 2025) and n8n Cloud by workflow execution, while n8n publishes most of its code under its Sustainable Use License and its enterprise features under a separate licence, so check which applies to your use. Microsoft Power Automate lists Premium at $15 per user per month, including attended desktop automation, the Process plan for unattended bots at $150 per bot per month, and Hosted Process, on a Microsoft-hosted virtual machine, at $215 per bot per month, all paid yearly. A process that runs thousands of times a month can cost very differently on each, so we estimate running costs at your volumes before choosing a platform.',
        '**Platform pricing sources, checked 17 December 2026:** [Zapier task usage](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier), [Make: credits](https://help.make.com/credits) and [the switch from operations](https://help.make.com/coming-soon-credits-as-new-billing-unit-in-make), [n8n pricing](https://n8n.io/pricing/), [n8n license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) and [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing).',
        'The quickest way to find out is the [free automation audit](/free-automation-audit): we map one process with you, tell you whether to fix it, automate it or leave it alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Business Process Automation',
      subheading: 'Every engagement starts with the free audit, and scope and terms are agreed per project. We work remotely with businesses in the United States, the United Kingdom and Pakistan.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A 30-minute call in which we map one process with you and give a plain answer on whether to fix it, automate it or leave it alone. If you have several candidates, we help you choose where to start',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single-process implementation',
          columns: [
            'One process mapped, fixed and automated end to end, tested on real cases',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Multi-process automation program',
          columns: [
            'Several processes built in order of return, on shared connections, rules and records',
            'Operations, finance or HR teams with many cross-team processes',
          ],
        },
        {
          title: 'Review and fix existing automations',
          columns: [
            'A review of automations you or someone else already built, with failures, duplicates and missing alerts fixed and documented, or the process rebuilt on a better-suited platform',
            'Businesses with automations nobody fully understands any more',
          ],
        },
        {
          title: 'Business process automation consulting',
          columns: [
            'Mapping and advice only, as a business process automation consultant: process maps, rules and a build plan your own team can follow. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house automation or systems team',
          ],
        },
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'secondary',
      heading: 'Do It In-House, Use Built-In Tools, or Hire a Business Process Automation Company',
      subheading: 'Three common routes to an automated process, with what each does well and where it falls short. Clickmasters AI Automation is the AI automation practice of Clickmasters, founded in 2022, with 1,000+ projects delivered across the company.',
      columns: ['Route', 'Strengths', 'Trade-offs', 'Best when'],
      items: [
        {
          title: 'Build it in-house',
          columns: [
            'Lowest cash cost. Your team knows the process, its exceptions and its history, and keeps full control',
            'Needs someone with time for mapping, integration work and documentation alongside their day job, and the knowledge can end up with one person',
            'The process is simple, runs mostly in tools your team already knows, and someone has time to own it',
          ],
        },
        {
          title: 'Use the automation built into your ERP, HR or accounting software',
          columns: [
            'Quick when the whole process lives in one system, supported by the vendor, with no extra platform to run',
            'Stops at the edge of that system. Steps in other tools, documents and custom approvals are often out of reach',
            'Almost every step happens inside one system',
          ],
        },
        {
          title: 'Work with a business process automation agency such as Clickmasters',
          columns: [
            'Process mapping and fixes before building, platforms chosen to fit your volumes, and integrations, approvals, AI steps, exception handling and documentation built in tools you own',
            'Costs more up front than doing it yourself, needs time from the process owner and the people who run it, and adds an outside team to coordinate with',
            'The process crosses several teams and systems, needs approval controls and an audit trail, and nobody in-house has time to build and document it',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When a Checklist or an ERP Partner Beats Process Automation',
      content: [
        'We would rather say no early than automate a process that will be worked around. We are probably not the right partner if:',
        '• **You are replacing your ERP or core platform.** That needs a specialist implementation partner. We can automate around the new system once it is live.\n• **Nobody can own the process.** Without an owner to agree rules and approve changes, the automation drifts.\n• **You want decisions about people made without a person.** Hiring, credit and similar decisions keep a human decision-maker in every process we build.\n• **The process runs a few times a year.** A checklist is cheaper and safer than an automation nobody remembers how to fix.\n• **You need a large-scale BPM suite rollout.** Enterprise-wide BPM platforms need their own implementation teams. We work on the processes and systems you have.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [AI workflow automation](/services/ai-workflow-automation), [AI reporting automation](/services/ai-reporting-automation) and [robotic process automation](/services/robotic-process-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [business growth automation](/services/business-growth-automation), [AI agents and assistants](/services/ai-agents-and-assistants), [AI strategy consulting](/services/ai-strategy-advisory) to decide which process to automate first, and [custom AI development](/services/custom-ai-development) when a step needs a purpose-built AI application.\n• **Solutions:** [business process automation](/solutions/business-process-automation), [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation) and [CRM automation](/solutions/crm-automation).\n• **Software:** [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software), [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation), [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) and [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [professional services](/industries/ai-automation-for-professional-services), [healthcare](/industries/ai-automation-for-healthcare), [e-commerce](/industries/ai-automation-for-ecommerce), [SaaS companies](/industries/ai-automation-for-saas), [real estate](/industries/ai-automation-for-real-estate), [law firms](/industries/ai-automation-for-law-firms), [marketing agencies](/industries/ai-automation-for-marketing-agencies) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), [whether automation will pay back](/blog/workflow-automation-roi), [a step-by-step guide to automating one process](/blog/how-to-automate-a-business-process) and [how BPA, RPA and workflow automation differ](/blog/bpa-vs-rpa-vs-workflow-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Business Process Automation Services FAQs',
      items: [
        {
          title: 'What do business process automation services include?',
          description:
            'They cover a whole process rather than one task: mapping the process with the people who run it, removing steps that should not exist, then automating the rest. That includes the trigger, data checks, approval routing, updates in each system, an exception queue for unusual cases, and a log of every step. Ongoing monitoring and changes can be included, and scope is agreed per project.',
        },
        {
          title: 'What is the difference between business process automation and workflow automation?',
          description:
            'Workflow automation usually covers one multi-step flow between apps, owned by one team. Business process automation covers a whole process across teams and systems, with owners, approvals, exceptions and records. In practice a business process is often built from several workflows plus integrations, and sometimes a bot for a system with no API.',
        },
        {
          title: 'What is the difference between business process automation and RPA?',
          description:
            'Business process automation is about the whole process: who does what, in which order, with which approvals, exceptions and records. Robotic process automation (RPA) is one technique inside it: a software bot that uses an application\'s screens the way a person would. RPA is useful for a step in an older system with no API, but it breaks when screens change, so we use integrations wherever a system offers them and keep bots for the steps that need them.',
        },
        {
          title: 'Which processes should we automate first?',
          description:
            'Start with a process that runs often, follows mostly the same path, crosses at least one handoff between teams or systems, and has an owner willing to agree the rules. Purchase approvals, invoice processing, client onboarding and employee onboarding are common first choices. Processes that run a few times a year, or that every team does differently, should be fixed or left manual first.',
        },
        {
          title: 'Do we need to fix our processes before automating them?',
          description:
            'Usually, yes, and it is part of the work. Mapping often shows duplicate approvals, re-keyed data and steps nobody remembers the reason for. Removing them before building makes the automation simpler, cheaper and easier to maintain. We do not automate a process that each team runs differently until there is one agreed version.',
        },
        {
          title: 'Can business process automation work with our existing ERP, CRM and legacy systems?',
          description:
            'Usually, yes. Most systems with an API or a scheduled export can be connected: CRMs, ERPs, accounting and billing tools, HR systems, e-commerce platforms, help desks, project tools, document storage, email and databases. We confirm access for each system during discovery. Legacy systems with no API can sometimes be reached through exports or robotic process automation, which we discuss before promising anything. We automate around your ERP; we do not replace it.',
        },
        {
          title: 'Is AI required for business process automation?',
          description:
            'No. Most of a business process is rules: routing, limits, reminders and system updates. AI helps where inputs are unstructured, such as reading invoices, forms, contracts and emails, classifying requests and flagging cases that look unusual, and an AI agent can handle a step where the path varies case by case. AI output is checked against your records before it is used, anything uncertain goes to a person, and approvals of money or decisions about people stay with named people.',
        },
        {
          title: 'How do you handle exceptions?',
          description:
            'We design them before the routine path. Each type of exception, such as missing data, a mismatch, a rejected approval or a system outage, has a named owner, the context they need to decide, and a deadline with reminders. Nothing fails quietly: stuck cases and errors raise an alert.',
        },
        {
          title: 'Will automation keep our approval controls and audit trail?',
          description:
            'It should make them stronger. Approval limits are applied the same way every time, the requester cannot approve their own request, and every step records who did what and when. We agree the controls with your finance or compliance lead during mapping. Formal compliance depends on your setup, and we do not provide legal or accounting advice.',
        },
        {
          title: 'Is business process automation secure?',
          description:
            'It can be, if it is designed that way. Each connection uses an account with only the permissions it needs, credentials stay in your automation platform rather than in documents, logs keep only the fields they need, and every step is recorded. We agree where data is processed and stored, including by any AI provider, before building. The platforms you use carry their own security controls and terms, so security is shared between them, your team and us.',
        },
        {
          title: 'Is business process automation worth it for a small business?',
          description: 'Often, if the process runs frequently. A small business can start with one process, such as purchase approvals or client onboarding, on a platform priced for its volume, and add more later on the same connections. It is not worth it for a process that runs a few times a month or that each person does differently: a checklist or an agreed procedure is cheaper. The free audit gives a straight answer for your process.',
        },
        {
          title: 'What happens in the free automation audit?',
          description: 'It is a 30-minute call about one process. When you send the form, add a line about the process: what starts it, who is involved and which systems it touches. We then contact you to arrange the call. In the call we map the process with you, show where the time goes, and tell you whether to fix it, automate it or leave it alone. If there is a fit, you get a written proposal with scope, platforms, deliverables and usage costs. The call is advice, not a technical audit of your systems: we do not need system access, and nothing is built or changed. There is no obligation to go further.',
        },
        {
          title: 'How much do business process automation services cost?',
          description:
            'Cost depends on the teams and approvers involved, the systems and how they can be reached, how much the process needs fixing, the exceptions and controls needed, AI steps and whether we run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and AI usage fees are paid by you.',
        },
        {
          title: 'How long does it take to automate a business process?',
          description:
            'It depends on the number of teams and systems, how much the process needs fixing and how quickly we get access. A single team\'s approval flow is much quicker than a purchase-to-payment process across finance, operations and suppliers. We test on real cases before switching off the old way. The timeline is agreed in your proposal after discovery.',
        },
        {
          title: 'What happens when the process or our systems change?',
          description:
            'Changes go through the process owner. Approval limits, routing and rules are kept in one place so they can be updated without rebuilding, and changes are recorded in the documentation. If a system change breaks a step, the case is held and the owner is alerted rather than the process failing quietly.',
        },
        {
          title: 'Who owns the automation?',
          description:
            'You do. The automations, rules, process maps and AI instructions are built in your accounts, and you receive the documentation and access at deployment. You pay platform and AI usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Process Everyone Complains About',
      subheading:
        'Book a free 30-minute automation audit of one process. Tell us in the form what starts it, who is involved and which systems it touches, and we contact you to arrange the call. We map the process with you, show where the time goes and which steps could be automated, and tell you plainly whether automation, and Clickmasters, is the right fit. If there is a fit, you get a scoped proposal; if a process is not worth automating, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Process Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
