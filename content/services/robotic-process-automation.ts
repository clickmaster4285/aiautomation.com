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
// 29 Dec 2026: page shortened and proof added. The screen-change figures are real output of
// public/downloads/rpa-screen-change-test.mjs.txt (if it changes, run it again and update them here and in the FAQ).
// "At a glance", "Not a fit" and the related links were merged into other sections; security and reliability are one section;
// sources are linked where they are used. Facts and vendor prices re-read on 29 Dec 2026.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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
    'robotic process automation services, robotic process automation service, RPA services, RPA development services, RPA consulting services, RPA implementation services, managed RPA services, RPA support and maintenance, RPA integration services, custom RPA solutions, attended and unattended RPA, legacy system automation, RPA development company, robotic process automation service providers, what is RPA development',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Robotic Process Automation Service for Legacy Systems and Portals',
      subheading:
        'Our robotic process automation services build and run software bots that do repetitive, rule-based screen work, such as copying data between systems and entering invoices and orders, in legacy applications, ERPs and portals with no usable API. We check for an API or import first, then build production bots with secure logins and exceptions sent to a person.',
      stats: [
        { label: 'API CHECK FIRST', value: 'A bot only where no API or import will do' },
        { label: 'BUILT TO STOP', value: 'Checks its work before saving, and hands exceptions to people' },
        { label: 'YOURS', value: 'Bot designs, documentation and run logs you own' },
        { label: 'START', value: 'A free 30-minute automation audit of one process: bot, integration or leave it' },
      ],
      ctas: [
        { text: 'Discuss a Legacy-System Task', link: '/free-automation-audit', primary: true },
        { text: 'See a worked example', link: '#example-order-entry-from-a-supplier-portal-into-a-legacy-erp' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What RPA is',
      tone: 'ink',
      heading: 'What Robotic Process Automation Is and What It Can Do',
      content: [
        'An RPA bot is a set of steps that a computer performs on screen. It opens an application, signs in, finds a record, reads or types values, checks the result and moves to the next item. It works best when the screens, fields and rules stay the same.',
        '• **Good fit:** stable, rule-based tasks in desktop applications, portals and legacy systems with no usable API or import.\n• **Poor fit:** work that changes from case to case, or free text and varied documents. Adding an AI step that reads them is often called [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).\n• **Attended bots** run on a person\'s computer when they start them.\n• **Unattended bots** run on a dedicated machine on a schedule, so they need monitoring because nobody is watching.',
        'RPA is one part of our [AI process automation services](/services/ai-automation). If a system can be connected directly, an [integration](/services/data-and-integration) is cheaper to run and less likely to break.',
      ],
      figure: fig(
        'bot-anatomy',
        'Anatomy of a production RPA bot: work arrives in a queue, the bot signs in with credentials from a vault, reads the screen and finds the record, enters or updates values, checks the result on screen, sends anything it cannot complete to a named person with a screenshot, and logs every item, with alerts when a run fails.',
        1117,
        'What separates a production bot from a demo: credentials in a vault, a check after every step, and exceptions sent to people.'
      ),
    },

    // ========== SCREEN CHANGE TEST ==========
    // Real output of public/downloads/rpa-screen-change-test.mjs.txt (29 Dec 2026, Node 24, Chrome): two identical
    // runs. Named 115/55/40/30, Checked 135/20/0/85, Recorded 75/65/100/0 (right/wrong/missed/stopped).
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'What Happens to an RPA Bot When the Screen Changes? We Tested It',
      subheading:
        'We gave bots 20 orders to type into a small order screen, then changed the screen in 12 ways without telling them. A bot that only finds the fields is compared with one that also checks its work. "Lost" means not saved, although the bot reported success.',
      columns: ['Change', 'Bot that only finds the fields', 'Bot that checks before and after saving'],
      items: [
        {
          title: 'All 12 changes (240 orders)',
          columns: [
            '115 right, 30 stopped. **55 wrong and 40 lost**, with no warning',
            '135 right, 85 stopped for a person. **20 wrong, none lost**',
          ],
        },
        {
          title: '12.50 is now read as 1250',
          columns: [
            '**10 of 20 saved with a wrong price**',
            'Those 10 stopped, because the total did not match',
          ],
        },
        {
          title: 'Default unit becomes a box of 10',
          columns: [
            '**All 20 saved at ten times the quantity**',
            'All 20 stopped',
          ],
        },
        {
          title: 'A pop-up covers the screen',
          columns: [
            '**All 20 lost.** The bot reported each one as done',
            'All 20 stopped',
          ],
        },
        {
          title: 'A label is reworded',
          columns: [
            'All 20 right',
            'All 20 stopped, although nothing was wrong. Caution costs some staff time',
          ],
        },
        {
          title: 'Default currency becomes euros',
          columns: [
            '**All 20 wrong**',
            '**All 20 wrong.** Nobody had told it to check the currency',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'A third bot, which replays recorded clicks, did worst: 75 right, 65 wrong and 100 lost. We chose the screen, bots and changes, so these are not real-world failure rates',
            '[Download the test](/downloads/rpa-screen-change-test.mjs.txt) (a short script; needs Node and Chrome)',
          ],
        },
      ],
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
            'Unmatched items and sign-off. See [finance and accounting](/industries/ai-automation-for-finance-accounting) and [AI reporting automation](/services/ai-reporting-automation).',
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
            'Verification challenges and any submission that needs a declaration or signature. Common in [healthcare](/industries/ai-automation-for-healthcare), [law firms](/industries/ai-automation-for-law-firms), [real estate](/industries/ai-automation-for-real-estate) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation).',
          ],
        },
        {
          title: 'Contact center after-call work',
          columns: [
            'An attended bot, started by the agent, gathers account details into one view and writes the confirmed call outcome into each system. It never speaks to customers; for that, see [AI voice agent development](/services/ai-voice-agents).',
            'The conversation itself, and refunds or credits. See also [e-commerce](/industries/ai-automation-for-ecommerce) and [professional services](/industries/ai-automation-for-professional-services).',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: Order Entry From a Supplier Portal Into a Legacy ERP',
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      visuals: [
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
        'This is an illustration, not a client case. A wholesaler\'s customers place orders on a trading portal, while the warehouse runs on a desktop ERP with no API. Two people spend each morning copying orders across. The portal has no order feed, the ERP has no usable import, and the portal\'s terms allow automated access for the customer\'s own account.',
        'An unattended bot signs in with credentials from a vault and puts each new order in a work queue. It checks the customer, product codes and address against the master data, enters the order, and compares the totals on screen with the portal. If a screen does not load or a value is rejected, the bot stops that item, saves a screenshot and passes it to the sales administrator. It never fixes data it does not recognize.',
        'When the portal or the ERP changes its screens, the bot needs maintenance. If the portal later adds an order feed, an integration should replace the bot.',
      ],
    },

    // ========== COMPARISON OF APPROACHES ==========
    {
      type: 'grid',
      eyebrow: 'RPA vs API vs AI',
      tone: 'paper',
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
          columns: ['Pulling fields out of invoices, forms and scans. See [AI document processing](/products/ai-document-data-intelligence/ai-document-processing-software), [AI data extraction](/products/ai-document-data-intelligence/ai-data-extraction-software) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing)', 'Accuracy depends on document quality and variety'],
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
      tone: 'secondary',
      heading: 'Is RPA the Right Tool for This Task?',
      content: [
        'A bot often disappoints because something sturdier would have worked. We ask five questions about each task in the free audit, in the order shown. A task that fails one gets a different answer: an integration, a vendor feature, a checklist or no automation.',
        'We also turn some work down. We do not automate access that a site\'s terms prohibit, and we do not let bots make decisions about customers or staff. If you need an automation center of excellence running hundreds of bots, a larger firm fits better.',
        'To rank a list of tasks, use our guide on [how to identify processes suitable for RPA](/blog/processes-suitable-for-rpa). To see where RPA sits next to workflow automation and whole-process automation, read [BPA vs RPA vs workflow automation](/blog/bpa-vs-rpa-vs-workflow-automation) and [how to automate a business process](/blog/how-to-automate-a-business-process).',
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
        'We start with any platform you already pay for, and choose by fit with your systems, licenses and team. Names are for comparison, not partnerships. Prices are US list prices, checked on 29 December 2026.',
      columns: ['Platform', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Microsoft Power Automate',
          columns: [
            'You run Microsoft 365. The desktop app is [preinstalled on Windows 11](https://learn.microsoft.com/en-us/power-automate/desktop-flows/getting-started-windows-11), so a first bot can be tried cheaply. Premium, which includes attended bots, is [$15 per user per month](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing), paid yearly',
            'Unattended bots need the Process plan at $150 per bot per month, or $215 on a machine Microsoft hosts, paid yearly',
          ],
        },
        {
          title: 'UiPath',
          columns: [
            'Higher volumes, complex desktop work and virtual desktops. There is a free plan for getting started, and Basic [starts at $25 per month](https://www.uipath.com/pricing)',
            'It now markets itself around agentic automation, so check which features you actually need',
          ],
        },
        {
          title: 'Automation Anywhere and SS&C Blue Prism',
          columns: [
            'You already use one, or run a large program that wants governed "digital workers"',
            'We found no published prices; both are sold through sales',
          ],
        },
        {
          title: 'Open-source and coded automation',
          columns: [
            'You have developers and mostly web portals, using libraries such as the open-source [RPA Framework](https://rpaframework.org/)',
            'Needs developers to maintain it. See [custom AI development](/services/custom-ai-development)',
          ],
        },
      ],
    },

    // ========== ENTERPRISE SYSTEMS ==========
    {
      type: 'text',
      eyebrow: 'Enterprise systems',
      tone: 'paper',
      heading: 'RPA for SAP, Oracle and Microsoft Dynamics',
      content: [
        'Large business systems are where bots and APIs most often meet. We use the system\'s own API where it has one, and put a bot only on the screens that have none.',
        '• **SAP GUI for Windows.** Power Automate has [SAP actions](https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/sap) that open the app, run transactions and fill in fields. They need SAP GUI scripting, which your SAP team [switches on at the server](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/sap-gui-scripting-configuration) and allows for each user. Making the setting permanent means a server restart, so involve them [from the start](https://learn.microsoft.com/en-us/power-automate/guidance/rpa-sap-playbook/prerequisites).\n• **Java-based desktop applications.** Power Automate for desktop [supports Java apps](https://learn.microsoft.com/en-us/power-automate/desktop-flows/how-to/java) from Java 7, with some setup. We test older Java screens on your machines before quoting.\n• **Oracle cloud applications.** Oracle publishes [REST APIs for Financials Cloud](https://docs.oracle.com/en/cloud/saas/financials/26c/farfa/index.html), so an integration usually beats a bot there.\n• **Microsoft Dynamics 365.** Its apps [store their data in Dataverse](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro), which has a [standard web API](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview). Records are read and written through it rather than through screens.',
        'Name one person on your side who hears about SAP or Oracle upgrades before they go live, so bots are tested first.',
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

    // ========== SECURITY AND RELIABILITY ==========
    {
      type: 'text',
      eyebrow: 'Security and reliability',
      tone: 'ink',
      heading: 'RPA Security, Access Control and Reliability',
      content: [
        'A bot holds logins to your systems and acts on them, often with nobody watching. These controls are part of every production bot:',
        '• **Its own identity.** Each bot gets its own account with only the access its task needs, never a person\'s login.\n• **Credentials in a vault.** Power Automate supports [Azure Key Vault](https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-azurekeyvault-credential) and [CyberArk](https://learn.microsoft.com/en-us/power-automate/desktop-flows/create-cyberark-credential). [UiPath Orchestrator](https://docs.uipath.com/orchestrator/automation-cloud/latest/user-guide/about-credential-stores) supports both, plus HashiCorp Vault and AWS Secrets Manager.\n• **Human approval** for payments, changes to bank details and anything a customer will read.\n• **Separate environments.** Development, test and production are kept apart, and a bot is never edited live.',
        'A good bot stops instead of guessing:',
        '• **Two kinds of exception.** A problem with the data, such as an unknown customer, goes to a person. A technical failure, such as a timeout, can be retried a set number of times.\n• **No duplicates.** Before repeating a step that creates an order, invoice or payment request, the bot searches for the record. If it cannot tell, it asks a person.\n• **Screens that change.** Power Automate can try [several selectors in order](https://learn.microsoft.com/en-us/power-automate/desktop-flows/build-custom-selectors), and UiPath\'s [Object Repository](https://docs.uipath.com/studio/standalone/latest/user-guide/about-object-repository) keeps screen elements in one place, so a moved field is fixed once.\n• **A bot run log.** It records each item, the result of every check, and the reason and screenshot for anything sent to a person.\n• **Virtual desktops.** Microsoft supports [Citrix and Windows remote desktops](https://learn.microsoft.com/en-us/power-automate/desktop-flows/virtual-desktops), so we test your environment first.',
        'Where AI reads documents before a bot enters the data, the AI only extracts values, which are checked against your records. OWASP ranks [prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/) first among risks for AI applications. These controls support GDPR and PCI DSS work but do not make a process compliant on their own, and this is not legal advice.',
      ],
    },

    // ========== MANAGED RPA ==========
    {
      type: 'text',
      eyebrow: 'Managed RPA',
      tone: 'paper',
      heading: 'Managed RPA Services and Other Ways to Work With Us',
      content: [
        'Every engagement starts with the free automation audit, and scope and terms are agreed per project. We work remotely with businesses in the United States, the United Kingdom and Pakistan.',
        '• **Single bot pilot.** One task automated end to end, tested on real cases and run under supervision before it runs alone. Your team can then run it from our documentation.\n• **Managed RPA services,** also called RPA as a service. We keep the bots running: monitoring every run, fixing bots when a screen, portal or login changes, rotating credentials, and reporting success rates, exceptions and bots an API could replace. Response times are agreed in writing before go-live.\n• **Review and take over existing bots.** Bots you already have are stabilized and documented, then run by us or handed back.\n• **RPA consulting only.** Task assessment, platform choice and a design your own team can build. To rank ideas beyond RPA, see [AI strategy and advisory](/services/ai-strategy-advisory).',
        'In every case, the bot designs, documentation and full bot run log history are yours, and bots can run on machines you control.',
      ],
    },

    // ========== COST AND ROI ==========
    {
      type: 'text',
      eyebrow: 'Cost and ROI',
      tone: 'secondary',
      heading: 'What Robotic Process Automation Services Cost, and How to Judge the Return',
      content: [
        'We do not publish fixed prices, because one bot can be a simple portal download and another a task across several systems with many exceptions. You pay:',
        '• **The platform vendor** for licenses.\n• **Us** for discovery, design, the build and any managed service.\n• **For the machines** unattended bots run on.\n• **In staff time** for handling exceptions.',
        'The cost rises with the number of applications, screens and exceptions, messy inputs, multi-factor sign-in, virtual desktops and screens that change often. It falls with every step that can use an API instead.',
        'To judge the return, measure the task as it runs today. **Manual effort saved** = items per year × minutes per item × the share the bot can complete × the loaded hourly cost, minus the time people spend on exceptions. Compare that with licenses, machines, maintenance and the build cost spread over the bot\'s life, as in our guide to [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== CHOOSING A PROVIDER ==========
    {
      type: 'text',
      eyebrow: 'Choosing a provider',
      tone: 'ink',
      heading: 'How to Compare Robotic Process Automation Service Providers',
      content: [
        'The same questions separate a provider who builds bots that last from one who builds demos:',
        '• **Do you check for an API, import or vendor feature first?** A provider who never says "you do not need a bot for this" is selling bots.\n• **Why this platform for us?** The answer should start from your systems, licenses and team.\n• **What does the bot check before it saves?** Ask to see it stop on an unexpected screen, and who receives the item.\n• **Where do credentials live?** In a vault, with bot accounts separate from people\'s accounts.\n• **What do we keep?** Bot designs, documentation and run logs should be yours.\n• **What happens when a screen changes?** Ask who fixes it, how quickly, and whether it costs extra.\n• **How will we measure the result?** The task should be measured before the build.',
        `Our answers are on this page. Clickmasters was founded in ${COMPANY_FACTS.foundingYear} and is led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only RPA. Read more [about us](/about), or [contact the team](/contact) with a question.`,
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
          title: 'What is RPA development?',
          description:
            'RPA development is building the bot itself: recording or coding each step on screen, adding a check after it, storing passwords safely, handling errors and testing on real cases. It comes after the task has been checked for fit, and it is followed by monitoring, because screens change.',
        },
        {
          title: 'What happens to an RPA bot when a screen changes?',
          description:
            'It depends on what the bot checks. In our own test of 12 screen changes, a bot that only found the fields saved 55 of 240 orders wrongly and lost 40 while reporting success. A bot that checked its work lost none and stopped 85 for a person, but still saved 20 wrongly because it had not been told to check the currency. The test is small and the changes were chosen by us, so treat it as a demonstration.',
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
          title: 'What is a bot run log?',
          description:
            'A bot run log is the record a bot writes on every run: when it started and finished, each item it processed, the result of every check, and why any item went to a person, with a screenshot. It lets you prove what the bot did, find the step that failed and measure success rates. We store the bot run log where you choose, and it stays yours.',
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
