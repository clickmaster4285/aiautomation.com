// content/Solutions/invoice-automation.ts
// Solution hub: /solutions/invoice-automation, rendered with the pillar template (`pillar` below; see
// app/solutions/[service]/page.tsx). Child pages: /solutions/invoice-automation/for-<industry> (noindex).
// Primary keyword: "invoice automation", with "invoice automation services" and "automated invoicing".
// Covers both directions: supplier invoices in and customer invoices out, plus e-invoicing.
// "AI invoice processing software", "accounts payable automation", "three-way matching" and "invoice approval workflow"
// belong to /products/ai-finance-accounting/ai-invoice-processing-software; "accounts receivable automation" and
// "payment reminder automation" to /products/ai-finance-accounting/ai-financial-automation; "document automation" to
// /solutions/document-automation. Link, do not target. See content/seo-content/invoice-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/invoice-automation-seo/. Diagrams: scripts/content-images/pages/invoice-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or guarantees.
// Mandate dates, platform features and research figures are dated and sourced in file 06; re-check before relying on them.
import type { ServiceContent, SolutionPageContent } from '@/content/type';

const IMG = '/images/solutions/invoice-automation';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

const TITLE = 'Invoice Automation Services for Finance Teams | Clickmasters';
const DESCRIPTION =
  'Invoice automation for supplier bills and customer invoices: capture, check, approve, send and chase payment in Xero, QuickBooks or your ERP.';

const pillar: ServiceContent = {
  slug: 'invoice-automation',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: TITLE,
  metaDescription: DESCRIPTION,
  keywords:
    'invoice automation, invoice automation services, invoice automation solutions, automated invoicing, automate invoicing, invoice automation for small business, xero invoice automation, quickbooks invoice automation, e-invoicing automation, recurring invoice automation',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Invoice Automation Services for Supplier Bills and Customer Invoices',
      subheading:
        'Invoice automation is the use of rules, document AI and integrations to handle invoices without retyping them: reading supplier bills, checking them against orders, routing them for approval and posting them, then creating, sending and chasing your own invoices to customers. Clickmasters builds it inside the accounting system or ERP you already use.',
      stats: [
        { label: 'WHERE', value: 'Xero, QuickBooks Online, NetSuite, Business Central and other ERPs' },
        { label: 'IN', value: 'Supplier bills read, checked, approved and posted' },
        { label: 'OUT', value: 'Customer invoices created, sent, chased and matched' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all solutions', link: '/solutions' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Invoice Automation at a Glance',
      content: [
        '• **What we do:** design, build and maintain the workflows that move invoices through your business, in both directions, with the checks finance needs.\n• **Supplier invoices in:** bills collected from email and uploads, read by document AI, checked for duplicates and against purchase orders, sent to the right approver and posted as draft bills.\n• **Customer invoices out:** invoices created from won deals, orders, contracts or timesheets, sent on time, chased politely and matched to payments.\n• **Where it runs:** in the accounting system or ERP you already use, with its own features first and n8n, Make or an API only where needed.\n• **Who stays in charge:** your finance team. Automation never approves or releases a payment on its own.\n• **Where it fits:** one part of our [business process automation services](/services/business-process-automation). Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What Invoice Automation Covers: Bills In, Invoices Out',
      content: [
        'Most guides treat invoice automation as one thing. In practice there are two flows with different owners and different risks, and most businesses need both:',
        '• **Supplier invoices (bills) coming in.** Someone has to collect them from inboxes, read them, check they are real, not paid already and match what was ordered, get them approved and enter them in the ledger. The risk is paying the wrong amount, paying twice or paying a fraudster. If you are comparing software for this side, see our [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page.\n• **Customer invoices going out.** Someone has to turn a won deal, a shipped order or a month of logged hours into a correct invoice, send it, remind the customer and match the payment when it arrives. The risk is billing late, billing wrongly or not chasing at all. The software side of collections is covered by [AI financial automation](/products/ai-finance-accounting/ai-financial-automation).',
        'Invoice automation joins up the steps in each flow so that data is entered once, checks happen every time and people only see what needs a decision. It is related to, but narrower than, [document automation](/solutions/document-automation), which reads and routes every kind of business document, and wider than a single OCR tool, which only reads.',
        'Both flows end in the same place: your ledger. That is why we build them together where we can, with one supplier and customer record, one set of tax codes and one place where finance can see what is waiting.',
      ],
      figure: fig(
        'invoice-flows',
        'Invoice automation in two directions. Supplier invoices in: collect from email and uploads, read with document AI, check for duplicates, supplier and purchase order, route for approval by amount and cost centre, and post as a draft bill for a person to release payment. Customer invoices out: create from a won deal, order, contract or timesheet, approve, send by email or e-invoicing network, remind before and after the due date, and match the payment. Both flows end in the same ledger.',
        1229,
        'Two flows, one ledger: data is entered once and checked every time.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
      heading: 'Invoice Workflows We Build',
      subheading:
        'Most projects start with the flow where the most time or money leaks today, then add the other.',
      items: [
        {
          title: 'Bill Capture and Reading',
          description:
            'Bills collected from a shared inbox, supplier portals and uploads, read by document AI for supplier, dates, totals, tax and lines, with low-confidence fields sent for review.',
          icon: 'Database',
          link: '/products/ai-finance-accounting/ai-invoice-processing-software',
        },
        {
          title: 'Checks Before Anything Is Paid',
          description:
            'Duplicate detection, supplier and bank-detail checks, purchase order and receipt matching where you use them, and tax codes checked against the supplier record.',
          icon: 'Target',
          link: '/services/business-process-automation',
        },
        {
          title: 'Approval Routing',
          description:
            'Bills sent to the right approver by amount, cost centre or project, with reminders, delegates for holidays and a record of who approved what.',
          icon: 'GitBranch',
          link: '/products/ai-finance-accounting/ai-accounting-automation',
        },
        {
          title: 'Invoices From Deals, Orders and Hours',
          description:
            'Customer invoices drafted from a won CRM deal, a shop order, a contract schedule or approved timesheets, with the right customer, items, tax and terms.',
          icon: 'Receipt',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Sending, Reminders and Matching',
          description:
            'Invoices sent by email or an e-invoicing network, reminders before and after the due date that stop when paid, and payments matched back to the invoice.',
          icon: 'MessageSquare',
          link: '/products/ai-finance-accounting/ai-financial-automation',
        },
        {
          title: 'Reporting and Exceptions',
          description:
            'A daily view of bills waiting for approval, invoices overdue and exceptions by reason, so finance works the queue instead of hunting through inboxes.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== EXAMPLES TABLE ==========
    {
      type: 'grid',
      eyebrow: 'Examples',
      tone: 'ink',
      heading: 'Invoice Automation Examples: Trigger, Action and Who Decides',
      subheading: 'Common requests from our audits, and where a person stays in the loop.',
      columns: ['Trigger', 'Automated action', 'Who decides'],
      items: [
        {
          title: 'Supplier bill arrives in the AP inbox',
          columns: ['Read it, check for a duplicate and a known supplier, attach the PDF, create a draft bill', 'Finance reviews low-confidence fields'],
        },
        {
          title: 'Bill matches a purchase order within tolerance',
          columns: ['Route it to the budget holder with the order and receipt attached', 'The budget holder approves'],
        },
        {
          title: 'Supplier asks to change bank details',
          columns: ['Freeze payments to that supplier and create a verification task', 'Finance calls back on a number already on file'],
        },
        {
          title: 'Deal marked won in the CRM',
          columns: ['Create a draft invoice with the agreed items, tax and terms', 'Finance approves before it is sent'],
        },
        {
          title: 'Month end for time-based work',
          columns: ['Turn approved timesheets into invoices per client and project', 'The project lead checks hours first'],
        },
        {
          title: 'Invoice due in 3 days, or 7 days overdue',
          columns: ['Send a reminder with a payment link; stop when paid or disputed', 'Account owner handles disputes'],
        },
        {
          title: 'Payment received',
          columns: ['Match it to the invoice, mark it paid, update the CRM and stop reminders', 'Finance clears unmatched payments'],
        },
      ],
    },

    // ========== BY SYSTEM ==========
    {
      type: 'grid',
      eyebrow: 'By system',
      tone: 'paper',
      heading: 'Invoice Automation in Xero, QuickBooks, NetSuite and Business Central',
      subheading:
        'Our rule: use what your accounting system already does first, because it is supported and your accountant knows it. Add a workflow tool or the API only for what it cannot do. Features below are as published in December 2026 and depend on your plan.',
      columns: ['System', 'Built in', 'Worth knowing', 'Where we add a workflow'],
      items: [
        {
          title: 'Xero',
          columns: [
            'Repeating invoices, automatic reminders before or after the due date, and Hubdoc document capture on UK plans',
            'The Ignite plan is capped at 20 invoices and 10 bills a month. The API limits each organisation to 60 calls a minute',
            'Creating invoices from a CRM or shop, approval routing for bills, and reminders that stop on a dispute',
          ],
        },
        {
          title: 'QuickBooks Online',
          columns: [
            'Recurring transactions (scheduled, reminder or unscheduled) and automatic invoice reminders',
            'Up to three automatic reminders, within 90 days of the due date',
            'Invoices from timesheets or CRM deals, bill capture with approval, and syncs with other tools',
          ],
        },
        {
          title: 'NetSuite',
          columns: [
            'Vendor bill approval routing with SuiteFlow, and Bill Capture for reading bills',
            'Approval routing has to be switched on and designed; capture has its own prerequisites',
            'Connections to procurement, CRM and banking tools outside NetSuite',
          ],
        },
        {
          title: 'Dynamics 365 Business Central',
          columns: [
            'E-Documents with Peppol BIS 3, XRechnung and ZUGFeRD formats, and the Payables Agent for reading bills',
            'E-invoicing formats depend on country apps and setup',
            'Approval flows in Power Automate and links to non-Microsoft tools',
          ],
        },
        {
          title: 'Other ERPs and custom systems',
          columns: [
            'Varies by system and edition',
            'Integration depends on the API or import options available',
            'Usually most of the flow: scoped per project after the audit',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A 30-Person Consultancy on Xero and HubSpot',
      content: [
        'Take a consultancy with thirty staff that bills clients monthly for time and expenses, and receives about two hundred supplier bills a month into a shared inbox. One finance person keys bills into Xero, chases managers for approval by email and builds client invoices from a timesheet export. Bills get paid late or twice, and client invoices go out in the second week of the month.',
        '1. **Collect:** every bill in the AP inbox is read, matched to a known supplier and checked against bills already in Xero by supplier, number and amount.\n2. **Check:** subscriptions are compared with last month\'s amount; anything new, changed or unusual is flagged. A bank-detail change from a supplier freezes payment until finance calls them back.\n3. **Approve:** bills go to the project or budget owner by amount, with a reminder after two working days and a named delegate during holidays.\n4. **Post:** approved bills appear in Xero as draft bills with the PDF attached and the agreed tax code, ready for the payment run, which finance still approves.\n5. **Bill clients:** on the first working day, approved hours and expenses become a draft invoice per client, checked by the project lead, then approved and sent from Xero.\n6. **Chase and match:** reminders go out before and after the due date and stop when the payment is matched or the client raises a query. Paid status flows back to HubSpot.\n7. **Report:** finance gets a daily list of bills waiting, invoices overdue and exceptions by reason.',
        'Finance now spends its time on exceptions and supplier questions rather than typing and chasing. The same pattern suits [professional services](/industries/ai-automation-for-professional-services) and [finance and accounting](/industries/ai-automation-for-finance-accounting) firms. This example is an illustration, not a client case.',
      ],
    },

    // ========== BENCHMARKS ==========
    {
      type: 'text',
      eyebrow: 'Why it matters',
      tone: 'paper',
      heading: 'What Manual Invoice Handling Costs, According to the Research',
      content: [
        'Ardent Partners\' State of ePayables 2025, published in June 2025 from a survey of 204 finance and accounts payable professionals, put the average cost of processing one supplier invoice at $9.84 and the average time at 8.2 days, with 18.4% of invoices ending up as exceptions. The best performers in the same survey processed an invoice for $2.65 in 2.9 days, against $12.42 and 13.5 days for everyone else.',
        'Two cautions. First, $12.42 is often quoted as the average cost per invoice; in the report it is the figure for organisations outside the best-performing group. Second, these are averages across companies of many sizes, so your own numbers matter more than any benchmark. In the audit we measure how many bills and invoices you handle, how long each takes, how many need a second look, and how many days it takes customers to pay.',
        'On the customer side, the cost is cash flow. EU law has set a default limit of 60 calendar days for business-to-business payment terms since Directive 2011/7/EU, unless the contract expressly agrees otherwise and it is not grossly unfair to the supplier. Invoicing on time and following up consistently is the part of getting paid that is in your control.',
      ],
    },

    // ========== E-INVOICING ==========
    {
      type: 'text',
      eyebrow: 'E-invoicing',
      tone: 'secondary',
      heading: 'E-Invoicing Mandates in 2026 and 2027: What Changes for Your Invoices',
      content: [
        'An e-invoice is not a PDF. It is a structured file that the buyer\'s system can read without retyping, usually sent over a network such as Peppol, which lets buyers and suppliers exchange business documents through certified access points. Several countries now require it between businesses, and more will follow. As of December 2026:',
        '• **Belgium:** structured B2B e-invoices have been mandatory since 1 January 2026, sent over Peppol.\n• **Poland:** invoices go through the national KSeF system, mandatory from 1 February 2026 for the largest companies and from 1 April 2026 for everyone else.\n• **France:** since 1 September 2026 all businesses must be able to receive e-invoices, and large and mid-sized companies must issue them. Small and micro businesses must issue them from 1 September 2027.\n• **Germany:** businesses with prior-year turnover above €800,000 must issue e-invoices to other businesses from 1 January 2027, and all businesses from 1 January 2028.\n• **European Union:** the VAT in the Digital Age package, in force since April 2025, allows member states to require domestic e-invoicing and introduces digital reporting for cross-border B2B sales from 1 July 2030.\n• **United Kingdom:** the government has announced that VAT invoices will have to be issued as e-invoices from 1 April 2029, using Peppol.\n• **United States:** there is no federal mandate; e-invoice exchange through the DBNAlliance framework is voluntary.',
        'For most small and mid-sized businesses the practical answer is to use the e-invoicing support built into their accounting system, such as the E-Documents feature in Business Central, or a certified e-invoicing provider connected to your system, and make sure the data feeding each invoice is complete: customer tax IDs, addresses, item codes and purchase order numbers. That data work is where automation helps most. Mandate details vary by country and change often, so confirm them with your tax adviser.',
      ],
    },

    // ========== FRAUD & CONTROLS ==========
    {
      type: 'text',
      eyebrow: 'Fraud & controls',
      tone: 'paper',
      heading: 'Invoice Fraud and the Controls Automation Must Keep',
      content: [
        'Invoices are a favourite target for fraud, because a convincing email asking to "update our bank details" can divert a real payment. The FBI\'s Internet Crime Report for 2025, published in April 2026, recorded 24,768 business email compromise complaints with reported losses of just over $3 billion. In the Association for Financial Professionals\' 2026 Payments Fraud and Control Survey, published in April 2026, 74% of organisations said they were targeted by business email compromise in 2025, with fraudsters primarily impersonating vendors or executives.',
        'Automation can make this worse, by paying faster, or better, by checking every time. We build in these controls:',
        '• **Bank-detail changes are never automatic.** A change request freezes payments to that supplier until someone verifies it by calling a number already on file, not one in the email.\n• **Separate duties.** The person who submits or edits a bill cannot approve it, approval limits apply every time, and only finance can release a payment run.\n• **Duplicate checks.** Supplier, invoice number, date and amount are checked against existing bills before anything is posted, including near-matches such as a changed number format.\n• **AI reads, it does not decide.** The document AI step extracts values; it cannot approve, change a supplier or pay. Low-confidence fields and anything unusual go to a person.\n• **An audit trail.** Every bill keeps its original file, the extracted values, who changed what and who approved it.\n• **Least access.** Each connection gets only the permissions it needs, on accounts your business owns.',
        'For how the same controls apply across purchasing and other finance processes, see [business process automation services](/services/business-process-automation).',
      ],
    },

    // ========== READINESS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'secondary',
      heading: 'Is Your Invoice Process Ready to Automate? Five Questions',
      content: [
        'Automating an unclear process makes mistakes faster. We ask these questions in the audit, in this order, before recommending anything.',
        'If the bigger question is which accounting system or ERP to use, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers tool choice and process design before anything is built.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before automating invoices: if nobody can say who approves which bills, write the approval rules first; if supplier records are duplicated or missing tax and bank details, clean them up first; if you handle only a few invoices a month, keep it manual and use your accounting system\'s built-in features; if you are about to change accounting system, automate after the move; and if you sell into a country with an e-invoicing mandate, plan the e-invoicing format first.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Invoice Automation: Six Phases, Each With a Gate',
      content: [
        'Invoice automation follows the same published process as all our work, from audit to production. Two things matter most here. Before building, we read a sample of your real bills and invoices, including the awkward ones: credit notes, foreign currency, multi-page line items and suppliers who change their layout. And before go-live, test documents travel every route, including duplicates, wrong tax codes, a missing approver and a bank-detail change request.',
        'How long each phase takes depends on your volumes, the number of systems involved and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an invoice automation project with the gate after each: discovery (volumes, approval rules and a sample of real bills and invoices), strategy and design (finance approves fields, checks, approval limits and tax rules), development (built against a test company or sandbox), testing with real document samples including duplicates, credit notes and bank-detail changes (finance signs off), deployment alongside the old process before switching over, and monitoring of exceptions, extraction accuracy and days to pay.',
        1163
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Invoices',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We measure bill and invoice volumes, map approval rules and systems, and collect a sample of real documents',
            'Agreement on which flow to automate first and how success is measured',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define the fields to capture, checks, matching tolerances, approval limits, tax handling, reminder timing and exceptions',
            'Your finance lead approves the design in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We build against a test company or sandbox where your system offers one, in accounts your business owns',
            'Working flows on sample documents',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'Real samples through every route: duplicates, credit notes, foreign currency, missing approvers, wrong tax codes and bank-detail changes',
            'Finance signs off on accuracy and controls',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Run alongside the old process for a period, then switch over supplier by supplier or customer group by group',
            'A named finance owner and working alerts',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review exceptions, extraction accuracy, approval times and days to pay, and adjust rules. Scope and terms are agreed per project',
            'Regular review and the next flow',
          ],
        },
      ],
    },

    // ========== RECORDS & TAX ==========
    {
      type: 'text',
      eyebrow: 'Records & tax',
      tone: 'secondary',
      heading: 'Tax Codes, Records and Retention',
      content: [
        'Getting the numbers right is the point of invoice automation, and tax is where small errors become expensive. Three things shape the design:',
        '• **Tax coding.** Document AI reads the tax amount on a bill, but the tax code in your ledger depends on the supplier, the item and where it was supplied. We set default codes on the supplier record and flag bills where the amount read and the expected code disagree, rather than letting the AI choose.\n• **Keeping the original.** Every posted bill keeps its original file attached, with the values read from it and any changes made. HMRC asks UK VAT-registered businesses to keep VAT records for at least six years. In the US, [the IRS says](https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records) to keep records for three years in most cases and longer in some, such as seven years for a bad-debt claim.\n• **Customer invoice numbering.** Invoices created by automation follow your accounting system\'s own numbering, so there are no gaps or duplicates between invoices raised by hand and by a workflow.',
        'Retention and tax rules vary by country and change, so confirm them with your accountant. We do not provide tax or legal advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Invoice Automation Is Working',
      content: [
        'Suppliers change layouts, staff change roles and tax rules change. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Exception rate:** the share of bills that need a person, and why: unreadable, no matching order, new supplier, duplicate suspected.\n• **Extraction accuracy:** how often finance corrects a value the AI read, by supplier and field.\n• **Time to approve:** from a bill arriving to its approval, by approver.\n• **Duplicates and blocked changes:** duplicates caught, and bank-detail changes held for verification.\n• **Invoicing lag:** days between a deal, order or month end and the invoice going out.\n• **Days to pay:** how long customers take to pay, before and after reminders, and how many invoices are disputed.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. You pay your accounting system, workflow tool and AI providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Invoice Automation Mistakes and How to Avoid Them',
      subheading: 'These are the reasons invoice automation gets switched off, or quietly double-checked by hand.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Two tools syncing the same thing',
          columns: [
            'A capture app and a payments app both create the bill or the payment, and suppliers are paid twice or balances stop agreeing',
            'One system of record for each object, duplicate checks before posting and a daily reconciliation report',
          ],
        },
        {
          title: 'Letting AI choose tax codes and suppliers',
          columns: [
            'Bills are posted with the wrong VAT code or to a similar-named supplier, and the errors surface at the tax return',
            'Defaults on the supplier record, AI only reads values, and mismatches go to a person',
          ],
        },
        {
          title: 'Approvals with no way around a person',
          columns: [
            'An approver leaves or goes on holiday, bills stall, and suppliers chase or stop supplying',
            'Named delegates, reminders, an escalation after a set time and approver changes owned by finance',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common invoice automation mistakes: two tools syncing the same thing, avoided with one system of record per object, duplicate checks and a daily reconciliation; letting AI choose tax codes and suppliers, avoided with defaults on the supplier record and mismatches sent to a person; and approvals with no way around a person, avoided with named delegates, reminders and escalation.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Invoice Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one project is recurring invoices and reminders in Xero, and another is supplier bills from several entities with purchase order matching in an ERP. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Accounting, workflow tool and AI subscriptions are paid by you directly to each provider, so there is no per-invoice mark-up.',
        'What moves the cost:',
        '• **Volume and variety.** More bills is not the hard part; more layouts, languages, currencies and line-item detail is.\n• **Matching.** Checking bills against purchase orders and receipts needs that data to be in a system the workflow can read.\n• **Approval rules.** Several entities, cost centres and limits add design and testing.\n• **Number of systems.** Each CRM, shop, timesheet, procurement or banking tool adds connections.\n• **E-invoicing.** Sending or receiving through Peppol or a national system adds formats, testing and data clean-up.\n• **State of the data.** Duplicate suppliers, missing tax IDs and inconsistent item codes need fixing first.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at your bills, invoices and systems, tell you which flow to automate first and what to leave alone, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Invoice Automation',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your bill and invoice volumes, approval rules and systems, with a plain answer on what to automate first',
            'Finance teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Customer invoicing build',
          columns: [
            'Invoices created from deals, orders or timesheets, sent, chased and matched to payments',
            'Businesses that bill late or chase by hand',
          ],
        },
        {
          title: 'Supplier bills build',
          columns: [
            'Capture, reading, checks, approval routing and posting of draft bills',
            'Teams keying in dozens of bills a week',
          ],
        },
        {
          title: 'Both flows and e-invoicing',
          columns: [
            'Bills in and invoices out on one set of records, with e-invoicing set up where you need it',
            'Businesses selling into countries with mandates, or with several entities',
          ],
        },
        {
          title: 'Ongoing improvement',
          columns: [
            'Regular review of the measures above, with changes as suppliers, staff and tax rules change',
            'Teams whose volumes or rules change often',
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
        'We would rather say no early than automate a process your finance team does not trust. We are probably not the right partner if:',
        '• **You handle only a few invoices a month.** Your accounting system\'s repeating invoices and reminders are enough; we will tell you how to set them up.\n• **You want automation to approve or release payments.** We build checks and routing; a person in finance approves and pays.\n• **You need bookkeeping, tax returns or audit work.** We are not accountants. We work with yours.\n• **You are replacing your accounting system or ERP right now.** Automate after the move, not before.\n• **You want a bespoke accounting system.** We work inside existing systems; for custom software see [custom AI development](/services/custom-ai-development).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Built-In Features, an AP Tool, Outsourcing or Clickmasters',
      subheading: 'Four common routes to faster invoice handling, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Use your accounting system\'s built-in features',
          columns: [
            'Lowest cost. Repeating invoices, reminders and bill capture may already be in your plan',
            'Each feature works on its own. Approvals, CRM links and exceptions across tools are usually left to people',
          ],
        },
        {
          title: 'Subscribe to an AP or billing tool',
          columns: [
            'Quick to start for one flow, with ready-made capture and approval screens',
            'Usually covers one direction only, adds another system to sync, and may charge per invoice',
          ],
        },
        {
          title: 'Outsource to a bookkeeper',
          columns: [
            'Someone else does the keying and chasing',
            'The manual work still happens, just elsewhere. Your data and timing depend on their process',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Both flows designed around your systems and controls, in accounts you own, with checks and handover built in',
            'Costs more up front than switching on a feature. Needs time from your finance lead to agree rules and test',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Solutions and Guides',
      content: [
        '• **The wider service:** [business process automation services](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [AI workflow automation services](/services/ai-workflow-automation).\n• **Next to invoice automation:** [document automation](/solutions/document-automation), [CRM automation](/solutions/crm-automation) and [reporting automation](/solutions/reporting-automation).\n• **Software:** [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation), [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software), [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software) and the [AI finance and accounting](/products/ai-finance-accounting) range.\n• **Platforms and guides:** [n8n automation](/platforms/n8n-automation-services), [Make automation](/platforms/make-automation-services) , [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [CRM and ERP integration](/blog/crm-erp-integration), [duplicate invoice detection](/blog/duplicate-invoice-detection-automation), [supplier statement reconciliation](/blog/supplier-statement-reconciliation-automation) and [accounts receivable automation](/blog/accounts-receivable-automation).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Invoice Automation FAQs',
      items: [
        {
          title: 'What is invoice automation?',
          description:
            'Invoice automation uses rules, document AI and integrations to handle invoices without retyping them. On the supplier side it reads bills, checks them for duplicates and against orders, routes them for approval and posts them. On the customer side it creates invoices from deals, orders or timesheets, sends them, sends reminders and matches payments.',
        },
        {
          title: 'What is the difference between automating supplier and customer invoices?',
          description:
            'Supplier invoices come in: the work is reading, checking, approving and posting them, and the main risks are paying twice or paying a fraudster. Customer invoices go out: the work is creating them correctly and on time, sending reminders and matching payments, and the main risk is slow cash. Most businesses need both, ending in the same ledger.',
        },
        {
          title: 'Can you automate invoices without changing our accounting software?',
          description:
            'Yes, that is how we work. We build inside the accounting system or ERP you already use, such as Xero, QuickBooks Online, NetSuite or Business Central, using its own features first. A workflow tool or the API is added only for what the system cannot do, such as creating invoices from your CRM.',
        },
        {
          title: 'How accurate is AI at reading invoices?',
          description:
            'Accuracy depends on document quality, layouts and how much line-item detail you need, so we measure it on a sample of your own bills before go-live. Every extracted value has a confidence level; low-confidence fields go to a person, and totals are checked against the sum of lines and the purchase order where one exists.',
        },
        {
          title: 'Can invoice automation prevent duplicate payments?',
          description:
            'It can catch most of them. Before a bill is posted, the workflow checks supplier, invoice number, date and amount against existing bills, including near-matches. We also make sure only one tool creates each bill and each payment, because two tools syncing the same thing is a common cause of paying twice.',
        },
        {
          title: 'Can it protect us from invoice fraud?',
          description:
            'It helps by checking every time. Bank-detail changes freeze payment until someone verifies them by phone on a number already on file, the person who enters a bill cannot approve it, and only finance releases payments. No automation removes the need for people to stay alert to unusual requests.',
        },
        {
          title: 'Is e-invoicing mandatory for my business?',
          description:
            'It depends on where you and your customers are. As of December 2026, it is mandatory between businesses in Belgium and Poland, phasing in across France, starting in Germany for larger businesses from January 2027, and announced in the UK for April 2029. There is no US federal mandate. Confirm your position with your tax adviser.',
        },
        {
          title: 'Can you create invoices automatically from our CRM or timesheets?',
          description:
            'Yes. A won deal, a shop order, a contract schedule or approved timesheets can create a draft invoice with the right customer, items, tax and terms. Finance approves drafts before they are sent until the rules have proven themselves, and paid status can flow back to the CRM.',
        },
        {
          title: 'Will automation approve or pay invoices on its own?',
          description:
            'No. Automation collects, reads, checks and routes bills, and can mark a bill ready for payment once the right person has approved it. Approval stays with your approvers, and releasing a payment run stays with finance. Rules can auto-approve only if you explicitly choose that for small, matched, repeat bills.',
        },
        {
          title: 'Is invoice automation worth it for a small business?',
          description:
            'Often, once you handle more than a few dozen bills or invoices a month, or when chasing payment takes real time. With low volume, the repeating invoices and reminders in Xero or QuickBooks may be enough, and we will say so in the audit.',
        },
        {
          title: 'How much does invoice automation cost?',
          description:
            'It depends on the variety of documents, whether you match purchase orders, your approval rules, the number of systems, e-invoicing needs and the state of your supplier and customer data. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit, and software subscriptions are paid by you directly.',
        },
        {
          title: 'How long does an invoice automation project take?',
          description:
            'It depends on volumes, the number of systems and how quickly access is granted. Customer invoicing from one source is quicker than supplier bills with purchase order matching across entities. We run new flows alongside the old process before switching over, and the timeline is agreed in your proposal.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Out Where Your Invoices Are Waiting',
      subheading:
        'Book a free automation audit. We look at how bills and invoices move through your business today, measure where time and cash are lost, and send back which flow to automate first, the controls it needs and a scoped proposal. If automation is not worth it yet, we will tell you. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};

/** /solutions/invoice-automation: hub entry for the /solutions cards, sitemap and metadata; the page renders `pillar`. */
export const invoiceAutomation: SolutionPageContent = {
  url: '/solutions/invoice-automation',
  titleTag: TITLE,
  metaDescription: DESCRIPTION,
  primaryKeyword: 'invoice automation',
  sections: {},
  relatedSolutions: [
    { slug: 'document-automation', title: 'Document Automation', description: 'Extract, check, and route data from forms, contracts, and files into the systems you already use.' },
    { slug: 'business-process-automation', title: 'Business Process Automation', description: 'Connect approvals, hand-offs, and back-office tasks into controlled end-to-end workflows.' },
    { slug: 'reporting-automation', title: 'Reporting Automation', description: 'Pull finance and operational data into consistent, scheduled reports without manual spreadsheet work.' },
  ],
  page: { schema: { name: 'Invoice Automation', serviceType: 'Invoice Automation' }, blocks: [] },
  pillar,
};
