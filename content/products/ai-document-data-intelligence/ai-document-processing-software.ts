// content/products/ai-document-data-intelligence/ai-document-processing-software.ts
// Copy + SEO for /products/ai-document-data-intelligence/ai-document-processing-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-document-processing-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI document processing software", covered as the WORKFLOW around reading: intake and
//   email attachments, splitting mixed files, classification and routing, review thresholds and queues,
//   exceptions and duplicates, approvals, filing, e-signatures and retention, decisions about people, metrics,
//   where the workflow runs, and how to automate one document type. Do NOT target terms owned elsewhere:
//   document AI types, billing per page, accuracy testing and prompt injection (parent
//   /products/ai-document-data-intelligence); document automation = generating documents
//   (/solutions/document-automation); field-level extraction (ai-data-extraction-software); scans and OCR
//   (ai-ocr-software); IDP, "human-in-the-loop document review" and "confidence scoring in document processing"
//   (intelligent-document-processing); contracts (ai-contract-analysis); invoices and AP
//   (ai-invoice-processing-software, /solutions/invoice-automation). Link to them instead.
// - A language model's own statement of certainty is not relied on (same rule as the parent). Confidence scores
//   returned by OCR engines and cloud document services are described as the vendors describe them.
// - Clickmasters builds document workflows on platforms the client owns; it sells no document software of its
//   own. No statistics about Clickmasters, prices, durations, testimonials, guarantees, "best/leading" claims,
//   certifications or legal advice. Third-party prices are left out on purpose: billing bases only.
// - Third-party facts (Azure Document Intelligence in Foundry Tools: naming, classifier splitMode, confidence
//   guidance, API end-of-support dates; Azure Content Understanding GA and classify/segment; Google Document AI
//   custom splitter, classifier, extractor and deprecations incl. Human in the Loop 16 Jan 2024; Amazon Textract
//   Analyze Lending, A2I closed to new customers, Bedrock Data Automation splitting; AI Builder document
//   processing and end of AI Builder credits 1 Nov 2026; Power Automate approval types; Document processing
//   for Microsoft 365 autofill and pay-as-you-go counting; Purview auto-apply retention labels; UiPath Document
//   Understanding validation; ABBYY Vantage Manual Review; Rossum score_threshold and approvals; Box Automate
//   replacing Box Relay; n8n send-and-wait and Wait node; Zapier Human in the Loop) and rules (IRS record
//   periods and Rev. Proc. 97-22; HMRC company, self-employed, PAYE and VAT records incl. VAT Notice 700/21
//   s.6 scanned invoices; ESIGN 15 USC 7001 and 7003; eIDAS Art 25 and Reg 2024/1183; UK ECA 2000 s.7; 8 CFR
//   274a.2 and USCIS I-9 storage; UK right to work record; GDPR Art 5(1)(c),(e), Art 9, Art 22; UK GDPR Arts
//   22A–22C in force 5 Feb 2026; FTC Safeguards Rule 16 CFR 314; CCPA 1798.100(a)(3)) were opened on
//   10 December 2026 and are listed in the package's 06 file and in content/products/sources.ts.
//   Not used: any ICO quote (site blocked), GDPR Art 30(5) 250-employee threshold (possible EU omnibus change
//   unchecked), CCPA amendments after 1 Jan 2025, a Google Human-in-the-Loop shutdown date (none published),
//   the Power Automate document automation toolkit (pages gone), SharePoint Syntex/Premium rename history,
//   n8n "Download Attachments" option, UiPath splitter release status, every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_DOCUMENT_PROCESSING_SOFTWARE_PATH = '/products/ai-document-data-intelligence/ai-document-processing-software';

export const aiDocumentProcessingSoftwareSeo: HubSeo = {
  name: 'AI Document Processing Software',
  path: AI_DOCUMENT_PROCESSING_SOFTWARE_PATH,
  title: 'AI Document Processing Software, End to End | Clickmasters',
  description:
    'AI document processing software end to end: intake, splitting mixed files, classification, routing, review thresholds, approvals, exceptions, retention.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Document & Data Intelligence', path: '/products/ai-document-data-intelligence' },
    { name: 'AI Document Processing Software', path: AI_DOCUMENT_PROCESSING_SOFTWARE_PATH },
  ],
};

export const aiDocumentProcessingSoftwareKeywords = [
  'AI document processing software',
  'automated document processing',
  'document processing automation',
  'document workflow automation',
  'how to automate document processing',
  'what does document processing software do',
  'document intake automation',
  'email attachment processing',
  'document classification and routing',
  'multi-document PDF splitting',
  'document approval workflow',
  'document exception handling',
  'duplicate document detection',
  'document retention rules',
  'document processing metrics',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'document extraction accuracy', href: '/blog/document-extraction-accuracy', section: 'Document Processing Metrics That Show Whether It Works' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'What Does Document Processing Software Do?' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'What Does Document Processing Software Do?' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'The Eight Stages of Automated Document Processing' },
  { anchor: 'AI OCR software', href: '/products/ai-document-data-intelligence/ai-ocr-software', section: 'The Eight Stages of Automated Document Processing' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'What AI Document Processing Software Has to Handle' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'Multi-Document PDF Splitting and Classification, Platform by Platform' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Document Approval Workflow: Routing by What the Document Says' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'Document Exception Handling and Duplicate Document Detection' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'Filing, E-Signatures and Document Retention Rules' },
  { anchor: 'AI automation for accounting firms', href: '/industries/ai-automation-for-finance-accounting', section: 'Filing, E-Signatures and Document Retention Rules' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'Where AI Document Processing Software Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where AI Document Processing Software Runs' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'Document Processing Metrics That Show Whether It Works' },
  { anchor: 'AI contract analysis', href: '/products/ai-document-data-intelligence/ai-contract-analysis', section: 'When Document Processing Automation Is the Wrong Project' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'When Document Processing Automation Is the Wrong Project' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Systems a Document Workflow Connects' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Systems a Document Workflow Connects' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Systems a Document Workflow Connects' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Automate Your First Document Type' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Automate Your First Document Type' },
] as const;

export const aiDocumentProcessingSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 3 },

  hero: {
    badge: 'AI Document Processing Software',
    heading: 'AI Document Processing Software, From Inbox to Filed Record',
    accentWords: 5,
    subheading:
      'Reading a document is the easy part now. The work is everything around it: pulling files out of email, splitting a scanned bundle into separate documents, sending each one down the right path, deciding which values a person must check, getting approvals, handling the ones that fail, and keeping the file for as long as the law says and no longer. This page explains how that workflow is built and what to check in any software that claims to run it.',
    primaryCta: { text: 'Book a Free Document Workflow Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Seven Steps', href: '#how-it-works' },
    image: '/images/products/ai-document-processing-software/og.webp',
    imageAlt:
      'AI document processing software explained by Clickmasters: intake, splitting mixed files, classification and routing, review thresholds, approvals, exceptions, filing and retention',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Intake', 'Split', 'Classify and route', 'Read', 'Check', 'Review', 'Approve', 'File and retain'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Does Document Processing Software Do?',
    paragraphs: [
      'What does document processing software do? It takes a business document from the moment it arrives to the moment its information is in the right system and the file is stored where it belongs. Reading the text is one step of eight. A supplier bundle still has to be split into separate documents, each one sent down the path for its type, checked against what you already know, shown to a person where something is wrong, approved by whoever holds that authority, filed under a name someone can find, and kept for the period your records rules require. AI document processing software is the set of tools that runs that whole chain, with a model doing the reading and sorting and fixed rules doing the rest.',
      'This page covers the workflow side. For the kinds of document AI, how they bill and how to measure reading accuracy, see the overview of [AI document and data intelligence](/products/ai-document-data-intelligence). If your problem is producing documents, such as proposals, letters and contracts built from templates, that is [document automation](/solutions/document-automation), the other direction of the same subject.',
      'Many of the pages that rank for this term are vendor pages, or lists of tools written by a vendor. We do not sell document software. We build document workflows on platforms our clients already own or choose, and we spend most of that time on the parts this page covers: what happens to a document that does not fit, who approves what, and how long the file is kept.',
    ],
    problems: [
      'Documents arrive by email, form and shared folder, and each channel is checked by a different person on a different day.',
      'A scanned bundle of twelve pages holds four different documents, and someone splits it by hand before anything else can happen.',
      'The reading step works in the demo, but nobody decided what happens to the documents it cannot read.',
      'Approvals happen by forwarded email, so nobody can show who approved what, or when.',
      'Files are kept forever because nobody knows which ones can be deleted, and when.',
    ],
  },

  explainer: {
    eyebrow: 'The Workflow',
    heading: 'The Eight Stages of Automated Document Processing',
    paragraphs: [
      'Automated document processing is a chain of small jobs that people used to do one after another. Splitting it into stages makes three decisions easier: where a model is needed, where a fixed rule is enough, and where a person must stay in the loop. Not every document needs every stage. A delivery note may need no approval at all, while a supplier contract may need two.',
      'Two stages have their own pages. Pulling fields, tables and line items out of a file is covered in [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software), and turning scans and photos into text is covered in [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software). This page treats reading as one box in the chain and spends its time on the boxes around it.',
    ],
    points: [
      { title: '1. Intake', description: 'Documents are collected from inboxes, web forms, upload pages and cloud folders, and the workflow starts as each one arrives.' },
      { title: '2. Split', description: 'A file holding several documents is cut into one file per document, so each can follow its own path.' },
      { title: '3. Classify and Route', description: 'Each document is identified by type and sent down the path written for that type.' },
      { title: '4. Read', description: 'OCR and a reading model pull out the fields that path needs, whatever the layout.' },
      { title: '5. Check', description: 'Values are tested against formats, totals, purchase orders and records you already hold.' },
      { title: '6. Review', description: 'Documents that fail a check, or fall below a review threshold, go to a person with the problem shown.' },
      { title: '7. Approve', description: 'Documents that commit money or a decision reach the right approver, in order, with a record kept.' },
      { title: '8. Deliver, File and Retain', description: 'Data is written to your systems, the original is filed and named, and a retention period is attached.' },
    ],
  },

  features: {
    eyebrow: 'Features to Check',
    heading: 'What AI Document Processing Software Has to Handle',
    intro:
      'Whether you buy a document suite, use features already in software you license, or have a workflow built, these are the jobs the result has to do. Use the list as a checklist in demos: ask to see each one working on your own documents, not the vendor’s samples. Writing data safely into other systems is often the hardest part; our [data and integration](/services/data-and-integration) service covers it on its own.',
    items: [
      { title: 'Every Intake Channel', description: 'Shared mailboxes, web forms, upload pages and cloud folders feed one flow, with the original file saved before anything else happens.' },
      { title: 'Attachment Handling', description: 'Zip files are opened, logos in email signatures are ignored, and password-protected PDFs are held for a person instead of failing silently.' },
      { title: 'Splitting Mixed Files', description: 'A scanned bundle is cut into separate documents, with page ranges shown so a person can correct a wrong cut.' },
      { title: 'Classification and Routing', description: 'Each document type has its own path, and documents that match no known type are held, not forced down the nearest path.' },
      { title: 'Duplicate Checks', description: 'The same file sent twice, or the same invoice sent as a new file, is caught before it is processed again.' },
      { title: 'Checks Against Your Records', description: 'Values are tested against purchase orders, customer records and expected totals, not only against a format.' },
      { title: 'Review Thresholds per Field', description: 'Which fields always go to a person, and which pass on their own, is set per field and per document type.' },
      { title: 'A Review Queue With Owners', description: 'Each held document shows why it stopped, who owns it and how long it has waited.' },
      { title: 'Approvals by Value and Type', description: 'Approvers are chosen from what the document says, in sequence or in parallel, with every decision recorded.' },
      { title: 'Safe Delivery to Systems', description: 'A record that a target system rejects is reported with the reason, and a retry never creates a second record.' },
      { title: 'Filing and Retention', description: 'Files are named and stored by a fixed rule, with a retention period and deletion date set by document type.' },
      { title: 'An Audit Trail', description: 'Who reviewed, corrected, approved or deleted each document, and when, is logged and kept with it.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How to Automate Document Processing',
    heading: 'How to Automate Document Processing in Seven Steps',
    intro:
      'This is the order we follow, and the order we suggest to anyone doing it themselves. It works on one document type at a time. A second type is added only once the first is running and measured.',
    steps: [
      { title: '1. Pick One Document Type', description: 'Choose the type with the most volume, the most handoffs or the most errors. Write down where it arrives, who touches it and where its data ends up.' },
      { title: '2. Collect Real Samples', description: 'Gather past documents of that type, including the bad ones: poor scans, odd layouts, bundles, duplicates and incomplete submissions.' },
      { title: '3. Write the Rules First', description: 'Agree the fields to capture, the checks each must pass, which fields a person always reviews, and the approval limits. Do this before choosing any tool.' },
      { title: '4. Design the Failure Paths', description: 'For each way a document can fail, name where it goes, who owns it, how fast it must be handled and how it rejoins the flow.' },
      { title: '5. Build and Test on Samples', description: 'Build intake, splitting, reading, checks, review, approval, delivery and filing, then run every sample through and compare with the answers your team wrote down.' },
      { title: '6. Run in Shadow', description: 'For a set period, the workflow runs alongside your team without writing to live systems. Its results are compared with what people did.' },
      { title: '7. Go Live and Measure', description: 'Switch on delivery, watch the review queue daily at first, and track the metrics below. Adjust rules from real exceptions, not guesses.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Document Processing Automation Changes Day to Day',
    intro:
      'The gains show up in the handoffs between people, not in the reading step. Documents stop waiting between stages, and the people who handle them see a short list of decisions instead of a full inbox.',
    items: [
      { title: 'One Intake, Not Five', description: 'Every channel feeds the same flow, so nothing waits in an inbox nobody checked today.' },
      { title: 'Problems Found on Arrival', description: 'Missing pages, missing fields and duplicates are raised when a document arrives, not halfway through the work.' },
      { title: 'A Queue You Can See', description: 'Anyone can see which documents are waiting, why, for whom and for how long.' },
      { title: 'Approvals on Record', description: 'Who approved what, when and on what evidence is stored with the document, not in someone’s sent folder.' },
      { title: 'Systems Match the Paperwork', description: 'Approved data reaches the CRM, ERP or accounting system the same day, so records agree with the files.' },
      { title: 'Files Kept for the Right Time', description: 'Each document type carries its retention period, so files are neither lost early nor kept for ever by default.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI, Rules and People',
    heading: 'What the AI Does, What Rules Do and What People Decide',
    paragraphs: [
      'A model earns its place at three points: seeing where one document ends and the next begins in a scanned bundle, recognising what kind of document a page is, and reading fields from layouts it has not seen before. Everything after that should run on rules you agree in advance, because routing, approvals, filing and deletion must behave the same way every time and be explainable afterwards.',
      'We do not rely on a language model’s own statement of how sure it is. Whether a value goes to a person is decided by checks against your rules and records, and by per-field settings you choose. Approvals, payments, decisions about people and anything sent outside the business stay with your team. The workflow gets only the system access it needs, and every action it takes is logged.',
    ],
    aiDoes: [
      'Finds where each document starts and ends in a bundle',
      'Identifies each document’s type',
      'Reads the fields each document type needs',
      'Compares details across the documents in a pack',
      'Lists what is missing from a submission',
      'Drafts a summary of a pack for the approver',
    ],
    peopleDo: [
      'Agree the fields, checks and approval limits',
      'Review held documents and correct values',
      'Approve anything that commits money or a decision',
      'Decide anything about a person',
      'Set retention periods with their advisers',
    ],
  },

  spotlight: {
    eyebrow: 'Splitting and Classifying',
    heading: 'Multi-Document PDF Splitting and Classification, Platform by Platform',
    paragraphs: [
      'Multi-document PDF splitting is where many projects quietly fail. A scanner or a customer produces one file holding an application form, two payslips and a bank statement. If the software treats it as one document, every later step is wrong. Document classification and routing depends on the split being right, so it is worth knowing exactly how each platform behaves. As of December 2026, the main cloud services handle it differently, and on several of them splitting is off unless you switch it on.',
      'Microsoft’s custom classification model in Azure Document Intelligence (now called Azure Document Intelligence in Foundry Tools) has a splitMode setting with three values: none, perPage and auto. Microsoft’s documentation says the current API version does not split documents by default, so a mixed file must be sent with splitMode set to auto. Azure Content Understanding, generally available since its 2025-11-01 API version, can classify and split in one call with no training set, using up to 200 category names and descriptions; its smallest unit is one page. Google’s Document AI custom splitter predicts which pages make up each document and their class, but does not cut the file itself; Google recommends a human review step after the split prediction and before the actual split. Amazon Bedrock Data Automation can split files of up to 3,000 pages into documents of up to 20 pages each, with splitting off by default. If you are still comparing whole platforms rather than one step, our page on [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) covers how to assess them.',
    ],
    points: [
      { title: 'Check the Default', description: 'On Azure’s custom classifier and Amazon Bedrock Data Automation, splitting must be switched on. Test a real bundle, not a single-document sample.' },
      { title: 'Pages Are the Smallest Unit', description: 'Splitters work in whole pages. Two documents printed on one page need a person, or a different intake.' },
      { title: 'Review the Cut, Then Cut', description: 'Following Google’s own advice, show a person the proposed page ranges when confidence is low, before the file is split.' },
      { title: 'An “Unknown” Class', description: 'Give the classifier a way to say “none of these”. A page forced into the nearest type does more harm than a page held for a person.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Intake',
      heading: 'Email Attachment Processing and Document Intake Automation',
      accentWords: 3,
      paragraphs: [
        'Most documents still arrive by email, and email attachment processing is messier than it looks in a demo. A shared mailbox receives invoices, statements, chasers and replies in one stream. Attachments come as PDFs, as photos taken on a phone, inside zip files, as links to a file share instead of a file, or forwarded three times with the original buried in a chain. Logos in email signatures look like attachments too. Document intake automation has to deal with all of this before any reading starts.',
        'We give each process its own intake address where we can, save every original file before touching it, and record where and when it came in. Anything the workflow cannot open, such as a password-protected PDF, a corrupted file or a link it has no access to, goes to a named person with the reason. Nothing is dropped without a trace.',
      ],
      points: [
        { title: 'One Address per Process', description: 'A dedicated address for supplier invoices or job applications keeps unrelated mail out of the flow.' },
        { title: 'Original Saved First', description: 'The file as received is stored unchanged with its arrival time and sender, before any splitting or reading.' },
        { title: 'Skip What Is Not a Document', description: 'Signature logos, tracking images and calendar files are filtered out by rule, not sent to a reading model.' },
        { title: 'Unopenable Files Held', description: 'Password-protected, corrupted or link-only submissions go to a person, and the sender can be asked for a usable copy.' },
        { title: 'Forms Over Email Where Possible', description: 'An upload form that asks for each document by name produces cleaner input than an open inbox.' },
      ],
    },
    {
      eyebrow: 'Review',
      heading: 'Review Thresholds and Review Queues: Who Checks What',
      accentWords: 3,
      paragraphs: [
        'Every document workflow needs a rule for which documents a person looks at. Cloud document services return confidence scores, and vendors say plainly how far to trust them. Microsoft describes a field confidence of 0.95 as likely correct 19 times out of 20, and notes that not every field returns a score. Google advises setting a review threshold from historical data about error rates at given scores. Rossum’s default threshold is 0.8, and its documentation warns that the threshold does not correspond to the accuracy of the fields that pass it. Our rule follows from this: a threshold is a starting point to be tested on your documents, and some fields, such as bank details and amounts above a limit, always go to a person whatever the score.',
        'The review screen itself has moved in the last two years. Google deprecated Document AI Human in the Loop on 16 January 2024, and Amazon says Augmented AI, the human review service that works with Textract, is no longer open to new customers. Review now usually lives either in a document suite (UiPath’s Validation Station and Action Center, ABBYY Vantage’s Manual Review, which can run in several stages with harder cases sent to more experienced reviewers, or Rossum’s review status), or in the workflow platform as an approval step.',
      ],
      points: [
        { title: 'Set Thresholds per Field', description: 'A customer reference and a bank account number do not deserve the same threshold. Some fields should never pass unseen.' },
        { title: 'Tune From Corrections', description: 'Track how often reviewers change values at each score, and move thresholds only on that evidence.' },
        { title: 'Show the Reason', description: 'The reviewer sees the failed check or low-scoring field next to the source page, not just a document to re-read.' },
        { title: 'Give the Queue Owners', description: 'Each queue has a named owner, a target time and an escalation route when items wait too long.' },
        { title: 'Spot-Check What Passed', description: 'A sample of documents that passed every check is reviewed each month, because passing is not proof.' },
      ],
    },
    {
      eyebrow: 'Exceptions',
      heading: 'Document Exception Handling and Duplicate Document Detection',
      accentWords: 6,
      paragraphs: [
        'Document exception handling is where most of the design time goes, and where most bought tools are thinnest. Each way a document can fail needs a name, a destination, an owner and a time limit: unreadable, unknown type, missing pages, missing fields, failed check, possible duplicate, rejected by the target system. Give every exception a reason code. After a month, the count of each code tells you what to fix next, whether that is a supplier who sends poor scans or a rule that is too strict.',
        'Duplicate document detection works at two levels. The same file sent twice can be caught by comparing a fingerprint of the file. The harder case is the same document sent again as a new file: a supplier re-sends an invoice as a fresh scan, or a customer uploads a form twice with one field changed. That needs a business check, such as the same supplier, invoice number and amount within a set period. Possible duplicates are held for a person, never deleted automatically. For supplier invoices specifically, our page on [invoice automation](/solutions/invoice-automation) goes further.',
      ],
      points: [
        { title: 'Reason Codes', description: 'Every held document carries one code, so exceptions can be counted, sorted and fixed at the source.' },
        { title: 'Owner and Time Limit', description: 'Each code has an owner and a target time, with escalation when the time passes.' },
        { title: 'Resume, Do Not Restart', description: 'A corrected document rejoins the flow at the stage it left, keeping its history.' },
        { title: 'Two-Level Duplicate Check', description: 'A file fingerprint for exact copies and a business-key check for resubmissions, with both held for review.' },
        { title: 'Rejections From Target Systems', description: 'If an ERP or CRM refuses a record, the reason is shown and the retry is safe, so no second record is created.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'Document Approval Workflow: Routing by What the Document Says',
      accentWords: 3,
      paragraphs: [
        'A document approval workflow decides who must agree before a document takes effect, and the inputs come from the document itself: its type, amount, department, customer or supplier. Most workflow platforms now have approvals built in. Microsoft Power Automate offers approvals where everyone must approve, where the first to respond decides, custom responses, and sequential approvals that go to one approver at a time in order. Microsoft’s own example is a policy where invoices over $1,000 need pre-approval before Finance signs them off. In n8n, a Gmail step can send a message and wait for approval before the workflow continues, and Slack approvers can respond inside Slack. Zapier’s Human in the Loop can pause a Zap and let a reviewer approve or change data before it continues.',
        'Three rules make approvals hold up later. The person who submitted a document should not approve it. Every approval needs a backup approver for absences, so documents do not wait for someone on holiday. And the approver should see the extracted values and the original file side by side, so they approve what the document says, not what the workflow read. If supplier invoices are your main approval load, see [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) for matching and posting.',
      ],
      points: [
        { title: 'Approval Limits in Writing', description: 'Who can approve what, by type and value, is written down before it is built, and changed only with a record.' },
        { title: 'Sequential or Parallel', description: 'Use sequence when one approval depends on another; use parallel when approvers judge different things.' },
        { title: 'Separation of Duties', description: 'The submitter cannot approve their own document, and the workflow enforces it.' },
        { title: 'Backups and Reminders', description: 'Waiting approvals send reminders, then move to a backup approver after a set time.' },
        { title: 'Evidence With the Decision', description: 'The approval record stores the values and the file version that were approved.' },
      ],
    },
    {
      eyebrow: 'Records',
      heading: 'Filing, E-Signatures and Document Retention Rules',
      accentWords: 4,
      paragraphs: [
        'Filing is the stage most often left out, and the one auditors ask about. Document retention rules differ by document type and country, so a workflow should attach a retention period to each type and keep a deletion date with each file. A few examples, from the official sources. The IRS says to keep records for 3 years in general, 6 years if you leave out income of more than 25% of the gross income shown on your return, 7 years for a bad debt or worthless securities claim, and employment tax records for at least 4 years. HMRC says limited companies must keep records for 6 years from the end of the last financial year they relate to, self-employed people for at least 5 years after the 31 January deadline, and VAT records generally for at least 6 years. US employers must keep each Form I-9 for 3 years after the hire date or 1 year after employment ends, whichever is later, and UK employers must keep copies of right to work documents for the whole employment and 2 years after. For new-starter packs, our page on [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation) covers the HR side.',
        'Scanned and electronic copies are widely accepted, with conditions. HMRC’s VAT guidance says a retained scanned image with all the required detail can replace a paper invoice, but data typed from an invoice into software is not a copy of it, and some originals, such as the C79 import VAT certificate, must still be kept. The IRS accepts electronic storage systems that ensure an accurate and complete transfer of paper records (Revenue Procedure 97-22). USCIS allows electronic Form I-9s, with an audit trail of any change. On signatures, the US ESIGN Act says a signature or contract may not be denied legal effect solely because it is electronic, with exceptions such as wills and family law; the EU eIDAS Regulation says the same, and gives a qualified electronic signature the same effect as a handwritten one; and in the UK, electronic signatures are admissible in evidence under section 7 of the Electronic Communications Act 2000.',
        'Keeping files too long is also a risk. GDPR requires personal data to be limited to what is necessary and kept no longer than necessary. California’s CCPA says a business shall not keep personal information longer than is reasonably necessary for the purpose it was collected for. The FTC Safeguards Rule, which covers non-bank financial businesses including tax preparers, requires secure disposal of customer information no later than two years after it was last used, with exceptions such as a legal duty to keep it. Accounting and tax firms will find more on this in [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting). In Microsoft 365, Purview retention labels can be applied automatically based on sensitive information, keywords or trainable classifiers. None of this is legal advice: retention periods are set with your own advisers, and we build them into the workflow.',
      ],
      points: [
        { title: 'Retention by Document Type', description: 'Each type carries its own period and trigger, such as end of financial year or end of employment.' },
        { title: 'Deletion Is a Workflow Step', description: 'Files due for deletion are listed for approval, deleted, and the deletion is logged.' },
        { title: 'Legal Holds', description: 'A hold stops deletion for files linked to a dispute or investigation until it is lifted.' },
        { title: 'Names You Can Search', description: 'Files are named and stored by a fixed pattern, such as supplier, date and reference.' },
        { title: 'Minimum Data Captured', description: 'Only the fields the process needs are extracted. Identity numbers and health details are masked or left out where possible.' },
      ],
    },
    {
      eyebrow: 'Decisions About People',
      heading: 'When a Document Decides Something About a Person',
      accentWords: 3,
      paragraphs: [
        'Some documents lead to decisions about people: a loan application, a job application, a tenancy form, a benefits claim. The workflow can read, check and sort these, but the decision itself needs care. Under EU GDPR Article 22, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects on them. In the UK, Article 22 was replaced by Articles 22A to 22D, in force since 5 February 2026. These restrict solely automated significant decisions that use special category data such as health information, and require safeguards for all others: information about the decision, a way to make representations, human intervention and a way to contest it.',
        'Our design rule is simpler than either law. A document workflow may tell a person that an application is incomplete, or that a value failed a check. It does not approve, reject, score or rank a person. That decision is taken by someone on your team who has seen the documents.',
      ],
      points: [
        { title: 'Checks, Not Verdicts', description: 'The workflow reports what is missing or inconsistent. A person decides what that means.' },
        { title: 'Sensitive Data Flagged', description: 'Health, biometric and similar data is identified at intake and handled under tighter access.' },
        { title: 'Reasons Kept', description: 'Every decision about a person records who made it and on which documents.' },
      ],
    },
    {
      eyebrow: 'Metrics',
      heading: 'Document Processing Metrics That Show Whether It Works',
      accentWords: 4,
      paragraphs: [
        'A reading accuracy figure says little about whether the workflow is doing its job. The document processing metrics that matter are about flow: how long a document takes from arrival to done, how long items wait in each queue, how many pass with no person touching them, and why the others stopped. Measure them before launch, using a few weeks of the manual process, so there is something to compare with. Flow numbers only mean something if the data is right, so measure [document extraction accuracy](/blog/document-extraction-accuracy) field by field as well.',
        'Cost belongs here too, because document services count usage in ways that are easy to misread. In Document processing for Microsoft 365, for example, Microsoft counts pages again for each model applied: two models on a library and a five-page upload count as ten pages processed. Count pages, models and steps per document, and check the bill against your own count in the first month. The same habits apply to any process; our overview of [AI workflow and business process automation](/products/ai-workflow-business-process-automation) sets out how we baseline and measure them.',
      ],
      points: [
        { title: 'Cycle Time', description: 'Arrival to final delivery, by document type, compared with the manual baseline.' },
        { title: 'Queue Age', description: 'How long the oldest item in each review and approval queue has waited.' },
        { title: 'No-Touch Share', description: 'The share of documents that pass every stage without a person, tracked over time.' },
        { title: 'Exceptions by Reason', description: 'Counts per reason code, which tell you what to fix next.' },
        { title: 'Corrections by Field', description: 'How often reviewers change each field, and for which senders.' },
        { title: 'Cost per Document', description: 'Pages, model calls and platform runs per document, checked against the bill.' },
      ],
    },
    {
      eyebrow: 'Where It Runs',
      heading: 'Where AI Document Processing Software Runs',
      accentWords: 5,
      paragraphs: [
        'There are four places this workflow can live, and most businesses end up with a mix. The first is a workflow platform, such as Power Automate, n8n, Make or [Zapier](/platforms/zapier-automation-services), calling a reading service and handling routing, approvals and delivery itself. It suits businesses that already run other automations there; our page on [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) compares those platforms. The second is a document suite, such as UiPath, ABBYY or Rossum, which brings review screens and queues built for documents, and suits high volumes of a few types. The third is a feature inside software you already license: Document processing for Microsoft 365 adds models and autofill columns to SharePoint libraries, and Box Automate routes tasks between people, AI agents and systems. The fourth is a cloud service from Microsoft, Google or Amazon, called from your own code.',
        'Several of these products changed recently, which matters if you are reading older guides. AI Builder capacity add-ons and the credits included with premium licences reached end of life on 1 November 2026 (existing included credits are honoured to the end of the contract term); AI Builder document processing still works, using Copilot Credits instead. Box Automate replaces Box Relay. Azure Document Intelligence REST API v2.1 reaches end of support on 15 September 2027, and v3.0 on 30 March 2029, so older integrations need planning. Microsoft recommends no more than 10 autofill columns per library and files of no more than 65 pages. Check each product’s current documentation before you commit, because guides written even a year ago may describe features that have been renamed, replaced or closed to new customers.',
      ],
      points: [
        { title: 'Workflow Platform', description: 'Flexible and often already licensed. You design the review screen and the queue yourself.' },
        { title: 'Document Suite', description: 'Strong review and queue tools for high volumes. Another platform to license, learn and connect.' },
        { title: 'Built-In Features', description: 'Lowest effort when documents already live in SharePoint or Box. Limited to that platform’s rules and connectors.' },
        { title: 'Cloud Service and Code', description: 'Most control, and the most to build and maintain. Watch API versions and end-of-support dates.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Building Contractor’s Subcontractor Packs',
      accentWords: 3,
      paragraphs: [
        'An illustration, not a client case. A building contractor with about 70 staff takes on dozens of subcontractors each year. Before any work starts, each one sends a pack: a signed subcontract, a certificate of insurance, a trade licence, a tax form and a health and safety statement. Packs arrive by email as single PDFs, separate files or phone photos. An office manager splits them, checks the expiry dates, chases what is missing and types the details into the project system. Expired insurance is sometimes noticed only when an invoice arrives.',
        'The workflow gives subcontractors one upload form that asks for each document by name, and keeps the email address for those who will not use it. Mixed PDFs are split and classified, with an “unknown” class for anything else. The reading step pulls company name, policy number, cover amounts, expiry dates and licence numbers. Checks compare the company name across the pack and the cover against the contract’s minimums. Missing or expired items produce a message to the subcontractor naming the document. A project manager approves each complete pack. Every certificate’s expiry date goes into the project system with a reminder 30 days before it lapses. Tax forms are stored with restricted access and a retention period set with the contractor’s accountant. Nobody is approved or rejected by the workflow: if insurance has lapsed, the project manager decides what happens next.',
      ],
      points: [
        { title: 'Starting Point', description: 'Packs split, checked and typed by hand; expiry dates tracked in a spreadsheet, when tracked at all.' },
        { title: 'Where AI Fits', description: 'Splitting mixed PDFs, classifying each document and reading dates and amounts from varied layouts.' },
        { title: 'Where Rules Fit', description: 'Name and cover checks, chasers for missing items, expiry reminders, filing and retention.' },
        { title: 'What Stays Human', description: 'Approving each pack, and every decision about a subcontractor with lapsed or missing cover.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Document Processing Automation Is the Wrong Project',
      accentWords: 4,
      paragraphs: [
        'Document processing automation pays off when the same kinds of document arrive often and lead to the same next steps. It is the wrong project when documents are rare, when every one needs expert judgement, or when the real question is something else. If you need key terms and dates pulled out of a library of agreements for a lawyer to review, that is [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis). If staff need to ask questions across policies and manuals, that is a search problem better solved by [AI knowledge assistants](/services/ai-knowledge-assistants).',
        'It is also the wrong project when the data already exists in structured form. If a supplier can send e-invoices or a partner offers an API, use the data directly and skip reading altogether. We will say so in the audit if that is the better route.',
      ],
      points: [
        { title: 'Very Low Volume', description: 'A few documents a month rarely justify a build. Typing them is cheaper.' },
        { title: 'Structured Data Available', description: 'E-invoices, exports and APIs beat reading a PDF of the same data.' },
        { title: 'Judgement on Every Document', description: 'If every document needs an expert decision, automate intake and filing only.' },
        { title: 'Outside Our Scope', description: 'Bulk archive scanning, legal advice, and automated decisions about people or money.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Document Workflow Automation Is For',
    items: [
      { title: 'Teams Drowning in a Shared Inbox', description: 'Operations, finance or admin teams whose day starts with sorting attachments in one mailbox.' },
      { title: 'Businesses Collecting Packs', description: 'Firms that need a complete set of documents from each customer, supplier or subcontractor before work starts.' },
      { title: 'People With Approval Chains', description: 'Managers who approve documents by forwarded email and cannot show the trail later.' },
      { title: 'Regulated Record Keepers', description: 'Businesses with retention duties for tax, employment or customer records who want them applied by rule.' },
      { title: 'Microsoft 365 or Box Users', description: 'Organisations whose documents already live in SharePoint or Box and want to use what they license first.' },
      { title: 'Teams Replacing an Old Tool', description: 'Users of retired or closing services who need the workflow moved before support ends.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Systems a Document Workflow Connects',
    paragraphs: [
      'Document workflow automation is only finished when the data lands in a system and the file lands in storage. We connect intake channels, reading services and destinations through APIs and webhooks where they exist. We build most document workflows in [n8n](/platforms/n8n-automation-services), Power Automate, Make or Zapier, and often use [Airtable](/platforms/airtable-automation-services) as a review queue for smaller teams. For older systems with no API, [robotic process automation](/services/robotic-process-automation) can enter data through the screen.',
      'Where documents are sensitive, the workflow can run on infrastructure you control, such as self-hosted n8n, with reading services chosen by region and business API terms that exclude training on your content. What connects in your stack is confirmed during the audit.',
    ],
    groups: [
      { label: 'Intake', items: ['Shared mailboxes', 'Web and upload forms', 'SharePoint and OneDrive', 'Google Drive', 'Box', 'Scanners'] },
      { label: 'Reading Services', items: ['Azure Document Intelligence', 'Azure Content Understanding', 'Google Document AI', 'Amazon Textract', 'Amazon Bedrock Data Automation', 'OpenAI, Claude and Gemini'] },
      { label: 'Workflow and Review', items: ['n8n', 'Power Automate', 'Make', 'Zapier', 'Airtable', 'Slack and Teams approvals'] },
      { label: 'Destinations', items: ['Salesforce', 'HubSpot', 'QuickBooks', 'Xero', 'NetSuite', 'Business Central', 'Databases'] },
      { label: 'Records', items: ['SharePoint libraries', 'Microsoft Purview labels', 'Box', 'Google Drive', 'E-signature tools'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build Your Document Workflows With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We do not sell document software, so we can recommend a built-in feature, a suite or a custom workflow on its merits, and we build on platforms you own.',
    items: [
      { title: 'Failure Paths First', description: 'What happens to unreadable, unknown, duplicate and rejected documents is agreed before anything is built.' },
      { title: 'Tested on Your Documents', description: 'Every path is run on your real samples, including the difficult ones, before go-live.' },
      { title: 'Approvals You Can Defend', description: 'Written limits, separation of duties, backups and a record of every decision.' },
      { title: 'Retention Built In', description: 'Periods agreed with your advisers are attached to each document type, with logged deletion.' },
      { title: 'Narrow Access', description: 'The workflow gets only the permissions it needs, and every action is logged.' },
      { title: 'You Own Everything', description: 'Workflows and documentation are handed over. You pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Automate Your First Document Type',
    intro:
      'We start with one document type and extend once it is measured. It begins with a [free automation audit](/free-automation-audit). If you first need a wider view of where AI fits across the business, our [AI strategy advisory](/services/ai-strategy-advisory) service covers that before any build.',
    steps: [
      { title: 'Free Audit', description: 'We trace one document type from arrival to filing and note every manual step, handoff and wait.' },
      { title: 'Rules and Failure Paths', description: 'Fields, checks, review thresholds, approval limits, exceptions and retention are agreed in writing.' },
      { title: 'Samples and Answers', description: 'Your team supplies real past documents, including bad ones, with the correct values written down.' },
      { title: 'Build', description: 'Intake, splitting, reading, checks, review, approvals, delivery and filing on the agreed platform.' },
      { title: 'Shadow Run', description: 'The workflow runs alongside your team without touching live systems, and results are compared.' },
      { title: 'Launch and Measure', description: 'Delivery is switched on, queues are watched closely and rules are adjusted from real exceptions.' },
    ],
    note: 'Your written quote covers scope, platforms, deliverables, usage costs and timeline, including which document types are in the first phase.',
  },

  cta: {
    bandHeading: 'See where your documents wait',
    heading: 'Let Your Documents Move Without Being Carried',
    description:
      'Book a free, no-obligation document workflow audit. We will trace how one of your document types moves today, show which stages can run on their own, and be clear about where a person should stay in control.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Document Processing Software: Common Questions',
  faqSideText: 'Have a document type that always gets stuck? Bring a few examples to a free audit and we will map its workflow with you.',
  faqs: [
    {
      question: 'What does document processing software do?',
      answer:
        'It runs the full workflow for a business document: collecting it, splitting mixed files, identifying each document’s type, reading the fields, checking them, sending problems to a person, getting approvals, delivering the data to your systems, and filing the original with a retention period.',
    },
    {
      question: 'How is automated document processing different from data extraction?',
      answer:
        'Data extraction gets information out of a document. Automated document processing covers everything around that as well: intake, splitting, routing, review, approvals, delivery, filing and retention. Extraction is one stage inside the workflow.',
    },
    {
      question: 'How do I automate document processing?',
      answer:
        'Start with one document type. Collect real samples, write the fields, checks and approval limits, design what happens to documents that fail, build and test on the samples, run in parallel with your team for a while, then go live and measure cycle time, queue age and exceptions.',
    },
    {
      question: 'Can it split a PDF that contains several documents?',
      answer:
        'Yes, but check how. Several cloud services only split when you switch splitting on, and all of them work in whole pages. A good workflow shows the proposed page ranges to a person when the split is uncertain.',
    },
    {
      question: 'Which documents does a person still need to check?',
      answer:
        'Any document that fails a check against your rules or records, and any field you decide should always be checked, such as bank details or large amounts. Scores returned by document services help set thresholds, but they need testing on your own documents.',
    },
    {
      question: 'What happens to a document the software cannot handle?',
      answer:
        'It is held with a reason code, such as unreadable, unknown type or possible duplicate, and sent to a named owner with a time limit. Once fixed, it rejoins the workflow where it stopped.',
    },
    {
      question: 'How are duplicate documents caught?',
      answer:
        'Exact copies are caught by comparing a fingerprint of the file. Resubmissions, such as the same invoice scanned again, are caught by business checks like same supplier, number and amount. Possible duplicates are held for a person, not deleted.',
    },
    {
      question: 'Can approvals happen inside the workflow?',
      answer:
        'Yes. Workflow platforms such as Power Automate, n8n and Zapier have approval steps. Approvers can be chosen by document type and value, in sequence or in parallel, and every decision is recorded with the document.',
    },
    {
      question: 'How long should we keep processed documents?',
      answer:
        'It depends on the document and the country. Tax, employment and customer records each have their own periods, and privacy laws also limit keeping personal data longer than necessary. Set the periods with your advisers; the workflow then applies them by document type.',
    },
    {
      question: 'Are scanned copies and electronic signatures valid?',
      answer:
        'Generally yes, with conditions. US, EU and UK law recognise electronic signatures, with some exceptions, and tax authorities accept electronic records that are accurate and complete. Some originals must still be kept, so check the rules for each document type.',
    },
    {
      question: 'Do we need new document software?',
      answer:
        'Often not. Many businesses already license tools that can run part of the workflow, such as Power Automate or Document processing for Microsoft 365. We check what you have before recommending anything new.',
    },
    {
      question: 'Can sensitive documents stay in our environment?',
      answer:
        'Yes. The workflow can run on infrastructure you control, such as self-hosted n8n, with reading services chosen by region, restricted access to sensitive fields, and a log of every action.',
    },
  ],
};
