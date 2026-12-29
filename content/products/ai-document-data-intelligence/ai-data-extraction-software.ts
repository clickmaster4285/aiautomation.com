// content/products/ai-document-data-intelligence/ai-data-extraction-software.ts
// Copy + SEO for /products/ai-document-data-intelligence/ai-data-extraction-software.
// Rewritten 11 December 2026. Package: content/seo-content/products-ai-data-extraction-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the DATA: which fields come out of which documents, how they are normalized and validated, and
//   how they reach the destination system. Owned elsewhere: reading scans and images (ai-ocr-software); the
//   end-to-end document workflow, intake, splitting, classification and routing (ai-document-processing-software);
//   the IDP method, confidence scoring as a programme and evaluation (intelligent-document-processing);
//   contract registers and clause search (ai-contract-analysis); AP approval and payment
//   (/products/ai-finance-accounting/ai-invoice-processing-software). Those topics get a short paragraph and a link.
// - Clickmasters builds custom extraction workflows on platforms the client owns. It is not a SaaS vendor.
//   The client pays platform and AI usage costs directly and owns the workflows and documentation.
// - NO web scraping. No statistics, accuracy percentages, time saved, prices, testimonials, customer names,
//   certifications or compliance claims (GDPR, HIPAA, SOC 2, ISO 27001). Extraction does not replace legal review.
// - The JSON sample and the purchase order walkthrough are illustrations, labelled as such. Not client data.
// - Vendor facts are dated and sourced (OpenAI, Anthropic, Google, Microsoft, AWS, OWASP, n8n, Make, Zapier,
//   Salesforce Trailhead, HubSpot, Oracle NetSuite, Xero OpenAPI spec, Microsoft Power Automate). NOT stated
//   (unverified on 11 Dec 2026): QuickBooks API details (Intuit docs did not load), Xero and Salesforce rate-limit
//   figures, n8n NetSuite community nodes, Google Form Parser table limits and parser version retirements,
//   the Textract Insights launch date and how it relates to Bedrock Data Automation.
// - Native connector claims are limited to what the platforms' own pages list: Make and Zapier have apps for
//   Salesforce, HubSpot, QuickBooks Online, Xero, NetSuite, Airtable, PostgreSQL and MySQL; n8n has built-in
//   nodes for all of those except NetSuite; n8n's Xero node covers contacts and invoices only and its
//   QuickBooks node has no purchase order resource.
// - Third-party facts were opened on 11 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro,
// gettingStarted.intro and integrations paragraphs. Every link used is listed in `internalLinks`.
// No links to noindex /solutions/*/for-* pages. No links in FAQs.
// 21 Dec 2026: Search Console query "automatic data extraction" worked in (about 8 visible uses, one FAQ), always in the
// documents-to-systems sense; never web scraping. "ai data extraction" already appears 17 times: not increased.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_DATA_EXTRACTION_SOFTWARE_PATH = '/products/ai-document-data-intelligence/ai-data-extraction-software';

export const aiDataExtractionSoftwareSeo: HubSeo = {
  name: 'AI Data Extraction Software',
  path: AI_DATA_EXTRACTION_SOFTWARE_PATH,
  title: 'AI Data Extraction Software & Services | Clickmasters',
  description:
    'AI data extraction software built around your systems: fields and tables from PDFs, orders, forms and spreadsheets, checked and sent to your CRM or ERP.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Document & Data Intelligence', path: '/products/ai-document-data-intelligence' },
    { name: 'AI Data Extraction Software', path: AI_DATA_EXTRACTION_SOFTWARE_PATH },
  ],
};

export const aiDataExtractionSoftwareKeywords = [
  'AI data extraction software',
  'automated data extraction software',
  'automatic data extraction',
  'AI document data extraction',
  'document data extraction software',
  'PDF data extraction software',
  'extract data from PDFs',
  'PDF table extraction',
  'purchase order data extraction',
  'automated form data extraction',
  'spreadsheet data extraction',
  'email data extraction',
  'custom AI data extraction',
  'template-based vs AI extraction',
  'LLM data extraction',
  'how does AI data extraction work',
];

// Contextual internal links used in the copy below (all indexable).
export const internalLinks = [
  { anchor: 'document extraction accuracy', href: '/blog/document-extraction-accuracy', section: 'Why Extracted Values Are Never Trusted Automatically' },
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'What Is AI Data Extraction Software?' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'What Is AI Data Extraction Software?' },
  { anchor: 'AI OCR software', href: '/products/ai-document-data-intelligence/ai-ocr-software', section: 'From Document to Data Model (explainer); PDF Data Extraction (extras)' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What Our Automated Data Extraction Software Does (features intro)' },
  { anchor: 'supplier invoice processing workflow', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Where the Model Reads and Where Rules Check; Invoices and Bank Statements' },
  { anchor: 'document automation with Airtable', href: '/platforms/airtable-automation-services', section: 'Spreadsheet Data Extraction and Normalization (spotlight)' },
  { anchor: 'AI order processing automation', href: '/products/ai-ecommerce-automation/ai-order-processing-automation', section: 'Purchase Order Data Extraction Into Your ERP' },
  { anchor: 'AI bookkeeping software', href: '/products/ai-finance-accounting/ai-bookkeeping-software', section: 'Invoice and Bank Statement Extraction' },
  { anchor: 'AI contract analysis', href: '/products/ai-document-data-intelligence/ai-contract-analysis', section: 'Contracts, Shipping Documents and Forms' },
  { anchor: 'AI logistics automation', href: '/products/industry-specific-ai-automation/ai-logistics-automation', section: 'Contracts, Shipping Documents and Forms' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'Contracts, Shipping Documents and Forms; Data Extraction vs OCR vs Document Processing' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Security and Data Handling' },
  { anchor: 'AI healthcare automation', href: '/products/industry-specific-ai-automation/ai-healthcare-automation', section: 'Security and Data Handling' },
  { anchor: 'finance and accounting teams', href: '/industries/ai-automation-for-finance-accounting', section: 'AI Data Extraction by Industry' },
  { anchor: 'healthcare administrators', href: '/industries/ai-automation-for-healthcare', section: 'AI Data Extraction by Industry' },
  { anchor: 'law firms', href: '/industries/ai-automation-for-law-firms', section: 'AI Data Extraction by Industry' },
  { anchor: 'online retailers', href: '/industries/ai-automation-for-ecommerce', section: 'AI Data Extraction by Industry' },
  { anchor: 'property teams', href: '/industries/ai-automation-for-real-estate', section: 'AI Data Extraction by Industry' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Where Extracted Data Can Be Delivered (integrations)' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where Extracted Data Can Be Delivered (integrations)' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where Extracted Data Can Be Delivered (integrations)' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Where Extracted Data Can Be Delivered (integrations)' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'How We Set Up Your Data Extraction (gettingStarted intro)' },
] as const;

const PO_JSON = `{
  "document": {
    "type": "purchase_order",
    "source_file": "PO-55812.pdf",
    "received_at": "2026-12-03T09:14:00Z",
    "pages": 2
  },
  "header": {
    "po_number": { "value": "55812", "page": 1, "confidence": 0.98 },
    "po_date": { "value": "2026-12-02", "raw": "02/12/2026", "page": 1 },
    "customer": { "value": "Example Kitchens Ltd", "matched_account": "C-10442", "page": 1 },
    "ship_to": { "value": "Unit 4, Dock Road, Bristol", "page": 1 },
    "requested_delivery": { "value": "2026-12-12", "raw": "12 Dec", "page": 1 },
    "currency": "GBP"
  },
  "lines": [
    {
      "line": 1,
      "customer_part": "EK-PAN-28",
      "sku": "SKU-20817",
      "description": "28 cm frying pan",
      "raw_quantity": "12 x 6",
      "quantity": 72,
      "unit": "each",
      "unit_price": 18.40,
      "line_total": 1324.80,
      "page": 1,
      "confidence": 0.96
    },
    {
      "line": 2,
      "customer_part": "EK-LID-30",
      "sku": null,
      "description": "30 cm glass lid",
      "raw_quantity": "24",
      "quantity": 24,
      "unit": "each",
      "unit_price": 6.95,
      "line_total": 166.80,
      "page": 2,
      "confidence": 0.71
    }
  ],
  "validation": [
    { "check": "required_fields", "result": "pass" },
    { "check": "line_totals_recalculated", "result": "pass" },
    { "check": "customer_match", "result": "pass" },
    { "check": "sku_match", "result": "fail", "line": 2,
      "note": "No cross-reference for EK-LID-30" }
  ],
  "status": "needs_review"
}`;

export const aiDataExtractionSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Data Extraction Software',
    heading: 'AI Data Extraction Software for Business Documents',
    accentWords: 2,
    subheading:
      'We build AI data extraction around the systems you already run. Invoices, purchase orders, PDFs, forms, emails and spreadsheets go in; the fields and line items you need come out, checked against your rules and records, and land in your CRM, ERP, accounting software or database. Anything the checks cannot confirm goes to a person first.',
    primaryCta: { text: 'Book a Free Data Extraction Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-data-extraction-software/og.webp',
    imageAlt:
      'AI data extraction software explained by Clickmasters: fields, tables and line items taken from PDFs, purchase orders, forms and spreadsheets, validated and delivered to business systems',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Field extraction', 'Table and line-item capture', 'Normalization', 'Validation rules', 'Human review', 'Delivery to your systems'],
  },

  intro: {
    eyebrow: 'Data Out of Documents',
    heading: 'What Is AI Data Extraction Software?',
    paragraphs: [
      'AI data extraction software turns documents into records; the reading step is often called AI data capture. It reads a supplier invoice, a customer purchase order, a scanned delivery note, an application form or a partner’s spreadsheet, finds the values your business needs, such as reference numbers, dates, parties, amounts and line items, and puts them into a fixed structure. Before anything reaches your systems, each value is checked: required fields present, totals that add up, customers and products matched to records you already hold. What passes is delivered to the CRM, ERP, accounting software or database where your team works. What fails goes to a person with the problem field highlighted. That is automatic data extraction with a check in the middle: nothing reaches your systems on a model’s word alone.',
      'There are two ways to get there. You can buy an off-the-shelf product, one of the many AI data extraction tools on the market, with its own interface, its own document models and its own connectors, which suits teams whose documents and destinations fit what the product supports. Or you can have custom AI data extraction built around your existing systems, using a workflow platform, an AI model or a document AI service, with your fields, your validation rules and your review steps. Clickmasters does the second: we provide AI data extraction services, not a software licence. We are an automation agency, not a software vendor: we design, build and hand over extraction workflows on platforms you own. Where an existing product would serve you better, we say so.',
      'This page is about the data itself: which fields, from which documents, checked how and delivered where. It is part of our [AI document and data intelligence](/products/ai-document-data-intelligence) range. Running document AI as a wider programme, with evaluation and confidence scoring across many document types, is covered under [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).',
    ],
    problems: [
      'Staff retype order numbers, quantities and addresses from PDFs into the ERP, one field at a time.',
      'The same customer appears three different ways across systems because names and codes are never formatted the same.',
      'Tables in supplier documents are copied cell by cell into spreadsheets, and a missed row goes unnoticed.',
      'Requests from web forms and emails arrive as free text that does not fit the fields in your CRM.',
      'Monthly spreadsheets from branches or partners each use their own columns, so merging them takes a full day.',
    ],
  },

  explainer: {
    eyebrow: 'Defining the Output',
    heading: 'From Document to Data Model: What Gets Extracted',
    paragraphs: [
      'Good extraction starts with the destination, not the document. Before building anything we agree a target schema with you: the fields your system needs, their formats, which ones are mandatory and what counts as a valid value. Automatic data extraction without checks is just faster retyping, with the same errors.',
      'Business data arrives in three shapes. Structured data already sits in rows and columns, as in a spreadsheet or CSV export, and mostly needs mapping and cleaning. Semi-structured data, such as invoices and purchase orders, has predictable fields in unpredictable places. Unstructured data, such as an email asking to move a delivery or a clause in a contract, is free text where the value has to be interpreted. AI document data extraction turns all three into the same thing: a structured record with named fields, types and a link back to the source.',
      'Inside a document there are usually single values such as dates and reference numbers, repeating tables such as line items, and free text such as special instructions. Each is mapped to the schema in its own way. Sources can be digital PDFs, email bodies, form submissions or spreadsheets. When the source is a scan or photo, [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) makes the page readable before extraction begins.',
    ],
    points: [
      { title: 'Header Fields', description: 'Reference numbers, dates, parties, totals and other single values, each mapped to a named field in your schema.' },
      { title: 'Tables and Line Items', description: 'Rows of products, quantities, prices or shipments, captured as repeating records with their columns kept intact.' },
      { title: 'Free-Text Details', description: 'Delivery instructions, request descriptions and notes, tagged or summarized so they can be filtered and routed.' },
      { title: 'Normalized Formats', description: 'Dates, currencies, units, phone numbers and country names converted to the single format each destination expects.' },
      { title: 'Lookups and Matches', description: 'Customer, supplier and product names matched to the IDs already held in your CRM, ERP or database.' },
      { title: 'Source and Confidence', description: 'Every value keeps a link to the page it came from, and uncertain values are marked for review.' },
    ],
  },

  features: {
    eyebrow: 'Capabilities',
    heading: 'What Our Automated Data Extraction Software Does',
    intro:
      'Each build is shaped around the documents you receive and the systems the data has to reach, and is delivered as part of our [AI workflow automation service](/services/ai-workflow-automation). Automatic data extraction is only one of them; the rest clean, check and deliver the data. These are the capabilities we combine, depending on where your data starts and where it needs to end up.',
    items: [
      { title: 'Multi-Source Capture', description: 'Documents and messages are picked up from email inboxes, web forms, uploads and cloud folders as soon as they arrive.' },
      { title: 'Field Extraction by Meaning', description: 'A language model or document AI service finds fields by what they mean rather than where they sit, across layouts from different senders.' },
      { title: 'Table and Line-Item Capture', description: 'Multi-row tables, including ones that continue across pages, come out as structured rows rather than blocks of text.' },
      { title: 'Email and Form Parsing', description: 'Requests written in an email body or a free-text form box are turned into the specific fields your system needs.' },
      { title: 'Normalization', description: 'Values are cleaned and standardized: date formats, decimal separators, units of measure, codes and naming conventions.' },
      { title: 'Validation Rules', description: 'Required fields, types, totals and expected values are checked, along with matches against purchase orders and existing records.' },
      { title: 'Spreadsheet Clean-Up', description: 'Messy exports and partner spreadsheets are mapped, de-duplicated and transformed before they move between systems.' },
      { title: 'Review Queue', description: 'Values that fail a check or look uncertain go to a person, with the exact field flagged and the source page beside it.' },
      { title: 'System Delivery', description: 'Approved records are written into your CRM, ERP, accounting software, database or storage through a connector or API.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Customer Purchase Order, From PDF to Sales Order',
    intro:
      'An illustrative example: a distributor receives customer purchase orders as PDFs in a sales inbox, each in the customer’s own layout. This is how one eighteen-line order becomes a sales order without being retyped. The structured output it produces is shown as example JSON further down this page.',
    steps: [
      { title: 'Capture', description: 'The PDF arrives in the orders inbox and the workflow picks it up, storing the email and attachment together as the source record.' },
      { title: 'Extract', description: 'The model reads the customer name, PO number, requested delivery date, ship-to address and all eighteen lines, including two that run onto page two.' },
      { title: 'Normalize', description: 'The date is converted to your ERP’s format, case quantities are converted to units, and the customer’s part numbers are mapped to your SKUs from your cross-reference list.' },
      { title: 'Validate', description: 'Line totals are recalculated, the customer is matched to its account and each SKU is checked against the product list. One part number has no match.' },
      { title: 'Review', description: 'A sales administrator sees the order with that single line highlighted, selects the correct SKU and confirms. Everything else was already checked.' },
      { title: 'Deliver', description: 'The sales order is created in the ERP through its API, and the PDF is filed against it so the record can always be traced to the original.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes When Data Stops Being Retyped',
    intro:
      'The goal is data you can trust in your systems: captured once, checked on the way in and traceable afterward.',
    items: [
      { title: 'Typing Becomes Checking', description: 'People confirm flagged fields instead of keying every value, so manual effort goes to the cases that need judgment.' },
      { title: 'Consistent Records', description: 'Names, codes and formats follow one standard, which makes reporting and matching between systems far simpler.' },
      { title: 'Errors Stopped at Entry', description: 'Validation catches missing fields and totals that do not add up before bad data reaches the CRM or ERP.' },
      { title: 'Tables Kept Whole', description: 'Line items arrive as rows rather than pasted text, ready to be summed, filtered and matched.' },
      { title: 'Traceable Values', description: 'Any value in your system can be traced back to the document and page it came from.' },
      { title: 'New Senders Handled', description: 'Documents from a new customer or supplier are read by the same logic, then tested, without a template for each layout.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI Plus Rules',
    heading: 'Where the Model Reads and Where Rules Check',
    paragraphs: [
      'AI for data extraction earns its place where fixed rules fail. The model handles what fixed rules cannot: working out that “12 x 6” on an order line means twelve cases of six, that the delivery change you need is buried in the third paragraph of an email, or that “Acme Ltd” and “ACME Limited” are the same customer. Interpretation like this varies from one document to the next, which is exactly where a template breaks.',
      'Rules then apply the checks that should behave the same way every time: required fields, value ranges, totals, duplicates and matches against your records. Where extracted data feeds an approval step, as in a [supplier invoice processing workflow](/products/ai-finance-accounting/ai-invoice-processing-software), the checked values are handed to the people who sign them off rather than posted straight through.',
      'Models also make mistakes that look plausible. OpenAI’s documentation says plainly that structured outputs “can still contain mistakes”, and Google tells developers to “always validate values in your application”. A schema guarantees the shape of an answer, not its truth, which is why every automatic data extraction workflow we build has rules and a review step.',
    ],
    aiDoes: [
      'Finds fields by meaning across different layouts',
      'Captures tables and line items as rows',
      'Turns free-text requests into structured fields',
      'Suggests matches to existing customers, suppliers and products',
      'Converts formats, units and codes to your standard',
      'Leaves a field empty rather than guessing, when instructed',
    ],
    peopleDo: [
      'Define target fields and validation rules',
      'Confirm flagged values and unmatched items',
      'Approve records that commit money or stock',
      'Decide when new document types are added',
    ],
  },

  spotlight: {
    eyebrow: 'Spreadsheet Data',
    heading: 'Spreadsheet Data Extraction and Normalization',
    paragraphs: [
      'Not all extraction starts with a PDF. Many teams receive their data as spreadsheets: a weekly stock count from each warehouse, a price list from a supplier, a partner’s monthly sales export. Every file uses its own column names, date formats and spellings, and someone spends hours reshaping them before they can be imported anywhere.',
      'We build workflows that map each incoming layout to your standard, clean the values, remove duplicates and flag rows that fail validation, then load the result into the destination system. Before a database import, column types are checked and codes are standardized to your own lists, and the import runs only when the file passes, so a bad row never half-loads a batch. Where a team prefers to check records in a shared base before they move on, [document automation with Airtable](/platforms/airtable-automation-services) gives them a structured place to review and approve them.',
    ],
    points: [
      { title: 'Column Mapping', description: '“Qty on hand”, “Stock” and “Units” from different senders are mapped to one field, and unfamiliar columns are flagged.' },
      { title: 'Value Clean-Up', description: 'Stray spaces, mixed date formats, text in number columns and inconsistent product names are corrected or flagged.' },
      { title: 'Duplicate Handling', description: 'Repeated rows, and records that already exist in the destination, are identified before anything is imported.' },
      { title: 'Standard Values', description: 'Units, country names, codes and categories are converted to the lists your systems already use.' },
      { title: 'Rejected Rows Listed', description: 'Rows that fail validation are listed with the reason, so the sender can be asked to correct them.' },
    ],
  },

  extras: [
    {
      eyebrow: 'By Document Type',
      heading: 'Document Data Extraction Software by Document Type',
      accentWords: 3,
      paragraphs: [
        'Every document type has its own fields, its own checks and its own destination. The table below summarizes the documents we most often build extraction for. The sections after it go deeper on purchase orders, PDFs, finance documents, and contracts, shipping paperwork and forms.',
        'Two rules apply to every row. Nothing that commits money, stock or a legal obligation is posted without a person able to see and override it, and every extracted value keeps a reference to the page it came from.',
      ],
      points: [
        { title: 'Source Document', description: 'Where it arrives from and in what form: digital PDF, scan, email, form or spreadsheet.' },
        { title: 'Extracted Fields', description: 'The values your destination system needs, agreed in writing before the build.' },
        { title: 'Validation Logic', description: 'The rules a record must pass before it is delivered.' },
        { title: 'Destination and Review', description: 'Where the record goes, and which cases a person checks first.' },
      ],
      table: {
        caption: 'Common business documents and how their data is extracted, checked and delivered',
        columns: ['Document', 'Typical fields', 'Validation', 'Destination', 'Human review'],
        rows: [
          ['Supplier invoices', 'Invoice number, supplier, invoice and due dates, currency, subtotal, tax, total, line items, PO reference', 'Totals recalculated, supplier matched, PO matched, repeat invoice numbers caught', 'Accounting or AP system', 'Mismatches, new suppliers, changed bank details'],
          ['Purchase orders', 'PO number, customer, ship-to, delivery date, SKU or part number, quantity, unit price, line totals', 'Customer and SKU matched, prices against the price list, line totals recalculated', 'ERP or order management system', 'Unmatched items and price differences'],
          ['Bank statements', 'Account reference, period, transaction dates, descriptions, debits, credits, balances', 'Opening balance plus credits minus debits equals closing balance; no gaps between statements', 'Accounting software or reconciliation workbook', 'Any balance break'],
          ['Contracts', 'Parties, effective and expiry dates, renewal and notice terms, payment terms, named clauses', 'Dates valid and in order, parties matched to existing records', 'Contract register or CRM', 'Always; legal review stays with lawyers'],
          ['Shipping documents', 'Bill of lading or delivery note number, shipper, consignee, carrier, references, items, quantities', 'Quantities against the order, references matched to open shipments', 'TMS, WMS or ERP', 'Quantity differences and unknown references'],
          ['Forms and applications', 'Names, contact details, ID numbers, selections, dates, signature present', 'Required answers, formats, duplicates against existing records', 'CRM, HR or case management system', 'Missing or conflicting answers'],
          ['Spreadsheets', 'Columns mapped to your fields', 'Types, allowed values, duplicates, required fields', 'Database, ERP or CRM import', 'Rejected rows returned to the sender'],
        ],
      },
    },
    {
      eyebrow: 'Purchase Orders',
      heading: 'Purchase Order Data Extraction Into Your ERP',
      accentWords: 3,
      paragraphs: [
        'Customer purchase orders are one of the best fits for extraction. They arrive often, in every customer’s own layout, and every field ends up in a sales order. The fields we usually extract are the PO number and date, customer and bill-to details, the supplier or selling entity named on the order, the ship-to address and requested delivery date, and for each line the customer’s part number or SKU, description, quantity, unit of measure, unit price and line total.',
        'The hard part is not reading the order but matching it. Customers use their own part numbers, order in cases rather than units and quote last year’s prices. Validation maps each line to your SKU through a cross-reference list, converts units, compares prices with your price list and recalculates the totals. Lines that fail stay in the review queue. Lines that pass are written into the ERP or order management system through a connector or its API. Where orders arrive through a shop or marketplace rather than as documents, [AI order processing automation](/products/ai-ecommerce-automation/ai-order-processing-automation) covers that side.',
      ],
      points: [
        { title: 'Order Header', description: 'PO number, dates, customer, bill-to and ship-to details.' },
        { title: 'Line Items', description: 'Part number, description, quantity, unit, price and line total for every row.' },
        { title: 'SKU Mapping', description: 'Customer part numbers matched to your SKUs through a cross-reference list.' },
        { title: 'Price and Unit Checks', description: 'Prices against your price list, cases converted to units.' },
        { title: 'Delivery to the ERP', description: 'A sales order created through a connector or API, with the PDF attached.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Worked Example: A Purchase Order Becomes Structured JSON',
      accentWords: 2,
      paragraphs: [
        'Below is example output for the purchase order in the walkthrough above, shortened to two of its eighteen lines. It was written for this page to show the structure; it is not data from a client deployment. Every value has a type, every line keeps its page reference, the raw text sits beside the normalized value, and the results of the checks travel with the record.',
        'Nine stages sit behind it. The document is received. OCR runs only if the PDF has no usable text layer. The model identifies the fields and extracts them into the schema. Dates, units and codes are normalized. Business rules check the record. Confidence is assessed field by field. Exceptions go to a person, here the unmatched lid on line 2. The approved record is delivered to the ERP.',
        'Source references matter because someone will eventually ask where a number came from, whether a reviewer, an auditor or the customer, and the answer should be one click away. Validation matters because the model can be confident and wrong. Review matters because the cost of a wrong order line is a wrong delivery.',
      ],
      points: [
        { title: 'Typed Values', description: 'Numbers as numbers, dates in one format, missing values as null rather than guesses.' },
        { title: 'Raw Beside Normalized', description: '“12 x 6” is kept next to the 72 units it became.' },
        { title: 'Page References', description: 'Each value points back to the page it was read from.' },
        { title: 'Checks Attached', description: 'Pass and fail results stay with the record for review and audit.' },
        { title: 'Status Drives Routing', description: '“needs_review” sends the order to a person; a clean record goes straight on.' },
      ],
      code: {
        caption: 'Example JSON output for an illustrative purchase order (not client data)',
        language: 'json',
        content: PO_JSON,
      },
    },
    {
      eyebrow: 'Accuracy and Validation',
      heading: 'Why Extracted Values Are Never Trusted Automatically',
      accentWords: 3,
      paragraphs: [
        'An extracted value is a claim about a document, not a fact. A model can misread a digit, pick the wrong date when a page has three, or fill a field with something plausible that the document does not contain. Schema-constrained output only guarantees the shape of the answer. So every workflow we build checks values before they are written anywhere, and the checks are rules you can read, not more AI.',
        'Confidence scores help decide what a person sees. Document AI services return them per field. Microsoft describes field confidence as an estimated probability between 0 and 1 and suggests using it to accept a prediction automatically or flag it for human review, and Google’s Custom Extractor gives a confidence score per extracted value that can trigger manual review when it is low. When a language model is called directly, the workflow has to establish confidence itself, through rules, cross-checks against your records or a second extraction pass. Either way, the threshold is a business decision: lower for a mailing list, higher for anything that pays a supplier. A confidence score is not proof of accuracy, so test it on your own documents first; our guide to [document extraction accuracy](/blog/document-extraction-accuracy) shows how.',
        'Review needs its own home, too. Amazon’s built-in human review service, Augmented AI, entered maintenance mode in July 2026 and no longer accepts new customers. We build review into tools your team already uses, so it does not depend on one vendor’s queue, and every correction is logged with who made it and when.',
      ],
      points: [
        { title: 'Required Fields', description: 'A record missing a mandatory value never reaches the destination.' },
        { title: 'Data Types', description: 'Numbers, dates, codes and emails checked for the right type and format.' },
        { title: 'Dates and Currencies', description: 'Day-month order, decimal separators and currency codes normalized.' },
        { title: 'Arithmetic', description: 'Line totals, tax, subtotals and balances recalculated and compared.' },
        { title: 'Duplicates', description: 'The same document or reference number caught before it is entered twice.' },
        { title: 'Matching', description: 'Suppliers, customers and products matched to your existing records.' },
        { title: 'Confidence Thresholds', description: 'Uncertain fields routed to a person, with the threshold set per field.' },
        { title: 'Traceability and Audit', description: 'Source page, corrections, reviewer and delivery all logged.' },
      ],
    },
    {
      eyebrow: 'PDFs',
      heading: 'PDF Data Extraction: Digital, Scanned, Multi-Page and Tables',
      accentWords: 4,
      paragraphs: [
        'PDFs come in two kinds that look the same on screen. A digital PDF, exported from accounting or ERP software, carries a text layer that can be read directly. A scanned PDF is a picture of a page, and it has to go through OCR, which converts the image into machine-readable text, before any field can be found. OCR gives you text; field extraction decides which piece of that text is the invoice number. Good PDF data extraction software treats the two kinds differently, and our [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) page covers the reading side, including image quality and handwriting.',
        'Tools differ in what they do with each kind. n8n’s Extract From File node has a PDF operation, and its documentation does not describe OCR, so we do not rely on it for scans. OpenAI’s API extracts both text and page images from PDFs for models that accept images, Claude receives an image of each page, and Gemini renders pages to images. Seeing the page helps a model with layout and tables, but every provider has file-size and page limits, and dense documents can fill a model’s context before those limits are reached, so long files are split first.',
        'PDF table extraction is where most errors hide: rows that wrap onto two lines, tables that continue onto the next page with or without a repeated header, merged cells, and subtotal rows that look like items. To extract data from PDFs with tables reliably, we recalculate totals from the extracted rows and compare them with the printed total, which catches a dropped or duplicated row. Files that bundle several documents into one PDF are split before extraction.',
      ],
      points: [
        { title: 'Digital PDFs', description: 'Read from the text layer; the most reliable source.' },
        { title: 'Scanned PDFs', description: 'OCR first, then field extraction; poor scans flagged rather than forced.' },
        { title: 'Multi-Page Documents', description: 'Fields and tables followed across pages, with page references kept.' },
        { title: 'Tables', description: 'Rows checked against printed totals to catch missing or extra lines.' },
        { title: 'Bundled Files', description: 'One PDF holding several documents is split before extraction.' },
      ],
    },
    {
      eyebrow: 'Finance Documents',
      heading: 'Invoice and Bank Statement Extraction for Finance Teams',
      accentWords: 3,
      paragraphs: [
        'From supplier invoices we extract the invoice number, supplier name and tax number, invoice date, due date, currency, subtotal, tax amounts, total, line items and any purchase order reference. Validation checks that line items sum to the subtotal and the tax adds up, matches the supplier to your vendor records, catches an invoice number the same supplier has sent before, and compares quantities and prices with the purchase order and your accounting records. Document AI services offer prebuilt invoice models: Google’s Invoice Parser extracts header and line-item fields, Microsoft’s prebuilt invoice model returns typed fields such as dates and currency amounts, and Amazon Textract’s AnalyzeExpense returns line items with a confidence score. Approval and payment belong to a full [supplier invoice processing workflow](/products/ai-finance-accounting/ai-invoice-processing-software).',
        'Bank statements are simpler to read and stricter to check. Each transaction needs its date, description, debit or credit amount and running balance, along with the account reference and statement period. The check that matters is arithmetic: the opening balance plus credits minus debits must equal the closing balance, and each statement must start where the last one ended. Any break means a missed or misread line, and the statement goes to a person. Google’s Bank Statement Parser and Microsoft’s prebuilt bank statement model both exist for this. Matching the transactions to invoices and the ledger is reconciliation, which [AI bookkeeping software](/products/ai-finance-accounting/ai-bookkeeping-software) covers.',
      ],
      points: [
        { title: 'Invoice Header', description: 'Number, supplier, dates, currency, subtotal, tax and total.' },
        { title: 'Invoice Lines and PO', description: 'Line items checked against the purchase order where one exists.' },
        { title: 'Repeat Invoices', description: 'The same supplier and invoice number caught before entry.' },
        { title: 'Statement Balances', description: 'Opening, credits, debits and closing balance must agree.' },
        { title: 'Continuity', description: 'Each statement starts where the previous one ended.' },
        { title: 'People Approve', description: 'Extraction prepares the data; payment decisions stay with your team.' },
      ],
    },
    {
      eyebrow: 'Other Documents',
      heading: 'Contracts, Shipping Documents and Forms',
      accentWords: 2,
      paragraphs: [
        'From contracts we extract the parties, effective date, expiry date, renewal and notice terms, payment conditions and named clauses such as termination rights, so they can populate a contract register or CRM. Microsoft, for example, offers a prebuilt contract model for agreement and party details. Extraction does not replace legal review: it shows what a contract appears to say and where, and a person with the authority to interpret it confirms anything that matters. [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) covers registers, clause search and renewal tracking.',
        'Logistics paperwork, such as bills of lading, delivery notes and shipping manifests, carries shipment references, the shipper and consignee, carrier details, item descriptions and quantities. The useful check is against what was ordered or booked: quantities delivered against quantities ordered, and references matched to open shipments. Photographed delivery notes go through OCR first. The freight office side is covered in [AI logistics automation](/products/industry-specific-ai-automation/ai-logistics-automation).',
        'Application forms, onboarding packs and registration forms arrive as fillable PDFs, scans or web submissions. Fillable PDFs often carry their answers as form fields that can be read directly; scans need OCR and checkbox detection; web forms are best fixed at the source by capturing structured fields in the first place. Automated form data extraction checks required answers, formats such as dates and ID numbers, and duplicates against existing records before anything is created in the CRM, HR or case management system. When the completed pack also needs routing and filing, [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software) covers that workflow.',
      ],
      points: [
        { title: 'Contract Fields', description: 'Parties, dates, renewal and notice terms, payment conditions, key clauses.' },
        { title: 'Not Legal Advice', description: 'A person with authority confirms what a contract means.' },
        { title: 'Shipping References', description: 'Bill of lading, delivery note and manifest numbers matched to shipments.' },
        { title: 'Quantities Checked', description: 'Delivered quantities compared with the order or booking.' },
        { title: 'Form Answers', description: 'Required answers, formats and duplicates checked before records are created.' },
      ],
    },
    {
      eyebrow: 'Where This Fits',
      heading: 'Data Extraction vs OCR vs Document Processing',
      accentWords: 2,
      paragraphs: [
        'These three are easy to confuse because they often run in the same workflow. OCR turns an image of a page into text. Data extraction decides which pieces of that text, or of an email or spreadsheet, belong in which field, and checks them. Document processing is the wider workflow around a document type: intake, classification, approvals, filing and hand-offs between people.',
        'If your documents are already digital and the main problem is retyping and inconsistent data, extraction is the right place to start. If each document type also needs routing, sign-off and filing, document processing covers that full workflow, with extraction as one of its steps.',
      ],
      points: [
        { title: 'Choose Data Extraction When', description: 'You need specific fields and tables in a system, normalized and validated, from documents, emails or spreadsheets.' },
        { title: 'Choose OCR When', description: 'The first challenge is reading scans, photos or image-only PDFs that have no usable text layer.' },
        { title: 'Choose Document Processing When', description: 'Each document type needs an end-to-end workflow with classification, approvals and filing.' },
        { title: 'Often All Three', description: 'A scanned delivery note can be read by OCR, have its fields extracted and then be routed for approval in one flow.' },
      ],
    },
    {
      eyebrow: 'Choosing a Method',
      heading: 'Template-Based vs AI Extraction: Which Fits Your Documents',
      accentWords: 4,
      paragraphs: [
        'Template extraction tells the software where each field sits: the invoice number is in this box on this supplier’s layout. It is predictable and cheap to run, and for a handful of fixed layouts it can be the right choice. Its weakness is maintenance. Every new supplier format and every redesign needs a new template, and tools built this way often cap them: Zapier’s Email Parser, which learns from templates, accepts 15.',
        'AI extraction finds fields by meaning, so “Ship to”, “Deliver to” and “Consignee” can all fill the same field on layouts it has never seen. That flexibility has a cost. Results can vary between runs, errors are less predictable, and you need validation and review to catch them. AI is not automatically more accurate; on a single fixed layout a template can be just as reliable. Many workflows mix the two, with a template or prebuilt model for the highest-volume layouts and AI for the long tail. When you compare AI data extraction tools, ask which approach each one uses for which layouts, and how it handles AI data capture from scans and photos as well as digital PDFs.',
      ],
      points: [
        { title: 'Few Fixed Layouts', description: 'Templates or prebuilt models are often enough.' },
        { title: 'Many Senders', description: 'AI extraction avoids a template per layout.' },
        { title: 'Either Way', description: 'Validation and review are needed; neither method is error-free.' },
      ],
      table: {
        caption: 'Template-based and AI-based extraction compared',
        columns: ['Aspect', 'Template-based extraction', 'AI-based extraction'],
        rows: [
          ['Fixed layouts', 'Very reliable while the layout stays the same', 'Works, but may be more than you need'],
          ['Variable layouts', 'One template per layout', 'Reads fields by meaning across layouts'],
          ['New supplier formats', 'A new template before the first document', 'Usually handled, then tested on samples'],
          ['Maintenance', 'Grows with every new layout and redesign', 'Schema and instructions reviewed when the same error repeats'],
          ['Validation', 'Still required', 'Still required, with closer review at first'],
          ['Exceptions', 'Unknown layouts fail outright', 'Uncertain values caught by checks and confidence'],
        ],
      },
    },
    {
      eyebrow: 'Choosing an Engine',
      heading: 'LLM Data Extraction vs Specialized Document AI',
      accentWords: 3,
      paragraphs: [
        'There are two main engines for the reading step. General language models from OpenAI, Anthropic and Google can be given a JSON schema and asked to fill it. OpenAI’s Structured Outputs constrain the model’s output to the supplied schema, Anthropic’s structured outputs constrain Claude’s responses to a schema and no longer need a beta header, and Gemini supports a subset of JSON Schema. Each supports only part of the JSON Schema standard, so schemas are written to fit, and each provider says in its own words that a valid structure is not the same as correct values.',
        'Specialized document AI services are built for documents. Google Cloud Document AI offers processors including Form Parser, Layout Parser, Invoice Parser, Bank Statement Parser and a Custom Extractor. Microsoft’s service, now named Azure Document Intelligence in Foundry Tools, has prebuilt models for invoices, receipts, bank statements, contracts and more. Amazon Textract extracts forms, tables and layout, and its newer Textract Insights capability extracts the fields you define with a confidence score for each. These services return layout, tables and confidence, which suits high volumes of known document types.',
        'Names and versions change often. Microsoft’s service was Form Recognizer, then Azure AI Document Intelligence, and its v3.0 API retires on 30 March 2029. We record which model and version each workflow uses so a change can be planned rather than discovered. Privacy terms differ too. OpenAI states that data sent to its API is not used to train its models by default, Anthropic says it does not use inputs or outputs from its commercial products for training by default, and Google’s Gemini API terms say content sent to the unpaid services may be used to improve its products and read by human reviewers, so business documents only go through paid tiers.',
      ],
      points: [
        { title: 'Language Models', description: 'Flexible across layouts and free text; correctness checked by your rules.' },
        { title: 'Document AI Services', description: 'Layout, tables and per-field confidence for known document types.' },
        { title: 'Often Combined', description: 'A document AI service reads the page; a model interprets what is unusual.' },
        { title: 'Terms Checked', description: 'Training, retention and region confirmed for your account before go-live.' },
      ],
      table: {
        caption: 'Language models with a schema compared with specialized document AI services',
        columns: ['Aspect', 'Language model with a schema', 'Specialized document AI'],
        rows: [
          ['Structured output', 'JSON shaped by your schema, within each provider’s supported subset', 'Fields from prebuilt or custom models, in the service’s own format'],
          ['Tables', 'Read from page text and images; checked by recalculating totals', 'Table structures returned by the service'],
          ['Layout', 'Inferred from page images', 'Returned as pages, lines, blocks and regions'],
          ['Confidence', 'Established by the workflow through rules and cross-checks', 'Per-field scores in most services'],
          ['New document types', 'Change the schema and instructions', 'Choose another prebuilt model or train a custom one'],
          ['Limits', 'File size, page and context limits per provider', 'File size, page and region limits per service'],
          ['Running costs', 'Usage-based; long documents and retries add up', 'Usage-based per service; check each provider’s pricing'],
          ['Privacy', 'Depends on provider terms and plan', 'Depends on provider terms and region'],
        ],
      },
    },
    {
      eyebrow: 'Security',
      heading: 'Security and Data Handling in Extraction Workflows',
      accentWords: 3,
      paragraphs: [
        'Extraction workflows handle some of the most sensitive files a business holds: bank statements, contracts, identity documents, health forms. We design the data path before the workflow. That means who can see source documents and the review queue, where originals are stored and for how long, which extracted fields are kept, and what is deleted after delivery. API credentials sit in the workflow platform’s credential store or your secrets manager, scoped to the access each step needs, and are never pasted into workflow steps.',
        'Where documents must stay in your environment, workflows can be self-hosted, for example on [n8n](/platforms/n8n-automation-services), with the AI step pointed at a provider and plan whose data terms you have accepted. Retention terms vary by provider and arrangement: OpenAI offers zero data retention only with its prior approval, for example. We confirm the terms that apply to your account rather than assume them.',
        'Documents can also carry instructions. OWASP’s top risk for LLM applications is prompt injection, including indirect injection, where a model takes input from external sources such as files. A supplier invoice could contain hidden text telling a model to change a bank account. So extraction steps only extract: they cannot approve, pay or send email, their output is validated by deterministic code, and changes to payment details are always confirmed by a person.',
        'Logs record what was extracted, what was changed in review and by whom, and what was delivered where. We do not claim that a workflow makes you compliant with GDPR, HIPAA or any other standard. We document the data flows so your own compliance owners can assess them. For patient and health records, see [AI healthcare automation](/products/industry-specific-ai-automation/ai-healthcare-automation).',
      ],
      points: [
        { title: 'Access Controls', description: 'Only named roles see documents and the review queue.' },
        { title: 'Document Storage', description: 'Originals kept in your storage, with retention agreed in writing.' },
        { title: 'API Credentials', description: 'Held in a credential store, scoped to each step.' },
        { title: 'Self-Hosted Options', description: 'Workflows run in your environment where documents must stay there.' },
        { title: 'Sensitive Fields', description: 'Only the fields you need are kept; the rest are not stored.' },
        { title: 'Injection Defense', description: 'Extraction cannot act; outputs are validated by code.' },
        { title: 'Audit Trail', description: 'Extraction, corrections and delivery logged.' },
      ],
    },
    {
      eyebrow: 'By Industry',
      heading: 'AI Data Extraction by Industry',
      accentWords: 2,
      paragraphs: [
        'The method is the same in every sector; the documents differ. [Finance and accounting teams](/industries/ai-automation-for-finance-accounting) extract from supplier invoices, remittances and bank statements. [Healthcare administrators](/industries/ai-automation-for-healthcare) extract from referral letters, insurance cards and intake forms, with clinical judgment left to clinicians. [Law firms](/industries/ai-automation-for-law-firms) extract from engagement letters, court forms and contracts, with lawyers confirming anything that carries legal weight.',
        '[Online retailers](/industries/ai-automation-for-ecommerce) extract from supplier price lists, purchase orders and returns paperwork, and [property teams](/industries/ai-automation-for-real-estate) from tenancy applications, leases and inspection reports. Logistics teams work from bills of lading and delivery notes, manufacturers from purchase orders, certificates of conformity and goods-received notes, and insurers from claim forms and supporting documents. Each is scoped the same way: fields, checks, destination and review.',
      ],
      points: [
        { title: 'Finance and Accounting', description: 'Invoices, remittances and statements into accounting software.' },
        { title: 'Logistics and Supply Chain', description: 'Bills of lading, delivery notes and manifests into TMS or ERP.' },
        { title: 'Healthcare Administration', description: 'Referrals and intake forms into practice systems, admin only.' },
        { title: 'Legal and Professional Services', description: 'Engagement letters, forms and contracts into matter records.' },
        { title: 'E-commerce', description: 'Supplier price lists and purchase orders into product and order systems.' },
        { title: 'Manufacturing', description: 'Customer orders and certificates into ERP and quality records.' },
        { title: 'Insurance', description: 'Claim forms and supporting documents into claims systems.' },
        { title: 'Real Estate', description: 'Applications, leases and reports into property management software.' },
      ],
    },
    {
      eyebrow: 'Is It a Good Fit?',
      heading: 'Signs Your Data Is Ready for Automated Extraction',
      accentWords: 2,
      paragraphs: [
        'Automatic data extraction pays off when the same kinds of data arrive repeatedly and end up in the same systems. It struggles when every document is unique, when nobody can say which fields are needed, or when the source is so poor that a person would have to guess too.',
        'We assess fit during the audit using samples of your actual documents. Sometimes the honest answer is that a simpler change, such as a web form that captures structured data at the source, is worth more than extraction.',
      ],
      points: [
        { title: 'Repeating Document Types', description: 'Orders, applications, delivery paperwork or reports that arrive regularly, often from many different senders.' },
        { title: 'A Known Destination', description: 'The data ends up in a specific system, table or spreadsheet with defined fields.' },
        { title: 'Rules You Can Write Down', description: 'You can describe what a valid record looks like, even if checking it is a manual job today.' },
        { title: 'Readable Sources', description: 'Digital files or reasonably clear scans. Very poor images are flagged for a person rather than forced through.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Data Extraction Is Built For',
    items: [
      { title: 'Order and Operations Teams', description: 'Teams entering orders, bookings or service requests from customer documents into an ERP or order system.' },
      { title: 'Finance Back Offices', description: 'Teams keying amounts, references and line items from invoices, statements and remittances.' },
      { title: 'Logistics Coordinators', description: 'People copying shipment details from manifests, bills of lading and delivery notes into their systems.' },
      { title: 'Data and Systems Owners', description: 'Managers responsible for keeping CRM, ERP and database records clean and consistent.' },
      { title: 'Onboarding Teams', description: 'Teams collecting client or employee details from document packs and entering them into several systems.' },
      { title: 'Businesses Merging Partner Data', description: 'Companies receiving spreadsheets from branches, franchisees or partners that never share a format.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Where Extracted Data Can Be Delivered',
    paragraphs: [
      'A document moves through three stages: in from a source such as an inbox, a form, an upload or a shared folder; through the extraction workflow, where it is read, checked and reviewed; and out to the destination. How the last step connects depends on what each system offers, which we confirm during the audit as part of our [data and integration](/services/data-and-integration) work rather than assume.',
      'A native integration is a ready-made connector in the workflow platform. [Make](/platforms/make-automation-services) and [Zapier](/platforms/zapier-automation-services) both list apps for Salesforce, HubSpot, QuickBooks Online, Xero, NetSuite, Airtable, PostgreSQL and MySQL. n8n has built-in nodes for all of these except NetSuite. Coverage inside a connector varies: n8n’s Xero node handles contacts and invoices, and its QuickBooks node has no purchase order resource, so other operations go through the system’s API. Every connector still needs credentials, field mapping and testing before it carries live data.',
      'An API integration calls the system directly. Salesforce’s REST API creates and updates records and its Bulk API is built for large data sets, with call limits that apply over a rolling 24-hour period and vary by edition. HubSpot’s object APIs create and manage CRM records, with a burst limit per app and a daily limit shared across apps. NetSuite’s REST web services create records with a POST request, and Xero’s API creates sales invoices and purchase bills and can attach the original file to them. A webhook lets one system notify the workflow the moment something happens; n8n, Make and Zapier all accept them.',
      'A custom integration is code we write and hand over, for systems with an API but no connector. If the extraction also needs its own screens and review steps, it becomes a [custom AI development](/services/custom-ai-development) project. Where a system has no API at all, [robotic process automation](/services/robotic-process-automation) can operate its screens; Microsoft positions Power Automate desktop flows for automation where no connector or API is available. It is the most fragile option, so we use it last.',
    ],
    groups: [
      { label: 'CRM', items: ['Salesforce', 'HubSpot'] },
      { label: 'Accounting', items: ['QuickBooks Online', 'Xero', 'NetSuite'] },
      { label: 'ERP and Databases', items: ['ERP APIs', 'PostgreSQL', 'MySQL', 'Airtable'] },
      { label: 'Workflow Platforms', items: ['n8n', 'Make', 'Zapier', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI', 'Claude', 'Gemini'] },
      { label: 'Document AI', items: ['Google Document AI', 'Azure Document Intelligence', 'Amazon Textract'] },
      { label: 'Connection Types', items: ['Native connectors', 'APIs', 'Webhooks', 'Custom code', 'RPA'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build Data Extraction With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We build extraction workflows on platforms you own and connect them to the systems your business already depends on.',
    items: [
      { title: 'Schema First', description: 'Fields, formats and validation rules are agreed in writing before a model reads a single document.' },
      { title: 'Tested on Your Samples', description: 'Results are checked against your real documents, including the awkward ones, not a tidy demo set.' },
      { title: 'Uncertainty Shown', description: 'Uncertain values go to a person with the field flagged, instead of slipping quietly into your records.' },
      { title: 'No New Portal', description: 'Data goes into your existing systems, and reviewers work in tools they already use.' },
      { title: 'The Right Engine for the Job', description: 'We choose between language models and document AI services based on your documents, volumes and data terms.' },
      { title: 'You Own It', description: 'Workflows, accounts and documentation stay with you, and you pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Your Data Extraction',
    intro:
      'We start automatic data extraction with one document type and one destination, prove it on real samples, then add more. You approve the field mapping before anything is built. When extraction is one step in a longer process, it is planned as part of wider [business process automation](/solutions/business-process-automation).',
    steps: [
      { title: 'Free Audit', description: 'We review sample documents, list the fields that can be extracted, propose validation rules, identify the systems involved and sketch the workflow.' },
      { title: 'Sample Collection', description: 'You share a representative set of documents, including unusual layouts and poor copies.' },
      { title: 'Field Mapping', description: 'Target fields, formats, validation rules, review owners and destinations are agreed in writing.' },
      { title: 'Build', description: 'Capture, extraction, normalization, checks, review and delivery are built on the chosen platform and connected to your systems.' },
      { title: 'Test and Launch', description: 'The workflow is tested across document variations, then switched on with your team watching the early results.' },
      { title: 'Refine and Hand Over', description: 'Recurring review items are studied and rules adjusted, then the workflows and documentation are handed to your team.' },
    ],
    note: 'Your written quote covers scope, platforms, deliverables, usage costs and timeline, including which document types and destinations are in the first phase.',
  },

  cta: {
    bandHeading: 'See what your documents could feed',
    heading: 'Stop Retyping Data Your Documents Already Contain',
    description:
      'Book a free, no-obligation data extraction audit. Send a few sample documents and we will come back with the fields that can be extracted, the validation rules we would apply, the systems the data could reach, a suggested workflow and what a first phase would involve.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Data Extraction Software: Common Questions',
  faqSideText: 'Wondering which fields could come out of your own documents automatically? Book a free audit and bring a few samples.',
  faqs: [
    {
      question: 'What is AI data extraction software?',
      answer:
        'It is software that pulls specific fields, tables and line items out of documents, emails, forms and spreadsheets, converts them into a consistent structure, checks them and delivers them into your systems. Clickmasters builds it as custom workflows inside tools you already use, not as a separate app.',
    },
    {
      question: 'What is automatic data extraction?',
      answer:
        'It is software reading documents and messages your business receives, such as orders, invoices, forms and spreadsheets, and turning the values you need into structured records without anyone retyping them. Useful automatic data extraction also checks each value against rules and your records, and sends anything uncertain to a person before it reaches your systems.',
    },
    {
      question: 'How does AI data extraction work?',
      answer:
        'A document is received and, if it is a scan, read with OCR. A language model or document AI service then identifies the fields you need and fills an agreed schema. Values are normalized, checked against business rules and your records, and anything uncertain goes to a person. The approved record is delivered to the destination system with a link back to the source.',
    },
    {
      question: 'Can AI extract data from PDF files, including scanned ones?',
      answer:
        'Yes. Digital PDFs are read from their text layer. Scanned or image-only PDFs go through OCR first. Clean digital files extract most reliably; poor scans are more likely to have fields flagged for review.',
    },
    {
      question: 'Can AI extract tables from PDFs?',
      answer:
        'Yes. Tables come out as rows with their columns kept, including tables that continue onto later pages. Because rows are where errors hide, totals are recalculated from the extracted rows and compared with the printed total.',
    },
    {
      question: 'What is the difference between OCR and AI data extraction?',
      answer:
        'OCR converts an image of a page into machine-readable text. AI data extraction decides which parts of that text, or of a digital file, email or spreadsheet, belong in which field, and puts them into a structure your systems can use. Many workflows need both.',
    },
    {
      question: 'How accurate is AI data extraction?',
      answer:
        'It depends on the documents, their quality and how varied the layouts are, so we do not quote a figure. We test on your own samples before launch, and the workflow is designed for errors: rules and confidence checks catch uncertain values and send them to a person.',
    },
    {
      question: 'What happens when the AI extracts a wrong value?',
      answer:
        'Validation is there to catch it: totals that do not add up, unknown customers or products, impossible dates and duplicates are stopped before delivery and shown to a reviewer with the source page. Corrections are logged, and repeated errors are used to adjust the schema, instructions or rules.',
    },
    {
      question: 'Can it handle documents from different suppliers and customers?',
      answer:
        'Yes. AI extraction finds fields by meaning rather than position, so new layouts are usually read without a new template. New senders are still tested, and their first documents are watched more closely.',
    },
    {
      question: 'Can extracted data go straight into our ERP?',
      answer:
        'Yes, where the ERP has a connector or an API, once the record has passed validation. Records that fail checks wait for review instead. Systems without an API can sometimes be reached with RPA, which we treat as a last resort.',
    },
    {
      question: 'Does it work with Salesforce and HubSpot?',
      answer:
        'Yes. Both have APIs for creating and updating records, and workflow platforms such as Make and Zapier list apps for both. Which objects and fields are written, and how limits are handled, is agreed during scoping.',
    },
    {
      question: 'Can it extract data from emails and attachments?',
      answer:
        'Yes. Email data extraction covers both the message body and its attachments, for example turning a written delivery change into an order reference, a new date and an address, or reading a purchase order attached as a PDF.',
    },
    {
      question: 'Is AI data extraction secure?',
      answer:
        'It can be built securely, with access controls, credentials in a credential store, agreed retention and an audit trail, and self-hosted where documents must stay in your environment. AI providers are used on plans whose data terms you have accepted. We do not claim compliance with any standard on your behalf.',
    },
    {
      question: 'What does custom AI data extraction cost?',
      answer:
        'The price of AI data extraction services, ours included, depends on the number of document types, how varied the layouts are, how strict validation must be and how many systems receive the data. There are two kinds of cost: the build, which we quote in writing after the audit, and running costs for platforms and AI usage, which you pay to the providers directly.',
    },
    {
      question: 'Is this software we install or subscribe to?',
      answer:
        'No. Clickmasters is an agency, and this is automated data extraction delivered as a service. We build the extraction workflows on platforms your business owns, such as n8n, Make, Zapier or Airtable, and hand over the workflows and documentation. If an off-the-shelf product suits you better, we will tell you.',
    },
    {
      question: 'Do you scrape data from websites?',
      answer:
        'No. Our automatic data extraction covers documents, emails, forms and spreadsheets that your business receives or already holds. Web scraping is not part of the service.',
    },
  ],
};
