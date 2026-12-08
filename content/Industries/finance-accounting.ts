// content/Industries/finance-accounting.ts
// Industry page: /industries/ai-automation-for-finance-accounting (route app/industries/[slug]/page.tsx, pillar template).
// Audience: accounting firms (CPA, bookkeeping, tax and audit practices) and the finance teams they serve, as an
// industry. Primary keyword: "AI automation for accounting firms", with "AI for accountants", "accounting firm
// automation", "accounting practice automation", "CPA firm automation", "bookkeeping firm automation", "tax practice
// automation" and "AI automation for finance and accounting firms".
// The finance-function software terms stay with /products/ai-finance-accounting and its children (finance
// automation, accounting automation, AP/AR, invoice processing, expense management, bookkeeping software, month-end
// close automation, "automation in accounting, finance and auditing"); invoice automation stays with
// /solutions/invoice-automation. This page is the practice view and links to them. See
// seo-content/finance-accounting-industry-seo/05.
// Scope rules (match the product hub's accuracy rules): automation is built in the firm's existing practice
// management, portal, accounting and document tools, in its own accounts; connections only "where each system offers
// an API or integration, confirmed during discovery". NOT Clickmasters features: sending or executing payments, bank
// feeds, tax filing, audit or compliance certification, tax or accounting advice, guaranteed error-free books.
// Suggested coding and journals are prepared for review, never posted without approval. AI supports accountants;
// it does not replace them.
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results, partner
// status or certifications. Laws, rules and platform facts are dated and sourced in file 06; re-check them.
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
    'AI automation for accounting firms: where work waits in a practice, what to automate first, and the data security and consent rules that shape it.',
  keywords:
    'ai automation for accounting firms, ai for accountants, accounting firm automation, accounting practice automation, cpa firm automation, bookkeeping firm automation, tax practice automation, ai automation for finance and accounting firms',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Automation for Accounting Firms: What to Automate First and What Stays With Accountants',
      subheading:
        'An accounting practice loses most of its hours between steps: waiting for documents, re-typing client details, chasing signatures and queuing for review. We help firms find where work waits, automate the repeatable steps in the tools they already run, and keep advice, judgements, sign-off and anything that moves money with qualified people.',
      stats: [
        { label: 'ONBOARD', value: 'Intake, ID checks and engagement letters moving' },
        { label: 'PREPARE', value: 'Documents chased, coding and matches drafted' },
        { label: 'THE LINE', value: 'No advice, sign-off or payments automated' },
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
      heading: 'AI Automation for Accounting Firms at a Glance',
      content: [
        '• **What it covers:** the repeatable work around each client and each job: intake, identity and anti-money-laundering checks, engagement letters, document requests, suggested coding and reconciliation matches, review queues, deadlines, client status updates and billing.\n• **Who it suits:** bookkeeping, tax, accounting and audit practices, and outsourced finance teams, where staff chase the same documents and re-type the same details for every client.\n• **What it never does:** give tax or accounting advice, decide whether a client passes due diligence, sign off accounts or returns, file with a tax authority, or send, approve or redirect a payment.\n• **What shapes it:** client confidentiality, the FTC Safeguards Rule and written information security plans for US tax preparers, the consent rules on using tax return information, IRS e-signature rules, UK money laundering rules, Making Tax Digital and GDPR.\n• **How it starts:** a free audit of where work waits in your firm, which systems hold the truth about each client and which steps need a qualified person.',
      ],
    },

    // ========== WHERE THE WORK PILES UP ==========
    {
      type: 'text',
      eyebrow: 'Where the work is',
      tone: 'paper',
      heading: 'Where Work Piles Up in an Accounting Firm',
      content: [
        'Accounting work is recurring and deadline-driven. The same client comes back every month, quarter or year, and every job follows a pattern the firm already knows. That makes most of the admin around it predictable, which is what automation needs. The work sits in two halves:',
        '• **Taking on a client.** An enquiry arrives. Someone checks the scope, collects identity documents, runs due diligence, drafts an engagement letter, chases the signature, sets up the portal and client record, and schedules the recurring jobs and deadlines. Each step touches a different system and most of the details are typed more than once.\n• **Doing the work.** Documents are requested and chased, often several times. Transactions are coded and accounts reconciled. Work goes to a reviewer, comes back with notes, and goes out for client approval and signature. Then the job is filed, invoiced and closed, while the client emails to ask where things are.',
        'Most of those steps repeat for every client and follow rules the firm already uses. The waiting between them is where the hours go and where clients notice. The judgements, such as whether a client is acceptable, how a transaction should be treated or whether a return is ready, are where automation should stop.',
      ],
      figure: fig(
        'firm-workload',
        'Where work piles up in an accounting firm. Taking on a client: the enquiry is logged once with its scope noted; identity and anti-money-laundering documents are collected and a person decides; the engagement letter is drafted and e-signed; the client portal, folders and client record are set up; and recurring jobs and deadlines are scheduled. Doing the work: documents are requested and chased; coding and reconciliation matches are drafted; a reviewer works from a queue with the context attached; the client approves and the firm files; and invoices and client queries are routed. Advice, judgements, sign-off and anything that moves money stay with people.',
        1269,
        'The two halves of a client relationship. Automation helps most where the same step repeats for every client.'
      ),
    },

    // ========== WHAT WE AUTOMATE ==========
    {
      type: 'features',
      eyebrow: 'What we automate',
      tone: 'secondary',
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

    // ========== BY FIRM TYPE ==========
    {
      type: 'grid',
      eyebrow: 'By firm type',
      tone: 'paper',
      heading: 'Accounting Firm Automation Examples by Firm Type',
      subheading:
        'What to automate depends on the services you sell and how your year runs. These are the patterns we see most often.',
      columns: ['Firm type', 'Where the time goes', 'Automate first', 'Keep with a person'],
      items: [
        {
          title: 'Bookkeeping practice',
          columns: [
            'Chasing receipts and statements, coding, month-end for many small clients',
            'Monthly document requests, suggested coding for review, a missing-items view per client',
            'Coding judgements, unusual items and what to tell the client',
          ],
        },
        {
          title: 'Tax practice',
          columns: [
            'Organisers, document chasing and status questions in a few busy months',
            'Intake and organisers through the portal, reminders, status updates, e-signature requests',
            'Tax positions, advice, review and the decision to file',
          ],
        },
        {
          title: 'General practice (small to mid-size)',
          columns: [
            'A mix of compliance work, with deadlines tracked by hand',
            'Recurring jobs and deadlines, onboarding, engagement letters, review queues',
            'Client acceptance, scope changes and every sign-off',
          ],
        },
        {
          title: 'Audit and assurance',
          columns: [
            'Request lists, evidence collection and following up on outstanding items',
            'Request lists sent and tracked by item, evidence filed to the right place, reminders',
            'Audit judgements, sampling decisions, evidence evaluation and the opinion',
          ],
        },
        {
          title: 'Outsourced finance and CFO services',
          columns: [
            'Client month-end close, management reporting, approvals across many entities',
            'Close checklists, approval routing, reporting packs from live data',
            'Commentary, advice, payment approvals and anything that moves money',
          ],
        },
        {
          title: 'Payroll bureau',
          columns: [
            'Collecting changes from clients every pay period, queries from employees',
            'Change forms and cut-off reminders, change logs, routine query routing',
            'Pay calculations sign-off, corrections and anything involving payments',
          ],
        },
        {
          title: 'In-house finance team',
          columns: [
            'Supplier invoices, expenses, reconciliations and reporting',
            'See our finance automation products, which cover the finance function directly',
            'Approvals, payments, judgements and the close sign-off',
          ],
        },
      ],
    },

    // ========== THE LINE ==========
    {
      type: 'text',
      eyebrow: 'The line',
      tone: 'ink',
      heading: 'What Automation Should Never Decide in an Accounting Firm',
      content: [
        'Accounting automation goes wrong when it drifts from preparing work to making professional judgements or moving money. The line is worth writing into every project:',
        '• **Advice and treatment.** Automation can suggest a category from past coding and flag an unusual item. How a transaction is treated, what a client should do and what goes in a return are decided by a qualified person.\n• **Client acceptance.** Automation can collect identity documents, run checks your tools support and assemble the file. Whether the firm takes on the client, and whether due diligence is complete, is a person\'s decision.\n• **Sign-off and filing.** Automation can move a job to review, attach the checklist and request the client\'s signature. Approving accounts, signing a return and submitting to a tax authority stay with the firm\'s authorised people.\n• **Payments and bank details.** Automation never sends, approves or redirects a payment. A request to change bank details, from a client or a supplier, always goes to a person to verify by phone on a number already on file.\n• **Posting to the books.** Suggested coding and journals wait for a reviewer. Nothing posts to a client\'s ledger without an agreed rule and an approval.',
        'Everything else, from logging an enquiry to reminding a client that their bank statements are still missing, is fair game. Most of the hours are there.',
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
        'For tax practices the answer is often intake and document requests, because volume arrives in a few months and the same questions repeat. For bookkeeping practices it is usually monthly document collection and suggested coding. For general practices it is often deadlines and recurring jobs, because they are still tracked in a spreadsheet. If the process behind the step is not agreed, such as every manager using a different checklist, we agree one first. Automating an inconsistent process just makes the inconsistency faster.',
      ],
      figure: fig(
        'first-automation',
        'Six signals for choosing what to automate first in an accounting firm. Staff emailing clients for the same missing items suggests portal requests from a standard list with reminders. New client details typed into several systems suggest one intake form feeding the client record. Uncategorised transactions piling up at month end suggest suggested coding approved by a reviewer. Deadlines tracked by hand in a spreadsheet suggest recurring jobs and reminders in your tools. Work waiting for a reviewer with no context suggests a review queue with checklists and notes. Daily emails asking where a return is suggest status updates from the job record.',
        1167
      ),
    },

    // ========== ONBOARDING AND DUE DILIGENCE ==========
    {
      type: 'text',
      eyebrow: 'Onboarding',
      tone: 'secondary',
      heading: 'Client Onboarding, Due Diligence and Engagement Letters',
      content: [
        'Onboarding is usually the first place a firm feels the difference, because it happens for every new client and touches every system:',
        '• **One intake.** A single form captures the client\'s details, entities, services and key dates, and creates the client record in your practice management tool. Nothing is typed twice.\n• **Due diligence.** In the UK, accountancy service providers must carry out customer due diligence under the Money Laundering Regulations 2017 and are supervised for it. Automation can request identity documents, run the checks your verification tool supports, record the results and assemble the risk assessment for a person to complete. The decision stays with the firm.\n• **Companies House identity checks.** Identity verification for UK company directors and people with significant control became a legal requirement from 18 November 2025. Accountants can register as Authorised Corporate Service Providers to verify clients\' identities for Companies House. Where a firm offers that service, automation can track who still needs verifying and send the reminders.\n• **Engagement letters.** Letters are drafted from your approved templates, with the services, fees and scope taken from the intake, then sent for e-signature. A manager reviews any letter that departs from the template before it goes out.\n• **Set-up.** Once the letter is signed, the portal, folders, recurring jobs and deadlines are created, and the first document request goes out.',
        'In the US, accountants are not generally covered by the Bank Secrecy Act\'s due diligence rules, and FinCEN\'s March 2025 interim final rule removed beneficial ownership reporting for US companies, leaving it for certain foreign companies. Firms still verify identities for their own risk management and for IRS e-signature, covered below.',
      ],
    },

    // ========== DOCUMENTS AND PREPARATION ==========
    {
      type: 'text',
      eyebrow: 'Documents and preparation',
      tone: 'paper',
      heading: 'Document Chasing, Suggested Coding and Review Queues',
      content: [
        'Once a client is on board, most of the waiting is for documents and for review. This is where AI helps most, and where it needs the firmest limits:',
        '• **Standard request lists.** Each service has an agreed list of what the client must provide. Requests go out through your portal from that list, reminders follow on a schedule, and the job shows what is still missing. Clients are never chased for something they were never asked for.\n• **Reading documents.** AI can read statements, invoices and receipts, extract the fields your team needs, and file each document to the right client and period. Anything it cannot read clearly goes to a person. Our [document automation](/solutions/document-automation) and [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software) pages cover this in more depth.\n• **Suggested coding.** Suggestions come from the client\'s past coding and your rules, with the reason shown. They wait for a reviewer, and items with no clear match are flagged rather than guessed. Posting rules, such as accepting suggestions above an agreed confidence for a trusted supplier, are agreed per client and spot-checked.\n• **Reconciliation preparation.** Matches between bank lines, invoices and payments are proposed, including partial and combined payments, with exceptions in a queue. A person clears the exceptions and signs off the reconciliation.\n• **Review queues.** Work arrives at the reviewer with the checklist, the open items, the prior period and the preparer\'s notes attached. Review notes go back to the preparer as tasks, not emails.',
        'Automation does not make the books error-free. It removes typing and waiting so the people who check the work spend their time checking it.',
      ],
    },

    // ========== DATA SECURITY AND CONSENT ==========
    {
      type: 'text',
      eyebrow: 'Data and confidentiality',
      tone: 'ink',
      heading: 'Client Data, Security Plans and Consent: The Rules That Shape the Build',
      content: [
        'Accounting firms hold some of the most sensitive data their clients have. Every automation adds a place that data goes, so the rules come first. What we design around, as of December 2026:',
        '• **US: the FTC Safeguards Rule.** Firms that prepare tax returns are financial institutions under the Safeguards Rule and must keep a written information security plan. The IRS publishes guidance in Publication 4557 and a plan template in Publication 5708. Since 13 May 2024, a breach involving unencrypted information of 500 or more people must be reported to the FTC within 30 days of discovery. Every tool an automation uses has to fit inside that plan.\n• **US: consent to use tax return information.** Under Section 7216 of the Internal Revenue Code and its regulations, preparers generally need the taxpayer\'s consent, in the form set by Revenue Procedure 2013-14, to use or disclose return information for purposes other than preparing the return, with extra conditions for disclosure outside the US. Before return data is sent to a new tool, especially one outside the US, the firm confirms whether consent is needed.\n• **US: IRS e-signature.** For remote electronic signatures on Forms 8879 and 8878, IRS Publication 1345 requires identity verification and records such as the signer\'s IP address. E-signature tools used for this must support those requirements.\n• **UK and EU: GDPR.** Client data is personal data. Each tool needs a lawful basis, a processing contract and a clear retention period, and only the fields a step needs are sent to it.\n• **AI tools.** Client data only goes to AI services under business terms that do not use it for training, with data retention settings checked, and only where the firm\'s security plan and professional body guidance allow it.',
        'Your firm\'s compliance lead or counsel confirms how these rules apply to you. We build to that decision and document which data goes where.',
      ],
    },

    // ========== DEADLINES AND MTD ==========
    {
      type: 'text',
      eyebrow: 'Deadlines and changes',
      tone: 'secondary',
      heading: 'Deadlines, Making Tax Digital and Payment Fraud',
      content: [
        'Three things shape the calendar and the risk around an accounting firm\'s automation:',
        '• **Deadlines.** Recurring jobs and due dates are created from each client\'s services and year end, kept in your practice management tool and escalated when a job is at risk. Automation reminds and escalates; it does not calculate statutory deadlines on its own. Due dates come from your tools and rules, and a person checks unusual cases.\n• **Making Tax Digital for Income Tax (UK).** Sole traders and landlords with qualifying income over £50,000 have had to keep digital records and send quarterly updates from 6 April 2026. The threshold falls to £30,000 from April 2027 and £20,000 from April 2028. That moves many clients from one return a year to quarterly work, which makes digital record collection and quarterly reminders worth automating. Submissions still go through MTD-compatible software, reviewed by the firm.\n• **Payment fraud.** The FBI\'s Internet Crime Complaint Center recorded about $2.77 billion in business email compromise losses in 2024. Accounting firms see these attacks from both sides: fake supplier bank changes for clients, and fake requests to the firm itself. Automation is set up so a changed bank detail always triggers a person\'s phone check, and no workflow can pay anyone.',
        'For larger clients, internal controls requirements such as the UK Corporate Governance Code\'s Provision 29 and SOX section 404 in the US also shape how approvals and audit trails are built. Our [business process automation](/solutions/business-process-automation) page covers those controls.',
      ],
    },

    // ========== TOOLS ==========
    {
      type: 'grid',
      eyebrow: 'Your systems',
      tone: 'paper',
      heading: 'Accounting Firm Automation Tools: What Each Is Good For',
      subheading:
        'We build on the tools you already run. Connections depend on what each system offers, confirmed during discovery. Billing bases as published by each vendor in December 2026.',
      columns: ['Tool', 'Good for', 'Watch out for'],
      items: [
        {
          title: 'Practice management (Karbon, Canopy, TaxDome)',
          columns: [
            'Client records, recurring jobs, deadlines, portals, e-signature and review workflows',
            'Priced per user or per client depending on vendor and plan; check what is included before adding tools',
          ],
        },
        {
          title: 'Accounting ledgers (QuickBooks Online, Xero, NetSuite)',
          columns: [
            'Client books, coding, reconciliations and reports',
            'API access has limits; Intuit\'s App Partner Program meters some QuickBooks Online API calls above a free allowance',
          ],
        },
        {
          title: 'Document capture (Dext, Hubdoc)',
          columns: [
            'Receipts, bills and statements read and published to the ledger',
            'Overlaps with portal uploads; decide one route in for each document type',
          ],
        },
        {
          title: 'Identity and AML checks',
          columns: [
            'Identity documents, verification results and risk records for due diligence',
            'Your supervisor\'s rules decide what counts; the decision stays with a person',
          ],
        },
        {
          title: 'Document storage and e-signature',
          columns: [
            'Engagement letters, signed returns and the client file',
            'IRS e-signature rules for Forms 8879 and 8878 need identity verification and audit records',
          ],
        },
        {
          title: 'Zapier, Make and n8n',
          columns: [
            'Joining tools that have no direct connection, alerts and internal workflows',
            'Each is another place client data passes through; check it against your security plan',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'secondary',
      heading: 'Example: A 15-Person Firm Getting Ready for Tax Season',
      content: [
        'An illustration, not a client case. A 15-person firm does bookkeeping for small businesses all year and individual and business returns in the spring. New clients are onboarded by email. Organisers go out as PDFs, documents arrive by email, portal and post, and a manager tracks what is missing in a spreadsheet. Reviewers learn a return is ready when someone tells them, and the front desk spends much of the season answering "where is my return?".',
        '• **Audit.** The firm had four different document checklists for the same service and no single list of open jobs.\n• **Agree the process.** One request list per service, one route in for documents (the portal) and one place for job status (the practice management tool).\n• **Onboarding.** An intake form creates the client record, sends the engagement letter for e-signature from the firm\'s template and, once signed, opens the portal and the year\'s jobs.\n• **Documents.** Requests go out from the agreed lists in the new year, with reminders on a schedule and a missing-items view for each client. Uploaded documents are read and filed to the right client and year, and unclear ones go to a person.\n• **Review.** When everything on the list has arrived, the job moves to preparation, then to the reviewer\'s queue with the checklist and prior year attached.\n• **Status.** Clients see where their return is in the portal and get a message when it is ready to sign. E-signature follows IRS identity rules.\n• **Data check.** Before launch, every tool is added to the firm\'s written information security plan, and the firm\'s counsel confirms the Section 7216 position for each one.\n• **Launch.** Onboarding and document requests go live before the season starts. Nothing new is switched on in the busiest weeks.',
        'Preparers still prepare, reviewers still review and partners still sign. What changes is that nobody keeps a spreadsheet of missing documents and the front desk stops answering the same question all spring.',
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Automate an Accounting Practice: Six Phases, Each With a Gate',
      content: [
        'Every project follows the same six phases. Each one ends with a gate you sign off before the next begins. Nothing contacts a real client or touches a real ledger until the data rules, wording and review steps are agreed, and timelines are set in the proposal.',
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
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Automation Mistakes Accounting Firms Make',
      content: [
        'Most problems we see in accounting firm automation come from three habits. Each is easy to avoid at the start and expensive to fix in the middle of a busy season.',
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
      heading: 'What Accounting Firm Automation Costs',
      content: [
        'We do not publish fixed prices, because one firm needs a single onboarding flow and another needs onboarding, document collection, review queues and reporting connected across several teams. Every proposal ties the fee to concrete deliverables: the audit, the design, the build, testing, launch and any support after launch.',
        'What moves the cost:',
        '• **Systems.** A practice management tool and ledgers with good APIs are simpler than desktop software, shared drives and email.\n• **Services and variation.** How many services, request lists and checklists need agreeing, and how much they differ between teams.\n• **Data rules.** Security plan updates, consent checks and where data may be stored add design work, especially across countries.\n• **AI steps.** Document reading, suggested coding and drafted replies add review steps, testing and model costs.\n• **Support after launch.** Monitoring and changes as rules, thresholds and tools change.',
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
        '• **You want tax, accounting or audit work done.** We automate the work around your service; we do not prepare returns, keep books, give advice or audit.\n• **You need a practice management or ledger system chosen or migrated.** We automate around the systems you run. Moving clients between platforms is specialist work.\n• **You want automation to pay suppliers or move client money.** Payments stay in your existing approved process. We automate the preparation and approval steps around them.\n• **You want filing or sign-off automated.** Submissions to tax authorities and sign-off stay with the firm\'s authorised people.\n• **You need a full data platform.** Building and running a data warehouse is a larger project; our [data and integration services](/services/data-and-integration) cover that separately.',
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Accounting and Finance Products, Solutions and Services',
      content: [
        '• **Finance automation products:** [AI finance and accounting](/products/ai-finance-accounting), [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation), [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software), [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software) and [AI financial automation](/products/ai-finance-accounting/ai-financial-automation).\n• **Solutions:** [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation), [reporting automation](/solutions/reporting-automation), [CRM automation](/solutions/crm-automation) and [appointment booking automation](/solutions/appointment-booking-automation).\n• **Platforms:** [Zapier automation services](/platforms/zapier-automation-services), [Make automation services](/platforms/make-automation-services) and [n8n automation services](/platforms/n8n-automation-services) for self-hosted options.\n• **Other industries:** [AI automation for professional services](/industries/ai-automation-for-professional-services) and [AI automation for law firms](/industries/ai-automation-for-law-firms).\n• **Planning:** [AI strategy and advisory](/services/ai-strategy-advisory) for AI policy and governance, and [AI knowledge assistants](/services/ai-knowledge-assistants) for internal answers from your own procedures.',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Automation for Accounting Firms FAQs',
      items: [
        {
          title: 'What is AI automation for accounting firms?',
          description:
            'It is the use of rules and AI to handle the repeatable work around each client and job: intake, identity checks, engagement letters, document requests, suggested coding and reconciliation matches, review queues, deadlines, status updates and billing. Rules do the exact work, AI reads and drafts, and qualified people give advice, make judgements and sign off.',
        },
        {
          title: 'What should an accounting firm automate first?',
          description:
            'Usually the step where work waits most: for documents, signatures or a reviewer. For tax practices that is often intake and document requests. For bookkeeping practices it is monthly document collection and suggested coding. For general practices it is often recurring jobs and deadlines still tracked in a spreadsheet.',
        },
        {
          title: 'Will AI replace accountants?',
          description:
            'No. Automation removes typing, chasing and waiting. Treatment of transactions, advice, review, client acceptance and sign-off stay with qualified people, and the firm remains responsible for the work. In practice it moves staff time from admin to the checking and advice clients pay for.',
        },
        {
          title: 'Can AI code transactions for our clients?',
          description:
            'It can suggest coding from the client\'s history and your rules, show the reason and flag items with no clear match. Suggestions wait for a reviewer before posting. Some firms agree rules to accept suggestions for trusted, repeating items, with spot checks. It does not make the books error-free.',
        },
        {
          title: 'Do US tax preparers need a written information security plan?',
          description:
            'Yes. Firms that prepare tax returns are covered by the FTC Safeguards Rule and must keep a written information security plan. The IRS publishes guidance in Publication 4557 and a template in Publication 5708. Since 13 May 2024, breaches involving unencrypted data of 500 or more people must be reported to the FTC within 30 days of discovery.',
        },
        {
          title: 'Does Section 7216 affect automation?',
          description:
            'It can. Preparers generally need the taxpayer\'s consent, in the form set by Revenue Procedure 2013-14, to use or disclose return information for purposes other than preparing the return, with extra conditions for disclosure outside the US. Before return data goes to a new tool, your counsel confirms whether consent is needed.',
        },
        {
          title: 'Can clients e-sign returns through an automated flow?',
          description:
            'Yes, if the e-signature tool meets IRS rules. For remote signatures on Forms 8879 and 8878, IRS Publication 1345 requires identity verification and records such as the signer\'s IP address. Automation sends the signature request when the return is approved and files the signed form; the firm still decides when a return is ready.',
        },
        {
          title: 'How does Making Tax Digital change the workload?',
          description:
            'From 6 April 2026, UK sole traders and landlords with qualifying income over £50,000 must keep digital records and send quarterly updates. The threshold falls to £30,000 from April 2027 and £20,000 from April 2028. That turns yearly work into quarterly work, so digital record collection and quarterly reminders become worth automating.',
        },
        {
          title: 'Can you automate client due diligence?',
          description:
            'Partly. Automation can request identity documents, run the checks your verification tool supports, record results and assemble the risk assessment. Whether due diligence is complete and whether the firm takes on the client stays with a person, under the rules of your supervisor.',
        },
        {
          title: 'Which tools do you work with?',
          description:
            'Usually the ones you already run: practice management tools such as Karbon, Canopy and TaxDome, ledgers such as QuickBooks Online, Xero and NetSuite, document capture such as Dext and Hubdoc, your e-signature and storage tools, and Zapier, Make or n8n to join tools without a direct connection. Connections depend on what each system offers, confirmed during discovery.',
        },
        {
          title: 'How much does accounting firm automation cost?',
          description:
            'It depends on your systems, how many services and checklists need agreeing, data rules, any AI steps and the support you want after launch. We do not publish fixed prices; the free automation audit ends with a scoped proposal if there is a fit. You pay your own software, API and AI usage costs directly.',
        },
        {
          title: 'Do you give tax or accounting advice?',
          description:
            'No. We automate the work around your services in your own tools. Tax positions, accounting treatment, audit judgements and advice to clients stay with your firm. Where rules such as data security or consent apply, your compliance lead or counsel confirms the position and we build to it.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Find Where Work Waits in Your Firm',
      subheading:
        'Book a free automation audit. We look at onboarding, document collection, preparation, review and client queries, then tell you what to automate first, what to agree before automating, which data rules to check and what it will cost to run. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
