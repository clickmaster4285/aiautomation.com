// content/products/ai-finance-accounting.ts
// Copy + SEO for /products/ai-finance-accounting (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Category overview of finance and accounting automation for an in-house finance function: the three
//   layers of software (the accounting system's own automation and AI, add-on apps, custom workflows between
//   them), controls, AI accuracy with numbers, the rules that shape a build, and which child page fits.
//   Accounting firms as a market belong to /industries/ai-automation-for-finance-accounting.
// - Capabilities stated are the ones on the site: AI and OCR extraction of invoices, receipts and forms;
//   validation against purchase orders and expected values; approval routing; reminders and AP/AR status;
//   suggested coding; reconciliation matching with exceptions to a person; recurring reports; syncing CRM,
//   billing and accounting data; spreadsheet workflows; review at every costly step.
// - NOT Clickmasters work: sending or releasing payments, changing supplier bank details, tax filing,
//   audit or assurance, credit decisions about people, selecting or implementing an ERP or accounting
//   system, guaranteed error-free books. Never say AI replaces accountants, bookkeepers or staff.
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party facts
//   (vendor AI features and billing basis, fraud figures, laws and dates) are dated and sourced in
//   content/seo-content/products-ai-finance-accounting-seo/06. Vendor billing is stated as basis only, never price.
// - Connections are phrased as "where they offer access; confirmed in the audit".
//
// Keyword ownership (content/seo-content/products-ai-finance-accounting-seo/05): this page owns "AI finance and
// accounting automation", "finance and accounting automation", "AI for finance teams", "AI in finance and
// accounting", "accounting automation software (types / how to choose)" and "finance automation". The
// children own AP / invoice processing, expenses, accounting automation (coding, reconciliation, close),
// bookkeeping and financial automation (AR, reporting, system sync). "Invoice automation" belongs to
// /solutions/invoice-automation; accounting-firm terms to the finance industry page.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks` and was checked against a production build.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_FINANCE_ACCOUNTING_PATH = '/products/ai-finance-accounting';

export const aiFinanceAccountingSeo: HubSeo = {
  name: 'AI Finance & Accounting',
  path: AI_FINANCE_ACCOUNTING_PATH,
  title: 'AI Finance and Accounting Automation | Clickmasters',
  description:
    'AI finance and accounting automation built around your accounting system: what it already does, where AI reads, which controls stay, and where to start.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Finance & Accounting', path: AI_FINANCE_ACCOUNTING_PATH },
  ],
};

export const aiFinanceAccountingKeywords = [
  'AI finance and accounting automation',
  'finance and accounting automation',
  'AI for finance teams',
  'AI in finance and accounting',
  'finance automation',
  'accounting automation software',
  'types of accounting automation software',
  'built-in AI in accounting software',
  'finance automation controls',
  'what finance tasks can AI automate',
];

// Contextual internal links used in the copy below (all verified to resolve, 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for accounting firms', href: '/industries/ai-automation-for-finance-accounting', section: 'What Is AI Finance and Accounting Automation?' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'What Is AI Finance and Accounting Automation?' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'What Finance Automation Can Handle' },
  { anchor: 'AI expense management software', href: '/products/ai-finance-accounting/ai-expense-management-software', section: 'What Finance Automation Can Handle' },
  { anchor: 'AI accounting automation', href: '/products/ai-finance-accounting/ai-accounting-automation', section: 'Where AI Helps Finance and Where People Decide' },
  { anchor: 'AI bookkeeping software', href: '/products/ai-finance-accounting/ai-bookkeeping-software', section: 'Three Layers of Finance Automation Software' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Layers of Finance Automation Software' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Layers of Finance Automation Software' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Layers of Finance Automation Software' },
  { anchor: 'n8n, Zapier and Make compared', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Layers of Finance Automation Software' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'Built-In AI in Accounting Software' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'Controls' },
  { anchor: 'vendor bank account change verification', href: '/blog/vendor-bank-account-change-verification-automation', section: 'Controls' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'Numbers, AI and Accuracy' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Numbers, AI and Accuracy' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'The Rules That Shape Finance Automation' },
  { anchor: 'AI financial automation', href: '/products/ai-finance-accounting/ai-financial-automation', section: 'Worked Example' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Worked Example' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'Worked Example' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Finance Systems We Connect' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Finance Systems We Connect' },
] as const;

export const aiFinanceAccounting: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Finance & Accounting',
    heading: 'AI Finance and Accounting Automation, With the Controls Kept',
    accentWords: 3,
    subheading:
      'Clickmasters builds finance automation around the accounting system you already run. We switch on what it can already do, add AI where documents and emails need reading, connect the gaps between your tools, and keep approvals, payments and the close with your team.',
    primaryCta: { text: 'Book a Free Finance Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-finance-accounting/og.webp',
    imageAlt:
      'AI finance and accounting automation by Clickmasters: built around your accounting system, with AI reading documents and people approving anything that touches money',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Invoice capture', 'Expense routing', 'Suggested coding', 'Reconciliation matching', 'AP and AR tracking', 'Recurring finance reports'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is AI Finance and Accounting Automation?',
    paragraphs: [
      'AI finance and accounting automation is software doing the repeatable work between a source document and a finished number. A supplier invoice arrives as a PDF in the accounts inbox, an employee forwards a receipt, a customer pays through Stripe. Instead of someone opening, reading and retyping each one, a workflow captures the details, checks them against your rules, sends them for approval and records them in the right place. Fixed rules handle the exact parts, such as routing every invoice over a set amount to the finance director. AI handles the parts rules cannot, such as reading an invoice layout it has never seen or suggesting the account for a vague receipt.',
      'This page is the overview for an in-house finance function, from a small business where the owner keeps the books to a finance team in a growing company. It covers the three layers of finance software and which to use first, the AI now built into accounting systems, the controls that must stay in place, how to keep AI accurate with numbers, the rules that shape a build and which of the five pages below fits your problem. If you run an accounting practice, our page on [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting) is written for you. If supplier invoices are the whole problem, start with [invoice automation](/solutions/invoice-automation).',
      'We are an automation agency, not a finance software vendor. We do not sell an accounting package or ask you to change one. We build inside the tools you already pay for, and the workflows, accounts and documentation are yours.',
    ],
    problems: [
      'Invoices and receipts are keyed into the accounting system by hand, one at a time.',
      'Approvals sit in someone’s inbox while suppliers ask when they will be paid.',
      'Reconciliation means scrolling two lists side by side looking for matches.',
      'The accounting system’s own automation and AI features were never switched on.',
      'A supplier’s “new bank details” email could be paid without anyone calling to check.',
    ],
  },

  explainer: {
    eyebrow: 'Where the Time Goes',
    heading: 'Why Finance Teams Spend So Much Time Moving Data',
    paragraphs: [
      'Most finance teams are not short of skill. They are short of time, because much of the week goes on work that feeds the numbers rather than explains them: opening attachments, copying invoice totals, chasing a manager for a signature, matching a payment to the invoice it settles, and rebuilding last month’s report with this month’s figures. Ardent Partners’ State of ePayables 2025 research, drawn from 204 accounts payable professionals and their organisations, put the average cost of processing one supplier invoice at $9.84 and the average cycle at 8.2 days, with 18.4 percent of invoices raising an exception.',
      'That work is also where errors and fraud get in. A transposed digit, a receipt coded to the wrong account, a payment matched to the wrong customer or a fake bank-detail change from a supplier’s hacked mailbox. Each is small at entry and expensive later. And when volume grows, the manual load grows with it, so the team hires for data handling rather than analysis.',
    ],
    points: [
      { title: 'Manual Entry', description: 'Totals, dates, tax amounts and supplier details are retyped from documents into the ledger.' },
      { title: 'Approval Chasing', description: 'Invoices and expenses wait for sign-off, with reminders sent by hand or not at all.' },
      { title: 'Side-by-Side Matching', description: 'Payments, invoices and statements are reconciled by eye, line by line.' },
      { title: 'Late Surprises', description: 'Missing receipts and miscoded items surface during the close, when they are hardest to fix.' },
      { title: 'Disconnected Systems', description: 'CRM, billing, payment and accounting tools each hold part of the picture and drift apart.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What Finance Automation Can Handle',
    intro:
      'Every build is configured around your chart of accounts, approval limits and policies, and most projects combine several of the pieces below. Supplier invoices from inbox to posted bill are covered in depth on the [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page, and receipts and claims on the [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software) page.',
    items: [
      { title: 'Document Capture', description: 'Invoices, receipts and forms are collected from shared inboxes, upload folders and web forms in one place.' },
      { title: 'AI and OCR Extraction', description: 'Supplier, date, totals, tax and line items are read from PDFs, scans and photos across different layouts.' },
      { title: 'Validation Checks', description: 'Extracted values are checked against purchase orders, supplier records and simple arithmetic before anything moves on.' },
      { title: 'Approval Routing', description: 'Items go to the right approver by amount, department or supplier, with reminders when they stall.' },
      { title: 'Suggested Coding', description: 'Expenses and transactions get a suggested account, tax code or category for a person to confirm.' },
      { title: 'Reconciliation Matching', description: 'Payments are matched against invoices and statements, with mismatches flagged to a person.' },
      { title: 'AP and AR Tracking', description: 'Invoice statuses are tracked, and payment reminders go to customers on the schedule you set.' },
      { title: 'Recurring Reports', description: 'Weekly and monthly finance reports are built from live data instead of fresh exports each time.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How a Finance Workflow Runs From Document to Ledger',
    intro:
      'Whether the input is a supplier invoice, an employee receipt or a customer payment, a well-built finance automation follows the same controlled path.',
    steps: [
      { title: 'Capture', description: 'A document or transaction arrives through an inbox, upload folder, form or connected system, and the workflow picks it up.' },
      { title: 'Read', description: 'AI and OCR extraction pull the key fields out of the document, whatever its layout, and keep the original file attached.' },
      { title: 'Check', description: 'Rules compare the values with purchase orders, supplier records, tax rates and the document’s own totals. Anything odd is flagged.' },
      { title: 'Approve', description: 'The item goes to the right person under your limits. Nothing that affects money moves on without a named approver.' },
      { title: 'Record', description: 'Once approved, the entry is created in the accounting system or spreadsheet where access allows, with the source document linked.' },
      { title: 'Track and Report', description: 'Statuses stay visible, exceptions wait in a review queue, and the figures feed your recurring reports.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Finance Teams and Business Owners Gain',
    intro:
      'The gain depends on where you sit. Finance teams get time back from data handling; owners get earlier, clearer answers about the business.',
    items: [
      { title: 'Less Retyping', description: 'Invoice and receipt details are captured once and reused, so staff check data instead of entering it.' },
      { title: 'Problems Caught at Entry', description: 'Checks run as documents arrive, so mismatches are handled the same week rather than at month-end.' },
      { title: 'Visible Approvals', description: 'Approvers get the request with the document attached, and everyone can see what is still waiting.' },
      { title: 'A Calmer Close', description: 'With items captured, coded and matched through the month, the close starts from a cleaner position.' },
      { title: 'Stronger Controls', description: 'Approval limits, separation of duties and bank-detail checks are built into the workflow instead of remembered.' },
      { title: 'Growth Without Matching Admin', description: 'More invoices and transactions are absorbed by the workflow rather than by extra manual hours.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Accuracy, Controls and Oversight',
    heading: 'Where AI Helps Finance and Where People Decide',
    paragraphs: [
      'In finance, the question is not whether AI can read an invoice. It usually can. The question is what happens when it reads one wrongly, or when a figure looks right but should not be paid. So every workflow we build pairs AI with fixed checks, approval steps and a review queue, and a person sees anything uncertain, unusual or costly before it reaches the books. AI prepares the work: it reads, suggests and drafts. Rules do the arithmetic. People decide.',
      'The same split applies to coding and reconciliation, where AI suggests an account or a match and a person accepts or corrects it. That work is the subject of our [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation) page. Where data is sensitive, workflows can be designed to keep it inside your own environment.',
    ],
    aiDoes: [
      'Reads invoices, receipts and forms across layouts',
      'Suggests accounts, tax codes and categories',
      'Proposes matches between payments and invoices',
      'Flags duplicates, mismatches and missing fields',
      'Drafts payment reminders and report commentary',
      'Summarizes what is waiting for review',
    ],
    peopleDo: [
      'Set approval limits, policies and coding rules',
      'Approve invoices, expenses and every payment',
      'Verify any change to a supplier’s bank details',
      'Resolve exceptions and unmatched items',
      'Review and sign off the period close',
    ],
  },

  spotlight: {
    eyebrow: 'Accounting Automation Software',
    heading: 'Three Layers of Finance Automation Software, and Which to Use First',
    paragraphs: [
      'Accounting automation software is not one product. It comes in three layers, and the cheapest automation is usually in the first. Layer one is your accounting system itself: bank rules that code recurring transactions, repeating invoices, automatic payment reminders, bill approval, document capture and, increasingly, built-in AI. Many businesses use only part of what they already pay for. Getting those features set up properly, with the chart of accounts and rules cleaned first, is the starting point for most small businesses and the core of our [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software) work.',
      'Layer two is specialist apps that plug into the ledger: receipt and invoice capture tools, accounts payable platforms such as Bill.com, expense apps and payment platforms such as Stripe. They are worth it when volume or control needs outgrow the ledger’s own features. Layer three is custom workflows between all of them, built on an integration platform such as [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) or [Zapier](/platforms/zapier-automation-services), or in Power Automate if you run Microsoft 365. This is where AI reads the documents that the apps cannot, where data moves between CRM, billing and ledger, and where approval routes match your own limits. Our article with [n8n, Zapier and Make compared](/blog/n8n-vs-zapier-vs-make) covers how those three differ.',
      'We choose layer by layer. Use what the ledger already does first. Add an app when it solves a specific problem at your volume. Build workflows for the gaps between tools and for anything specific to how your business works.',
    ],
    points: [
      { title: 'Layer 1: The Ledger', description: 'Bank rules, repeating invoices, reminders, bill approval, capture and built-in AI in the system you already pay for.' },
      { title: 'Layer 2: Add-On Apps', description: 'Capture, accounts payable, expense and payment tools, added when volume or controls justify the subscription.' },
      { title: 'Layer 3: Workflows', description: 'Custom flows between tools, with AI reading steps, your approval limits and checks before anything is posted.' },
      { title: 'The Order', description: 'Switch on what you own, add an app for a named problem, then build workflows for the gaps.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Built-In AI',
      heading: 'Built-In AI in Accounting Software, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'Gartner’s November 2025 survey found 59 percent of finance leaders using AI in their finance function, and much of that AI now arrives inside the accounting system itself. As of December 2026, QuickBooks Online includes AI in its plans, with more of it on higher tiers: in the US, Essentials adds Accounting AI and Payments AI, Plus adds Customer AI and anomaly detection, and Advanced adds Finance AI. Intuit limits chat prompts, and the tiers differ by country. Xero’s JAX answers questions about your live figures and drafts invoices and quotes, and Xero says there is currently no additional charge for it; in the UK, Hubdoc document capture is included in most Xero plans. NetSuite lists Bill Capture, a transaction matching assistant and close-management features, some only for eligible accounts and some needing paid add-ons.',
        'Microsoft Dynamics 365 Business Central shows how metered AI works. Its Payables Agent reads PDF invoices from a monitored mailbox, matches the vendor, suggests accounts and purchase order matches and creates draft purchase invoices; it does not post them. It is billed per use in Copilot Credits, counted per invoice plus per line, from prepaid capacity or pay-as-you-go, and it stops when capacity runs out. BILL launched AI agents in October 2025 for collecting W-9 forms and coding transactions. The pattern is the same everywhere: built-in AI works inside one system, under that vendor’s limits and billing. We switch on what fits, set it to draft rather than post where that option exists, and build workflows only for what it cannot reach. Our [AI agents for business](/products/ai-agents-platforms) pages cover agents more broadly.',
      ],
      points: [
        { title: 'QuickBooks Online', description: 'AI included in plans, more on higher tiers; chat prompts limited; tiers vary by country.' },
        { title: 'Xero', description: 'JAX answers questions and drafts invoices, at no additional charge for now; Hubdoc in most UK plans.' },
        { title: 'NetSuite', description: 'Bill Capture, matching and close features; some for eligible accounts or paid add-ons only.' },
        { title: 'Business Central', description: 'Payables Agent drafts purchase invoices, billed per invoice and line in Copilot Credits.' },
        { title: 'BILL', description: 'AI agents for W-9 collection and transaction coding since October 2025.' },
      ],
    },
    {
      eyebrow: 'Controls',
      heading: 'Controls: Approval Limits, Separate Duties and Bank Details',
      accentWords: 5,
      paragraphs: [
        'Automation should make finance controls stronger, not quietly remove them. Three matter most. Approval limits decide who can approve what, by amount and by type, and the workflow enforces them instead of relying on memory. Separation of duties means the person who sets up a supplier or enters a bill is not the person who approves it, and the person who approves it is not the person who releases the payment. And every step leaves a record: who submitted, who approved, when, and with which document attached. For larger companies with audit requirements over purchase-to-pay, our [business process automation](/solutions/business-process-automation) page covers that process in more depth.',
        'The control that matters most today is on supplier bank details. Business email compromise, where a fraudster sends a convincing “please update our bank details” message from a hacked or look-alike mailbox, is one of the costliest frauds reported to the FBI: its Internet Crime Complaint Center recorded 24,768 complaints and just over $3 billion in losses in 2025. In the AFP’s 2026 Payments Fraud and Control Survey, 74 percent of organisations said they were affected by business email compromise in 2025. Deepfakes have raised the stakes: in January 2024 an employee of the engineering firm Arup in Hong Kong was persuaded on a video call with faked colleagues to make transfers of HK$200 million, about US$25 million; Arup confirmed in May 2024 that fake voices and images were used. The FBI advises confirming payment-change requests through a separate channel, such as calling the business on a known number rather than one given in the email. So our workflows never change bank details or release payments. A bank-detail change is held, flagged and only accepted after a person confirms it by calling the supplier on a number already on file. Our guide to [vendor bank account change verification](/blog/vendor-bank-account-change-verification-automation) sets out each step, from the held request to the first payment.',
      ],
      points: [
        { title: 'Approval Limits', description: 'Who can approve what, by amount and type, enforced by the workflow and logged.' },
        { title: 'Separate Duties', description: 'Supplier set-up, bill entry, approval and payment release sit with different people.' },
        { title: 'Bank-Detail Changes', description: 'Held and flagged, then confirmed by a call to a known number before anyone accepts them.' },
        { title: 'Payments Stay Manual', description: 'Payment runs are released by your team in your bank or payment tool, never by the automation.' },
        { title: 'Full Audit Trail', description: 'Every capture, check, approval and change is recorded with the source document attached.' },
      ],
    },
    {
      eyebrow: 'Numbers, AI and Accuracy',
      heading: 'How to Keep AI Accurate With Numbers',
      accentWords: 3,
      paragraphs: [
        'Language models are very good at reading. They are not calculators, and they can return a confident answer that is wrong. In finance, that means AI should read and suggest, while fixed rules check. After a document is read, the workflow confirms that the line items add up to the subtotal, that tax at the stated rate matches the tax amount, that the supplier exists in your records, that the invoice number has not been seen before and that the total is within tolerance of the purchase order. If any check fails, or the AI marks a field as uncertain, the document goes to a person with the problem highlighted. The same reading and checking techniques are used beyond finance in our [AI document and data intelligence](/products/ai-document-data-intelligence) range.',
        'Two more habits keep accuracy honest. First, measure it: during testing we run your real past documents through the workflow and compare the output with what your team actually posted, and after launch a sample of approved items is reviewed each month. Second, avoid reading at all where possible. A structured e-invoice already contains its data as fields, so no extraction is needed, and outgoing documents such as statements and remittances are better generated from templates with [document automation](/solutions/document-automation) than written by AI.',
      ],
      points: [
        { title: 'Arithmetic Checks', description: 'Lines add up to the subtotal, tax matches the rate and the total matches what was read.' },
        { title: 'Record Checks', description: 'Supplier, purchase order, invoice number and amount are compared with what you already hold.' },
        { title: 'Uncertain Means Review', description: 'Low-confidence fields and failed checks send the document to a person, highlighted.' },
        { title: 'Measured on Your Documents', description: 'Tested against past items your team posted, then sampled monthly after launch.' },
        { title: 'Structured Data First', description: 'E-invoices and system exports are used as data, with no AI reading needed.' },
      ],
    },
    {
      eyebrow: 'The Rules',
      heading: 'The Rules That Shape Finance Automation, as of December 2026',
      accentWords: 4,
      paragraphs: [
        'Several rules affect how a finance automation is built. Records must be kept: HMRC asks UK businesses to keep VAT records for at least six years, and the IRS says three years in most cases, longer in some, such as seven years for a bad-debt deduction. So every automated entry keeps its source document attached and stored where you can retrieve it. Invoices are going digital: structured B2B e-invoicing has been required in Belgium since 1 January 2026 and Poland’s KSeF system became mandatory in stages from February 2026, France requires all businesses to be able to receive e-invoices since 1 September 2026, Germany’s issuing duty starts on 1 January 2027 for larger businesses, and the UK has announced that VAT invoices must be issued as e-invoices from April 2029. In the UK, Making Tax Digital for Income Tax has applied since 6 April 2026 to sole traders and landlords whose qualifying income was over £50,000 in the 2024 to 2025 tax year.',
        'Personal data rules apply too: expense claims, payroll files and customer payment records contain personal data, so access, storage location and retention are agreed before a build. In the EU, the AI Act classes AI used to assess people’s creditworthiness or set their credit score as high-risk. We do not build credit decisions about people; the AI in our finance workflows reads and suggests, and people decide. If your business needs a written policy on how staff may use AI with financial data, our [AI strategy and advisory](/services/ai-strategy-advisory) work covers it. None of this is legal or tax advice, and your accountant or adviser should confirm what applies to you.',
      ],
      points: [
        { title: 'Record Keeping', description: 'Source documents attached to every entry and kept for the period your tax authority sets.' },
        { title: 'E-Invoicing', description: 'Mandates in Belgium, Poland and France now, Germany from 2027 and the UK announced for 2029.' },
        { title: 'Making Tax Digital', description: 'UK Income Tax records kept digitally from April 2026 for qualifying income over £50,000.' },
        { title: 'Personal Data', description: 'Access, storage location and retention agreed for expense, payroll and customer payment data.' },
        { title: 'No Credit Decisions', description: 'AI that scores people’s creditworthiness is high-risk under the EU AI Act; we do not build it.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: A Distributor’s Finance Team on Xero',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 45-person wholesale distributor runs Xero for its accounts, Stripe for online trade orders, HubSpot for sales and a stock system for purchase orders. Two people do the finance work. Around 600 supplier invoices arrive each month in a shared inbox, customers pay by bank transfer and card, and the monthly management pack takes three days of spreadsheet work. The owner has also received two fake “new bank details” emails in a year.',
        'Layer one comes first: bank rules are set up for recurring transactions, Xero’s automatic invoice reminders are switched on, and the chart of accounts is tidied with the company’s accountant. Then one workflow handles supplier invoices: it reads each PDF from the inbox, checks the arithmetic, matches it against the purchase order in the stock system, routes it by amount to the right approver and creates a draft bill in Xero with the PDF attached. Anything that fails a check goes to a review list. A second workflow connects sales and billing, so a won deal in HubSpot creates the customer and invoice details once, an approach our [CRM automation](/solutions/crm-automation) page explains, and the receivables follow-up described on our [AI financial automation](/products/ai-finance-accounting/ai-financial-automation) page takes over from there. The management pack is rebuilt from live data with [reporting automation](/solutions/reporting-automation), with AI drafting the commentary for the finance lead to edit.',
        'Payments stay with the team: the payment run is released in the bank with two approvers, and any supplier bank-detail change is held until someone calls the supplier on the number already on file. The workflows run under a service account, and each has an owner and a usage limit.',
      ],
      points: [
        { title: 'Starting Point', description: 'Hundreds of invoices keyed by hand, a three-day management pack and fake bank-detail emails.' },
        { title: 'Layer by Layer', description: 'Xero features set up first, then two workflows for supplier invoices and the CRM-to-billing link.' },
        { title: 'Where AI Fits', description: 'Reading supplier invoices and drafting report commentary, both checked by a person.' },
        { title: 'What Stays Human', description: 'Approvals, every payment, bank-detail changes, exceptions and the month-end sign-off.' },
      ],
    },
    {
      eyebrow: 'Which Page Fits',
      heading: 'Match Your Finance Problem to the Right Page',
      accentWords: 3,
      paragraphs: [
        'The five pages in this range are split by problem. If you know where the time goes, start with the page that matches it. If the pain is spread across the finance function, start with financial automation, which covers how data moves between systems.',
        'Most businesses end up using more than one. A common order is supplier invoices or expenses first, because the volume is visible, followed by coding, reconciliation and reporting once the data is flowing cleanly.',
      ],
      points: [
        { title: '“We type invoices in by hand”', description: 'AI Invoice Processing Software: supplier invoice intake, extraction, purchase order matching, approvals and posting.' },
        { title: '“Receipts and expense claims are chaos”', description: 'AI Expense Management Software: receipt capture, categorization, policy flags and manager approval.' },
        { title: '“Coding and reconciliation take days”', description: 'AI Accounting Automation: suggested coding, reconciliation matching, journal preparation and the close.' },
        { title: '“Our records are never complete”', description: 'AI Bookkeeping Software: day-to-day recording, organized documents and books ready for the accountant.' },
        { title: '“Finance data lives in five systems”', description: 'AI Financial Automation: data flow across CRM, billing and accounting, receivables follow-up and reporting.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Finance Automation Is Not the Right Project',
      accentWords: 4,
      paragraphs: [
        'Some situations need something else first. If the chart of accounts is a mess or nobody agrees how a process should run, automation will copy the mess faster; tidy the ledger and agree the process with your accountant first. If your accounting system no longer fits the business, choosing and implementing a new one is the decision to make, and we do not select or implement accounting systems or ERPs. If you process a handful of invoices a month, the ledger’s own features are usually enough.',
        'We also do not release payments, change supplier bank details, file tax returns, perform audits or give accounting, tax or legal advice. Where the audit turns up a need for any of these, we say so and suggest the right kind of help.',
      ],
      points: [
        { title: 'Untidy Ledger', description: 'Clean the chart of accounts and agree the process before automating any of it.' },
        { title: 'Wrong Core System', description: 'Choosing or replacing an accounting system or ERP comes first and is not our work.' },
        { title: 'Very Low Volume', description: 'A few documents a month rarely justify a custom build; the ledger’s features do the job.' },
        { title: 'Outside Our Scope', description: 'Releasing payments, tax filing, audit, and accounting, tax or legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Helps',
    heading: 'Who Uses AI for Finance Teams and Accounting Work',
    items: [
      { title: 'Small Businesses', description: 'Owners and office managers who keep the books alongside everything else and want the admin to shrink.' },
      { title: 'Growing Companies', description: 'Businesses whose invoice and transaction volume is rising faster than the finance team.' },
      { title: 'In-House Finance Teams', description: 'Controllers and finance managers who want payables, expenses and reconciliation to run with fewer manual steps.' },
      { title: 'Operations-Led Businesses', description: 'Distributors, manufacturers and contractors where purchase orders and supplier invoices cross between operations and finance.' },
      { title: 'Subscription and Service Firms', description: 'Businesses whose CRM, billing and accounting records need to stay in step every month.' },
      { title: 'Multi-Entity Groups', description: 'Groups with several companies or currencies, where the same documents and reports are handled more than once.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Finance Systems We Connect',
    paragraphs: [
      'We connect to accounting, billing and payment tools such as QuickBooks, Xero, NetSuite, Microsoft Dynamics 365 Business Central, Bill.com and Stripe where they offer access, along with the spreadsheets most finance teams still rely on. Some vendors limit or meter their APIs, so what can be connected in your stack, how, and at what volume is confirmed in the audit rather than promised up front.',
      'Workflows are built on platforms such as n8n, Make, Zapier or Power Automate, with models from OpenAI, Anthropic or Google handling the reading steps under limits. For older desktop finance systems with no usable integration, [robotic process automation](/services/robotic-process-automation) bots can sometimes enter or extract data through the screen. Where finance data needs to flow into a data warehouse or between many systems at volume, our [data and integration](/services/data-and-integration) work covers it.',
    ],
    groups: [
      { label: 'Accounting and ERP', items: ['QuickBooks', 'Xero', 'NetSuite', 'Business Central'] },
      { label: 'Payables and Payments', items: ['Bill.com', 'Stripe'] },
      { label: 'Spreadsheets and Data', items: ['Excel', 'Google Sheets', 'Airtable'] },
      { label: 'Automation Platforms', items: ['n8n', 'Make', 'Zapier', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Custom', items: ['APIs', 'Webhooks', 'Custom code', 'RPA bots'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build Your Finance Automation With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency, not a finance software vendor. We build inside the finance tools you already pay for, around the controls you already trust.',
    items: [
      { title: 'What You Own First', description: 'We set up what your accounting system already does before building anything new.' },
      { title: 'Controls Designed In', description: 'Approval limits, separate duties, bank-detail checks and review queues are part of the first design.' },
      { title: 'Honest About AI', description: 'AI reads and suggests; rules check the numbers; people approve. We say which steps suit which.' },
      { title: 'Exceptions Handled Properly', description: 'Unclear documents and failed checks go to a person with context, never skipped quietly.' },
      { title: 'Tested With Your Documents', description: 'Workflows are checked against your real invoices, receipts and edge cases before going live.' },
      { title: 'You Own Everything', description: 'Workflows, accounts and documentation are handed over, and you pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Automate Your First Finance Process',
    intro:
      'We start with the finance process that takes the most manual time, prove it with your own documents and expand from there. Each step has a gate: you approve the process map, the controls and the usage estimate before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'We review how invoices, expenses, payments and reports move through your team, and what your accounting system can already do.' },
      { title: 'Process Map', description: 'Sources, approval limits, coding rules, exceptions, controls and owners are written down and agreed.' },
      { title: 'Build', description: 'Ledger features are set up, then workflows are built in your accounts, with AI steps only where documents need reading.' },
      { title: 'Test', description: 'Past documents run through every path, including blurry scans, duplicates, credit notes and unusual amounts.' },
      { title: 'Supervised Go-Live', description: 'Your team reviews the first live runs closely before the workflow handles full volume.' },
      { title: 'Handover', description: 'You receive the workflows, account access and documentation, ready for your team to own.' },
    ],
    note: 'Your written quote covers scope, platforms, deliverables, estimated usage costs and timeline for each stage.',
  },

  cta: {
    bandHeading: 'Find the finance task worth automating first',
    heading: 'Spend Less Time Moving Numbers and More Time Using Them',
    description:
      'Book a free, no-obligation finance automation audit. We will look at how documents and transactions reach your books today, what your accounting system can already do, where automation would help most and where people should stay in control.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'Finance & Accounting Automation',
    heading: 'Five Ways to Automate Finance Work',
    intro:
      'Each page focuses on one part of the finance function, from supplier invoices to the whole flow of financial data.',
    items: [
      {
        title: 'AI Accounting Automation',
        description: 'Suggested coding, reconciliation matching, journal-entry preparation and month-end close checklists, all reviewed by your team.',
        href: '/products/ai-finance-accounting/ai-accounting-automation',
      },
      {
        title: 'AI Invoice Processing Software',
        description: 'Supplier invoices captured, read, checked against purchase orders and routed for approval before posting.',
        href: '/products/ai-finance-accounting/ai-invoice-processing-software',
      },
      {
        title: 'AI Expense Management Software',
        description: 'Receipts captured and categorized, policy issues flagged and expense claims routed to the right manager.',
        href: '/products/ai-finance-accounting/ai-expense-management-software',
      },
      {
        title: 'AI Bookkeeping Software',
        description: 'Day-to-day records kept organized and complete, with documents linked and unclear items flagged early.',
        href: '/products/ai-finance-accounting/ai-bookkeeping-software',
      },
      {
        title: 'AI Financial Automation',
        description: 'Finance operations connected: data flowing between CRM, billing and accounting, receivables follow-up, approvals and reporting.',
        href: '/products/ai-finance-accounting/ai-financial-automation',
      },
    ],
  },

  faqHeading: 'AI Finance and Accounting Automation: Common Questions',
  faqSideText: 'Not sure which part of your finance work to automate first? Book a free audit and we will map it with you.',
  faqs: [
    {
      question: 'What is AI finance and accounting automation?',
      answer:
        'It is the use of workflows and AI to handle the repetitive parts of finance work, such as capturing invoices and receipts, routing approvals, suggesting account codes, matching transactions and building recurring reports. Rules check the numbers, and people approve anything that affects money.',
    },
    {
      question: 'Which finance tasks can AI automate?',
      answer:
        'The best candidates are high-volume tasks with a document or data trail: supplier invoice capture, expense receipts, approval routing, payment reminders, reconciliation matching, syncing data between systems and recurring reports. Decisions about what to pay, how to treat unusual items and when to close a period stay with your team.',
    },
    {
      question: 'What kinds of accounting automation software are there?',
      answer:
        'Three layers: the automation and AI built into your accounting system, specialist add-on apps for capture, payables, expenses and payments, and custom workflows that connect them. Most businesses should use the first layer fully before paying for the others.',
    },
    {
      question: 'Our accounting software already has AI. Do we still need custom automation?',
      answer:
        'Sometimes not. Built-in AI works inside that one system. Custom workflows are needed when documents arrive elsewhere, when data must move between your CRM, billing, stock and accounting tools, or when your approval rules are more specific than the software allows.',
    },
    {
      question: 'Will AI replace our accountant or bookkeeper?',
      answer:
        'No. Automation takes over the sorting, reading, retyping and chasing, so your accountant or bookkeeper spends more time reviewing, advising and resolving the items that need a professional view. Their judgment remains the final check on the books.',
    },
    {
      question: 'Does the automation send payments?',
      answer:
        'No. Invoices are captured, checked and approved, and the payment itself is released by your team in your bank or payment tool. Our workflows also never change supplier bank details; a change is held until a person confirms it by phone on a number already on file.',
    },
    {
      question: 'How accurate is AI at reading invoices and receipts?',
      answer:
        'Accurate enough on clear documents to save a lot of typing, but no system reads every scan perfectly. That is why fixed rules check the arithmetic, the purchase order and the supplier record, and anything uncertain goes to a person. We measure accuracy on your own past documents before launch.',
    },
    {
      question: 'How do you stop invoice and bank-detail fraud?',
      answer:
        'The workflow flags duplicate invoices, unknown suppliers and any change to bank details. Bank-detail changes are only accepted after a call to a known number, and approval and payment release sit with different people. Automation supports these controls; it does not replace them.',
    },
    {
      question: 'Which accounting systems can you connect to?',
      answer:
        'Tools such as QuickBooks, Xero, NetSuite, Business Central, Bill.com and Stripe where they offer access, as well as Excel and Google Sheets. What can be connected in your setup, how and at what volume is confirmed during the audit.',
    },
    {
      question: 'Is our financial data kept secure?',
      answer:
        'Workflows run in accounts you control, use only the access they need and log what they do. Where sensitivity requires it, they can be designed so financial data stays within your own environment, which means a self-hosted platform and a self-hosted AI model rather than a cloud model. We agree these requirements with you during scoping.',
    },
    {
      question: 'Where should a small business start?',
      answer:
        'Usually by setting up what the accounting system already offers, such as bank rules and reminders, then automating whichever document causes the most retyping, often supplier invoices or expense receipts.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit. We review your finance processes and current software, agree the first process to automate and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
