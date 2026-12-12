// content/services/ai-reporting-automation.ts
// Service page: /services/ai-reporting-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "AI reporting automation" (the service, with AI summaries). The bare term "reporting
// automation" is declared by /solutions/reporting-automation; "automated financial reporting" belongs to
// /products/ai-finance-accounting/ai-financial-automation. Link to them; do not target them.
// See seo-content/ai-reporting-automation-seo/05-cannibalization-audit.md.
// Source package: seo-content/ai-reporting-automation-seo/. Diagrams: scripts/content-images/pages/ai-reporting-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Tool and incident facts are dated and sourced in file 06; re-check them before relying on them.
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
    'AI reporting automation services: recurring reports and dashboards built from your systems, checked, sent on schedule, with AI summaries a person reviews.',
  keywords:
    'AI reporting automation, AI reporting automation services, automated management reporting, report automation services, automated client reporting, AI report generation, board report automation, KPI report automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Reporting Automation Services for Management, Finance and Client Reports',
      subheading:
        'AI reporting automation pulls the figures for your recurring reports from the systems they live in, checks and reconciles them, fills the same report or dashboard on schedule, and adds a short AI-written summary of what changed for a person to review before it goes out. Clickmasters builds it in your own tools, so every number can be traced to its source.',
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
        '• **What we do:** automate the reports your team already builds by hand, from data collection to delivery, with an AI summary on top.\n• **Typical reports:** weekly management packs, monthly board and investor updates, department scorecards, agency client reports and threshold alerts.\n• **Where it runs:** from your CRM, accounting, billing, ad and operations tools into Google Sheets, Data Studio (formerly Looker Studio), Power BI or a PDF, sent by email or Slack.\n• **Who decides:** the numbers come from your systems through fixed rules. AI drafts the words, and a named person approves them before anything goes out.\n• **Where it fits:** one of our AI & automation services, part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).',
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
        'AI reporting automation is not a data warehouse or a full business intelligence programme, and it does not prepare statutory accounts or replace your accountant. For the general idea of automated reports, see [reporting automation](/solutions/reporting-automation). For finance-specific workflows such as month-end and receivables, see [AI financial automation](/products/ai-finance-accounting/ai-financial-automation). If the figures you need are scattered across systems that disagree, start with [data and integration services](/services/data-and-integration).',
      ],
      figure: fig(
        'report-pipeline',
        'How an automated report is built: figures are collected from the CRM, accounting, ad platforms and operations tools; checks reconcile totals and flag gaps; fixed formulas calculate KPIs and variances; AI drafts a summary from the checked figures; a named person reviews it; and the report is delivered by email, Slack, PDF or dashboard, with every run logged.',
        1117,
        'The five parts of every reporting automation we build. Formulas produce the numbers; AI only writes about them.'
      ),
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
            'Sales, operations, cash and service KPIs from several systems in one consistent pack, with a short summary of what moved since last week.',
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
        'The account manager now spends their time on what the numbers mean rather than on building the slides. The same pattern works for a [weekly management pack](/solutions/reporting-automation), a [CRM pipeline report](/solutions/crm-automation) or [reports for accounting firms](/solutions/reporting-automation/for-accounting-firms).',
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

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Where reports live',
      tone: 'ink',
      heading: 'Google Sheets, Data Studio, Power BI or PDF: Where the Report Lives',
      subheading:
        'We build on the tools your readers already use. The choice depends on who reads the report, how often the data changes and what you already pay for.',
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
            'Shared capacity (for example a Pro licence) allows 8 scheduled refreshes a day, Premium or Fabric capacity up to 48. Copilot summaries need paid Fabric capacity, and still need checking',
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
        'Not every report should be automated. Some should be stopped. We ask these questions about each recurring report in the audit, in this order. The first one removes more work than any automation.',
        'Reports are usually connected to other workflows. Once the figures are flowing, the same connections can drive [AI workflow automation](/services/ai-workflow-automation), such as creating a task when a metric slips, or feed a wider process such as month-end close, built through our [business process automation services](/services/business-process-automation).',
      ],
      figure: fig(
        'report-decision',
        'Five questions before automating a report: if nobody acts on it, stop producing it; if the definitions of its figures are disputed, agree them first; if the data sits in systems that cannot be reached, fix access or integration first; if it repeats on a schedule from the same sources, automate collection, checks and delivery; and if readers need context, add an AI summary that a person reviews.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'Our AI Reporting Automation Process: Six Phases, Each With a Gate',
      content: [
        'Reporting automation follows the same published process as all our work, from audit to production. Two things matter most for reports. Before building, we agree the definition of every figure in writing, because most reporting arguments are about definitions rather than data. And before switching off the manual report, we run the automated version alongside it until the numbers match.',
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
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We list your recurring reports, who reads each one and what they do with it, and check how each source system can be reached',
            'Agreement on the first report to automate, and the reports to stop',
          ],
        },
        {
          title: '2. Strategy and mapping',
          columns: [
            'We write down the definition and source of every figure, the checks, the formulas, the reviewer and the delivery',
            'You approve the definitions and checks in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the collection, checks, calculations, report template, AI summary step and logging in your accounts',
            'A working build that runs on test data',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'The automated report runs alongside the manual one, including period ends, missing data and source changes, until the figures match',
            'Your team signs off on figures and commentary',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Switched on in stages, report by report. Documentation and access are handed over',
            'A named owner on your side and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We watch check failures, late deliveries and how much reviewers change the commentary, and adjust. Scope and terms are agreed per project',
            'Regular review and the next report to automate or retire',
          ],
        },
      ],
    },

    // ========== ACCURACY & RISK ==========
    {
      type: 'text',
      eyebrow: 'Accuracy & risk',
      tone: 'paper',
      heading: 'Accuracy, Data Protection and AI Risk in Automated Reporting',
      content: [
        'An automated report is trusted because it arrives on time and looks the same every month. That makes a wrong number more dangerous, not less. Most problems come from four places, and each has a design answer:',
        '• **Spreadsheets that break quietly.** Field audits of business spreadsheets have found errors in most of the ones examined (Raymond Panko, EuSpRIG, 2000 and 2015). In October 2020, Public Health England left 15,841 positive COVID-19 cases, from 25 September to 2 October, out of its daily figures because some files exceeded the maximum file size its system could load. Spreadsheets also have hard limits: Excel holds 1,048,576 rows per sheet, and the old .xls format only 65,536. We move calculations out of hand-copied cells into fixed, tested formulas, and every run checks row counts and totals against the source.\n• **AI that writes a confident wrong number.** Anthropic\'s guidance says language models "can sometimes generate text that is factually incorrect" and advises validating critical information. OpenAI calls hallucinations "a fundamental challenge for all large language models" (September 2025). So the AI never calculates. Every figure comes from the checked table, the summary may only quote figures that are in it, and we check that each number in the text matches the table before a person reviews it.\n• **Built-in BI summaries.** Copilot in Power BI can summarise a whole report, a page or a single visual, and Microsoft\'s own instructions say to read the summary to make sure it is accurate. Tableau Pulse (generally available since February 2024) and Gemini in Data Studio (in preview, needing Data Studio Pro) work in a similar way. They make useful drafts, and we still keep a person approving anything that leaves the business.\n• **Stale or partial data.** Scheduled refreshes have limits: 8 a day for Power BI on shared capacity, up to 48 on Premium or Fabric capacity, and per-connector freshness in Data Studio. Google Analytics 4 keeps user-level data for explorations for 2 or 14 months, so year-on-year detail needs the data stored elsewhere. Each report shows when its data was last refreshed, and a report with stale or missing data is held and its owner alerted instead of being sent.',
        'Reports often carry customer, staff or financial data. Under GDPR Article 5(1)(c), a report should include only the personal data its reader needs, and any provider that processes personal data for you needs an Article 28 contract. Where we can, we pass the AI step aggregated figures rather than raw customer records, and we use AI providers whose business terms say your data is not used for training.',
        'Tool and regulatory details above are correct as of December 2026 and change often, so check them again before you rely on them. Automated reports support your finance team and accountants; they do not replace statutory accounts, audits or tax advice. We do not provide legal or accounting advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Automated Reports Are Working',
      content: [
        'Source systems change their fields, new products and cost centres appear, and readers ask for new figures. These are the measures we review with clients, because each one points to a specific fix:',
        '• **On-time delivery:** reports sent when promised, and the reason for any that were held back.\n• **Check failures:** how often a reconciliation or completeness check stopped a report, and what caused it. A rising count usually means a source system changed.\n• **Commentary edits:** how much reviewers change the AI summary. Heavy edits mean the instructions or the inputs need work.\n• **Questions about the numbers:** how often readers dispute a figure. Each dispute is usually a definition to tighten.\n• **Data freshness:** how old the data is when the report is read, compared with what the readers need.\n• **Reports still built by hand:** the reports, or parts of reports, people still assemble around the automation.',
        'Monitoring and improvement after launch is part of our process, and scope and terms are agreed per project. Some clients keep us on to maintain and extend their reporting. Others take full ownership after handover, using the documentation we leave. Either way, the reports, dashboards, formulas and AI instructions belong to you, and you pay platform and AI usage costs directly to the providers.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Reporting Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons automated reports lose trust, or keep running long after anyone reads them.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Automating a report nobody uses',
          columns: [
            'The report arrives on time, every time, and nobody acts on it. The cost moves from people to software',
            'Ask who reads each report and what they do with it. Stop the ones with no answer before automating the rest',
          ],
        },
        {
          title: 'Letting AI produce the numbers',
          columns: [
            'Figures in the summary do not match the table, or change when the report is re-run, and trust is gone',
            'Formulas calculate every figure. AI writes only about checked figures, and a person reviews it',
          ],
        },
        {
          title: 'No checks against the source',
          columns: [
            'A changed field or failed sync sends a confident report with wrong totals',
            'Reconcile totals with each source, check row counts and dates, and hold the report if a check fails',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common reporting automation mistakes: automating a report nobody uses, avoided by asking who reads each report and stopping the rest; letting AI produce the numbers, avoided by calculating every figure with formulas and having AI write only about checked figures; and no checks against the source, avoided by reconciling totals and holding the report when a check fails.',
        1011
      ),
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
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the reports your team builds by hand, tell you which to automate, which to merge and which to stop, and give you a scoped proposal if there is a fit.',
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
            'Definitions, connections, checks, AI summaries and review steps built around your reports, in tools you own',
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
        '• **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [AI workflow automation](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation) and [robotic process automation](/services/robotic-process-automation).\n• **Other AI services:** [data and integration services](/services/data-and-integration), [business growth automation](/services/business-growth-automation) and [AI agents and assistants](/services/ai-agents-and-assistants).\n• **Reporting solutions:** [reporting automation](/solutions/reporting-automation), [reporting automation with n8n](/solutions/reporting-automation/with-n8n), [reporting automation with Salesforce](/solutions/reporting-automation/with-salesforce) and [reporting for accounting firms](/solutions/reporting-automation/for-accounting-firms).\n• **Software:** [AI financial automation](/products/ai-finance-accounting/ai-financial-automation), [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation), [AI campaign management software](/products/ai-marketing-automation/ai-campaign-management-software) and [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software).\n• **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [marketing agencies](/industries/ai-automation-for-marketing-agencies) and [professional services](/industries/ai-automation-for-professional-services).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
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
        'Book a free automation audit. We look at the reports your team builds by hand and who reads them, then send back which to automate first, which to merge or stop, how the figures will be checked, and a scoped proposal. If a report is not worth automating, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
