// content/Solutions/reporting-automation.ts
// Solution hub: /solutions/reporting-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/reporting-automation/for-<industry> (noindex) and
// /with-n8n, /with-salesforce.
// Primary keyword: "reporting automation" (bare), angled on examples by department, how to automate a report,
// the reporting stack, report inventory, metric definitions and why marketing numbers differ between tools:
// "reporting automation examples", "automated reporting", "automated reports",
// "report automation", "automated dashboards", "automated reporting tools".
// 15 Dec 2026 (content audit): "how to automate reports" handed to /blog/how-to-automate-business-reporting, which owns
// the how-to; H1 and the eight-steps H2 reworded so this page owns examples and choosing the first report.
// Not targeted here (link, do not target): "AI reporting automation (services)", "automated management reporting",
// "automated client reporting", "board report automation" (/services/ai-reporting-automation); "automated financial
// reporting" (/products/ai-finance-accounting/ai-financial-automation); data pipelines and integration
// (/services/data-and-integration).
// See content/seo-content/reporting-automation-solution-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/reporting-automation-solution-seo/.
// Diagrams: scripts/content-images/pages/reporting-automation-solution.mjs (the service page has its own script).
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Platform features, limits and research are dated and sourced in file 06; re-check them before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/reporting-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Reporting Automation Examples | Clickmasters';
const DESCRIPTION =
  'Reporting automation explained with examples by department, the five layers behind every automated report, and how to choose the first one to automate.';

const pillar: ServiceContent = {
  slug: 'reporting-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'reporting automation, reporting automation examples, automated reporting, automated reports, report automation, automated dashboards, automated reporting tools, automated business reporting, recurring report automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Reporting Automation: Examples by Department and a First Report',
      subheading:
        'Reporting automation replaces the weekly ritual of exporting files, pasting them into a spreadsheet and emailing the result. The figures are pulled from the systems they live in, calculated the same way every time, checked against their source and delivered to the people who need them on schedule. This page shows what that looks like in each department, the five layers behind every automated report, and how to choose the first one to automate.',
      stats: [
        { label: 'WHAT', value: 'Recurring reports built from your systems' },
        { label: 'COVERS', value: 'Connect, store, define, check, deliver' },
        { label: 'WHERE', value: 'Sheets, Excel, Data Studio, Power BI, Tableau' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI reporting automation services', link: '/services/ai-reporting-automation' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Reporting Automation at a Glance',
      content: [
        '• **What it is:** connections and rules that take figures from your business systems into a report or dashboard, calculate them the same way every time, check them and deliver them on schedule, with no copying or pasting.\n• **Common examples:** a weekly sales pipeline report, a daily orders and stock summary, a monthly marketing spend report, a support backlog dashboard and a month-end pack for the finance team.\n• **What comes first:** a list of every recurring report, who reads it and what they do with it. Some reports should be retired, not automated.\n• **What makes it trustworthy:** one written definition for every metric, checks against each source, and an alert when a refresh fails instead of a report that quietly goes stale.\n• **What people keep:** deciding what the numbers mean and what to do about them.\n• **If you want AI-written summaries on top:** see our [AI reporting automation](/services/ai-reporting-automation) service, or start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== THE STACK ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'paper',
      heading: 'How Reporting Automation Works: Five Layers From Source to Reader',
      content: [
        'Every automated report, from a one-page spreadsheet to a company dashboard, rests on the same five layers. Small businesses often run all five inside one Google Sheet. Larger ones spread them across connectors, a data warehouse and a BI tool. The layers are the same either way:',
        '• **Sources.** The systems where the figures are created: your CRM, accounting software, ad platforms, online shop, help desk, HR system or a database.\n• **Connect.** Each source is reached through its API or a ready-made connector, on a schedule. Not through a person downloading a file.\n• **Store.** The data lands in one place: a sheet, a database or a warehouse such as BigQuery, so history is kept even when a source only holds recent data.\n• **Define.** Every metric is calculated by one agreed formula. Revenue, active customer and conversion mean the same thing in every report.\n• **Deliver.** The result reaches readers the way they work: a live dashboard, a PDF or spreadsheet sent by email, a message in Slack or Teams, or an alert only when something crosses a threshold.',
        'Around those layers sit the controls that make people trust the result: a named owner for each report, checks that tie totals back to the source, alerts when a refresh fails, and access rules so each reader sees only what they should. If the data needs serious plumbing first, our [data and integration](/services/data-and-integration) service covers that.',
      ],
      figure: fig(
        'reporting-stack',
        'The reporting stack in five layers: sources such as the CRM, accounting, ad, shop and help desk systems; connections through APIs and connectors instead of manual exports; one store, which may be a sheet, a database or a warehouse; one agreed definition for every metric; and delivery as a dashboard, an emailed pack or an alert. Around every report: a named owner, checks that tie totals back to each source, alerts when a refresh fails, access so each reader sees only their data, and a person who reads the report and decides. It is built in tools such as Google Sheets, Excel, Data Studio, Power BI or Tableau.',
        1229,
        'The data moves on its own. People own the definitions and the decisions.'
      ),
    },

    // ========== FIVE LEVELS ==========
    {
      type: 'grid',
      eyebrow: 'Five levels',
      tone: 'secondary',
      heading: 'Five Levels of Reporting Automation: Where Is Your Team Today?',
      subheading:
        'Most businesses sit at level one or two for most reports. Not every report needs to reach level five.',
      columns: ['Level', 'What it looks like', 'What is still manual'],
      items: [
        {
          title: '1. Manual',
          columns: [
            'Someone exports files from each system, pastes them into a template and emails it',
            'Everything, every cycle',
          ],
        },
        {
          title: '2. Scheduled exports',
          columns: [
            'Systems email their own reports on a timer, and someone combines them',
            'Combining, checking and explaining',
          ],
        },
        {
          title: '3. Connected report',
          columns: [
            'A sheet or dashboard refreshes from the sources on its own',
            'Checking that the refresh worked and the numbers make sense',
          ],
        },
        {
          title: '4. Checked and delivered',
          columns: [
            'Totals are checked against each source, failures raise an alert, and the report is sent on schedule',
            'Reading it and deciding what to do',
          ],
        },
        {
          title: '5. Exception alerts',
          columns: [
            'Readers are told only when a figure crosses a threshold, with the report behind it',
            'Choosing thresholds and acting on alerts',
          ],
        },
      ],
    },

    // ========== EXAMPLES BY DEPARTMENT ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Reporting Automation Examples by Department',
      subheading:
        'The same five layers apply everywhere. What changes is the sources, how often readers need the figures and which decisions stay with a person.',
      columns: ['Department', 'Typical automated reports and sources', 'What stays with a person'],
      items: [
        {
          title: 'Sales',
          columns: [
            'Weekly pipeline by stage and owner, deals won and lost with reasons, and forecast against target, from the CRM. See [sales automation](/solutions/sales-automation)',
            'Judging which deals are real and coaching the team',
          ],
        },
        {
          title: 'Marketing',
          columns: [
            'Spend, leads and cost per lead by channel each week, from Google Ads, Meta, LinkedIn, GA4 and the CRM. See [marketing automation](/solutions/marketing-automation)',
            'Moving budget between channels',
          ],
        },
        {
          title: 'Finance',
          columns: [
            'Daily cash position, aged debtors, and the month-end pack with budget against actual, from accounting and bank feeds. See [invoice automation](/solutions/invoice-automation)',
            'Explaining variances and signing off the numbers',
          ],
        },
        {
          title: 'Operations and supply chain',
          columns: [
            'Daily orders, dispatches, stock levels and late deliveries, from the order, warehouse and carrier systems',
            'Deciding what to reorder and which customers to call',
          ],
        },
        {
          title: 'Customer support',
          columns: [
            'Open tickets, backlog age, first-response time and reasons for contact, from the help desk. See [customer support automation](/solutions/customer-support-automation)',
            'Staffing and fixing the causes of contact',
          ],
        },
        {
          title: 'HR and people',
          columns: [
            'Headcount, starters and leavers, absence and overtime by team each month, from the HR and payroll systems',
            'Anything about an individual employee',
          ],
        },
        {
          title: 'Projects and professional services',
          columns: [
            'Hours logged against budget, utilisation and unbilled work by client, from time tracking and project tools',
            'Conversations with clients about scope and fees',
          ],
        },
        {
          title: 'E-commerce',
          columns: [
            'Daily sales, margin, returns and best and worst sellers, from the shop platform, payments and ad accounts. See [inventory management automation](/products/ai-ecommerce-automation/ai-inventory-management-software)',
            'Pricing, promotions and range decisions',
          ],
        },
      ],
    },

    // ========== REPORT INVENTORY ==========
    {
      type: 'text',
      eyebrow: 'Choosing what to automate',
      tone: 'paper',
      heading: 'Before You Automate: Six Questions to Ask of Every Report',
      content: [
        'The best first project is not "automate our reporting". It is to list every report your team produces on a schedule and ask six questions of each one. In most businesses the list is longer than anyone expected, and some reports are kept only out of habit.',
        '• **Readers.** Who opens it, and how often? Power BI, for example, shows report views and unique viewers for the last 90 days in its usage metrics report, so you can check instead of guessing.\n• **Decision.** What does someone do differently because of it? If nobody can say, retire it or merge it into another report.\n• **Overlap.** Does another report already show the same figures? Merge them, so there is one version.\n• **Effort.** How many hours does it take to build each cycle, and how often does it go out late or need correcting? High effort makes a strong first candidate.\n• **Sources.** Which systems does it draw on, and can they be connected? If key figures exist only on paper or in a screen with no export, fix access first.\n• **Definitions.** Do the teams who read it agree on what each metric means? If not, agree that before building anything.',
        'Start with the report that takes the most effort, is read by people who act on it and draws on sources that can be connected. Retiring reports is free and often saves as much time as automating them.',
      ],
      figure: fig(
        'report-inventory',
        'Six questions to ask of every recurring report. Readers: who opens it and how often; if nobody, or only its author, retire it. Decision: what someone does differently because of it; if there is no answer, retire or merge it. Overlap: whether another report shows the same thing; if so, merge them. Effort: the hours spent building it each cycle; if high, it is a strong first candidate. Sources: which systems it uses and whether they can connect; if key data is only on paper or screens, fix access first. Definitions: whether teams agree on each metric; if not, agree them before automating.',
        1066
      ),
    },

    // ========== METRIC DEFINITIONS ==========
    {
      type: 'text',
      eyebrow: 'Definitions',
      tone: 'secondary',
      heading: 'One Number, One Definition: Writing Down What Each Metric Means',
      content: [
        'The most common reason automated reports lose trust has nothing to do with software. Sales counts revenue when a deal is signed, finance when it is invoiced, and the e-commerce team before refunds. Each report is right by its own rules, and every meeting starts with an argument about whose number is correct. Automating three reports with three definitions makes the argument faster, not shorter.',
        'Before building, we write a short definition for every metric in the report and get the owner of each one to approve it:',
        '• **Name and plain meaning.** "Revenue: invoiced sales excluding VAT, after credit notes."\n• **Source and field.** Which system and which field it comes from, so it can be traced.\n• **Formula.** Exactly how it is calculated, including what is excluded, such as test orders, internal accounts or refunds.\n• **Timing.** Which date it is counted on, which time zone, and when a period closes.\n• **Owner.** The person who approves any change to the definition.',
        'The definitions live next to the report, so every reader can check what a figure means. When a definition changes, the report says so from that date instead of silently rewriting history.',
      ],
    },

    // ========== HOW TO AUTOMATE A REPORT ==========
    {
      type: 'text',
      eyebrow: 'Step by step',
      tone: 'paper',
      heading: 'From Chosen Report to Live Report: Eight Steps in Brief',
      content: [
        'Once you have chosen the report, the work follows the same order every time. Skipping a step is where most automated reports go wrong. For how to set up each layer in Power BI, Data Studio, Tableau or Sheets, including the checks that hold a report back, see our guide on [how to automate business reporting](/blog/how-to-automate-business-reporting).',
        '• **1. Collect the last few versions.** Take three or four recent copies of the report as it is built today. They become the test: the automated version must reproduce them, or explain every difference.\n• **2. Agree the definitions.** Write down each metric as described above, and settle disagreements before building.\n• **3. List the sources and check access.** For each figure, confirm the system, the field and whether it can be reached by API or connector, and with which account.\n• **4. Connect and store.** Build the connections and land the data in one place on a schedule that matches how fresh readers need it. Most monthly reports do not need hourly data.\n• **5. Build the calculations once.** Every metric is calculated in one place, from the definitions, and reused by every page and chart.\n• **6. Add checks.** Compare totals with each source, check row counts and dates, and flag figures outside a sensible range. If a check fails, the report is held and the owner is told.\n• **7. Design for the reader.** Put the few figures that drive decisions first, with comparison to the previous period or target, and the detail below.\n• **8. Run it alongside the manual version.** For at least one cycle, produce both and compare. Switch off the manual version only when the owner is satisfied.',
      ],
    },

    // ========== MARKETING DATA CAVEATS ==========
    {
      type: 'text',
      eyebrow: 'Marketing data',
      tone: 'ink',
      heading: 'Why Automated Marketing Reports Rarely Match the Platform',
      content: [
        'Marketing reports are among the most automated and the most questioned, because the platforms themselves change what they report. These are the causes we see most often, as of December 2026:',
        '• **GA4 thresholds.** Google Analytics withholds some rows when user counts are low, to stop individuals being identified. [Google says the thresholds are set by the system](https://support.google.com/analytics/answer/9383630) and cannot be adjusted. A report built on demographics or small segments may show gaps that are not errors.\n• **Consent and modelled data.** Where visitors decline analytics cookies, GA4 can estimate their behaviour with behavioural modelling, but only once a property meets Google\'s eligibility thresholds, such as at least 1,000 events a day from users who declined, for at least seven days. Below that, those visits are simply missing.\n• **Data retention.** GA4 keeps user-level data for explorations for two or fourteen months, depending on the setting. Reports that need longer history should store the data elsewhere, for example through GA4\'s BigQuery export. On standard properties, Google limits the daily export to 1 million events; streaming export has no event limit.\n• **Attribution windows.** On 12 January 2026, Meta stopped returning data for its 7-day view and 28-day view attribution windows through the Ads Insights API. Reports and connectors that relied on them changed overnight, and historical comparisons need a note.\n• **API versions.** Google retires each major version of the Google Ads API about a year after release. Connectors that are not kept up to date stop working on a known date.',
        'None of this is a reason not to automate. It is a reason to label every figure with its source and definition, record changes like these in the report itself, and reconcile against the platform rather than expect an exact match.',
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: Automating the Weekly Operations Report for a Wholesale Distributor',
      content: [
        'Imagine a wholesale distributor with two warehouses and a sales team selling to trade customers. Every Monday, an operations analyst exports orders from the order system, dispatches from the warehouse system, stock from each warehouse and overdue invoices from the accounting software, pastes them into a spreadsheet and emails it to the managers by midday. When the analyst is away, the report does not go out. Here is how it could be automated:',
        '• **Inventory first.** Listing the reports shows that two other weekly spreadsheets repeat half of the same figures. They are merged into this one, and one is retired.\n• **Definitions.** "Order" means a confirmed order, not a quote. "Late" means dispatched after the promised date in the order system, not the date the customer asked for. "Stock" excludes goods on hold for quality checks. The operations manager approves each one.\n• **Connect and store.** Orders, dispatches, stock and overdue invoices are pulled every night into one store, so the report keeps a full history even where a system only holds recent data.\n• **Checks.** Each night, order and dispatch totals are compared with the source systems. If a connection fails or a total does not match, the report is held and the analyst is alerted instead of managers receiving wrong figures.\n• **Deliver.** On Monday at 7 a.m., managers receive a one-page summary by email with a link to the dashboard. Each warehouse manager sees their own site first. Late dispatches above an agreed level also send an alert during the week.',
        'The analyst now spends Monday morning on why dispatches were late, not on building the spreadsheet. This example is an illustration, not a client case. Similar reports can be built with [n8n](/platforms/n8n-automation-services) or on top of Salesforce.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Tools',
      tone: 'ink',
      heading: 'Automated Reporting Tools and How Each Bills',
      subheading:
        'Billing bases as published in December 2026. Most reports combine a connector, a store and a report tool, each billed separately.',
      columns: ['Tool', 'Role in the stack', 'How it bills'],
      items: [
        {
          title: 'Google Sheets and Excel',
          columns: [
            'Store and report for smaller volumes; connected by add-ons, scripts or Power Query',
            'Included in Google Workspace or Microsoft 365',
          ],
        },
        {
          title: 'Data Studio (formerly Looker Studio)',
          columns: [
            'Dashboards and scheduled email delivery, strongest with Google sources',
            'Free; Data Studio Pro is per user per Google Cloud project per month',
          ],
        },
        {
          title: 'Power BI',
          columns: [
            'Dashboards, data models and subscriptions, strongest with Microsoft sources',
            'Per user per month for Pro and Premium Per User, or Fabric capacity. Microsoft raised Pro and Premium Per User prices from 1 April 2025, and Premium P capacity is being replaced by Fabric capacity at renewal',
          ],
        },
        {
          title: 'Tableau',
          columns: [
            'Dashboards and analysis for larger teams',
            'Per user per month, priced by role (Creator, Explorer or Viewer)',
          ],
        },
        {
          title: 'Connectors such as Supermetrics and Fivetran',
          columns: [
            'Pull data from ad platforms, apps and databases into sheets, BI tools or a warehouse',
            'Supermetrics: by destination, data sources, users and accounts. Fivetran: by monthly active rows, tiered per connection since March 2025',
          ],
        },
        {
          title: 'BigQuery and other warehouses',
          columns: [
            'Store large volumes and long history in one place',
            'Storage plus the data each query processes; BigQuery includes a monthly free allowance',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Move data where no connector exists, run checks and send alerts. See [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services)',
            'Tasks, credits or executions per run, on top of the plan',
          ],
        },
      ],
    },

    // ========== EVIDENCE ==========
    {
      type: 'text',
      eyebrow: 'The evidence',
      tone: 'secondary',
      heading: 'What the Evidence Says About Manual and Automated Reporting',
      content: [
        'Vendors publish many figures about time saved by automated reporting. We do not quote them, because they are not independent. These are the points we are prepared to rely on:',
        '• **Copy-and-paste reporting hides errors, even among experts.** In April 2013, Thomas Herndon, Michael Ash and Robert Pollin of the University of Massachusetts Amherst found that a widely cited economics paper by Carmen Reinhart and Kenneth Rogoff had averaged a spreadsheet range that left out five countries. The authors acknowledged the error. If a spreadsheet error can survive in a paper read by policymakers, it can survive in a monthly management pack.\n• **Platform data changes without warning to readers.** Meta\'s removal of two attribution windows in January 2026 and Google\'s yearly Google Ads API retirements are documented by the platforms themselves. A report that is not monitored can be wrong for weeks without anyone noticing.\n• **Usage can be measured.** Tools such as Power BI record who opens each report. Checking that before and after automation shows whether a report is used, instead of assuming it is.',
        'The evidence points the same way: the value of reporting automation is less about speed and more about the same definitions, checked figures and known failures every time. In the audit we look at your own reports and the time they take.',
      ],
    },

    // ========== ACCESS AND CONTROLS ==========
    {
      type: 'text',
      eyebrow: 'Access and controls',
      tone: 'paper',
      heading: 'Access, Privacy and Controls for Automated Reports',
      content: [
        'An automated report sends data to more people, more often. These are the rules we build in, as of December 2026:',
        '• **Only the data the report needs.** GDPR Article 5(1)(c) requires personal data to be limited to what is necessary. Most reports need counts and totals, not names. Where personal data is needed, such as a list of overdue customer accounts, it goes only to the people who act on it.\n• **Each reader sees their own data.** Tools such as Power BI support row-level security, so a regional manager sees their region in the same report everyone else uses, instead of a separate copy.\n• **No public links.** Dashboards are shared with named people or groups, not "anyone with the link", and access is removed when people leave.\n• **Finance figures stay controlled.** Where reports feed statutory accounts or board decisions, the checks and sign-offs are part of your internal controls. In the UK, Provision 29 of the UK Corporate Governance Code 2024 asks boards of companies that apply the Code to declare in the annual report whether their material controls, including reporting controls, were effective, for financial years beginning on or after 1 January 2026. Our [business process automation](/solutions/business-process-automation) page covers controls in more detail.\n• **A record of changes.** Changes to definitions, sources and checks are logged with who made them and when.',
        'We do not provide legal or accounting advice. Your adviser confirms the rules for your sector and markets.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'From Report Inventory to Live Reports: Six Phases, Each With a Gate',
      content: [
        'Reporting automation follows the same published process as all our work. Two things matter most here. Before building, the report owner approves the metric definitions, the sources and the checks. And at launch, the automated report runs alongside the manual version for at least one cycle, so every figure can be compared before the manual version is switched off.',
        'How long each phase takes depends on the number of reports and sources, how easy each source is to connect, how much the definitions need agreeing and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a reporting automation project with the gate after each: discovery inventories recurring reports, readers, sources and hours spent; strategy and design set metric definitions, sources, checks, layout and access, approved by the report owner; development builds the connections, model, report and delivery in your accounts and ties figures to a past report; testing rebuilds past periods, compares them and tests failed refreshes until readers sign off; deployment runs alongside the manual version for one cycle before switching; and monitoring tracks refresh failures, check results, usage and new requests.',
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
            'We list your recurring reports and ask the six inventory questions of each',
            'Agreement on the first report and which ones to retire or merge',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We write the metric definitions and choose the sources, store, checks, layout, delivery and access',
            'The report owner approves them in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build the connections, calculations, checks, report and delivery in your accounts',
            'Figures for a past period match the manual report, or every difference is explained',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Several past periods are rebuilt and compared; failed connections and missing data are tested on purpose',
            'Readers sign off after checking the results',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'The automated report runs alongside the manual version for at least one cycle, then replaces it',
            'A named owner and working failure alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review refresh failures, check results, usage and new requests. Scope and terms are agreed per project',
            'Regular review and the next report',
          ],
        },
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Keeping Automated Reports Accurate and Used',
      content: [
        'Automated reports break quietly: a source adds a field, an access token expires, a platform changes an API. These are the measures we review with clients:',
        '• **Refresh failures:** how often a connection or refresh failed, and how quickly it was fixed.\n• **Check results:** how often totals did not match a source, and why.\n• **Late or held reports:** reports that went out late or were held by a failed check.\n• **Usage:** who opens each report and how often, to find reports that can be retired.\n• **Questions and corrections:** how often readers question a figure or ask for a correction, which shows whether the definitions are working.\n• **Requests:** new reports or changes asked for, checked against existing reports before anything new is built.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your software providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Where Reporting Automation Goes Wrong: Three Mistakes to Avoid',
      subheading: 'These are the reasons automated reports lose the trust of the people who read them.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Two definitions of one metric',
          columns: [
            'Sales and finance report different revenue, and meetings argue about numbers instead of decisions',
            'One written definition per metric, approved by its owner and used by every report',
          ],
        },
        {
          title: 'A new dashboard for every request',
          columns: [
            'Dozens of reports nobody maintains, each slightly different, and no one knows which is right',
            'Check usage, add to an existing report first and retire what is not used',
          ],
        },
        {
          title: 'Automating around a manual export',
          columns: [
            'Someone still downloads a file each week, and the "automated" report waits for them',
            'Connect to the source directly, or fix access before building',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three mistakes that make automated reports lose trust: two definitions of one metric, so sales and finance report different revenue, avoided with one written definition per metric used by every report; a new dashboard for every request, so dozens of slightly different reports go unmaintained, avoided by checking usage, adding to an existing report first and retiring unused ones; and automating around a manual export, so the report still waits for someone to download a file, avoided by connecting to the source directly or fixing access before building.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Drives the Cost of Reporting Automation',
      content: [
        'We do not publish fixed prices, because one project connects two sources to a spreadsheet and another joins ten systems into a warehouse with dashboards for every department. Every proposal ties the fee to concrete deliverables. Software is paid by you directly to each provider, with no mark-up.',
        'What moves the cost:',
        '• **The number of sources.** Each needs a connection, field mapping and checks. Sources with no API take longer.\n• **Agreement on definitions.** Reports read by several teams take longer to define than reports owned by one person.\n• **History and volume.** Keeping years of history or millions of rows usually means a warehouse rather than a sheet.\n• **The number of reports and readers.** Each report needs design and testing; per-reader access adds work.\n• **Delivery.** A single dashboard is simpler than scheduled packs, alerts and different versions for different readers.\n• **The state of the data.** Duplicates, missing fields and inconsistent codes in the source systems need fixing first.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your recurring reports, tell you which one to automate first and which to retire, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When Reporting Automation Is the Wrong Answer',
      content: [
        'We would rather say no early than automate a report nobody reads. Reporting automation is probably not right if:\n• **The report is one-off.** A question asked once is better answered by an analyst than by a scheduled report.\n• **Nobody acts on it.** If a report has no readers who make decisions from it, stop producing it.\n• **The source data is not recorded.** If the figures are not captured in any system, the first step is capturing them. See [business process automation](/solutions/business-process-automation) or [CRM automation](/solutions/crm-automation).\n• **You are replacing a core system right now.** Automate reports after the new system is live, or you build them twice.\n• **You need a full data platform.** If the goal is a company-wide warehouse with many sources and analysts, start with our [data and integration](/services/data-and-integration) service and add reports on top.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **AI summaries and management reporting:** [AI reporting automation services](/services/ai-reporting-automation) and [data and integration](/services/data-and-integration).\n• **Finance:** [AI financial automation](/products/ai-finance-accounting/ai-financial-automation) and [reporting for accounting firms](/solutions/reporting-automation/for-accounting-firms).\n• **By tool:** [reporting automation with n8n](/platforms/n8n-automation-services) and with Salesforce.\n• **Related solutions:** [sales automation](/solutions/sales-automation), [marketing automation](/solutions/marketing-automation), [CRM automation](/solutions/crm-automation), [customer support automation](/solutions/customer-support-automation) and [business process automation](/solutions/business-process-automation).\n• **Guides:** [how to automate business reporting](/blog/how-to-automate-business-reporting) and [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Reporting Automation FAQs',
      items: [
        {
          title: 'What is reporting automation?',
          description:
            'Reporting automation is the set of connections and rules that take figures from your business systems into a report or dashboard, calculate them by one agreed definition, check them against the source and deliver them to readers on schedule, without anyone exporting, copying or pasting data.',
        },
        {
          title: 'What are examples of reporting automation?',
          description:
            'Common examples are a weekly sales pipeline report from the CRM, a daily orders and stock summary for operations, a monthly marketing report combining ad spend and leads, a support backlog dashboard, a month-end finance pack with budget against actual, and alerts sent only when a figure crosses a threshold.',
        },
        {
          title: 'How do I automate a report?',
          description:
            'Collect a few recent versions of the report, agree what each metric means, list the systems each figure comes from and check access, connect them and store the data in one place, calculate each metric once, add checks against the source, design the report for its readers, and run it alongside the manual version for a cycle before switching over.',
        },
        {
          title: 'Which reports should we automate first?',
          description:
            'List every recurring report and ask who reads it, what they decide from it, whether another report repeats it, how long it takes to build, whether its sources can be connected and whether teams agree on its metrics. Retire unused reports, then start with the one that takes the most effort, is acted on and uses connectable sources.',
        },
        {
          title: 'What is the difference between automated reporting and a dashboard?',
          description:
            'A dashboard is one way to deliver figures. Automated reporting covers the whole path: connecting sources, storing data, calculating metrics, checking them and delivering the result as a dashboard, an emailed report, a message or an alert. A dashboard that someone refreshes by hand from exported files is not automated.',
        },
        {
          title: 'Can we automate reports in Excel or Google Sheets?',
          description:
            'Yes. For smaller volumes, a spreadsheet can be filled automatically through add-ons, connectors, scripts or Power Query and sent on schedule. When data grows to many sources, years of history or many readers with different access, a database or BI tool such as Power BI, Data Studio or Tableau is usually a better home.',
        },
        {
          title: 'Which tools are used for automated reporting?',
          description:
            'Usually a report tool such as Google Sheets, Excel, Data Studio, Power BI or Tableau; a connector such as Supermetrics or Fivetran for ad platforms and apps; sometimes a warehouse such as BigQuery for history and volume; and Zapier, Make or n8n for sources without a connector, checks and alerts.',
        },
        {
          title: 'Why do our automated marketing figures differ from the ad platforms?',
          description:
            'Platforms count differently and change what they report. GA4 withholds some data when user counts are low and models visits from users who declined cookies only above certain volumes. Meta removed two attribution windows from its reporting API in January 2026. Each figure should be labelled with its source and definition and reconciled, not expected to match exactly.',
        },
        {
          title: 'How do we stop an automated report sending wrong numbers?',
          description:
            'Build checks into every refresh: compare totals with each source, check row counts and dates, and flag figures outside a sensible range. If a check fails or a connection breaks, hold the report and alert its owner instead of sending it. Run the automated report alongside the manual one for at least a cycle before relying on it.',
        },
        {
          title: 'Is it safe to send personal data in automated reports?',
          description:
            'Only when needed. Under GDPR, personal data should be limited to what is necessary, and most reports need only counts and totals. Where names are needed, send them only to people who act on them, use row-level security so each reader sees their own data, avoid public sharing links and remove access when people leave.',
        },
        {
          title: 'Does reporting automation use AI?',
          description:
            'It does not have to. The figures should always be calculated by fixed rules from your systems, never by AI. AI can be added on top to write a short summary of what changed for a person to review. Our AI reporting automation service covers that layer.',
        },
        {
          title: 'How much does reporting automation cost?',
          description:
            'It depends on the number of sources, how much the metric definitions need agreeing, the volume and history of data, the number of reports and readers, how reports are delivered and the state of the source data. We do not publish fixed prices; every proposal ties the fee to concrete deliverables after a free audit, and you pay software providers directly.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Which Report to Automate First',
      subheading:
        'Book a free automation audit. We look at your recurring reports, ask the six inventory questions, and send back which report to automate first, which to retire, how it would work in your own tools and a scoped proposal. If automation is not the answer, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/reporting-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const reportingAutomation: SolutionPageContent = {
  url: '/solutions/reporting-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'reporting automation',
  sections: {},
  relatedSolutions: [
    { slug: 'business-process-automation', title: 'Business Process Automation', description: 'End-to-end processes across teams and systems, from request to record.' },
    { slug: 'crm-automation', title: 'CRM Automation', description: 'Records, owners, tasks and stages kept accurate and moving without manual updates.' },
    { slug: 'marketing-automation', title: 'Marketing Automation', description: 'Journeys that nurture contacts who are not ready to buy, with consent respected.' },
  ],
  page: { schema: { name: 'Reporting Automation', serviceType: 'Reporting Automation' }, blocks: [] },
  pillar,
};
