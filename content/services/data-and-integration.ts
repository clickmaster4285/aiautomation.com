// content/services/data-and-integration.ts
// Pillar page for the "Data & Integration" group in the AI Services menu: /services/data-and-integration
// Primary keyword: "data and integration services" (not owned by any other page; see
// content/seo-content/data-and-integration-seo/05-cannibalization-audit.md). Routes to the two child pages in the menu
// group, Document Automation (/solutions/document-automation, owns "document automation") and AI Integration
// Services (/products/general-ai-automation/ai-integration-services, owns "AI integration services"), and to the
// document, invoice, reporting and platform pages around them. Do not target the child pages' keywords here.
// Source package: content/seo-content/data-and-integration-seo/. Diagrams: scripts/content-images/pages/data-and-integration.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications. Integrations are
// conditional on what each system offers (API, webhook, export), confirmed in discovery.
import { ServiceContent } from '../type';

const IMG = '/images/services/data-and-integration';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const dataAndIntegration: ServiceContent = {
  slug: 'data-and-integration',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Data and Integration Services | Clickmasters',
  metaDescription:
    'Data and integration services that move data from documents and apps into your systems of record, and connect AI to them, with checks, logs and alerts.',
  keywords:
    'data and integration services, data integration services, business system integration, connect business apps, API integration services, data sync between systems, document to system automation, integration automation agency',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Data and Integration Services for Documents, Business Systems and AI',
      subheading:
        'Data and integration services make information move once and land in the right place: data read from invoices, forms and contracts, records kept in step between your CRM, ERP, accounting and support tools, and AI models connected to that data safely. Clickmasters builds it in your own systems, with validation, logging and a person reviewing what matters.',
      stats: [
        { label: 'SCOPE', value: 'Documents, app-to-app sync and AI connections' },
        { label: 'RECORD', value: 'One agreed source of truth for each record' },
        { label: 'CONTROL', value: 'Validation, logs, alerts and human review' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI services', link: '/services' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Data and Integration Services at a Glance',
      content: [
        '• **What it is:** the work of getting data out of documents and apps and into the systems your business runs on, so nobody retypes it, and connecting AI to that data where reading or drafting helps.\n• **What we build:** [document automation](/solutions/document-automation) for invoices, forms and contracts, and [AI integration services](/products/general-ai-automation/ai-integration-services) that connect GPT, Claude or Gemini to your systems, plus the app-to-app syncs that hold them together.\n• **Where it runs:** in your CRM, ERP, accounting, helpdesk, databases and storage, through their APIs, webhooks or exports, with Zapier, Make, n8n or custom code in between.\n• **Who decides:** your team chooses the source of truth for each record, approves exceptions and owns any decision that needs judgment.\n• **How to start:** a [free automation audit](/free-automation-audit) of where data is retyped or goes missing today, with no obligation to go further.',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Data and Integration Services Cover, and What They Do Not',
      content: [
        'Most businesses already own good software. The problem is the gaps between it. Supplier invoices arrive as PDFs and someone types them into accounting. A customer changes their address in the CRM and the ERP still has the old one. The support team checks three systems to answer one order question. An AI pilot works in a demo but has never seen a live customer record. Data and integration work closes those gaps, so each fact is captured once, checked, and available wherever it is needed.',
        'The work falls into three stretches, and the two services in this group each lead one of them:',
        '• **Documents into data:** reading invoices, forms, contracts and other files, pulling out the fields, checking them and sending them to the right system. Our [document automation](/solutions/document-automation) page covers capture, extraction, classification, validation, approval and filing.\n• **Systems in step:** keeping records the same across CRM, ERP, accounting, e-commerce, helpdesk and spreadsheets, with one system agreed as the owner of each field. This is built on integration platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services), or with code where the logic needs it. Our guide to [CRM and ERP integration](/blog/crm-erp-integration) walks through the field owners, sync direction and timing decisions.\n• **AI connected to your data:** giving a model controlled access to the records and documents a task needs, and writing validated results back. Our [AI integration services](/products/general-ai-automation/ai-integration-services) page covers access, data mapping, retrieval, error handling, logging and cost control.',
        'Data and integration work is not a data warehouse or a business intelligence programme, although it often feeds one. It is not a migration from one platform to another, and it does not replace your ERP or CRM. If what you need is dashboards and recurring reports built from data that is already connected, see [AI reporting automation](/services/ai-reporting-automation), and our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) for how reports read connected data on a schedule. If you need multi-step processes such as approvals and onboarding automated end to end, see [AI process automation](/services/ai-automation).',
      ],
      figure: fig(
        'services-map',
        'How data moves in a connected business: documents such as invoices, forms and contracts go through document automation, apps such as CRM, e-commerce and helpdesk are kept in step by integrations, and AI models connect through AI integration services, all writing into an agreed system of record with validation, logs and human review underneath.',
        1091,
        'The three stretches of data and integration work, and where the two services in this group sit.'
      ),
    },

    // ========== ROUTING TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Which service',
      tone: 'secondary',
      heading: 'Which Data and Integration Service Do You Need?',
      subheading:
        'Start from where data is retyped, wrong or missing, not from the tool. If two rows fit, the audit will tell you which one comes first.',
      columns: ['If you need to…', 'Service', 'Typical example'],
      items: [
        {
          title: 'Stop retyping data from PDFs, scans, emails and forms',
          columns: [
            '[Document automation](/solutions/document-automation)',
            'Delivery notes and order forms arrive by email; fields are extracted, checked and written to the order system',
          ],
        },
        {
          title: 'Process supplier invoices from inbox to approved bill',
          columns: [
            '[Invoice automation](/solutions/invoice-automation)',
            'Invoice lines are matched to the purchase order, exceptions go to a person, approved bills post to accounting',
          ],
        },
        {
          title: 'Let an AI model read your records and write results back safely',
          columns: [
            '[AI integration services](/products/general-ai-automation/ai-integration-services)',
            'A helpdesk ticket triggers an AI draft that uses the customer\'s CRM record and order status, for an agent to approve',
          ],
        },
        {
          title: 'Keep customers, orders or products the same across two or more apps',
          columns: [
            'App-to-app integration on [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) or [Zapier](/platforms/zapier-automation-services)',
            'A new order in the shop creates the customer and invoice in accounting and updates stock in one place',
          ],
        },
        {
          title: 'Let staff ask questions of your documents and policies',
          columns: [
            '[AI knowledge assistants](/services/ai-knowledge-assistants)',
            'Staff ask how a policy applies and get an answer with the source passage',
          ],
        },
        {
          title: 'Turn data from several systems into recurring reports',
          columns: [
            '[AI reporting automation](/services/ai-reporting-automation)',
            'A weekly operations summary assembled from the ERP, CRM and helpdesk without copy and paste',
          ],
        },
        {
          title: 'Automate a whole multi-step process, such as approvals or onboarding',
          columns: [
            'Not this group: see [AI process automation](/services/ai-automation)',
            'A new hire triggers accounts, equipment requests, documents and reminders',
          ],
        },
      ],
    },

    // ========== THE SERVICES ==========
    {
      type: 'features',
      eyebrow: 'The services',
      tone: 'paper',
      heading: 'The Two Services in Data and Integration, and the Pages Behind Them',
      subheading:
        'Document automation and AI integration lead this group. The pages below go deeper on the specific documents, software and platforms involved.',
      items: [
        {
          title: 'Document Automation',
          description:
            'Capture, extraction, classification, validation, approval and filing for invoices, forms, contracts and other files. Best when people spend hours reading documents and retyping what they say.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'AI Integration Services',
          description:
            'Controlled access for GPT, Claude or Gemini to your CRM, ERP, helpdesk and documents, with validated output, logs and cost control. Best when an AI idea needs live data to be useful.',
          icon: 'Plug',
          link: '/products/general-ai-automation/ai-integration-services',
        },
        {
          title: 'Invoice Automation',
          description:
            'Supplier invoices read, matched against purchase orders and routed for approval before they reach accounting. Best for finance teams with a steady invoice inbox.',
          icon: 'Receipt',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Document and Data Intelligence',
          description:
            'The software side: OCR, data extraction, intelligent document processing and contract analysis, built into your tools rather than sold as a separate product.',
          icon: 'Layers',
          link: '/products/ai-document-data-intelligence',
        },
        {
          title: 'Integration Platforms',
          description:
            'Zapier, Make and n8n builds that keep apps in step, with error handling and alerts. n8n is often chosen when data must stay on infrastructure you control.',
          icon: 'GitBranch',
          link: '/platforms/n8n-automation-services',
        },
        {
          title: 'Reporting Automation',
          description:
            'Recurring reports and dashboards assembled from connected systems, with AI summaries where they help. Best once the data underneath is reliable.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== WORKING TOGETHER ==========
    {
      type: 'text',
      eyebrow: 'Working together',
      tone: 'ink',
      heading: 'How Documents, Systems and AI Work Together in One Business',
      content: [
        'Take a wholesale distributor that sells through its own web shop and through account customers who email purchase orders. Today, three people spend most of the morning retyping. [Document automation](/solutions/document-automation) reads each emailed purchase order, finds the customer, products and quantities, checks them against the price list and account terms, and creates the sales order. Anything it cannot read clearly, or that does not match, goes to a person with the uncertain field highlighted.',
        'Web shop orders do not need reading at all. An integration on [n8n](/platforms/n8n-automation-services) passes each order, customer and payment to the ERP and accounting, and sends stock levels back to the shop, with the ERP agreed as the owner of stock and prices. Supplier invoices follow the [invoice automation](/solutions/invoice-automation) route: matched to the purchase order and approved before they post. Returns run the same route in reverse; our guide to [returned inventory management](/blog/returned-inventory-management) shows how returned stock, credit memos and refunds are kept in step.',
        'Once orders, stock and customers agree across systems, AI becomes useful. With [AI integration services](/products/general-ai-automation/ai-integration-services), a new support email triggers a draft reply that uses the customer\'s order status from the ERP and the returns policy, for an agent to check and send. The same connected data feeds a weekly summary through [reporting automation](/solutions/reporting-automation). Our guide to an [internal AI assistant connected to your CRM and ERP](/blog/ai-assistant-connected-to-company-data) shows how to keep each person to their own access when staff ask questions of that data. Industry pages show the pattern elsewhere, for example [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting).',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How a Data and Integration System Works',
      content: [
        'Every data and integration build we do, whatever the tools, has the same six layers. Naming them makes it easier to see where data goes wrong and what you are paying for.',
        '1. **Sources:** where data starts. Email inboxes and attachments, uploads, scanned paper, web forms, and the apps your team already uses.\n2. **Capture and connection:** documents collected from inboxes and folders; apps connected through their APIs, webhooks or scheduled exports, with only the permissions each connection needs.\n3. **Understanding:** OCR and language models that read documents and free text, classify them and find fields by meaning, across layouts that change. Structured data from apps skips this layer.\n4. **Validation and review:** checks against formats, purchase orders, price lists and existing records, duplicate detection, and a review queue where a person confirms anything uncertain.\n5. **System of record and sync:** each field has one owner system; changes are written there and passed on, with record IDs matched so a retry never creates a duplicate.\n6. **Monitoring and audit:** a log of what came in, what changed and who approved it, alerts on failures, and a way to re-run a failed item once it is fixed.',
        'We build on what you already use, including [HubSpot](/platforms/hubspot-automation-services) and [Airtable](/platforms/airtable-automation-services), and connect the rest with [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) or code. For the reading layer, the [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) page explains how OCR and AI extraction fit together. Integrations depend on what each system offers, which we confirm during discovery.',
      ],
      figure: fig(
        'system-layers',
        'The six layers of a data and integration system: sources, capture and connection, understanding with OCR and AI, validation and human review, the system of record and sync, and monitoring and audit.',
        1383
      ),
    },

    // ========== DECISION ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'ink',
      heading: 'Where to Start: Finding Where Your Data Breaks',
      content: [
        'Fix the source of truth before you connect anything to it. Syncing two systems that disagree only spreads the disagreement faster, and AI connected to wrong data gives confident wrong answers. We ask the same questions, in this order, in every audit.',
        'The first question is the one most vendors skip. If a document type arrives a few times a month, or two systems only need to agree once a quarter, a documented manual step or a scheduled export may be cheaper and safer than an integration that needs looking after.',
      ],
      figure: fig(
        'data-decision',
        'Decision chain for where to start: if the volume is low and infrequent, keep a documented manual step or export; if two systems disagree on the same record, agree the source of truth first; if data arrives in documents, document automation; if the same records must match across apps, an app-to-app integration; if people or AI need to read and answer from the data, AI integration; if people rebuild reports by hand, reporting automation.',
        1497
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Options compared',
      tone: 'paper',
      heading: 'When Each Integration Approach Makes Sense',
      subheading: 'Including the option most vendors leave out: not integrating at all.',
      columns: ['Approach', 'Use it when', 'Avoid it when'],
      items: [
        {
          title: 'Manual step or scheduled export',
          columns: [
            'Volume is low, the data changes rarely, and a documented export and import takes minutes',
            'People retype the same data daily, or errors reach customers or the books',
          ],
        },
        {
          title: 'Built-in (native) connector',
          columns: [
            'Both apps offer a supported connector that syncs the fields you need, in the direction you need',
            'You need rules, transformations or a third system that the connector does not cover',
          ],
        },
        {
          title: 'Integration platform (Zapier, Make, n8n)',
          columns: [
            'Several apps need to stay in step with rules, branching and error handling. Compare them in [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make)',
            'Volumes or logic outgrow the platform, or data must not pass through a third-party cloud (consider self-hosted n8n or code)',
          ],
        },
        {
          title: 'Custom code against the APIs',
          columns: [
            'Logic is complex, volumes are high or you need full control. See [custom AI development](/services/custom-ai-development)',
            'A platform workflow would do the job; code costs more to change and needs developers to maintain',
          ],
        },
        {
          title: 'Document automation (OCR and AI)',
          columns: [
            'Data arrives in PDFs, scans, emails or forms with varied layouts',
            'The sender can already send structured data, such as an e-invoice or an API feed. Take that instead',
          ],
        },
        {
          title: 'AI integration',
          columns: [
            'A task needs reading, summarising, classifying or drafting from live records',
            'A fixed rule gives the right answer every time. Rules are cheaper and easier to check',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our Data and Integration Process: Six Phases, Each With a Gate',
      content: [
        'Data and integration work follows the same published process as all our work, from audit to production. Two things are specific to it. We test with real document samples and copies of real records, including the awkward ones: poor scans, missing fields, duplicates, timeouts and an API that returns an error halfway through. And we switch on in stages, often running alongside the manual process first, so a mapping mistake reaches a handful of records rather than your whole ledger.',
        'How long each phase takes depends on the number of systems and document types, the state of the data and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a data and integration project with the gate after each: discovery (source of truth agreed), strategy and mapping (you approve the field map and plan), development (runs on test data), testing with real samples, duplicates and failures (your team signs off), staged deployment (named owner and alerts on) and monitoring of failures and exceptions.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Data',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We list the systems, documents and people involved, check which APIs, webhooks and exports exist, and review how sensitive the data is',
            'Agreement on the first data flow to fix and on which system owns each record',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We map fields, formats, matching rules, validation, review points, failure handling and access, and choose the platform or code',
            'You approve the field map and plan in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the connections, extraction, validation, logging and alerts in your accounts',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real document samples and copies of real records, including poor scans, missing fields, duplicates, timeouts and API errors',
            'Your team signs off on results and on the review queue',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages, often alongside the manual process at first. Documentation and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch failures, exception rates, duplicates and usage, and adjust rules and mappings. Scope and terms are agreed per project',
            'Regular review and the next data flow to fix',
          ],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Risk & compliance',
      tone: 'paper',
      heading: 'Security, Privacy and Compliance in Data Integration',
      content: [
        'Every integration is a door into your systems, and every document pipeline handles data that people trust without re-checking. That makes this the part of the work where shortcuts cost most. These are the risks that shape a sensible build, with the evidence behind each:',
        '• **Integration tokens are a target.** [Google Threat Intelligence reported](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift) that between 8 and 18 August 2025 an attacker used stolen OAuth tokens for the Salesloft Drift app to export data from many companies\' Salesforce instances, then searched it for passwords and access keys. It was not a flaw in Salesforce itself, but a third-party connection with broad access. Google\'s advice was to revoke and rotate tokens and keys and restrict connected-app scopes.\n• **APIs fail on authorisation more than anything else.** Broken Object Level Authorization, where a caller can reach records that are not theirs by changing an ID, is first on the OWASP API Security Top 10 (2023 edition).\n• **AI adds new ways for data to leak.** The OWASP Top 10 for LLM Applications 2026, published 3 August 2026, lists prompt injection first, sensitive information disclosure second and excessive agency, a model given more access or autonomy than its task needs, third. A document or email that a model reads can carry instructions, so the model\'s access must be limited to what the task needs.\n• **Breaches are expensive, and AI systems are now part of the picture.** IBM\'s Cost of a Data Breach Report 2026, published 29 July 2026, puts the global average cost of a breach at USD 4.99 million. More than 20% of organisations studied reported a breach targeting AI models or applications, most often through compromised APIs, apps or plug-ins.\n• **Personal data rules apply to every flow.** Under the EU GDPR, personal data must be limited to what is necessary (Article 5(1)(c)), processors must work under a written contract (Article 28), and security must be appropriate to the risk (Article 32). If an integration copies personal data into a new system, that system is in scope too.\n• **Documents are turning into data at source.** E-invoicing mandates are replacing PDF invoices in Europe. Businesses have had to accept B2B e-invoices in Germany since 1 January 2025 and in France since 1 September 2026, and to use them for B2B invoicing in Belgium since 1 January 2026 and in Poland (KSeF) since February or April 2026, depending on size. Where a supplier sends a structured e-invoice, we take that rather than reading a PDF.\n• **Your data should stay portable.** The EU Data Act has applied since 12 September 2025, and from 12 January 2027 cloud and data processing providers may no longer charge customers for switching. We keep integrations documented and in your accounts, so you can move them.',
        'Regulatory and threat details above are correct as of December 2026 and vary by country, sector and contract, so check them again before you rely on them. We design with these risks in mind: least-privilege access for each connection, credentials held in your accounts and rotated, only the fields a task needs sent to an AI model, validation before anything is written, people approving anything uncertain, and a log of every run.',
        'Formal compliance, such as GDPR or HIPAA, is a shared responsibility that depends on your systems, data and setup, and is confirmed for your project. We do not provide legal advice. Your legal, security or compliance lead should review data flows that involve personal or regulated data.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: What to Watch in a Data Integration',
      content: [
        'Integrations need watching, because the systems at each end keep changing. Vendors release new API versions and retire old ones, suppliers change their invoice layouts, and your team adds fields. The routine work after launch is spotting a change before it turns into bad data. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Failed and retried runs:** how many items failed, why, and whether they were re-run. A rising count usually means a changed field, an expired connection or an API change.\n• **Exception rate:** the share of documents or records sent to a person for review, by document type and by sender. A sudden rise often means a new layout.\n• **Straight-through share:** documents and records processed with no manual touch. It should rise as rules improve, without the error rate rising with it.\n• **Duplicates and mismatches:** records created twice, or values that differ between systems that should agree.\n• **Freshness:** how long a change takes to reach every system that needs it.\n• **AI usage and corrections:** AI usage cost per workflow, and how often reviewers change what the AI produced.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their integrations. Others take full ownership after handover, using the documentation we leave. Either way, the integrations, accounts and data belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Data Integration Mistakes and How to Avoid Them',
      subheading: 'These are the reasons integrations get switched off, or quietly fill your systems with bad data.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'No agreed source of truth',
          columns: [
            'Two systems overwrite each other, a two-way sync loops, and nobody knows which address or price is right',
            'Name one owner system for each field before building, and sync in one direction wherever you can',
          ],
        },
        {
          title: 'Failures that happen silently',
          columns: [
            'An expired connection or changed field stops the sync, and the gap is found weeks later by a customer or the accountant',
            'Log every run, alert a named owner on failure, and keep failed items so they can be re-run once fixed',
          ],
        },
        {
          title: 'Connections with too much access',
          columns: [
            'An integration that only needs to read invoices holds an admin token; if it leaks or misbehaves, everything is exposed',
            'Least-privilege access per connection, credentials held in your accounts, and tokens reviewed and rotated. See [AI integration services](/products/general-ai-automation/ai-integration-services)',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common data integration mistakes: no agreed source of truth, which makes systems overwrite each other, avoided by naming one owner system per field; silent failures, which leave gaps found weeks later, avoided with logs, alerts and re-runnable failed items; and connections with too much access, which expose everything if a token leaks, avoided with least-privilege access and token rotation.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Data and Integration Services Cost',
      content: [
        'We do not publish fixed prices, because the same request can be one sync between two apps or a document pipeline feeding an ERP, a CRM and an AI assistant. Every proposal ties the fee to concrete deliverables: the audit, the plan, the build and any ongoing support. You pay platform, API and AI usage costs directly to the providers, so there is no mark-up hidden in a licence fee.',
        'What moves the cost:',
        '• **Number of systems and directions.** Each system adds a connection to build and test, and two-way sync needs conflict rules that one-way sync does not.\n• **Access to the systems.** Modern APIs and webhooks are quicker to work with than systems that only offer exports, file drops or screen-based automation.\n• **Document variety and quality.** A few consistent layouts are simpler than hundreds of supplier formats, poor scans or handwriting.\n• **Data state.** Clean, matched records are quick to build on. Duplicates and conflicting values need cleaning and rules first.\n• **AI steps.** Reading free text, classifying or drafting add testing, review and usage costs.\n• **Security and hosting needs.** Self-hosting, extra review steps or regulated data add design and testing work.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at where data is retyped or goes wrong, tell you what is worth connecting first, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Data and Integration',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your systems, documents and manual data entry, with a plain answer on what to connect first and what to leave alone',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single-flow build',
          columns: [
            'One document type or one sync, mapped, built, tested and switched on in stages',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Connected-systems programme',
          columns: [
            'Documents, app syncs and AI connections built on one agreed source of truth, in order of return',
            'Operations and finance teams with several systems and a lot of retyping',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Systems review, platform choice and an integration plan your own team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house IT or data team',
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
        'We would rather say no early than build an integration you cannot trust. We are probably not the right partner if:',
        '• **You need a full ERP or CRM implementation or migration.** We connect and clean up around the systems you have. Replacing a core platform usually needs a specialist implementation partner.\n• **You need an enterprise data warehouse or data science programme.** We feed data to these, but we do not run large data engineering teams.\n• **You want to collect data you have no right to use,** such as scraping personal data from websites. We will not build that.\n• **You want AI to approve payments, contracts or other decisions on its own.** We automate the reading and preparation. Your team makes those decisions.\n• **Your volumes are low and stable.** A documented manual step may serve you better than any integration. We will say so in the audit.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Do It In-House, Hire a Systems Integrator, or Work With Clickmasters',
      subheading: 'Three common routes to connected data, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it in-house with native connectors and a platform',
          columns: [
            'Lowest cash cost. Your team knows the data. Good for simple, one-way syncs',
            'Error handling, logging and documentation are often skipped. Knowledge sits with one person, and failures go unnoticed',
          ],
        },
        {
          title: 'Hire a large systems integrator or ERP partner',
          columns: [
            'Deep expertise in one platform. Suited to large implementations and migrations',
            'Usually tied to one vendor\'s ecosystem. Small cross-tool flows and document work may not justify the engagement',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'One team across documents, app-to-app sync and AI connections. Vendor-neutral tool choice. Built in your accounts, which you own',
            'We do not implement or migrate ERPs. Needs time from the people who own the data. Not worth it at very low volume',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related AI Services and Guides',
      content: [
        '• **Our other AI services:** [AI process automation](/services/ai-automation) for workflows, RPA and reporting, [AI agents and assistants](/services/ai-agents-and-assistants) for chatbots and voice agents, and [business growth automation](/services/business-growth-automation) for leads, sales and CRM.\n• **Document software:** [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software), [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software), [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) and [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software).\n• **Document automation by platform:** document automation with n8n and document automation with Salesforce.\n• **AI in your apps:** [AI-powered business software](/products/general-ai-automation/ai-powered-business-software) and [CRM automation](/solutions/crm-automation).\n• **Platforms:** [n8n automation](/platforms/n8n-automation-services), [Make automation](/platforms/make-automation-services), [Zapier automation](/platforms/zapier-automation-services) and [Airtable automation](/platforms/airtable-automation-services).\n• **Guides:** [CRM and ERP integration](/blog/crm-erp-integration), [data reconciliation between systems](/blog/data-reconciliation-between-systems), [document extraction accuracy](/blog/document-extraction-accuracy), the [AI implementation roadmap](/blog/ai-implementation-roadmap) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).\n• **Everything we offer:** [all AI automation services](/services) and [how we work](/about/our-approach).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Data and Integration FAQs',
      items: [
        {
          title: 'What are data and integration services?',
          description:
            'Data and integration services connect the places your business data lives, so information is captured once and reaches every system that needs it. That covers reading data from documents such as invoices and forms, keeping records in step between apps like your CRM, ERP and accounting, and giving AI models controlled access to that data. Validation, logging and human review keep the results trustworthy.',
        },
        {
          title: 'What is the difference between document automation and system integration?',
          description:
            'Document automation deals with data that arrives as files, such as PDFs, scans, emails and forms, which first have to be read and checked. System integration deals with data that is already structured inside apps, which only has to be passed between them correctly. Many projects need both: an invoice is read by document automation, then integration posts the approved bill to accounting.',
        },
        {
          title: 'Which system should be the source of truth?',
          description:
            'Usually the system where the data is created and owned by a team. Customer contact details often belong in the CRM, stock and prices in the ERP, and invoices in accounting. The answer can differ field by field. We agree it with you in discovery and write it into the field map, because two systems that both think they own a field will overwrite each other.',
        },
        {
          title: 'Can you connect systems that have no API?',
          description:
            'Sometimes. Options include scheduled exports and imports, database access, file drops, email parsing and, for specific tasks, screen-based automation such as RPA. Some systems cannot be connected reliably, and we will tell you when that is the case. We confirm what each system offers during discovery and never promise a connection before checking.',
        },
        {
          title: 'Zapier, Make, n8n or custom code: which should we use?',
          description:
            'It depends on volume, complexity, cost and where data is allowed to go. Zapier is quick for simple flows, Make handles more branching at lower running cost, and n8n can be self-hosted when data must stay on your infrastructure. Custom code suits complex logic or high volumes. We are not tied to any of them and recommend one during mapping.',
        },
        {
          title: 'How accurate is AI document extraction?',
          description:
            'It depends on the documents: clean digital PDFs in consistent layouts extract far more reliably than poor scans, photos or handwriting. We do not promise an accuracy figure. Instead we test on your real samples, validate every field against rules and existing records, and send uncertain values to a person with the field highlighted, so errors are caught before they reach your systems.',
        },
        {
          title: 'Is our data safe when AI is connected to it?',
          description:
            'We design with privacy in mind: each connection gets only the access it needs, credentials stay in your accounts, only the fields a task needs are sent to the model, and every run is logged. Whether a provider uses your data for training depends on the provider and your plan or settings, which we confirm during discovery. Formal compliance is confirmed for your project.',
        },
        {
          title: 'What happens when an integration fails?',
          description:
            'A well-built integration fails visibly. Temporary errors are retried, persistent ones alert a named owner, and the failed item is kept so it can be re-run once the cause is fixed, without creating duplicates. Every run is logged, so you can see what came in, what changed and what failed. Silent failure is the most common reason integrations lose trust.',
        },
        {
          title: 'How much do data and integration services cost?',
          description:
            'Cost depends on the number of systems and sync directions, how each system can be accessed, document variety and quality, the state of your data, AI steps, security and hosting needs, and whether we run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and usage fees are paid by you.',
        },
        {
          title: 'How long does an integration project take?',
          description:
            'It depends on how many systems and document types are involved, the state of the data and how quickly we get access. One sync between two modern apps is much quicker than a document pipeline into an ERP with several approval steps. We also switch on in stages. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'Do we need a data warehouse first?',
          description:
            'No. Most operational problems, such as retyping invoices or mismatched customer records, are solved by connecting the systems you already run. A warehouse helps when you need history and analysis across many sources. If you have one, we can feed it. If you only need recurring reports, reporting automation on top of your connected systems may be enough.',
        },
        {
          title: 'Who owns the integrations and data?',
          description:
            'You do. The integrations run in your accounts and infrastructure, and you receive the documentation and access at deployment. Your data stays in your systems. You pay platform, API and AI usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Data You Retype Most',
      subheading:
        'Book a free automation audit. We look at where data is retyped, mismatched or lost between your documents and systems, then send back what is worth connecting first, which system should own each record, the approach we would use and a scoped proposal. If an integration is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
