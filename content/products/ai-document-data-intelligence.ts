// content/products/ai-document-data-intelligence.ts
// Copy + SEO for /products/ai-document-data-intelligence (category parent).
//
// Accuracy rules for this page (keep them when editing):
// - Category overview of reading documents into data ("documents in"): the kinds of document AI tool and
//   how they bill, choosing a reading method per document type, measuring accuracy, review design,
//   security (prompt injection, model data use, processors) and which child page fits. Generating
//   documents ("documents out") belongs to /solutions/document-automation and is only linked here.
// - Capabilities stated are the ones on the site: capture from inboxes, forms, uploads and cloud folders;
//   OCR plus language models that find fields by meaning; classification and routing; validation against
//   formats, purchase orders and existing records; human review with the doubtful field flagged; approval
//   and filing; delivery to CRM, ERP, accounting, databases and storage where APIs exist; spreadsheet
//   cleaning; key terms from contracts; self-hosted options such as n8n.
// - Extraction quality depends on document quality and structure. Never promise an accuracy figure,
//   handwriting recognition, compliance certifications, legal advice or web scraping.
// - No statistics, prices, testimonials, certifications or guarantees about Clickmasters. Third-party facts
//   (vendor billing basis, model data-use terms, security guidance, laws) are dated and sourced in
//   content/seo-content/products-ai-document-data-intelligence-seo/06. Billing is stated as basis only.
//
// Keyword ownership (content/seo-content/products-ai-document-data-intelligence-seo/05): this page owns "AI document
// and data intelligence", "document AI solutions", "document and data automation", "types of document AI
// software (how to choose / how they bill)" and "document AI security". "Document extraction accuracy" (and the
// keyword "document AI accuracy", dropped here 15 Dec 2026) belongs to /blog/document-extraction-accuracy. The children
// own AI document processing software, AI data extraction software, AI OCR software, intelligent document
// processing (IDP) and AI contract analysis. "Document automation" (generation) belongs to the hub.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain
// text. Every link used is listed in `internalLinks`.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_DOCUMENT_DATA_INTELLIGENCE_PATH = '/products/ai-document-data-intelligence';

export const aiDocumentDataIntelligenceSeo: HubSeo = {
  name: 'AI Document & Data Intelligence',
  path: AI_DOCUMENT_DATA_INTELLIGENCE_PATH,
  title: 'AI Document and Data Intelligence Solutions | Clickmasters',
  description:
    'AI document and data intelligence: which reading tools fit which documents, how they bill, how accuracy is measured and how we keep people reviewing.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Document & Data Intelligence', path: AI_DOCUMENT_DATA_INTELLIGENCE_PATH },
  ],
};

export const aiDocumentDataIntelligenceKeywords = [
  'AI document and data intelligence',
  'document AI solutions',
  'document and data automation',
  'types of document AI software',
  'how to choose document AI',
  'document AI pricing per page',
  'document AI security',
  'prompt injection in documents',
  'what can AI do with business documents',
];

// Contextual internal links used in the copy below (targets checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'What Is AI Document and Data Intelligence?' },
  { anchor: 'AI OCR software', href: '/products/ai-document-data-intelligence/ai-ocr-software', section: 'Why Documents Still Slow Down Operations' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'What Document AI Can Do in Your Workflow' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'What Document AI Can Do in Your Workflow' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'Five Kinds of Document AI Tool' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Five Kinds of Document AI Tool' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'Choosing the Reading Method' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'Choosing the Reading Method' },
  { anchor: 'AI finance and accounting automation', href: '/products/ai-finance-accounting', section: 'Measuring Accuracy' },
  { anchor: 'document extraction accuracy', href: '/blog/document-extraction-accuracy', section: 'Measuring Accuracy' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Security' },
  { anchor: 'AI automation for healthcare', href: '/industries/ai-automation-for-healthcare', section: 'Security' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Security' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Documents by Department' },
  { anchor: 'AI contract analysis', href: '/products/ai-document-data-intelligence/ai-contract-analysis', section: 'Documents by Department' },
  { anchor: 'AI automation for law firms', href: '/industries/ai-automation-for-law-firms', section: 'Documents by Department' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Cleaning the Data That Moves Between Systems' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Worked Example' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Not a Fit' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where Your Document Data Goes' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where Your Document Data Goes' },
] as const;

export const aiDocumentDataIntelligence: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI Document & Data Intelligence',
    heading: 'AI Document and Data Intelligence, Checked Before It Counts',
    accentWords: 4,
    subheading:
      'Clickmasters turns the documents your business receives into data your systems can use. We pick the right reading tool for each document type, check every value against your rules and records, and send anything the AI is unsure about to a person with the doubtful field marked.',
    primaryCta: { text: 'Book a Free Document Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-document-data-intelligence/og.webp',
    imageAlt:
      'AI document and data intelligence by Clickmasters: documents read by the right tool, checked against your records and reviewed by people before the data is used',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Document capture', 'Classification', 'Field extraction', 'Validation', 'Human review', 'Delivery to your systems'],
  },

  intro: {
    eyebrow: 'From Documents to Data',
    heading: 'What Is AI Document and Data Intelligence?',
    paragraphs: [
      'AI document and data intelligence is the work of turning the documents your business receives into checked data your systems can use. A scanned delivery note, a PDF invoice, a completed application form, a spreadsheet exported from a partner’s system: each holds information that somebody currently reads and retypes. Automation collects the document, works out what it is, pulls out the details that matter and checks them before they reach your CRM, ERP, accounting system or database.',
      'It is the reading direction of document work: documents in. The opposite direction, producing proposals, contracts, letters and reports from templates, is [document automation](/solutions/document-automation), which has its own page. Many businesses need both, and the two often meet in one process, but the tools and the risks are different.',
      'This page is the overview of our document AI solutions. It explains the kinds of software that can read documents and how each is billed, how to choose a reading method for each document type, how accuracy is measured, how documents can be used to attack an AI system and how we prevent it, and which of the five specialist pages fits the problem in front of you. We are an automation agency, not a document software vendor: we build on platforms you own, and the workflows and documentation are yours.',
    ],
    problems: [
      'Staff spend hours each week copying details from PDFs and scans into other systems.',
      'Documents arrive through inboxes, forms, uploads and shared folders, and nobody has a single view of them.',
      'Every supplier, client or partner uses a different layout, so templates keep breaking.',
      'A document AI tool was trialled, but nobody measured how often it was wrong.',
      'Sensitive documents are being pasted into consumer AI chat tools to “save time”.',
    ],
  },

  explainer: {
    eyebrow: 'The Manual Baseline',
    heading: 'Why Documents Still Slow Down Operations',
    paragraphs: [
      'Most businesses already store their documents digitally. The problem is that a PDF in a folder is not data. Until someone opens it and types the order number into the right system, nothing downstream can use it. That reading-and-retyping step is often invisible in process maps, yet it sits in front of approvals, invoicing, onboarding, shipping and reporting.',
      'The documents themselves make it harder. Some are clean digital files, others are phone photos or second-generation scans with stamps across the text. Scanned pages have to be turned into text before anything else can happen, which is the job covered by our page on [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software). After that, the challenge is understanding: which number is the total, which date is the due date, and whether this file is the document you expected at all.',
    ],
    points: [
      { title: 'Retyping', description: 'Details are copied by hand from documents into CRMs, ERPs, accounting tools and spreadsheets.' },
      { title: 'Scattered Intake', description: 'Files arrive by email, web form, upload and shared drive, each checked on a different schedule.' },
      { title: 'Layout Variety', description: 'The same type of document looks different from every sender, so fixed templates fail.' },
      { title: 'Late Error Discovery', description: 'A mistyped figure or wrong reference surfaces only when a later process breaks.' },
      { title: 'Lost Context', description: 'The source file and the data typed from it end up in separate places, so questions take time to answer.' },
    ],
  },

  features: {
    eyebrow: 'Capabilities',
    heading: 'What Document AI Can Do in Your Workflow',
    intro:
      'Every capability is configured around your documents, rules and destination systems, and most projects combine several. A whole document workflow, from intake to filing, is covered on the [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software) page. Where the main need is getting fields, tables and line items out of files into clean records, see [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software).',
    items: [
      { title: 'Capture From Every Channel', description: 'Documents are collected from email inboxes, web forms, uploads and cloud folders, and processing starts when one arrives.' },
      { title: 'OCR for Scans and Images', description: 'Scanned pages, photos and image-only PDFs are converted into machine-readable text first.' },
      { title: 'Classification', description: 'Each file is identified as an invoice, form, contract, delivery note or something else, and sent to the matching workflow.' },
      { title: 'Extraction by Meaning', description: 'Language models locate the fields you need by what they mean, not where they sit, across layouts from different senders.' },
      { title: 'Validation', description: 'Values are checked against expected formats, purchase orders and the records you already hold before they move on.' },
      { title: 'Human Review', description: 'Uncertain or mismatched items go to a person, with the field in doubt highlighted next to the source page.' },
      { title: 'Routing and Filing', description: 'Documents reach the right approver, then are stored in a consistent folder structure with the data linked.' },
      { title: 'Data Cleaning', description: 'Messy spreadsheets and exports are standardized so they can move between systems without manual tidying.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How a Document Becomes a Record in Your System',
    intro:
      'The document types differ, but almost every build follows the same controlled route from arrival to a finished, checked record.',
    steps: [
      { title: 'Arrive', description: 'A file lands in a monitored inbox, form, upload page or cloud folder, and the workflow starts automatically.' },
      { title: 'Identify', description: 'The document is classified by type, so a delivery note and a credit note do not go down the same path.' },
      { title: 'Read', description: 'OCR handles scanned pages, then the chosen reading tool extracts the fields, tables and line items your process needs.' },
      { title: 'Check', description: 'Extracted values are compared with your rules and records. Anything inconsistent or uncertain is flagged.' },
      { title: 'Review', description: 'A person confirms flagged fields and approves where your process requires it. Clean documents carry straight on.' },
      { title: 'Deliver', description: 'Approved data is written to your CRM, ERP, accounting tool or database, with the original file stored alongside it.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Document and Data Automation Changes',
    intro:
      'The gain is not only speed. Information from documents becomes reliable, traceable and available to the next process without someone carrying it there.',
    items: [
      { title: 'Less Retyping', description: 'Details are captured once from the document and reused, so staff check data instead of entering it.' },
      { title: 'Errors Caught at the Door', description: 'Validation runs as each document arrives, before a wrong figure reaches another system.' },
      { title: 'One Intake, Not Five', description: 'Every channel feeds one flow, so documents stop waiting in an inbox nobody checked today.' },
      { title: 'Traceable Records', description: 'Each record keeps a link to its source file, which makes queries and audits faster to answer.' },
      { title: 'Measured Accuracy', description: 'You know how often each field is right, from tests on your documents and checks after launch.' },
      { title: 'Volume Without Extra Admin', description: 'More documents are absorbed by the workflow rather than by additional manual hours.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI Plus Oversight',
    heading: 'What AI Reads and What People Decide',
    paragraphs: [
      'Language models are good at reading. They can find a policy number on a page they have never seen, tell a quote from an invoice, or summarize a long attachment into the five details a team needs. They are not infallible, and a confident-looking wrong answer is worse than an empty field. A model’s own statement of how sure it is cannot be trusted on its own, so we do not rely on it. Every value is checked against rules and records instead: the totals add up, the reference exists, the date is plausible, the customer matches. Anything that fails goes to a person.',
      'People keep the decisions. They set the fields and rules, review flagged values, approve where approval matters and own the records that result. Access is limited to what each workflow needs, actions are logged, and where documents are sensitive the processing can run on infrastructure you control.',
    ],
    aiDoes: [
      'Reads scans, PDFs, forms and emails',
      'Identifies the type of each document',
      'Finds fields and tables by meaning',
      'Summarizes long documents for reviewers',
      'Matches messy names to existing records',
      'Marks fields it could not find',
    ],
    peopleDo: [
      'Define fields, rules and approval steps',
      'Confirm flagged or mismatched values',
      'Approve documents that commit the business',
      'Own the final records and decisions',
      'Review accuracy reports and decide on changes',
    ],
  },

  spotlight: {
    eyebrow: 'Know the Tools',
    heading: 'Five Types of Document AI Software, and How They Bill, as of December 2026',
    paragraphs: [
      'Software that reads documents comes in five kinds, and each bills differently. OCR engines turn images of text into text and nothing more; they are the first step for scans and photos. Cloud document AI services go further and return fields, tables and key-value pairs: Microsoft’s Azure Document Intelligence, Google Cloud Document AI and Amazon Textract are the main ones. All three bill per page analysed, with prebuilt models for common documents such as invoices and receipts, and custom models or adapters you train on your own sample documents. Azure analyses every page of a file unless you send a page range and offers a free tier of 500 pages a month; Google bills custom processors for hosting by the hour on top of the per-page charge.',
      'General language models from OpenAI, Anthropic and Google can also read a page directly, from its text or an image, and return the fields you ask for in a fixed structure. They bill by the amount of text processed rather than by page, handle unusual layouts well and need no training, but need the strongest checks. Dedicated platforms for [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) package capture, extraction, review screens and workflows for high volumes. Finally, document features inside software you already run: Power Automate’s AI Builder document processing, which Microsoft is moving from AI Builder credits to Copilot Credits (AI Builder add-on and seeded credits reached end of life on 1 November 2026, with existing credits honoured to the end of each contract), and the invoice-reading agents now built into accounting systems. Where a document must be keyed into an old system with no API, [robotic process automation](/services/robotic-process-automation) can do the typing at the end of the chain.',
      'Because cloud document AI pricing is per page and language model pricing follows the amount of text, the cheapest choice depends on the document. We are not tied to any of these. For each document type we choose the cheapest tool that reads it reliably, and we estimate monthly pages and usage costs on your volumes before anything is built.',
    ],
    points: [
      { title: 'OCR Engines', description: 'Images of text into text; the first step for scans and photos, with no understanding of fields.' },
      { title: 'Cloud Document AI', description: 'Azure, Google and AWS services returning fields and tables, billed per page analysed.' },
      { title: 'Language Models', description: 'Read varied layouts into a fixed structure with no training, billed by text processed.' },
      { title: 'IDP Platforms', description: 'Capture, extraction, review screens and workflow in one product, for high volumes.' },
      { title: 'Built-In Features', description: 'Document processing inside Power Automate, accounting systems and other software you license.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Choosing the Reading Method',
      heading: 'How to Choose a Reading Method for Each Document Type',
      accentWords: 3,
      paragraphs: [
        'The best reading method is often no reading at all. If the data already exists in structured form, use it: a supplier who can send a structured e-invoice, a partner whose system has an API or a portal that exports a clean spreadsheet. E-invoicing mandates across Europe are making this more common for invoices, which our [invoice automation](/solutions/invoice-automation) page covers. Reading a PDF that was generated from a database is a last resort, not a first choice.',
        'Where reading is needed, the document decides the method. Fixed forms that always look the same suit a prebuilt or trained model from a cloud document AI service, which is cheap per page and consistent. Documents of the same type from many senders, such as invoices, delivery notes and certificates, suit a language model asked for a fixed set of fields, with checks after. Scans and photos need OCR first, and handwriting is read where it is clear and flagged for a person where it is not. Long tables, such as statements and price lists, need a tool that keeps rows and columns together. When a very high volume of one unusual document type justifies training a model of its own, that is [custom AI development](/services/custom-ai-development) work.',
      ],
      points: [
        { title: 'Structured Data First', description: 'E-invoices, APIs and clean exports are used directly, with no reading step.' },
        { title: 'Fixed Forms', description: 'A prebuilt or trained cloud model, consistent and cheap per page.' },
        { title: 'Many Layouts, One Type', description: 'A language model asked for fixed fields, with checks on every value.' },
        { title: 'Scans and Handwriting', description: 'OCR first; clear handwriting read, unclear handwriting sent to a person.' },
        { title: 'Long Tables', description: 'A tool that keeps rows and columns intact, with totals checked against the lines.' },
      ],
    },
    {
      eyebrow: 'Measuring Accuracy',
      heading: 'How to Measure Document AI Accuracy Before and After Launch',
      accentWords: 4,
      paragraphs: [
        'Vendors quote accuracy figures measured on their own test documents. The only figure that matters is accuracy on yours. Before launch, we build a test set of your real past documents, including faint scans and awkward layouts, with the correct values typed in by your team. The workflow runs on that set and every field is compared: how often the invoice number is right, how often the total is right, how often a document is classified correctly. The result tells you which fields can flow straight through and which always need a second look.',
        'After launch, two numbers are watched. The first is the share of documents that pass every check without a person touching them. The second is how often a reviewer corrects a value the AI supplied, by field and by sender. A sample of documents that passed every check is also reviewed by a person each month, because a value can be wrong and still pass. Accuracy drifts when a sender changes its layout or a new document type starts arriving, and these numbers show it within weeks. Our [AI finance and accounting automation](/products/ai-finance-accounting) page applies the same method to invoices, receipts and other documents where numbers carry money. For the full method, including a human baseline, a check on confidence scores and a pilot scorecard, see our guide to [document extraction accuracy](/blog/document-extraction-accuracy).',
      ],
      points: [
        { title: 'Your Test Set', description: 'Real past documents with correct values entered by your team, hard cases included.' },
        { title: 'Field by Field', description: 'Accuracy measured per field and per document type, not as one headline number.' },
        { title: 'Straight-Through Share', description: 'The share of documents that pass every check without a person touching them.' },
        { title: 'Correction Rate', description: 'How often reviewers change an AI value, by field and by sender, tracked over time.' },
        { title: 'Monthly Sample', description: 'Documents that passed every check are spot-checked, because passing is not proof.' },
      ],
    },
    {
      eyebrow: 'Security',
      heading: 'Document AI Security: Hidden Instructions, Data Use and Where Files Go',
      accentWords: 6,
      paragraphs: [
        'Documents can attack an AI system. A PDF or email can carry text a person never sees, such as white text or a line in the metadata, telling the model to ignore its instructions, change a bank account number or send data somewhere. OWASP lists prompt injection as the first risk in its 2025 Top 10 for large language model applications, including indirect injection through files and web pages the model reads, and says there is no known fool-proof prevention. So we design every workflow on the assumption that prompt injection in documents will be attempted. The AI step in a document workflow can only return values into a fixed structure; it cannot send emails, call other systems or change records. Every value it returns is checked by rules, and changes to sensitive fields such as bank details always go to a person.',
        'Where the documents go matters as much. OpenAI says data sent to its API has not been used to train its models since 1 March 2023 unless the customer opts in, and keeps abuse-monitoring logs for up to 30 days by default. Anthropic’s commercial terms say it may not train models on customer content from its API. Under the GDPR, any service that processes personal data in your documents on your behalf needs a processor agreement, and in US healthcare a vendor handling protected health information needs a business associate agreement, which our page on [AI automation for healthcare](/industries/ai-automation-for-healthcare) covers. For the most sensitive documents, [n8n](/platforms/n8n-automation-services) can be self-hosted so files stay on your servers, and models can be chosen by the region they run in. If staff are already pasting documents into consumer chat tools, a written AI policy from our [AI strategy and advisory](/services/ai-strategy-advisory) work is the first fix.',
      ],
      points: [
        { title: 'Hidden Instructions', description: 'The AI step can only return fields; it cannot send, call or change anything.' },
        { title: 'Checks After Reading', description: 'Every returned value is validated, and sensitive fields always go to a person.' },
        { title: 'Business API Terms', description: 'Models used through business APIs whose terms exclude training on your content.' },
        { title: 'Processor Agreements', description: 'GDPR processor terms, and business associate agreements for US health data, in place.' },
        { title: 'Self-Hosting Option', description: 'Workflows on your own servers and models chosen by region for the most sensitive files.' },
      ],
    },
    {
      eyebrow: 'Documents by Department',
      heading: 'Document and Data Automation by Department',
      accentWords: 2,
      paragraphs: [
        'Every department has its own document load, but the pattern repeats: a document arrives, someone reads it, and the information is needed somewhere else. Finance teams handle invoices, receipts and statements, and supplier invoices from inbox to posted bill are covered by our [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page. Legal teams need key terms, dates and figures pulled out of agreements into a register, which is [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis), with every legal judgment staying with a lawyer. Firms can read more on our page about [AI automation for law firms](/industries/ai-automation-for-law-firms).',
        'Operations and logistics teams handle manifests, bills of lading, delivery notes and inventory reports. HR and service teams collect onboarding packs and certificates that must be complete before work begins. Healthcare providers handle intake and referral paperwork, where data-handling requirements are agreed per project before anything is built.',
      ],
      points: [
        { title: 'Finance', description: 'Invoices, receipts and statements captured, read, validated and posted to the accounting system.' },
        { title: 'Legal', description: 'Key terms, dates and figures extracted into a register for a lawyer to review.' },
        { title: 'Operations and Logistics', description: 'Manifests, bills of lading, delivery notes and inventory reports turned into records.' },
        { title: 'HR and Onboarding', description: 'Onboarding packs and certificates checked for completeness and filed with details captured.' },
        { title: 'Healthcare', description: 'Intake and referral paperwork, scoped per project with access and hosting agreed up front.' },
      ],
    },
    {
      eyebrow: 'Data, Not Just Documents',
      heading: 'Cleaning the Data That Moves Between Systems',
      accentWords: 3,
      paragraphs: [
        'Not every problem starts with a PDF. Many teams receive spreadsheets and exports that are technically structured but practically unusable: dates in three formats, customer names spelled differently in every row, product codes with stray spaces, and columns that change order from one week to the next. Someone cleans them by hand before importing, every time.',
        'The same approach applies. A workflow picks up the file, standardizes formats, maps columns to the destination system, flags rows that fail your rules and imports the rest. AI helps where the mess is about meaning, such as matching “Acme Ltd” and “ACME Limited” to the same account, while fixed rules handle formats and required fields. Where the real need is moving data between many systems or into a data warehouse, our [data and integration](/services/data-and-integration) work covers it.',
      ],
      points: [
        { title: 'Format Standardization', description: 'Dates, currencies, phone numbers and codes are converted to the format your system expects.' },
        { title: 'Column Mapping', description: 'Incoming columns are matched to destination fields, even when a sender renames or reorders them.' },
        { title: 'Record Matching', description: 'Rows are matched to existing customers, suppliers or products, with uncertain matches held for review.' },
        { title: 'Rejected Rows Reported', description: 'Rows that fail validation are returned with the reason, instead of silently dropped.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: An Insurance Broker’s Submission Packs',
      accentWords: 3,
      paragraphs: [
        'This is an illustration, not a client case. A 40-person commercial insurance broker receives new-business submissions by email: an application form, a loss history from the previous insurer, a schedule of locations and values as a spreadsheet, and sometimes photos of certificates. Account handlers spend much of each morning retyping these into the broker’s management system and a market submission template, and a missing loss history is often noticed only when an insurer asks for it.',
        'The audit splits the pack by document type. Application forms follow standard layouts, so a cloud document AI model reads them per page. Loss histories come from dozens of insurers in different layouts, so a language model extracts a fixed set of fields, and the claim lines are added up and checked against the stated totals. The schedule of values is not read at all: it is already a spreadsheet, so a workflow cleans the columns and maps them. Each pack is tracked in an [Airtable](/platforms/airtable-automation-services) base with its status, and a pack missing a document gets a request to the client drafted for the handler to send.',
        'Handlers review only the flagged fields, beside the source page. Nothing is sent to an insurer automatically, and no AI step decides cover, price or whether to accept a risk. The AI step can only return fields, so an instruction hidden in a client’s document cannot make it act, and the test set of past packs is re-run whenever a new insurer’s loss history layout appears.',
      ],
      points: [
        { title: 'Starting Point', description: 'Submission packs retyped by hand, and missing documents noticed late.' },
        { title: 'Method per Document', description: 'Cloud model for forms, language model for loss histories, no reading for spreadsheets.' },
        { title: 'Where AI Fits', description: 'Reading varied loss histories and drafting requests for missing documents.' },
        { title: 'What Stays Human', description: 'Flagged values, every message to clients and insurers, and all decisions about cover.' },
      ],
    },
    {
      eyebrow: 'Which Page Fits',
      heading: 'Match Your Document Problem to the Right Page',
      accentWords: 3,
      paragraphs: [
        'The five pages in this range are split by problem. Start with the one that matches where your time goes. If you are comparing vendors or approaches and want to understand intelligent document processing as a category, that page explains how the components fit and when the full approach is more than you need.',
        'Many projects touch several of these at once. A common sequence is to automate one high-volume document type end to end, then extend the same intake and checks to the next.',
      ],
      points: [
        { title: '“We need a whole document workflow automated”', description: 'AI Document Processing Software: intake, classification, extraction, validation, approval, filing and delivery per document type.' },
        { title: '“We just need the data out of these files”', description: 'AI Data Extraction Software: fields, tables and line items from PDFs, emails, forms and spreadsheets into clean, structured data.' },
        { title: '“Our documents are scans and photos”', description: 'AI OCR Software: reading image-based documents into searchable text as the first step before extraction.' },
        { title: '“We are evaluating IDP”', description: 'Intelligent Document Processing: the methodology, how it compares with OCR and RPA, and how to evaluate it.' },
        { title: '“We have stacks of contracts to review”', description: 'AI Contract Analysis: key terms, dates and figures pulled into a register, with legal judgment kept with your lawyers.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Document AI Is Not the Right Project',
      accentWords: 4,
      paragraphs: [
        'Some document problems need something else. If your team mainly needs to search a library of documents and get answers with sources, rather than turn each document into fields, that is a job for [AI knowledge assistants](/services/ai-knowledge-assistants). If the problem is producing documents, it is document automation. If you receive a handful of a document type each month, typing them is usually cheaper than automating them. And if the data already exists in a system you can connect to, connect to it instead of reading its printouts.',
        'We also do not scrape websites, digitise large paper archives as a bulk scanning service, give legal advice or let AI make decisions about people, cover, credit or payments. Where the audit turns up any of these needs, we say so and suggest the right kind of help.',
      ],
      points: [
        { title: 'Search, Not Extraction', description: 'Answering questions across a document library is a knowledge assistant project.' },
        { title: 'Documents Out', description: 'Generating proposals, contracts and letters from templates is document automation.' },
        { title: 'Very Low Volume', description: 'A few documents a month rarely justify a build; typing them is cheaper.' },
        { title: 'Outside Our Scope', description: 'Web scraping, bulk archive scanning, legal advice and automated decisions about people or money.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Uses Document and Data Automation',
    items: [
      { title: 'Operations Managers', description: 'Leaders whose teams spend a visible part of the week reading documents and typing their contents elsewhere.' },
      { title: 'Finance Teams', description: 'Payables and receivables teams processing invoices, receipts and statements from many senders in many formats.' },
      { title: 'Law Firms and Legal Teams', description: 'Teams that need key terms and dates pulled from agreements into a register for review.' },
      { title: 'Logistics Companies', description: 'Carriers, forwarders and distributors handling manifests, bills of lading and inventory reports daily.' },
      { title: 'Brokers and Agencies', description: 'Businesses that collect packs of documents from clients before they can quote or act.' },
      { title: 'Regulated Teams', description: 'Organisations that need document workflows with access controls, audit trails and hosting choices.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Where Your Document Data Goes',
    paragraphs: [
      'Extracted and approved data is written to the systems your team already works in: CRMs such as Salesforce and HubSpot, ERPs, accounting tools such as QuickBooks, Xero and NetSuite, databases, Airtable and cloud storage. Connections are made through APIs and webhooks where the system offers them, and what can be connected in your stack is confirmed in the audit.',
      'Workflows run on platforms such as n8n, [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or Power Automate. The reading is done by the tool chosen for each document type: a cloud document AI service from Microsoft, Google or AWS, or a model from OpenAI, Anthropic or Google. Where documents are sensitive, n8n can be self-hosted so files and data stay inside your environment.',
    ],
    groups: [
      { label: 'Intake Channels', items: ['Email inboxes', 'Web forms', 'Upload pages', 'Cloud folders'] },
      { label: 'Business Systems', items: ['Salesforce', 'HubSpot', 'QuickBooks', 'Xero', 'NetSuite', 'Databases'] },
      { label: 'Workflow Platforms', items: ['n8n', 'Make', 'Zapier', 'Power Automate', 'Airtable'] },
      { label: 'Document AI Services', items: ['Azure Document Intelligence', 'Google Document AI', 'Amazon Textract'] },
      { label: 'AI Models', items: ['OpenAI', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Connections', items: ['APIs', 'Webhooks', 'RPA bots'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build Document Automation With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency, not a document software vendor. We choose the reading tool per document type, build inside the platforms you own, and are direct about what the technology can and cannot read reliably.',
    items: [
      { title: 'Tool-Neutral', description: 'Cloud document AI, language models or built-in features, chosen per document type and volume.' },
      { title: 'Tested on Your Documents', description: 'Accuracy measured field by field on your real past documents before launch.' },
      { title: 'Review Built In', description: 'Checks and a human review step are part of the first design, not an afterthought.' },
      { title: 'Secure by Design', description: 'AI steps that can only return fields, business API terms and self-hosting where needed.' },
      { title: 'Honest About Limits', description: 'If a document type is too poor in quality or too varied to automate well, we will say so.' },
      { title: 'You Own Everything', description: 'Workflows and documentation are handed over, and you pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Automate Your First Document Process',
    intro:
      'We start with one document type that costs the most manual time, prove the approach on your own files and extend from there. Each step has a gate: you approve the field map, the reading method and the usage estimate before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'We review where documents come from, what types you receive and which manual steps follow.' },
      { title: 'Field and Rule Map', description: 'The fields to capture, checks, approvals and destination systems are written down and agreed.' },
      { title: 'Test Set', description: 'Real past documents, including difficult ones, are gathered with the correct values entered by your team.' },
      { title: 'Build', description: 'Reading, checks, review and integrations are built on the platform agreed in the quote.' },
      { title: 'Measure and Launch', description: 'Accuracy is measured on the test set, then early live runs are reviewed closely.' },
      { title: 'Refine', description: 'Patterns in flagged documents are used to adjust prompts and rules, within the monitoring scoped in your quote.' },
    ],
    note: 'Your written quote covers scope, platforms, deliverables, estimated page and usage costs, and timeline for each stage.',
  },

  cta: {
    bandHeading: 'Find the document worth automating first',
    heading: 'Stop Retyping What Your Documents Already Say',
    description:
      'Book a free, no-obligation document automation audit. Bring a few sample documents. We will show where reading, checking and routing could be automated, which tool suits each document, and where a person should stay involved.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  related: {
    eyebrow: 'Document & Data Intelligence',
    heading: 'Five Ways to Turn Documents Into Data',
    intro:
      'Each page focuses on one part of the problem, from reading scans to analysing contracts.',
    items: [
      {
        title: 'AI Document Processing Software',
        description: 'Whole document workflows from intake to filing: classification, extraction, validation, approval and delivery.',
        href: '/products/ai-document-data-intelligence/ai-document-processing-software',
      },
      {
        title: 'AI Data Extraction Software',
        description: 'Fields, tables and line items from PDFs, emails, forms and spreadsheets into clean, validated records.',
        href: '/products/ai-document-data-intelligence/ai-data-extraction-software',
      },
      {
        title: 'AI OCR Software',
        description: 'Scans, photos and image-only PDFs turned into searchable, usable text.',
        href: '/products/ai-document-data-intelligence/ai-ocr-software',
      },
      {
        title: 'Intelligent Document Processing',
        description: 'The IDP approach explained, how it compares with OCR and RPA, and how to evaluate it.',
        href: '/products/ai-document-data-intelligence/intelligent-document-processing',
      },
      {
        title: 'AI Contract Analysis',
        description: 'Key terms, dates and figures pulled from contracts into a searchable register for lawyers to review.',
        href: '/products/ai-document-data-intelligence/ai-contract-analysis',
      },
    ],
  },

  faqHeading: 'AI Document and Data Intelligence: Common Questions',
  faqSideText: 'Not sure which of your documents to automate first? Bring a few samples to a free audit and we will look at them with you.',
  faqs: [
    {
      question: 'What is AI document and data intelligence?',
      answer:
        'It is the use of OCR, document AI services, language models and workflow automation to turn incoming documents into checked, structured data. Documents are collected, classified, read, validated against your records and delivered to your systems, with people reviewing anything uncertain.',
    },
    {
      question: 'Which documents can be automated?',
      answer:
        'Typical candidates include invoices, receipts, application and intake forms, onboarding packs, contracts, loss histories, shipping manifests, bills of lading, inventory reports and spreadsheets from partners. The best start is a document you receive often, in reasonable quality, with a clear set of fields someone currently retypes.',
    },
    {
      question: 'What kinds of document AI software are there?',
      answer:
        'Five broad kinds: OCR engines, cloud document AI services such as Azure Document Intelligence, Google Document AI and Amazon Textract, general language models, dedicated intelligent document processing platforms, and document features built into software you already license.',
    },
    {
      question: 'How is document AI billed?',
      answer:
        'Cloud document AI services bill per page analysed, with extra charges for some custom models. Language models bill by the amount of text processed. Built-in features use the vendor’s own credits. We estimate monthly pages and usage on your volumes before anything is built.',
    },
    {
      question: 'How accurate is AI at reading documents?',
      answer:
        'It depends on the documents. Clean digital PDFs are usually read well; faint scans, stamps and handwriting are harder. We do not promise a fixed figure. We measure accuracy field by field on your own past documents before launch, check every value against rules and records, and track corrections after launch.',
    },
    {
      question: 'Do we need a template for each supplier or client?',
      answer:
        'No. Language models find fields by meaning rather than position, so different layouts of the same document type can be handled by one workflow. We still test with samples from your main senders, because some layouts are harder than others.',
    },
    {
      question: 'Can it handle scanned paper and handwriting?',
      answer:
        'Scans and photos are converted to text with OCR first, then processed like any other document. Clear handwriting can often be read; unclear handwriting and poor scans are flagged for a person rather than guessed.',
    },
    {
      question: 'Can a document trick the AI?',
      answer:
        'It can try. Hidden text in a file can contain instructions aimed at the model, which is known as prompt injection. We limit the AI step so it can only return fields, never send messages or change records, and every value is checked before it is used.',
    },
    {
      question: 'Are our documents used to train AI models?',
      answer:
        'We use models through business APIs whose terms exclude training on customer content by default, such as OpenAI’s API and Anthropic’s commercial terms. Processor agreements are put in place where personal data is involved, and the most sensitive workflows can run on your own servers.',
    },
    {
      question: 'Where does the extracted data go?',
      answer:
        'Into the systems you already use, such as Salesforce, HubSpot, QuickBooks, Xero, NetSuite, databases, Airtable or cloud storage, where they offer API access. Older systems without an API can sometimes be updated by an RPA bot. What can be connected is confirmed in the audit.',
    },
    {
      question: 'What is the difference between document AI and document automation?',
      answer:
        'Document AI reads documents you receive and turns them into data. Document automation produces documents, such as proposals, contracts and letters, from templates and data you already hold. Many processes need both, but they use different tools.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit and bring a few sample documents. We agree the first document type to automate, build a test set from your past documents and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
