// content/Industries/finance-accounting.ts
// Industry page: /industries/ai-automation-for-finance-accounting (route app/industries/[slug]/page.tsx, pillar template).
// Rewritten 11 December 2026 from an SEO brief. Package: content/seo-content/finance-accounting-industry-seo.
// Audience: BOTH in-house finance departments (corporate and small business) and accounting firms (bookkeeping, tax,
// general, audit, outsourced finance, payroll bureaus). Sections are labelled "Finance teams:" or "Accounting firms:"
// in their eyebrows, which drive the on-page contents bar.
// Primary keyword (changed 11 Dec 2026, site audit): "AI automation for accounting firms", with "AI automation for
// finance teams", "accounting firm automation", finance department automation, accounting firm / practice / CPA /
// bookkeeping firm / tax practice automation, "AI for accountants", accounting workflow automation and financial
// workflow automation.
// "AI automation for finance and accounting" is no longer the target: a search check on 11 Dec 2026 showed it returns the
// same results as "AI finance and accounting automation" (/products/ai-finance-accounting), so the two pages competed.
// "AI automation for accounting firms" returns a different, firm-focused set (Ramp, Tallyfy, TaxDome, AccountingWEB).
// See content/seo-content/site-audit-2026-12-11/05-cannibalization.md.
// NOT targeted here (owned elsewhere, linked instead): "AI automation for finance and accounting", "finance automation", "finance and accounting automation",
// "accounting automation software" (/products/ai-finance-accounting); "AI accounting automation", automated bank
// reconciliation, month-end close automation (ai-accounting-automation); accounts payable automation, invoice
// processing (ai-invoice-processing-software); expense management automation (ai-expense-management-software);
// financial process automation, automated financial reporting, accounts receivable automation (ai-financial-automation);
// invoice automation (/solutions/invoice-automation). The finance-team sections here are overviews that link to them.
// Scope rules: automation is built in the client's existing accounting, ERP, practice management and document tools,
// in its own accounts; connections "where each system offers an API or integration, confirmed during discovery".
// NOT Clickmasters features: sending, approving or executing payments, changing bank details, credit decisions, tax
// filing, audit or compliance certification, tax or accounting advice, guaranteed error-free books. Suggested coding
// and journals are prepared for review, never posted without approval. AI supports accountants; it does not replace them.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner status
// or certifications. Laws, rules and platform facts re-verified on primary sources on 11 Dec 2026 (file 06). NOT stated
// (unverified): QuickBooks Online throttle figures and webhook format deadline, a TaxDome public API, a Dext public API,
// UK Provision 29 wording, the FinCEN final rule effective date, the legal status of the MTD £20,000 step, the effect of
// S.I. 2026/621 on accountants. The Bank Secrecy Act sentence from the 8 Dec version was removed (not re-verified).
import { ServiceContent } from '../type';

const IMG = '/images/industries/ai-automation-for-finance-accounting';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const financeAccounting: ServiceContent = {
  slug: 'finance-accounting',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'AI Automation for Accounting Firms | Clickmasters',
  metaDescription:
    'AI automation for accounting firms and in-house finance teams: onboarding, document chasing, coding and review queues, what stays with people, the rules.',
  keywords:
    'ai automation for accounting firms, ai automation for finance teams, finance department automation, accounting firm automation, accounting practice automation, cpa firm automation, bookkeeping firm automation, tax practice automation, ai for accountants, accounting workflow automation, financial workflow automation, automated accounting workflows',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Accounting Firms and Finance Teams',
      subheading:
        'AI automation for accounting firms and finance teams takes the repeatable work off two kinds of team: accounting firms onboarding clients, chasing documents and queuing work for review, and in-house finance departments handling payables, receivables, reconciliations and the close. We build it in the accounting, ERP and practice management tools you already run. AI reads and drafts, rules check, workflows route, and approvals, payments, advice and sign-off stay with qualified people.',
      stats: [
        { label: 'ACCOUNTING FIRMS', value: 'Onboarding, documents and review queues moving' },
        { label: 'FINANCE TEAMS', value: 'Payables, reconciliations and the close prepared' },
        { label: 'THE LINE', value: 'No payments, advice or sign-off automated' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See AI Finance and Accounting', link: '/products/ai-finance-accounting' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Automation for Accounting Firms and Finance Teams at a Glance',
      content: [
        'AI automation for accounting firms and finance teams means using AI, rules and integrations together on routine finance and accounting work. AI reads documents and drafts; rules check numbers, matches and policies; integrations move approved data between systems; and authorised people make every financial decision. Clickmasters is an automation agency, not an accounting software vendor. We design and build these workflows in the tools you already use, and you own them.',
        '• **What it covers for finance teams:** supplier invoice intake and matching, approval routing, receivables follow-up, bank reconciliation preparation, expenses, month-end close coordination, reporting and budget monitoring.\n• **What it covers for accounting firms:** intake, identity and anti-money-laundering checks, engagement letters, document requests, suggested coding and reconciliation matches, review queues, deadlines, client status updates and billing.\n• **What it never does:** approve or send a payment, change bank details, make a credit decision, give tax or accounting advice, decide whether a client passes due diligence, sign off accounts, returns or the close, or file with a tax authority.\n• **What shapes it:** internal controls and segregation of duties, client confidentiality, the FTC Safeguards Rule for US tax preparers, consent rules on tax return information, IRS e-signature rules, UK money laundering rules, Making Tax Digital and GDPR.\n• **How it starts:** a free audit of where work waits, which systems hold the truth and which steps need a qualified person.',
      ],
    },

    // ========== WHO IT IS FOR (COMPARISON) ==========
    {
      type: 'grid',
      eyebrow: 'Who it is for',
      tone: 'paper',
      heading: 'Finance Department and Accounting Firm Automation Compared',
      subheading:
        'Accounting practices and in-house finance teams automate different things. The sections below are labelled for each audience; this table shows where each one usually starts.',
      columns: ['Business type', 'Where the time goes', 'Automate first', 'Typical systems', 'Keep with a person'],
      items: [
        {
          title: 'Accounting and bookkeeping firms',
          columns: [
            'Chasing receipts and statements, coding and month-end for many small clients.',
            'Onboarding, monthly document requests, suggested coding for review, a missing-items view per client.',
            'Practice management, client portal, QuickBooks Online or Xero, document capture.',
            'Coding judgements, client acceptance and what to tell the client.',
          ],
        },
        {
          title: 'Tax practices',
          columns: [
            'Organisers, document chasing and status questions in a few busy months.',
            'Intake and organisers through the portal, reminders, status updates, e-signature requests.',
            'Practice management and portal, tax software, e-signature.',
            'Tax positions, advice, review and the decision to file.',
          ],
        },
        {
          title: 'Audit and assurance firms',
          columns: [
            'Request lists, evidence collection and following up on outstanding items.',
            'Request lists tracked by item, evidence filed to the right place, reminders.',
            'Audit software, client portal, document storage.',
            'Audit judgements, sampling decisions, evidence evaluation and the opinion.',
          ],
        },
        {
          title: 'Outsourced finance and CFO services',
          columns: [
            'Client month-end close, management reporting and approvals across many entities.',
            'Close checklists, approval routing, reporting packs from live data.',
            'Client ledgers or ERPs, practice management, reporting tools.',
            'Commentary, advice, payment approvals and anything that moves money.',
          ],
        },
        {
          title: 'Payroll bureaus',
          columns: [
            'Collecting changes from clients every pay period and answering employee queries.',
            'Change forms and cut-off reminders, change logs, routine query routing.',
            'Payroll software, client portal, email.',
            'Pay calculation sign-off, corrections and payments.',
          ],
        },
        {
          title: 'Corporate finance departments',
          columns: [
            'Supplier invoices, approvals, reconciliations, the close and reporting across entities.',
            'Invoice intake and matching, approval routing, reconciliation preparation, close checklists.',
            'An ERP such as NetSuite, banking portals, expense tools, BI and reporting.',
            'Approvals, payments, journals, the close sign-off and financial conclusions.',
          ],
        },
        {
          title: 'Small business finance teams',
          columns: [
            'One or two people doing bills, invoicing, expenses and month-end around other jobs.',
            'Bill capture, customer payment reminders, bank rules, a simple month-end checklist.',
            'QuickBooks Online or Xero, bank feeds, email and shared storage.',
            'Paying suppliers, credit decisions and anything unusual.',
          ],
        },
      ],
    },

    // ========== ACCOUNTING FIRMS: WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Accounting firms: the work',
      tone: 'secondary',
      heading: 'Where Work Piles Up in an Accounting Firm',
      content: [
        'Accounting firm automation looks much the same whether the firm is a CPA firm, a bookkeeping firm or a tax practice, because the work is recurring and deadline-driven. The same client comes back every month, quarter or year, and every job follows a pattern the firm already knows. That makes most of the admin around it predictable, which is what automation needs. The work sits in two halves:',
        '• **Taking on a client.** An enquiry arrives. Someone checks the scope, collects identity documents, runs due diligence, drafts an engagement letter, chases the signature, sets up the portal and client record, and schedules the recurring jobs and deadlines. Each step touches a different system and most of the details are typed more than once.\n• **Doing the work.** Documents are requested and chased, often several times. Transactions are coded and accounts reconciled. Work goes to a reviewer, comes back with notes, and goes out for client approval and signature. Then the job is filed, invoiced and closed, while the client emails to ask where things are.',
        'Most of those steps repeat for every client and follow rules the firm already uses. The waiting between them is where the hours go and where clients notice. The judgements, such as whether a client is acceptable, how a transaction should be treated or whether a return is ready, are where automation should stop. Taking the chasing and retyping off your staff frees their time for review and advisory work. How much time depends on your volumes, so the audit estimates it from your own figures rather than promising a number.',
      ],
      figure: fig(
        'firm-workload',
        'Where work piles up in an accounting firm. Taking on a client: the enquiry is logged once with its scope noted; identity and anti-money-laundering documents are collected and a person decides; the engagement letter is drafted and e-signed; the client portal, folders and client record are set up; and recurring jobs and deadlines are scheduled. Doing the work: documents are requested and chased; coding and reconciliation matches are drafted; a reviewer works from a queue with the context attached; the client approves and the firm files; and invoices and client queries are routed. Advice, judgements, sign-off and anything that moves money stay with people.',
        1269,
        'The two halves of a client relationship. Automation helps most where the same step repeats for every client.'
      ),
    },

    // ========== ACCOUNTING FIRMS: WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'Accounting firms: what we automate',
      tone: 'paper',
      heading: 'What We Automate for Accounting Firms',
      subheading:
        'Starting points, not packages. Each one is scoped to your services, practice management, portal and accounting tools during the audit.',
      items: [
        {
          title: 'Client Onboarding',
          description:
            'One intake form feeding the client record, identity documents collected for review, engagement letters drafted from your templates and sent for e-signature.',
          icon: 'UserCheck',
          link: '/solutions/document-automation',
        },
        {
          title: 'Document Requests',
          description:
            'Requests from a standard list for each service, sent through your portal, with reminders and a clear view of what is still missing.',
          icon: 'FileText',
          link: '/solutions/business-process-automation',
        },
        {
          title: 'Coding and Reconciliation Prep',
          description:
            'Suggested transaction coding and reconciliation matches prepared for a reviewer, with unclear items flagged rather than guessed.',
          icon: 'BookOpen',
          link: '/products/ai-finance-accounting/ai-accounting-automation',
        },
        {
          title: 'Review Queues and Deadlines',
          description:
            'Recurring jobs, due dates and review queues kept in your practice management tool, with checklists and notes attached to each job.',
          icon: 'CalendarCheck',
          link: '/solutions/ai-workflow-automation',
        },
        {
          title: 'Client Status and Queries',
          description:
            'Status updates from the job record, routine questions answered from approved content, and anything else routed to the right person.',
          icon: 'MessageSquare',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Firm Reporting',
          description:
            'Work in progress, capacity, lock-up and job status reported from the systems of record, without a spreadsheet rebuilt every month.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== ACCOUNTING FIRMS: ONBOARDING ==========
    {
      type: 'text',
      eyebrow: 'Accounting firms: onboarding',
      tone: 'secondary',
      heading: 'Client Onboarding, Due Diligence and Engagement Letters',
      content: [
        'Onboarding is usually the first place a firm feels the difference, because it happens for every new client and touches every system:',
        '• **One intake.** A single form captures the client’s details, entities, services and key dates, and creates the client record in your practice management tool. Nothing is typed twice.\n• **Due diligence.** In the UK, external accountants and tax advisers are covered by the Money Laundering Regulations 2017, must apply customer due diligence when they establish a business relationship, and are supervised by their professional body or HMRC. The regulations were amended again in 2026, so firms check current guidance from their supervisor. Automation can request identity documents, run the checks your verification tool supports, record the results and assemble the risk assessment for a person to complete. The decision stays with the firm.\n• **Companies House identity checks.** Identity verification for UK company directors and people with significant control became a legal requirement on 18 November 2025, and the 12-month transition period for existing officers has now ended. An Authorised Corporate Service Provider, registered with Companies House and an anti-money-laundering supervisor, can verify identities on a client’s behalf. Where a firm offers that service, automation can track who still needs verifying and send the reminders.\n• **Engagement letters.** Letters are drafted from your approved templates, with the services, fees and scope taken from the intake, then sent for e-signature. A manager reviews any letter that departs from the template before it goes out.\n• **Set-up.** Once the letter is signed, the portal, folders, recurring jobs and deadlines are created, and the first document request goes out.',
        'In the US, FinCEN removed beneficial ownership reporting for US companies and US persons in an interim final rule in March 2025 and made that permanent in a final rule announced in August 2026, leaving the requirement for certain foreign companies. Firms still verify identities for their own risk management and for IRS e-signature, covered below. For a step-by-step method, our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) carries an accounting or consulting firm’s client onboarding from written-down cases to testing, monitoring and handover.',
      ],
    },

    // ========== ACCOUNTING FIRMS: DOCUMENTS AND PREPARATION ==========
    {
      type: 'text',
      eyebrow: 'Accounting firms: preparation',
      tone: 'paper',
      heading: 'Document Chasing, Suggested Coding and Review Queues',
      content: [
        'Once a client is on board, most of the waiting is for documents and for review. This is where AI helps most, and where it needs the firmest limits:',
        '• **Standard request lists.** Each service has an agreed list of what the client must provide. Requests go out through your portal from that list, reminders follow on a schedule, and the job shows what is still missing. Clients are never chased for something they were never asked for.\n• **Reading documents.** AI can read statements, invoices and receipts, extract the fields your team needs, and file each document to the right client and period. Anything it cannot read clearly goes to a person. Our [document automation](/solutions/document-automation), [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) and [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software) pages cover this in more depth.\n• **Suggested coding.** Suggestions come from the client’s past coding and your rules, with the reason shown. They wait for a reviewer, and items with no clear match are flagged rather than guessed. Posting rules, such as accepting suggestions above an agreed confidence for a trusted supplier, are agreed per client and spot-checked.\n• **Reconciliation preparation.** Matches between bank lines, invoices and payments are proposed, including partial and combined payments, with exceptions in a queue. A person clears the exceptions and signs off the reconciliation.\n• **Review queues.** Work arrives at the reviewer with the checklist, the open items, the prior period and the preparer’s notes attached. Review notes go back to the preparer as tasks, not emails.',
        'Automated accounting workflows do not make the books error-free. They remove typing and waiting so the people who check the work spend their time checking it.',
      ],
    },

    // ========== FINANCE TEAMS: OVERVIEW ==========
    {
      type: 'text',
      eyebrow: 'Finance teams: the work',
      tone: 'secondary',
      heading: 'AI Automation for Finance Departments: Where It Helps',
      content: [
        'An in-house finance department has a different shape from a firm. Money flows through it, so the work is governed by internal controls: approval limits, segregation of duties between whoever sets up a supplier, approves an invoice and releases a payment, and a close that has to be signed off. Finance department automation works inside those controls rather than around them. It prepares, checks and routes the work, and the controls decide who approves.',
        'The workflows below cover both corporate finance teams and small business finance teams. Each is an overview of what automation does and where a person decides; the dedicated [AI finance and accounting](/products/ai-finance-accounting) product pages go deeper on the software and the controls for each one.',
      ],
      figure: fig(
        'finance-team-workflows',
        'Where automation helps an in-house finance team. Money out and in: supplier invoices are read, the supplier matched and duplicates checked; purchase order and receipt are compared; approval is routed to the budget holder, a person; the bill is posted after approval; and customer invoices, reminders and escalations are handled. Close and report: bank lines are matched and unclear ones queued for a person; receipts are read and policy checked; the close checklist assigns owners and reminders; report packs are built and variances flagged; and finance reviews and signs off. Nothing approves, pays or changes bank details on its own.',
        1269,
        'Two halves of an in-house finance team’s month. Rules and AI prepare the work; people approve it.'
      ),
    },

    // ========== FINANCE TEAMS: AP AND AR ==========
    {
      type: 'text',
      eyebrow: 'Finance teams: payables and receivables',
      tone: 'paper',
      heading: 'Accounts Payable and Accounts Receivable Workflows',
      content: [
        '**Accounts payable.** Most of the time in payables goes on getting a supplier invoice from an inbox into the ledger, correctly and once:',
        '• **Intake and extraction.** Invoices arriving by email, supplier portal or upload are picked up in one place, and the invoice number, supplier, dates, amounts, tax, line items and any purchase order reference are extracted.\n• **Supplier and duplicate checks.** The supplier is matched to your vendor records, and an invoice number the same supplier has sent before is stopped before it is entered twice.\n• **Matching.** Where purchase orders are used, the invoice is compared with the order, and with the goods receipt for three-way matching where your system records receipts. Differences beyond your tolerances go to an exception queue with the reason shown.\n• **Approval routing.** Invoices are routed to the budget holder or approver your rules name, by amount, department or entity, with reminders and escalation when they wait.\n• **Posting after approval.** Only approved invoices are posted to the accounting system as bills, with the original document attached.\n• **Never automated.** Approving an invoice on a person’s behalf, releasing a payment, and changing supplier bank details. A bank detail change always goes to a person, who confirms it by phone on a number already on file.',
        'The invoice side is covered in depth by our [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page and the [invoice automation](/solutions/invoice-automation) solution. This is different from buying a separate AP software product or outsourcing payables to a service provider: we build the workflow around the accounting system and approval rules you already have, and your team keeps every approval.',
        '**Accounts receivable.** Receivables work is mostly follow-up:',
        '• **Invoices from approved records.** Customer invoices are generated from approved orders, contracts or time records, not typed again.\n• **Reminders and tracking.** Payment reminders go out on an agreed schedule, outstanding invoices are tracked by customer and age, and payment status updates when money is matched.\n• **Queries and escalation.** Customer questions about invoices are routed to the right person, and overdue accounts are escalated to the credit controller or account owner at agreed points.\n• **Reporting.** Receivables are reported by customer, age and owner from the ledger, not from a spreadsheet.\n• **Never automated.** Credit limits, payment plans, write-offs and any change to where customers pay. Automation does not make credit decisions.',
        'Receivables and the connections between your CRM and accounting system are covered on [AI financial automation](/products/ai-finance-accounting/ai-financial-automation).',
      ],
    },

    // ========== FINANCE TEAMS: RECONCILIATION AND EXPENSES ==========
    {
      type: 'text',
      eyebrow: 'Finance teams: reconciliation and expenses',
      tone: 'secondary',
      heading: 'Bank Reconciliation and Expense Workflows',
      content: [
        '**Bank reconciliation preparation.** Reconciliation is matching, and most of it follows rules:',
        '• **Ingestion and normalisation.** Bank transactions arrive through the ledger’s bank feed or a statement file, and descriptions, dates and amounts are normalised so they can be compared.\n• **Matching.** Bank lines are matched to invoices, bills and payments in the ledger, including partial payments and one payment covering several invoices. Duplicates are flagged.\n• **Suggested categories.** Lines with no matching record get a suggested category from your history and rules, with the reason shown.\n• **Unmatched queue and sign-off.** Anything uncertain goes to an unmatched queue for a person. The reconciliation is reviewed and signed off by someone with the authority to do it.',
        'Matching, journals and the close are covered on our [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation) page.',
        '**Expense processing.** Expenses are high in volume and low in value, which makes them tedious rather than difficult:',
        '• **Receipt collection.** Receipts are captured from a phone, an email address or a card feed, and missing receipts are chased automatically.\n• **Reading and suggesting.** Receipt details are read and a category is suggested from your chart of accounts.\n• **Policy checks.** Claims are checked against the rules in your own written expense policy, and breaches are flagged for the approver rather than rejected silently. We do not invent tax or reimbursement rules; your policy and your advisers set them.\n• **Approval and sync.** Claims are routed to the right approver and, once approved, synchronised to the accounting system.',
        'Expense tools and their AI features are compared on [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software). Matching card transactions to receipts and resolving what does not match is covered in our guide to [corporate card reconciliation automation](/blog/corporate-card-reconciliation-automation). For claims employees paid themselves, our guide to [automating employee reimbursements from claim to payment](/blog/employee-expense-reimbursement-automation) covers approval limits, duplicate checks and payment status.',
      ],
    },

    // ========== FINANCE TEAMS: CLOSE AND REPORTING ==========
    {
      type: 'text',
      eyebrow: 'Finance teams: close and reporting',
      tone: 'paper',
      heading: 'Month-End Close, Reporting and Budget Monitoring',
      content: [
        'The close and the reports that follow are where coordination costs the most time. Automation is good at coordination; the accounting decisions inside the close are not its job.',
        '• **Close coordination.** A close checklist gives each task an owner and a deadline. It sends reminders and flags missing data, such as an unreconciled account or a late accrual schedule. It also collects supporting documents and shows close status in one place.\n• **Journal preparation.** Recurring journals and accrual schedules can be prepared from agreed templates and data. They wait in a reviewer queue, and nothing posts without approval.\n• **Financial reporting.** Data is gathered from the ledger and other systems. Reports and dashboards refresh on a schedule. Variances against budget or last year are found, and unusual movements raise an alert. AI can draft commentary on the variances as a starting point for the finance team.\n• **Budget monitoring.** Budget against actual is tracked by department. Spending reports go to budget holders. Alerts fire when a line runs over, and unusual spending is flagged for review.\n• **Multi-entity operations.** Transactions are collected for each entity. Currencies are converted to the reporting currency at the rates you set. Intercompany balances are lined up for reconciliation, and the consolidation pack is prepared for the team that owns it.',
        'Drafted commentary and suggested variance explanations are drafts, not conclusions. Financial conclusions, management decisions, consolidation adjustments and accounting judgements stay with qualified people. Reporting automation in general is covered by our [reporting automation](/solutions/reporting-automation) solution and [AI reporting automation](/services/ai-reporting-automation) service.',
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in Finance and Accounting',
      content: [
        'Finance and accounting automation goes wrong when it drifts from preparing work to making professional judgements or moving money. The line is worth writing into every project, whether the client is a firm or a finance department:',
        '• **Advice and treatment.** Automation can suggest a category from past coding and flag an unusual item. How a transaction is treated, what a client should do and what goes in a return are decided by a qualified person.\n• **Client acceptance.** Automation can collect identity documents, run checks your tools support and assemble the file. Whether the firm takes on the client, and whether due diligence is complete, is a person’s decision.\n• **Approvals and sign-off.** Automation can route an invoice to its approver, move a job to review and prepare the close checklist. Approving invoices, accounts, returns and the close, and submitting to a tax authority, stay with authorised people.\n• **Payments and bank details.** Automation never sends, approves or redirects a payment. A request to change bank details, from a client, customer or supplier, always goes to a person to verify by phone on a number already on file.\n• **Posting to the books.** Suggested coding and journals wait for a reviewer. Nothing posts to a ledger without an agreed rule and an approval.\n• **Credit and conclusions.** Credit limits, write-offs, variance explanations and what the numbers mean for the business are decided by people. AI drafts are labelled as drafts.',
        'Everything else, from logging an enquiry to reminding a budget holder that an invoice is waiting, is fair game. Most of the hours are there.',
      ],
    },

    // ========== WHAT TO AUTOMATE FIRST ==========
    {
      type: 'text',
      eyebrow: 'Choosing where to start',
      tone: 'paper',
      heading: 'What to Automate First: Start Where Work Waits',
      content: [
        'The best first project is the step your team repeats most, with clear rules, data you already hold and no judgement inside it. In an accounting firm that is almost always a wait: for a document, a signature or a reviewer. Six signals point to it. Score your firm against all six; where several land on the same process, start there.',
        'For tax practices the answer is often intake and document requests, because volume arrives in a few months and the same questions repeat. For bookkeeping practices it is usually monthly document collection and suggested coding. For general practices it is often deadlines and recurring jobs, because they are still tracked in a spreadsheet.',
        'For in-house finance teams the first project is usually supplier invoice intake and approval routing, because invoices arrive every day and approvals are where they stall. Small teams often start with customer payment reminders instead. In every case, if the process behind the step is not agreed, such as every approver using different limits, we agree one first. Automating an inconsistent process just makes the inconsistency faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in an accounting firm. Staff emailing clients for the same missing items suggests portal requests from a standard list with reminders. New client details typed into several systems suggest one intake form feeding the client record. Uncategorised transactions piling up at month end suggest suggested coding approved by a reviewer. Deadlines tracked by hand in a spreadsheet suggest recurring jobs and reminders in your tools. Work waiting for a reviewer with no context suggests a review queue with checklists and notes. Daily emails asking where a return is suggest status updates from the job record.',
        1167
      ),
    },

    // ========== SECURITY AND DATA RULES ==========
    {
      type: 'text',
      eyebrow: 'Security and data rules',
      tone: 'ink',
      heading: 'Security, Access and the Data Rules That Shape the Build',
      content: [
        'Finance teams and accounting firms hold some of the most sensitive data a business has. Every automation adds a place that data goes, so the controls come first:',
        '• **Access.** Each workflow and each person gets the least access the job needs, by role. A workflow that reads invoices cannot approve them, and one that prepares journals cannot post them.\n• **Credentials.** API keys and connection tokens sit in the workflow platform’s credential store or your secrets manager, owned by your organisation, never in a person’s private account or pasted into a workflow step.\n• **Storage and encryption.** Documents stay in your storage, encrypted in transit and at rest as your systems provide, with retention periods agreed in writing and deletion where they end.\n• **Audit logs.** Every extraction, approval, correction and posting is logged with who did it and when.\n• **AI processing.** Client and company data only goes to AI services under business terms that do not use it for training, with retention settings checked, and only where your security plan and contracts allow it.',
        'The rules we design around, re-checked on primary sources in December 2026:',
        '• **US: the FTC Safeguards Rule.** Tax preparation firms are financial institutions under the Safeguards Rule and must keep a written information security plan. The IRS publishes guidance in Publication 4557 and a plan template in Publication 5708. Since 13 May 2024, a security breach involving the unencrypted information of at least 500 consumers [must be reported to the FTC](https://www.law.cornell.edu/cfr/text/16/314.4) as soon as possible and no later than 30 days after discovery. Every tool an automation uses has to fit inside that plan.\n• **US: consent to use tax return information.** Under Section 7216 of the Internal Revenue Code and Revenue Procedure 2013-14, preparers generally need the taxpayer’s knowing and voluntary consent to use or disclose return information for other purposes, opt-out consent is not allowed, and consent is required before disclosure to a preparer outside the US. Before return data goes to a new tool, the firm confirms whether consent is needed.\n• **US: IRS e-signature.** For remote electronic signatures on Forms 8879 and 8878, IRS Publication 1345 (revised October 2026) requires identity verification in line with NIST SP 800-63-4 and records such as the taxpayer’s IP address and the identity verification result. E-signature tools used for this must support those requirements.\n• **UK and EU: GDPR.** Client and employee data is personal data. Each tool that processes it on your behalf needs a processing contract under Article 28, a lawful basis and a clear retention period, and only the fields a step needs are sent to it.',
        'Your compliance lead or counsel confirms how these rules apply to you. We build to that decision and document which data goes where. We do not give legal, tax or audit advice, and automation does not make anyone compliant on its own.',
      ],
    },

    // ========== DEADLINES, CONTROLS AND FRAUD ==========
    {
      type: 'text',
      eyebrow: 'Deadlines, controls and fraud',
      tone: 'secondary',
      heading: 'Deadlines, Making Tax Digital, Internal Controls and Payment Fraud',
      content: [
        'Four things shape the calendar and the risk around finance and accounting automation:',
        '• **Deadlines.** Recurring jobs and due dates are created from each client’s services and year end, or from your close calendar, and escalated when work is at risk. Automation reminds and escalates; it does not calculate statutory deadlines on its own. Due dates come from your tools and rules, and a person checks unusual cases.\n• **Making Tax Digital for Income Tax (UK).** Sole traders and landlords with qualifying income over £50,000 in the 2024 to 2025 tax year had to start keeping digital records and sending quarterly updates from 6 April 2026. Those over £30,000 in 2025 to 2026 follow from 6 April 2027, and those over £20,000 in 2026 to 2027 from 6 April 2028. That moves many clients from one return a year to quarterly work, which makes digital record collection and quarterly reminders worth automating. Submissions still go through MTD-compatible software, reviewed by the firm.\n• **Internal controls.** In the US, section 404 of the Sarbanes-Oxley Act requires public companies to include management’s assessment of internal control over financial reporting in the annual report. In the UK, Provision 29 of the 2024 Corporate Governance Code applies to financial years beginning on or after 1 January 2026, on a comply-or-explain basis. Where these apply, approvals, segregation of duties and audit trails in each workflow are designed with your controls owner. Our [business process automation](/solutions/business-process-automation) page covers approval and audit-trail design.\n• **Payment fraud.** The FBI’s Internet Crime Complaint Center recorded about $3.05 billion in business email compromise losses in 2025, up from about $2.77 billion in 2024. Finance teams and accounting firms see these attacks from both sides: fake supplier bank changes and fake requests from a senior manager or client. Automation is set up so a changed bank detail always triggers a person’s phone check, and no workflow can pay anyone.',
      ],
    },

    // ========== TOOLS AND INTEGRATIONS ==========
    {
      type: 'grid',
      eyebrow: 'Tools and integrations',
      tone: 'paper',
      heading: 'Finance and Accounting Automation Tools: How Each One Connects',
      subheading:
        'We build on the tools you already run. A native connector is a ready-made app in a workflow platform; an API connection is built against the system’s own interface; a webhook lets the system notify a workflow when something changes. Every connection needs credentials, permissions and testing, and is confirmed during discovery. Facts as published by each vendor in December 2026.',
      columns: ['Tool', 'Good for', 'How it connects', 'Watch out for'],
      items: [
        {
          title: 'QuickBooks Online',
          columns: [
            'Small business and client books, bills, invoices, reconciliations.',
            'Official API with OAuth 2.0 and webhooks; apps on Zapier and Make and a built-in n8n node.',
            'Under Intuit’s App Partner Program, some API calls (its CorePlus category) are metered against a monthly allowance, and blocked or charged above it depending on tier.',
          ],
        },
        {
          title: 'Xero',
          columns: [
            'Small business and client books, bills, invoices, bank transactions.',
            'Official API with OAuth 2.0; webhooks for contacts, invoices, credit notes and payments; apps on Zapier and Make; n8n node covers contacts and invoices only.',
            'Per-organisation call limits per minute and per day; some endpoints, such as journals, need a higher API tier and Xero’s approval.',
          ],
        },
        {
          title: 'Oracle NetSuite',
          columns: [
            'Corporate finance: multi-entity ledgers, purchasing, approvals, consolidation.',
            'SuiteTalk REST web services with OAuth 2.0 for new integrations; apps on Zapier and Make; no built-in n8n node.',
            'No native webhooks, so change events need SuiteScript; concurrency is shared across the account; new token-based integrations end from release 2027.1.',
          ],
        },
        {
          title: 'Karbon',
          columns: [
            'Accounting firm work management, client records, email and deadlines.',
            'Public API with token and access-key authentication, webhooks, and a Zapier app.',
            'Documented request limit per minute; no Make app or built-in n8n node, so other routes use its API.',
          ],
        },
        {
          title: 'Canopy',
          columns: [
            'Tax and accounting practice management, client portal, documents.',
            'REST API with API keys on its Plus and Premium plans, and a Zapier app.',
            'Its legacy external API is due to retire in 2027; check which API a build uses.',
          ],
        },
        {
          title: 'TaxDome',
          columns: [
            'Tax practice portal, organisers, e-signature and pipelines.',
            'A Zapier app; other routes are confirmed in discovery.',
            'We do not assume a public API; scope depends on what TaxDome offers your account.',
          ],
        },
        {
          title: 'Dext and Hubdoc',
          columns: [
            'Receipts, bills and statements read and published to the ledger.',
            'Dext has apps on Zapier and Make; Hubdoc is Xero’s own tool and publishes into Xero.',
            'Neither documents a public API we can build on; decide one route in for each document type.',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining tools, alerts, approvals and internal workflows.',
            'Native apps where they exist, HTTP requests to APIs where they do not, and webhooks; n8n can be self-hosted.',
            'Each is another place financial data passes through; check it against your security plan and data contracts.',
          ],
        },
        {
          title: 'AI services (OpenAI, Claude, Gemini)',
          columns: [
            'Reading documents, suggesting categories, drafting commentary and replies.',
            'Called from the workflow through each provider’s API.',
            'Use business plans whose terms exclude training on your data; outputs are checked by rules and people.',
          ],
        },
        {
          title: 'ERPs, databases, BI, storage and email',
          columns: [
            'Reporting, data warehouses, document storage, inbox intake.',
            'Each system’s own API or database connection, or custom code where none exists; RPA only as a last resort.',
            'Custom integrations need an owner and documentation; our [data and integration](/services/data-and-integration) service covers larger builds.',
          ],
        },
      ],
    },

    // ========== FINANCE TEAM EXAMPLES ==========
    {
      type: 'text',
      eyebrow: 'Finance teams: worked examples',
      tone: 'secondary',
      heading: 'Worked Examples: Supplier Invoices and Bank Reconciliation',
      content: [
        'Two illustrations, not client cases, showing the trigger, data, steps, connections, output and human checkpoints in a typical build.',
        '**Example 1: supplier invoice processing in a 60-person distributor on Xero.**\n• **Trigger:** a supplier invoice arrives as a PDF in the accounts payable inbox, or through a supplier portal download.\n• **Data and extraction:** the invoice number, supplier, dates, currency, subtotal, tax, total, line items and purchase order number are extracted.\n• **Supplier and duplicate checks:** the supplier is matched to its Xero contact and the invoice number is checked against bills already entered for that supplier.\n• **Matching and validation:** the invoice is compared with the purchase order held in the purchasing tool; totals are recalculated and differences above the agreed tolerance are flagged.\n• **Approval routing:** the bill goes to the budget holder named for that cost centre, in the tool they already use, with a reminder after two working days.\n• **Posting:** once approved, the bill is created in Xero through its API with the PDF attached.\n• **Exceptions:** unmatched suppliers, possible duplicates and price differences go to an exception queue with the reason shown.\n• **Human checkpoints:** the approver approves; the finance team clears exceptions; payment runs stay in the existing banking process.',
        '**Example 2: bank reconciliation preparation in a three-entity services group on NetSuite.**\n• **Trigger:** each morning’s bank statement lines for the three entities.\n• **Normalisation:** dates, descriptions and amounts are normalised and each line is tagged to its entity and currency.\n• **Matching:** lines are matched to open invoices and bills, including partial payments and combined remittances, using remittance emails where they exist.\n• **Suggested categories and confidence:** unmatched lines get a suggested category from past treatment, with the reason and a confidence level; low-confidence suggestions are not pre-filled.\n• **Unmatched queue:** everything uncertain lands in one queue per entity, oldest first.\n• **Review and sign-off:** an accountant clears the queue, and the reconciliation is reviewed and signed off by the financial controller before the period closes.\n• **Output:** a reconciliation status per account and entity that feeds the close checklist.',
        'In both examples the automation removes the typing and the chasing. People still approve, clear exceptions and sign off.',
      ],
    },

    // ========== ACCOUNTING FIRM EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Accounting firms: worked example',
      tone: 'paper',
      heading: 'Example: A 15-Person Firm Onboarding Clients Before Tax Season',
      content: [
        'An illustration, not a client case. A 15-person firm does bookkeeping for small businesses all year and individual and business returns in the spring. New clients are onboarded by email. Organisers go out as PDFs, documents arrive by email, portal and post, and a manager tracks what is missing in a spreadsheet. Reviewers learn a return is ready when someone tells them, and the front desk spends much of the season answering "where is my return?".',
        '• **Audit.** The firm had four different document checklists for the same service and no single list of open jobs.\n• **Agree the process.** One request list per service, one route in for documents (the portal) and one place for job status (the practice management tool).\n• **Enquiry and intake.** A website enquiry creates a lead; once the scope is agreed, an intake form captures the client’s details, entities and services.\n• **Documents and identity.** Identity documents are requested through the portal and checked with the firm’s verification tool; a manager reviews the result and decides.\n• **Engagement letter and e-signature.** The letter is drafted from the firm’s template with the agreed scope and fees, reviewed if it departs from the template, and sent for e-signature.\n• **Client record and recurring jobs.** Once signed, the client record, portal, folders and the year’s recurring jobs and deadlines are created.\n• **Documents for the return.** Requests go out from the agreed lists in the new year, with reminders and a missing-items view for each client. Uploaded documents are read and filed to the right client and year, and unclear ones go to a person.\n• **Review and status.** When everything on the list has arrived, the job moves to preparation, then to the reviewer’s queue with the checklist and prior year attached. Clients see where their return is in the portal and get a message when it is ready to sign, with e-signature following IRS identity rules.\n• **Data check and launch.** Before launch, every tool is added to the firm’s written information security plan and the firm’s counsel confirms the Section 7216 position for each one. Onboarding and document requests go live before the season starts. Nothing new is switched on in the busiest weeks.',
        'Preparers still prepare, reviewers still review and partners still sign. What changes is that nobody keeps a spreadsheet of missing documents and the front desk stops answering the same question all spring.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Automate Finance and Accounting Work: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing contacts a real client or customer, or touches a real ledger, until the data rules, wording and review steps are agreed, and timelines are set in the proposal.',
        'The diagram shows an accounting firm project. For an in-house finance team the gates are the same, with the financial controller or finance director approving the design, builds tested in a sandbox or test company, and launch on one entity or one process outside the close.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an accounting firm automation project with the gate after each: discovery maps services, the client journey, systems, data rules and review points (gate: first process agreed); design sets data flow, request lists, message wording, approvals and access (gate: a partner approves); build works in your accounts with test clients and test companies (gate: runs on test cases); testing uses real past jobs, exceptions, missing documents and failures (gate: team leads sign off); launch starts with one service or client group outside peak season (gate: named owner and alerts on); and monitoring tracks errors, waiting times, reviewer changes and running costs.',
        1127
      ),
    },

    // ========== MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Accounting firms: common mistakes',
      tone: 'ink',
      heading: 'Three Automation Mistakes Accounting Firms Make',
      content: [
        'Most problems we see in accounting firm automation come from three habits. Each is easy to avoid at the start and expensive to fix in the middle of a busy season. Finance teams make the same mistakes with approval limits and supplier data.',
      ],
      figure: fig(
        'failure-modes',
        'Three common accounting firm automation mistakes: automating a messy document request list, so clients get reminders for things they do not have and learn to ignore them, avoided by agreeing a standard list per service first; letting suggested coding post without review, so errors reach the books, the accounts and the return, avoided by holding suggestions for a reviewer with agreed posting rules and spot checks; and sending client data to any tool, so tools hold data the firm\'s security plan and client consents never covered, avoided by checking every tool against the security plan, consents and contracts first.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Finance and Accounting Automation Costs',
      content: [
        'We do not publish fixed prices, because one client needs a single invoice approval flow and another needs onboarding, document collection, review queues and reporting connected across several teams. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Systems.** Ledgers, ERPs and practice management tools with good APIs are simpler than desktop software, shared drives and email.\n• **Processes and variation.** How many services, approval paths, entities and checklists need agreeing, and how much they differ between teams.\n• **Controls and data rules.** Segregation of duties, security plan updates, consent checks and where data may be stored add design work, especially across countries.\n• **AI steps.** Document reading, suggested coding and drafted commentary add review steps, testing and model costs.\n• **Support after launch.** Monitoring and changes as rules, thresholds and tools change.',
        'Running costs depend on your tools: practice management seats or client counts, ledger and API usage, document capture plans, AI usage and workflow tool usage. We estimate running costs as part of the design. The simplest way to find out is the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than take on work we are not the best choice for. We are probably not the right fit if:',
        '• **You want tax, accounting or audit work done.** We automate the work around your service or your finance function; we do not prepare returns, keep books, give advice or audit.\n• **You need a ledger, ERP or practice management system chosen or migrated.** We automate around the systems you run. Moving to a new platform is specialist work.\n• **You want automation to pay suppliers or move money.** Payments stay in your existing approved process. We automate the preparation and approval steps around them.\n• **You want filing, approvals or sign-off automated.** Submissions to tax authorities, invoice approvals and the close sign-off stay with authorised people.\n• **You need a full data platform.** Building and running a data warehouse is a larger project; our [data and integration services](/services/data-and-integration) cover that separately.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Finance and Accounting Products, Solutions and Services',
      content: [
        '• **Finance automation products:** [AI finance and accounting](/products/ai-finance-accounting), [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation), [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software), [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software) and [AI financial automation](/products/ai-finance-accounting/ai-financial-automation).\n• **Solutions:** [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation), [reporting automation](/solutions/reporting-automation), [business process automation](/solutions/business-process-automation) and [AI workflow automation](/solutions/ai-workflow-automation).\n• **Services:** [AI workflow automation services](/services/ai-workflow-automation) for building the workflows, [AI reporting automation](/services/ai-reporting-automation), [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance, and [AI knowledge assistants](/services/ai-knowledge-assistants) for internal answers from your own procedures.\n• **Platforms:** [Zapier automation services](/platforms/zapier-automation-services), [Make automation services](/platforms/make-automation-services) and [n8n automation services](/platforms/n8n-automation-services) for self-hosted options.\n• **Other industries:** [AI automation for professional services](/industries/ai-automation-for-professional-services) and [AI automation for law firms](/industries/ai-automation-for-law-firms).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Accounting Firms and Finance Teams: FAQs',
      items: [
        {
          title: 'What is AI automation for accounting firms and finance teams?',
          description:
            'It is the use of AI, rules and integrations on the routine work of finance teams and accounting firms. AI reads documents and drafts; rules check numbers, matches and policies; integrations move approved data between systems; and authorised people approve, advise and sign off. Clickmasters builds it in the tools you already run.',
        },
        {
          title: 'What financial processes can AI automate?',
          description:
            'The preparation and coordination around them: supplier invoice intake and matching, approval routing, customer payment reminders, bank reconciliation matching, expense receipts and policy checks, close checklists, report refreshes and variance flags. For accounting firms: onboarding, document requests, suggested coding, review queues and client updates.',
        },
        {
          title: 'What is the difference between accounting automation and finance automation?',
          description:
            'Accounting automation usually means work on the books: coding, reconciliation, journals and the close. Finance automation is wider and includes payables, receivables, expenses, budgets and reporting. Accounting firms add a third layer: the client work around both, such as onboarding, document collection and review queues.',
        },
        {
          title: 'Can AI automate accounts payable?',
          description:
            'Much of it. Invoices can be collected, read, matched to suppliers and purchase orders, checked for duplicates and routed for approval, then posted once approved. Approving invoices, releasing payments and changing supplier bank details stay with people.',
        },
        {
          title: 'Can AI automate bank reconciliation?',
          description:
            'It can prepare it. Bank lines are matched to invoices, bills and payments, including partial payments, and unmatched lines get suggested categories. Uncertain matches go to a queue for a person, and someone with authority reviews and signs off the reconciliation.',
        },
        {
          title: 'Can AI automate month-end close?',
          description:
            'It can coordinate it: close checklists, owners, deadlines, reminders, missing-data alerts, supporting documents and recurring journals prepared for review. The accounting decisions inside the close, and the sign-off, stay with qualified people.',
        },
        {
          title: 'Can AI generate financial reports?',
          description:
            'It can gather the data, refresh reports and dashboards on a schedule, flag variances and draft commentary. Drafted commentary is a starting point; conclusions about what the numbers mean, and decisions based on them, stay with the finance team and management.',
        },
        {
          title: 'Can it integrate with QuickBooks and Xero?',
          description:
            'Yes, both have official APIs with OAuth 2.0 and webhooks, and apps on workflow platforms such as Zapier and Make. Each has usage limits and some restricted features, so the exact connection is confirmed during discovery.',
        },
        {
          title: 'Can automation work with our existing ERP?',
          description:
            'Usually, where the ERP offers an API or a connector. NetSuite, for example, has REST web services but no native webhooks, so change events need custom scripting. Systems without an API can sometimes be reached with RPA, which we treat as a last resort.',
        },
        {
          title: 'What should an accounting firm automate first?',
          description:
            'Usually the step where work waits most: for documents, signatures or a reviewer. For tax practices that is often intake and document requests. For bookkeeping practices it is monthly document collection and suggested coding. For general practices it is often recurring jobs and deadlines still tracked in a spreadsheet.',
        },
        {
          title: 'Can accounting firms automate client onboarding?',
          description:
            'Most of it: one intake form, identity document requests, engagement letters drafted from your templates and sent for e-signature, and the client record, portal and recurring jobs created once the letter is signed. Whether due diligence is complete and whether to take on the client stay with the firm.',
        },
        {
          title: 'Will AI replace accountants?',
          description:
            'No. Automation removes typing, chasing and waiting. Treatment of transactions, advice, review, approvals, client acceptance and sign-off stay with qualified people, who remain responsible for the work. In practice it moves staff time from admin to checking and advice.',
        },
        {
          title: 'Is AI automation secure for financial data?',
          description:
            'It can be built securely: role-based, least-privilege access, credentials owned by your organisation, agreed retention, audit logs and AI services on business terms that exclude training on your data. US tax preparers must also keep a written information security plan under the FTC Safeguards Rule.',
        },
        {
          title: 'Does Section 7216 affect automation?',
          description:
            'It can. Preparers generally need the taxpayer’s knowing and voluntary consent, in the form set by Revenue Procedure 2013-14, to use or disclose return information for other purposes, and consent before disclosure to a preparer outside the US. Your counsel confirms whether a new tool needs consent.',
        },
        {
          title: 'How accurate is AI at reading invoices and financial documents?',
          description:
            'It depends on the documents: clean digital invoices read more reliably than scans, photos or unusual layouts. So we do not quote a single accuracy figure. Every extracted value is checked before it is used: totals must add up, the supplier must match your records, and the invoice must not be a duplicate. Anything that fails a check or that the model is unsure about goes to a person. In testing we run your own documents through the workflow and measure how often reviewers have to correct it.',
        },
        {
          title: 'Is our clients\' financial data used to train AI models?',
          description:
            'It depends on the AI provider, the plan and the settings, and the terms for consumer chat apps and business API plans often differ. During discovery we check the current terms of each AI provider in the workflow, choose a plan and settings where your data is not used for training, and record that in the documentation. Only the fields a task needs are sent to the model.',
        },
        {
          title: 'How long does finance automation implementation take?',
          description:
            'It depends on how many processes and approval paths are involved, which systems need connecting, how quickly access is granted and whether AI steps are needed. Firms with a busy season usually build before it starts rather than during it. The timeline is set in your proposal after discovery, and workflows are switched on in stages, with closer human checks at first.',
        },
        {
          title: 'How much does finance automation implementation cost?',
          description:
            'It depends on your systems, how many processes and approval paths need agreeing, controls and data rules, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own software, API and AI usage costs directly.',
        },
        {
          title: 'Do you give tax, accounting or audit advice?',
          description:
            'No. We automate the work around your services or your finance function in your own tools. Tax positions, accounting treatment, audit judgements and advice stay with you and your advisers. Where rules such as data security or consent apply, your compliance lead or counsel confirms the position and we build to it.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Work Waits in Your Finance Function',
      subheading:
        'Book a free automation audit. We review your current finance or practice workflows, identify the repetitive steps, recommend what to automate first, assess your software and integrations, flag the security and approval points, and outline the workflow and what a first phase would involve. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
