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
// 30 Dec 2026: page cut by more than half and proof added. The delay figures are real output of public/downloads/approval-delay-test.mjs.txt
// (if it changes, run it again and update them here, in the FAQ and in the purchase-requisition blog post). "At a glance", inclusions,
// rules vs AI, reliability, ROI, after launch, mistakes, ways to work, "Not a fit" and related links were merged. Sources re-read 30 Dec
// 2026 and linked where used. Removed: GAO Green Book (the site refused the re-check), Power Automate prices, late-payment and UK Data Act detail.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
    // The hero shows only each stat's value, so every value must make sense without its label.
    {
      type: 'hero',
      heading: 'Business Process Automation Services Across Teams and Systems',
      subheading:
        'We take one whole process, such as purchasing, customer orders or employee onboarding, and make it run from request to record without chasing or retyping. Clickmasters maps it with the people who do the work, fixes it first, then automates it in tools you own.',
      stats: [
        { label: 'PROCESSES', value: 'Purchasing, orders, onboarding, approvals and month-end' },
        { label: 'CONTROL', value: 'Your approval limits, applied the same way every time' },
        { label: 'EXCEPTIONS', value: 'Unusual cases go to a named person' },
        { label: 'START', value: 'A free 30-minute audit of one process' },
      ],
      ctas: [
        { text: 'Assess a Process for Automation', link: '/free-automation-audit', primary: true },
        { text: 'See what shortens a process', link: '#what-shortens-an-approval-process-we-tested-five-changes' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What Business Process Automation Services Cover',
      content: [
        'A business process is the whole path from a trigger to a result, usually across several teams. A purchase request becomes an order, an invoice and a payment. Most of the delay sits between the tasks: in an inbox, in a queue or with someone on leave.',
        'Business process automation (BPA) takes over those handoffs. Each process we build has six parts:',
        '• **Trigger:** a form, an email, a new record or a date starts the case.\n• **Checks:** missing details, duplicates, budgets and limits are checked before anyone is asked to act.\n• **Approvals:** the request goes to the right person, with a reminder and a deputy.\n• **Updates:** each system gets the data without retyping.\n• **Exceptions:** anything unusual goes to a named person with the facts needed to decide.\n• **Record:** every step and decision is saved.',
        'For the general idea, see [business process automation](/solutions/business-process-automation). If you want a product, see [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software). This service is part of our [AI process automation services](/services/ai-automation).',
      ],
      figure: fig(
        'process-anatomy',
        'Anatomy of an automated business process: a trigger starts the case, checks validate data and policy, approvals are routed by rule with the requester unable to approve their own request, actions update the CRM, accounting, HR and operations systems, exceptions go to a named person with context, and every step is recorded in an audit trail.',
        1117,
        'Rules run the usual path. People handle approvals and exceptions.'
      ),
    },

    // ========== DELAY TEST ==========
    // Real output of public/downloads/approval-delay-test.mjs.txt (30 Dec 2026, Node 24). 1,000 invented companies x 1,000 requests.
    // Middle company, working days, typical / slowest 1 in 10: today 4.6 / 10.3; typed automatically 3.6 / 9.1; form 4.3 / 9.9;
    // reminder 4.1 / 9.2; deputy 3.6 / 6.1; approval removed 3.2 / 7.9; all five 1.6 / 3.0. Work was 1.5% of the time (0.4 to 4.5).
    // Best single change: typical = approval removed in 676 companies; slowest = deputy in 983.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'What Shortens an Approval Process? We Tested Five Changes',
      subheading:
        'We simulated 1,000 invented companies, each handling 1,000 purchase requests with three approvals. In the middle company, people were working on a request for only 1.5% of its total time. The rest was waiting. Times below are working days in that company.',
      columns: ['Change', 'Typical request', 'Slowest 1 in 10', 'What it tells you'],
      items: [
        {
          title: 'No change',
          columns: ['**4.6 days**', '**10.3 days or more**', 'The starting point: 45% of requests took over five days'],
        },
        {
          title: 'Form that insists on every detail',
          columns: ['**4.3 days**', '**9.9 days**', 'Fewer requests sent back, but the approvals still wait'],
        },
        {
          title: 'Reminder after one day',
          columns: ['**4.1 days**', '**9.2 days**', 'Helps when someone forgot, not when they are away'],
        },
        {
          title: 'Order typed in automatically',
          columns: ['**3.6 days**', '**9.1 days**', 'Saves the queue at finance. The slow cases stay slow'],
        },
        {
          title: 'Deputy asked after one day',
          columns: [
            '**3.6 days**',
            '**6.1 days**',
            'The best single change for slow cases in 983 of the 1,000 companies',
          ],
        },
        {
          title: 'Repeated approval removed',
          columns: ['**3.2 days**', '**7.9 days**', 'The best for typical requests in 676 companies, and it needs no software'],
        },
        {
          title: 'All five together',
          columns: [
            '**1.6 days**',
            '**3.0 days**',
            'We chose the ranges for replies, absence and errors, so your days will differ. [Download the test](/downloads/approval-delay-test.mjs.txt) and put in your own (needs Node)',
          ],
        },
      ],
    },

    // ========== PROCESSES WE AUTOMATE ==========
    {
      type: 'grid',
      eyebrow: 'Processes we automate',
      tone: 'ink',
      heading: 'Business Processes We Automate, by Department',
      subheading: 'Common starting points. We map each one with your team and fit it to your systems and limits.',
      columns: ['Process', 'What runs automatically', 'Where a person decides'],
      items: [
        {
          title: 'Finance: [purchase-to-payment](/solutions/invoice-automation)',
          columns: [
            'Budget and supplier checks, [quote comparison](/blog/ai-supplier-quote-comparison-automation), approval by amount, purchase orders and [invoice matching](/blog/ai-three-way-invoice-matching)',
            'Spend above a limit, mismatches and the payment run',
          ],
        },
        {
          title: 'Finance: [month-end close](/blog/month-end-close-process-automation)',
          columns: [
            'Collecting figures, reconciliation lists, chasing missing items and [standard reports](/services/ai-reporting-automation)',
            'Adjustments, journals and explanations',
          ],
        },
        {
          title: 'Sales: [lead-to-client handoff](/solutions/crm-automation)',
          columns: [
            'A won deal creates the account, project, first invoice and kickoff call. See [customer onboarding automation](/blog/customer-onboarding-automation)',
            'Discounts and unusual terms',
          ],
        },
        {
          title: 'Sales: order-to-cash',
          columns: [
            'Order entry, [order changes](/blog/sales-order-change-management-automation), stock, invoices and payment reminders',
            'Credit holds, disputes and write-offs',
          ],
        },
        {
          title: 'HR: [joining and leaving](/products/ai-hr-recruitment/ai-hr-automation)',
          columns: [
            'Documents, accounts, equipment, training tasks and access removed on the last day. See [employee lifecycle automation](/blog/employee-lifecycle-automation)',
            'Hiring, access exceptions and anything that affects pay',
          ],
        },
        {
          title: 'Operations: requests and approvals',
          columns: [
            '[Purchase requisitions](/blog/purchase-requisition-approval-workflow), [supplier onboarding](/blog/vendor-onboarding-automation), [vendor risk alerts](/blog/vendor-risk-monitoring-automation), [asset transfers](/blog/fixed-asset-management-automation), [customer record changes](/blog/customer-master-data-change-automation) and [field work orders](/blog/field-service-work-order-automation)',
            'New suppliers and policy exceptions',
          ],
        },
        {
          title: 'Support: [case handling](/products/ai-customer-support/ai-customer-service-automation)',
          columns: [
            'Sorting, order details attached, status updates and overdue alerts',
            'Refunds and [complaints that need investigation](/blog/customer-complaint-management-automation)',
          ],
        },
        {
          title: 'Any team: [document intake](/solutions/document-automation)',
          columns: [
            'AI reads contracts and forms, values are checked, and files are named and stored',
            'Unclear readings and contract terms',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Purchase-to-Payment for a Growing Company',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      visuals: [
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
        'This is an illustration, not a client case, and every figure is invented. A company with fifty staff asks for purchases by email. Whoever replies first approves them, finance types in each invoice, and duplicates are found after they are paid.',
        'The automated version starts with one form. Rules check the budget and supplier, then route the request by amount. Nobody can approve their own request. When the invoice arrives, AI reads it and rules compare it with the order and the goods received.',
        'In the trace, the invoice is $120 above the order, so the process stops and a clerk decides. For invoices alone, see [invoice automation](/solutions/invoice-automation) or our work for [finance and accounting firms](/industries/ai-automation-for-finance-accounting).',
      ],
    },

    // ========== WHICH APPROACH ==========
    {
      type: 'grid',
      eyebrow: 'BPA, workflow, RPA or AI',
      tone: 'paper',
      heading: 'Business Process Automation vs Workflow Automation, RPA and AI Agents',
      subheading:
        'Most projects mix these. Rules are the default, and AI is added only where a rule cannot do the job.',
      columns: ['Approach', 'Use it when', 'Example step'],
      items: [
        {
          title: 'Business process automation',
          columns: ['Work crosses teams, and the delay is in handoffs and approvals', 'A purchase, from request to payment. Our [BPA vs RPA vs workflow guide](/blog/bpa-vs-rpa-vs-workflow-automation) builds one process three ways'],
        },
        {
          title: '[AI workflow automation](/services/ai-workflow-automation)',
          columns: ['One team owns one sequence between apps', 'A web form that creates a CRM record and a task'],
        },
        {
          title: '[Robotic process automation](/services/robotic-process-automation)',
          columns: ['A system has no API or export, so a bot must use its screens', 'Typing an order into an old desktop program'],
        },
        {
          title: '[Data integration](/services/data-and-integration)',
          columns: ['The same record must agree in two or more systems', 'Customer details in the CRM and the accounts'],
        },
        {
          title: 'AI steps with checks',
          columns: ['Input is free text or documents with changing layouts', 'Reading an invoice, then checking it against the order'],
        },
        {
          title: '[AI agents](/services/ai-agent-development)',
          columns: ['The path differs each time and cannot be written as rules', 'Researching a supplier query before a person replies'],
        },
      ],
    },

    // ========== SYSTEMS WE CONNECT ==========
    {
      type: 'text',
      eyebrow: 'Systems we connect',
      tone: 'ink',
      heading: 'Connecting Your ERP, CRM, HR and Accounting Systems',
      content: [
        'You keep the systems you have. The process runs between them, on a platform account you own:',
        '• **Platform:** usually [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). Zapier bills [per successful action](https://help.zapier.com/hc/en-us/articles/8496196837261-How-is-task-usage-measured-in-Zapier), Make [in credits](https://help.make.com/credits) and n8n Cloud [per workflow run](https://n8n.io/pricing/). Our [comparison](/blog/n8n-vs-zapier-vs-make) explains the choice.\n• **CRM:** [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services), Salesforce, Pipedrive or Zoho.\n• **Accounting and ERP:** Xero, QuickBooks Online, NetSuite or Business Central. See [CRM and ERP integration](/blog/crm-erp-integration).\n• **HR, help desk and shop:** for example BambooHR, Zendesk and Shopify.\n• **Lists and in-house tools:** [Airtable](/platforms/airtable-automation-services), SQL databases or your own system.',
        'We try a ready-made connector first, then the system\'s API, then a scheduled export, and a screen bot last. Each type of record has one main system, so two systems never overwrite each other. These names are examples, not partnerships.',
      ],
    },

    // ========== SHOULD YOU AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'secondary',
      heading: 'Is This Process Ready to Automate?',
      content: [
        'Automating a confused process only makes the confusion faster. The audit asks five questions, and the first two often matter more than the technology: does the process have an owner, and does every team run it the same way?',
        'We will say no to some projects. Replacing an ERP or rolling out a company-wide BPM suite needs a specialist partner. A process that runs a few times a year needs a checklist. We also do not automate final decisions about hiring or credit without a person.',
        'If the process needs redesign first, see [AI process optimization](/products/general-ai-automation/ai-process-optimization). To try one yourself, follow our guide on [how to automate a business process](/blog/how-to-automate-a-business-process).',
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
      eyebrow: 'How a project runs',
      tone: 'paper',
      heading: 'Business Process Automation Implementation: What You Approve at Each Stage',
      subheading:
        'Each stage ends with your decision, so you can stop or change direction before paying for the next one to be built.',
      columns: ['Stage', 'What we do', 'What you decide'],
      items: [
        {
          title: 'Measure',
          columns: ['Follow real cases and record how long each step waits. See [how we work](/about/our-process) on every project', 'Which process comes first, and who owns it'],
        },
        {
          title: 'Fix',
          columns: ['Remove repeated approvals and steps nobody can explain', 'The rules, limits, deputies and exceptions, in writing'],
        },
        {
          title: 'Build',
          columns: ['Set up forms, checks, approvals and connections in your accounts', 'Access for each connection, limited to what it needs'],
        },
        {
          title: 'Pilot',
          columns: ['Run real cases beside the old way, including rejected, late and duplicate ones', 'Whether the results are good enough to switch over'],
        },
        {
          title: 'Go live',
          columns: ['Switch on by team or case type, train staff and hand over a guide', 'Who receives alerts, and who covers for them'],
        },
        {
          title: 'Review',
          columns: [
            'Compare waiting time, exceptions and requests that still arrive by email with the first measurements. See [automation ROI](/blog/workflow-automation-roi)',
            'What to change, and whether to automate another process',
          ],
        },
      ],
    },

    // ========== CONTROLS ==========
    {
      type: 'text',
      eyebrow: 'Controls & security',
      tone: 'ink',
      heading: 'Approval Controls, Audit Trail and Security',
      content: [
        'An automated process touches money and records all day, so the controls have to be built in:',
        '• **Separate duties.** The person who asks cannot approve, and neither can their deputy approve for them. Only the process owner can change a rule.\n• **Match before paying.** In [three-way matching](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching), the invoice price is compared with the order, and the quantity with what was received.\n• **No double entries.** The process looks for an existing record before it creates one, so a repeated step does not make a second invoice.\n• **Failures are visible.** If a system is down, the case is held and its owner is told.\n• **Limited access.** Each connection has only the permissions it needs, and logins stay in the platform\'s credential store.',
        'Some rules depend on where you work. Under [GDPR Article 22](https://www.legislation.gov.uk/eur/2016/679/article/22/adopted), people have the right, with exceptions, not to be subject to decisions made only by automated means that seriously affect them. Business e-invoices became [mandatory in Belgium](https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium) on 1 January 2026, and [Poland\'s KSeF system](https://ksef.podatki.gov.pl/etapy-wdrozenia-ksef/) reaches its last group of businesses on 1 January 2027.',
        'We checked these on 30 December 2026. This is general information, not legal, tax or accounting advice.',
      ],
    },

    // ========== COST AND OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Cost & options',
      tone: 'secondary',
      heading: 'What Business Process Automation Services Cost, and Your Other Options',
      subheading:
        'We quote per process, because one team\'s approval flow and a purchase process across three departments are different jobs. The teams, systems, exceptions and repairs needed set our fee. You pay the platform and any AI usage directly to the provider.',
      columns: ['Option', 'Good when', 'Less good when'],
      items: [
        {
          title: 'Fix it without software',
          columns: [
            'The delay comes from a repeated approval or no deputy. Do this first in every case',
            'The same data is still typed into several systems',
          ],
        },
        {
          title: 'Use your ERP, HR or accounting software',
          columns: ['Nearly every step happens in that one system', 'Steps, documents or approvers sit outside it'],
        },
        {
          title: 'Build it in-house',
          columns: ['The process is simple, and someone has time to build and look after it', 'Only one person would understand it'],
        },
        {
          title: 'Hire Clickmasters to build it',
          columns: [
            `The process crosses teams and systems and needs an audit trail. We were founded in ${COMPANY_FACTS.foundingYear}, are led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), and have ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only process automation`,
            'You cannot free up the process owner. It also costs more at the start than doing it yourself',
          ],
        },
        {
          title: 'Hire us for consulting or a repair',
          columns: [
            'Your own team will build it and needs a map, rules and plan, or an existing automation keeps failing. See [AI strategy consulting](/services/ai-strategy-advisory)',
            'Nobody on your side can carry out the plan',
          ],
        },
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
            'They cover one whole process: mapping it with the people who run it, removing steps it does not need, and automating the rest. That means the trigger, checks, approvals, updates in each system, a queue for unusual cases and a record of every step. Testing, training and a written guide are part of the work.',
        },
        {
          title: 'What is the difference between BPA and workflow automation?',
          description:
            'Workflow automation usually covers one sequence between apps, owned by one team. Business process automation covers a whole process across teams, with an owner, approvals, exceptions and records. One business process is often built from several workflows.',
        },
        {
          title: 'What is the difference between BPA and RPA?',
          description:
            'Business process automation is about the whole process. Robotic process automation (RPA) is one method inside it: a bot that uses a program\'s screens as a person would. It helps when an old system has no API, but a changed screen can break it, so we use a direct connection where one exists.',
        },
        {
          title: 'Which process should we automate first?',
          description:
            'Choose one that runs often, mostly follows the same path, passes between at least two teams or systems, and has an owner who can agree the rules. Purchase approvals, invoices, client onboarding and employee onboarding are common first choices.',
        },
        {
          title: 'How much time can automation save in an approval process?',
          description:
            'It depends on where your requests wait, so we measure that first. In our simulation of 1,000 invented companies, all five changes together cut a typical request from 4.6 to 1.6 working days. Typing the order in automatically, on its own, only got it to 3.6. These are results from assumed settings, not client results or a promise.',
        },
        {
          title: 'Do we need to fix the process before automating it?',
          description:
            'Usually, yes, and it is part of the work. In our simulation, removing one repeated approval did more for a typical request than any other single change in 676 of 1,000 companies, and it needs no software. We do not automate a process that each team runs differently until there is one agreed version.',
        },
        {
          title: 'Is AI needed for business process automation?',
          description:
            'No. Most steps are rules: routing, limits, reminders and updates. AI helps with reading invoices, forms and emails, or sorting requests. Its output is checked against your records, unclear cases go to a person, and people approve money and decisions about staff or customers.',
        },
        {
          title: 'Will it work with our ERP and older systems?',
          description:
            'Usually. Systems with an API or a scheduled export can normally be connected. For an older system with neither, a screen bot is sometimes possible. We check every system before promising anything. We work around your ERP and do not replace it.',
        },
        {
          title: 'Is it worth it for a small business?',
          description:
            'Often, if the process runs frequently. Start with one, such as purchase approvals or client onboarding, on a platform priced for your volume. If it runs only a few times a month, a checklist is usually cheaper.',
        },
        {
          title: 'How long does it take, and what does it cost?',
          description:
            'Both depend on the number of teams and systems, how much needs fixing and how quickly we get access. One team\'s approval flow is much quicker and cheaper than a purchase process across finance, operations and suppliers. After the free audit you get a written proposal with the scope, timeline and price, if there is a fit.',
        },
        {
          title: 'Who owns the automation, and who changes it later?',
          description:
            'You own it. It is built in your accounts, and you receive the process map, rules, AI instructions and guide. Changes go through your process owner. You can keep us for support, use your own team or move to another provider.',
        },
        {
          title: 'What happens in the free automation audit?',
          description:
            'It is a 30-minute call about one process: what starts it, who approves it, which systems it touches and where it waits. We tell you whether to fix it, automate it or leave it alone. We do not need access to your systems, and there is no obligation.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Process Everyone Complains About',
      subheading:
        'Bring one process to a free 30-minute call. We will find where it waits and tell you whether to fix it, automate it or leave it alone. If there is a fit, we send a scoped proposal.',
      cta: {
        text: 'Book a Free Process Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
