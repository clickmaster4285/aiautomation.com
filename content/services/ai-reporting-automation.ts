// content/services/ai-reporting-automation.ts
// Service page: /services/ai-reporting-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "AI reporting automation" (the service, with AI summaries). The bare term "reporting
// automation" is declared by /solutions/reporting-automation; "automated financial reporting" belongs to
// /products/ai-finance-accounting/ai-financial-automation. Link to them; do not target them.
// See seo-content/ai-reporting-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-reporting-automation-seo/. Diagrams: scripts/content-images/pages/ai-reporting-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Tool and incident facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): research-round-2-2026-12-12.md. Added the positioning line "verified data first, AI-generated
// narrative second", visible discovery questions, data sources, preparation and checks, metric definitions, AI summary
// method, Tableau row, delivery and alerts, security, 4-column phases, maintenance and ownership. The "Three Common
// Mistakes" section was folded into other sections (failure-modes image now unused). No links to /solutions/*/for-*.
// Tableau, Microsoft Teams delivery and the handover-pack list need owner confirmation (see the research file).
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-reporting-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiReportingAutomation: ServiceContent = {
  slug: 'ai-reporting-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Reporting Automation Services | Clickmasters',
  metaDescription:
    'AI reporting automation services: reports and dashboards built from verified data in your BI tools, sent on schedule, with AI summaries a person approves.',
  keywords:
    'AI reporting automation, AI reporting automation services, automated management reporting, report automation services, automated client reporting, AI report generation, board report automation, KPI report automation, reporting automation services, automated reporting services, automated KPI reporting, AI-generated report summaries, automated dashboard reporting',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Reporting Automation Services for Management, Finance and Client Reports',
      subheading:
        'AI reporting automation pulls the figures for your recurring reports from the systems they live in, checks and reconciles them, fills the same report or dashboard on schedule, and adds a short AI-written summary of what changed for a person to review before it goes out. Clickmasters builds it in your own tools on one rule: verified data first, AI-generated narrative second, so every number can be traced to its source.',
      stats: [
        { label: 'REPORTS', value: 'Management packs, scorecards and client reports' },
        { label: 'CHECKS', value: 'Totals reconciled before anything is sent' },
        { label: 'AI', value: 'Summaries written from verified figures, reviewed' },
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
      heading: 'AI Reporting Automation at a Glance',
      content: [
        '• **What we do:** automated reporting services for the reports your team already builds by hand, from data collection and checks to delivery, with an AI summary on top.\n• **Typical reports:** weekly management packs, monthly board and investor updates, department scorecards, agency client reports and threshold alerts.\n• **Where it runs:** from your CRM, accounting, billing, ad and operations tools into Google Sheets, Data Studio (formerly Looker Studio), Power BI, Tableau or a PDF, sent by email, Slack or Microsoft Teams.\n• **Who decides:** the numbers come from your systems through fixed rules. AI drafts the words, and a named person approves them before anything goes out.\n• **Where it fits:** one of our AI & automation services, part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Reporting Automation Does, and What It Does Not',
      content: [
        'Most recurring reports are built the same way every week or month. Someone exports figures from three or four systems, pastes them into a spreadsheet, fixes whatever broke since last time, checks the totals, writes a paragraph about what changed and emails the file. The work is repetitive, it depends on one person being available, and a single pasting mistake can reach the leadership team or a client. AI reporting automation takes over that assembly, and keeps people in charge of what the report says.',
        'A reporting automation we build has five parts:',
        '• **Collection:** figures pulled from your source systems through their APIs or scheduled exports, for the right period, every time.\n• **Checks:** totals compared with the source, row counts and date ranges confirmed, and duplicates and missing data flagged before anything is calculated.\n• **Calculation:** KPIs, variances and comparisons worked out by fixed formulas you agree, the same way every period.\n• **AI summary:** a short draft of what moved, what looks unusual and what may need a decision, written only from the checked figures.\n• **Review and delivery:** a named person approves the summary, then the report or dashboard is sent to the right people in the format they read.',
        'AI reporting automation is not a data warehouse or a full business intelligence programme, and it does not prepare statutory accounts or replace your accountant. The table below shows where it sits next to the tools and services it is often confused with.',
      ],
      figure: fig(
        'report-pipeline',
        'How an automated report is built: figures are collected from the CRM, accounting, ad platforms and operations tools; checks reconcile totals and flag gaps; fixed formulas calculate KPIs and variances; AI drafts a summary from the checked figures; a named person reviews it; and the report is delivered by email, Slack, PDF or dashboard, with every run logged.',
        1117,
        'The five parts of every reporting automation we build. Formulas produce the numbers; AI only writes about them.'
      ),
    },

    // ========== REPORTING AUTOMATION VS BI AND THE WORK AROUND IT ==========
    {
      type: 'grid',
      eyebrow: 'Where it fits',
      tone: 'secondary',
      heading: 'Reporting Automation, BI Software, Data Integration and AI Analytics',
      subheading:
        'BI tools show and analyse data. Reporting automation does the work around them: collecting, preparing, checking, assembling, summarising and sending the report. The two usually work together.',
      columns: ['What it is', 'What it does', 'How it relates to this service'],
      items: [
        {
          title: 'Reporting automation',
          columns: [
            'Collects, checks, calculates, summarises and delivers a recurring report on schedule',
            'This service. For the general idea and examples by department, see [reporting automation examples](/solutions/reporting-automation)',
          ],
        },
        {
          title: 'BI software (Power BI, Tableau, Data Studio)',
          columns: [
            'Models, visualises and lets people explore data in dashboards',
            'The tool you license. We build in the one you already have and do not ask you to replace it',
          ],
        },
        {
          title: 'Dashboard development',
          columns: [
            'Designs the pages, visuals and filters readers use',
            'Part of this service when a report needs a dashboard, built in your BI tool',
          ],
        },
        {
          title: 'Data integration',
          columns: [
            'Keeps systems in step so records match, for example CRM and ERP',
            'A separate service: [data and integration services](/services/data-and-integration). Reports read the result',
          ],
        },
        {
          title: 'Data pipelines and warehouses',
          columns: [
            'Moves and stores large volumes of history across the business',
            'We build the small, report-level pipeline a report needs. A company-wide data platform needs a data engineering partner',
          ],
        },
        {
          title: 'AI analytics features',
          columns: [
            'Built-in summaries and questions in BI tools, such as Copilot in Power BI',
            'Useful drafts. We keep a named person approving anything that leaves the business',
          ],
        },
      ],
    },

    // ========== REPORTS WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'Reports we automate',
      tone: 'secondary',
      heading: 'Reports We Automate Most Often',
      subheading:
        'These are starting points. Each one is scoped to your systems, your formulas and the people who read it.',
      items: [
        {
          title: 'Weekly Management Pack',
          description:
            'Automated KPI reporting across sales, operations, cash and service, from several systems in one consistent pack, with a short summary of what moved since last week.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Board and Investor Updates',
          description:
            'The same structure every month or quarter, figures filled from source, and draft commentary for the finance lead or founder to edit and approve.',
          icon: 'BookOpen',
        },
        {
          title: 'Finance Reporting',
          description:
            'Revenue, margin, receivables and spend against budget, pulled from accounting and billing, with variances flagged for the finance team to explain.',
          icon: 'TrendingUp',
          link: '/products/ai-finance-accounting/ai-financial-automation',
        },
        {
          title: 'Agency Client Reports',
          description:
            'Monthly reports per client from ad, analytics and CRM data, branded and checked, with commentary the account manager reviews before sending.',
          icon: 'Megaphone',
          link: '/industries/ai-automation-for-marketing-agencies',
        },
        {
          title: 'Sales and Pipeline Reports',
          description:
            'Pipeline by stage, owner and source, built from the CRM on schedule, so the sales meeting starts from the same numbers.',
          icon: 'Target',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Threshold Alerts',
          description:
            'Instead of waiting for the next report, a message goes to the owner when a metric crosses a limit you set, with the figures behind it.',
          icon: 'Zap',
          link: '/services/ai-workflow-automation',
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Monthly Client Report for a Marketing Agency',
      content: [
        'Take a marketing agency that sends every client a monthly performance report. Today each account manager spends the first days of the month exporting from Google Ads, Meta Ads, Google Analytics and the client\'s CRM, pasting into a slide template and writing a commentary. Reports go out late when a busy month and the start of a new month collide.',
        '1. **Collect:** on the first working day, the workflow pulls the previous month\'s spend, clicks, conversions and leads for each client through the platforms\' APIs.\n2. **Check:** spend is compared with each platform\'s own total, date ranges and currencies are confirmed, and any client with missing or unusual data is flagged to the account manager instead of being reported.\n3. **Calculate:** cost per lead, conversion rates and month-on-month changes are worked out by the agency\'s agreed formulas, not by the AI.\n4. **Build:** the figures fill the client\'s branded dashboard and a PDF version.\n5. **Summarise:** an AI step drafts a short commentary from the checked table: the biggest changes, likely reasons from campaign notes, and suggested next steps.\n6. **Review:** the account manager edits and approves the commentary. Nothing reaches the client without that step.\n7. **Send and log:** the report goes to the client contacts, and the run is logged with the source totals it used.',
        'The account manager now spends their time on what the numbers mean rather than on building the slides. The same pattern works for a [weekly management pack](/solutions/reporting-automation), a [CRM pipeline report](/solutions/crm-automation) or the reports an [accounting or finance team](/industries/ai-automation-for-finance-accounting) sends each month.',
      ],
    },

    // ========== RULES VS AI VS PEOPLE ==========
    {
      type: 'grid',
      eyebrow: 'Rules, AI or people',
      tone: 'paper',
      heading: 'Which Parts of a Report Should AI Handle?',
      subheading:
        'Almost all of a report is plain data work. AI is useful for the words, and people stay responsible for what the report says.',
      columns: ['Part of the report', 'Best handled by', 'Why'],
      items: [
        {
          title: 'Pulling figures from source systems',
          columns: ['Rules', 'The same query for the same period should give the same answer every time'],
        },
        {
          title: 'Joining and reconciling data',
          columns: ['Rules with checks', 'Totals are compared with the source, so a broken join is caught before it is reported'],
        },
        {
          title: 'Calculating KPIs, variances and growth',
          columns: ['Rules', 'Numbers must be exact and explainable. Language models are not calculators'],
        },
        {
          title: 'Spotting unusual movements',
          columns: ['Rules first, AI to explain', 'Thresholds decide what is unusual; AI drafts a plain-language note on it'],
        },
        {
          title: 'Writing the summary and commentary',
          columns: ['AI, reviewed by a person', 'Drafting saves time. The reviewer checks every claim against the figures'],
        },
        {
          title: 'Deciding what to tell the board or a client',
          columns: ['A person', 'The report prepares the facts. People decide the message and the action'],
        },
      ],
    },

    // ========== HOW AI SUMMARIES ARE WRITTEN AND CHECKED ==========
    {
      type: 'text',
      eyebrow: 'AI summaries',
      tone: 'ink',
      heading: 'How AI-Generated Report Summaries Are Written and Checked',
      content: [
        '**Verified data first, AI-generated narrative second.** AI-powered reporting is only useful if the words match the numbers, so every summary we build follows the same steps:',
        '1. **Calculate first.** Every difference, percentage and comparison with the previous period is worked out by formulas before the AI step runs.\n2. **Send only the checked table.** The model receives the figures that passed the checks, plus any notes you choose, such as campaign or operations notes. Aggregated figures, not customer-level records, unless agreed.\n3. **Limit what it may say.** The instructions allow it to quote only figures in the table, use each metric\'s agreed name, and say when a cause is not in the data rather than guess.\n4. **Check every number in the text.** An automated step compares each number in the draft with the table before anyone reads it.\n5. **A named person approves.** The reviewer edits and signs off. Edits are kept, so the instructions improve over time.',
        'An illustrative example, not a client case, of the kind of draft a reviewer sees: "New leads 412, down 9% on last month. Paid search cost per lead rose from 38 to 46 after the budget change on the 12th. Two clients are flagged: their conversion tracking reported no data for six days. Question for review: should those two clients be shown with a note?"',
        'Language models can be wrong with confidence. Anthropic\'s guidance says they "can sometimes generate text that is factually incorrect" and advises validating critical information, and OpenAI calls hallucinations "a fundamental challenge for all large language models" (September 2025). Built-in BI summaries need the same care. Copilot in Power BI can add a summary to email subscriptions (a preview feature): Microsoft says it is "enabled by default" for new eligible subscriptions, that "All email subscription recipients receive the Copilot summary", and that "Copilot doesn\'t support user-defined prompts". Tableau Pulse takes a similar line to ours: Salesforce says its language model "doesn\'t analyze your data" and instead draws on "pre-calculated insights". For the step-by-step setup in your own tools, see our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting).',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Where reports live',
      tone: 'ink',
      heading: 'Dashboards in Sheets, Data Studio, Power BI or Tableau: We Build in the Tool You Have',
      subheading:
        'We build on the tools your readers already use and do not ask you to replace your BI platform. The choice depends on who reads the report, how often the data changes and what you already pay for.',
      columns: ['Destination', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Google Sheets or Excel',
          columns: [
            'Finance and operations teams who want to see and check every number, and add their own notes',
            'Size limits: a Google Sheets file holds up to 20 million cells, and an Excel sheet 1,048,576 rows. Long histories belong in a database, with the sheet showing the summary',
          ],
        },
        {
          title: 'Data Studio (formerly Looker Studio)',
          columns: [
            'Shareable dashboards on Google data such as Ads and Analytics, often for agency clients',
            'Free, but data refreshes per connector: Google Analytics every 12 hours by default, Google Ads fixed at 12 hours, Google Sheets every 15 minutes. The AI features need Data Studio Pro. Renamed from Looker Studio in April 2026',
          ],
        },
        {
          title: 'Power BI',
          columns: [
            'Businesses on Microsoft 365 that want governed dashboards across several data sources',
            'Shared capacity (for example a Pro licence) allows 8 scheduled refreshes a day per semantic model, Premium or Fabric capacity up to 48. Copilot summaries need paid Fabric capacity, and still need checking',
          ],
        },
        {
          title: 'Tableau',
          columns: [
            'Teams that already run Tableau Cloud or Tableau Server for analysis',
            'Subscriptions email a PNG or PDF snapshot, and data-driven alerts need a continuous numeric axis. Pulse summaries are separate and still need checking',
          ],
        },
        {
          title: 'Airtable or your CRM\'s reports',
          columns: [
            'The data already lives in one system. See [Airtable automation](/platforms/airtable-automation-services) and [HubSpot automation](/platforms/hubspot-automation-services)',
            'Reports that need data from other systems usually need a sync first',
          ],
        },
        {
          title: 'PDF, email or Slack digest',
          columns: [
            'Readers who will not open a dashboard: boards, clients, busy managers',
            'A static file is a snapshot. Keep the source dashboard for anyone who needs to dig in',
          ],
        },
      ],
    },

    // ========== SHOULD YOU AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'paper',
      heading: 'Is This Report Worth Automating? Five Questions',
      content: [
        'Not every report should be automated. Some should be stopped. We ask these questions about each recurring report in the audit, in this order. The first one removes more work than any automation, because a report that arrives on time and that nobody acts on only moves the cost from people to software.',
        '1. **Does anyone act on it?** If not, stop producing it.\n2. **Are the definitions of its figures agreed?** If not, agree them first.\n3. **Can its data sources be reached?** If not, fix access or integration first.\n4. **Does it repeat on a schedule from the same sources?** If so, automate collection, checks and delivery.\n5. **Do readers need context?** If so, add an AI summary that a person reviews.',
        'For each report that passes, discovery then records: who reads it and what they decide; how it is built today and how long that takes; each source system and who can grant access; the definition and owner of each figure; how fresh the data must be; the format and channel readers use; who reviews the commentary; and whether it holds personal or client-confidential data.',
        'Reports are usually connected to other workflows. Once the figures are flowing, the same connections can drive [AI workflow automation](/services/ai-workflow-automation), such as creating a task when a metric slips, or feed a wider process such as month-end close, built through our [business process automation services](/services/business-process-automation).',
      ],
      figure: fig(
        'report-decision',
        'Five questions before automating a report: if nobody acts on it, stop producing it; if the definitions of its figures are disputed, agree them first; if the data sits in systems that cannot be reached, fix access or integration first; if it repeats on a schedule from the same sources, automate collection, checks and delivery; and if readers need context, add an AI summary that a person reviews.',
        1321
      ),
    },

    // ========== DATA SOURCES ==========
    {
      type: 'grid',
      eyebrow: 'Data sources',
      tone: 'secondary',
      heading: 'Connecting Your Data Sources: CRM, Finance, Ads, Support and Databases',
      subheading:
        'We report from CRMs, accounting and billing tools, ad and analytics platforms, e-commerce stores, helpdesks, databases, spreadsheets and internal apps. How each is reached decides how fresh the report can be.',
      columns: ['Method', 'When we use it', 'What limits freshness'],
      items: [
        {
          title: 'Native connector in the BI tool',
          columns: [
            'The BI tool already connects to the source, such as Google Ads in Data Studio',
            'The connector\'s own refresh schedule and the fields it exposes',
          ],
        },
        {
          title: 'Integration platform',
          columns: [
            'Pulling from several apps on a schedule through [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services)',
            'Platform run limits, the source\'s API limits and the access the account was given',
          ],
        },
        {
          title: 'Direct API',
          columns: [
            'When we need exact fields, periods or history a connector does not offer',
            'API rate limits and token expiry, which we confirm per system in discovery',
          ],
        },
        {
          title: 'Scheduled export or file',
          columns: [
            'Systems with no usable API, or files that arrive by email. Data in PDFs or scans needs [document automation](/solutions/document-automation) first',
            'When the export runs and whether its columns stay the same',
          ],
        },
        {
          title: 'Read-only database access',
          columns: [
            'Systems you host, or a database another team already maintains',
            'Changes to the database structure, and queries kept light so the live system is not slowed',
          ],
        },
      ],
    },

    // ========== PREPARATION AND CHECKS ==========
    {
      type: 'grid',
      eyebrow: 'Preparation & checks',
      tone: 'paper',
      heading: 'How We Prepare and Check Every Figure Before It Is Reported',
      subheading:
        'Each step runs in order on every run. If a blocking check fails, the report is held and its owner alerted instead of being sent. No method makes data perfect; these steps make errors visible before readers see them.',
      columns: ['Step', 'What happens', 'What it catches'],
      items: [
        {
          title: '1. Extract and wait for complete loads',
          columns: [
            'Data for the agreed period is pulled from each source. A late or failed load is retried, then the report is held',
            'Half-loaded data, expired logins and failed syncs',
          ],
        },
        {
          title: '2. Standardise',
          columns: [
            'Dates, time zones, currencies and naming are put into one format',
            'Weeks that start on different days, mixed currencies, inconsistent labels',
          ],
        },
        {
          title: '3. Match records across systems',
          columns: [
            'The same client, product or campaign is linked across systems through a mapping table. Unmatched records are listed for a person',
            'A client spelt differently in the ad account, CRM and billing',
          ],
        },
        {
          title: '4. Join, remove duplicates and calculate',
          columns: [
            'Datasets are joined, duplicates removed by unique ID, and KPIs calculated by the agreed formulas',
            'Joins that double-count or drop rows; the same invoice counted twice',
          ],
        },
        {
          title: '5. Reconcile to source',
          columns: [
            'Row counts and totals are compared with each source system within an agreed tolerance',
            'A renamed field or changed filter that quietly changes the totals',
          ],
        },
        {
          title: '6. Record provenance and freshness',
          columns: [
            'Each figure is traced to its system, field and extract time, and the report shows when each source was last updated',
            'Stale data presented as current; figures nobody can trace',
          ],
        },
        {
          title: '7. Log the run and sign off',
          columns: [
            'An audit trail records inputs, checks passed or failed, the reviewer and the send time. Consequential reports wait for a person to approve',
            'Questions later about what a report said and why',
          ],
        },
      ],
    },
    {
      type: 'text',
      eyebrow: 'Why checks matter',
      tone: 'secondary',
      heading: 'Why Spreadsheet Reports Break, and What the Checks Replace',
      content: [
        'Field audits of business spreadsheets have found errors in most of the ones examined (Raymond Panko, EuSpRIG, 2000 and 2015). In October 2020, Public Health England left 15,841 positive COVID-19 cases, from 25 September to 2 October, out of its daily figures because some files exceeded the maximum file size its system could load. Spreadsheets also have hard limits: Excel holds 1,048,576 rows per sheet, and the old .xls format only 65,536.',
        'Automated reporting does not remove these risks by itself. An automated report is trusted because it arrives on time and looks the same every month, which makes a wrong number more dangerous, not less. That is why calculations move out of hand-copied cells into fixed, tested formulas, and why every run checks row counts and totals against the source before anything is sent. Google Analytics 4, for example, keeps user-level data for explorations for 2 or 14 months, so a year-on-year comparison needs the data stored elsewhere, and the checks confirm the stored history is complete.',
      ],
    },

    // ========== METRIC DEFINITIONS ==========
    {
      type: 'grid',
      eyebrow: 'Metric definitions',
      tone: 'paper',
      heading: 'Metric Definitions: The Figures Teams Most Often Disagree On',
      subheading:
        'Most reporting arguments are about definitions, not data. Every report we build uses one agreed definition per metric, written down before anything is automated. Operating costs and other KPIs follow the same pattern.',
      columns: ['Metric', 'Where teams usually disagree', 'What we agree in writing'],
      items: [
        {
          title: 'Revenue',
          columns: [
            'Booked, invoiced or received; with or without tax, refunds and credit notes',
            'Which system and field, which date, what is excluded',
          ],
        },
        {
          title: 'Leads',
          columns: [
            'Every form fill, or only those that meet a qualification rule',
            'The qualification rule and the system that records it',
          ],
        },
        {
          title: 'Conversion rate',
          columns: [
            'Which step to which step, and over what period',
            'Numerator, denominator and time window',
          ],
        },
        {
          title: 'Customer acquisition cost',
          columns: [
            'Ad spend only, or including salaries, tools and agency fees',
            'Which costs are included and how they are allocated',
          ],
        },
        {
          title: 'Retention',
          columns: [
            'Customers or revenue; monthly or annual; how pauses and downgrades count',
            'The base, the period and the treatment of edge cases',
          ],
        },
        {
          title: 'Pipeline value',
          columns: [
            'Weighted by stage probability or not; which stages count',
            'Stages included, weighting and the snapshot date',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our AI Reporting Automation Process: Six Phases, Each With a Gate',
      content: [
        'Reporting automation follows the same published process as all our work, from audit to production. Two things matter most for reports: the metric definitions are approved in writing before building (see [how to write metric definitions](/solutions/reporting-automation) for what each should contain), and the automated report runs alongside the manual one until the numbers match before the manual version is switched off.',
        'How long each phase takes depends on the number of reports and sources, the state of the data and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI reporting automation project with the gate after each: discovery (reports and readers agreed), strategy and mapping (you approve the definitions and checks), development (runs on test data), testing alongside the manual report until figures match (your team signs off), staged deployment (named owner and alerts on) and monitoring of checks, delivery and commentary edits.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Reports',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'Steps', 'What you receive', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'Reporting audit: recurring reports, readers and decisions; source systems and how each can be reached; who grants access',
            'A list of reports to automate, merge or stop, and a source and access map',
            'Agreement on the first report to automate, and the reports to stop',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'Metric definitions, data flow from source to report, checks and tolerances, AI summary rules, reviewer and delivery',
            'A written metric dictionary and report specification',
            'You approve the definitions and checks in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'Connections, data preparation, calculations, dashboard or template, AI summary step, alerts and run log, built in your accounts',
            'A working build',
            'It runs end to end on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Runs alongside the manual report, including period ends, missing data, a revoked login and a late file, until the figures match',
            'A test record showing matched figures and handled failures',
            'Your team signs off on figures and commentary',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on report by report, with scheduled delivery, alerts and the named owner in place',
            'Live reports, documentation and access',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'Check failures, late deliveries and commentary edits are reviewed, and fixes made. Scope and terms are agreed per project',
            'Regular review notes',
            'The next report to automate or retire',
          ],
        },
      ],
    },

    // ========== DELIVERY AND ALERTS ==========
    {
      type: 'grid',
      eyebrow: 'Delivery & alerts',
      tone: 'paper',
      heading: 'Report Delivery, Alerts and Failure Notifications',
      subheading:
        'Reports reach people in the format they read, each audience gets only its own figures, and a failed run is reported instead of going quiet.',
      columns: ['Delivery', 'How it works', 'What to watch'],
      items: [
        {
          title: 'Scheduled email and PDF',
          columns: [
            'Power BI subscriptions, Data Studio scheduled delivery or Tableau subscriptions, or an email we build',
            'In Power BI, the image in a subscription email shows data as the subscription owner sees it',
          ],
        },
        {
          title: 'Dashboard access',
          columns: [
            'Readers open the live dashboard, with filters per role where the tool supports them',
            'Permissions are reviewed when people change role or leave',
          ],
        },
        {
          title: 'Slack',
          columns: [
            'A digest or alert posted to a channel through an incoming webhook',
            'Slack says a webhook URL "contains a secret", so it is stored like a password',
          ],
        },
        {
          title: 'Microsoft Teams',
          columns: [
            'Messages posted through the Workflows app, which replaced Office 365 connectors in May 2026',
            'Microsoft notes a workflow is tied to its owner and can be orphaned if no co-owner is assigned, so we add one',
          ],
        },
        {
          title: 'Threshold alerts',
          columns: [
            'A message when a metric crosses a limit you set. Power BI data alerts work on dashboard tiles; Tableau data-driven alerts on charts with a continuous numeric axis. Where an alert should start a task, see [AI workflow automation](/services/ai-workflow-automation)',
            'Alerts only work on refreshed data, so freshness checks run first',
          ],
        },
        {
          title: 'Failure notifications',
          columns: [
            'When a refresh or check fails, the named owner is told what failed and when the report will follow. By default, Power BI emails refresh failures to the semantic model owner',
            'Each failure has a named owner and a backup',
          ],
        },
        {
          title: 'Role-based distribution',
          columns: [
            'Each audience has its own recipient list, and each subscription is created by an account that sees only that audience\'s data',
            'A single subscription for everyone can show one branch or client the figures of another',
          ],
        },
      ],
    },

    // ========== SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Security & access',
      tone: 'secondary',
      heading: 'Security, Access and Data Protection in Automated Reporting',
      content: [
        'Reports often carry customer, staff or financial data, so access is designed in from the start:',
        '• **Least-privilege access.** Each connection uses a service account with read-only access to only the data the report needs.\n• **Credential management.** Logins and keys are kept in your accounts or a secrets store, never in a spreadsheet or a shared document.\n• **Role-based permissions.** Where the BI tool supports row-level security, readers see only their rows. In Power BI, RLS "only restricts data access for users with Viewer permissions", not workspace Admins, Members or Contributors, so workspace roles are kept tight.\n• **Client separation.** For agencies, each client\'s data, credentials and recipients are kept apart, so each client\'s report is built only from that client\'s data.\n• **Secure connections.** Data moves over encrypted connections, and reports are not shared through public links.\n• **Logs and retention.** Run logs and access are kept for an agreed period, then removed.\n• **Handover.** Our access is removed when the work is handed over, unless you keep us on.',
        'Under GDPR Article 5(1)(c), a report should include only the personal data its reader needs, and any provider that processes personal data for you needs an Article 28 contract. We use AI providers whose business terms say your data is not used for training.',
        '**Sources, checked 12 December 2026:** [Microsoft: Power BI data refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data), [Microsoft: Power BI email subscriptions](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe), [Microsoft: Copilot summaries in subscriptions](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-summaries-in-subscriptions), [Microsoft: row-level security](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security), [Microsoft: Power BI data alerts](https://learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts), [Microsoft: Teams webhooks and Workflows](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/what-are-webhooks-and-connectors), [Slack: incoming webhooks](https://docs.slack.dev/messaging/sending-messages-using-incoming-webhooks), [Tableau: data-driven alerts](https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm), [Tableau Pulse release notes](https://docs.salesforce.com/tableau/current/en-us/online/pulse_intro.md) and [Google: Looker Studio is Data Studio](https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio).',
        'Tool and regulatory details on this page are correct as of December 2026 and change often, so check them again before you rely on them. We do not claim certifications or regulatory compliance on your behalf. Automated reports support your finance team and accountants; they do not replace statutory accounts, audits or tax advice. We do not provide legal or accounting advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'Maintenance & ownership',
      tone: 'ink',
      heading: 'Maintenance, Monitoring and Ownership After Launch',
      content: [
        'Source systems change their fields, new products and cost centres appear, and readers ask for new figures. These are the measures we review with clients, because each one points to a specific fix:',
        '• **On-time delivery:** reports sent when promised, and the reason for any that were held back.\n• **Check failures:** how often a reconciliation or completeness check stopped a report, and what caused it. A rising count usually means a source system changed.\n• **Commentary edits:** how much reviewers change the AI summary. Heavy edits mean the instructions or the inputs need work.\n• **Questions about the numbers:** how often readers dispute a figure. Each dispute is usually a definition to tighten.\n• **Data freshness:** how old the data is when the report is read, compared with what the readers need.\n• **Reports still built by hand:** the reports, or parts of reports, people still assemble around the automation.',
        'Maintenance covers what changes after launch: a source system or API that changes its fields, a new metric or product line, a definition the business decides to change, and the triage of any failed run. The documentation handed over covers the metric definitions, a map of sources and connections, the checks and tolerances, the AI instructions, where the run log is kept, a runbook for common failures, and who has access to what.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their reporting. Others take full ownership after handover. Either way, the reports, dashboards, formulas and AI instructions belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What AI Reporting Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one report can be a single sheet from one system or a board pack from eight sources with reconciliations and commentary. Every proposal ties the fee to concrete deliverables: the audit, the definitions, the build and any ongoing support. You pay platform, BI and AI usage costs directly to the providers, so there is no mark-up hidden in a licence fee.',
        'What moves the cost:',
        '• **Number of reports and sources.** Each source adds a connection and checks; each report adds a template and a reviewer.\n• **How the sources can be reached.** APIs are quicker than systems that only export files or need screen automation.\n• **State of the data.** Agreed definitions and clean records are quick to build on. Disputed figures and duplicates need work first.\n• **Checks and reconciliations.** Finance and board reports need more of them than an internal dashboard.\n• **AI summaries.** Commentary adds instructions, testing and a review step for each report.\n• **How much you want us to run.** A one-off build costs less up front than a build plus ongoing monitoring.',
        'To estimate the return from your own figures, see [workflow automation ROI](/blog/workflow-automation-roi). The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the reports your team builds by hand, tell you which to automate, which to merge and which to stop, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Reporting Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your recurring reports, with a plain answer on which to automate, merge or stop',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Single report build',
          columns: [
            'One recurring report automated end to end, run alongside the manual version until it matches',
            'A first project, or proof before a wider rollout',
          ],
        },
        {
          title: 'Reporting programme',
          columns: [
            'Several reports built on shared connections, definitions and checks, in order of return',
            'Leadership, finance or agency teams with many recurring reports',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Report review, definitions and a build plan your own team can follow. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with an in-house data or finance systems team',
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
        'We would rather say no early than automate a report you cannot trust. We are probably not the right partner if:',
        '• **You need statutory accounts, audited figures or tax filings.** We automate management and operational reporting. Your accountant or auditor prepares and signs the official numbers.\n• **You need a data warehouse and analytics team.** We automate recurring reports on the systems you have; a large data platform needs a data engineering partner.\n• **You want AI to write reports nobody checks.** Every summary we build has a named reviewer.\n• **The report is a one-off analysis.** Automation pays back on reports that repeat. A one-off question is better answered by an analyst.\n• **Nobody can agree what the figures mean.** We can help agree the definitions, but we will not automate a disputed number.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Your BI Tool, a Reporting App, or Working With Clickmasters',
      subheading: 'Three common routes to automated reports, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself in Excel, Sheets or Power BI',
          columns: [
            'Lowest cash cost. Your team knows the numbers. Good when one person has time and skills',
            'Checks and documentation are often skipped. The report depends on one person, and source changes break it quietly',
          ],
        },
        {
          title: 'Buy an off-the-shelf reporting app',
          columns: [
            'Quick for common sources such as ad platforms and analytics. Templates included',
            'Limited to the connectors and formulas the app supports. Custom checks, finance data and review steps are often out of reach',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Custom reporting automation: definitions, connections, checks, AI summaries and review steps built around your reports, in tools you own',
            'Costs more up front than doing it yourself. Needs time from the people who own the figures. Not worth it for one-off reports',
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
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [AI workflow automation](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation) and [robotic process automation](/services/robotic-process-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [business growth automation](/services/business-growth-automation) and [AI agents and assistants](/services/ai-agents-and-assistants).\n• **Reporting solutions:** [reporting automation](/solutions/reporting-automation), [reporting automation with n8n](/solutions/reporting-automation/with-n8n) and [reporting automation with Salesforce](/solutions/reporting-automation/with-salesforce).\n• **Software:** [AI financial automation](/products/ai-finance-accounting/ai-financial-automation), [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation), [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software) and [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [marketing agencies](/industries/ai-automation-for-marketing-agencies) and [professional services](/industries/ai-automation-for-professional-services).\n• **Guides:** [how to automate business reporting](/blog/how-to-automate-business-reporting), [CRM and ERP integration](/blog/crm-erp-integration), [workflow automation ROI](/blog/workflow-automation-roi) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).\n• **Documents and agents:** [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) for figures that arrive as PDFs, and [AI agent development](/services/ai-agent-development) for assistants that answer questions about the data.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Reporting Automation FAQs',
      items: [
        {
          title: 'What is AI reporting automation?',
          description:
            'AI reporting automation is software that builds your recurring reports for you. It collects figures from your systems, checks them against the source, calculates KPIs with fixed formulas, fills the report or dashboard, and sends it on schedule. An AI step drafts a short summary of what changed, written only from the checked figures, and a person reviews it before it goes out.',
        },
        {
          title: 'Which reports can be automated?',
          description:
            'Any report that repeats on a schedule from the same sources: weekly management packs, monthly board and investor updates, department scorecards, sales pipeline reports, finance reports against budget and agency client reports. Threshold alerts are a useful addition. One-off analyses and reports whose figures nobody agrees on are poor candidates until the definitions are settled.',
        },
        {
          title: 'Can AI get the numbers wrong?',
          description:
            'It can, which is why we never let it calculate them. Every figure comes from your source systems through fixed formulas, with totals checked against the source before anything is reported. The AI only writes about figures that have already passed those checks, and a named person reviews the summary. If a check fails, the report is held and the owner is alerted.',
        },
        {
          title: 'Which systems can you report from?',
          description:
            'Most systems that offer an API or a scheduled export: CRMs such as HubSpot and Salesforce, accounting and billing tools, ad platforms, analytics, helpdesks, project tools, databases and spreadsheets. We confirm access for each system during discovery. Systems with no API can sometimes be reached through exports or screen automation, which we discuss before promising anything.',
        },
        {
          title: 'Do we need Power BI or another BI tool?',
          description:
            'No. Many automated reports work well as a Google Sheet, a Data Studio dashboard or a PDF sent by email. If you already use Power BI or another BI tool, we build on it. The right destination depends on who reads the report and what they do with it, which we agree in the audit.',
        },
        {
          title: 'How is this different from a dashboard?',
          description:
            'A dashboard shows numbers when someone opens it. Reporting automation makes sure the numbers are collected, checked and delivered on schedule, with a summary of what changed, to people who may never open a dashboard. The two often work together: the automation keeps the dashboard current and sends a digest that links to it.',
        },
        {
          title: 'Can you automate client reporting for an agency?',
          description:
            'Yes. Agency client reports are a common starting point because they repeat monthly per client from the same platforms. We pull ad, analytics and CRM data per client, check it, fill a branded template or dashboard, and draft commentary for the account manager to edit and approve. Clients receive the report only after that review.',
        },
        {
          title: 'Is our data safe?',
          description:
            'We design with privacy in mind: each connection gets only read access to the data a report needs, credentials stay in your accounts, and only aggregated figures are sent to an AI model for the summary, not customer-level records, unless agreed. Whether an AI provider uses your data for training depends on the provider and your settings, which we confirm during discovery.',
        },
        {
          title: 'How much does AI reporting automation cost?',
          description:
            'Cost depends on the number of reports and sources, how each source can be reached, the state of your data, the checks and reconciliations needed, AI summaries and whether we run it after launch. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform, BI and AI usage fees are paid by you.',
        },
        {
          title: 'How long does it take to automate a report?',
          description:
            'It depends on the number of sources, the state of the data and how quickly we get access. A single report from one clean system is much quicker than a board pack from several systems with reconciliations. We also run the automated report alongside the manual one until the figures match. The timeline is agreed in your proposal after discovery.',
        },
        {
          title: 'What happens when a source system changes?',
          description:
            'The checks catch it. If a field is renamed, a sync fails or totals no longer match the source, the report is held and the named owner is alerted, rather than a wrong report being sent. The issue is fixed, the report is re-run, and the change is recorded in the documentation. This is the main reason checks matter more than speed.',
        },
        {
          title: 'Who owns the reports?',
          description:
            'You do. The reports, dashboards, formulas, checks and AI instructions are built in your accounts, and you receive the documentation and access at deployment. You pay platform, BI and AI usage costs directly to the providers. You can keep us on for monitoring and changes, hand the work to your own team, or move it to another provider later.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Report That Takes the Longest',
      subheading:
        'Book a free automation audit and bring one recent report. We look at the reports your team builds by hand and who reads them, then send back which to automate first, which to merge or stop, how the figures will be checked, and a scoped proposal. If a report is not worth automating, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
