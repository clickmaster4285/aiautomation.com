// content/products/ai-finance-accounting/ai-accounting-automation.ts
// Copy + SEO for /products/ai-finance-accounting/ai-accounting-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-accounting-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the accounting cycle AFTER transactions are recorded: account and bank reconciliation, journal entries
//   (recurring, reversing, accruals), the month-end close checklist, period locks, controls and audit evidence.
//   Day-to-day recording, bank rules and the monthly bookkeeping check belong to AI Bookkeeping Software; supplier
//   invoices to AI Invoice Processing Software; receipts and claims to AI Expense Management Software; the whole
//   finance function and AR to AI Financial Automation; the parent owns "accounting automation software" (three
//   layers) and "AI finance and accounting automation". "Accounting and finance automation" is NOT targeted here.
// - Same controls as the parent: automation never posts a journal or releases a payment without a person approving
//   it; the person who prepares an entry is not the person who approves it; automation never changes bank details.
// - Vendor facts are dated and sourced (QuickBooks Online, Xero, NetSuite, Business Central, Sage Intacct). Xero JAX
//   facts come from Xero's product page and blog (Xero Central would not load); Xero lock dates and journals are
//   NOT stated. No vendor prices.
// - No statistics, percentages, hours saved, testimonials, client names, certifications, compliance claims or
//   guarantees about Clickmasters. Not accounting, audit, tax or legal advice. The worked example is an illustration.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_ACCOUNTING_AUTOMATION_PATH = '/products/ai-finance-accounting/ai-accounting-automation';

export const aiAccountingAutomationSeo: HubSeo = {
  name: 'AI Accounting Automation',
  path: AI_ACCOUNTING_AUTOMATION_PATH,
  title: 'AI Accounting Automation for the Close | Clickmasters',
  description:
    'AI accounting automation for reconciliation, journals and the month-end close: what your ledger’s AI already does, the controls to keep, and what to build.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Finance & Accounting', path: '/products/ai-finance-accounting' },
    { name: 'AI Accounting Automation', path: AI_ACCOUNTING_AUTOMATION_PATH },
  ],
};

export const aiAccountingAutomationKeywords = [
  'AI accounting automation',
  'accounting automation',
  'automated bank reconciliation',
  'AI reconciliation',
  'account reconciliation automation',
  'journal entry automation',
  'recurring and reversing journal entries',
  'accrual automation',
  'month-end close automation',
  'close checklist automation',
  'period lock dates',
  'segregation of duties in automation',
  'audit trail for automated entries',
  'can AI do accounting',
  'accounting automation for small business',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI finance and accounting automation', href: '/products/ai-finance-accounting', section: 'What Is AI Accounting Automation?' },
  { anchor: 'AI bookkeeping software', href: '/products/ai-finance-accounting/ai-bookkeeping-software', section: 'What Is AI Accounting Automation?' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Can AI Do Accounting?' },
  { anchor: 'AI expense management software', href: '/products/ai-finance-accounting/ai-expense-management-software', section: 'Can AI Do Accounting?' },
  { anchor: 'CRM and ERP integration', href: '/blog/crm-erp-integration', section: 'Can AI Do Accounting?' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build Around Your Ledger' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Where AI Helps and Where Accountants Decide' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Account Reconciliation Automation Beyond the Bank' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'Segregation of Duties in Automation' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Audit Trail for Automated Entries' },
  { anchor: 'reporting automation', href: '/solutions/reporting-automation', section: 'Month-End Close Automation' },
  { anchor: 'AI reporting automation', href: '/services/ai-reporting-automation', section: 'Month-End Close Automation' },
  { anchor: 'month-end close process automation', href: '/blog/month-end-close-process-automation', section: 'Month-End Close Automation' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Where the Accounting Workflow Runs' },
  { anchor: 'AI financial automation', href: '/products/ai-finance-accounting/ai-financial-automation', section: 'Example: An Engineering Services Firm Closing Faster' },
  { anchor: 'accounting firms', href: '/industries/ai-automation-for-finance-accounting', section: 'What Is AI Accounting Automation?' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where the Accounting Workflow Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where the Accounting Workflow Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where the Accounting Workflow Runs' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Where the Accounting Workflow Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Automate Your First Close Task' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Automate Your First Close Task' },
] as const;

export const aiAccountingAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Accounting Automation',
    heading: 'AI Accounting Automation for Reconciliation, Journals and the Close',
    accentWords: 6,
    subheading:
      'Your accounting system probably already suggests bank matches, and may offer AI for reconciliation or the close. This guide explains what those features do, where they stop, the controls that must stay in place, and the workflows we build around them. Nothing is posted until a person approves it.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-accounting-automation/og.webp',
    imageAlt:
      'AI accounting automation explained by Clickmasters: reconciliation matching, journal entries and a month-end close checklist with human approval before posting',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Reconciliation matching', 'Journals prepared, not posted', 'Accruals and reversals', 'Close checklist', 'Period locks', 'Audit trail kept'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Accounting Automation?',
    paragraphs: [
      'AI accounting automation uses software, and increasingly AI, to do the repeatable work of the accounting cycle once transactions are in the ledger: matching bank and account balances, preparing recurring journals and accruals, chasing the tasks on the month-end close checklist, and flagging entries that look wrong. The aim is a close that is quicker and better evidenced, with accountants spending their time on review and judgment rather than ticking and re-keying.',
      'Most of it is not new. Ledgers have matched bank lines and posted recurring journals for years. What has changed is that QuickBooks, Xero, NetSuite, Business Central and Sage Intacct now add AI on top: confidence-scored match suggestions, AI that diagnoses reconciliation differences, outlier detection on journals and close assistants. Accounting automation is now mostly a question of which of those built-in features to switch on, how to control them, and what to build around the gaps.',
      'This page sits within our [AI finance and accounting automation](/products/ai-finance-accounting) range and covers the cycle after recording. Getting transactions into the books, bank rules and the monthly bookkeeping check are covered on our [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software) page, and the practice side of running the close for many clients is covered on our page for [accounting firms](/industries/ai-automation-for-finance-accounting).',
    ],
    problems: [
      'The close takes days because the same reconciliations are rebuilt by hand.',
      'Suspense and clearing accounts grow because nobody has time to match them.',
      'Accruals are forgotten or reversed twice.',
      'Someone posts to a month that was meant to be closed.',
      'The close checklist lives in one person’s spreadsheet.',
      'Auditors ask who approved an entry and nobody can say.',
    ],
  },

  explainer: {
    eyebrow: 'Rules and AI',
    heading: 'Can AI Do Accounting?',
    paragraphs: [
      'For matching, sorting and spotting oddities, increasingly yes. For judgment and responsibility, no. The vendors’ own documentation draws that line clearly. NetSuite’s Intelligent Transaction Matching runs four fixed rules in order, from transaction number and amount to amount within 90 previous days, and if two or more candidate transactions are still equally plausible, you must review them and select the match yourself. Business Central’s Copilot reconciliation assist runs only after the ordinary automatch, and until you choose to keep its proposals, nothing it suggests has been saved.',
      'Professional bodies say the same. In a 2024 staff Spotlight, the PCAOB reported firms saying human involvement remains essential and is needed to review AI output, and that a person who uses an AI tool is still responsible for the results. ICAEW’s guidance tells accountants to review and challenge AI outputs with professional scepticism, avoiding automation bias, and not to abdicate responsibility.',
      'So AI reconciliation and AI journal suggestions are aids to the reviewer, not replacements. Two related stages sit on their own pages: supplier invoices arriving and being approved, covered by [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software), and staff receipts and claims, covered by [AI expense management software](/products/ai-finance-accounting/ai-expense-management-software). Where customers and orders start in a CRM, our guide to [CRM and ERP integration](/blog/crm-erp-integration) covers getting them into the books without retyping.',
    ],
    points: [
      { title: 'Rules First', description: 'Exact and near matches on number, amount and date.' },
      { title: 'AI for the Rest', description: 'Suggestions on what the rules could not match.' },
      { title: 'Confidence Shown', description: 'Low-confidence suggestions held back or flagged.' },
      { title: 'A Person Confirms', description: 'Nothing is saved or posted until someone accepts it.' },
      { title: 'Responsibility Stays', description: 'The accountant who signs off owns the result.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build Around Your Ledger',
    intro:
      'Our accounting workflows are [AI workflow automation](/services/ai-workflow-automation) connected to your accounting system, spreadsheets and team tools. We use your ledger’s own automation first and build only where it stops. These parts are scoped in the audit.',
    items: [
      { title: 'Reconciliation Preparation', description: 'Balances, sub-ledger totals and supporting reports pulled together before the reviewer starts.' },
      { title: 'Exception Lists', description: 'Unmatched and doubtful items listed with what was tried, for a person to resolve.' },
      { title: 'Journals Prepared', description: 'Recurring, accrual and reversing journals drafted for approval, never posted on their own.' },
      { title: 'Close Checklist', description: 'Tasks, owners, due dates and evidence tracked, with reminders and a status view.' },
      { title: 'Period Lock Reminders', description: 'Locks set after sign-off, and any change to a closed period flagged.' },
      { title: 'Variance Notes', description: 'Large movements flagged with a draft explanation for the accountant to check.' },
      { title: 'Approval Routing', description: 'Preparer and approver kept apart, with limits you set.' },
      { title: 'Evidence Pack', description: 'Who prepared, who approved, when and why, saved with the close.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'A Month-End Close, Step by Step',
    intro: 'The order follows your close checklist. Every step that changes the ledger waits for a person.',
    steps: [
      { title: 'Sub-Ledgers Cut Off', description: 'Payables, receivables and payroll locked for the period, as your checklist sets out.' },
      { title: 'Bank Matched', description: 'The ledger’s own matching runs; exceptions are listed for review.' },
      { title: 'Accounts Reconciled', description: 'Balances compared with sub-ledgers and statements; differences explained.' },
      { title: 'Journals Prepared', description: 'Accruals, prepayments and recurring entries drafted with supporting figures.' },
      { title: 'Journals Approved', description: 'A second person approves before anything posts.' },
      { title: 'Variances Reviewed', description: 'Large movements flagged and explained by the accountant.' },
      { title: 'Reports Drafted', description: 'Management reports prepared from the closed figures.' },
      { title: 'Period Locked', description: 'Sign-off recorded and the period locked against changes.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Accounting Automation Gives the Finance Team',
    intro: 'The gain is time moved from preparation to review, and a close that can be explained afterwards.',
    items: [
      { title: 'A Shorter Close', description: 'Less waiting on reconciliations that can be prepared in advance.' },
      { title: 'Cleaner Balance Sheet', description: 'Suspense and clearing accounts worked down every month.' },
      { title: 'No Forgotten Accruals', description: 'Recurring and reversing entries prepared on schedule.' },
      { title: 'Closed Means Closed', description: 'Periods locked after sign-off, with changes flagged.' },
      { title: 'Evidence on File', description: 'Every reconciliation and journal has a preparer, approver and support.' },
      { title: 'Less Key-Person Risk', description: 'The close is a shared checklist, not one person’s memory.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Helps and Where Accountants Decide',
    paragraphs: [
      'Rules handle exact matches and scheduled entries. AI helps with the untidy middle: suggesting a match where references are missing, proposing an account from a description, drafting a variance explanation, or pointing to an entry that does not look like the others. Every one of those is a suggestion a person accepts, changes or rejects. Research on automation bias, covered on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page, shows that people tend to accept what software proposes, so we keep low-confidence suggestions separate and ask reviewers to look at the support, not just the suggestion.',
      'Some things never go to AI: deciding an accounting treatment, judging whether an estimate is reasonable, approving a journal, closing a period, or anything involving payments or bank details.',
    ],
    aiDoes: [
      'Suggests matches the rules missed',
      'Proposes accounts from descriptions',
      'Drafts accrual and variance notes',
      'Flags unusual journals',
      'Chases checklist owners',
      'Assembles the evidence pack',
    ],
    peopleDo: [
      'Decide accounting treatments',
      'Resolve every exception',
      'Approve every journal',
      'Judge estimates and accruals',
      'Sign off reconciliations',
      'Close and lock the period',
    ],
  },

  spotlight: {
    eyebrow: 'Reconciliation',
    heading: 'Automated Bank Reconciliation: What the Ledgers Already Do',
    paragraphs: [
      'Automated bank reconciliation is the most mature part of accounting automation, and each ledger handles it slightly differently. QuickBooks Online now shows a confidence badge on every suggested match, filters low-confidence suggestions out of the main feed, and tells users to confirm the suggestion is right before they post. Its AI-powered reconciliation can read an uploaded statement and, where a transaction is marked for review, diagnose the issue and suggest a resolution. Business Central lets users override or switch off automatic matching, investigate the basis for each match, and will not post a bank reconciliation that still has differences.',
      'Xero describes its Auto Bank Reconciliation, on its product page and blog, as reconciling a line only when it is highly confident and otherwise suggesting a match. It labels each match by method: a bank rule, an existing record, memory of how you reconciled similar lines, or a prediction based on how other Xero users reconciled similar transactions, and it can be switched on or off per bank account. That last method is worth a policy decision: some teams will want predictions reviewed more closely than matches to their own records.',
      'Our part is usually around the edges: making sure the ledger’s matching runs on clean data, listing the exceptions with what was tried, and recording who resolved each one.',
    ],
    points: [
      { title: 'Confidence Shown', description: 'Suggestions labelled by strength of evidence.' },
      { title: 'Method Shown', description: 'Rule, record, memory or prediction.' },
      { title: 'Overridable', description: 'Automatic matching can be changed or switched off.' },
      { title: 'No Posting With Differences', description: 'A reconciliation must balance before it is final.' },
      { title: 'Exceptions to People', description: 'Doubtful matches listed for a reviewer.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Beyond the Bank',
      heading: 'Account Reconciliation Automation Beyond the Bank',
      accentWords: 4,
      paragraphs: [
        'Bank accounts are only part of the balance sheet. Account reconciliation automation also covers control accounts against their sub-ledgers, payment processor and merchant clearing accounts, payroll liabilities, prepayments, accruals and intercompany balances. Sage Intacct, for example, documents a Subledger Reconciliation Assistant that scans for variances between sub-ledgers and the general ledger, alerts you when it finds one and gives guidance on investigating it.',
        'Outside the larger systems, most of these reconciliations live in spreadsheets. Automation can fill them: pulling the ledger balance, the sub-ledger or statement total, and the listing of open items, then highlighting the difference for the accountant to explain. Where the source is a PDF statement or a payment processor report, reading it uses the same methods as our [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software), with uncertain values sent to a person. For UK VAT records, note HMRC’s position that copying and pasting between records is not a digital link under Making Tax Digital, while linked spreadsheet cells and imports are.',
      ],
      points: [
        { title: 'Control Accounts', description: 'Ledger against sub-ledger, every period.' },
        { title: 'Clearing Accounts', description: 'Payment processor and merchant balances worked down.' },
        { title: 'Prepayments and Accruals', description: 'Schedules agreed to the balance sheet.' },
        { title: 'Intercompany', description: 'Both sides of each balance compared.' },
        { title: 'Digital Links', description: 'Data moved by links and imports, not copy and paste.' },
      ],
    },
    {
      eyebrow: 'Journals',
      heading: 'Journal Entry Automation: Recurring, Reversing and Accruals',
      accentWords: 3,
      paragraphs: [
        'Journal entry automation is where accounting automation saves the most effort and carries the most risk, because a journal changes the ledger directly. The ledgers already do much of it. Business Central’s recurring journals can post fixed and variable amounts and create automatic reversal entries, and its documentation stresses that when posting accruals at the end of a period it is important to have full control over reversal entries. When you reverse a journal entry in QuickBooks Online, it creates a new entry dated the first day of the following month.',
        'Recurring and reversing journal entries are usually set up once and then forgotten, which is how accruals get reversed twice or not at all. Accrual automation works best as a schedule the accountant reviews each month: the workflow drafts each accrual from its source, such as a purchase order received but not invoiced, shows the figure and the reason, and lists last month’s accruals that should now reverse. A person approves them. Where your ledger supports journal approval, the workflow uses it; NetSuite, for instance, can require someone with journal approval permission to approve a journal entry before it posts. Note that NetSuite’s period end journals, which move net income into retained earnings, are approved and posted automatically when created, so they need a review step of their own.',
      ],
      points: [
        { title: 'Recurring', description: 'Fixed entries scheduled, reviewed when they change.' },
        { title: 'Reversing', description: 'Each accrual paired with its reversal, checked monthly.' },
        { title: 'Accruals', description: 'Drafted from source documents with the figure shown.' },
        { title: 'Approval Before Posting', description: 'Ledger approval used wherever it exists.' },
        { title: 'Automatic Entries Reviewed', description: 'System-generated journals checked after the fact.' },
      ],
    },
    {
      eyebrow: 'The Close',
      heading: 'Month-End Close Automation and the Close Checklist',
      accentWords: 3,
      paragraphs: [
        'Month-end close automation is less about clever software than about a checklist that runs itself. NetSuite’s Period Close Checklist lists tasks in the order they should be completed and requires transactions posting to payables, receivables and payroll to be locked before the period is closed; Sage Intacct’s Close Workspace builds checklists from task templates, with a different template recommended for each close interval and an optional checklist owner. Close checklist automation brings the same discipline to teams without those tools: each task has an owner, a due day, a dependency and the evidence that proves it is done. Our guide to [month-end close process automation](/blog/month-end-close-process-automation) sets out the gates, exception paths and testing for the whole close.',
        'The workflow reminds owners, shows the controller what is late, collects the evidence in one place and drafts the management pack from the closed figures. Recurring reports themselves are covered by our [reporting automation](/solutions/reporting-automation) work and, where AI summaries are wanted, our [AI reporting automation](/services/ai-reporting-automation) service. Sage Intacct also offers GL Outlier Detection, which flags new journals that exceed historical patterns once there are at least 1,000 posted journal lines, so approvers can decide whether to approve, correct or decline them.',
      ],
      points: [
        { title: 'Owners and Due Days', description: 'Every task assigned, with a deadline in the close calendar.' },
        { title: 'Dependencies', description: 'Tasks wait for the ones they rely on.' },
        { title: 'Evidence Attached', description: 'Each tick backed by a reconciliation or report.' },
        { title: 'Late Tasks Visible', description: 'The controller sees what is holding up the close.' },
        { title: 'Outliers Flagged', description: 'Unusual journals raised for review before sign-off.' },
      ],
    },
    {
      eyebrow: 'Period Locks',
      heading: 'Period Lock Dates: Closed Should Mean Closed',
      accentWords: 3,
      paragraphs: [
        'A closed period that can still be changed is not closed. QuickBooks Online lets you lock your books to stop changes to past transactions, with a choice between allowing changes after a warning or after a warning and a password. Business Central controls posting periods with Allow Posting From and Allow Posting To dates for the company, which can be overruled for individual users. Period lock dates protect the figures you have reported, and automation can make them part of the close rather than something remembered occasionally.',
        'Our workflows remind the controller to set the lock once sign-off is recorded, flag any later change dated in a closed period, and send a short report of who changed what. A warning that anyone can click past is a weaker control than a password held by a senior person, and the choice is yours to make.',
      ],
      points: [
        { title: 'Lock After Sign-Off', description: 'Set as the last step of the checklist.' },
        { title: 'Warning or Password', description: 'Choose how hard it is to change a closed month.' },
        { title: 'User Overrides Reviewed', description: 'Who can post outside the open period.' },
        { title: 'Changes Reported', description: 'Any entry dated in a closed period flagged.' },
      ],
    },
    {
      eyebrow: 'Controls',
      heading: 'Segregation of Duties in Automation',
      accentWords: 4,
      paragraphs: [
        'Automation can quietly undo segregation of duties. If one integration account prepares, approves and posts journals, no person has done the second check. The US GAO’s internal control standards describe segregating duties so that no one individual controls all key aspects of a transaction, and say the same applies to information technology, including the risk of management override of automated processes. Where a small team cannot separate duties, the standards call for alternative controls instead.',
        'In practice we keep three rules. The workflow prepares and a person approves. The person who approves is not the person who prepared, where your team is large enough; where it is not, a later review by someone else takes its place. And the automation account has only the permissions it needs, usually to draft, not to post. One limit in Business Central shows why the design matters: allocation accounts cannot be used in journal batches that have an approval workflow, so some entries need a different route. For listed companies, these controls sit inside internal control over financial reporting; wider process controls are covered under [business process automation](/solutions/business-process-automation).',
      ],
      points: [
        { title: 'Prepare and Approve Apart', description: 'The workflow drafts; a person approves.' },
        { title: 'Different People', description: 'Preparer and approver separated where staff allow.' },
        { title: 'Alternative Controls', description: 'A later independent review in small teams.' },
        { title: 'Least Permission', description: 'Automation accounts draft rather than post.' },
      ],
    },
    {
      eyebrow: 'Evidence',
      heading: 'Audit Trail for Automated Entries',
      accentWords: 4,
      paragraphs: [
        'An audit trail for automated entries answers four questions: what was prepared, by what, who approved it, and on what support. Ledgers keep part of this; QuickBooks Online’s audit log records account activity including sign-ins, settings changes and edits. The rest has to be designed: which workflow produced a draft, which AI suggestion was accepted or changed, and which document supports the figure. SEC guidance on internal control reminds management that it is responsible for maintaining evidential matter, including documentation, to support its assessment, and allows compensating controls such as manual reconciliations while new IT controls are proven.',
        'Records also have to be kept. UK company law requires adequate accounting records that are sufficient to show and explain the company’s transactions, kept for three years by a private company and six by a public one, and HMRC asks companies to keep records for six years from the end of the last financial year they relate to. The IRS’s general period is three years, longer in some situations. Our evidence packs are saved in your own systems under your retention policy. Writing down how AI may be used in the finance team is a good first step, and our [AI strategy and advisory](/services/ai-strategy-advisory) work can help.',
      ],
      points: [
        { title: 'Who and What', description: 'Workflow, preparer and approver recorded.' },
        { title: 'AI Suggestions Logged', description: 'Accepted, changed or rejected, and by whom.' },
        { title: 'Support Linked', description: 'The document behind each figure.' },
        { title: 'Kept Long Enough', description: 'Saved under your retention policy.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Engineering Services Firm Closing Faster',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 50-person engineering services firm runs Business Central, with project costs in a separate system and two people in finance. The close takes most of the first week of each month. The bank is matched in the ledger, but project accruals, the payroll liability account and a payment processor clearing account are reconciled in spreadsheets, and the checklist lives in the controller’s inbox.',
        'The workflow builds the close checklist with owners and due days, pulls ledger and sub-ledger balances into the reconciliation spreadsheets each month, and lists unexplained differences. It drafts project accruals from purchase orders received but not invoiced, with last month’s reversals listed beside them, and the controller approves them in Business Central. Copilot’s bank reconciliation assist is switched on as a trial, with its proposals reviewed before anything is kept. After sign-off the posting period is closed and any later entry dated in it is reported. Customer collections and cash forecasting, which the firm wants next, sit under [AI financial automation](/products/ai-finance-accounting/ai-financial-automation).',
      ],
      points: [
        { title: 'Checklist Built', description: 'Owners, due days and evidence in one place.' },
        { title: 'Spreadsheets Filled', description: 'Balances pulled in; differences listed.' },
        { title: 'Accruals Drafted', description: 'Approved by the controller before posting.' },
        { title: 'Period Closed', description: 'Later changes reported automatically.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Accounting Automation Suits',
    items: [
      { title: 'Small Finance Teams', description: 'One to five people running the close alongside everything else.' },
      { title: 'Growing Businesses', description: 'Accounting automation for small business that has outgrown spreadsheets.' },
      { title: 'Multi-Entity Groups', description: 'Several companies with intercompany balances to agree.' },
      { title: 'Accounting Firms', description: 'Practices running the close for many clients.' },
      { title: 'Audit-Ready Companies', description: 'Businesses preparing for an audit or investor review.' },
      { title: 'Controllers', description: 'Finance leads who want the close visible and evidenced.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where the Accounting Workflow Runs',
    paragraphs: [
      'We connect your accounting system, spreadsheets and team tools with [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services), [n8n](/platforms/n8n-automation-services) or Power Automate, and use an AI model from OpenAI, Anthropic or Google only for suggestions a person reviews. Each connection depends on your accounting system offering an API or integration, confirmed in the audit; more involved connections fall under our [AI integration services](/products/general-ai-automation/ai-integration-services). Older desktop systems without an API can sometimes be reached with [robotic process automation](/services/robotic-process-automation).',
      'Where your ledger already has a feature for the job, such as bank matching, recurring journals or a close checklist, we configure and use it rather than rebuilding it.',
    ],
    groups: [
      { label: 'Accounting Systems', items: ['QuickBooks Online', 'Xero', 'NetSuite', 'Business Central', 'Sage Intacct'] },
      { label: 'Workflow Platforms', items: ['Make', 'Zapier', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Spreadsheets', items: ['Excel', 'Google Sheets'] },
      { label: 'Sources', items: ['Bank statements', 'Payment processor reports', 'Payroll reports'] },
      { label: 'Team Tools', items: ['Microsoft Teams', 'Slack', 'SharePoint', 'Google Drive'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Accounting Automation',
    intro: 'We automate preparation and leave every accounting judgment and approval to your team.',
    items: [
      { title: 'Ledger Features First', description: 'We use what your accounting system already does before building anything.' },
      { title: 'Nothing Posts Unapproved', description: 'Journals are drafted; a person approves and posts.' },
      { title: 'Duties Kept Apart', description: 'Preparer and approver separated, automation accounts limited.' },
      { title: 'Yours to Keep', description: 'Built in your accounts, with documentation and evidence you own.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Automate Your First Close Task',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of your last close: the checklist, the reconciliations, the journals and where the days go. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and you approve the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Your ledger, its built-in features, spreadsheets and close calendar.' },
      { title: 'Strategy and Mapping', description: 'Which tasks to automate first, approval routes and evidence agreed.' },
      { title: 'Development', description: 'Built in your accounts with automation permissions kept narrow.' },
      { title: 'Testing', description: 'Run against a past close and compared with what was actually posted.' },
      { title: 'Deployment', description: 'Live for one close with the controller reviewing every output.' },
      { title: 'Monitoring and Improvement', description: 'Exceptions and late tasks reviewed after each close. Scope and terms are agreed per project.' },
    ],
    note: 'Bring your close checklist, one reconciliation spreadsheet and a list of last month’s journals to the audit.',
  },

  cta: {
    bandHeading: 'A close you can explain',
    heading: 'Spend the Close Reviewing, Not Re-Keying',
    description:
      'Book a free automation audit. We will look at your last close, show which tasks your ledger can already handle, and scope automation for the rest with your controls intact.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Accounting Automation: Common Questions',
  faqSideText: 'Not sure which of your ledger’s AI features to switch on? Bring your settings to a free audit and we will go through them.',
  faqs: [
    {
      question: 'What is AI accounting automation?',
      answer:
        'Software and AI that handle repeatable accounting work once transactions are recorded: reconciliation matching, recurring and accrual journals, the close checklist and flagging unusual entries. People review, approve and sign off.',
    },
    {
      question: 'Can AI do accounting?',
      answer:
        'It can match, sort, draft and flag. It cannot take responsibility. Ledger vendors require a person to confirm AI suggestions, and professional bodies say the person using an AI tool remains responsible for the result.',
    },
    {
      question: 'Will AI post journals automatically?',
      answer:
        'Not in what we build. The workflow prepares journals with their support and a person approves them before posting. Some ledgers create certain entries automatically, such as period end journals, and we add a review step for those.',
    },
    {
      question: 'How does automated bank reconciliation work?',
      answer:
        'The ledger compares bank lines with its own records using rules such as amount, date and reference, and newer AI features suggest matches for the rest with a confidence level. A person confirms matches and resolves exceptions.',
    },
    {
      question: 'Does Xero or QuickBooks already do this?',
      answer:
        'Partly. Both suggest bank matches, and both now offer AI features for matching or reconciliation. They do less for other balance sheet reconciliations, accrual schedules, close checklists and evidence, which is where workflows help.',
    },
    {
      question: 'What is the difference between this and bookkeeping software?',
      answer:
        'Bookkeeping gets transactions into the ledger and keeps records complete. Accounting automation works on those records afterwards: reconciliations, journals, the close and the evidence behind them.',
    },
    {
      question: 'Can you automate accruals?',
      answer:
        'The preparation, yes. The workflow drafts each accrual from its source, shows the figure and the reason, and lists the reversals due. The accountant judges the amount and approves the entry.',
    },
    {
      question: 'How do you keep segregation of duties?',
      answer:
        'The workflow prepares and a person approves, the approver is not the preparer where staff allow, and the automation account has only the permissions it needs. Small teams use a later independent review instead.',
    },
    {
      question: 'What happens to a closed period?',
      answer:
        'It is locked once sign-off is recorded, using your ledger’s lock or posting dates. Any later entry dated in that period is flagged and reported to the controller.',
    },
    {
      question: 'Is automated work acceptable to auditors?',
      answer:
        'Auditors look for evidence of who prepared and approved each item and what supports it. We design that trail in from the start. Your auditor decides what they will rely on, so involve them early.',
    },
    {
      question: 'Is this suitable for a small business?',
      answer:
        'Yes, usually starting with one task, such as a clearing account reconciliation or the close checklist, in the ledger you already use. Small teams benefit most from not having the close depend on one person.',
    },
    {
      question: 'Do you work with accounting firms?',
      answer:
        'Yes. Firms use the same approach across client files, with each client’s chart of accounts, rules and approvals kept separate.',
    },
  ],
};
