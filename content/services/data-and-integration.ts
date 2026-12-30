// content/services/data-and-integration.ts
// Pillar page for the "Data & Integration" group in the AI Services menu: /services/data-and-integration
// Primary keyword (since 22 Dec 2026): "data integration services". Google Trends, US, 5 years: 2.7 against 1.6 for
// the old target "data and integration services" (content/seo-content/data-and-integration-seo/03b-keywords-2026-12-22.md).
// Secondary: API integration services, application integration services, CRM and ERP integration (services),
// cloud data integration, real-time vs batch, data synchronization, ETL and ELT, data integration consulting.
// Keyword boundaries: "AI integration services" and "AI API integration" belong to
// /products/general-ai-automation/ai-integration-services (link, never a heading here); "document automation" to
// /solutions/document-automation; the informational "CRM and ERP integration" how-to to /blog/crm-erp-integration
// (this page keeps the commercial "services" wording).
// Source package: content/seo-content/data-and-integration-seo/. Diagrams: scripts/content-images/pages/data-and-integration.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names or certifications. Integrations are
// conditional on what each system offers (API, webhook, export, database access), confirmed in discovery.
// 29 Dec 2026: page cut from 29 sections and proof added. The sync figures are real output of
// public/downloads/two-system-sync-test.mjs.txt (if it changes, run it again and update them here and in the FAQ). "At a glance",
// "Which service", outcomes, process gates, risk evidence, "Not a fit" and the related links were merged into other sections.
// Sources re-read on 29 Dec 2026.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  ogImageAlt:
    'Data Integration Services from Clickmasters: CRM, ERP, databases, cloud apps and AI tools connected, with validation, logs and alerts.',
  schema: { serviceType: 'Data integration', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-30',
  singleTables: true,
  leadOffer: 'data integration consultation',
  conversion: {
    formIntro:
      'No pitch. We arrange a free call to look at one data flow with you: the systems involved, where data is retyped or goes wrong, and which system should own each record.',
    messagePlaceholder: 'Which systems? e.g. HubSpot to our ERP, web shop to accounting (optional)',
    barNote: 'Free review of one data flow',
    barText: 'Discuss Your Integration',
  },
  title: 'Data Integration Services for Business & AI | Clickmasters',
  metaDescription:
    'Data integration services that connect your CRM, ERP, databases and AI tools. Automate data flows, reduce manual work and keep business systems synchronized.',
  keywords:
    'data integration services, data integration consulting services, API integration services, application integration services, CRM and ERP integration services, cloud data integration, real-time data integration, data synchronization services, business data integration, ETL and ELT services, system integration services, data integration consulting',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Data Integration Services for Business Systems and AI Automation',
      subheading:
        'We connect your CRM, ERP, accounting, databases, cloud apps and AI tools, so each record is entered once and reaches every system that needs it. Built through APIs, webhooks or scheduled syncs, with one agreed source of truth for each field, validation before anything is written, and alerts when something fails. Built in your accounts, documented and handed over.',
      stats: [
        { label: 'CONNECT', value: 'CRM, ERP, accounting, databases, cloud apps and AI' },
        { label: 'METHOD', value: 'APIs, webhooks, scheduled syncs or code' },
        { label: 'CONTROL', value: 'Validation, alerts and a regular check that both systems still agree' },
        { label: 'START', value: 'Free consultation on one data flow' },
      ],
      ctas: [
        { text: 'Discuss Your Data Integration Project', link: '/free-automation-audit', primary: true },
        { text: 'See what we integrate', link: '#data-integration-services-we-provide' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What Data Integration Services Cover, and What They Do Not',
      content: [
        'Most businesses own good software. The problem is the gaps between it: orders retyped from the CRM into the ERP, an old address in one system, stock in the web shop that lags behind the warehouse. Data integration closes those gaps, so each fact is captured once, checked, and available where it is needed. The work falls into three parts:',
        '• **Systems in step.** Customers, orders, products, invoices and stock kept the same across your apps and databases, with one system agreed as the owner of each field.\n• **Documents into data.** Fields read from invoices, forms and other files, checked, and sent to the right system. See [document automation](/solutions/document-automation).\n• **AI connected to your data.** A model gets controlled access to the records a task needs. See [AI integration services](/products/general-ai-automation/ai-integration-services).',
        'It is not a data warehouse, a migration or a replacement for your ERP or CRM. For dashboards and recurring reports, see [AI reporting automation](/services/ai-reporting-automation). For approvals and onboarding from start to finish, see [business process automation](/services/business-process-automation), [AI workflow automation](/services/ai-workflow-automation) or our wider [AI process automation](/services/ai-automation).',
      ],
      figure: fig(
        'services-map',
        'How data moves in a connected business: CRM, ERP, accounting, e-commerce and helpdesk apps are kept in step by API and application integrations, documents such as invoices and forms go through document automation, and AI models connect through AI integration services, all writing into an agreed system of record with validation, logs and human review underneath.',
        1091,
        'The three stretches of data integration work, all writing to one agreed source of truth.'
      ),
    },

    // ========== SYNC TEST ==========
    // Real output of public/downloads/two-system-sync-test.mjs.txt (29 Dec 2026, Node 24), average of 200 simulated months: simple 11.4 out of
    // date, 1.4 missing, 6.0 duplicate; careful 4.0, 1.4, 0; nightly and both 0; one fifth of the faults 2.3, 0.3, 1.2; two-way 494.7 and 17.3.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Will Two Connected Systems Still Agree After a Month? We Tested It',
      subheading:
        'Apps announce a change by sending a notice, called a webhook. Some notices arrive twice, late or never. We simulated 1,000 customers kept in step between a CRM and an ERP for 30 days, with a few faults, and counted the problems left at the end.',
      columns: ['How the sync works', 'Problems left after 30 days', 'What it means'],
      items: [
        {
          title: 'Real-time, trusts every notice',
          columns: [
            '**About 19:** 11 records out of date, 6 duplicates and 1 or 2 missing',
            'Looks perfect in a demo. Nobody is told about the errors',
          ],
        },
        {
          title: 'Real-time, checks the record first',
          columns: [
            '**About 5:** 4 out of date and 1 or 2 missing. No duplicates',
            'Better, but it cannot fix a notice that never arrived',
          ],
        },
        {
          title: 'Compares both systems every night',
          columns: [
            '**None**',
            'The usual wait for a change was 13 hours. Fine for many flows',
          ],
        },
        {
          title: 'Real-time with checks, plus the nightly comparison',
          columns: [
            '**None**',
            'Changes arrive in seconds and mistakes last a day at most',
          ],
        },
        {
          title: 'Two-way sync, newest record wins, nightly',
          columns: [
            '**495 of 8,550 edits lost,** with no faults at all. Every 15 minutes, 17 were lost',
            'Sales and finance overwrite each other. With one owner per field, none were lost',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'This is a simulation with invented data. We assumed 0.5% of notices lost, 1% sent twice, 2% late and 1% of replies lost. With a fifth of those faults, the first method still left about 4 problems',
            '[Download the test](/downloads/two-system-sync-test.mjs.txt) (a short script) and try your own rates',
          ],
        },
      ],
    },

    // ========== THE SERVICES ==========
    {
      type: 'features',
      eyebrow: 'The services',
      tone: 'secondary',
      heading: 'Data Integration Services We Provide',
      subheading:
        'Each service is scoped to the systems you already run. What a system allows, such as an API, webhooks, an export or database access, is confirmed in discovery before anything is promised.',
      items: [
        {
          title: 'API and Application Integration',
          description:
            'Your CRM, helpdesk, e-commerce, forms and project tools connected, so a record created in one appears correctly in the others.',
          icon: 'Code',
        },
        {
          title: 'CRM and ERP Integration',
          description:
            'Won deals, customers, orders, invoices and payment status kept in step between sales and the back office. Our [CRM and ERP integration guide](/blog/crm-erp-integration) explains the decisions.',
          icon: 'Users',
        },
        {
          title: 'Database and Cloud Data Integration',
          description:
            'Data moved between SQL databases, cloud apps and file storage, for systems that are easier to reach this way than through an app.',
          icon: 'Database',
        },
        {
          title: 'Automated Data Synchronization',
          description:
            'Scheduled or event-driven syncs that match records by ID, so a retry never creates a duplicate.',
          icon: 'GitBranch',
        },
        {
          title: 'Data Transformation and Mapping',
          description:
            'Field maps, format conversions, code lists and matching rules, agreed in writing before the build.',
          icon: 'FileText',
        },
        {
          title: 'AI-Connected Data Pipelines',
          description:
            'Records passed to an AI model for reading, sorting or drafting, and the checked result written back. This can feed [AI-powered business software](/products/general-ai-automation/ai-powered-business-software) or [AI agents that act in your systems](/services/ai-agent-development).',
          icon: 'Bot',
        },
      ],
    },

    // ========== BUSINESS SYSTEM INTEGRATION ==========
    {
      type: 'grid',
      eyebrow: 'Business systems',
      tone: 'ink',
      heading: 'CRM, ERP and Business System Integration Services',
      subheading:
        'Typical flows we connect between sales, finance and operations systems. Which ones fit your business, and in which direction, is agreed in discovery. Our CRM and ERP integration guide explains the decisions behind them.',
      columns: ['Systems', 'What moves automatically', 'What it replaces'],
      items: [
        {
          title: 'CRM to ERP',
          columns: [
            'A won deal creates the customer and sales order in the ERP, with products, prices and terms checked against the ERP\'s own lists',
            'Retyping orders from the CRM, and orders sent with prices the ERP does not recognize',
          ],
        },
        {
          title: 'ERP to CRM',
          columns: [
            'Order status, shipments, invoices and balances shown on the customer record for sales and support',
            'Emails and calls to finance or the warehouse to answer a customer question',
          ],
        },
        {
          title: 'Accounting',
          columns: [
            'Invoices, payments and credit notes posted from the systems where they start, with matching on customer and invoice IDs. Contract terms can come from [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis)',
            'Month-end copy and paste, and payments applied to the wrong customer',
          ],
        },
        {
          title: 'Inventory and e-commerce',
          columns: [
            'Web shop orders passed to the ERP or inventory system, and stock levels sent back, with one system owning stock',
            'Overselling items that are out of stock, and manual stock updates',
          ],
        },
        {
          title: 'Helpdesk',
          columns: [
            'Tickets linked to the customer, order and account owner, so agents, or [AI assistants](/services/ai-agents-and-assistants), see the facts in one place',
            'Agents searching three systems to answer one question',
          ],
        },
        {
          title: 'Marketing and lead sources',
          columns: [
            'Form, ad and event leads matched to existing CRM records before a new one is created. See [CRM automation](/solutions/crm-automation), [GoHighLevel](/platforms/gohighlevel-automation-services) and [business growth automation](/services/business-growth-automation)',
            'Duplicate contacts and leads assigned to nobody',
          ],
        },
      ],
    },

    // ========== API AND APPLICATION INTEGRATION ==========
    {
      type: 'text',
      eyebrow: 'APIs and apps',
      tone: 'paper',
      heading: 'API Integration and Application Integration Services',
      content: [
        'An API is a documented way for other software to read and write an app\'s data. Making the first call work is easy. These details decide whether you can trust the connection:',
        '• **Webhooks.** An app can send a notice when something changes, so the update arrives within moments. [HubSpot](https://developers.hubspot.com/docs/api-reference/latest/webhooks/guide) and [Stripe](https://docs.stripe.com/webhooks) both say notices can arrive twice or out of order. [Shopify](https://shopify.dev/docs/apps/build/webhooks) adds that delivery is not always guaranteed, and recommends regular comparison jobs.\n• **Authentication.** Each connection gets its own identity, usually through [OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749) or a scoped API key, limited to what the task needs.\n• **Safe retries.** Timeouts and rate limits are retried with waits. Each write is built so that repeating it changes nothing, which web standards call [idempotent](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2).\n• **Data mapping.** Every field has a format, allowed values and an owner system, approved before the build.\n• **Direction.** We sync one way wherever one way will do. Two-way sync needs one owner per field and protection against loops.\n• **Custom connectors.** Where no ready-made connector covers your fields, we build one in n8n or in code.',
      ],
    },

    // ========== CLOUD AND DATABASE ==========
    {
      type: 'text',
      eyebrow: 'Cloud and databases',
      tone: 'secondary',
      heading: 'Cloud Data Integration and Database Integration',
      content: [
        'Not every system has a good API. Older business software and some ERPs keep their most useful data in a database, or can only export files. These routes cover them:',
        '• **Databases.** Read through views or a copy of the database, with an account that has the least rights the job needs. We avoid writing directly into another application\'s tables unless its vendor supports it.\n• **Files and storage.** Scheduled exports, SFTP drops and cloud folders picked up, checked and loaded.\n• **Self-hosted options.** Where data must stay on systems you control, [n8n](/platforms/n8n-automation-services) can run on your own servers.\n• **Data warehouses.** We can feed one you already run, by ETL (transform, then load) or ELT (load, then transform).',
        'A system with no API and no database access can sometimes be reached through its screens. That is a last resort, because screens change. See [robotic process automation](/services/robotic-process-automation).',
      ],
    },

    // ========== REAL-TIME VS BATCH ==========
    {
      type: 'grid',
      eyebrow: 'Real-time vs batch',
      tone: 'ink',
      heading: 'Real-Time vs Batch Data Integration: How to Choose',
      subheading:
        'Pick the slowest timing your business can accept. Real-time sync costs more to build and watch, and many flows gain nothing from it.',
      columns: ['Timing', 'Use it when', 'Limits'],
      items: [
        {
          title: 'Real-time (webhook)',
          columns: [
            'Someone acts on the data straight away: web shop stock, a new lead, an order status',
            'Needs duplicate and out-of-order handling, and a regular comparison to catch missed notices',
          ],
        },
        {
          title: 'Near real-time (asks every few minutes)',
          columns: [
            'The source has no webhooks, but changes should arrive the same hour',
            'Uses API calls even when nothing changed, and can run into rate limits',
          ],
        },
        {
          title: 'Scheduled batch (hourly or nightly)',
          columns: [
            'Large volumes, reporting feeds, reconciliations and systems that only export files',
            'Data is only as fresh as the last run, so people must know when that was',
          ],
        },
        {
          title: 'Manual or on demand',
          columns: [
            'Low volume, rare changes, or a step that needs a person\'s check first',
            'Depends on someone remembering, so it needs an owner and a checklist',
          ],
        },
      ],
    },

    // ========== OPTIONS COMPARED ==========
    {
      type: 'grid',
      eyebrow: 'Options compared',
      tone: 'paper',
      heading: 'When Each Integration Approach Makes Sense',
      subheading:
        'Start from where data is retyped, wrong or missing, not from the tool. Sometimes the right answer is not to integrate at all.',
      columns: ['Approach', 'Use it when', 'Avoid it when'],
      items: [
        {
          title: 'Manual step or scheduled export',
          columns: [
            'Volume is low and a documented export takes minutes',
            'People retype the same data daily, or errors reach customers or the books',
          ],
        },
        {
          title: 'Built-in connector',
          columns: [
            'Both apps offer a supported connector for the fields and direction you need',
            'You need rules or a third system that it does not cover',
          ],
        },
        {
          title: 'Integration platform',
          columns: [
            'Several apps need rules, branching and error handling. We build on [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services); see [how they compare](/blog/n8n-vs-zapier-vs-make)',
            'Volumes or logic outgrow the platform, or data must not pass through a third-party cloud',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Logic is complex, volumes are high or you need full control. See [custom AI development](/services/custom-ai-development)',
            'A platform would do the job. Code needs developers to maintain it',
          ],
        },
        {
          title: 'Document automation',
          columns: [
            'Data arrives in PDFs, scans, emails or forms. See [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing), [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) and [AI data extraction](/products/ai-document-data-intelligence/ai-data-extraction-software)',
            'The sender can already send structured data, such as an e-invoice',
          ],
        },
        {
          title: 'AI integration',
          columns: [
            'A task needs reading, summarizing or drafting from live records, or staff ask questions through an [AI knowledge assistant](/services/ai-knowledge-assistants)',
            'A fixed rule gives the right answer every time',
          ],
        },
      ],
    },

    // ========== EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Example',
      tone: 'secondary',
      heading: 'Data Integration for a Wholesale Distributor: An Illustrative Example',
      content: [
        'This is an illustration, not a client case. A wholesale distributor sells through its own web shop and to account customers who email purchase orders. Three people spend most of each morning retyping.',
        '• **Web shop orders.** An integration passes each order, customer and payment to the ERP and accounting. It sends stock levels back, with the ERP as the owner of stock and prices.\n• **Emailed orders.** Document automation finds the customer, products and quantities, checks them against the price list and creates the sales order. Anything unclear goes to a person. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) shows how to set that limit, and our guide to [turning customer POs into sales orders](/blog/customer-purchase-order-processing-automation) covers every check.\n• **Changes and shortages.** Our guides cover [amending accepted sales orders](/blog/sales-order-change-management-automation), [managing B2B backorders](/blog/b2b-backorder-management-automation) and [returned inventory](/blog/returned-inventory-management).\n• **Supplier invoices.** Bills are matched to the purchase order and approved before they post, through [invoice automation](/solutions/invoice-automation) or [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software).',
        'Once orders, stock and customers agree, AI becomes useful. A support email can trigger a draft reply with the real order status, for an agent to check. The same data can feed [reporting automation](/solutions/reporting-automation) or an [internal AI assistant](/blog/ai-assistant-connected-to-company-data). The pattern also applies in [accounting firms](/industries/ai-automation-for-finance-accounting).',
      ],
    },

    // ========== SYSTEM LAYERS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'ink',
      heading: 'How a Data Integration System Works',
      content: [
        'Every data integration we build has the same six layers, whatever the tools. Data that is already structured skips the third one. Knowing the layers helps you see where data goes wrong and what you are paying for.',
        'We build on the systems you already use, such as [HubSpot](/platforms/hubspot-automation-services) and [Airtable](/platforms/airtable-automation-services).',
      ],
      figure: fig(
        'system-layers',
        'The six layers of a data integration system: sources, capture and connection, understanding with OCR and AI, validation and human review, the system of record and sync, and monitoring and audit.',
        1383
      ),
    },

    // ========== WHERE TO START ==========
    {
      type: 'text',
      eyebrow: 'Where to start',
      tone: 'paper',
      heading: 'Where to Start: Finding Where Your Data Breaks',
      content: [
        'Agree the source of truth before you connect anything to it. Syncing two systems that disagree only spreads the disagreement faster, and AI connected to wrong data gives confident wrong answers. If yours already disagree, start with our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems). The owner can also differ by field: our guide to [fixed asset management automation](/blog/fixed-asset-management-automation) shows one record with a named system for each value.',
        'To see whether an integration is worth it, count how often each record is retyped or corrected today, and who does it. If a document type arrives a few times a month, a documented manual step may be cheaper and safer.',
        'We are not the right partner for an ERP or CRM migration, an enterprise data warehouse, or collecting data you have no right to use. To plan AI on top of connected data, see the [AI implementation roadmap](/blog/ai-implementation-roadmap).',
      ],
      figure: fig(
        'data-decision',
        'Decision chain for where to start: if the volume is low and infrequent, keep a documented manual step or export; if two systems disagree on the same record, agree the source of truth first; if data arrives in documents, document automation; if the same records must match across apps, an app-to-app integration; if people or AI need to read and answer from the data, AI integration; if people rebuild reports by hand, reporting automation.',
        1497
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our Data Integration Process: Seven Steps, Each With a Gate',
      content: [
        'Nothing moves to the next step until its gate is met. Two things matter most. We test with copies of real records, including the awkward ones: duplicates, missing fields, timeouts and an API that fails halfway through. And we switch on in stages, often alongside the manual process, so a mapping mistake reaches a handful of records rather than your whole ledger.',
        'The timeline depends on the number of systems, the state of the data and how quickly access is granted, so it is set in your proposal. Read more about [how we work](/about/our-approach).',
      ],
      figure: fig(
        'process-phases',
        'Seven steps of a data integration project with the gate after each: business and system discovery (source of truth agreed), integration architecture planning (approach and timing approved), API and data mapping (field map signed off), development and configuration (runs on test data), validation and testing with real records and failures (your team signs off), staged deployment (named owner and alerts on) and monitoring and ongoing optimization.',
        1207
      ),
    },

    // ========== SECURITY & GOVERNANCE ==========
    {
      type: 'text',
      eyebrow: 'Security and governance',
      tone: 'ink',
      heading: 'Data Integration Security and Data Governance',
      content: [
        'Every integration is a door into your systems. These controls are part of each one we build:',
        '• **Least access.** Each connection has its own identity, with only the permissions its task needs.\n• **Protected credentials.** Keys and tokens are kept in your accounts or secret store, and rotated.\n• **Encrypted transfer.** Data moves over HTTPS or SFTP. Encryption at rest depends on each system, which we check and record.\n• **Validation and logs.** Values are checked before anything is written. Each run records what came in, what changed and what failed.\n• **Recovery.** Failed items are kept for a re-run, and a written runbook covers pausing, replaying and rolling back.',
        'The risks are real:',
        '• **Stolen tokens.** In August 2025 an attacker used stolen tokens for one connected app, Salesloft Drift, to export data from many companies\' Salesforce accounts ([Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift)).\n• **Weak permission checks.** Reaching someone else\'s record by changing an ID is first on the [OWASP API Security Top 10](https://api-security.owasp.org/editions/2023/en/0x11-t10).\n• **AI connections.** IBM\'s 2026 breach study found that compromised APIs, apps or plug-ins were a joint top cause of breaches targeting AI ([IBM](https://newsroom.ibm.com/2026-07-29-ibm-study-one-in-four-malicious-breaches-are-ai-enabled,-costing-companies-6-million-on-average)). Prompt injection, where a document or email carries hidden instructions, is first on the [OWASP list for AI applications](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/).',
        'In the US, the FTC Safeguards Rule covers encryption and activity logging for non-bank financial firms ([16 CFR 314.4](https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314/section-314.4)). The HIPAA Security Rule covers health records ([45 CFR 164.312](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312)). Customers or staff in the EU or UK bring in the GDPR. A system that receives a copy of regulated data is in scope too. We do not provide legal advice, so ask your compliance lead to review these flows. Sources on this page were checked on 29 December 2026.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'secondary',
      heading: 'After Launch: Common Data Integration Mistakes and What to Watch',
      content: [
        'Integrations need watching, because the systems at each end keep changing. Vendors retire API versions, suppliers change invoice layouts and your team adds fields. These measures show a problem early:',
        '• **Mismatches and duplicates:** values that differ between systems that should agree. This is the check most often left out.\n• **Failed and retried runs:** a rising count usually means a changed field or an expired connection.\n• **Items sent to a person:** a sudden rise often means a new layout.\n• **Freshness:** how long a change takes to reach every system that needs it.',
        'Our guide to [automated data quality monitoring](/blog/automated-data-quality-monitoring) covers the checks in more depth. You can keep us on to run your integrations, or take over with the documentation we leave.',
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
      tone: 'paper',
      heading: 'What Data Integration Services Cost, and Ways to Start',
      content: [
        'We do not publish fixed prices, because the same request can be one sync between two apps or a set of flows feeding an ERP, a CRM and an AI assistant. You pay platform, API and AI usage costs directly to the providers. What moves the cost:',
        '• **Systems and directions.** Each system adds a connection to build and test, and two-way sync needs conflict rules.\n• **Access.** Modern APIs are quicker to work with than exports, file drops or screens.\n• **Timing.** Real-time flows need more handling and monitoring than a nightly batch.\n• **State of the data.** Duplicates and conflicting values need cleaning first.\n• **Documents, AI, hosting and regulated data.** Each adds testing and review.',
        'Every engagement starts with a free consultation through our [automation audit](/free-automation-audit). After that, you can choose:',
        '• **Single-flow build:** one sync or one document type, tested and switched on in stages.\n• **Connected-systems program:** several flows built on one agreed source of truth, in order of return.\n• **Data integration consulting only:** a systems review and a plan your own team can build from. See also [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Do It In-House, Hire a Systems Integrator, or Work With Clickmasters',
      subheading:
        'Three common routes to connected data, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it in-house',
          columns: [
            'Lowest cash cost, and your team knows the data. Good for simple, one-way syncs',
            'Error handling, logs and documentation are easily skipped, and knowledge can sit with one person',
          ],
        },
        {
          title: 'Large systems integrator or ERP partner',
          columns: [
            'Deep expertise in one platform. Suited to large implementations and migrations',
            'Often tied to one vendor. Small cross-tool flows may not justify the engagement',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `App, document and AI connections from one team, built in your accounts, which you own. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only integration. See [all AI services](/services)`,
            'We do not implement or migrate ERPs. Needs time from the people who own the data. Not worth it at very low volume',
          ],
        },
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Data Integration Services FAQs',
      items: [
        {
          title: 'What do data integration services include?',
          description:
            'Data integration services connect the systems your business data lives in, so information is entered once and reaches every system that needs it. That covers data integration consulting (discovery and planning), API and application integration, CRM and ERP syncs, database and cloud connections, data mapping and transformation, testing, deployment and monitoring. Where data arrives in documents, or AI needs access to it, those connections are part of the scope too.',
        },
        {
          title: 'What is the difference between system integration and data integration?',
          description:
            'System integration connects applications so that an action in one starts an action in another, such as a won deal creating an order. Data integration keeps the records themselves consistent across those applications. Most projects need both, so our data work usually includes system integration services for the apps involved.',
        },
        {
          title: 'What is the difference between API integration and data integration?',
          description:
            'An API is one way to reach a system\'s data: a documented interface that other software can call. API integration is the work of connecting systems through those interfaces. Data integration is the wider goal of making data consistent and available across systems, whichever route it takes: APIs, webhooks, database access, file transfers or documents. Most data integration projects use APIs where they exist and other routes where they do not.',
        },
        {
          title: 'Can you integrate CRM and ERP systems?',
          description:
            'Yes, where both systems allow it, which we confirm in discovery. A typical build sends won deals from the CRM to the ERP as customers and sales orders, and sends order status, invoices and balances back to the CRM. The key decisions are which system owns each field, how records are matched, and how fast changes must move. We connect and sync around your existing CRM and ERP; we do not implement or migrate them.',
        },
        {
          title: 'How does real-time data synchronization work?',
          description:
            'The source system sends a webhook or event when a record changes, and the integration updates the other systems within moments. Because events can arrive twice or out of order, each one is checked against the current record and written in a way that is safe to repeat. Where a system has no webhooks, the integration checks for changes every few minutes instead. Many flows do not need real time, and a scheduled sync is simpler to run.',
        },
        {
          title: 'Can legacy business systems be connected to modern cloud applications?',
          description:
            'Often, yes. Options include the system\'s own API if it has one, read access to its database through views or a replica, scheduled exports and file drops, and, for specific tasks, screen-based automation such as RPA. Some systems cannot be connected reliably, and we will tell you when that is the case. We confirm what each system offers during discovery and never promise a connection before checking.',
        },
        {
          title: 'Why do two connected systems still end up with different data?',
          description:
            'Usually because a change notice was missed, arrived late or arrived twice, or because both systems overwrite the same record. In our simulation of 1,000 customers over 30 days, a real-time sync that trusted every notice left about 19 problems. Adding checks and a nightly comparison of both systems left none. The fault rates were our assumptions, so test with your own.',
        },
        {
          title: 'How long does a business data integration project take?',
          description:
            'It depends on how many systems are involved, how they can be accessed, the state of the data and how quickly we get access and sign-off. One one-way sync between two modern apps is much quicker than two-way flows between a CRM, an ERP and accounting with several approval steps. We also switch on in stages. The timeline is agreed in your proposal after discovery, before any build starts.',
        },
        {
          title: 'Which system should be the source of truth?',
          description:
            'Usually the system where the data is created and owned by a team. Customer contact details often belong in the CRM, stock and prices in the ERP, and invoices in accounting. The answer can differ field by field. We agree it with you in discovery and write it into the field map, because two systems that both think they own a field will overwrite each other.',
        },
        {
          title: 'Do we need a data warehouse first?',
          description:
            'No. Most operational problems, such as retyped orders or mismatched customer records, are solved by connecting the systems you already run. A warehouse helps when you need history and analysis across many sources. If you have one, we can feed it through ETL or ELT pipelines. If you only need recurring reports, reporting automation on top of your connected systems may be enough.',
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
        'Get a free data integration consultation. We look at where data is retyped, mismatched or lost between your systems, then send back what is worth connecting first, which system should own each record, the approach we would use and a scoped proposal. If an integration is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Get a Data Integration Consultation',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
