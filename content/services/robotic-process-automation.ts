// content/services/robotic-process-automation.ts
// Service page: /services/robotic-process-automation (child of the AI Automation pillar, /services/ai-automation).
// Rewritten 5 Dec 2026; revised 11 Dec 2026 from a 20-phase SEO brief; revised again 12 Dec 2026 (round 2: SERP and
// competitor research, fresh fact check, consolidation). Package: content/seo-content/robotic-process-automation-seo (round-2 files).
// Primary keyword: "robotic process automation services" (the done-for-you service), with RPA services, RPA development,
// consulting, implementation and integration services, managed RPA services, RPA as a service and custom RPA solutions.
// NOT targeted here (owned elsewhere, linked instead): business process automation (/services/business-process-automation);
// AI workflow automation (/services/ai-workflow-automation); document extraction and IDP (/products/ai-document-data-intelligence/*);
// intelligent process automation (its product page); AI agents (/services/ai-agent-development); "BPA vs RPA" and
// "RPA vs workflow automation" (/blog/bpa-vs-rpa-vs-workflow-automation, linked from the five-questions section and the FAQ).
// Positioning: RPA is recommended where screen work cannot be done through an API, import or vendor feature; the page
// says so, compares RPA with API, AI, IDP and agents, and treats them as complementary.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner status or
// certifications. No case studies or testimonials exist for RPA; the worked example is labelled as an illustration.
// Platform facts re-verified on vendor pages on 11, 12 and 17 Dec 2026 (file 06, fact-check-round-2). Not stated
// (unverified or conflicting): Power Automate trial length, Automation Anywhere current bot-runner license terms, a
// "least privilege" quote from either vendor, a default retention period for desktop flow run history.
// 18 Dec 2026 (verification brief Stage 6): 58-word direct answer opening with the singular keyword; "Why Choose" and
// "Choosing the Right RPA Platform" sections and 8 repeated FAQs removed; RPA vs BPA vs workflow FAQ added.
// 18 Dec 2026 (roadmap AIA-03): H1 now uses the singular "Robotic Process Automation Service" (the title keeps the
// plural); cut to about 3,000 words: tables reduced to the columns buyers need, the eight-stage table turned into a
// list, the in-house/freelancer/us comparison removed, security, reliability, managed RPA and cost condensed. The
// RPA vs BPA FAQ now links to the comparison post. Every fact that remains is unchanged from the checked version.
// 28 Dec 2026: "bot run log" worked in (reliability bullet, managed RPA, FAQ); "How to Compare RPA Service Providers" questions section added (neutral, no claims); primary keyword moved first in keywords; opening sentence uses the plural. H1 stays singular (AIA-03).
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
    'Robotic Process Automation Services from Clickmasters AI Automation: custom RPA bots for legacy systems, ERPs and portals, built, integrated and managed after an API check.',
  schema: { serviceType: 'Robotic process automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-19',
  singleTables: true,
  conversion: {
    "formIntro": "No pitch. A free 30-minute call about one repetitive screen task: the systems, how often it runs and rough volumes. We check for an API first.",
    "messagePlaceholder": "Which systems? e.g. supplier portal to desktop ERP (optional)",
    "barNote": "Free audit: bot, integration or neither",
    "barText": "Discuss a Task"
  },
  title: 'Robotic Process Automation Services | Clickmasters',
  metaDescription:
    'Robotic process automation services from Clickmasters: custom RPA bots for legacy systems, ERPs and portals, built and managed after an API check.',
  keywords:
    'robotic process automation services, robotic process automation service, RPA services, RPA development services, RPA consulting services, RPA implementation services, managed RPA services, RPA support and maintenance, RPA integration services, custom RPA solutions, attended and unattended RPA, legacy system automation, RPA development company',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Robotic Process Automation Service for Legacy Systems and Portals',
      subheading:
        'Our robotic process automation services build and run software bots that do repetitive, rule-based screen work, such as copying data between systems and entering invoices and orders, in legacy applications, ERPs and portals with no usable API. We check for an API or import first, then build production bots with secure logins and exceptions sent to a person.',
      stats: [
        { label: 'API CHECK FIRST', value: 'A bot only where no API or import will do' },
        { label: 'BUILT TO RUN', value: 'Vaulted logins, checks after every step, exceptions to people' },
        { label: 'YOURS', value: 'Bot designs, documentation and run logs you own' },
        { label: 'START', value: 'A free 30-minute automation audit of one process: bot, integration or leave it' },
      ],
      ctas: [
        { text: 'Discuss a Legacy-System Task', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-order-entry-from-a-supplier-portal-into-a-legacy-erp' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Robotic Process Automation Services at a Glance',
      content: [
        '• **What we do:** consult, build, integrate, deploy and run software bots for repetitive screen work.\n• **Where RPA fits best:** stable, rule-based tasks in desktop applications, portals and legacy systems with no usable API or import. If a system can be connected directly, an [integration](/services/data-and-integration) is cheaper to run and less likely to break.\n• **Attended or unattended:** attended bots run on a person\'s computer when they start them; unattended bots run on a dedicated machine on a schedule, with monitoring because nobody is watching.\n• **How it runs:** as a one-off project your team takes over, or as a managed service where we host, monitor and fix the bots.\n• **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What RPA is',
      tone: 'paper',
      heading: 'What Robotic Process Automation Is and What It Can Do',
      content: [
        'An RPA bot is a set of steps that a computer performs on screen. It opens an application, signs in, finds a record, reads or types values, checks the result and moves to the next item. Microsoft and UiPath both describe RPA as working through application user interfaces in a similar way to a human user.',
        'RPA works best when the rules are predictable and the inputs are stable: the same screens, the same fields and clear rules for what counts as an exception. It is a poor fit when the process changes from case to case, when inputs are free text or varied documents, or when the systems already have reliable APIs. Combining RPA with an AI step that reads emails and documents is often called [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).',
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
      subheading: 'Bought together as one project or separately.',
      columns: ['Service', 'What the work is', 'What you receive'],
      items: [
        {
          title: 'RPA consulting and process discovery',
          columns: [
            'We map the task with the person who does it, count volumes and exceptions, and check each step for a sturdier route such as an API or import.',
            'A ranked task list with a bot, integration or leave-it recommendation for each, and a platform recommendation.',
          ],
        },
        {
          title: 'RPA bot development (attended and unattended)',
          columns: [
            'Custom RPA development for Windows desktop applications, web portals, legacy and terminal applications, and tested virtual desktops.',
            'Bots tested on real past cases, with documentation of every step and exception.',
          ],
        },
        {
          title: 'RPA integration services',
          columns: [
            'Bots combined with APIs, databases and imports, so the bot handles only the screens that need it. For whole processes across teams, see [business process automation services](/services/business-process-automation).',
            'One working flow in which each step uses the sturdiest route available.',
          ],
        },
        {
          title: 'Managed RPA services',
          columns: [
            'We monitor runs, fix bots when applications change, rotate credentials and adjust workflows as your rules change.',
            'Monitored bots and a regular report on success rates and exceptions.',
          ],
        },
      ],
    },

    // ========== USE CASES ==========
    {
      type: 'grid',
      eyebrow: 'Use cases',
      tone: 'paper',
      heading: 'Business Processes You Can Automate With RPA',
      subheading:
        'Common starting points. Each is checked for a better route, such as an API, first, and none comes with a promised saving.',
      columns: ['Process', 'What the bot does', 'Sent to a person'],
      items: [
        {
          title: 'Invoice entry and matching',
          columns: [
            'Enters invoice data from a structured source into the accounting system, matches it to the order and posts it for approval. See [invoice automation](/solutions/invoice-automation).',
            'Price or quantity differences, unknown suppliers and every approval.',
          ],
        },
        {
          title: 'Reconciliation and reports',
          columns: [
            'Downloads bank statements, lists matches and differences against the ledger, and assembles the report pack.',
            'Unmatched items and sign-off. See [finance and accounting](/industries/ai-automation-for-finance-accounting).',
          ],
        },
        {
          title: 'HR onboarding and payroll changes',
          columns: [
            'Creates accounts and records in several systems from the approved starter form, and enters approved payroll changes. See [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation). In apps with no API, a bot can also read user and role screens for a [user access review](/blog/user-access-review-automation).',
            'Missing documents, access outside the role template, pay calculations and sign-off.',
          ],
        },
        {
          title: 'Supplier, carrier and government portals',
          columns: [
            'Signs in with credentials from the vault, downloads or submits routine items and files them, where the portal’s terms allow automated access.',
            'Verification challenges and any submission that needs a declaration or signature.',
          ],
        },
        {
          title: 'Contact center after-call work',
          columns: [
            'An attended bot, started by the agent, gathers account details into one view and writes the confirmed call outcome into each system. It never speaks to customers; for that, see [AI voice agent development](/services/ai-voice-agents).',
            'The conversation itself, and refunds or credits.',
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
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      example: {
        "label": "Illustrative example",
        "situation": "A wholesaler whose customers order on a trading portal, while the warehouse runs on a desktop ERP with no API.",
        "challenge": "Two people spend each morning copying orders from the portal into the ERP by hand.",
        "approach": "Once it is confirmed there is no feed or import and the portal’s terms allow it, an unattended bot collects new orders, validates them and enters them in the ERP.",
        "systems": [
          "Trading portal (web)",
          "Desktop ERP with no API",
          "Credential vault",
          "RPA platform and work queue",
          "Customer and product master data",
          "Exception inbox for the sales administrator"
        ],
        "checks": [
          "API, feed and import options checked before any bot is built",
          "Each order checked against the customer list, product codes and the address on file",
          "Totals on the ERP screen compared with the portal after entry",
          "A screen that fails to load, or a rejected value, stops that item with a screenshot",
          "Logins come from the vault, never from the bot script"
        ],
        "benefits": [
          "Orders are entered without two people copying them each morning",
          "Mismatched orders reach the sales administrator with the reason attached",
          "Every order has a log entry, and every exception a screenshot",
          "Staff time moves to the orders that need judgment"
        ],
        "oversight": [
          "The bot never fixes data it does not recognize; a person does",
          "Screen changes in the portal or the ERP mean bot maintenance",
          "If the portal adds an order feed, an integration should replace the bot",
          "Access stays within the portal’s terms for the customer’s own account"
        ]
      },
      visuals: [
        {
          "kind": "before-after",
          "title": "Order entry, before and after the bot",
          "before": {
            "title": "Today: copied by hand",
            "items": [
              "Staff sign in to the portal each morning",
              "Each order is read and copied by hand",
              "Product codes and addresses are checked by eye",
              "Orders are typed into the ERP",
              "Errors surface when the goods ship"
            ]
          },
          "after": {
            "title": "Bot with exceptions to a person",
            "items": [
              "The bot signs in with vaulted credentials",
              "New orders go into a work queue",
              "Each order is validated against master data",
              "The bot enters it and compares the on-screen totals",
              "Exceptions go to the sales administrator with a screenshot"
            ]
          },
          "note": "Illustrative comparison drawn from the example above. It shows how the work moves, not measured results."
        },
        {
          "kind": "run-log",
          "title": "Bot run log: morning order queue",
          "meta": [
            "Queue run 07:00 (synthetic)",
            "Four orders found",
            "Unattended bot"
          ],
          "steps": [
            {
              "label": "Sign in to the portal",
              "actor": "Bot",
              "detail": "Credentials retrieved from the vault; session opened.",
              "status": "done"
            },
            {
              "label": "Order ORD-5531",
              "actor": "Bot",
              "detail": "Validated and entered; the ERP total matches the portal.",
              "status": "done"
            },
            {
              "label": "Order ORD-5532",
              "actor": "Bot",
              "detail": "Validated and entered; the ERP total matches the portal.",
              "status": "done"
            },
            {
              "label": "Order ORD-5533",
              "actor": "Bot",
              "detail": "Product code not found in the ERP. Item stopped and a screenshot saved.",
              "status": "stopped"
            },
            {
              "label": "Order ORD-5533",
              "actor": "Person",
              "detail": "Sales administrator checks the code with the customer and enters the order.",
              "status": "waiting"
            },
            {
              "label": "Order ORD-5534",
              "actor": "Bot",
              "detail": "Validated and entered; the ERP total matches the portal.",
              "status": "done"
            },
            {
              "label": "Close the run",
              "actor": "Bot",
              "detail": "Log written: three entered, one passed to a person. Session closed.",
              "status": "done"
            }
          ],
          "note": "Synthetic data for demonstration: order numbers and times are invented. It shows what a bot run log records, not a client system."
        }
      ],
      content: [
        'This example is an illustration, not a client case. A wholesaler\'s customers place orders on a trading portal, while the warehouse runs on a desktop ERP with no API, and two people spend each morning copying orders across.',
        '1. **Check for a better route:** the portal has no order feed, the ERP has no usable import, and the portal\'s terms allow automated access for the customer\'s own account.\n2. **Collect:** an unattended bot signs in with credentials from the vault and adds each new order to a work queue.\n3. **Validate:** each order is checked against the customer list, product codes and the address on file; mismatches go to the sales administrator.\n4. **Enter:** the bot creates the order in the ERP and checks the totals on screen match the portal.\n5. **Handle exceptions:** if a screen does not load or a value is rejected, the bot stops that item, saves a screenshot and passes it to a person.',
              ],
    },

    // ========== COMPARISON OF APPROACHES ==========
    {
      type: 'grid',
      eyebrow: 'RPA vs API vs AI',
      tone: 'ink',
      heading: 'RPA vs API Integration vs AI Automation vs Document Processing vs AI Agents',
      subheading:
        'They are not rivals: most good automations combine two or three, with each step handled by the sturdiest option available.',
      columns: ['Approach', 'Best fit', 'Watch out for'],
      items: [
        {
          title: 'Robotic process automation (RPA)',
          columns: ['Legacy desktop apps and portals with no usable API', 'A changed screen breaks a step. Needs bot accounts, machines and monitoring'],
        },
        {
          title: 'API integration',
          columns: ['Any system with a usable API. See [data and integration services](/services/data-and-integration)', 'Needs an API, credentials and someone to maintain it'],
        },
        {
          title: 'AI workflow automation',
          columns: ['Reading or writing language within a defined workflow. See [AI workflow automation services](/services/ai-workflow-automation)', 'Probabilistic: outputs need checks and low-confidence results go to a person'],
        },
        {
          title: 'Intelligent document processing',
          columns: ['Pulling fields out of invoices, forms and scans. See [AI document processing](/products/ai-document-data-intelligence/ai-document-processing-software)', 'Accuracy depends on document quality and variety'],
        },
        {
          title: 'AI agents',
          columns: ['Varied multi-step tasks that need some judgment. See [AI agent development services](/services/ai-agent-development)', 'The least predictable option. Needs tight permissions and logging'],
        },
      ],
    },

    // ========== DECISION FRAMEWORK ==========
    {
      type: 'text',
      eyebrow: 'Should you use RPA?',
      tone: 'paper',
      heading: 'Is RPA the Right Tool for This Task?',
      content: [
        'A common cause of RPA disappointment is using a bot where something sturdier would have worked. We ask these questions about each task in the free audit, in this order:',
        '1. **Does the system have an API, import or vendor feature?** If yes, integrate instead.\n2. **Are the screens stable?** If they change every few weeks, a bot would cost more to maintain than it saves.\n3. **Does the task run often enough?** A task that runs a few times a month is usually better served by a checklist.\n4. **Do the portal’s terms allow automated access?** If not, we do not automate it.\n5. **Are the inputs documents or free text?** Add an AI step that reads them and checks the values; the bot enters the result, and uncertain items go to a person.',
        'To rank a list of tasks, use our guide on [how to identify processes suitable for RPA](/blog/processes-suitable-for-rpa). To see where RPA sits next to workflow automation and whole-process automation, read [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation).',
      ],
      figure: fig(
        'rpa-decision',
        'Five questions before building an RPA bot: if the system has an API or import, integrate instead; if the screens change often, ask the vendor or keep it manual; if the task runs only a few times a month, keep it manual with a checklist; if the portal\'s terms prohibit automated access, do not automate it; and if inputs are documents or free text, add an AI step that reads them before the bot enters the data.',
        1321
      ),
    },

    // ========== PLATFORMS ==========
    {
      type: 'grid',
      eyebrow: 'Platforms',
      tone: 'ink',
      heading: 'RPA Platforms: Power Automate, UiPath, Automation Anywhere, Blue Prism and More',
      subheading:
        'We choose by fit with your systems, licenses and team, starting with any platform you already pay for, and usually recommend a hybrid: integrations wherever an API exists and bots only where needed. Names are for comparison, not partnerships. Prices are US list prices, checked on 17 December 2026.',
      columns: ['Platform', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Microsoft Power Automate',
          columns: [
            'Businesses on Microsoft 365. Building desktop flows and running them by hand on your own Windows computer is included at no extra cost; attended runs triggered from the cloud need Premium, listed at $15 per user per month, paid yearly.',
            'Unattended bots need the Process plan, listed at $150 per bot per month, paid yearly, on a machine registered by a Premium user.',
          ],
        },
        {
          title: 'UiPath',
          columns: [
            'Higher volumes, complex desktop work and virtual desktops. Plans run from a free Community plan and Basic, from $25 per month, to Standard and Enterprise, priced through sales.',
            'UiPath now markets itself around agentic automation, so check which features you actually need.',
          ],
        },
        {
          title: 'Automation Anywhere and SS&C Blue Prism',
          columns: [
            'Organizations already standardized on them, or large programs wanting governed "digital workers".',
            'No prices are published; both are sold through sales.',
          ],
        },
        {
          title: 'Open-source and coded automation',
          columns: [
            'Developer teams and web portals, using code libraries such as the open-source RPA Framework.',
            'Needs developers to maintain it. See [custom AI development](/services/custom-ai-development).',
          ],
        },
      ],
    },

    // ========== ENTERPRISE SYSTEMS ==========
    // Evidence: content/seo-content/robotic-process-automation-seo/13-enterprise-systems-evidence-2026-12-19.md
    // (Microsoft Learn pages, quotes seen in full on 19 Dec 2026). Salesforce left out: no primary quote obtained.
    {
      type: 'text',
      eyebrow: 'Enterprise systems',
      tone: 'paper',
      heading: 'RPA for SAP, Oracle and Microsoft Dynamics',
      content: [
        'Large business systems are where bots and APIs most often meet, and the order we work in is the same each time: use the system\'s own API where it has one, and put a bot only on the screens that have none.',
        '• **SAP GUI for Windows.** Power Automate has SAP actions that launch the SAP GUI app, start and end transactions and work with screen elements by their SAP ID. They depend on SAP GUI scripting: Microsoft notes you "can\'t use SAP automation actions" without it. Scripting is switched on at the SAP server, which then needs a restart, and on each user\'s client, so your SAP Basis team is involved from the first week.\n• **Java-based desktop applications.** Power Automate for desktop supports UI automation in Java apps, but specific settings have to be enabled when it is installed. Older Java screens in Oracle and other suites fall here; we test them on your machines before quoting.\n• **Oracle cloud applications.** Oracle publishes REST APIs for Oracle Financials Cloud, so for cloud modules an integration usually beats a bot.\n• **Microsoft Dynamics 365.** Apps such as Dynamics 365 Sales and Customer Service store their data in Dataverse, whose Web API is a standard OData REST API, so records are read and written through it rather than through screens.',
        'Bots on any of these still break when screens change, so each one gets the monitoring and exception handling described below, and an owner on your side who hears about SAP or Oracle upgrades before they go live.',
        '**Sources, checked 19 December 2026:** [Microsoft: SAP actions in Power Automate](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sap), [Microsoft: enable SAP GUI scripting](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration), [Microsoft: SAP prerequisites](https://learn.microsoft.com/en-us/power-automate/guidance/rpa-sap-playbook/prerequisites), [Microsoft: automate Java applications](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java), [Oracle: REST APIs for Financials Cloud](https://docs.oracle.com/en/cloud/saas/financials/26c/farfa/index.html), [Microsoft: what is Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro) and [Microsoft: Dataverse Web API overview](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview).',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our RPA Development and Implementation Process: Eight Stages',
      content: [
        'Nothing moves to the next stage until you accept its deliverable. Timelines depend on the number of systems and screens and how quickly test environments and bot accounts are ready, so they are set in your proposal. See also [how we work on every project](/about/our-process).',
        '1. **Process discovery** with the person who does the task.\n2. **Process mapping,** screen by screen, in a document you approve.\n3. **Feasibility assessment:** bot, integration, hybrid or leave it manual.\n4. **Solution and platform design,** approved in writing.\n5. **Bot development and integration** with a credential vault, work queue and logging.\n6. **Testing** on real past cases, with your sign-off.\n7. **Deployment and hypercare:** supervised runs before the bot runs alone.\n8. **Monitoring and optimization,** with the bot updated or retired.',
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
        '• **Its own identity.** Each bot gets its own account with only the access its task needs, never a person\'s login, so its actions are separate in audit logs.\n• **Credentials in a vault.** Power Automate supports Azure Key Vault and CyberArk, and UiPath Orchestrator supports stores including Azure Key Vault, CyberArk, HashiCorp Vault and AWS Secrets Manager, so passwords can be rotated without editing the bot.\n• **Human approval checkpoints** for payments, changes to bank details and anything a customer will read.\n• **No way around your controls:** a bot goes through the application\'s own permission checks, never around them.\n• **Separate environments:** development, test and production are kept apart, and a bot is never edited live.',
        'We check each portal\'s terms before building. Where AI reads documents before a bot enters the data, the AI step only extracts values, which are checked against your records, because OWASP ranks prompt injection first (LLM01) in its Top 10 for LLM applications. Bot accounts, vaults and logs support GDPR and PCI DSS controls but do not make a process compliant on their own, and we do not provide legal advice.',
      ],
    },

    // ========== RELIABILITY ==========
    {
      type: 'text',
      eyebrow: 'Reliability',
      tone: 'paper',
      heading: 'Why a Good Bot Stops Instead of Guessing',
      content: [
        'A bot that carries on after something unexpected can enter the wrong value into hundreds of records before anyone notices. So every step checks its result, and anything unexpected stops that item and sends it to a person with a screenshot and the reason.',
        '• **Business and system exceptions.** A problem with the data, such as an unknown customer, goes to a person; a technical failure, such as a timeout, can be retried a set number of times.\n• **Retries that could duplicate work.** Before repeating any step that creates an order, invoice or payment request, the bot searches for the record. If it cannot tell, it stops and asks a person.\n• **Screens that change.** Power Automate can try fallback selectors, and UiPath\'s Object Repository keeps screen elements in one place, so a moved field is fixed once. Monitoring shows the failure the same day.\n• **A bot run log for every run.** The bot run log records each item the bot handled: start and end time, the result of every check, and the reason and screenshot for any item sent to a person. When something fails, it shows which item and which step.\n• **Virtual desktops.** Microsoft supports virtual desktop automation only in Windows remote desktop (RDP), RemoteApp, Citrix Desktop and Citrix Virtual Apps, so we test your environment first.',
        '**Sources, checked 17 December 2026:** [Microsoft: run unattended desktop flows](https://learn.microsoft.com/en-us/power-automate/desktop-flows/run-unattended-desktop-flows), [Microsoft: automate virtual desktops](https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops), [Microsoft: custom and fallback selectors](https://learn.microsoft.com/en-us/power-automate/desktop-flows/build-custom-selectors), [UiPath: credential stores](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-credential-stores), [UiPath: Object Repository](https://docs.uipath.com/studio/standalone/latest/user-guide/about-object-repository), [OWASP: LLM01:2026 prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/), [Power Automate pricing](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) and [UiPath pricing](https://www.uipath.com/pricing).',
      ],
    },

    // ========== MANAGED RPA ==========
    {
      type: 'text',
      eyebrow: 'Managed RPA',
      tone: 'secondary',
      heading: 'Managed RPA Services: Support and Maintenance After Launch',
      content: [
        'There are two ways to own bots. In a **project**, we build, test and deploy the bot and hand over the documentation for your team to run. With **managed RPA services**, also called RPA as a service, we keep running the bots: monitoring every run, fixing bots when a screen, portal or login changes, rotating credentials, and reporting success rates, exception reasons, failures and bots that could be retired in favour of an API, all taken from the bot run log. Response and fix expectations are agreed in writing before go-live.',
        'Either way, the bot designs, documentation and the full bot run log history are yours, and bots can run on machines you control.',
      ],
    },

    // ========== COST AND ROI ==========
    {
      type: 'text',
      eyebrow: 'Cost and ROI',
      tone: 'ink',
      heading: 'What Robotic Process Automation Services Cost, and How to Judge the Return',
      content: [
        'We do not publish fixed prices, because one bot can be a simple portal download and another a task across several systems with many exceptions. You pay the platform vendor for licenses, us for discovery, design, the build and any managed service, and for the machines unattended bots run on. Your people\'s time on exceptions is a running cost too.',
        'The cost rises with the number of applications, screens and exceptions, messy inputs, multi-factor sign-in, virtual desktops and screens that change often, and falls with every step that can use an API instead.',
        'To judge the return, measure the task as it runs today: items per month, minutes per item, the error and rework rate and the share of exceptions. **Manual effort saved** = items per year × minutes per item × the share the bot can complete × the loaded hourly cost, minus the time people spend on exceptions. Compare that with licenses, infrastructure, maintenance and the build cost spread over the bot\'s life, as in our guide to [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== CHOOSING A PROVIDER ==========
    {
      type: 'text',
      eyebrow: 'Choosing a provider',
      tone: 'secondary',
      heading: 'How to Compare RPA Service Providers: Questions to Ask Any of Them',
      content: [
        'Whether you speak to us, a platform vendor’s partner or a freelancer, the same questions separate a provider who builds bots that last from one who builds demos. Ask each of them:',
        '• **Do you check for an API, import or vendor feature first?** A provider who never says "you do not need a bot for this" is selling bots, not solving the task.\n• **Which platforms do you work with, and why this one for us?** The answer should start from your systems, licenses and team, not from the provider’s favourite tool.\n• **How do bots handle exceptions?** Ask to see how a bot stops on an unexpected screen or value, and who receives the item and the screenshot.\n• **Where do credentials live?** Logins should sit in a vault or credential store, with bot accounts separate from people’s accounts.\n• **What do we get to keep?** Bot designs, documentation and the bot run log should be yours, and bots should be able to run on machines you control.\n• **What happens when a screen changes?** Ask who fixes it, how quickly, and whether that is in the price or billed separately.\n• **How will we measure the result?** A good provider measures the task before the build, so the return can be checked afterwards.',
        'Our answers to each of these are on this page. If a provider cannot answer them clearly, that tells you more than any case study.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on RPA',
      subheading: 'Every engagement starts with the free automation audit. Scope and terms are agreed per project. We work remotely with businesses in the United States, the United Kingdom and Pakistan.',
      columns: ['Engagement', 'What you get'],
      items: [
        { title: 'Free automation audit', columns: ['A 30-minute call about one process with a plain answer: bot, integration, both or leave it alone.'] },
        { title: 'Single bot pilot', columns: ['One task automated end to end, tested on real cases and run under supervision before it runs alone.'] },
        { title: 'Managed RPA services', columns: ['Bots built, hosted or managed, monitored and fixed for you.'] },
        { title: 'Review and take over existing bots', columns: ['Existing bots stabilized and documented, then run by us or handed back.'] },
        { title: 'RPA consulting only', columns: ['Task assessment, platform choice and a design your own team can build. See [AI strategy and advisory](/services/ai-strategy-advisory).'] },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When an API, a Rebuild or No Bot Is the Better Answer',
      content: [
        '• **The systems already have APIs.** We will build an [integration](/services/data-and-integration) instead, and tell you why.\n• **You want a bot to get around a site\'s terms.** We do not automate access that a portal prohibits.\n• **You need an enterprise automation center of excellence** with hundreds of bots.\n• **The screens change every few weeks.** The bot would cost more to maintain than it saves.\n• **You want bots to make decisions about customers or staff.** Bots prepare and record the work; people decide.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI process automation services](/services/ai-automation), [business process automation services](/services/business-process-automation), [AI workflow automation services](/services/ai-workflow-automation) and [AI reporting automation](/services/ai-reporting-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [AI agent development services](/services/ai-agent-development), [custom AI development](/services/custom-ai-development), and [AI strategy consulting](/services/ai-strategy-advisory) to rank candidate processes before choosing between bots, integrations and AI.\n• **Documents:** [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [healthcare](/industries/ai-automation-for-healthcare), [e-commerce](/industries/ai-automation-for-ecommerce), [law firms](/industries/ai-automation-for-law-firms), [real estate](/industries/ai-automation-for-real-estate), [professional services](/industries/ai-automation-for-professional-services) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation).\n• **Guides:** [processes suitable for RPA](/blog/processes-suitable-for-rpa), [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) and [how to automate a business process](/blog/how-to-automate-a-business-process).\n• **About us:** [how we work](/about), or [contact the team](/contact) with a question.',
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
          title: 'What is the difference between RPA, BPA and workflow automation?',
          description:
            'Business process automation (BPA) automates a whole process from start to finish: its rules, approvals, exceptions and records. Workflow automation connects apps through their APIs, so a step in one system triggers steps in others. RPA uses a software bot to work an application\'s screens the way a person would. A BPA project usually uses workflow automation for most steps and RPA only where a system has no API, import or vendor feature. Our guide to [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) builds one process all three ways.',
        },
        {
          title: 'Can you maintain or improve RPA bots we already have?',
          description:
            'Yes. We review existing bots first and tell you which to keep, which to fix and which to replace, then stabilize and document them, and run them for you or hand them back. AI can usually be added around a bot that already works: an AI step reads the emails or documents, its output is checked, and the bot enters the result as it does today.',
        },
        {
          title: 'How much do RPA development services cost?',
          description:
            'It depends on the number of applications and screens, how stable they are, the exceptions, attended or unattended running, AI steps and whether you choose a project or a managed service. We do not publish fixed prices. Platform licenses are paid by you to the vendor.',
        },
        {
          title: 'What happens in the free automation audit?',
          description:
            'It is a free 30-minute call about one process, which for RPA is a feasibility check. We go through the task with you, check whether an API, import or vendor feature would do the job, and note the likely exceptions and the access a bot would need. You get a plain answer: bot, integration, both or leave it, and a written proposal if there is a fit. We do not need system access, and there is no obligation.',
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
          title: 'What is a bot run log?',
          description:
            'A bot run log is the record a bot writes on every run: when it started and finished, each item it processed, the result of every check, and why any item went to a person, with a screenshot. It lets you prove what the bot did, find the step that failed and measure success rates. We store the bot run log where you choose, and it stays yours.',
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
        'Send a short description of one process: the software involved, how often it runs and rough volumes. We arrange a 30-minute call, map the process with you, and tell you whether it suits a bot, an integration, both or neither. If there is a fit, you get a scoped proposal. There is no obligation.',
      cta: {
        text: 'Book a Free RPA Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
