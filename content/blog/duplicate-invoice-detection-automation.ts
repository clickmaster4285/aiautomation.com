// content/blog/duplicate-invoice-detection-automation.ts
// Research, keyword ownership and sources: DUPLICATE_INVOICE_DETECTION_AUTOMATION_SEO_AUDIT.md (repo root, 16 Dec 2026)
// and content/seo-content/blog-duplicate-invoice-detection-automation-seo/ (02 competitors, 03 keywords, 06 evidence, fact check).
// Primary keyword: "duplicate invoice detection automation" (informational with commercial investigation). Angle: a
// layered, explainable check that asks whether a new invoice is one already received, recorded, approved or paid:
// normalize, resolve supplier identity, exact rules first, near-match scoring with visible reasons, a register of
// cleared pairs, a reviewer decision, and a second check before the payment run.
// Supports three destinations: /services/data-and-integration (intake, supplier master, ERP and payment status kept
// consistent), /services/ai-agent-development (case summaries and evidence gathering, never approval or release),
// /services/robotic-process-automation (legacy systems and portals only, API first).
// Keyword boundaries (owned elsewhere: body or anchor text only, never in title, H1, H2s, H3s, keywords or FAQ
// questions): bare "duplicate invoice detection", "accounts payable automation", "three-way matching automation",
// "purchase order invoice matching", "invoice approval workflow", "invoice data extraction" (ai-invoice-processing-
// software product page: do not link it, merge B1-6 pending); "invoice fraud" headings and the FAQs "Can invoice
// automation prevent duplicate payments?" / "Can it protect us from invoice fraud?" (/solutions/invoice-automation);
// "document extraction accuracy" (blog). Do not reuse the invoice-automation page's FBI/AFP figures or the three-way
// matching post's Washington State Auditor quotes.
// Evidence rules: no duplicate-payment rates, average losses or recovery percentages; SAP Concur facts are from the
// Standard Edition audit-rule page only; D365 Finance scope (same vendor, fiscal year) not documented; QuickBooks and
// Xero behavior not verified, so not mentioned. Examples, weights and thresholds are illustrative. No Clickmasters
// clients. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/duplicate-invoice-detection-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

const USC_3351 = 'https://www.law.cornell.edu/uscode/text/31/3351';
const SAP_CONCUR_AUDIT = 'https://help.sap.com/docs/CONCUR_INVOICE/a6206255684440caa35c329b87b4945c/8b57f55470891014bbdd65f9448c9095.html?locale=en-US&state=PRODUCTION&version=2026_03';
const BC_EXT_DOC = 'https://learn.microsoft.com/en-us/dynamics365/business-central/across-enter-external-document-numbers';
const D365_VENDOR_INVOICES = 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoices-overview';
const ORACLE_FUSION_DUP = 'https://docs.oracle.com/en/cloud/saas/financials/25d/fappp/how-can-i-find-duplicate-invoices-without-considering-the.html';
const ORACLE_LEGACY_DUP = 'https://docs.oracle.com/cd/A60725_05/html/comnls/us/ap/duplinv.htm';
const NFI_GUIDANCE = 'https://www.gov.uk/guidance/national-fraud-initiative-additional-public-services';
const NIST_LEVENSHTEIN = 'https://xlinux.nist.gov/dads/HTML/Levenshtein.html';
const FIPS_180_4 = 'https://nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf';
const IC3_2020 = 'https://www.ic3.gov/media/2020/200406.aspx';
const GAO_GREEN_BOOK = 'https://www.gao.gov/assets/gao-14-704g.pdf';
const AWS_IDEMPOTENCY = 'https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/';

export const duplicateInvoiceDetectionAutomation: BlogArticle = {
  slug: 'duplicate-invoice-detection-automation',
  title: 'Duplicate Invoice Detection Automation Guide | Clickmasters',
  metaDescription:
    'Duplicate invoice detection automation that holds up: normalize invoice data, flag exact and near matches, cut false positives and review before payment.',
  keywords:
    'duplicate invoice detection automation, duplicate invoice prevention, duplicate payment prevention, duplicate payments in accounts payable, duplicate invoice checking, near-duplicate invoice detection, accounts payable duplicate invoice detection, duplicate vendor invoice, AP automation controls, invoice duplicate checker',
  h1: 'Duplicate Invoice Detection Automation: Match, Review, Then Pay',
  excerpt:
    'How to build a layered check that asks one question of every new invoice: have we already received, recorded, approved or paid this? Normalization, supplier identity, exact and near matching, false positives, reviewer decisions and a final check before the payment run.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-16',
  dateModified: '2026-12-23',
  readMinutes: 17,
  intro: [
    'A supplier emails an invoice to accounts payable. A week later, with no payment yet, they upload the same invoice to your supplier portal. Someone keys the first copy as “INV-20417” and the second as “20417”. The accounting system compares invoice numbers, sees two different values, and lets both through. Both get approved. Both get paid.',
    'Nobody did anything unusual. The supplier was chasing payment, two channels were open, and the system’s check looked for an exact match that never came. Small differences are what let repeat invoices slip past. Think of a reformatted reference, a supplier set up twice, a date that moved, or an amount keyed with two digits swapped.',
    'Catching the second copy before payment is far easier than recovering money afterward. **Duplicate invoice detection automation** puts a layered check in front of approval and payment. It standardizes the data and compares each new invoice with what is already in the system. It explains why a pair looks similar and sends uncertain cases to a person. This guide shows finance teams how to design that check, from the fields to compare to the controls that run before money leaves.',
  ],
  keyTakeaways: [
    'Duplicate detection asks one question: is this invoice one we have already received, recorded, approved or paid?',
    'Exact invoice-number checks miss reformatted references, duplicate supplier records and keying errors. Normalize data and resolve supplier identity first.',
    'Separate exact duplicates, near duplicates and suspicious matches, and give each its own action.',
    'A similarity score ranks pairs for review. It does not prove a duplicate, and it never proves fraud.',
    'Record why a lookalike was cleared, so the same pair is not flagged again without new evidence.',
    'Run the check before approval and again before the payment run. Never delete flagged invoices automatically.',
  ],
  sections: [
    {
      heading: 'What is duplicate invoice detection automation?',
      blocks: [
        {
          type: 'p',
          text: 'Duplicate invoice detection automation is a set of rules and workflow steps that compares every new supplier invoice with invoices already received, recorded, approved or paid. It flags pairs that look like the same bill and holds them for review before they can be paid. In accounts payable duplicate invoice detection, the output is not a verdict. It is a flag, the evidence behind it, and a decision someone records.',
        },
        {
          type: 'p',
          text: 'It sits next to several related checks. They answer different questions:',
        },
        {
          type: 'table',
          caption: 'Related accounts payable checks and what each one asks',
          head: ['Check', 'The question it answers'],
          rows: [
            ['Duplicate invoice detection', 'Is this invoice one we have already received, recorded, approved or paid?'],
            ['Duplicate payment detection', 'Has the same obligation been paid twice, usually found after payment?'],
            ['Invoice data extraction', 'Were the invoice fields read correctly from the document?'],
            ['Purchase-order matching', 'Does the invoice agree with what was ordered and received?'],
            ['Supplier verification', 'Is this supplier who they say they are, with verified bank details?'],
            ['Fraud investigation', 'Was a false or altered invoice submitted on purpose?'],
          ],
        },
        {
          type: 'p',
          text: 'These checks feed each other, but they are not the same. A perfectly extracted invoice can still be a duplicate. If extraction is your weak point, see our guide on how to [verify AI-extracted invoice fields](/blog/document-extraction-accuracy). A matched purchase order does not prove the invoice is new. And a flagged pair is a possible duplicate until someone confirms it. Many duplicates are honest mistakes. Similarity alone never establishes fraud.',
        },
        {
          type: 'p',
          text: 'Why bother before payment? Under US federal law, “any duplicate payment” counts as an improper payment ([31 U.S.C. § 3351](' +
            USC_3351 +
            ')). That definition applies to federal agencies, but the logic holds for any business: once the money has gone, you are asking a supplier for it back.',
        },
      ],
    },
    {
      heading: 'Why duplicate payments in accounts payable slip past exact matches',
      blocks: [
        {
          type: 'p',
          text: 'Many accounting systems have a basic duplicate check, and it helps. The problem is what “basic” means. The UK’s National Fraud Initiative, which matches public-sector payment data, says plainly that “accounting systems can only carry out basic checks” ([UK National Fraud Initiative](' +
            NFI_GUIDANCE +
            ')). Built-in checks are typically narrow and exact:',
        },
        {
          type: 'list',
          items: [
            'SAP Concur Invoice’s “Is Duplicate” audit check, in the Standard Edition, compares the vendor, the invoice number and the invoice status ([SAP Help](' +
              SAP_CONCUR_AUDIT +
              ')).',
            'Business Central “checks vendor ledger entries for the same external document number, document type, and pay-to vendor”. A matching entry that is not reversed prevents posting ([Microsoft Learn](' +
              BC_EXT_DOC +
              ')).',
            'Dynamics 365 Finance can stop workflow submission when an invoice number already exists on a posted invoice. That needs its “Check the invoice number used” parameter set to “Reject duplicate” ([Microsoft Learn](' +
              D365_VENDOR_INVOICES +
              ')).',
            'Oracle Fusion Payables offers an optional extra check on “the combination of the supplier, invoice type, amount, currency, and date” ([Oracle documentation](' +
              ORACLE_FUSION_DUP +
              ')).',
          ],
        },
        {
          type: 'p',
          text: 'Checks like these are worth turning on. But anything keyed on an exact invoice number and one vendor record misses the cases below. Oracle’s older Payables help gave examples: different supplier names, or invoice numbers in different case, such as “abc123 and ABC123” ([Oracle Payables help, legacy release](' +
            ORACLE_LEGACY_DUP +
            ')).',
        },
        {
          type: 'table',
          caption: 'Scenarios that exact matching misses',
          head: ['Scenario', 'Why exact matching misses it', 'Additional evidence to compare', 'Recommended action'],
          rows: [
            ['Same invoice by email and supplier portal', 'Keyed twice, often with different formats', 'Document hash, amount, date, PO', 'Hold the second copy; link it to the first'],
            ['Invoice number reformatted', '“INV-0042”, “42” and “inv 42” are different strings', 'Normalized number, amount, supplier', 'Normalize before comparing'],
            ['Supplier name spelled differently', 'Name used as a key, or two records created', 'Tax ID, bank account, address', 'Resolve to one supplier master record'],
            ['Same supplier under two vendor IDs', 'Checks only run within one vendor ID', 'Tax ID, bank details, remit-to address', 'Compare across vendor IDs; merge records'],
            ['Same invoice with a changed date', 'Date is part of the match key', 'Number, amount, PO, line items', 'Use a date window, not exact equality'],
            ['Amount slightly altered', 'Amount must match exactly', 'Number, PO, line items, tax', 'Use an amount tolerance in the same currency'],
            ['Reissued or corrected invoice', 'New number, or same number with a suffix', 'Credit note, reference to the original', 'Review; pay only the valid version'],
            ['Credit notes and reversals', 'Negative amounts or reversed entries confuse rules', 'Document type, linked invoice', 'Match credits to their invoices'],
            ['Legitimate monthly invoice', 'Not missed, but wrongly flagged', 'Contract, service period, sequence', 'Clear with a recorded reason'],
            ['Across entities or systems', 'Each entity or system checks only its own records', 'Supplier tax ID, amount, document hash', 'Compare across the group before payment'],
          ],
        },
      ],
    },
    {
      heading: 'Which fields duplicate invoice checking should compare',
      blocks: [
        {
          type: 'p',
          text: 'No single field is enough in every case. Good duplicate invoice checking uses a few strong identifiers to find candidates and supporting signals to decide how likely a pair is to be a repeat.',
        },
        {
          type: 'table',
          caption: 'Invoice fields and their role in duplicate checks',
          head: ['Field', 'Role', 'Why it matters', 'Watch out for'],
          rows: [
            ['Supplier ID', 'Strong, once resolved', 'Groups invoices from one supplier', 'Duplicate supplier records split the history'],
            ['Supplier legal name', 'Supporting', 'Helps resolve identity', 'Abbreviations, “Inc.” vs “Incorporated”, spelling'],
            ['Tax or registration ID', 'Strong, where available and appropriate', 'Links duplicate supplier records', 'Not on every invoice; treat as sensitive'],
            ['Invoice number', 'Strong, after normalization', 'The supplier’s own reference', 'Formats, prefixes, leading zeros, misreads'],
            ['Normalized invoice number', 'Strong', 'Removes formatting noise', 'Over-normalizing can merge distinct numbers'],
            ['Invoice date', 'Supporting', 'Repeats usually sit close in time', 'Re-dated resubmissions'],
            ['Due date', 'Weak', 'Context for urgency', 'Often derived from terms'],
            ['Currency', 'Required context', 'Amounts only compare in one currency', 'Converted amounts drift'],
            ['Gross, net and tax amounts', 'Strong together', 'Repeats usually have the same totals', 'Recurring charges have identical amounts too'],
            ['Purchase order number', 'Supporting', 'Same PO and same amount is a strong signal', 'One PO can have many valid invoices'],
            ['Line-item descriptions', 'Supporting', 'Shows whether the same goods or services are billed', 'Recurring services repeat lines legitimately'],
            ['Document hash or fingerprint', 'Strong for exact copies only', 'Identical file means identical document', 'A rescan or re-export changes it'],
            ['Source and receipt time', 'Context', 'Shows the same bill arriving through two channels', 'Not evidence on its own'],
            ['Invoice status', 'Required context', 'Received, approved, posted, canceled', 'Canceled records still need checking'],
            ['Payment status', 'Required context', 'Decides whether you hold or recover', 'Must be current, not last night’s copy'],
          ],
        },
        {
          type: 'p',
          text: 'Normalization makes these comparisons fair. Typical rules: trim spaces, ignore case, strip punctuation and common prefixes such as “INV”, remove leading zeros, and standardize dates and supplier names. Keep the original value too. The normalized copy is for matching, not for the record.',
        },
        {
          type: 'p',
          text: 'Supplier identity matters most. If one supplier exists twice in your vendor master, every check that runs “within the same vendor” is blind to half its invoices. The National Fraud Initiative names this directly: “multiple occurrences of the same trade creditor with different reference numbers” ([UK National Fraud Initiative](' +
            NFI_GUIDANCE +
            ')). Preventing duplicate suppliers at setup is covered in our guide to [vendor onboarding automation](/blog/vendor-onboarding-automation).',
        },
      ],
    },
    {
      heading: 'Exact, near-duplicate and suspicious matches',
      blocks: [
        {
          type: 'p',
          text: 'Sort flagged pairs into three categories, each with its own response. These are workflow categories for your team, not accounting standards.',
        },
        {
          type: 'table',
          caption: 'Three categories of flagged invoice pairs',
          head: ['Category', 'What it looks like', 'Typical response'],
          rows: [
            ['Exact duplicate', 'Same supplier identity, same invoice reference and amount, and the first copy already received or processed', 'Stop the second copy; link it to the original; reviewer confirms'],
            ['Near duplicate', 'Supplier appears the same; reference differs slightly; amount and date are close; document or lines may match', 'Hold for review with matching and differing fields shown'],
            ['Suspicious match', 'Several signals point to a repeat, but supplier identity or payment details are inconsistent, or evidence is incomplete', 'Hold; investigate supplier and payment details before anything else'],
          ],
        },
        {
          type: 'p',
          text: 'The suspicious category matters because a repeat invoice with different bank details is a different risk from an honest resubmission. It may still be innocent, such as a supplier that changed banks. But it should never be cleared by the invoice reviewer alone.',
        },
      ],
      subsections: [
        {
          heading: 'When a duplicate vendor invoice is really a correction',
          blocks: [
            {
              type: 'p',
              text: 'Suppliers reissue invoices to fix a price, a tax amount or a PO reference. The new copy can look exactly like a duplicate vendor invoice. The right response is to pay the correct version once. Confirm which one is valid, make sure the wrong one is canceled or credited, and link the two in the record.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How to design a duplicate invoice detection automation workflow',
      blocks: [
        {
          type: 'figure',
          src: `${IMG}/duplicate-check-flow-1920.webp`,
          srcSet: srcSet('duplicate-check-flow'),
          alt: 'Duplicate invoice check in six stages, each with an exit path: the invoice is received and its original file and hash are stored, and a file already received is linked to the first copy and held; fields are extracted and normalized, and low-confidence or missing fields go to a person before matching; the supplier is resolved to one master record, and an unknown or ambiguous supplier goes to the supplier master owner; exact rules check supplier, invoice reference and amount, and an exact match is held for a reviewer to confirm; near matches are scored on number, name, amount, date, purchase order and lines, and a similar pair above the threshold is held with its matching and differing fields; the decision is recorded and cleared invoices go to approval and a final batch check, while an invoice with changed payment details or an open flag is not paid until resolved.',
          width: 1920,
          height: 2721,
        },
        {
          type: 'p',
          text: 'A reliable check runs the same way for every invoice, whichever channel it came through. Here is an end-to-end design:',
        },
        {
          type: 'table',
          caption: 'Duplicate invoice workflow, step by step',
          head: ['Step', 'Input', 'Automated check', 'Output', 'Human involvement'],
          rows: [
            ['1. Receive', 'Email, upload, portal, EDI', 'Log source and time', 'Intake record', 'None'],
            ['2. Preserve', 'Original file', 'Store the file and its hash', 'Unchanged source document', 'None'],
            ['3. Identify', 'Intake record', 'Assign an internal invoice ID', 'Unique internal reference', 'None'],
            ['4. Extract', 'Document', 'Propose header and line fields', 'Proposed fields with confidence', 'Low-confidence fields reviewed'],
            ['5. Normalize', 'Proposed fields', 'Standardize numbers, dates, names, currency', 'Comparable values; originals kept', 'None'],
            ['6. Resolve supplier', 'Supplier details', 'Match to the approved supplier master', 'One supplier identity', 'Unknown or ambiguous suppliers reviewed'],
            ['7. Gather history', 'Supplier identity', 'Pull related invoices across vendor IDs, entities and systems', 'Candidate set', 'None'],
            ['8. Exact rules', 'Candidate set', 'Hash match; same supplier, number, amount', 'Exact matches', 'Reviewer confirms'],
            ['9. Near-match checks', 'Candidate set', 'Similarity on number, name, amount, date, PO, lines', 'Near matches with reasons', 'None yet'],
            ['10. Prioritize', 'Matches', 'Score and rank by evidence and value', 'Review queue order', 'None'],
            ['11. Route', 'Flagged pair', 'Send to an AP reviewer with evidence', 'Open case', 'Reviewer decides'],
            ['12. Record', 'Decision', 'Store decision, reason, reviewer, time', 'Audit entry', 'Reviewer'],
            ['13. Release', 'Cleared invoice', 'Only eligible invoices continue', 'Normal approval path', 'Approvers as usual'],
            ['14. Keep history', 'All of the above', 'Retain evidence and decisions', 'Auditable trail', 'Periodic review'],
          ],
        },
        {
          type: 'p',
          text: 'The system must stop and wait for a person at four points. They are low-confidence extracted fields, an unresolved supplier, any flagged pair, and a flagged invoice whose payment details differ from the supplier master. Everything else can run unattended, with logs.',
        },
        {
          type: 'p',
          text: 'Mapping the rest of your purchasing process too? Our guides to the [purchase requisition approval workflow](/blog/purchase-requisition-approval-workflow) and [how to automate a business process](/blog/how-to-automate-a-business-process) cover the steps before and around it.',
        },
      ],
    },
    {
      heading: 'How near-duplicate matching and similarity scoring work',
      blocks: [
        {
          type: 'p',
          text: 'Near-duplicate invoice detection compares fields that are close rather than equal. Each method catches a different kind of difference:',
        },
        {
          type: 'list',
          items: [
            '**Exact field matching** for values that should be identical, such as currency or a resolved supplier ID.',
            '**Normalized string matching**, so “INV-0042” and “inv 42” compare as equal.',
            '**Edit distance**, defined by NIST as “the smallest number of insertions, deletions, and substitutions required to change one string” into another ([NIST, Levenshtein distance](' +
              NIST_LEVENSHTEIN +
              ')). An invoice number one character away from an existing one is worth a look.',
            '**Token-based name comparison**, so “Northgate Packaging Supply Inc.” and “Packaging Supply Northgate” share most of their words.',
            '**Date proximity**, such as within a window your data supports.',
            '**Amount tolerance**, within the same currency only.',
            '**Purchase order comparison**, to see whether two invoices claim the same order.',
            '**Line-item similarity**, to see whether the same goods or services are billed.',
            '**Document fingerprinting**, using a hash of the file. NIST’s hash standard notes that “any change to a message will, with a very high probability, result in a different message digest” ([NIST FIPS 180-4](' +
              FIPS_180_4 +
              ')). So a hash catches identical files, but a rescan or re-export of the same invoice gets a new hash.',
            '**Cross-vendor comparison**, to catch the same invoice recorded under two supplier records.',
          ],
        },
        {
          type: 'p',
          text: 'A similarity score combines these signals to rank pairs for review. It should come with its reasons: which fields matched, which differed, and by how much. A score without reasons asks the reviewer to trust a number. A score with reasons lets them check the evidence in seconds.',
        },
        {
          type: 'p',
          text: '**Hypothetical example.** These invoices are fictional, as are the supplier and the weights. Two invoices arrive through different channels:',
        },
        {
          type: 'table',
          caption: 'Hypothetical invoice pair and how each field compares',
          head: ['Field', 'Invoice A (email)', 'Invoice B (supplier portal)', 'Result'],
          rows: [
            ['Supplier', 'Northgate Packaging Supply Inc.', 'Northgate Packaging Supply', 'Same supplier master record after name normalization'],
            ['Invoice number', 'INV-20417', 'INV-204l7 (lowercase L keyed for 1)', 'One character apart'],
            ['Invoice date', 'March 3, 2026', 'March 5, 2026', '2 days apart'],
            ['Amount (USD)', '$4,812.50', '$4,821.50', '$9.00 apart, about 0.19%'],
            ['Purchase order', 'PO-7781', 'PO-7781', 'Match'],
            ['Line items', '4 lines', 'Same 4 descriptions and quantities', 'Match'],
            ['Bank details', 'Matches supplier master', 'Matches supplier master', 'No change'],
          ],
        },
        {
          type: 'table',
          caption: 'Illustrative scoring (example weights only, calibrate on your own data)',
          head: ['Signal', 'Example weight', 'This pair'],
          rows: [
            ['Same resolved supplier', '30', '30'],
            ['Invoice number within 1 edit after normalization', '25', '25'],
            ['Same purchase order', '20', '20'],
            ['Amount within 0.5%, same currency', '15', '15'],
            ['Date within 7 days', '10', '10'],
            ['Total', '100', '100: top of the review queue'],
          ],
        },
        {
          type: 'p',
          text: 'The system flags the pair as a near duplicate and shows the reviewer why. The supplier, PO and lines are the same. The numbers differ by one character, which looks like a keying error, and the amounts are $9.00 apart. The likely story is that one amount was keyed with two digits swapped. The reviewer checks the original documents, confirms Invoice B is a repeat, and records the decision. Invoice A continues; Invoice B does not.',
        },
        {
          type: 'p',
          text: 'There is no universal scoring formula. Weights and thresholds must be tested on your own history: a set of known duplicates and a set of legitimate lookalikes, such as recurring bills. Lower the threshold and you catch more repeats but flag more legitimate invoices. Raise it and the reverse happens. Choose the balance on purpose, and recheck it as suppliers and volumes change.',
        },
      ],
    },
    {
      heading: 'How to reduce false positives',
      blocks: [
        {
          type: 'p',
          text: 'Many legitimate invoices look alike. If the check flags all of them, reviewers start clearing flags without reading them, and a real duplicate gets through with the rest.',
        },
        {
          type: 'table',
          caption: 'Common false positives and how to clear them',
          head: ['Potential false positive', 'Why it looks duplicated', 'Evidence needed to clear it'],
          rows: [
            ['Recurring monthly service', 'Same supplier, amount and lines every month', 'Different service period; matches the contract schedule'],
            ['Fixed rent or subscription', 'Identical amount on a regular cycle', 'Billing period on the invoice; contract terms'],
            ['Repeated purchase orders', 'Same items and prices on separate orders', 'Different PO numbers and receipts'],
            ['Identical unit prices', 'Same totals for the same quantity', 'Separate deliveries or receipts'],
            ['Split deliveries', 'Several invoices on one PO', 'Each invoice matches a different receipt; total stays within the PO'],
            ['Credit notes and corrected invoices', 'Same reference with a suffix or negative amount', 'Document type; link to the original; net position'],
            ['Several invoices on one day', 'Same supplier and date', 'Different numbers, amounts and lines'],
            ['Separate legal entities', 'Same supplier billing two companies', 'Different bill-to entity and PO'],
          ],
        },
        {
          type: 'p',
          text: 'Keep a register of cleared pairs. When a reviewer confirms two invoices are both legitimate, store the pair, the reason and the reviewer. The check should not flag that pair again unless something new appears, such as a changed amount or new bank details. For recurring charges, compare against the agreed schedule: a contract or obligation register makes this much easier, as our guide to [contract obligation tracking](/blog/contract-obligation-tracking) explains. Carrier bills are a special case: the same lane and amount can repeat every week, so the deciding key is the carrier and PRO number, as our guide to [auditing freight invoices before payment](/blog/freight-invoice-audit-automation) shows.',
        },
      ],
    },
    {
      heading: 'What should happen when an invoice is flagged?',
      blocks: [
        {
          type: 'list',
          items: [
            '**Confirmed duplicate.** Stop the duplicate record from going further. Keep the source document. Record which original it matches, the decision and the reviewer.',
            '**Possible duplicate.** Hold it from payment where your policy allows. Send it for review with the matching and differing fields side by side. Require a recorded decision before it moves.',
            '**Legitimate repeat.** Record why it is valid. Keep both records clearly distinct. Let the correct invoice continue through normal approval.',
            '**Uncertain supplier identity.** Route it to whoever owns the supplier master. Never treat a new or changed bank account on the invoice as evidence that the invoice is genuine.',
          ],
        },
        {
          type: 'p',
          text: 'Do not delete flagged invoices automatically. Deleting destroys evidence, hides patterns such as a supplier that resubmits every month, and turns a false positive into an unpaid supplier. Mark the record, link it, and keep it.',
        },
        {
          type: 'p',
          text: 'Bank-detail changes need their own control. The FBI’s 2020 warning on business email compromise advises: “Verify all payment changes and transactions in person or via a known telephone number” ([FBI IC3](' +
            IC3_2020 +
            ')). That check belongs to supplier verification, not to the duplicate reviewer. Invoice fraud detection is a wider job than duplicate matching, and a lookalike invoice is a reason to look, not a finding.',
        },
      ],
    },
    {
      heading: 'Where AI agents, RPA and integrations fit',
      blocks: [
        {
          type: 'p',
          text: 'Three kinds of automation help here, each with a different job. None of them replaces approval and payment controls.',
        },
      ],
      subsections: [
        {
          heading: 'AI agents: prepare the case, do not decide it',
          blocks: [
            {
              type: 'p',
              text: 'An AI agent can make each review faster. It can summarize a flagged pair, pull the related PO, receipts and earlier invoices, and explain which fields match and which differ. It can draft a reviewer note and an exception summary for approval. It should not approve, reject or release an invoice. Our [AI agent development](/services/ai-agent-development) work builds agents like this, with read access to the records they need and a person approving every consequential action. Before giving an agent access to finance systems, test it with our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist).',
            },
          ],
        },
        {
          heading: 'Integrations: keep supplier, invoice and payment data consistent',
          blocks: [
            {
              type: 'p',
              text: 'Duplicate checks are only as good as the history they can see. If the supplier master lives in one system, invoices in another and payment status in a third, the check needs all three, and current. Connecting intake channels, the supplier master, the ERP and the payment run is [data and integration](/services/data-and-integration) work. The goal is one supplier identity, one invoice history across entities, and payment status read at the moment it matters. For the wider pattern of keeping two systems of record in step, see our guide to [CRM and ERP integration](/blog/crm-erp-integration).',
            },
            {
              type: 'p',
              text: 'Make every step safe to run twice. If an intake job retries after a timeout, it must not create a second invoice record of its own. Amazon’s guidance on idempotent APIs describes the goal. An idempotent request can be retried with no additional side effects ([AWS Builders’ Library](' +
                AWS_IDEMPOTENCY +
                ')). A unique intake key per received document does this.',
            },
          ],
        },
        {
          heading: 'RPA: only where there is no reliable API',
          blocks: [
            {
              type: 'p',
              text: 'Some invoice history sits in legacy systems or supplier portals with no usable API. There, [robotic process automation](/services/robotic-process-automation) can read invoice and payment records through the screen, or pull exports on a schedule, so the duplicate check can see them. It is the fallback, not the first choice: screen automation breaks when the screen changes, so use an API wherever one exists. Our guide to [which processes suit RPA](/blog/processes-suitable-for-rpa) helps you decide.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Duplicate payment prevention: controls before the payment run',
      blocks: [
        {
          type: 'p',
          text: 'Checking at intake is not enough. Between receipt and payment, invoices are edited, suppliers are merged, and new copies arrive. Run a second check on the proposed payment batch, just before it is released:',
        },
        {
          type: 'list',
          items: [
            'Recheck every invoice in the batch against invoices already paid, including payments made in other entities or systems.',
            'Check for open duplicate flags. No invoice with an unresolved flag goes into the batch.',
            'Compare payee bank details with the verified supplier master. Hold any mismatch.',
            'Look for the same supplier, amount and reference appearing twice in one batch.',
            'Look for the same supplier and amount in this batch and the last few runs.',
            'Separate duties: the person who clears a duplicate flag should not be the person who releases the payment.',
          ],
        },
        {
          type: 'p',
          text: 'Separation of duties reduces risk, but it does not remove it. The US Government Accountability Office’s internal control standards make the point about management override. Segregation of duties helps, but management “cannot absolutely prevent it because of the risk of collusion” ([GAO-14-704G, 2014 edition](' +
            GAO_GREEN_BOOK +
            ')). That is why the duplicate check should keep its own record of decisions, independent of the people making them.',
        },
        {
          type: 'p',
          text: 'Together, these AP automation controls make the payment run the last line of defense rather than the only one. If you already run [invoice automation](/solutions/invoice-automation) with automated invoice matching, add the batch check as its final step.',
        },
      ],
    },
    {
      heading: 'How to measure duplicate invoice checks',
      blocks: [
        {
          type: 'p',
          text: 'Measure the check by what it catches, what it wrongly flags and how quickly flags are resolved. Do not report every flagged amount as savings. Only a confirmed duplicate that was stopped before payment is a prevented duplicate payment.',
        },
        {
          type: 'table',
          caption: 'Metrics for a duplicate invoice check',
          head: ['Metric', 'How to calculate it', 'Data source', 'What it tells you'],
          rows: [
            ['Flagged invoices', 'Invoices flagged ÷ invoices received, per period', 'Duplicate check log', 'Whether flag volume is manageable for reviewers'],
            ['Confirmed duplicate rate', 'Flags confirmed as duplicates ÷ flags reviewed', 'Reviewer decisions', 'How precise the rules are; low means too many false flags'],
            ['False-positive rate', 'Flags cleared as legitimate ÷ flags reviewed', 'Reviewer decisions', 'Which rules or suppliers to tune'],
            ['Duplicates caught before payment', 'Confirmed duplicates stopped before any payment', 'Decisions plus payment status', 'The value of the check, in confirmed cases'],
            ['Duplicates found after payment', 'Confirmed duplicates found after payment, by any route', 'Recovery cases, supplier statements', 'What the check is missing; review each one'],
            ['Review time', 'Median time from flag to decision', 'Case timestamps', 'Whether flags delay payment'],
            ['Flags by source channel', 'Flags grouped by email, portal, EDI, upload', 'Intake log', 'Which channel creates repeats'],
            ['Flags by supplier', 'Flags grouped by resolved supplier', 'Check log, supplier master', 'Suppliers to talk to, or records to merge'],
            ['Reopened cases', 'Cleared pairs later confirmed as duplicates ÷ cleared pairs', 'Decision history', 'Whether clearing decisions hold up'],
          ],
        },
        {
          type: 'p',
          text: 'Duplicates found after payment are the most important number. Each one is a case the check missed, so trace why. Common causes are an unmerged supplier record, a system the check could not see, or a threshold set too high. Reporting these alongside the rest of your finance metrics is easier with [automated business reporting](/blog/how-to-automate-business-reporting). Rules and data drift, so watch the check itself. Alert when flag volume jumps or drops, or when a source stops sending data, as our guide to [AI automation monitoring](/blog/ai-automation-monitoring) describes.',
        },
      ],
    },
    {
      heading: 'Rolling out duplicate invoice prevention, step by step',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Map every intake channel.** List every way invoices arrive: email inboxes, portals, EDI, paper scanning, staff uploads.',
            '**Review the supplier master.** Find suppliers recorded twice, using tax IDs, bank details and addresses, and decide how to merge them.',
            '**Inventory the history.** List where past invoices and payments live, across entities and systems, and how the check will read them.',
            '**Define normalization rules.** Write down how invoice numbers, names, dates and amounts are cleaned before comparison.',
            '**Define categories.** Agree what counts as an exact duplicate, a near duplicate and a suspicious match, and what happens to each.',
            '**Assemble test cases.** Collect known duplicates and known legitimate lookalikes from your own history.',
            '**Choose rules and thresholds.** Start with exact rules. Add near-match scoring and set thresholds using the test cases.',
            '**Run in monitor mode.** Flag invoices without holding them. Compare the flags with what reviewers would have decided.',
            '**Train reviewers.** Show them the evidence view, the decision options and how to record a reason.',
            '**Turn on holds.** Hold high-confidence flags first. Widen the scope as precision is proven.',
            '**Review regularly.** Check metrics, cleared pairs and post-payment duplicates every month, and tune.',
          ],
        },
        {
          type: 'p',
          text: 'Monitor mode is an easy step to skip. It shows the real flag volume before anyone’s payments are held, and it gives you a baseline for every metric above. For a broader view of where this check fits among your other automations, our [business process automation](/services/business-process-automation) and [AI workflow automation services](/services/ai-workflow-automation) cover the end-to-end process.',
        },
      ],
    },
    {
      heading: 'Common mistakes in duplicate invoice checks',
      blocks: [
        {
          type: 'list',
          items: [
            '**Checking only the invoice number.** Formatting alone defeats it.',
            '**Ignoring duplicate supplier records.** Checks that run within one vendor ID miss everything split across two.',
            '**No normalization.** Spaces, prefixes and leading zeros create false differences.',
            '**One threshold for every supplier.** High-volume recurring suppliers and one-off suppliers behave differently.',
            '**Every lookalike treated as fraud.** It damages supplier relationships and wastes investigation time.',
            '**Automatic deletion.** It destroys evidence and turns a false positive into an unpaid supplier.',
            '**No record of cleared pairs.** The same legitimate pair gets flagged every month.',
            '**Checking at intake only.** Duplicates that arrive or appear after intake reach the payment run.',
            '**Releasing invoices without a recorded decision.** There is no audit trail and no learning.',
            '**Ignoring credit notes.** Corrected invoices get paid alongside the originals.',
            '**No tuning.** Thresholds set once go stale as suppliers and volumes change.',
          ],
        },
        {
          type: 'p',
          text: 'Most of these come from treating the check as a single rule rather than a process. A simple invoice duplicate checker that compares numbers is a start. A process with normalization, supplier resolution, review and a payment-run check is what holds up.',
        },
      ],
    },
    {
      heading: 'Making duplicate invoice detection automation work',
      blocks: [
        {
          type: 'p',
          text: 'Effective duplicate invoice detection automation combines several things. It needs clean, normalized data and one supplier identity. It runs exact rules first, then explained near-match scoring. It keeps a register of cleared pairs, a recorded human decision for every flag, and a final check before payment. None of them works well alone.',
        },
        {
          type: 'p',
          text: 'Start with the evidence you already have. Pull a year of paid invoices, look for pairs that share a supplier, amount and a similar reference, and see what you find. That tells you where the gaps are before you build anything. If you are weighing several finance automations, our [AI strategy and advisory](/services/ai-strategy-advisory) work helps you order them. Our [finance and accounting automation](/industries/ai-automation-for-finance-accounting) page shows how they fit together. For related tools, see our [AI finance and accounting products](/products/ai-finance-accounting), and for invoice intake, our [document automation](/solutions/document-automation) solution.',
        },
        {
          type: 'callout',
          title: 'Map your duplicate invoice check with us',
          text: 'Book a [free automation audit](/free-automation-audit): a 30-minute call, no obligation. We map one workflow with you, such as how invoices reach your payment run, and give you a straight answer on where duplicates can slip through. You get a proposal only if it is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What causes duplicate invoices in the first place?',
      answer:
        'Many come from ordinary process gaps rather than bad intent. A supplier sends the same invoice by email and through a portal, resends it when payment is late, or reissues it with corrections. Inside the business, the same invoice may be keyed twice, or a supplier may exist under two records so earlier invoices are not visible.',
    },
    {
      question: 'What is a near-duplicate invoice?',
      answer:
        'A near-duplicate is an invoice that differs slightly from one already received but appears to bill the same goods or services. The difference might be a reformatted invoice number, a moved date, a small amount change or a variant of the supplier name. It needs review rather than an automatic decision.',
    },
    {
      question: 'Which fields are most useful for spotting a repeat invoice?',
      answer:
        'The strongest are the resolved supplier identity, the normalized invoice number, currency and amounts, and a file hash for identical copies. Invoice date, purchase order number and line items add supporting evidence. No single field is reliable on its own.',
    },
    {
      question: 'Why does our accounting system let some duplicates through?',
      answer:
        'Built-in checks are usually exact: same vendor record, same invoice number. Some systems offer optional extra checks on amount, currency and date. Anything reformatted, re-dated or recorded under a second supplier record can pass an exact check, which is why normalization and supplier resolution come first.',
    },
    {
      question: 'Can the same invoice number be used for a different amount?',
      answer:
        'Yes. A supplier may reuse a number by mistake, issue a corrected invoice under the same number, or run separate numbering for different entities. A matching number with a different amount should be reviewed, not rejected outright, and the reviewer should check whether one version replaces the other.',
    },
    {
      question: 'What should accounts payable do with a flagged invoice?',
      answer:
        'Hold it from payment where policy allows, and compare it with the matching invoice using the original documents. Record a decision with a reason: confirmed duplicate, legitimate repeat, or needs supplier or payment-detail checks. Never delete it, and never treat new bank details on it as proof that it is genuine.',
    },
    {
      question: 'When should the duplicate check run?',
      answer:
        'At least twice: at intake, before approval, and again on the proposed payment batch, just before release. Invoices are edited and new copies arrive between those points, so a check at intake alone misses some duplicates.',
    },
    {
      question: 'Can OCR or extraction errors cause duplicates to be missed?',
      answer:
        'Yes. A misread character in an invoice number or amount can make a repeat look new, and a misread supplier name can link it to the wrong record. Review low-confidence fields before matching, and use near-match checks that tolerate a one-character difference.',
    },
    {
      question: 'What happens if a duplicate has already been paid?',
      answer:
        'Treat it as a recovery case. Confirm the duplicate from the documents and payment records, ask the supplier for a refund or credit, and record the outcome. Then trace why the check missed it, such as an unmerged supplier record or a system the check could not see, and fix that gap.',
    },
  ],
  related: [
    { href: '/solutions/invoice-automation', label: 'Invoice automation' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/blog/document-extraction-accuracy', label: 'How to verify AI-extracted document fields' },
    { href: '/blog/vendor-onboarding-automation', label: 'Vendor onboarding automation' },
  ],
  sources: [
    { label: '31 U.S.C. § 3351, definitions (improper payment includes any duplicate payment), Legal Information Institute', url: USC_3351, checked: '2026-12-16' },
    { label: 'SAP Help, SAP Concur Invoice Standard Edition custom audit rules (Is Duplicate)', url: SAP_CONCUR_AUDIT, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Business Central: enter external document numbers', url: BC_EXT_DOC, checked: '2026-12-16' },
    { label: 'Microsoft Learn, Dynamics 365 Finance: vendor invoices overview', url: D365_VENDOR_INVOICES, checked: '2026-12-16' },
    { label: 'Oracle Fusion Cloud Financials 25D, finding duplicate invoices', url: ORACLE_FUSION_DUP, checked: '2026-12-16' },
    { label: 'Oracle Payables help (legacy release), duplicate invoices', url: ORACLE_LEGACY_DUP, checked: '2026-12-16' },
    { label: 'GOV.UK, National Fraud Initiative: additional public services', url: NFI_GUIDANCE, checked: '2026-12-16' },
    { label: 'NIST Dictionary of Algorithms and Data Structures, Levenshtein distance', url: NIST_LEVENSHTEIN, checked: '2026-12-16' },
    { label: 'NIST FIPS 180-4, Secure Hash Standard', url: FIPS_180_4, checked: '2026-12-16' },
    { label: 'FBI Internet Crime Complaint Center, public service announcement (April 6, 2020)', url: IC3_2020, checked: '2026-12-16' },
    { label: 'GAO-14-704G, Standards for Internal Control in the Federal Government (2014 edition)', url: GAO_GREEN_BOOK, checked: '2026-12-16' },
    { label: 'AWS Builders’ Library, making retries safe with idempotent APIs', url: AWS_IDEMPOTENCY, checked: '2026-12-16' },
  ],
};
