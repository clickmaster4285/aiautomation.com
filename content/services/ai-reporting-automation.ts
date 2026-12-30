// content/services/ai-reporting-automation.ts
// Service page: /services/ai-reporting-automation (child of the AI Automation pillar, /services/ai-automation).
// Primary keyword: "AI reporting automation" (the service, with AI summaries). The bare term "reporting
// automation" is declared by /solutions/reporting-automation; "automated financial reporting" belongs to
// /products/ai-finance-accounting/ai-financial-automation. Link to them; do not target them.
// See content/seo-content/ai-reporting-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-reporting-automation-seo/. Diagrams: scripts/content-images/pages/ai-reporting-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// certifications. Tool and incident facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026): research-round-2-2026-12-12.md. Added the positioning line "verified data first, AI-generated
// narrative second", visible discovery questions, data sources, preparation and checks, metric definitions, AI summary
// method, Tableau row, delivery and alerts, security, 4-column phases, maintenance and ownership. The "Three Common
// Mistakes" section was folded into other sections (failure-modes image now unused). No links to /solutions/*/for-*.
// Tableau, Microsoft Teams delivery and the handover-pack list need owner confirmation (see the research file).
// Third pass (17 Dec 2026): reports/ai-reporting-automation/. Single-markup tables, seven labelled AI content layers,
// illustrative 8-step example, one audit offer (30 minutes, one report), provider data terms per service and account,
// platform facts re-checked (Data Studio is the current name since April 2026), "which option you need" comparison.
// 30 Dec 2026: page cut by more than half and proof added. The check figures are real output of public/downloads/report-check-test.mjs.txt
// (if it changes, run it again and update them here and in the FAQ). "At a glance", BI comparison, preparation, delivery, maintenance,
// ways to work, "Not a fit" and related links were merged. Sources re-read 30 Dec 2026 and linked where used. Removed: Panko's 86% (the
// linked page shows only an abstract), Copilot "enabled by default" (no longer on Microsoft's page), GA4 retention, Slack webhook quote.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  ogImageAlt:
    'AI Reporting Automation Services from Clickmasters AI Automation: management, finance and client reports built from verified data, with AI summaries a person approves.',
  schema: { serviceType: 'AI reporting automation', areaServed: ['United States', 'United Kingdom', 'Pakistan'] },
  lastReviewed: '2026-12-30',
  singleTables: true,
  leadOffer: 'reporting automation audit',
  conversion: {
    "formIntro": "No pitch. A free 30-minute call about one recurring report: where its figures come from, who checks them and who reads it.",
    "messagePlaceholder": "Which report? e.g. monthly client report, board pack (optional)",
    "barNote": "Free 30-minute audit of one report",
    "barText": "Assess a Report"
  },
  title: 'AI Reporting Automation Services | Clickmasters',
  metaDescription:
    'AI reporting automation services for management, finance and client reports: verified data, checked calculations and AI summaries a person approves.',
  keywords:
    'AI reporting automation, AI reporting automation services, automated management reporting, report automation services, automated client reporting, AI report generation, board report automation, KPI report automation, reporting automation services, automated reporting services, automated KPI reporting, AI-generated report summaries, automated dashboard reporting, report automation, automated reporting for clients, report automation in Excel',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Reporting Automation Services for Management and Client Reports',
      subheading:
        'We build your recurring reports so they collect their own figures, check them against the source and arrive on schedule, with a short AI-written summary that a person approves. Clickmasters works in the tools you already use, on one rule: verified data first, AI-written words second.',
      stats: [
        { label: 'REPORTS', value: 'Management packs, board updates and client reports' },
        { label: 'CHECKS', value: 'Figures matched to the source before anything is sent' },
        { label: 'AI', value: 'AI drafts the words, never the numbers' },
        { label: 'START', value: 'A free 30-minute audit of one report' },
      ],
      ctas: [
        { text: 'Assess Your Reporting Workflow', link: '/free-automation-audit', primary: true },
        { text: 'See which checks work', link: '#which-checks-catch-a-wrong-report-we-tested-six' },
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Reporting Automation Does',
      content: [
        'Someone in your team probably exports figures from three or four systems each month, pastes them into a spreadsheet, fixes what broke, writes a paragraph and emails the file. AI reporting automation takes over that assembly in five parts:',
        '• **Collect:** figures come from your systems for the right period.\n• **Check:** counts and totals are compared with the source. A failed check holds the report.\n• **Calculate:** fixed formulas work out KPIs and changes, the same way every time.\n• **Summarise:** AI drafts a short note on what moved, using only the checked figures.\n• **Approve and send:** a named person signs off, then the report goes to the right people.',
        'It works alongside a BI tool such as Power BI or Tableau. The BI tool shows the data; reporting automation does the work around it. For ideas by department, see [reporting automation examples](/solutions/reporting-automation). This service is part of our [AI process automation services](/services/ai-automation).',
      ],
      figure: fig(
        'report-pipeline',
        'How an automated report is built: figures are collected from the CRM, accounting, ad platforms and operations tools; checks reconcile totals and flag gaps; fixed formulas calculate KPIs and variances; AI drafts a summary from the checked figures; a named person reviews it; and the report is delivered by email, Slack, PDF or dashboard, with every run logged.',
        1117,
        'Formulas produce the numbers. AI only writes about them.'
      ),
    },

    // ========== CHECK TEST ==========
    // Real output of public/downloads/report-check-test.mjs.txt (30 Dec 2026, Node 24). 9 faults x 500 months = 4,500 faulty reports.
    // Stopped: unusual 1,221 (76 of 500 correct ones too); total within 5% 1,563; row count 2,948; exact total 3,500; by region 4,000;
    // by region plus no empty days 4,500. Median error: last day missing 3.3%, refunds left out 4.2%, four empty days 13.3%.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Which Checks Catch a Wrong Report? We Tested Six',
      subheading:
        'An automated report that is wrong looks exactly like one that is right. So we broke 4,500 simulated monthly sales reports in nine ways, such as a missing last day, orders counted twice or refunds left out, and counted how many each check stopped.',
      columns: ['Check', 'Wrong reports stopped', 'What it missed'],
      items: [
        {
          title: 'Total looks unusual (20% away from last month)',
          columns: [
            '**1,221 of 4,500**',
            'Most faults. It also stopped 76 of 500 correct reports, because sales really do move',
          ],
        },
        {
          title: 'Total within 5% of the source',
          columns: [
            '**1,563 of 4,500**',
            'Nearly every missing last day, which made the total about 3% too low',
          ],
        },
        {
          title: 'Same number of rows as the source',
          columns: [
            '**2,948 of 4,500**',
            'A region left in the wrong currency. Every row was there, with the wrong value',
          ],
        },
        {
          title: 'Same total as the source',
          columns: [
            '**3,500 of 4,500**',
            'Orders put in the wrong region. The total was right and the regional figures were not',
          ],
        },
        {
          title: 'Same rows and total, region by region',
          columns: [
            '**4,000 of 4,500**',
            'Four days when the source itself recorded nothing. The report matched a source that was wrong',
          ],
        },
        {
          title: 'All of that, plus no empty days',
          columns: [
            '**4,500 of 4,500**',
            'Nothing here, because we chose the faults. Real data will find others. [Download the test](/downloads/report-check-test.mjs.txt) (a short script; needs Node)',
          ],
        },
      ],
    },

    // ========== REPORTS WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'Reports we automate',
      tone: 'secondary',
      heading: 'Management, Finance and Client Reports We Automate',
      subheading: 'Good candidates repeat on a schedule, use the same sources and lead to a decision.',
      items: [
        {
          title: 'Weekly Management Pack',
          description:
            'Automated management reporting on sales, operations, cash and service in one pack, with a note on what moved since last week.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Board and Investor Updates',
          description:
            'The same structure every month or quarter, filled from source, with draft commentary for the finance lead to edit.',
          icon: 'BookOpen',
        },
        {
          title: 'Finance Reports',
          description:
            'Revenue, margin, receivables and spend against budget, with large differences flagged for the finance team to explain.',
          icon: 'TrendingUp',
          link: '/products/ai-finance-accounting/ai-financial-automation',
        },
        {
          title: 'Agency Client Reports',
          description:
            'Automated client reporting from ad, analytics and CRM data, checked per client and approved by the account manager.',
          icon: 'Megaphone',
          link: '/industries/ai-automation-for-marketing-agencies',
        },
        {
          title: 'Sales and Pipeline Reports',
          description:
            'Pipeline by stage, owner and source from the CRM, so the sales meeting starts from the same numbers.',
          icon: 'Target',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Threshold Alerts',
          description:
            'A message to the owner when a KPI crosses a limit you set, instead of waiting for the next report.',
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
      // Illustrative example, not a client project. TODO(evidence): replace or supplement with a client-approved
      // case study for this service when one exists; never fill this with an unapproved or invented project.
      visuals: [
        {
          "kind": "dashboard",
          "title": "Monthly client report: review screen before approval",
          "period": "Demo client · November compared with October · all figures synthetic",
          "kpis": [
            {
              "label": "Ad spend",
              "value": "$12,400",
              "change": "+5.1% vs October ($11,800)"
            },
            {
              "label": "Leads",
              "value": "188",
              "change": "−10.5% vs October (210)"
            },
            {
              "label": "Cost per lead",
              "value": "$65.96",
              "change": "+17.4% vs October ($56.19)",
              "flag": "Above the 15% review threshold"
            },
            {
              "label": "Clicks",
              "value": "9,400",
              "change": "+3.3% vs October (9,100)"
            }
          ],
          "bars": {
            "title": "Leads by source, November",
            "rows": [
              {
                "label": "Google Ads",
                "value": 104,
                "display": "104"
              },
              {
                "label": "Meta Ads",
                "value": 61,
                "display": "61"
              },
              {
                "label": "Organic and direct",
                "value": 23,
                "display": "23"
              }
            ]
          },
          "checks": [
            {
              "label": "Ad spend matches the Google Ads and Meta Ads totals",
              "status": "done"
            },
            {
              "label": "Date range is 1 to 30 November in every source",
              "status": "done"
            },
            {
              "label": "All figures in US dollars",
              "status": "done"
            },
            {
              "label": "CRM leads equal the sum by source (188)",
              "status": "done"
            },
            {
              "label": "Meta lead form recorded no leads from 12 to 15 November",
              "status": "review"
            }
          ],
          "summary": {
            "title": "AI-drafted commentary",
            "text": "Leads fell from 210 to 188 (−10.5%) while ad spend rose 5.1%, so cost per lead rose 17.4% to $65.96, above the 15% review threshold. Possible explanation, from the campaign notes, to be confirmed: the Meta lead form recorded no leads from 12 to 15 November.",
            "status": "Draft · waiting for the account manager · recommendations not yet added"
          },
          "note": "Synthetic data for demonstration: every figure is invented and this is not a client dashboard. The commentary restates only figures from the checked table, and the possible explanation stays unconfirmed until a person checks it."
        },
      ],
      content: [
        'This is an illustration, not a client case, and every figure is invented. An agency reports to each client from Google Ads, Meta Ads, Google Analytics and the client\'s CRM. Account managers used to spend the first days of the month exporting and pasting.',
        '1. **First working day:** the workflow collects last month\'s figures for each client.\n2. **Checks:** spend is matched to each platform, and dates and currencies are confirmed. A day with no leads is flagged.\n3. **Formulas:** cost per lead and changes from last month are calculated, and anything above the agency\'s 15% limit is marked.\n4. **Draft:** AI writes a short commentary from the checked table.\n5. **Approval:** the account manager confirms or removes the possible cause, adds advice and sends it.',
        'The screen shows why step 5 matters. The figures are right, but the drop in leads may come from a broken form, and only a person can confirm that.',
      ],
    },

    // ========== AI SUMMARIES ==========
    {
      type: 'grid',
      eyebrow: 'AI summaries',
      tone: 'paper',
      heading: 'AI Report Generation: What AI Writes, and What It Never Touches',
      subheading:
        'Language models can state wrong things with confidence. These controls lower the risk but do not remove it, so a person approves every summary that leaves your business.',
      columns: ['Part of the report', 'Who does it', 'How it is controlled'],
      items: [
        {
          title: 'Source figures',
          columns: ['Fixed queries', 'Each figure can be traced to its system, field and time'],
        },
        {
          title: 'KPIs and changes',
          columns: ['Formulas', 'Written in your metric list. Never calculated by AI'],
        },
        {
          title: 'Unusual movements',
          columns: ['Rules', 'You set the limits, and each flag names its owner'],
        },
        {
          title: 'Summary of what moved',
          columns: [
            'AI draft',
            'It sees only the checked table. A script then compares each number in the text with that table',
          ],
        },
        {
          title: 'Reasons',
          columns: [
            'AI suggests, a person confirms',
            'Marked as "possible" until confirmed. The number check cannot tell if a reason is true',
          ],
        },
        {
          title: 'Advice and decisions',
          columns: ['A person', 'The name and time of approval are saved with the report'],
        },
      ],
    },

    // ========== METRIC DEFINITIONS ==========
    {
      type: 'grid',
      eyebrow: 'Metric definitions',
      tone: 'secondary',
      heading: 'Agree What Each KPI Means Before You Automate It',
      subheading:
        'Many arguments about a report are really about definitions. No check can catch a figure that is correct but means something different to each reader, so we write these down first.',
      columns: ['Metric', 'Where teams disagree', 'What we write down'],
      items: [
        {
          title: 'Revenue',
          columns: ['Booked, invoiced or received; with or without tax and refunds', 'System, field, date and exclusions'],
        },
        {
          title: 'Leads',
          columns: ['Every form fill, or only qualified ones', 'The qualifying rule and where it is recorded'],
        },
        {
          title: 'Conversion rate',
          columns: ['Which step to which step, and over how long', 'Top number, bottom number and time window'],
        },
        {
          title: 'Customer acquisition cost',
          columns: ['Ad spend only, or salaries and tools too', 'Costs included and how they are shared out'],
        },
        {
          title: 'Pipeline value',
          columns: ['Weighted by chance of winning, or not', 'Stages counted and the snapshot date'],
        },
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Where reports live',
      tone: 'ink',
      heading: 'Automated Dashboard Reporting in Excel, Data Studio, Power BI or Tableau',
      subheading: 'We build in the tool your readers already open. Limits were checked on 30 December 2026.',
      columns: ['Tool', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Google Sheets or Excel',
          columns: [
            'Finance and operations want to see every number and add notes',
            'Google Sheets holds up to [20 million cells or 100 MB](https://support.google.com/drive/answer/37603). Keep long histories in a database',
          ],
        },
        {
          title: 'Data Studio (was Looker Studio)',
          columns: [
            'Shareable dashboards on Google data, often for agency clients',
            'Google Ads and Analytics data refreshes [every 12 hours, and you cannot change that](https://docs.cloud.google.com/looker/docs/studio/manage-data-freshness)',
          ],
        },
        {
          title: 'Power BI',
          columns: [
            'You use Microsoft 365 and need dashboards across several sources',
            '[Eight scheduled refreshes a day](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data) on shared capacity, 48 on Premium or Fabric. Copilot needs [paid capacity](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-enable-power-bi)',
          ],
        },
        {
          title: 'Tableau',
          columns: [
            'Your analysts already work in it',
            'Its Pulse summaries draw on [pre-calculated insights](https://docs.salesforce.com/tableau/current/en-us/online/pulse_intro.md), not on new analysis by the AI',
          ],
        },
        {
          title: 'PDF, email, Slack or Teams',
          columns: [
            'Readers will not open a dashboard: boards, clients, busy managers',
            'A PDF is a snapshot. In Teams, a workflow with no co-owner can be [left without an owner](https://learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/what-are-webhooks-and-connectors), so we add one',
          ],
        },
      ],
    },

    // ========== DATA SOURCES ==========
    {
      type: 'text',
      eyebrow: 'Data sources',
      tone: 'paper',
      heading: 'How We Connect Your CRM, Finance, Ads and Support Data',
      content: [
        'The way we reach a system decides how fresh the report can be. We use the simplest method that gives the exact fields and period you need:',
        '• **A connector in your BI tool,** when it exposes the right fields.\n• **An integration platform** such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services), for several apps on a schedule. Our [comparison of the three](/blog/n8n-vs-zapier-vs-make) helps you choose.\n• **The system\'s own API,** for exact fields or longer history, for example from [HubSpot](/platforms/hubspot-automation-services).\n• **A scheduled export,** when there is no API. Figures in PDFs need [document automation](/solutions/document-automation) first.\n• **Read-only database access,** for systems you host.',
        'Then we put dates, time zones, currencies and names into one format and link records that differ, such as a client spelt two ways. Records with no match go on a list for a person.',
        'Automation can fail quietly. In 2020, an automated load left [15,841 COVID-19 cases](https://www.gov.uk/government/news/phe-statement-on-delayed-reporting-of-covid-19-cases) out of the daily figures that Public Health England reported. If your systems disagree with each other, fix that first with [data and integration services](/services/data-and-integration).',
      ],
    },

    // ========== SHOULD YOU AUTOMATE ==========
    {
      type: 'text',
      eyebrow: 'Should you automate it?',
      tone: 'secondary',
      heading: 'Is This Report Worth Automating?',
      content: [
        'Some reports should be stopped, not automated. We ask five questions in the audit, in this order. The first saves the most work: if nobody acts on a report, stop making it.',
        'We are not the right fit for statutory accounts, audits or tax filings, a company-wide data warehouse, or a one-off question an analyst could answer. We also will not send AI commentary that nobody reads first.',
        'A finished report can also start other work. It can create a task through [AI workflow automation](/services/ai-workflow-automation), or feed a wider [business process](/services/business-process-automation) such as the [month-end close](/blog/month-end-close-process-automation) in [finance and accounting teams](/industries/ai-automation-for-finance-accounting).',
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
      tone: 'ink',
      heading: 'From Manual Report to Scheduled Report: How the Project Runs',
      content: [
        'The new report runs beside your manual one until both agree. When they differ, we find out which is wrong. Sometimes it is the old one.',
        '1. **Choose the report.** You get a list of reports to automate, merge or stop.\n2. **Agree the figures.** You approve each definition, check and tolerance in writing.\n3. **Build it in your accounts.** You see a full run on test data.\n4. **Break it on purpose.** We test a late file, an expired login, a missing day and a period end.\n5. **Run both reports.** Your team signs off once the figures match.\n6. **Switch over.** A named owner and a backup receive the failure alerts.',
        'After launch, watch four things: late reports, failed checks, how much reviewers rewrite the AI summary, and questions about the numbers. A rise in failed checks usually means a source system has changed.',
        'You own the reports, formulas and AI instructions, and receive a guide to common failures. Our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting) covers the set-up in more detail.',
      ],
    },

    // ========== ACCESS AND DATA PROTECTION ==========
    {
      type: 'text',
      eyebrow: 'Access & privacy',
      tone: 'paper',
      heading: 'Who Can See Each Report, and Where Your Data Goes',
      content: [
        'One email list for everyone can show a branch or client someone else\'s figures. So each audience gets its own version, and:',
        '• **Read-only access.** Each connection reaches only the data the report needs. Logins stay in your accounts or a secrets store.\n• **Row-level rules, with their limits.** In Power BI they [apply only to people with Viewer permission](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security), so we also check who has a higher role.\n• **Totals, not customers, go to the AI.** It receives the checked table, not individual records, unless you agree otherwise.\n• **No training on your data by default.** This is in the API terms of [OpenAI](https://developers.openai.com/api/docs/guides/your-data) and [Anthropic](https://www.anthropic.com/legal/commercial-terms). Free consumer accounts can differ.\n• **Careful use of built-in summaries.** In Power BI email subscriptions, [every recipient gets the Copilot summary](https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-summaries-in-subscriptions), a preview feature.',
        'We agree how long run logs are kept, and remove our access at handover unless you keep us on. This is general information, not legal or accounting advice.',
      ],
    },

    // ========== COST AND OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Cost & options',
      tone: 'secondary',
      heading: 'What Reporting Automation Services Cost, and When You Do Not Need Us',
      subheading:
        'We do not publish fixed prices, because a one-source sheet and an eight-source board pack are different projects. The number of sources, the state of your data, the checks and the AI summary set the price. You pay tool and AI usage directly to each provider.',
      columns: ['Route', 'Choose it when', 'Trade-offs'],
      items: [
        {
          title: 'Your current tool\'s scheduled reports',
          columns: [
            'One source, a standard layout and no written comments. Try this first',
            'Checks against other systems stay manual',
          ],
        },
        {
          title: 'An off-the-shelf reporting app',
          columns: [
            'Common marketing sources, with the same report for many clients',
            'Limited to its connectors and formulas. Finance data and custom checks may not fit',
          ],
        },
        {
          title: 'One report, built by us',
          columns: [
            'Several sources, your own formulas, or a report that must not be wrong',
            'Costs more at the start than an app, and needs time from the people who own the figures',
          ],
        },
        {
          title: 'A set of reports, with support',
          columns: [
            `Many recurring reports, or nobody in-house to look after them. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), Clickmasters has ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only reporting`,
            'An ongoing cost. Agree the scope and how to leave before you start',
          ],
        },
        {
          title: 'Advice only',
          columns: [
            'You have your own data or finance systems team. See [AI strategy consulting](/services/ai-strategy-advisory)',
            'Your team does the building. To estimate the return, use our [workflow automation ROI guide](/blog/workflow-automation-roi)',
          ],
        },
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
            'It is software that builds your recurring reports for you. It collects figures from your systems, checks them against the source, calculates KPIs with fixed formulas and sends the report on schedule. An AI step drafts a short summary of what changed, and a person approves it.',
        },
        {
          title: 'What is report automation, and what does AI add?',
          description:
            'Report automation collects, checks, calculates and sends by fixed rules, and works without AI. AI adds one thing: a draft of the written summary. If your readers do not need a summary, you may not need AI at all.',
        },
        {
          title: 'Can you automate reports in Excel?',
          description:
            'Yes. If your team reads the report in Excel, we keep it there and replace the exports and pasting with connections and checks. A sheet holds 1,048,576 rows, so a long history belongs in a database, with the workbook showing the summary.',
        },
        {
          title: 'Can AI get the numbers wrong?',
          description:
            'It could, so we never let it calculate them. Formulas produce every figure, and a script compares each number in the AI text with the checked table. That catches an invented number. It cannot tell whether a reason is true, or whether the right number sits beside the wrong label, so a person reads the summary before it goes out.',
        },
        {
          title: 'How do you know an automated report is correct?',
          description:
            'We compare it with the source in detail, not only in total. In our simulation, checking for unusual totals stopped 1,221 of 4,500 wrong reports, and matching the total exactly stopped 3,500. Matching each region and looking for empty days stopped all 4,500, but we chose those faults. Before launch, the new report also runs beside your manual one.',
        },
        {
          title: 'Which systems can you report from?',
          description:
            'Most systems with an API or a scheduled export: CRMs such as HubSpot and Salesforce, accounting and billing tools, ad platforms, analytics, help desks, databases and spreadsheets. We confirm access to each one before promising anything.',
        },
        {
          title: 'Do we need Power BI or another BI tool?',
          description:
            'No. Many reports work well as a Google Sheet, a Data Studio dashboard or a PDF sent by email. If you already use a BI tool, we build in it. The choice depends on who reads the report and what they do with it.',
        },
        {
          title: 'Can you automate client reporting for an agency?',
          description:
            'Yes. We collect ad, analytics and CRM data for each client, check it, fill a branded template or dashboard and draft the commentary. Each client\'s data is kept apart, and the account manager approves the report before it is sent.',
        },
        {
          title: 'What happens when a source system changes?',
          description:
            'Most changes make a check fail, such as a renamed field or an expired login. The report is then held and its owner is told, instead of a wrong report going out. We fix the cause, run it again and record the change. A change that leaves the figures looking complete can still get through, which is why people keep reading the report.',
        },
        {
          title: 'How long does it take to automate a report?',
          description:
            'It depends on the number of sources, the state of the data and how quickly we get access. One report from one clean system is much quicker than a board pack from several. Allow time for the new and old reports to run side by side. We agree the timeline in your proposal.',
        },
        {
          title: 'What happens in the free automation audit?',
          description:
            'It is a 30-minute call about one recurring report. Bring a recent copy, or describe who reads it and where the figures come from. We tell you whether to automate, merge or stop it, and how its figures would be checked. We do not need access to your systems, and there is no obligation.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Report That Takes the Longest',
      subheading:
        'Bring one recent report to a free 30-minute call. We will tell you whether to automate, merge or stop it, and how its figures would be checked. If there is a fit, we send a scoped proposal.',
      cta: {
        text: 'Book a Free Reporting Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
