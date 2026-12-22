// content/blog/document-extraction-accuracy.ts
// Research, keyword ownership and sources: AI_DOCUMENT_PROCESSING_BLOG_SEO_AUDIT.md (repo root, 15 Dec 2026).
// Primary keyword: "document extraction accuracy" (with "validate extracted data", "AI document processing accuracy",
// "confidence score vs accuracy", "straight-through processing rate", "human in the loop document processing",
// "document processing pilot", "AI data extraction from documents").
// Why not "AI document processing": /products/ai-document-data-intelligence/ai-document-processing-software owns it
// (title and H1 "AI Document Processing Software, From Inbox to Filed Record"), and the other document product pages
// own IDP, "AI data extraction software", "document processing automation", OCR accuracy and invoice data extraction.
// This post owns the verification question those pages answer in one section each: how to prove extracted data is right.
// Do not use in title, H1 or H2s: "AI document processing software", "intelligent document processing", "invoice data
// extraction", "OCR accuracy", "document AI accuracy" (hub keyword: body text only).
// Do not repeat: the extraction page's eight validation points list, the processing page's eight stages and metrics
// list, the hub's accuracy section, or the invoice product's PO-mismatch walkthrough.
// Supports /services/data-and-integration, /services/custom-ai-development and /services/ai-workflow-automation.
// The worked example and the calibration figures are illustrative, not client data. No Clickmasters results or prices.
// No links in FAQ answers.
import type { BlogArticle } from './types';

const IMG = '/images/blog/document-extraction-accuracy';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const documentExtractionAccuracy: BlogArticle = {
  slug: 'document-extraction-accuracy',
  title: 'Document Extraction Accuracy: How to Prove It | Clickmasters',
  metaDescription:
    'Document extraction accuracy, proved on your own files: field-level tests, confidence checks, validation rules, review queues and a pilot scorecard.',
  keywords:
    'document extraction accuracy, validate extracted data, ai document processing accuracy, confidence score vs accuracy, straight-through processing rate, human in the loop document processing, document processing pilot, ai data extraction from documents',
  h1: 'Document Extraction Accuracy: How to Verify AI-Extracted Data',
  excerpt:
    'How to prove that AI-extracted document data is right before it reaches your accounting system, ERP or CRM: three numbers to measure, why confidence scores are not proof, the checks that catch errors, and a pilot scorecard.',
  ogImage: `${IMG}/og.webp`,
  category: 'Data and Integration',
  datePublished: '2026-12-15',
  dateModified: '2026-12-22',
  readMinutes: 13,
  intro: [
    'The promise of [AI document processing](/products/ai-document-data-intelligence/ai-document-processing-software) is simple: invoices, receipts, purchase orders and forms arrive, and the data lands in your systems without anyone typing it again. The catch is just as simple. If nobody can show the extracted data is right, someone ends up checking every field, and the re-entry has only changed its name.',
    'This guide is about that proof. It explains what document extraction accuracy actually measures, where errors come from, why a confidence score is not evidence, which checks catch what the model misses, and how to run a pilot that tells you which fields can flow straight through. It is written for finance and operations managers, owners and technical leads in US businesses that handle recurring documents.',
  ],
  keyTakeaways: [
    'Measure accuracy **per field, per document type, on your own documents**, against values a person has confirmed. A vendor’s headline figure tells you little.',
    'Track three numbers: **field accuracy**, the **straight-through rate** and the **escape rate**, the share of wrong values that passed every check.',
    'A **confidence score is an estimate, not proof**. Check on your own documents whether high confidence really means right.',
    'Rules catch what confidence misses: **arithmetic, formats, master data, duplicates and whether the value is on the page at all**.',
    'Judge a pilot on **cost per document that reaches your system correctly**, including review time, not on reading accuracy alone.',
  ],
  sections: [
    {
      heading: 'What document extraction accuracy actually measures',
      blocks: [
        {
          type: 'p',
          text: 'Document extraction accuracy is the share of fields an AI system reads correctly from your documents, measured field by field against values a person has confirmed. It is not one number. An invoice number can be right 99 times in 100 while the due date is right 90 times, and a supplier you have used for years can be read perfectly while a new one with a cluttered layout is not.',
        },
        {
          type: 'p',
          text: 'Field accuracy on its own still does not tell you whether the process works. Three numbers together do:',
        },
        {
          type: 'table',
          caption: 'Three numbers that show whether extracted data can be trusted',
          head: ['Measure', 'The question it answers', 'How to calculate it'],
          rows: [
            ['**Field accuracy**', 'How often is each field right?', 'Correct values ÷ values checked, for each field and document type'],
            ['**Straight-through rate** (straight-through processing rate)', 'How much work disappears?', 'Documents that pass every check with no person touching them ÷ all documents'],
            ['**Escape rate**', 'How much wrong data gets through?', 'Documents that passed every check but contained a wrong value ÷ documents that passed'],
          ],
        },
        {
          type: 'p',
          text: 'The escape rate is the one most projects forget. A high straight-through rate is easy to achieve by checking less. The escape rate shows what that costs. Note also that extraction accuracy is not the same as reading accuracy: text can be recognized perfectly and still be put in the wrong field. If your problem is the reading itself, such as faint scans or handwriting, see our page on [how to check OCR accuracy](/products/ai-document-data-intelligence/ai-ocr-software).',
        },
      ],
    },
    {
      heading: 'Where extraction errors come from',
      blocks: [
        {
          type: 'p',
          text: 'Errors enter at every stage, not only when the model reads the page. Each stage needs its own check:',
        },
        {
          type: 'table',
          caption: 'How errors enter a document workflow, and the check that catches each one',
          head: ['Stage', 'What goes wrong', 'The check that catches it'],
          rows: [
            ['Capture and intake', 'The same invoice arrives twice, by email and by post; a page is missing from a scan', 'File fingerprint and duplicate key; page count against the document’s own "page 2 of 3"'],
            ['Classification', 'A statement or a credit note is treated as an invoice', 'Document-type rules and a review queue for unknown types'],
            ['Field extraction', 'A digit is misread, the wrong one of three dates is chosen, or a plausible value is invented', 'Format rules, arithmetic and a check that the value appears on the page'],
            ['Validation', 'Rules are too loose, or missing for a new supplier', 'Rules per field, reviewed when exceptions repeat'],
            ['Human review', 'Reviewers approve without looking, or retype whole documents', 'Show only flagged fields next to the page image; sample approved work'],
            ['Export and integration', 'A retry posts the same bill twice; a field maps to the wrong column', 'Write drafts first, with a unique key per document, and test mapping on real records'],
            ['Monitoring', 'A supplier changes its layout and accuracy drops unnoticed', 'Corrections tracked by field and by sender, and a regular sample of passed documents'],
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/checkpoints-1920.webp`,
          srcSet: srcSet('checkpoints'),
          alt: 'Seven checkpoints in a document workflow: one per stage from intake to monitoring, with the error each stage can add and the check that catches it, and three outcomes: straight through, sent to review, or escaped.',
          width: 1920,
          height: 2556,
        },
        {
          type: 'p',
          text: 'Language models add one failure that older tools rarely had: a confident answer that is not on the page. Ask a model for a purchase order number on an invoice that has none, and it may supply something that looks right. That is why the "is it on the page?" check matters most for LLM-based extraction.',
        },
      ],
    },
    {
      heading: 'Why a confidence score is not proof of accuracy',
      blocks: [
        {
          type: 'p',
          text: 'Most document AI services return a confidence score with each field. Microsoft’s [documentation for Azure Document Intelligence](https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence) explains that "Field confidence indicates an estimated probability between 0 and 1 that the prediction is correct", and that "confidence can be used to determine whether to automatically accept the prediction or flag it for human review." That is the right use. The mistake is treating the number as a measurement of your documents.',
        },
        {
          type: 'p',
          text: 'A [Microsoft Foundry engineering post](https://devblogs.microsoft.com/foundry/content-understanding-confidence-grounding-hitl/) on document workflows, from October 2026, puts the limit plainly: "A confidence score is a learned estimate of how reliable a specific field result is." Any calibration you do "is not a portable guarantee across other documents, analyzers, or model versions", and the advice is: "Within each document type, measure whether confidence separates correct from incorrect extractions for each field."',
        },
      ],
      subsections: [
        {
          heading: 'How to check whether confidence means anything on your documents',
          blocks: [
            {
              type: 'p',
              text: 'Run the system on documents whose right answers you already know, group the results by confidence band, and count how often each band was actually right. If the high bands are nearly always right and the low bands often wrong, confidence is useful for routing. If not, it is not.',
            },
            {
              type: 'table',
              caption: 'A confidence check for one field, the due date (illustrative figures)',
              head: ['Confidence band', 'Values in the test set', 'Actually correct', 'What it means'],
              rows: [
                ['0.95 and above', '410', '404 (98.5%)', 'Candidate to pass straight through, with sampling'],
                ['0.80 to 0.95', '120', '103 (86%)', 'Send to review'],
                ['Below 0.80', '70', '41 (59%)', 'Send to review; look for a cause, such as a supplier layout'],
              ],
            },
            {
              type: 'p',
              text: 'Two cautions. First, repeat the check on documents that were not used to set the thresholds; the Foundry post’s advice is to "Test the policy on documents that weren’t used to build it." Second, when a language model is called directly there is usually no per-field score at all, so the workflow has to create its own signal from rules, a cross-check against your records or a second extraction pass.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Validation checks that catch what confidence misses',
      blocks: [
        {
          type: 'p',
          text: 'To validate extracted data, use rules: they do not get tired and do not guess. UiPath’s [documentation for its document validation step](https://docs.uipath.com/document-understanding/automation-cloud/latest/classic-user-guide/data-extraction-validation-overview) gives two of the most useful kinds: "you can check that line items add up to a total; you can check that an ID number checksum is correct", and checking that a name or address matches one "already confirmed and existing in a database". Five families of checks cover most documents:',
        },
        {
          type: 'list',
          items: [
            '**Internal consistency.** Lines add up to the subtotal, subtotal plus tax equals the total, the due date is after the invoice date.',
            '**Format.** Dates, currencies, tax IDs, account numbers and email addresses have the right shape.',
            '**Your records.** The supplier, customer, product or employee exists, matched on something reliable such as a tax ID, not only a name.',
            '**Other documents.** The invoice agrees with the purchase order; the receipt agrees with the card transaction.',
            '**The page itself.** The value can be found in the document text. For language models especially, ask for the text the value came from and check it is really there.',
          ],
        },
        {
          type: 'p',
          text: 'Some fields should never pass on any score. A change to a supplier’s bank details, or anything that decides something about a person, goes to a human every time.',
        },
      ],
      subsections: [
        {
          heading: 'Documents differ in how much you can check',
          blocks: [
            {
              type: 'p',
              text: 'This is the most useful way to choose where to start. A document with built-in checks can pass straight through far more often than one without.',
            },
            {
              type: 'table',
              caption: 'How verifiable common business documents are',
              head: ['Document', 'Built-in checks', 'What still needs a person', 'Good first project?'],
              rows: [
                ['Supplier invoices', 'Arithmetic, supplier record, purchase order, duplicates', 'Unknown suppliers, changed bank details, price differences', 'Yes'],
                ['Purchase orders from customers', 'Customer record, price list, product codes', 'Unusual quantities, new delivery addresses', 'Yes'],
                ['Receipts and expenses', 'Totals, card transaction, policy limits', 'Missing receipts, unclear business purpose', 'Often'],
                ['Customer forms and applications', 'Required fields, formats, ID checksums', 'Handwriting, eligibility decisions about people', 'With care'],
                ['Onboarding documents', 'Expiry dates, formats', 'Identity and eligibility decisions', 'With care'],
                ['Contracts', 'Few: dates and parties only', 'Meaning of clauses, obligations, risk', 'Extract key dates only; people read the rest'],
              ],
            },
            {
              type: 'p',
              text: 'Insurance claim forms and contractor estimates belong in the “with care” group: extraction can fill a claim file, but the loss itself is assessed by an adjuster. Our guide to [preparing claim files from first notice of loss](/blog/insurance-claims-intake-automation) shows the checks around them.',
            },
            {
              type: 'p',
              text: 'If the goal for contracts or policies is answering staff questions rather than filling fields, the test is different: see our guide to [RAG evaluation](/blog/rag-evaluation).',
            },
          ],
        },
      ],
    },
    {
      heading: 'Choosing an extraction method by how you will verify it',
      blocks: [
        {
          type: 'p',
          text: 'The usual comparison is about which method reads best. For proving accuracy, the better question is what each method gives you to check its work with.',
        },
        {
          type: 'table',
          caption: 'Extraction methods compared by what they give you to verify',
          head: ['Method', 'Fits when', 'What you get to verify with'],
          rows: [
            ['OCR with templates or rules', 'Few layouts that rarely change', 'Word-level confidence; breaks visibly when a layout changes'],
            ['Prebuilt document AI (invoice, receipt, ID models)', 'Common document types', 'Per-field confidence, page locations, model versions'],
            ['Custom-trained document AI', 'Your own document types in volume', 'Per-field confidence on your fields, plus your own test results'],
            ['Language model with a fixed output format', 'Varied layouts, unusual documents, low volume', 'Usually no per-field score: you must add page checks and rules'],
          ],
        },
        {
          type: 'p',
          text: 'Many workflows combine them: prebuilt models for invoices, a language model for the odd documents, rules over both. Our page on [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) compares template-based, AI and language-model extraction in more depth. Where no prebuilt model fits your documents, [custom AI development](/services/custom-ai-development) covers building and testing an extraction step around your own fields and test set.',
        },
      ],
    },
    {
      heading: 'How to run a document processing pilot that proves accuracy',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            '**Collect a fair sample.** Real past documents from many senders, including faint scans, phone photos and multi-page files. Hand-picked clean files predict nothing.',
            '**Create the right answers twice.** Two people key the fields independently, and disagreements are settled. This also gives you a **human baseline**: how often careful people disagree with each other on the same documents.',
            '**Hold part back.** Keep a share of the documents aside, unseen by whoever tunes the system, and score the final version on those.',
            '**Agree comparison rules.** Decide in advance that "03/04/2026" and "2026-04-03" are the same date and that spaces in an account number do not matter. Otherwise accuracy is argued, not measured.',
            '**Score per field and per document type.** Then set review thresholds from the confidence check above.',
            '**Run it beside the current process.** For a few weeks, let the system extract while people keep working as before, and compare.',
          ],
        },
        {
          type: 'table',
          caption: 'A pilot scorecard (set your own pass marks before the pilot starts)',
          head: ['Measure', 'Pass mark', 'Notes'],
          rows: [
            ['Field accuracy on critical fields', 'At least [X]%, and no worse than the human baseline', 'Supplier, amounts, dates, bank details'],
            ['Straight-through rate', '[X]% of documents', 'Measured at the thresholds you will actually use'],
            ['Escape rate', 'Below [X]%', 'From a sample of documents that passed every check'],
            ['Exception rate by reason', 'Known and falling', 'Missing purchase order, unknown supplier, unreadable page'],
            ['Review time per flagged document', '[N] minutes or less', 'Timed, not estimated'],
            ['Cost per document that reaches your system correctly', 'Below today’s cost', 'Software and model fees plus review time, divided by correct documents'],
          ],
        },
        {
          type: 'p',
          text: 'How big should the escape sample be? A standard statistical rule of thumb, the "rule of three", says that if you check n documents and find no errors, you can be about 95% confident the true error rate is below 3 ÷ n. Checking 300 passed documents with none wrong supports a claim of "below 1%"; checking 30 supports only "below 10%". For the business case around the scorecard, see [workflow automation ROI](/blog/workflow-automation-roi); for writing the pass marks into a brief before anyone builds, see [how to scope an AI project](/blog/how-to-scope-an-ai-project).',
        },
      ],
    },
    {
      heading: 'Human review that does not turn back into re-entry',
      blocks: [
        {
          type: 'p',
          text: 'In human-in-the-loop document processing, review is part of the design, not a failure of it. The aim is that a reviewer confirms a few flagged fields in seconds rather than keying the document again. That depends on the review screen: the page image beside the extracted values, only the flagged fields highlighted, each with the reason it was flagged, and one action to confirm or correct.',
        },
        {
          type: 'list',
          items: [
            '**Log every correction** with the field, the old and new value, the reviewer and the time. Corrections are your best source of new test cases.',
            '**Sample approved work.** A reviewer who approves everything shows up as a correction rate near zero.',
            '**Watch corrections by sender.** A jump for one supplier usually means a new layout.',
            '**Own the review queue yourself.** Vendor review tools change. Google, for example, [lists Human-in-the-Loop for Document AI](https://docs.cloud.google.com/document-ai/docs/hitl) as a deprecated feature, with a deprecation date of 16 January 2024.',
          ],
        },
        {
          type: 'p',
          text: 'Review queues, approvals and routing by what the document says are the kind of work our [AI workflow automation services](/services/ai-workflow-automation) build into the tools your team already uses.',
        },
      ],
    },
    {
      heading: 'Getting verified data into your accounting system, ERP or CRM',
      blocks: [
        {
          type: 'p',
          text: 'Verified data is only useful once it is in the system of record, and this step has its own errors. Four rules keep it safe:',
        },
        {
          type: 'list',
          items: [
            '**Write drafts first.** Create unapproved bills, draft orders or pending records, and let the normal approval step finish the job.',
            '**Give every document a unique key,** so a retry after a timeout cannot create a duplicate.',
            '**Treat your records as the source of truth.** Match suppliers and customers to existing records; never create a new supplier or change bank details from what a document says.',
            '**Keep the link back.** Store the original file, the extracted values, the checks run and who approved them alongside the record.',
          ],
        },
        {
          type: 'p',
          text: 'Connecting the extraction step to accounting, ERP and CRM systems, with these safeguards, is the core of our [data and integration services](/services/data-and-integration). If the data has to reach more than one system, our guide to [CRM and ERP integration](/blog/crm-erp-integration) covers keeping records consistent between them.',
        },
      ],
    },
    {
      heading: 'Security, access and retention for business documents',
      blocks: [
        {
          type: 'list',
          items: [
            '**Access.** Reviewers see only the document types they handle; identity documents and health information get tighter access than invoices.',
            '**Provider terms.** Before real documents go in, read the provider’s business terms: where files are processed, how long they are kept and whether they are used for training.',
            '**Hidden instructions.** A document can contain text a person never sees, aimed at the model. The extraction step should only return values into a fixed format, with no ability to send messages or change records.',
            '**Retention.** Keep originals and the audit record for as long as your record-keeping rules require, and delete working copies held by tools in between.',
          ],
        },
        {
          type: 'p',
          text: 'Our [document AI overview](/products/ai-document-data-intelligence) covers prompt injection in documents and where files go in more detail.',
        },
      ],
    },
    {
      heading: 'Worked example: one supplier invoice, checked field by field',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example, not a client case',
          text: 'The company, the invoice and the scores are invented to show how the checks work together.',
        },
        {
          type: 'p',
          text: 'A 40-person wholesaler receives a supplier invoice as a PDF in its accounts inbox. The extraction step returns these values:',
        },
        {
          type: 'table',
          caption: 'One invoice through the checks (illustrative)',
          head: ['Field', 'Extracted', 'Confidence', 'Checks', 'Result'],
          rows: [
            ['Supplier', 'Harbor Packaging Co.', '0.99', 'Tax ID matches the supplier record', 'Pass'],
            ['Invoice number', 'HP-20817', '0.98', 'Not seen before from this supplier', 'Pass'],
            ['Invoice date', '03/04/2026', '0.97', 'Supplier record says US date format: March 4', 'Pass'],
            ['Purchase order', 'PO-5521', '0.91', 'Exists, open, same supplier', 'Pass'],
            ['Total', '$4,186.40', '0.99', 'Lines plus tax add up; within PO tolerance', 'Pass'],
            ['Bank account', 'Ends 7730', '0.99', 'Differs from the supplier record (ends 2291)', '**To a person**'],
          ],
        },
        {
          type: 'p',
          text: 'Five fields pass and one does not, and confidence played no part in stopping it: the bank account was read perfectly. It is stopped because a change of bank details is a known fraud pattern, so the reviewer sees one highlighted field with its reason and calls the supplier on a number already on file. Once the change is confirmed, the bill is created as a draft in the accounting system with a link to the PDF. Nobody retyped the invoice, and nobody had to trust the model on the one field that mattered most. The approval and payment steps that follow are covered on our [invoice automation](/solutions/invoice-automation) page.',
        },
      ],
    },
    {
      heading: 'Common mistakes when measuring document extraction accuracy',
      blocks: [
        {
          type: 'list',
          items: [
            '**Accepting a vendor’s headline accuracy.** It was measured on someone else’s documents, often per character rather than per field.',
            '**Testing on clean documents.** The difficult senders are where errors live.',
            '**One threshold for every field.** A wrong reference number and a wrong bank account do not cost the same.',
            '**Measuring straight-through rate without escape rate.** You will see the work that disappeared, not the errors that slipped through.',
            '**No human baseline.** If careful people disagree on a field 3% of the time, a 97% target for the system is not a failure.',
            '**Testing once.** Layouts, suppliers and models change; re-run the test set after every change and sample passed documents every month.',
          ],
        },
      ],
    },
    {
      heading: 'Checklist before you switch off manual entry',
      blocks: [
        {
          type: 'list',
          items: [
            'A test set of real documents with confirmed right answers, with part held back.',
            'Field accuracy measured per field and per document type, compared with a human baseline.',
            'Confidence checked against results on your documents, with thresholds set per field.',
            'Validation rules for arithmetic, formats, your records, related documents and the page itself.',
            'Fields that always go to a person, such as bank details, written down.',
            'A review screen showing flagged fields beside the page, with corrections logged.',
            'Drafts and unique keys in the destination system, with a link back to the original.',
            'Access, provider terms and retention agreed.',
            'Straight-through rate, escape rate, exception reasons, review time and cost per correct document tracked monthly.',
            'A named owner who re-runs the test set after any change.',
          ],
        },
        {
          type: 'p',
          text: 'Document extraction is usually one use case inside a wider plan; our [AI implementation roadmap](/blog/ai-implementation-roadmap) shows where it fits, from choosing the problem to running the system.',
        },
        {
          type: 'callout',
          title: 'Check one document type with us',
          text: 'Book a [free automation audit](/free-automation-audit): a 30-minute call with no obligation. We map one document workflow with you, from inbox to system of record, and give you a straight answer on where extraction can be trusted and what would need checking, with a scoped proposal if there is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is document extraction accuracy?',
      answer:
        'It is the share of fields an AI system reads correctly from your documents, measured field by field against values a person has confirmed. It should be reported per field and per document type, on your own documents, not as one headline figure.',
    },
    {
      question: 'What is a good accuracy rate for document extraction?',
      answer:
        'There is no single figure. Set a pass mark per field based on what a wrong value costs, and compare it with how often careful people disagree on the same documents. A reference field can tolerate more errors than a bank account or a total.',
    },
    {
      question: 'Is OCR accuracy the same as extraction accuracy?',
      answer:
        'No. OCR accuracy measures whether characters were read correctly. Extraction accuracy measures whether the right value ended up in the right field. Text can be read perfectly and still be assigned to the wrong field.',
    },
    {
      question: 'Can AI document processing run without human review?',
      answer:
        'For some documents and fields, yes, once your own tests show they pass reliably and you sample passed documents to confirm it. Some fields, such as changed bank details or decisions about people, should always go to a person.',
    },
    {
      question: 'How many documents do I need for a pilot?',
      answer:
        'Enough to cover each document type and your awkward senders, with part held back. To show the escape rate is below 1% with no errors found, you need to check roughly 300 passed documents; smaller samples support weaker claims.',
    },
    {
      question: 'What is straight-through processing?',
      answer:
        'It is the share of documents that pass every check and reach your system with no person touching them. It should always be read together with the escape rate, the share of those documents that later turn out to contain a wrong value.',
    },
    {
      question: 'Do language models give confidence scores for extracted fields?',
      answer:
        'Usually not in a form you can rely on per field. When a language model extracts data directly, the workflow has to create its own signal, through rules, checks that the value appears on the page, comparisons with your records or a second extraction pass.',
    },
    {
      question: 'How do I calculate cost per document?',
      answer:
        'Add software and model fees for the period to the cost of review time, then divide by the number of documents that reached your system correctly. Dividing by all documents processed hides the cost of the ones that needed fixing.',
    },
  ],
  related: [
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/services/ai-workflow-automation', label: 'AI workflow automation services' },
    { href: '/products/ai-document-data-intelligence/ai-document-processing-software', label: 'AI document processing software' },
    { href: '/products/ai-document-data-intelligence/ai-data-extraction-software', label: 'AI data extraction software' },
    { href: '/blog/ai-implementation-roadmap', label: 'AI implementation roadmap' },
  ],
  sources: [
    { label: 'Microsoft Learn: Interpret and improve model accuracy and confidence scores (Document Intelligence)', url: 'https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/concept/accuracy-confidence', checked: '2026-12-15' },
    { label: 'Microsoft Foundry blog: Using grounding and confidence to build reliable document workflows (14 Oct 2026)', url: 'https://devblogs.microsoft.com/foundry/content-understanding-confidence-grounding-hitl/', checked: '2026-12-15' },
    { label: 'UiPath Docs: Data Extraction Validation overview', url: 'https://docs.uipath.com/document-understanding/automation-cloud/latest/classic-user-guide/data-extraction-validation-overview', checked: '2026-12-15' },
    { label: 'Google Cloud: Document AI Human-in-the-Loop (deprecation table)', url: 'https://docs.cloud.google.com/document-ai/docs/hitl', checked: '2026-12-15' },
  ],
};
