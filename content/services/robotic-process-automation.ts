// content/services/robotic-process-automation.ts
// Service page: /services/robotic-process-automation (child of the AI Automation pillar, /services/ai-automation).
// Rewritten 5 Dec 2026; revised 11 Dec 2026 from a 20-phase SEO brief; revised again 12 Dec 2026 (round 2: SERP and
// competitor research, fresh fact check, consolidation). Package: seo-content/robotic-process-automation-seo (round-2 files).
// Primary keyword: "robotic process automation services" (the done-for-you service), with RPA services, RPA development,
// consulting, implementation and integration services, managed RPA services, RPA as a service and custom RPA solutions.
// NOT targeted here (owned elsewhere, linked instead): business process automation (/services/business-process-automation);
// AI workflow automation (/services/ai-workflow-automation); document extraction and IDP (/products/ai-document-data-intelligence/*);
// intelligent process automation (its product page); AI agents (/services/ai-agent-development).
// Positioning: RPA is recommended where screen work cannot be done through an API, import or vendor feature; the page
// says so, compares RPA with API, AI, IDP and agents, and treats them as complementary.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner status or
// certifications. No case studies or testimonials exist for RPA; the worked example is labelled as an illustration.
// Platform facts re-verified on vendor pages on 11 Dec 2026 (file 06) and again on 12 Dec 2026 (fact-check-round-2).
// 12 Dec: HIPAA and SOX removed from the compliance sentence (official sources could not be opened); PCI DSS kept. Not stated (unverified or conflicting): Power
// Automate trial length (30 vs 90 days), Automation Anywhere current bot-runner license terms, a "least privilege" quote
// from either vendor, a default retention period for desktop flow run history.
// 17 Dec 2026 (15-phase RPA brief): brand ClickMasters; services as a table; process prose and stage table merged (one number
// per stage); Common Mistakes section and failure-modes figure removed (each point is covered in five questions, security
// and managed RPA); retries/duplicates and partial completion added; cost split by who is paid; platform facts re-checked
// on vendor pages 17 Dec (AA credits, Blue Prism deployment, OWASP list year, Citrix wording, Premium prerequisite).
// 17 Dec 2026 (third pass, 13-phase RPA brief): one name for the free offer (free automation audit), contact center folded
// into the use-case table, a designed-for result per use case, 2016 EY statistic removed, neutral freelancer wording,
// audit FAQ added.
import { ServiceContent } from '../type';

const IMG = '/images/services/robotic-process-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const roboticProcessAutomation: ServiceContent = {
  slug: 'robotic-process-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.jpg`,
  ogImageAlt:
    'Robotic Process Automation Services from ClickMasters AI Automation: custom RPA bots for legacy systems, ERPs and portals, built, integrated and managed after an API check.',
  schema: { serviceType: 'Robotic process automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-17',
  singleTables: true,
  title: 'Robotic Process Automation Services | ClickMasters',
  metaDescription:
    'Robotic process automation services from ClickMasters: custom RPA bots for legacy systems, ERPs and portals, built, integrated and managed after an API check.',
  keywords:
    'robotic process automation services, RPA services, RPA development services, RPA consulting services, RPA implementation services, RPA service provider, managed RPA services, RPA support and maintenance, RPA integration services, custom RPA solutions, RPA process discovery, RPA feasibility assessment, attended and unattended RPA, legacy system automation, RPA bot development, RPA development company, robotic process automation company',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Robotic Process Automation Services for Legacy Systems and Portals',
      subheading:
        'Our robotic process automation services cover RPA consulting, bot development, integration and managed support for systems that cannot be connected any other way: legacy desktop applications, ERPs with no usable API, and supplier, carrier and government portals. RPA bots do repetitive, rule-based work through the same screens your team uses, such as copying data between systems, entering invoices and orders, and pulling reports. Before recommending a bot, we check whether an API, integration or import would do the job better. Where a bot is the right tool, we build it for production, with secure logins and anything unusual sent to a person.',
      stats: [
        { label: 'API CHECK FIRST', value: 'A bot only where no API or import will do' },
        { label: 'BUILT TO RUN', value: 'Vaulted logins, checks after every step, exceptions to people' },
        { label: 'YOURS', value: 'Bot designs, documentation and run logs you own' },
        { label: 'START', value: 'A free 30-minute automation audit of one process: bot, integration or leave it' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See how we implement RPA', link: '#our-rpa-development-and-implementation-process-eight-stages' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Robotic Process Automation Services at a Glance',
      content: [
        '• **What we do:** consult, build, integrate, deploy and run software bots for repetitive screen work.\n• **Typical tasks:** re-keying between systems, invoice and order entry, record updates, account set-up, file downloads and scheduled report pulls.\n• **Where RPA fits best:** desktop automation, portal work and legacy system automation: stable, rule-based tasks in systems with no usable API or import. If a system can be connected directly, an [integration](/services/data-and-integration) is cheaper to run and less likely to break.\n• **How it runs:** as a one-off project your team takes over, or as a managed service where we host, monitor and fix the bots.\n• **What stays with people:** decisions, approvals and anything the bot cannot complete with confidence.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What RPA is',
      tone: 'paper',
      heading: 'What Robotic Process Automation Is and What It Can Do',
      content: [
        'An RPA bot is a set of steps that a computer performs on screen. It opens an application, signs in, finds a record, reads or types values, checks the result and moves to the next item. Microsoft and UiPath both describe RPA as working through application user interfaces in a similar way to a human user. That is why it can reach systems nothing else can.',
        'Typical work for a bot:',
        '• Copying information between business applications that do not talk to each other.\n• Processing structured forms with the same fields every time.\n• Downloading files from portals and filing them in the right folders.\n• Updating CRM records from another system.\n• Entering invoices, orders or timesheets into an ERP.\n• Producing scheduled reports from systems that only show them on screen.\n• Routine onboarding steps, such as creating accounts in several systems.\n• Comparing records between two systems and listing the differences.',
        'RPA works best when the rules are predictable and the inputs are stable: the same screens, the same fields and clear rules for what counts as an exception. It is a poor fit when the process changes from case to case, when inputs are free text or varied documents, or when the systems already have reliable APIs that can be connected directly. In those cases a bot breaks more often and costs more to keep running than the alternatives below.',
        'Combining RPA with AI, so that an AI step reads emails and documents and a bot enters the result into a system with no API, is often called intelligent automation. Our [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation) page covers that combination in depth.',
        'RPA suits regulated, system-heavy industries. Insurers can use bots for claims and policy administration in older core systems, banks for account checks and reconciliations, and healthcare providers for eligibility and claim-status checks in payer portals. See [AI automation for healthcare](/industries/ai-automation-for-healthcare) and [AI automation for accounting firms and finance teams](/industries/ai-automation-for-finance-accounting).',
      ],
      figure: fig(
        'bot-anatomy',
        'Anatomy of a production RPA bot: work arrives in a queue, the bot signs in with credentials from a vault, reads the screen and finds the record, enters or updates values, checks the result on screen, sends anything it cannot complete to a named person with a screenshot, and logs every item, with alerts when a run fails.',
        1117,
        'What separates a production bot from a demo: credentials in a vault, a check after every step, and exceptions sent to people.'
      ),
    },

    // ========== SERVICES ==========
    {
      type: 'grid',
      eyebrow: 'Our RPA services',
      tone: 'secondary',
      heading: 'RPA Consulting, Development, Integration and Managed Services: What Each Includes',
      subheading:
        'Six services, bought together as one project or separately. Each row says what the work is, which systems it touches and what you receive at the end.',
      columns: ['Service', 'What the work is', 'Systems it works with', 'What you receive'],
      items: [
        {
          title: 'RPA consulting services and process discovery',
          columns: [
            'We map how the task is done today with the person who does it, count volumes and exceptions, and check each step for a sturdier route such as an API or import. Tasks are then ranked by volume, rule stability and effort.',
            'Whatever the task touches today: desktop applications, web portals, ERPs, spreadsheets and email.',
            'A ranked task list, a bot, integration or leave-it recommendation for each task, a platform recommendation and an implementation plan.',
          ],
        },
        {
          title: 'RPA bot development (attended and unattended)',
          columns: [
            'Custom RPA development: the workflow logic, how the bot finds each field on screen, how it handles data and what it does when something goes wrong. Common steps such as signing in become reusable components.',
            'Windows desktop applications, web portals, legacy and terminal applications, and virtual desktops once your environment has been tested.',
            'Bots tested on real past cases, their definitions, and documentation of every step and exception.',
          ],
        },
        {
          title: 'RPA integration services',
          columns: [
            'Bots combined with APIs, databases and imports. Where part of a process has an API, that part uses an integration and the bot handles only the screens that need it. Where inputs are documents, an AI step reads them and its output is checked before the bot enters it. For whole processes across teams, see [business process automation services](/services/business-process-automation).',
            'ERPs, CRMs, accounting and HR systems, databases, cloud platforms and internal tools. See [data and integration services](/services/data-and-integration).',
            'One working flow in which each step uses the sturdiest route available.',
          ],
        },
        {
          title: 'RPA implementation services',
          columns: [
            'We set up where the bots run: machines, bot accounts, credential vault, work queues, schedules and orchestration. Then user acceptance testing with your team, a staged rollout and a supervised hypercare period.',
            'Your own machines or virtual machines, or the platform vendor\'s cloud, under your security rules.',
            'Live bots, a run guide, training for the people who handle exceptions, and handover documentation.',
          ],
        },
        {
          title: 'Managed RPA services',
          columns: [
            'After launch we monitor runs, investigate failures, update bots when applications change, rotate credentials and adjust workflows as your rules change.',
            'The same systems as the bots, on machines we manage or machines you control.',
            'Monitored bots, fixes after changes, and a regular report on success rates and exceptions.',
          ],
        },
        {
          title: 'Existing bot review and repair',
          columns: [
            'Bots that break often, were never documented or never reached production are reviewed, stabilized and documented, or moved to a better-suited route such as an integration.',
            'Bots on the platform you already use, or written in code.',
            'A keep, fix or replace verdict for each bot, then fixed and documented bots, run by us or handed back.',
          ],
        },
      ],
    },

    // ========== WHY US ==========
    {
      type: 'text',
      eyebrow: 'Why ClickMasters',
      tone: 'ink',
      heading: 'Why Choose ClickMasters for RPA Development',
      content: [
        'Most RPA service providers start from the bot. We start from the task, and a bot is only one of the possible answers.',
        '• **We check for an API first.** If a system can be connected directly, we build an integration instead and explain why. Bots are kept for the screens that need them.\n• **Bots are built for production, not demos.** Dedicated bot accounts, logins in a credential vault, a work queue, a check after every step and an exception route to a named person, from the first release.\n• **Platform advice without a sales target.** We recommend a platform by fit with your systems, volumes and existing licenses. You buy licenses directly from the vendor.\n• **You own the work.** Bot designs, documentation and run logs are yours. If you take the bots in-house later, we hand everything over.\n• **Existing bots are welcome.** Bots that break every month, or never reached production, can be reviewed, stabilized and documented, then run by us or handed back.\n• **We say when RPA is the wrong tool.** If a task runs rarely, its screens change constantly or a portal prohibits automated access, we tell you before anything is built.',
      ],
    },

    // ========== USE CASES ==========
    {
      type: 'grid',
      eyebrow: 'Use cases',
      tone: 'paper',
      heading: 'Business Processes You Can Automate With RPA',
      subheading:
        'Common starting points by department. Each one is checked for a better route, such as an API, before a bot is built, and none comes with a promised saving: the gain depends on your volumes and exceptions. Each result describes what the bot is designed to do, not a client outcome.',
      columns: ['Process', 'The manual task', 'What the bot does', 'Systems involved', 'Sent to a person, and the result'],
      items: [
        {
          title: 'Finance: invoice entry and matching',
          columns: [
            'Typing supplier invoices into the accounting system and checking them against purchase orders.',
            'Enters invoice data from a structured source, matches it to the order and posts it for approval.',
            'Accounting system or ERP, purchase order records. See [invoice automation](/solutions/invoice-automation).',
            'Price or quantity differences, unknown suppliers and every approval. Result: Matched invoices reach approval without re-keying.',
          ],
        },
        {
          title: 'Finance: reconciliation and reports',
          columns: [
            'Downloading statements, comparing them with the ledger and building month-end reports.',
            'Downloads statements, lists matches and differences, and assembles the report pack.',
            'Bank portals, accounting system, spreadsheets. See [AI automation for accounting firms and finance teams](/industries/ai-automation-for-finance-accounting).',
            'Unmatched items and sign-off of the reconciliation. Result: Finance reviews differences instead of collecting statements.',
          ],
        },
        {
          title: 'Finance: payables and receivables updates',
          columns: [
            'Checking payment status on portals and updating customer and supplier records.',
            'Reads statuses, updates the records and lists overdue items.',
            'Supplier and bank portals, ERP, CRM.',
            'Payments, payment detail changes and credit decisions. Bots never release payments. Result: Records show current payment status, and overdue items are listed each day.',
          ],
        },
        {
          title: 'HR: onboarding and record updates',
          columns: [
            'Creating accounts and entering a new starter in several systems, then filing their documents.',
            'Creates accounts and records from the approved starter form and files the documents.',
            'HR system, payroll, directory and line-of-business apps. See [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation).',
            'Missing documents, access requests outside the role template, and anything sensitive. Result: Every starter gets the same accounts and records from one approved form.',
          ],
        },
        {
          title: 'HR: payroll data preparation',
          columns: [
            'Collecting hours, changes and starters and leavers into the payroll system each period.',
            'Gathers the approved changes and enters them, then produces a change report.',
            'Time tracking, HR system, payroll software.',
            'Pay calculations, corrections and sign-off. Result: Payroll changes arrive complete, with a report of what was entered.',
          ],
        },
        {
          title: 'Customer operations: records and ticket admin',
          columns: [
            'Updating customer details in several systems and filing tickets into the right queue.',
            'Updates every system that holds the record; files tickets once an AI step or a person has categorized them.',
            'CRM, ticketing tool, billing system. See [customer support automation](/solutions/customer-support-automation).',
            'Complaints, refunds and anything a customer will read. Result: A customer\'s details match in every system that holds them.',
          ],
        },
        {
          title: 'Sales and CRM: data entry and reports',
          columns: [
            'Copying lead and deal updates between systems and building weekly sales reports.',
            'Synchronises the records and builds the report on a schedule.',
            'CRM, quoting or ERP system, spreadsheets. See [AI reporting automation](/services/ai-reporting-automation).',
            'Duplicates, conflicting records and changes to deal values. Result: The weekly report is built from synchronised records, without copy and paste.',
          ],
        },
        {
          title: 'Logistics and operations: orders and shipments',
          columns: [
            'Entering orders, checking carrier portals for shipment status and updating stock records.',
            'Enters orders, reads tracking statuses and updates the order and inventory records.',
            'Customer and carrier portals, ERP or warehouse system. See [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation).',
            'Address or stock mismatches, delays and damaged goods. Result: Order and stock records follow carrier statuses without manual checks.',
          ],
        },
        {
          title: 'Portals: supplier, carrier and government sites',
          columns: [
            'Signing in to portals every day to download documents, check statuses or submit routine forms.',
            'Signs in with credentials from the vault, downloads or submits the items and files them, where the portal’s terms allow automated access.',
            'Supplier, carrier, bank and government portals, shared drives and the ERP.',
            'Portals that prohibit automated access, verification challenges, and any submission that needs a declaration or signature. Result: Documents and statuses arrive in the right place each morning.',
          ],
        },
        {
          title: 'Reporting: data from legacy systems',
          columns: [
            'Running the same on-screen reports in an older system and pasting the figures into spreadsheets.',
            'Runs the reports on a schedule, exports or reads the figures and builds the file for the reporting tool.',
            'Legacy desktop or terminal applications, spreadsheets and BI tools.',
            'Figures that do not reconcile, and sign-off before a report goes out. Result: Figures reach the reporting tool on schedule.',
          ],
        },
        {
          title: 'Contact center: lookups and after-call work',
          columns: [
            'Agents look up the customer in the CRM, order system and billing tool during a call, then type the outcome into each one afterwards.',
            'An attended bot, started by the agent, gathers account and order details into one view, then writes the confirmed call outcome, notes and follow-up tasks into each system.',
            'CRM, order and billing systems, ticketing tool. The bot never speaks to customers; for automation that does, see [AI voice agents](/services/ai-voice-agents) and [AI chatbots](/services/ai-chatbots).',
            'The conversation itself, and refunds or credits, which the bot prepares against your policy for a person to approve. Result: agents stay with the customer while the bot does the lookups and after-call typing, which is easy to measure in your handling-time reports.',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Order Entry From a Supplier Portal Into a Legacy ERP',
      content: [
        'This example is an illustration, not a client case. Take a wholesaler whose customers place orders on a trading portal, while the warehouse runs on a desktop ERP with no API. Two people spend each morning copying orders from the portal into the ERP. Mistakes in quantities and delivery addresses surface only when goods are picked.',
        '1. **Check for a better route:** we confirm the portal has no order feed and the ERP has no import the team can use. We also check that the portal\'s terms allow automated access for the customer\'s own account.\n2. **Collect:** an unattended bot signs in to the portal with credentials from the vault, downloads new orders and adds each one to a work queue.\n3. **Validate:** each order is checked against the customer list, product codes and the address on file. Anything that does not match goes to the sales administrator instead of the ERP.\n4. **Enter:** the bot opens the ERP and creates the order. It reads back the order number and checks the totals on screen match the portal.\n5. **Confirm:** the ERP order number is written back to the portal or a shared log.\n6. **Handle exceptions:** if a screen does not load or a value is rejected, the bot stops that item, saves a screenshot and passes it to a person.\n7. **Log and report:** every item is logged with its outcome, and each morning the team sees orders entered, exceptions and anything still waiting.',
        'The two people now handle the exceptions and customer questions rather than the copying. If the ERP later gains an API or is replaced, the bot is retired and the flow moves to an [integration](/services/data-and-integration). Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce) and [healthcare](/industries/ai-automation-for-healthcare).',
      ],
    },

    // ========== COMPARISON OF APPROACHES ==========
    {
      type: 'grid',
      eyebrow: 'RPA vs API vs AI',
      tone: 'ink',
      heading: 'RPA vs API Integration vs AI Automation vs Document Processing vs AI Agents',
      subheading:
        'Five ways to automate work, compared. They are not rivals: most good automations combine two or three, with each step handled by the sturdiest option available.',
      columns: ['Approach', 'Typical use and inputs', 'How it decides and handles exceptions', 'Reliability and what it needs', 'Best fit'],
      items: [
        {
          title: 'Robotic process automation (RPA)',
          columns: [
            'Repetitive screen work: typing, copying, clicking and downloading. Inputs are structured: fixed fields and known screens.',
            'Follows fixed rules. Anything outside the rules is stopped and sent to a person.',
            'Reliable while screens stay the same; a changed screen breaks a step. Needs bot accounts, machines and monitoring.',
            'Legacy desktop apps and portals with no usable API.',
          ],
        },
        {
          title: 'API integration',
          columns: [
            'Systems exchanging data directly, such as a new order in one creating a record in another. Inputs are structured data.',
            'Follows fixed rules. Failed calls are retried or raised as alerts.',
            'The most reliable option and unaffected by screen changes. Needs an API, credentials and someone to maintain it.',
            'Any system with a usable API. See [data and integration services](/services/data-and-integration).',
          ],
        },
        {
          title: 'AI workflow automation',
          columns: [
            'Steps that involve reading or writing language, such as classifying emails or drafting replies. Inputs can be unstructured.',
            'Makes probabilistic judgments. Low-confidence results go to a person.',
            'Good, not perfect: outputs need checks. Needs clear instructions, test cases and review steps.',
            'Varied inputs within a defined workflow. See [AI workflow automation](/services/ai-workflow-automation).',
          ],
        },
        {
          title: 'Intelligent document processing',
          columns: [
            'Pulling fields and tables out of invoices, forms and scans. Inputs are documents.',
            'Extracts values with a confidence score; checks them against rules and your records.',
            'Accuracy depends on document quality and variety. Needs sample documents and validation rules.',
            'Document-heavy work. See [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) and [AI document processing](/products/ai-document-data-intelligence/ai-document-processing-software).',
          ],
        },
        {
          title: 'AI agents',
          columns: [
            'Multi-step tasks across tools, such as researching a case and preparing a response. Inputs can be mixed.',
            'Plans steps and chooses tools within set permissions. High-risk actions need human approval.',
            'The least predictable option. Needs tight permissions, logging and safeguards.',
            'Varied tasks that need some judgment. See [AI agent development](/services/ai-agent-development).',
          ],
        },
      ],
    },

    // ========== DECISION FRAMEWORK (replaces the 11 Dec "Which Approach Fits Each Step?" grid) ==========
    {
      type: 'text',
      eyebrow: 'Should you use RPA?',
      tone: 'paper',
      heading: 'Is RPA the Right Tool for This Task? Five Questions',
      content: [
        'Bots are the most fragile way to connect systems, so each step gets the sturdiest option available. A common cause of RPA disappointment is using a bot where something sturdier would have worked. We ask these questions about each task in the free audit, in this order, starting with whether an API or import already exists.',
        '1. **Does the system have an API, import or vendor feature?** If yes, integrate instead. It is faster, cheaper to run and unaffected by screen changes.\n2. **Are the screens stable?** If they change every few weeks, ask the vendor for an export or keep the task manual. A bot would cost more to maintain than it saves.\n3. **Does the task run often enough?** A task that runs a few times a month is usually better served by a checklist.\n4. **Do the portal’s terms allow automated access?** If not, we do not automate it.\n5. **Are the inputs documents or free text?** Add an AI step that reads them and checks the values against your records. The bot then enters the result, and uncertain items go to a person.',
        'Steps that need judgment or approval stay with a person, in a human-in-the-loop design: the bot prepares the work and records the decision. To rank a list of tasks against each other, use our guide on [how to identify processes suitable for RPA](/blog/processes-suitable-for-rpa), which scores seven factors with a worked example. To see where RPA sits next to workflow automation and whole-process automation, read [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation). For a comparison of workflow platforms that connect apps through APIs, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make). For where AI agents fit alongside bots, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).',
      ],
      figure: fig(
        'rpa-decision',
        'Five questions before building an RPA bot: if the system has an API or import, integrate instead; if the screens change often, ask the vendor or keep it manual; if the task runs only a few times a month, keep it manual with a checklist; if the portal\'s terms prohibit automated access, do not automate it; and if inputs are documents or free text, add an AI step that reads them before the bot enters the data.',
        1321
      ),
    },

    // ========== ATTENDED VS UNATTENDED ==========
    {
      type: 'grid',
      eyebrow: 'Attended vs unattended',
      tone: 'secondary',
      heading: 'Attended and Unattended RPA: When Each Makes Sense',
      subheading:
        'Microsoft describes attended runs as desktop flows run with human supervision and unattended runs as runs without it. UiPath uses the same split.',
      columns: ['Question', 'Attended RPA', 'Unattended RPA'],
      items: [
        {
          title: 'How it starts',
          columns: [
            'A person starts it during their normal work session, often with one click.',
            'A schedule, a queue of work or a trigger from another system starts it.',
          ],
        },
        {
          title: 'Where it runs',
          columns: [
            'On the employee\'s own computer, while they carry on working.',
            'On a dedicated machine or virtual machine. In Power Automate, the machine must have all users signed out.',
          ],
        },
        {
          title: 'Good for',
          columns: [
            'Steps inside a task that still needs a person\'s judgment, such as gathering details during a call.',
            'High volumes of rule-based work, such as overnight order entry or report pulls.',
          ],
        },
        {
          title: 'What it needs',
          columns: [
            'A per-user license (in Power Automate, Premium; in UiPath and Automation Anywhere, an attended robot or Bot Runner license) and a short guide for when to run it.',
            'A per-bot license (in Power Automate, Process, on a machine registered by a Premium user), plus bot accounts, a credential vault, monitoring, alerts and an exception route, because nobody is watching.',
          ],
        },
        {
          title: 'Example',
          columns: [
            'A contact center agent runs a bot that writes the agreed call outcome into three systems.',
            'A bot downloads supplier statements every morning and lists the differences for finance.',
          ],
        },
      ],
    },

    // ========== PLATFORMS ==========
    {
      type: 'grid',
      eyebrow: 'Platforms',
      tone: 'ink',
      heading: 'RPA Platforms: Power Automate, UiPath, Automation Anywhere, Blue Prism and More',
      subheading:
        'We choose the platform by fit with your systems, volumes, licenses and team, not by brand. Platform names are given for comparison, not as partnerships; you buy licenses directly from the vendor. Prices are list prices published by each vendor, checked on 17 December 2026. They change, so confirm them before you budget. Sources are listed under cost below.',
      columns: ['Platform', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Microsoft Power Automate',
          columns: [
            'Businesses on Microsoft 365. Building desktop flows and running them by hand on your own Windows computer is included at no extra cost. Attended runs triggered from the cloud need Premium, listed at $15 per user per month, paid yearly. These are US list prices; Microsoft notes that actual prices vary by currency, country and region.',
            'Unattended bots need the Process plan, listed at $150 per bot per month, or Hosted Process at $215 on a Microsoft-hosted machine (both paid yearly), and the machine must be registered by a Premium user. Each bot runs one unattended desktop flow at a time.',
          ],
        },
        {
          title: 'UiPath',
          columns: [
            'Higher volumes, complex desktop work and virtual desktops. Plans run from a free Community plan and Basic, from $25 per month, to Standard and Enterprise, priced through sales.',
            'UiPath says its Basic plan is changing and an updated offering is coming. It now markets itself around agentic automation, so check which features you actually need.',
          ],
        },
        {
          title: 'Automation Anywhere',
          columns: [
            'Organizations already standardized on it. It describes itself as an agentic process automation (APA) platform.',
            'No prices are published on its website. Licensing combines a platform license with Bot Creator and attended or unattended Bot Runner licenses, sold through sales, and AI features draw on Automation credits.',
          ],
        },
        {
          title: 'SS&C Blue Prism',
          columns: [
            'Large organizations wanting governed "digital workers": self-hosted, as the fully managed Blue Prism Cloud, or on its hybrid WorkHQ platform.',
            'Built for enterprise programs and priced by quote. WorkHQ was previously called Next Generation.',
          ],
        },
        {
          title: 'Open-source and coded automation',
          columns: [
            'Developer teams and web portals, using code libraries such as the open-source RPA Framework.',
            'Needs developers to maintain it. Robocorp, the company behind RPA Framework, was acquired by Sema4.ai in January 2024, and its site now redirects there. RPA Framework itself remains open source (Apache 2.0). See [custom AI development](/services/custom-ai-development).',
          ],
        },
      ],
    },

    // ========== CHOOSING A PLATFORM ==========
    {
      type: 'text',
      eyebrow: 'Choosing a platform',
      tone: 'paper',
      heading: 'Choosing the Right RPA Platform: Low-Code, Enterprise, Custom or Hybrid',
      content: [
        'RPA tools fall into four broad groups:',
        '• **Low-code RPA platforms,** such as Power Automate, let business users and developers build flows with drag-and-drop actions. They are quick to start and often already licensed.\n• **Enterprise RPA platforms,** such as UiPath, Automation Anywhere and Blue Prism, add central control rooms, queues, credential stores and governance for many bots.\n• **Custom-coded automation** uses code libraries for browser or desktop control. It is flexible and cheap to license but needs developers to maintain it.\n• **Hybrid RPA and API solutions** use integrations wherever an API exists and bots only for the screens that need them. This is the approach we recommend for most projects.',
        'Eight questions decide the platform:',
        '• **Existing technology stack:** what you already run and already pay for.\n• **Licensing costs:** per user, per bot or consumption-based, now and at the volume you expect.\n• **Deployment model:** your own machines, the vendor\'s cloud or a mix.\n• **Security requirements:** where data and credentials may live, and which vaults the platform supports.\n• **Integration needs:** which systems have APIs, which need screens, and whether virtual desktops are involved.\n• **Maintenance:** who fixes a bot when a screen changes, and how quickly.\n• **Team capabilities:** whether your team will build, run or only own the bots.\n• **Scalability:** how many bots and runs you may need in two years.',
        'If you already pay for a platform, we start there.',
      ],
    },

    // ========== PROCESS (prose and stage table merged 17 Dec 2026) ==========
    {
      type: 'grid',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our RPA Development and Implementation Process: Eight Stages',
      subheading:
        'Nothing moves to the next stage until you accept its deliverable. Two stages matter most. Before building, we record the task with the person who does it, including the odd cases they handle from memory. Before go-live, the bot works through real past cases on the real screens, then runs under supervision before it runs alone. How long each stage takes depends on the number of systems and screens, access to test environments and how quickly bot accounts are set up, so the timeline is set in your proposal.',
      columns: ['Stage', 'What happens', 'What you provide', 'Deliverable'],
      items: [
        {
          title: 'Process discovery and assessment',
          columns: [
            'We watch the task with the person who does it and count volumes, exceptions and systems. See [how we work on every project](/about/our-process).',
            'Access to the person who does the task, and rough volumes.',
            'A shortlist of tasks worth automating.',
          ],
        },
        {
          title: 'Process mapping and documentation',
          columns: [
            'We write down every step, rule and odd case, screen by screen.',
            'Time to review the map and correct it.',
            'A process document you approve.',
          ],
        },
        {
          title: 'Automation feasibility assessment',
          columns: [
            'We check for an API, import or vendor feature, screen stability and portal terms.',
            'System details and any vendor contacts.',
            'A recommendation: bot, integration, hybrid or leave it manual.',
          ],
        },
        {
          title: 'Solution and platform design',
          columns: [
            'We design the bot\'s steps, checks, exceptions, accounts and platform.',
            'Your security rules and existing licenses.',
            'A design you approve in writing.',
          ],
        },
        {
          title: 'Bot development and integration',
          columns: [
            'We build the bot with stable selectors, a credential vault, a work queue and logging, plus any API steps.',
            'A test environment and test accounts.',
            'A working bot in the test environment.',
          ],
        },
        {
          title: 'Testing and exception handling',
          columns: [
            'The bot works through real past cases, including missing data, slow screens and rejected values.',
            'Past cases and people to run acceptance tests.',
            'Test results and your sign-off.',
          ],
        },
        {
          title: 'Deployment, hypercare and training',
          columns: [
            'The bot moves to a dedicated machine and runs under supervision during an agreed hypercare period, then alone.',
            'Production accounts and a named owner.',
            'A live bot, run guide, documentation and trained staff.',
          ],
        },
        {
          title: 'Monitoring and continuous optimization',
          columns: [
            'We watch success rates, exceptions and screen changes, and update the bot.',
            'Feedback from the team handling exceptions.',
            'Regular reviews and the next task, or a bot to retire.',
          ],
        },
      ],
    },

    // ========== SECURITY AND GOVERNANCE ==========
    {
      type: 'text',
      eyebrow: 'Security and governance',
      tone: 'ink',
      heading: 'RPA Security, Access Control and Governance',
      content: [
        'A bot holds logins to your systems and acts on them, often with nobody watching. These controls are part of every production bot:',
        '• **Bot identities and role-based access.** Each bot gets its own account with only the access its task needs, never a person\'s login. That keeps its actions separate in audit logs. UiPath calls these robot accounts, and Microsoft\'s guidance maps each machine or Windows session to dedicated credentials.\n• **Secure credential storage.** Logins are kept in a vault and fetched at run time. Power Automate supports Azure Key Vault and CyberArk (CyberArk is in preview for connections), and UiPath Orchestrator supports stores including Azure Key Vault, CyberArk, HashiCorp Vault and AWS Secrets Manager. Passwords can then be rotated in the vault without editing the bot.\n• **Audit logs.** Every item, action and exception is logged with time and outcome, giving an audit trail of what each bot did.\n• **Human approval checkpoints.** Payments, approvals, changes to bank details and anything a customer will read wait for a person.\n• **No way around your controls.** A bot has no more authority than the role it is given. It goes through the application\'s own permission checks and approval steps, never around them.\n• **Monitoring and incident response.** Failed runs, rising exception counts and stopped bots raise alerts to a named owner, and the run guide says who stops a bot and who corrects the data if a run goes wrong.\n• **Separate environments.** Development, test and production use separate machines, bot accounts and data. A bot is changed in development, tested on real past cases in test, then released to production. It is never edited live.\n• **Change management.** Bot changes are tested and released like any software change, with a record of what changed.\n• **Backup and recovery.** Bot definitions are versioned, and the run guide covers what the team does by hand if a bot is down.\n• **Data retention.** Screenshots and logs are kept only as long as agreed, especially where they contain personal data.',
        'Two things bots should not do:',
        '• **Break a site\'s terms.** Some platforms prohibit automated access. LinkedIn\'s User Agreement, for example, forbids using "bots or other unauthorized automated methods to access the Services". We check each portal\'s terms before building and do not automate access that is prohibited.\n• **Take instructions from documents.** Where AI reads emails or documents before a bot enters the data, hidden text can try to steer it. OWASP ranks prompt injection first (LLM01) in its Top 10 for LLM applications, in the 2025 list and its 2026 update. The AI step only extracts values, which are checked against your records, and it cannot trigger actions on its own.',
        'Bots often handle personal data. Under GDPR Article 5(1)(c), processing should be limited to what is necessary, and Article 32 requires security appropriate to the risk. Separate bot accounts with limited access and logged actions support both. The same applies to sector rules such as PCI DSS for payment card data: bot accounts, credential vaults and audit logs can support those controls, but they do not make a process compliant on their own. No platform or bot is secure or compliant by default: compliance depends on your setup and is confirmed for your project. We do not provide legal advice.',
      ],
    },

    // ========== RELIABILITY ==========
    {
      type: 'text',
      eyebrow: 'Reliability',
      tone: 'paper',
      heading: 'Why a Good Bot Stops Instead of Guessing',
      content: [
        'A bot that carries on after something unexpected does more harm than a bot that stops. It can enter the wrong value into hundreds of records before anyone notices. So every step checks its result, and anything unexpected stops that item and sends it to a person with a screenshot and the reason.',
        '• **Business exceptions and system exceptions.** A business exception is a problem with the data, such as an unknown customer or a missing record; retrying will not fix it, so it goes to a person. A system exception is a technical failure, such as a slow screen, an unexpected pop-up or a timeout (UiPath calls these application exceptions); it can be retried a set number of times. By default, UiPath Orchestrator does not retry business exceptions, and retries application exceptions only when auto retry is turned on for the queue.\n• **Retries that could duplicate work.** A retry is safe only when the step can run twice without harm. A timeout just after the bot clicks Save may mean the order was created, or may not. So before repeating any step that creates something, such as an order, an invoice or a payment request, the bot searches for the record or its reference. If it cannot tell, it stops and asks a person.\n• **Partial completion.** Each item records the last step it finished. If a run stops halfway, the item restarts from that point after a check, or goes to a person with its history. It is never simply started again from the beginning.\n• **Screens that change.** Bots find buttons and fields through selectors. When an application update moves them, a step fails. Power Automate can try fallback selectors in a set order, and UiPath\'s Object Repository keeps screen elements in one place so they can be updated once. Monitoring shows the failure the same day.\n• **Virtual desktops.** On Citrix or a remote desktop a bot may see only an image of the screen. Microsoft supports virtual desktop automation only in Windows remote desktop (RDP), RemoteApp, Citrix Desktop and Citrix Virtual Apps, and other platforms are not supported, so we test your environment first.\n• **Unattended machines.** Power Automate needs a machine with all users signed out for unattended runs, and keeps the screen locked while the bot works. Unattended bots therefore run on dedicated machines, never on a staff laptop.\n• **Projects that stall.** When RPA projects stall, the cause is usually planning rather than technology: the wrong task, no production set-up, or nobody owning the bot after launch. The process stages and controls on this page exist to catch those three.',
        '**Sources, checked 17 December 2026:** [Microsoft: run unattended desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows), [Microsoft: secure your data in desktop flows](https://learn.microsoft.com/en-us/power-automate/guidance/desktop-flow-coding-guidelines/secure-your-data), [Microsoft: automate virtual desktops](https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops), [Microsoft: custom and fallback selectors](https://learn.microsoft.com/en-us/power-automate/desktop-flows/build-custom-selectors), [UiPath: business vs application exceptions](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/business-exception-vs-application-exception), [UiPath: credential stores](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-credential-stores), [UiPath: Object Repository](https://docs.uipath.com/studio/standalone/latest/user-guide/about-object-repository), [LinkedIn User Agreement](https://www.linkedin.com/legal/user-agreement) and [OWASP: LLM01:2026 prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/).',
      ],
    },

    // ========== MANAGED RPA (merged with the former "After Launch" section) ==========
    {
      type: 'text',
      eyebrow: 'Managed RPA',
      tone: 'secondary',
      heading: 'Managed RPA Services: Support and Maintenance After Launch',
      content: [
        'Our robotic process automation services can end at launch or carry on after it. There are two ways to own bots. In a **project**, we build and test the bot, set it up in your environment, and hand over the documentation for your team to run. With **managed RPA services**, also called RPA as a service, we keep running the bots for you: we host or manage the machines, watch every run and fix bots when a screen or rule changes, on terms agreed before go-live.',
        'What RPA support and maintenance covers under a managed plan:',
        '• **Monitoring and alerts:** every run is logged, and failed runs, stopped bots and rising exception counts raise an alert.\n• **Fixes after application changes:** when a screen, portal or login changes, the affected bot is updated, tested and released.\n• **Rule changes:** new exception rules, fields or steps as your process changes.\n• **Response and fix expectations:** agreed in writing before go-live, so both sides know what happens when a bot stops.\n• **Credential rotation:** bot passwords and keys rotated in the vault, and the bots checked afterwards.\n• **Version control and documentation:** every change is versioned, and the run guide and process document are kept up to date.\n• **Hypercare after each go-live:** a supervised period in which new bots are watched closely before they run alone.\n• **A regular report:** the measures below, reviewed with you.',
        'These are the measures we review, because each one points to a specific fix:',
        '• **Success rate:** the share of items each bot completes without help. A sudden drop usually means a screen changed.\n• **Exception reasons:** why items went to a person. Repeated reasons are usually a rule to add or a data problem upstream.\n• **Run failures and restarts:** how often a run stopped, and whether it recovered on its own.\n• **Time to fix:** how long a broken bot stayed broken after a change.\n• **Work still done by hand:** items people still enter themselves, and why.\n• **Retirement candidates:** bots that can be replaced by an API or vendor feature that has since become available.',
        '• **Choose a project** when you have an IT team ready to own bots, the screens rarely change, and you already hold platform licenses.\n• **Choose managed RPA** when you would rather not manage bots, the systems change often, or you want to start with one task and add more as each proves its value.\n• **Either way,** the bot designs, documentation and run logs are yours. If you move bots in-house later, we hand everything over. Bots can run on machines you control if your data must stay in your environment.',
      ],
    },

    // ========== COST AND ROI ==========
    {
      type: 'text',
      eyebrow: 'Cost and ROI',
      tone: 'ink',
      heading: 'What Robotic Process Automation Services Cost, and How to Judge the Return',
      content: [
        'We do not publish fixed prices, because one bot can be a simple portal download and another a task across several systems with many exceptions. Every proposal ties the fee to deliverables: the design, the build and any ongoing service. The automation audit itself is free.',
        'What you pay for, and to whom:',
        '• **RPA platform licensing:** paid by you directly to the vendor: per user, per bot or by quote, depending on the platform (see the platform table above).\n• **Development and implementation:** paid to us for discovery, design, the build, testing and deployment.\n• **Infrastructure:** machines or virtual machines for unattended bots, and any hosting, on your own account or in the vendor\'s cloud.\n• **Ongoing support:** monitoring, maintenance and fixes after screen changes, done by your team or by us as a managed service.\n• **Exception handling:** the time your people spend on items the bot sends back. It is a running cost, not a one-off.',
        'What makes a bot cheaper or more expensive to build and run:',
        '• **The workflow:** the number of applications, screens and steps, and how often exceptions occur.\n• **Data quality:** clean, consistent inputs need fewer checks than messy ones.\n• **API availability:** every step that can use an API is cheaper to run and less fragile than a screen step.\n• **Authentication:** multi-factor sign-in, verification challenges and short password lifetimes add work, and some portals cannot be automated at all.\n• **Environment:** virtual desktops such as Citrix, and orchestration of many bots, take longer to build and test.\n• **How often screens change:** screens that change often mean more fixes each year.',
        'To judge the return, measure the task as it runs today before anything is built: items per month, minutes per item, the error and rework rate, and the share of items that are exceptions. Then use your own figures rather than industry averages:',
        '• **Potential annual benefit** = annual manual effort saved + rework and error correction avoided + other measurable benefits, such as faster processing that you can put a value on.\n• **Annual cost** (the total cost of ownership) = licenses + infrastructure + maintenance, monitoring and support, plus the build cost spread over the bot\'s expected life.\n• **Manual effort saved** = items per year × minutes per item × the share the bot can complete × the loaded hourly cost, minus the time people spend on exceptions.',
        'After launch, the same figures show whether a bot is paying its way: items completed without help, the exception rate, hours actually released, bot utilization (how much of the licensed bot time is used) and maintenance hours.',
        'Prioritize tasks that are frequent, high in volume, rule-stable and error-prone, and simple to implement. A task that runs a few times a month, or depends on screens that change often, rarely pays back. The method is the same as for any automation; our guide to [workflow automation ROI](/blog/workflow-automation-roi) works through a full example. In the [free automation audit](/free-automation-audit) we work through these numbers with you and tell you which tasks suit a bot, which need an integration and which to leave alone.',
        '**Platform pricing sources, checked 17 December 2026:** [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing), [Power Automate license types](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types), [UiPath pricing](https://www.uipath.com/pricing), [Automation Anywhere licensing](https://docs.automationanywhere.com/r/automation-360/cloud-licensing-faq) and [Automation credits](https://docs.automationanywhere.com/r/automation-360/license-ai-agents), [SS&C Blue Prism platform](https://www.blueprism.com/platform/), [Blue Prism WorkHQ changes](https://documentation.blueprism.com/workhq/en-us/whats-changed.htm) and [Sema4.ai on its Robocorp acquisition](https://www.prnewswire.com/news-releases/sema4-ai-raises-30-5-million-to-bring-open-source-powered-ai-to-mission-critical-enterprise-work-302047158.html).',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on RPA',
      subheading: 'Every engagement starts with the free automation audit. Scope and terms are agreed per project. We work remotely with businesses in the United States, the United Kingdom and Pakistan.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit (RPA feasibility check)',
          columns: [
            'A 30-minute call in which we map one process with you and give a plain answer: bot, integration, both or leave it alone, with the likely exceptions and the access an automation would need. If you have several candidates, we help you choose where to start.',
            'Teams that want an outside view before spending anything.',
          ],
        },
        {
          title: 'Single bot pilot',
          columns: [
            'A proof of concept: one task automated end to end, tested on real cases and run under supervision before it runs alone.',
            'Teams new to RPA who want proof before scaling.',
          ],
        },
        {
          title: 'Managed RPA services',
          columns: [
            'Bots built, hosted or managed, monitored and fixed for you, on terms agreed per project.',
            'Businesses without in-house RPA developers.',
          ],
        },
        {
          title: 'Review, repair and take over existing bots',
          columns: [
            'Existing bots reviewed, stabilized and documented, then run by us or handed back.',
            'Bots that break often or never reached production.',
          ],
        },
        {
          title: 'RPA consulting only',
          columns: [
            'Task assessment, platform choice and a design your own team can build. See [AI strategy and advisory](/services/ai-strategy-advisory).',
            'Companies with internal developers.',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than build a bot that breaks every week. We are probably not the right partner if:',
        '• **The systems already have APIs.** We will build an [integration](/services/data-and-integration) instead, and tell you why.\n• **You want a bot to get around a site\'s terms.** We do not automate access that a portal or platform prohibits, or scrape data you are not entitled to.\n• **You need an enterprise automation center of excellence.** Programs with hundreds of bots and their own governance teams need a large RPA partner.\n• **The screens change every few weeks.** The bot would cost more to maintain than the work it saves.\n• **You want bots to make decisions about customers or staff.** Bots prepare and record the work; people decide.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Build Bots In-House, Hire a Freelancer, or Work With an RPA Services Company',
      subheading: 'Three common routes to working bots, with what each does well and where it falls short. ClickMasters AI Automation is the AI automation practice of ClickMasters, founded in 2022, with 1,000+ projects delivered across the company.',
      columns: ['Route', 'Strengths', 'Trade-offs', 'Best when'],
      items: [
        {
          title: 'Build bots in-house',
          columns: [
            'Lowest cash cost if you already hold licenses. Your team knows the screens, the exceptions and the history, and keeps full control.',
            'Needs someone with time for production set-up, monitoring and fixes alongside their day job. Without dedicated bot accounts, bots can end up tied to one person\'s login.',
            'You hold platform licenses, someone on the team has RPA skills, and the tasks are few and stable.',
          ],
        },
        {
          title: 'Hire a freelance RPA developer',
          columns: [
            'Quick to start, and often the cheapest way to get a single, well-defined bot built.',
            'Scope varies by engagement: agree up front who handles monitoring, credentials and fixes after a screen change.',
            'One bot on stable screens, with someone in-house to own it after delivery.',
          ],
        },
        {
          title: 'Work with a robotic process automation company such as ClickMasters',
          columns: [
            'An RPA development company that checks feasibility first, then builds production bots: exceptions to people, monitoring and maintenance, in accounts you own.',
            'Costs more up front than a quick script, needs time from the person who does the task today, and adds an outside team to coordinate with.',
            'Several tasks or systems, bots that must run unattended, and no in-house time to build, monitor and fix them.',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [business process automation services](/services/business-process-automation), [AI workflow automation](/services/ai-workflow-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [AI agent development](/services/ai-agent-development), [AI voice agents](/services/ai-voice-agents) and [custom AI development](/services/custom-ai-development).\n• **Documents:** [AI document processing](/products/ai-document-data-intelligence/ai-document-processing-software), [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software), [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) and [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).\n• **Solutions:** [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation) and [customer support automation](/solutions/customer-support-automation).\n• **By industry and team:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [HR automation](/products/ai-hr-recruitment/ai-hr-automation), [healthcare](/industries/ai-automation-for-healthcare) and [e-commerce](/industries/ai-automation-for-ecommerce).\n• **Guides:** [processes suitable for RPA](/blog/processes-suitable-for-rpa), [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation), [how to automate a business process](/blog/how-to-automate-a-business-process) and [workflow automation ROI](/blog/workflow-automation-roi).\n• **About us:** [how we work](/about), or [contact the team](/contact) with a question.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Robotic Process Automation Services FAQs',
      items: [
        {
          title: 'What are robotic process automation services?',
          description:
            'Robotic process automation (RPA) uses software bots to do repetitive, rule-based tasks through the same screens a person uses: signing in, reading fields, typing, clicking and saving. RPA services cover the work around the bots: deciding which tasks suit them, designing and building them, connecting them with your systems, deploying them securely, and monitoring and maintaining them.',
        },
        {
          title: 'What types of business processes can RPA automate?',
          description:
            'Rule-based screen work with stable inputs: copying data between systems, invoice and order entry, record updates, account set-up, file downloads, reconciliations and scheduled reports. Processes that change case by case or rely on judgment are a poor fit on their own.',
        },
        {
          title: 'How is RPA different from AI automation?',
          description:
            'RPA follows fixed rules on structured inputs. AI automation handles unstructured inputs such as emails and documents and makes probabilistic judgments that need checks. They work well together: AI reads and classifies, a bot or integration enters the data, and a person approves anything that matters.',
        },
        {
          title: 'Can you maintain or improve RPA bots we already have?',
          description:
            'Yes. We review existing bots first and tell you which to keep, which to fix and which to replace, then stabilize and document them, and run them for you or hand them back. AI can usually be added around a bot that already works: an AI step reads the emails or documents, its output is checked, and the bot enters the result as it does today.',
        },
        {
          title: 'What is the difference between attended and unattended RPA?',
          description:
            'An attended bot runs on a person\'s computer when they start it, as part of their work. An unattended bot runs on its own on a dedicated machine, from a schedule, a queue or a trigger. Unattended bots need their own accounts, a credential vault, monitoring and the right licenses.',
        },
        {
          title: 'Can RPA work with legacy software?',
          description:
            'Yes, that is where it is most useful. Bots work through the same screens your team uses, so they can enter and read data in older desktop applications. Virtual desktops such as Citrix need extra testing, because the bot may see only an image of the screen.',
        },
        {
          title: 'Can RPA integrate with ERP and CRM systems?',
          description:
            'Yes. Bots can enter and read data in ERP and CRM screens. Where those systems have APIs, we use the API for that part instead, because it is faster and does not break when screens change, and keep the bot for the steps that need it.',
        },
        {
          title: 'How much do RPA development services cost?',
          description:
            'It depends on the number of applications and screens, how stable they are, the exceptions, attended or unattended running, AI steps and whether you choose a project or a managed service. We do not publish fixed prices. Platform licenses are paid by you to the vendor.',
        },
        {
          title: 'What happens in the free automation audit?',
          description:
            'It is a free 30-minute call about one process, which for RPA is a feasibility check. Add a line in the form about the task: the software it uses, how often it runs and rough volumes. We then contact you to arrange the call. In it we go through the task with you, check whether an API, import or vendor feature would do the job, and note the likely exceptions and the access a bot would need. You get a plain answer: bot, integration, both or leave it, and a written proposal if there is a fit. The call is advice, not a technical audit of your systems: we do not need system access, and nothing is built. There is no obligation.',
        },
        {
          title: 'How long does RPA implementation take?',
          description:
            'It depends on the number of systems and screens, the exceptions, and how quickly test environments and bot accounts are ready. A single portal download is much quicker than a task across three desktop applications. The timeline is agreed in your proposal.',
        },
        {
          title: 'Is RPA suitable for small businesses?',
          description:
            'Sometimes. It pays off when a task is frequent and rule-based and the system has no API. Many small businesses run tools with good APIs, where an integration is cheaper. Microsoft lets Windows users build and run desktop flows by hand without a paid license, which can be a low-cost start.',
        },
        {
          title: 'How are RPA bots monitored and maintained?',
          description:
            'Every run is logged, failures and rising exception counts raise alerts to a named owner, and success rates are reviewed regularly. When an application changes, the affected bot is updated, tested and released. Under a managed service we do this for you.',
        },
        {
          title: 'What happens when an RPA bot encounters an error?',
          description:
            'It stops that item rather than guessing, saves a screenshot and the reason, and sends it to a person. Technical failures, such as a slow screen, can be retried a set number of times. Data problems, such as an unknown customer, go straight to a person.',
        },
        {
          title: 'Does RPA replace employees?',
          description:
            'It replaces copying, typing and clicking, not the people who understand the work. The person who did the task usually handles the exceptions, checks the results and moves to work that needs judgment. We design bots with them, because they know the odd cases.',
        },
        {
          title: 'Which RPA platform should a business choose?',
          description:
            'The one that fits your systems, volumes, security rules and team. Power Automate is often natural for Microsoft 365 businesses; UiPath, Automation Anywhere and Blue Prism suit larger programs; coded automation suits developer teams. If you already pay for a platform, start there.',
        },
        {
          title: 'What is the difference between RPA and API integration?',
          description:
            'An API integration connects systems directly through interfaces the vendor supports, so it is faster, cheaper to run and unaffected by screen changes. RPA works through the screens a person uses, so it can reach systems with no API, import or vendor feature. Use an integration wherever one exists, and RPA for the steps where none does.',
        },
        {
          title: 'When should a business avoid RPA?',
          description:
            'When the system has an API or import, the screens change every few weeks, the task runs only a few times a month, inputs vary case by case with no AI step to read them, or a portal\'s terms prohibit automated access. An integration, a vendor feature or a checklist is then the better choice.',
        },
        {
          title: 'How secure are RPA bots?',
          description:
            'As secure as the controls around them. Each bot gets its own account with only the access its task needs, logins stay in a credential vault, every action is logged, and payments and approvals wait for a person. No bot or platform is secure or compliant by default: it depends on your setup.',
        },
        {
          title: 'What is managed RPA, or RPA as a service?',
          description:
            'A model where we build your bots and keep running them: hosting or managing the machines, monitoring every run and fixing bots when screens or rules change, under an agreed service level and a monthly plan. The designs, documentation and logs remain yours.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Business Processes Are Ready for RPA',
      subheading:
        'Send a short description of one process: the software involved, how often it runs, rough volumes and the bottlenecks you already know about. We contact you to arrange a 30-minute call, map the process with you, and tell you whether it suits a bot, an integration, both or neither, with the exceptions and access it would need. If there is a fit, you get a scoped proposal. There is no obligation.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
