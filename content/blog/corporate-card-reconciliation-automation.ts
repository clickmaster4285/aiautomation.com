// content/blog/corporate-card-reconciliation-automation.ts
// Research, keyword ownership and sources: CORPORATE_CARD_RECONCILIATION_SEO_AUDIT.md (repo root, 19 Dec 2026) and
// content/seo-content/blog-corporate-card-reconciliation-automation-seo/ (02 competitors, 03 keywords, 06 evidence, 10 images).
// Primary keyword: "corporate card reconciliation automation". Secondary: automated credit card reconciliation, corporate card
// transaction matching, automated receipt matching, unmatched card transactions, how to reconcile corporate card transactions,
// missing receipt affidavit, card transaction reconciliation workflow, AI expense reconciliation.
// Angle: transaction-to-evidence matching and exception resolution, with a recorded decision for every item. Not expense
// management in general (the ai-expense-management-software product page owns claims, policy checks and approvals, and
// excludes card feeds), not receipt OCR (document-extraction-accuracy), not bank reconciliation (ai-accounting-automation),
// not supplier invoices (invoice-automation, duplicate-invoice-detection, ai-three-way-invoice-matching), not system-to-system
// drift (data-reconciliation-between-systems). Out-of-pocket claims: /blog/employee-expense-reimbursement-automation (linked 22 Dec 2026).
// Evidence rules: every platform behaviour is from that vendor's own documentation read on 19 Dec 2026 (06-evidence.md) and
// is attributed to the vendor. Visa applies the authorization-time rate (not the processing-date rate). IRS Pub 463 is
// quoted as a US federal example only, never as universal rule or tax advice. No market statistics: the figures in the
// hypothetical example are labelled. No Clickmasters clients, results or native integrations. No links in FAQs. US spelling.
import type { BlogArticle } from './types';

const IMG = '/images/blog/corporate-card-reconciliation-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const QBO_POSTED = 'https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-feeds/cant-find-downloaded-transactions-quickbooks/L6XWbwrbG_US_en_US';
const QBO_MATCH = 'https://quickbooks.intuit.com/learn-support/en-us/help-article/bank-feeds/match-online-bank-transactions-quickbooks-online/L6qyw0PvP_US_en_US';
const QBO_RECEIPTS = 'https://quickbooks.intuit.com/learn-support/en-us/help-article/import-transactions/upload-receipts-bills-quickbooks-online/L862MmZHn_US_en_US';
const XERO_FEEDS = 'https://github.com/XeroAPI/Xero-OpenAPI/blob/master/xero_bankfeeds.yaml';
const XERO_RECONCILE = 'https://www.xero.com/us/accounting-software/reconcile-bank-transactions/';
const NS_IMPORT = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/chapter_N1550803.html';
const NS_MATCHING = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N1551275.html';
const NS_CARD = 'https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_159062414952.html';
const BC_RECONCILE = 'https://learn.microsoft.com/en-us/dynamics365/business-central/bank-how-reconcile-bank-accounts-separately';
const RAMP_MATCHING = 'https://support.ramp.com/troubleshooting-transaction-receipt-matching/';
const RAMP_AFFIDAVIT = 'https://ramp.com/blog/receipt-compliance/missing-receipt-affidavits';
const BREX_RECEIPTS = 'https://www.brex.com/support/receipts-for-expenses';
const EXPENSIFY_DUPES = 'https://help.expensify.com/articles/new-expensify/reports-and-expenses/Why-Expenses-Duplicate';
const WORKDAY_MATCH = 'https://doc.workday.com/admin-guide/en-us/financial-management/expenses/expense-management/concept--automated-receipt-and-credit-card-matchin.html';
const MAKE_TEMPLATE = 'https://www.make.com/workflows/validate-expense-reports-against-policy';
const CAPONE_CHARGE = 'https://www.capitalone.com/learn-grow/money-management/what-is-this-credit-card-charge/';
const CAPONE_PENDING = 'https://www.capitalone.com/help-center/credit-cards/card-pending-transactions/';
const VISA_FX = 'https://www.visa.com/en-us/personal/travel/exchange-rate-calculator';
const IRS_463 = 'https://www.irs.gov/publications/p463';
const STRIPE_IDEMPOTENCY = 'https://docs.stripe.com/api/idempotent_requests';
const NIST_SOD = 'https://csrc.nist.gov/glossary/term/separation_of_duty';

export const corporateCardReconciliationAutomation: BlogArticle = {
  slug: 'corporate-card-reconciliation-automation',
  title: 'Corporate Card Reconciliation Automation | Clickmasters',
  metaDescription:
    'Corporate card reconciliation automation: match transactions to receipts, catch duplicates and refunds, route exceptions and post only approved records.',
  keywords:
    'corporate card reconciliation automation, automated credit card reconciliation, corporate card transaction matching, automated receipt matching, unmatched card transactions, how to reconcile corporate card transactions, missing receipt affidavit, card transaction reconciliation workflow, AI expense reconciliation',
  h1: 'Corporate Card Reconciliation Automation: From Match to Decision',
  excerpt:
    'Importing card transactions is not reconciliation. How to match each charge to its evidence, handle pending charges, refunds, splits and foreign currency, catch duplicates, route exceptions to the right person, and post only what finance has approved.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-19',
  dateModified: '2026-12-22',
  readMinutes: 14,
  intro: [
    'It is the third working day of the month. Finance has imported last month’s corporate card transactions. Some cardholders uploaded receipts weeks ago; others have uploaded nothing. Six receipts do not agree with their charges. A hotel refund appears as its own line. Two people on the same trip submitted the same dinner receipt. Before anything can be posted, someone has to decide which charges are supported, which need an answer from the cardholder, and which are ready for the ledger.',
    'Importing the transactions did not reconcile them, and neither did reading the receipts. Reconciliation means establishing which charge is supported by which evidence, explaining every difference that remains, and keeping a record of the final accounting decision.',
    '**Corporate card reconciliation automation** does the repetitive part of that work: it normalizes the card data, proposes matches, sorts the results into clear matches and exceptions, chases the right person and prepares approved records for accounting. This guide shows how to design that workflow so a suggested match is never mistaken for a verified one, and the card platform and accounting system stay the source of truth.',
  ],
  keyTakeaways: [
    'Match on settled transactions, keep each transaction’s source ID, and never edit pending charges: their amounts can still change.',
    'Give every match a status (exact, candidate, partial, ambiguous or none). Only exact matches confirmed by your rules, and candidates confirmed by a person, count as verified.',
    'Design for one receipt covering several charges, several receipts for one charge, refunds, splits and foreign currency before launch, not after.',
    'A duplicate warning is a reason to look, not proof of misuse. Investigations and conclusions stay with authorized people.',
    'Sync to accounting only approved records, only once, with the source ID attached, so a retry or re-import cannot post a charge twice.',
  ],
  sections: [
    {
      heading: 'What is corporate card reconciliation automation?',
      blocks: [
        {
          type: 'p',
          text: 'Corporate card reconciliation is the process of proving that every charge on company cards is supported, correctly coded and recorded once in the accounting system. Automated credit card reconciliation runs that process as a workflow: it imports transactions, collects receipts, proposes transaction-to-receipt matches, suggests coding, flags exceptions, routes them for review and syncs approved records, keeping a history of each decision.',
        },
        {
          type: 'figure',
          src: `${IMG}/workflow-1920.webp`,
          srcSet: srcSet('workflow'),
          alt: 'The corporate card reconciliation automation workflow: import settled card transactions and keep their IDs; normalize merchant names, dates and currencies; collect receipts; match receipts to transactions on amount, date, merchant and card; classify each result; a person reviews and records a decision; finance approves suggested coding; sync approved records once with their source IDs; reconcile totals and keep the report. Exceptions (missing receipt, amount mismatch, possible duplicate, refund or reversal, unmatched transaction) go to an exception queue with an owner, evidence and a deadline, then back to review. Nothing is posted without a recorded decision.',
          width: 1920,
          height: 2558,
          caption: 'Clear matches move down the main path. Exceptions wait in a queue for a person and a recorded decision.',
        },
        {
          type: 'table',
          caption: 'How card reconciliation differs from nearby finance processes',
          head: ['Process', 'What is matched', 'Where it is covered'],
          rows: [
            ['Corporate card reconciliation', 'Each card charge to its receipt, coding and ledger record', 'This guide'],
            ['Bank reconciliation', 'The bank or card statement balance to the ledger account', 'Accounting automation'],
            ['Supplier invoice matching', 'Supplier bills to purchase orders and goods received', 'Invoice automation'],
            ['Expense reimbursement', 'Out-of-pocket claims to policy, approval and payment', 'Expense reimbursement guide'],
          ],
        },
        {
          type: 'p',
          text: 'Out-of-pocket claims, from submission and policy checks to approval and a confirmed payment, are covered in our guide to [employee expense reimbursement automation](/blog/employee-expense-reimbursement-automation), and statement-to-ledger matching on [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation). Supplier bills follow a different path, described on [invoice automation](/solutions/invoice-automation) and in our guide to [three-way invoice matching](/blog/ai-three-way-invoice-matching).',
        },
      ],
    },
    {
      heading: 'Why corporate card reconciliation becomes difficult',
      blocks: [
        {
          type: 'p',
          text: 'Each problem below is small. Together they are why month-end stalls. For how card reconciliation fits into the wider close, see our guide to an [automated month-end close](/blog/month-end-close-process-automation).',
        },
        {
          type: 'list',
          items: [
            '**Several feeds.** Cards from more than one issuer, or a card platform plus a direct bank feed, deliver transactions in different formats and on different schedules.',
            '**Late receipts.** Cardholders upload in batches, often after the context is forgotten.',
            '**Names that do not match.** The statement may show a registered business name, a parent company or a billing partner rather than the store’s trading name ([Capital One](' + CAPONE_CHARGE + ')).',
            '**Pending amounts.** A pending charge can change or disappear, for example when a restaurant adds the tip or a hotel adjusts its hold ([Capital One](' + CAPONE_PENDING + ')).',
            '**Foreign currency, splits and refunds.** Each one breaks a simple "same amount, same day" rule.',
            '**Missing context.** Finance cannot tell the business purpose, project or cost center without asking the cardholder.',
          ],
        },
      ],
    },
    {
      heading: 'The data required before matching begins',
      blocks: [
        {
          type: 'p',
          text: 'Matching is only as good as the fields on both sides. Standardize them before the first rule runs.',
        },
        {
          type: 'table',
          caption: 'Fields to keep from card transactions and receipts',
          head: ['From the card transaction', 'From the receipt or evidence'],
          rows: [
            ['Transaction ID from the source system', 'Merchant name as printed'],
            ['Card or cardholder reference', 'Receipt date'],
            ['Merchant descriptor as sent', 'Total, and currency'],
            ['Transaction date and posting date', 'Tax amount, where shown'],
            ['Billed amount and currency; original amount and currency for foreign charges', 'Line items, where your policy needs them'],
            ['Status: pending, posted, reversed', 'Last digits of the card, where printed'],
            ['Accounting reference, once posted', 'Business purpose, project or cost center'],
          ],
        },
        {
          type: 'p',
          text: 'Keep the source system’s transaction ID on every copy of the transaction. It is what lets a workflow recognize a line it has already seen. Xero’s Bank Feeds API, for example, supports credit card accounts and says a provider’s transaction identifier, when supplied, "is factored into duplicate detection" ([Xero](' +
            XERO_FEEDS +
            ')).',
        },
        {
          type: 'p',
          text: 'Decide which records count. QuickBooks Online "doesn’t download pending transactions"; it only downloads posted ones ([Intuit](' +
            QBO_POSTED +
            ')). Card platforms may show pending charges earlier. Whatever your tools do, match and post against settled transactions, and treat the latest value from the card feed as current.',
        },
      ],
    },
    {
      heading: 'How automated receipt-to-transaction matching works',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Normalize merchants.** Strip processor prefixes, store numbers and city names, and map known descriptors to a merchant list.',
            '**Compare amounts** in the original currency where the receipt shows it, and in the billed currency otherwise.',
            '**Compare dates** within a window, because receipt, transaction and posting dates can differ.',
            '**Use the card reference** where the receipt shows the last digits, and the cardholder who uploaded it.',
            '**List candidates** for each transaction, then count them.',
            '**Assign a status** and send anything uncertain to review.',
          ],
        },
        {
          type: 'table',
          caption: 'Match statuses and what each one allows',
          head: ['Status', 'Meaning', 'Next step'],
          rows: [
            ['Exact', 'One candidate; amount, date and card agree within your rules', 'Verified by rule, open to spot checks'],
            ['Strong candidate', 'One candidate; one field slightly off', 'Person confirms'],
            ['Partial', 'Evidence covers part of the charge', 'Person links more evidence or explains'],
            ['Ambiguous', 'Two or more candidates', 'Person chooses; the system never picks'],
            ['No match', 'No candidate found', 'Exception queue'],
          ],
        },
        {
          type: 'p',
          text: 'Tolerances are your decision, not an industry standard. Products set their own. Workday documents automatic matching on amount within 10% and date within one day ([Workday](' +
            WORKDAY_MATCH +
            ')). Ramp says it treats dates within one calendar day as a date match, and warns that same-amount charges from the same vendor on adjacent days can be matched to the wrong transaction ([Ramp](' +
            RAMP_MATCHING +
            ')). Brex says a receipt is validated when at least two of three fields (merchant, amount, purchase date) agree ([Brex](' +
            BREX_RECEIPTS +
            ')). Accounting systems behave the same way: when a NetSuite rule finds two or more possible matches, "NetSuite can’t choose one", and a person picks ([Oracle](' +
            NS_MATCHING +
            ')).',
        },
      ],
    },
    {
      heading: 'Handling difficult matching cases',
      blocks: [
        {
          type: 'table',
          caption: 'Hard cases, and whether rules or a person should resolve them',
          head: ['Case', 'What happens', 'Rules or person'],
          rows: [
            ['Merchant descriptor differs', 'The statement shows a parent company or billing partner', 'Rules, once the descriptor is mapped; a person the first time'],
            ['Date differences', 'Receipt, transaction and posting dates fall on different days', 'Rules, within your date window'],
            ['Tip or hold changes the amount', 'Restaurant tips, fuel and hotel holds settle at a different amount', 'Rules for small, known patterns; a person above your limit'],
            ['Foreign currency', 'Billed amount differs from the converted receipt total', 'Rules within a tolerance; a person beyond it'],
            ['One receipt, several charges', 'A split shipment or a deposit and final payment', 'Person links them; rules can suggest'],
            ['Several receipts, one charge', 'A hotel bill plus separate incidentals, or a combined order', 'Person links them'],
            ['Split for accounting', 'One charge coded across projects or cost centers', 'Person approves the split'],
            ['Refund or reversal', 'A credit appears as a separate line', 'Link to the original charge; never match it as a purchase'],
            ['Partial evidence', 'An order confirmation instead of a final receipt', 'Person decides if it is acceptable'],
          ],
        },
        {
          type: 'p',
          text: 'Foreign charges need particular care. Visa says it normally applies the exchange rate available at authorization, and that the card issuer may bill at a different rate or add foreign transaction fees ([Visa](' +
            VISA_FX +
            ')). Compare the receipt’s original-currency amount with the transaction’s original amount where the feed provides it, and allow a stated tolerance on the converted amount.',
        },
        {
          type: 'p',
          text: 'Order confirmations are a known trap. Ramp notes that Amazon order confirmations do not auto-match because the confirmation amount "does not reliably match the final charge" ([Ramp](' +
            RAMP_MATCHING +
            ')). Treat them as partial evidence until the final receipt or invoice arrives.',
        },
      ],
    },
    {
      heading: 'Detecting duplicate receipts and unmatched transactions',
      blocks: [
        {
          type: 'p',
          text: 'Duplicates come from three different places, and each needs its own check. Expensify, for example, lists a receipt that did not merge with its card transaction, the same receipt uploaded more than once, and a card transaction imported more than once as the usual causes ([Expensify](' +
            EXPENSIFY_DUPES +
            ')).',
        },
        {
          type: 'list',
          items: [
            '**Same file twice.** A file fingerprint catches the same image or PDF uploaded again.',
            '**Same receipt, different file.** The same merchant, date, amount and receipt number on two submissions, including from two cardholders on one trip.',
            '**Same charge imported twice.** The same source ID, or the same card, date, amount and descriptor, arriving from two feeds or a re-imported file.',
            '**Charge without a receipt.** Goes to the cardholder first, with a deadline.',
            '**Receipt without a charge.** It may belong to next month, another card, or a personal or cash purchase.',
          ],
        },
        {
          type: 'callout',
          title: 'A warning is not a finding',
          text: 'A duplicate or unusual-pattern flag means someone should look. Most have an innocent explanation, such as a shared meal or a re-upload. Investigating possible misuse, and any conclusion about it, belongs to authorized reviewers under your policy, not to the automation. For supplier bills, the same principle is covered in our guide to [duplicate invoice detection](/blog/duplicate-invoice-detection-automation).',
        },
      ],
    },
    {
      heading: 'Expense categorization and accounting preparation',
      blocks: [
        {
          type: 'p',
          text: 'Once a charge is matched, the workflow can suggest the expense category, general ledger account, cost center, project, department and tax fields, based on approved merchant mappings and how similar charges were coded before. Suggestions show their reason, such as "same merchant, coded to Travel 12 times".',
        },
        {
          type: 'p',
          text: 'Suggestions are not entries. Tax treatment, account choice and policy exceptions are decided by qualified people under your accounting rules. No AI step should create a final journal entry on its own. Some workflow templates go further, such as Make’s published expense-validation template, which approves compliant reports automatically ([Make](' +
            MAKE_TEMPLATE +
            ')). For card reconciliation we recommend the opposite: the automation prepares, and finance approves.',
        },
      ],
    },
    {
      heading: 'Exception queues and human review',
      blocks: [
        {
          type: 'p',
          text: 'Every exception carries the same fields: an owner, the evidence available, the reason it was raised, the action required, a deadline, a status, an escalation path and the final resolution. The owner depends on the type.',
        },
        {
          type: 'table',
          caption: 'Exception types, first owner and usual resolutions',
          head: ['Exception', 'First owner', 'Usual resolutions'],
          rows: [
            ['Missing receipt', 'Cardholder', 'Upload receipt; missing-receipt declaration if your policy allows'],
            ['Amount mismatch', 'Cardholder, then finance', 'Explain tip, hold or fee; correct the receipt; split'],
            ['Merchant mismatch', 'Finance', 'Map the descriptor; confirm with cardholder'],
            ['Possible duplicate', 'Finance reviewer', 'Confirm as separate, or remove the duplicate submission'],
            ['Unclear business purpose', 'Cardholder, then their manager', 'Add purpose; treat as personal under policy'],
            ['Unknown cardholder or card', 'Card administrator', 'Map the card; check the card program'],
            ['Foreign-currency difference', 'Finance', 'Accept within tolerance or explain the fee'],
            ['Refund or reversal', 'Finance', 'Link to the original charge'],
            ['Unsupported category', 'Finance', 'Recode under approved rules'],
            ['Unmatched accounting record', 'Accountant', 'Find the source line, or reverse a wrong entry'],
          ],
        },
        {
          type: 'p',
          text: 'Ask before rejecting. A cardholder who gets a clear message ("the receipt shows $54.20, the charge is $64.20: was a tip added?") with a link to answer will usually resolve it in minutes. Where a receipt is truly lost, some companies accept a signed declaration. Ramp describes missing receipt affidavits in which the employee provides the vendor, date, amount, business purpose and a signed attestation; where the transaction needs approval, the affidavit goes to the designated approver ([Ramp](' +
            RAMP_AFFIDAVIT +
            ')). Whether and up to what amount you accept one is a policy decision for your finance team and advisers. As one example of what evidence needs to show, IRS Publication 463 says documentary evidence is ordinarily adequate if it shows "the amount, date, place, and essential character of the expense" ([IRS](' +
            IRS_463 +
            ')). That is a US federal tax rule for travel, gift and car expenses, not tax advice.',
        },
      ],
    },
    {
      heading: 'Connecting card feeds, expense tools and accounting systems',
      blocks: [
        {
          type: 'p',
          text: 'The workflow sits between systems you already run: the card provider and its feed, a receipt intake channel (email, app or upload), an expense platform if you have one, the accounting system or ERP, the employee directory for cardholders and managers, an approval step and a reporting view. Accounting systems already match on their side, so the automation should prepare clean data for them rather than replace them.',
        },
        {
          type: 'list',
          items: [
            'In QuickBooks Online you match a downloaded transaction when a record already exists, and add it as a new record when none does. Intuit notes that matching "prevents duplicate entries" ([Intuit](' + QBO_MATCH + ')). Uploaded or forwarded receipts are shown with possible matches for a user to confirm ([Intuit](' + QBO_RECEIPTS + ')).',
            'Xero says its assistant reconciles a line automatically "only when it’s highly confident", suggests matches for the rest, and lets users check or change any automatic match ([Xero](' + XERO_RECONCILE + ')).',
            'NetSuite runs reconciliation rules on imported bank and credit card lines and leaves the rest for manual matching ([Oracle](' + NS_IMPORT + ')). It can also import corporate card charges for expense reporting, and documents a direct American Express connection through its AMEX Corporate Card Integration SuiteApp ([Oracle](' + NS_CARD + ')).',
            'Microsoft Dynamics 365 Business Central matches statement lines automatically within a date tolerance, lets users override or remove matches, and will not post a reconciliation that still has differences ([Microsoft](' + BC_RECONCILE + ')).',
          ],
        },
        {
          type: 'p',
          text: 'Whatever the tools, the sync needs the same safeguards. Use scheduled imports, events from the card platform, or both, but expect the same transaction to arrive twice and its status to change. Make the posting step idempotent: a retried request must not create a second entry. Stripe describes this as being able to "safely repeat the request without risk of creating a second object" ([Stripe](' +
            STRIPE_IDEMPOTENCY +
            ')). Store the accounting reference next to the source ID, alert someone when a sync fails (see [monitoring automations after launch](/blog/ai-automation-monitoring)), and compare counts and totals between source and destination after each run, as described in our guide to [data reconciliation between systems](/blog/data-reconciliation-between-systems). Receipts arriving by email can be handled as in our [shared inbox automation](/blog/shared-inbox-automation) guide.',
        },
      ],
    },
    {
      heading: 'Security and financial controls',
      blocks: [
        {
          type: 'list',
          items: [
            '**Least privilege.** The automation reads card data and writes only to its own queue and to approved accounting fields. It cannot issue cards, change limits or pay anyone.',
            '**Separation of duties.** NIST describes separation of duty as the principle that "no user should be given enough privileges to misuse the system on their own" ([NIST](' + NIST_SOD + ')). The cardholder does not approve their own exceptions, and the step that proposes a match is not the one that approves and posts it.',
            '**Source records stay untouched.** Corrections happen in the reconciliation record or the ledger, never by editing the card feed.',
            '**Protected receipts.** Receipts can contain personal and card details. Store them with access limited to finance and the cardholder, and keep them for the period your policy and advisers require.',
            '**A full audit trail.** Who proposed, confirmed, changed or rejected each match, with the evidence and a reason.',
            '**Payments are out of scope.** Reconciliation automation does not authorize card payments, reimbursements or changes to bank details. Bank-detail changes need their own verification, as covered in our [vendor onboarding automation](/blog/vendor-onboarding-automation) guide.',
          ],
        },
      ],
    },
    {
      heading: 'Metrics for corporate card reconciliation automation',
      blocks: [
        {
          type: 'p',
          text: 'Start by defining the population. Eligible transactions are settled charges in the period that your policy says need a receipt. Refunds and reversals are reconciled to their original charge but left out of the receipt population, and charges your policy exempts from receipts are counted separately.',
        },
        {
          type: 'table',
          caption: 'Metrics and formulas',
          head: ['Metric', 'Formula'],
          rows: [
            ['Receipt matching rate', 'Eligible transactions with a verified receipt ÷ eligible settled transactions × 100'],
            ['Missing receipt rate', 'Eligible transactions with no receipt at the cutoff ÷ eligible transactions × 100'],
            ['Unmatched transaction rate', 'Transactions in the exception queue ÷ eligible transactions × 100'],
            ['Duplicate warning rate', 'Possible-duplicate flags ÷ receipts submitted × 100'],
            ['Exception resolution time', 'Median days from exception raised to resolution'],
            ['Review time per transaction', 'Total finance review minutes ÷ transactions reviewed'],
            ['Reconciled before close', 'Transactions with a final decision by the close date ÷ settled transactions × 100'],
            ['Accounting correction rate', 'Synced records later corrected ÷ synced records × 100'],
            ['Backlog', 'Open exceptions older than your deadline, by owner'],
          ],
        },
        {
          type: 'p',
          text: '**Hypothetical example** (not client data). A month has 400 settled charges. 12 are refunds or reversals and 18 are exempt from receipts under the company’s policy, leaving 370 eligible. 333 have a verified receipt, a receipt matching rate of 90%. The other 37 are exceptions: 22 missing receipts, 7 amount mismatches, 4 possible duplicates and 4 ambiguous matches. The missing receipt rate is about 6%. Separately, 9 receipts match no charge. If the missing receipts cluster on two cardholders, the fix is a conversation, not a new rule.',
        },
      ],
    },
    {
      heading: 'How to implement corporate card reconciliation automation',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Audit the current process.** Who imports, who chases, who codes, who posts, and where it waits. Our guide on [how to scope an AI project](/blog/how-to-scope-an-ai-project) helps turn this into a one-page brief.',
            '**List card providers and accounting systems,** and how each exports data.',
            '**Name the source of truth** for transactions (the card platform) and for entries (the ledger).',
            '**Standardize fields** on both sides, including source IDs and status.',
            '**Set up receipt intake** through the channels cardholders already use.',
            '**Write matching rules** and tolerances, and the status model.',
            '**Add duplicate and exception checks.**',
            '**Assign owners, deadlines and escalation** for each exception type.',
            '**Connect approved records to accounting,** idempotently.',
            '**Test the hard cases:** refunds, reversals, splits, foreign currency, pending changes, missing receipts and re-imported files.',
            '**Run in parallel** with the current process for at least one close.',
            '**Measure** match accuracy, exceptions and review time.',
            '**Expand** to more cards or entities only when the numbers hold.',
          ],
        },
        {
          type: 'p',
          text: 'If you use one card platform with its own expense tool and a supported accounting connection, its built-in matching may be enough. Custom workflow automation is worth it when you have several card issuers or entities, a mix of expense tools, an ERP without good card handling, or reconciliation rules the tools cannot express. Our guide to [document extraction accuracy](/blog/document-extraction-accuracy) explains how to check the receipt data the matching depends on, and [business reporting automation](/blog/how-to-automate-business-reporting) shows how to turn the metrics into a regular report.',
        },
      ],
    },
    {
      heading: 'Conclusion: resolve what is clear, expose what is not',
      blocks: [
        {
          type: 'p',
          text: 'The aim of corporate card reconciliation automation is not to mark every transaction as reconciled. It is to resolve clear matches consistently, surface uncertainty early, send each exception to the person who can answer it, and keep a reliable record of what was reviewed and posted.',
        },
        {
          type: 'p',
          text: 'Clickmasters builds this kind of workflow around the card platforms and accounting systems you already use; we are not an accounting software provider, and we do not audit or certify financial records. Our [AI automation for finance and accounting](/industries/ai-automation-for-finance-accounting) page shows where it fits in the wider finance function. The build draws on our [AI workflow automation](/services/ai-workflow-automation) for routing and approvals, [data and integration](/services/data-and-integration) for feeds and syncs, and [business process automation services](/services/business-process-automation) for the end-to-end process. To find out whether your card process is a good first candidate, book a [free automation audit](/free-automation-audit).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is corporate card reconciliation?',
      answer:
        'It is the process of confirming that every company card charge is supported by a receipt or other evidence, correctly coded and recorded once in the accounting system, with any difference explained and a decision recorded.',
    },
    {
      question: 'Can AI match receipts to card transactions?',
      answer:
        'AI can read receipts and propose matches based on amount, date, merchant and card details. A proposal is not a verified match: clear cases can be confirmed by your rules, and uncertain or ambiguous ones need a person.',
    },
    {
      question: 'How do you reconcile a card transaction with no receipt?',
      answer:
        'Send it to the cardholder with a deadline and a simple way to upload the receipt or explain. If the receipt is lost, follow your policy, which may allow a signed missing-receipt declaration approved by a manager, or treat the charge as personal.',
    },
    {
      question: 'What happens when a receipt amount differs from the card charge?',
      answer:
        'The match is held as an exception. Common causes are tips, fuel or hotel holds, foreign exchange and fees. Differences within your stated tolerance can be accepted by rule; larger ones need an explanation and a reviewer.',
    },
    {
      question: 'Can one receipt match multiple transactions?',
      answer:
        'Yes, for example a deposit and a final payment, or an order charged in several shipments. The workflow should allow one receipt to be linked to several charges, with a person confirming the link.',
    },
    {
      question: 'How do automated systems detect duplicate receipts?',
      answer:
        'They compare file fingerprints to catch the same file uploaded twice, and compare merchant, date, amount and receipt number to catch the same receipt in a different file or from another person. Flags go to a reviewer; they are not proof of misuse.',
    },
    {
      question: 'Can card reconciliation connect to Xero or QuickBooks?',
      answer:
        'Yes. Both accept credit card transactions through feeds and support matching on their side. An automation can prepare approved, coded records and receipts for them through their supported connections, after checking what your plan and card provider support.',
    },
    {
      question: 'Does reconciliation automation replace finance review?',
      answer:
        'No. It removes the searching, chasing and first-pass coding. Finance still confirms uncertain matches, decides on exceptions and coding, approves what is posted and signs off the reconciliation.',
    },
  ],
  related: [
    { href: '/industries/ai-automation-for-finance-accounting', label: 'AI automation for finance and accounting' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/products/ai-finance-accounting/ai-expense-management-software', label: 'AI expense management software' },
    { href: '/blog/data-reconciliation-between-systems', label: 'Data reconciliation between systems' },
    { href: '/blog/duplicate-invoice-detection-automation', label: 'Duplicate invoice detection automation' },
  ],
  sources: [
    { label: 'Intuit, can’t find downloaded transactions in QuickBooks', url: QBO_POSTED, checked: '2026-12-19' },
    { label: 'Intuit, match online bank transactions in QuickBooks Online', url: QBO_MATCH, checked: '2026-12-19' },
    { label: 'Intuit, upload receipts and bills to QuickBooks Online', url: QBO_RECEIPTS, checked: '2026-12-19' },
    { label: 'Xero, Bank Feeds API specification (OpenAPI)', url: XERO_FEEDS, checked: '2026-12-19' },
    { label: 'Xero, reconcile bank transactions', url: XERO_RECONCILE, checked: '2026-12-19' },
    { label: 'Oracle NetSuite, bank data import', url: NS_IMPORT, checked: '2026-12-19' },
    { label: 'Oracle NetSuite, intelligent transaction matching', url: NS_MATCHING, checked: '2026-12-19' },
    { label: 'Oracle NetSuite, format profiles for corporate card expenses', url: NS_CARD, checked: '2026-12-19' },
    { label: 'Microsoft Learn, reconcile bank accounts in Business Central', url: BC_RECONCILE, checked: '2026-12-19' },
    { label: 'Workday, automated receipt and credit card matching', url: WORKDAY_MATCH, checked: '2026-12-19' },
    { label: 'Ramp Support, transaction receipt matching', url: RAMP_MATCHING, checked: '2026-12-19' },
    { label: 'Ramp, missing receipt affidavits', url: RAMP_AFFIDAVIT, checked: '2026-12-19' },
    { label: 'Brex Support, receipts for expenses', url: BREX_RECEIPTS, checked: '2026-12-19' },
    { label: 'Expensify Help, why expenses duplicate', url: EXPENSIFY_DUPES, checked: '2026-12-19' },
    { label: 'Make, validate expense reports against policy (template)', url: MAKE_TEMPLATE, checked: '2026-12-19' },
    { label: 'Capital One, what is this credit card charge?', url: CAPONE_CHARGE, checked: '2026-12-19' },
    { label: 'Capital One, pending transactions', url: CAPONE_PENDING, checked: '2026-12-19' },
    { label: 'Visa, exchange rate calculator', url: VISA_FX, checked: '2026-12-19' },
    { label: 'IRS, Publication 463', url: IRS_463, checked: '2026-12-19' },
    { label: 'Stripe API, idempotent requests', url: STRIPE_IDEMPOTENCY, checked: '2026-12-19' },
    { label: 'NIST CSRC glossary, separation of duty', url: NIST_SOD, checked: '2026-12-19' },
  ],
};
