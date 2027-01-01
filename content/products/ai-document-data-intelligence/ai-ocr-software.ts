// content/products/ai-document-data-intelligence/ai-ocr-software.ts
// Copy + SEO for /products/ai-document-data-intelligence/ai-ocr-software.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-ocr-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI OCR software", covered as READING: turning scans, phone photos and image-only PDFs
//   into text. Three kinds of tool (classic OCR engines, layout-aware document OCR services, multimodal LLMs),
//   how each fails, scan and photo quality, tables, handwriting, languages, searchable PDFs and accessibility,
//   checking accuracy, where pages are processed and whether uploads train models, offline options, cost bases,
//   a worked example. Do NOT target terms owned elsewhere: field extraction into systems
//   (ai-data-extraction-software); document workflows, intake, classification, review queues and retention
//   (ai-document-processing-software); the overall method (intelligent-document-processing); invoices,
//   contracts.
// - Limits stay explicit: results depend on document quality; handwriting, faint print and poor scans are
//   flagged for a person, never guaranteed. No accuracy percentages or recognition guarantees.
// - Clickmasters builds OCR workflows on services and platforms the client owns; it is not an OCR product.
//   Verified capabilities: capture from inboxes, forms, uploads and cloud folders; OCR plus language models;
//   low-confidence items to a person; delivery to systems where APIs exist; RPA where there is no API;
//   self-hosted options such as n8n; access controls and audit trails.
// - No statistics, prices, testimonials, customer names, certifications or ongoing-support promises.
//   Third-party prices left out (billing bases only, described generally).
// - Third-party facts (Azure Document Intelligence in Foundry Tools Read and Layout, limits, languages, data
//   use; Google Cloud Vision OCR and Document AI Enterprise Document OCR, quality scores, limits, data use;
//   Amazon Textract Core and Insights, languages, limits, data use and opt-out; Tesseract; ABBYY FineReader
//   PDF; PowerToys Text Extractor; Mistral OCR; Claude, OpenAI and Gemini PDF input and vision limits; W3C
//   WCAG PDF7) were opened on 10 December 2026 and are listed in the package’s 06 file and
//   content/products/sources.ts.
//   Not used: Adobe Acrobat help pages (blocked), any Azure language total as a vendor figure (our count only,
//   not stated), Mistral file limits (not fetched), every accuracy figure in the search results.
//
// 1 January 2027: assigned "AI-native OCR software" as a secondary keyword. Two sections added: what the label means, and
// what happens after reading (classification, extraction, validation, scores, exceptions, APIs). They stay short and link
// to the pages that own extraction and document workflows. "AI-native" has no agreed definition: say so, and never
// present it as a certification or a Clickmasters product. The comparison section's 500-value example is invented and says so;
// it is not an accuracy claim about any tool.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_OCR_SOFTWARE_PATH = '/products/ai-document-data-intelligence/ai-ocr-software';

export const aiOcrSoftwareSeo: HubSeo = {
  name: 'AI OCR Software',
  path: AI_OCR_SOFTWARE_PATH,
  title: 'AI OCR Software for Scans, Photos and PDFs | Clickmasters',
  description:
    'AI-native OCR software explained: how it differs from classic OCR, scans and photos, tables, handwriting, confidence scores, human review and privacy.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Document & Data Intelligence', path: '/products/ai-document-data-intelligence' },
    { name: 'AI OCR Software', path: AI_OCR_SOFTWARE_PATH },
  ],
};

export const aiOcrSoftwareKeywords = [
  'AI OCR software',
  'AI-native OCR software',
  'AI OCR vs traditional OCR',
  'OCR for scanned PDFs',
  'searchable PDF OCR',
  'image to text OCR',
  'OCR phone photo of document',
  'handwriting OCR',
  'intelligent character recognition',
  'OCR table recognition',
  'multilingual OCR',
  'LLM OCR',
  'OCR hallucination',
  'OCR accuracy',
  'how to check OCR accuracy',
  'best DPI for OCR',
  'offline OCR',
  'Tesseract vs Google Vision vs Textract',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI document and data intelligence', href: '/products/ai-document-data-intelligence', section: 'What Is AI OCR Software?' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'What Is AI OCR Software?' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'What Is AI OCR Software?' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'What a Good AI OCR Workflow Does' },
  { anchor: 'named-field extraction', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'After Reading: Validation, Exceptions and Integrations' },
  { anchor: 'measuring extraction accuracy', href: '/blog/document-extraction-accuracy', section: 'After Reading: Validation, Exceptions and Integrations' },
  { anchor: 'freight claims', href: '/blog/freight-claims-management-automation', section: 'Example: A Freight Forwarder’s Scanned Delivery Notes' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'OCR Table Recognition: Why Tables Break' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'OCR Table Recognition: Why Tables Break' },
  { anchor: 'AI contract analysis', href: '/products/ai-document-data-intelligence/ai-contract-analysis', section: 'Searchable PDF OCR and Accessibility' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Searchable PDF OCR and Accessibility' },
  { anchor: 'AI automation for law firms', href: '/industries/ai-automation-for-law-firms', section: 'Where Your Pages Go: Privacy and Model Training' },
  { anchor: 'AI automation for healthcare', href: '/industries/ai-automation-for-healthcare', section: 'Where Your Pages Go: Privacy and Model Training' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'Example: A Freight Forwarder’s Scanned Delivery Notes' },
  { anchor: 'RPA bots for systems without an API', href: '/services/robotic-process-automation', section: 'Example: A Freight Forwarder’s Scanned Delivery Notes' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Tools an OCR Workflow Connects' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'How We Set Up Your OCR Workflow' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up Your OCR Workflow' },
] as const;

export const aiOcrSoftware: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 3 },

  hero: {
    badge: 'AI OCR Software',
    heading: 'AI OCR Software That Reads Your Scans and Shows Its Doubts',
    accentWords: 3,
    subheading:
      'AI OCR software turns scans, phone photos and image-only PDFs into text you can search, copy and pass to other systems. The choice is between classic OCR engines, document OCR services that understand layout, and AI models that read pages like a person, and each fails differently. This page covers which to use, what makes AI-native OCR software different, scan quality, tables, handwriting, searchable PDFs, checking accuracy and where your pages go.',
    primaryCta: { text: 'Book a Free OCR Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Set-Up Steps', href: '#how-it-works' },
    image: '/images/products/ai-ocr-software/og.webp',
    imageAlt:
      'AI OCR software explained by Clickmasters: classic OCR, document OCR services and AI models, scan quality, tables, handwriting, searchable PDFs, accuracy checks and privacy',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Scanned PDFs', 'Phone photos', 'Tables and layout', 'Handwriting', 'Searchable PDFs', 'Accuracy checks'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI OCR Software?',
    paragraphs: [
      'Optical character recognition (OCR) reads the text in an image: a scanned letter, a photo of a delivery note, a PDF made from a scanner. AI OCR software does this with machine learning models rather than fixed character patterns, and the better services also work out the layout: which text is a heading, which is a table cell, which box is ticked, and in what order the columns should be read. Image to text OCR is the first step; what you do with the text comes next.',
      'This page is about reading. Pulling named fields such as invoice numbers or totals into a system is covered on [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software). The whole flow, from a document arriving to it being filed, is covered on [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), and the wider picture on [AI document and data intelligence](/products/ai-document-data-intelligence).',
      'Clickmasters does not sell an OCR product. We help you choose the OCR service or tool that fits your documents, test it on your own pages, set the checks that catch errors, and connect the results to where they are needed, on services and platforms you own.',
    ],
    problems: [
      'Scanned PDFs cannot be searched, so documents are found by memory.',
      'Text is retyped from photos and scans by hand.',
      'Tables come out of OCR as a jumble of numbers in the wrong order.',
      'Handwritten notes and forms are skipped or guessed.',
      'Nobody knows whether the OCR output is right until something goes wrong.',
    ],
  },

  explainer: {
    eyebrow: 'Three Kinds',
    heading: 'AI OCR vs Traditional OCR: Three Kinds of Tool',
    paragraphs: [
      'AI OCR vs traditional OCR is really a choice between three kinds of tool. Classic OCR engines, such as the open-source Tesseract, recognise lines of text; Tesseract 4 added a neural network engine focused on line recognition, and it reads more than 100 languages out of the box, but its own guidance says it has trouble with tables without custom layout analysis. Document OCR services, such as Azure Document Intelligence, Google Document AI and Amazon Textract, add layout: Azure’s Layout model extracts text, tables, selection marks and structure such as titles, section headings, page headers and footers. Multimodal AI models, sometimes called LLM OCR, read a page image the way a person would and can return it as text, Markdown or HTML; Google’s Gemini documentation describes transcribing documents to formats like HTML while preserving layout.',
      'The three fail in different ways, and that matters more than any accuracy claim. A classic engine fails visibly: garbled characters you can spot. A layout service tells you how sure it is: Azure flags whether each line is handwritten, with a confidence score, and Mistral’s OCR offers confidence scores at page, block or word level. An AI model can fail invisibly, with fluent, plausible text that is not what the page says. Anthropic notes that Claude may hallucinate or make mistakes with low-quality, rotated or very small images; OpenAI notes its models may misread rotated text and may not perform optimally on non-Latin scripts such as Japanese or Korean.',
    ],
    points: [
      { title: 'Classic Engines', description: 'Tesseract and desktop OCR: text lines, visible errors.' },
      { title: 'Document OCR Services', description: 'Azure, Google, AWS: text plus layout, tables and confidence.' },
      { title: 'Multimodal AI Models', description: 'Read the page as an image; fluent, but can invent.' },
      { title: 'Desktop Tools', description: 'FineReader, PowerToys Text Extractor, for one-off jobs.' },
    ],
  },

  features: {
    eyebrow: 'What It Does',
    heading: 'What a Good AI OCR Workflow Does',
    intro:
      'Use this list when you test OCR on your own documents. Reading is one step in a longer method, covered on [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).',
    items: [
      { title: 'Printed Text', description: 'Paragraphs, lines and words, with their position on the page.' },
      { title: 'Reading Order', description: 'Columns read top to bottom, left column first.' },
      { title: 'Tables', description: 'Rows, columns and merged cells kept together.' },
      { title: 'Checkboxes', description: 'Ticked or not, with a confidence score.' },
      { title: 'Handwriting', description: 'Recognised where supported, and flagged as handwritten.' },
      { title: 'Many Languages', description: 'Mixed languages on one page, without setting a code.' },
      { title: 'Confidence Scores', description: 'How sure it is, per word, line or page.' },
      { title: 'Quality Checks', description: 'Blurred or poor pages detected before reading.' },
      { title: 'Searchable PDFs', description: 'A hidden text layer added behind the scan.' },
      { title: 'Structured Output', description: 'Text, Markdown or HTML for the next step.' },
      { title: 'Review Queue', description: 'Low-confidence pages sent to a person.' },
      { title: 'Data Controls', description: 'Region, retention and training settings checked.' },
    ],
  },

  howItWorks: {
    eyebrow: 'Set-Up Steps',
    heading: 'How to Set Up AI OCR Software',
    intro:
      'Start from your documents, not from a vendor’s demo. These are the steps we follow.',
    steps: [
      { title: '1. Gather Real Pages', description: 'Fifty to a hundred pages, including the worst scans and photos.' },
      { title: '2. Type the Answers', description: 'Hand-type a sample to compare against.' },
      { title: '3. Test Two or Three Tools', description: 'Same pages through each, results compared.' },
      { title: '4. Fix Capture', description: 'Scanner settings and photo guidance for staff.' },
      { title: '5. Set Thresholds', description: 'Which pages and fields go to a person.' },
      { title: '6. Connect the Output', description: 'Searchable PDFs filed, text passed on.' },
      { title: '7. Check Monthly', description: 'A sample compared again, errors traced to the cause.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What Changes With Well-Run OCR',
    intro:
      'OCR accuracy depends on the pages you feed it as much as the tool. These are the changes to look for when both are right.',
    items: [
      { title: 'Searchable Archives', description: 'Scanned files found by what they say, not their file name.' },
      { title: 'Less Retyping', description: 'Text copied from scans and photos instead of typed.' },
      { title: 'Tables Kept Whole', description: 'Rows and columns that survive into a spreadsheet.' },
      { title: 'Doubts Made Visible', description: 'Unclear pages flagged instead of silently guessed.' },
      { title: 'Better Scans', description: 'Capture settings fixed once, for every page after.' },
      { title: 'Accessible Documents', description: 'Scanned PDFs that screen readers can read.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'OCR Hallucination',
    heading: 'LLM OCR and the Risk of OCR Hallucination',
    paragraphs: [
      'OCR hallucination is the name for an AI model writing text that is not on the page: a total “corrected” to a number that adds up, a smudged word replaced with a likely one, a missing line filled in. It happens because multimodal models are built to produce fluent, likely text, and a page they cannot read clearly invites a guess. Classic OCR rarely does this; it produces nonsense instead, which is easier to catch. That is why LLM OCR needs checks that do not rely on the text looking right.',
      'The checks are simple. Compare totals with the sum of their lines. Compare dates and reference numbers with the system they should match. Keep the original image next to the text for anyone reviewing it. For important documents, read the page with a layout service that returns confidence scores, and use the AI model for what it does well: making sense of messy layouts, or answering questions about a page, with the source in view.',
    ],
    aiDoes: [
      'Reads printed text and many handwriting styles',
      'Works out layout, tables and reading order',
      'Scores its confidence per word, line or page',
      'Detects blurred or poor-quality pages',
      'Produces searchable PDFs and structured text',
      'Transcribes messy layouts into clean formats',
    ],
    peopleDo: [
      'Choose which tool reads which documents',
      'Review flagged pages and low-confidence text',
      'Check totals, dates and references against systems',
      'Fix scanner settings and capture habits',
      'Decide what sensitive pages may be sent where',
    ],
  },

  spotlight: {
    eyebrow: 'Scan Quality',
    heading: 'Best DPI for OCR and Phone Photos of Documents',
    paragraphs: [
      'Most OCR errors start at capture. The best DPI for OCR depends on the tool, and vendors publish their own numbers. Amazon says to provide as high quality an image as you can, ideally at least 150 DPI, and that the minimum text height is 15 pixels, about 8-point text at 150 DPI. Microsoft gives a minimum text height of 12 pixels in a 1024 by 768 image, about 8-point text at 150 DPI. Tesseract’s guidance says it works best on images of at least 300 DPI. Scanning business documents at 300 DPI suits all three; smaller print needs more.',
      'An OCR phone photo of a document needs the same care: one document per photo, flat, evenly lit, the whole page in frame and the camera parallel to the page. Microsoft advises one clear photo or high-quality scan per document. Google’s Document AI can score image quality on eight dimensions, including blurriness, small fonts and glare, and lists reasons when a page scores below 0.5; it notes the score works best on scanned or photographed pages and can give false alarms on clean digital files. Use it to send poor photos back for a retake before anyone relies on the text.',
    ],
    points: [
      { title: '300 DPI as a Default', description: 'Meets every vendor’s guidance for normal print.' },
      { title: 'One Page per Photo', description: 'Flat, lit evenly, whole page in frame.' },
      { title: 'Score Quality First', description: 'Poor pages sent back for a retake.' },
      { title: 'Remove Passwords', description: 'Password-locked PDFs must be unlocked first.' },
    ],
  },

  extras: [
    {
      eyebrow: 'AI-Native',
      heading: 'What Makes OCR Software AI-Native?',
      accentWords: 1,
      paragraphs: [
        'AI-native OCR software is built around trained models from the start, so reading the characters, understanding the layout and judging its own confidence happen together. Conventional OCR turns an image into characters first, and templates or rules then work out what they mean. The label has no agreed definition and no standard behind it. Vendors use it for document platforms, for tools that prepare files for language models and for invoice products, so ask what the software does, not what it is called.',
        'The difference shows when a page changes. A supplier moves the total from the bottom right to a box at the top. A template that looks in the old place returns the wrong text or nothing. An AI-native tool can find the total by its label and its position in the table, without a new template. The price of that flexibility is less predictable errors: a template tends to fail the same way every time, while a model can fail on one page in a batch. For one fixed form, printed clearly, conventional OCR may be cheaper and easier to check.',
        'Five questions separate real capability from a label. Does it tell a delivery note from an invoice without being told? Does it keep tables and reading order on a layout it has not seen? Does it mark handwriting as handwriting? Does it give a score for each value, not one for the whole page? Can it show where on the page each value came from?',
      ],
      points: [
        { title: 'Layout', description: 'Conventional: set up per template. AI-native: read from the page.' },
        { title: 'Document Type', description: 'Conventional: sorted first. AI-native: often recognised while reading.' },
        { title: 'Errors', description: 'Conventional: repeated and visible. AI-native: fewer patterns, harder to spot.' },
        { title: 'Best For', description: 'Conventional: one fixed form. AI-native: many senders and layouts.' },
      ],
    },
    {
      eyebrow: 'After Reading',
      heading: 'After Reading: Validation, Exceptions and Integrations',
      accentWords: 3,
      paragraphs: [
        'Good reading is not the same as data you can use. In a working set-up, AI-native OCR software is one stage of five. The page is classified, so a claim form and an invoice follow different rules. It is read. The values you need are picked out as [named-field extraction](/products/ai-document-data-intelligence/ai-data-extraction-software). Each one is validated: the date is possible, the lines add up, the order number exists in your system. Then it is passed on, or stopped.',
        'A confidence score says how sure the model is, not whether it is right, so use it together with validation. A value that passes its checks with a high score can go through. A low score, a failed check or a missing field becomes an exception: a person sees the value beside that part of the page, corrects it, and the reason is recorded. Set the limit for each field, because a wrong bank reference costs more than a wrong comma. Our guide to [measuring extraction accuracy](/blog/document-extraction-accuracy) shows how to choose it from your own pages.',
        'For integrations, check four things before buying AI-native OCR software: an API that returns values with their scores and page positions, a way to send results on when they are ready, a limit on pages per minute that suits your busiest day, and a log of who changed what. Larger organisations should also ask about single sign-on, regions and how long files are kept.',
      ],
      points: [
        { title: 'Classify', description: 'The type of document decides the rules.' },
        { title: 'Validate', description: 'Dates, sums and references checked by rules.' },
        { title: 'Handle Exceptions', description: 'A person corrects it with the page in view.' },
        { title: 'Integrate', description: 'Values, scores and positions sent by API.' },
      ],
    },
    {
      eyebrow: 'Comparing Tools',
      heading: 'How to Compare AI-Native OCR Software on Your Own Pages',
      accentWords: 4,
      paragraphs: [
        'Most comparisons ask which tool reads the most values correctly. A better question is how many wrong values it lets through without a warning. Take an invented example with 500 values. Tool A gets 480 right and 20 wrong, and flags 18 of the wrong ones for review. Tool B gets 490 right and 10 wrong, but flags only one. Tool B is the more accurate reader, yet it puts nine wrong values into your system and Tool A puts in two.',
        'So record four numbers for each tool: values read correctly, wrong values that were not flagged, values a person had to check, and minutes spent checking. The third matters because a tool can look safe by flagging nearly everything, which only moves the typing to a review screen.',
        'Then make the test harder on purpose. Include a layout the tool has not seen, a two-page table, a page photographed at an angle, a stamp over a number and a page where the value you want is missing. The last one is the most revealing: a good tool returns nothing, and a poor one returns something that looks right. Run the same pages twice as well, because some AI models can give a different answer the second time.',
      ],
      points: [
        { title: 'Silent Errors', description: 'Wrong values that no one was warned about.' },
        { title: 'Review Load', description: 'How many values a person must still check.' },
        { title: 'Missing Values', description: 'Does it leave a gap, or make one up?' },
        { title: 'Repeat Runs', description: 'The same page should give the same answer.' },
      ],
    },
    {
      eyebrow: 'Scanned PDFs',
      heading: 'OCR for Scanned PDFs: Know What You Have',
      accentWords: 4,
      paragraphs: [
        'OCR for scanned PDFs starts with a simple question: does the PDF already contain text? A PDF made from a word processor has real text, and running OCR on it only adds risk. Google’s Enterprise Document OCR can extract embedded text from digital PDFs exactly as it appears, even rotated or partly hidden text, rather than reading the image. Many files are mixed: a contract typed and saved as PDF, with a signed scanned page at the end. Process the pages that need it, and leave the rest.',
        'File limits matter for large archives. Azure’s Read model processes up to 2,000 pages of a PDF or TIFF on the paid tier, with a 500 MB file limit; on the free tier, only the first two pages are processed. Amazon Textract’s asynchronous operations accept PDF and TIFF files up to 500 MB and 3,000 pages, while its synchronous operations take one page. Google Vision accepts PDF and TIFF files up to 2,000 pages, and Document AI’s OCR processor takes 15 pages per online request and 500 per batch request. Password-locked PDFs must be unlocked before Azure will read them.',
      ],
      points: [
        { title: 'Check for Text First', description: 'Digital PDFs need no OCR.' },
        { title: 'Mixed Files', description: 'OCR only the scanned pages.' },
        { title: 'Know the Limits', description: 'Pages and file size per request vary by service.' },
        { title: 'Unlock First', description: 'Remove passwords before processing.' },
      ],
    },
    {
      eyebrow: 'Tables',
      heading: 'OCR Table Recognition: Why Tables Break',
      accentWords: 4,
      paragraphs: [
        'OCR table recognition fails in predictable ways. Text read in the wrong order turns a table into a list of numbers; merged cells and headers spanning two rows lose their meaning; a table that runs across pages splits in two. Layout services handle these better than classic engines. Azure’s Layout model returns the number of rows and columns, row span and column span, supports rotated tables, and in its current version writes tables as HTML so merged cells and multi-row headers survive. For tables that span pages, Microsoft suggests splitting the PDF into pages and joining the table afterwards. Amazon Textract returns tables, cells, titles and footers, and gives multi-column pages in reading order, starting with the leftmost column.',
        'Check tables with arithmetic: do the rows add up to the total, do the columns have the right number of entries? Those checks catch most table errors without anyone reading every number. Turning table rows into records in a system is the job of [document automation](/solutions/document-automation), and line items on supplier bills are covered on [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software).',
      ],
      points: [
        { title: 'Reading Order', description: 'Columns read in the right sequence.' },
        { title: 'Merged Cells', description: 'Spans kept, often as HTML tables.' },
        { title: 'Multi-Page Tables', description: 'Split by page, joined afterwards.' },
        { title: 'Check With Sums', description: 'Rows that do not add up get flagged.' },
      ],
    },
    {
      eyebrow: 'Handwriting',
      heading: 'Handwriting OCR and Intelligent Character Recognition',
      accentWords: 5,
      paragraphs: [
        'Handwriting OCR, sometimes sold as intelligent character recognition (ICR), is where support narrows sharply. Amazon Textract reads printed text in more than 40 languages but handwriting only in English. Azure’s Read model lists 12 languages for handwritten text, including English, French, German, Spanish, Arabic, Chinese, Japanese and Korean, and marks each line as handwritten or not, with a confidence score. Google’s Enterprise Document OCR reads handwritten text and accepts handwriting hints. Google Vision’s document text detection can be used to detect handwriting in an image.',
        'Even where handwriting is supported, results vary with the writer. Block capitals in boxes on a form read far better than joined-up notes in a margin. Treat handwriting as a candidate for review: send handwritten lines with low confidence to a person, with the image beside the text, and redesign forms to use boxes and tick marks where you can.',
      ],
      points: [
        { title: 'Check the Language', description: 'Handwriting support is narrower than print.' },
        { title: 'Flagged as Handwritten', description: 'Some services mark each handwritten line.' },
        { title: 'Review by Default', description: 'Low-confidence handwriting goes to a person.' },
        { title: 'Better Forms', description: 'Boxes and tick marks read better than free text.' },
      ],
    },
    {
      eyebrow: 'Languages',
      heading: 'Multilingual OCR: Counts Are Not Quality',
      accentWords: 4,
      paragraphs: [
        'Multilingual OCR is easy to advertise and harder to judge. Google says its Enterprise Document OCR handles more than 200 languages; ABBYY lists 198 recognition languages for FineReader PDF; Tesseract reads more than 100; Amazon Textract more than 40 for printed text; Mistral says its OCR 4 model supports 170 languages across 10 language groups. Microsoft says its models extract text in mixed languages without needing a language code. A count tells you a language is supported, not how well it reads your documents.',
        'Language support also varies by feature. Textract’s plain text detection, tables and layout cover its widest set of languages; its forms feature covers six; its queries cover English only. Its newer generative Insights capability works in six languages and two US regions. Test each language you receive on real pages, especially non-Latin scripts, right-to-left text and pages that mix two languages.',
      ],
      points: [
        { title: 'Support Is Not Quality', description: 'Test each language on real pages.' },
        { title: 'Feature by Feature', description: 'Tables, forms and queries differ.' },
        { title: 'Mixed Pages', description: 'Some services need no language code.' },
        { title: 'Non-Latin Scripts', description: 'Test separately; AI models may struggle.' },
      ],
    },
    {
      eyebrow: 'Searchable PDFs',
      heading: 'Searchable PDF OCR and Accessibility',
      accentWords: 4,
      paragraphs: [
        'Searchable PDF OCR keeps the scanned image and adds a hidden text layer behind it, so the file looks the same but can be searched and copied. Azure’s Read model can produce searchable PDFs from scanned-image PDFs, and says this is included with the current Read model at no added cost for the output. Tesseract can produce PDF and invisible-text-only PDF output. A searchable PDF still contains whatever errors the OCR made, so a search may miss a word that was misread.',
        'Searchable text is also an accessibility matter. The W3C’s WCAG techniques say a document made of scanned images of text is inherently inaccessible, because its content is images, not text, and describe using OCR and then tagging the result. Searchable archives are what make contract review and question answering possible: see [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) and [AI knowledge assistants](/services/ai-knowledge-assistants).',
      ],
      points: [
        { title: 'Hidden Text Layer', description: 'The scan stays; text sits behind it.' },
        { title: 'Errors Remain', description: 'Misread words will not be found by search.' },
        { title: 'Accessibility', description: 'Scanned-only PDFs cannot be read by screen readers.' },
        { title: 'Feeds Search and AI', description: 'Searchable files are the base for review tools.' },
      ],
    },
    {
      eyebrow: 'Checking',
      heading: 'How to Check OCR Accuracy',
      accentWords: 4,
      paragraphs: [
        'How to check OCR accuracy without a data science team: take a sample of real pages, type the correct text for each by hand, and compare it with the OCR output. Count the wrong characters, or simply the wrong words and numbers, and note where errors cluster: a document type, a scanner, a handwriting field, a language. Researchers express this as a character error rate; for a business, the useful question is which errors would cause harm.',
        'Then check in production. Numbers that must add up, dates that must be valid, reference numbers that must exist in your system, and confidence scores below a threshold all send a page to a person. Each month, compare a fresh sample against hand-typed text to see whether accuracy is holding. Vendor accuracy figures are measured on their documents, not yours.',
      ],
      points: [
        { title: 'Hand-Typed Sample', description: 'The correct text to compare against.' },
        { title: 'Count What Matters', description: 'Wrong numbers and names before commas.' },
        { title: 'Automatic Checks', description: 'Sums, dates and references validated.' },
        { title: 'Monthly Resample', description: 'Accuracy checked again on fresh pages.' },
      ],
    },
    {
      eyebrow: 'Privacy',
      heading: 'Where Your Pages Go: Privacy and Model Training',
      accentWords: 6,
      paragraphs: [
        'Scanned documents often hold the most sensitive data a business has: identity documents, medical letters, payslips, signed contracts. Before choosing a service, check where pages are processed, how long they are kept, and whether they may be used to improve the vendor’s models. Microsoft says Azure Document Intelligence stores input data and results for 24 hours after an analysis completes, does not use them for any other purpose, and processes them in the region where the resource was created. Google says it does not use content sent to Cloud Vision to train its Vision features, and never uses customer data to train its Document AI models.',
        'Amazon’s Textract FAQ says documents processed by the service may be stored and used to improve Amazon’s AI technologies, and that some content may be stored in another AWS Region, unless you opt out with an AWS Organizations policy; its Insights capability may process content in another Region within the same geography. Offline OCR avoids sending pages anywhere: Tesseract runs on your own machine, and desktop tools work locally. Avoid free online converters for sensitive scans. Sector rules for legal and medical documents are covered on [AI automation for law firms](/industries/ai-automation-for-law-firms) and [AI automation for healthcare](/industries/ai-automation-for-healthcare).',
      ],
      points: [
        { title: 'Region', description: 'Where pages are processed and stored.' },
        { title: 'Retention', description: 'How long inputs and results are kept.' },
        { title: 'Training Use', description: 'Whether uploads improve vendor models; opt out where needed.' },
        { title: 'Offline Options', description: 'Tesseract and desktop tools keep pages local.' },
      ],
    },
    {
      eyebrow: 'Comparison',
      heading: 'Tesseract vs Google Vision vs Textract and Others',
      accentWords: 6,
      paragraphs: [
        'Tesseract vs Google Vision vs Textract is the comparison most teams start with, but it mixes very different things. Tesseract is a free, open-source engine without a user interface; it suits offline OCR of clean printed pages and needs extra work for tables. Google offers two services: Vision OCR for text in general images, such as a street sign in a photo, and dense documents, and Document AI’s Enterprise Document OCR for scanned documents, with quality scores, handwriting and add-ons for checkboxes and maths. Amazon Textract, now called Amazon Textract Core alongside a generative Textract Insights capability, adds forms, tables, queries, signatures and layout. Azure Document Intelligence, now part of Microsoft Foundry Tools and unified with Content Understanding, offers Read for text and Layout for structure.',
        'For one-off jobs, desktop tools are simpler. ABBYY FineReader PDF is a PDF application with built-in OCR. Microsoft’s PowerToys Text Extractor copies text from anywhere on a Windows screen, including images, for languages whose OCR pack is installed. For pages with messy layouts, multimodal AI models from Anthropic, OpenAI and Google can read PDFs directly: they see each page as an image, with extracted text where available, within per-request limits on file size and pages. Choose by testing on your own pages, not on a feature table.',
      ],
      points: [
        { title: 'Tesseract', description: 'Free, offline, printed text; tables need extra work.' },
        { title: 'Google', description: 'Vision for images; Document AI for scanned documents.' },
        { title: 'Amazon Textract', description: 'Text, forms, tables, queries, signatures, layout.' },
        { title: 'Azure', description: 'Read and Layout, with searchable PDF output.' },
      ],
    },
    {
      eyebrow: 'Cost',
      heading: 'What AI OCR Costs',
      accentWords: 3,
      paragraphs: [
        'OCR is billed in a few ways, and AI-native OCR software can combine several of them. Cloud services bill by usage, which for documents is usually counted in pages; check whether layout, tables or forms are billed separately. Free tiers have tight limits: Azure’s free tier reads only the first two pages of a PDF. Multimodal AI models bill by the size of each request, so long or image-heavy documents cost more. Desktop tools are sold as licences or subscriptions, and open-source engines are free but need someone to run them.',
        'The larger costs are usually elsewhere: people reviewing flagged pages, fixing capture problems, and connecting the output. We do not quote third-party prices on this page, because they change; check each vendor’s current pricing against your page volume before choosing.',
      ],
      points: [
        { title: 'Per Page', description: 'Cloud services; check how layout and tables are billed.' },
        { title: 'Per Request Size', description: 'Multimodal AI models; longer documents cost more.' },
        { title: 'Licences', description: 'Desktop OCR tools, as licences or subscriptions.' },
        { title: 'Review Time', description: 'People checking flagged pages.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Freight Forwarder’s Scanned Delivery Notes',
      accentWords: 5,
      paragraphs: [
        'An illustration, not a client case. A small freight forwarder receives signed delivery notes back from drivers as phone photos and scans: some printed, some with handwritten notes about damage or shortages, a few in Polish or Romanian. Staff retype the reference number, date and any notes into the transport system, and search old notes by scrolling through folders.',
        'A test on 80 real pages, with hand-typed answers, compares a layout service and an AI model. The layout service is chosen for reading, because it returns confidence scores and flags handwritten lines. Drivers get a one-page photo guide; poor-quality photos are sent back automatically. Every page is saved as a searchable PDF. Reference numbers are checked against open jobs; handwritten damage notes and anything below the confidence threshold go to a person, with the photo beside the text. Confirmed damage can then start one of the [freight claims](/blog/freight-claims-management-automation) that depend on those notes. Billing documents follow a separate flow, covered on [invoice automation](/solutions/invoice-automation), and the old transport system without an API is updated by [RPA bots for systems without an API](/services/robotic-process-automation).',
      ],
      points: [
        { title: 'Starting Point', description: 'Photos and scans retyped; notes unsearchable.' },
        { title: 'Tested on 80 Pages', description: 'Two tools against hand-typed answers.' },
        { title: 'Capture Fixed', description: 'A photo guide and automatic retake requests.' },
        { title: 'People Check', description: 'Handwritten damage notes and low-confidence pages.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI OCR Software Is Not the Answer',
      accentWords: 6,
      paragraphs: [
        'OCR is the wrong answer when the text already exists digitally: ask the sender for the original file, export from the source system, or use a form that collects data directly. It is also a poor fit for very small volumes, where typing is quicker than setting up and checking a workflow, and for documents where every word must be right and no one has time to check.',
        'We do not sell an OCR product, guarantee recognition rates or give legal advice. We help you choose a tool, test it on your documents, fix capture, set checks and connect the results, on services you own and pay for directly.',
      ],
      points: [
        { title: 'Text Already Digital', description: 'Get the original file instead.' },
        { title: 'Tiny Volumes', description: 'Typing may be quicker.' },
        { title: 'No One to Check', description: 'Critical text needs a reviewer.' },
        { title: 'Outside Our Scope', description: 'Our own OCR product, guaranteed rates, legal advice.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI OCR Software Is For',
    items: [
      { title: 'Paper-Heavy Offices', description: 'Teams still scanning letters, forms and signed copies.' },
      { title: 'Field Teams', description: 'Drivers, engineers and inspectors who send phone photos.' },
      { title: 'Archives', description: 'Years of scanned PDFs that nobody can search.' },
      { title: 'Multilingual Teams', description: 'Documents arriving in several languages.' },
      { title: 'Regulated Sectors', description: 'Legal, medical and financial pages needing data controls.' },
      { title: 'Small Teams', description: 'Businesses without staff to retype every page.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools an OCR Workflow Connects',
    paragraphs: [
      'OCR sits between where pages arrive and where text is needed. We connect inboxes, upload forms and cloud folders to the OCR service, and send searchable PDFs and text on, with tools such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services), which can be self-hosted, and with [Airtable](/platforms/airtable-automation-services) for review lists. The wider approach is described on [data and integration](/services/data-and-integration).',
      'Connections to other business systems are covered by [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up is confirmed during the audit.',
    ],
    groups: [
      { label: 'Document OCR Services', items: ['Azure Document Intelligence', 'Google Document AI', 'Amazon Textract'] },
      { label: 'Engines and Desktop', items: ['Tesseract', 'ABBYY FineReader PDF', 'PowerToys Text Extractor'] },
      { label: 'AI Models', items: ['Claude', 'OpenAI', 'Gemini', 'Mistral OCR'] },
      { label: 'Storage', items: ['Google Drive', 'SharePoint', 'Dropbox'] },
      { label: 'Workflow', items: ['Zapier', 'Make', 'n8n', 'Airtable'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Set Up OCR With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We do not sell an OCR product, so we choose the tool by testing it on your pages.',
    items: [
      { title: 'Tested on Your Pages', description: 'Tools compared on your documents, against hand-typed answers.' },
      { title: 'Capture Fixed First', description: 'Scanner settings and photo guidance before software.' },
      { title: 'Doubts Visible', description: 'Low-confidence pages go to a person.' },
      { title: 'Checks Built In', description: 'Sums, dates and references validated.' },
      { title: 'Data Controls', description: 'Region, retention and training use checked before launch.' },
      { title: 'You Own Everything', description: 'Accounts and set-up are in your name. You pay software costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up Your OCR Workflow',
    intro:
      'We start with a sample of your real pages, including the worst ones. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.',
    steps: [
      { title: 'Free Audit', description: 'We review your documents, volumes and where the text is needed.' },
      { title: 'Test Set', description: 'Real pages with hand-typed answers.' },
      { title: 'Tool Choice', description: 'Two or three tools tested; the choice written down.' },
      { title: 'Capture and Checks', description: 'Scan settings, photo guide, thresholds and validations.' },
      { title: 'Connect', description: 'Searchable PDFs filed and text sent on.' },
      { title: 'Handover', description: 'You get the test set, the thresholds and a monthly check.' },
    ],
    note: 'Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.',
  },

  cta: {
    bandHeading: 'Find out how well your documents can be read',
    heading: 'Turn Scans and Photos Into Text You Can Trust',
    description:
      'Book a free, no-obligation OCR audit. Bring a sample of your real pages, and we will show whether you need AI-native OCR software or something simpler, what reads well, what needs checking and what to fix at capture.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI OCR Software: Common Questions',
  faqSideText: 'Not sure how well your pages will read? Bring a sample to a free audit.',
  faqs: [
    {
      question: 'What is AI OCR software?',
      answer:
        'Software that reads the text in images, scans and image-only PDFs using machine learning models, and in the better services also works out layout, tables and checkboxes.',
    },
    {
      question: 'How is AI OCR different from traditional OCR?',
      answer:
        'Traditional OCR matches character patterns line by line. AI OCR uses trained models, understands layout and gives confidence scores. Multimodal AI models go further but can write text that is not on the page.',
    },
    {
      question: 'What is AI-native OCR software?',
      answer:
        'OCR built around trained models, so it reads text, layout and document type together instead of relying on a template for each form. The term has no official definition, so test any tool on your own pages and check that it gives a score for each value.',
    },
    {
      question: 'How do I compare two OCR tools fairly?',
      answer:
        'Run the same real pages through both and count the wrong values that were not flagged, not only the total read correctly. Include new layouts, poor photos and pages where a value is missing, and note how much checking each tool leaves for a person.',
    },
    {
      question: 'Can OCR read handwriting?',
      answer:
        'Often, but support is narrower than for print. Amazon Textract reads handwriting only in English; Azure lists 12 languages for handwriting. Low-confidence handwriting should go to a person.',
    },
    {
      question: 'What DPI should I scan at for OCR?',
      answer:
        '300 DPI suits most business documents and meets every major vendor’s guidance. Amazon recommends at least 150 DPI; Tesseract works best at 300 or more.',
    },
    {
      question: 'Can I use phone photos instead of scans?',
      answer:
        'Yes, if they are clear: one page per photo, flat, evenly lit and fully in frame. Some services score image quality, so poor photos can be sent back for a retake.',
    },
    {
      question: 'How do I make a scanned PDF searchable?',
      answer:
        'Run OCR that adds a hidden text layer behind the image. Azure’s Read model and Tesseract both produce searchable PDFs. Check first whether the PDF already contains text.',
    },
    {
      question: 'Can OCR read tables?',
      answer:
        'Layout services can, returning rows, columns and merged cells. Classic engines struggle. Check tables with sums, and split multi-page tables by page before joining them.',
    },
    {
      question: 'Is AI OCR accurate?',
      answer:
        'It depends on your pages. Vendor figures are measured on their documents. Test on a sample of your own pages against hand-typed text, and keep checking monthly.',
    },
    {
      question: 'Can ChatGPT or Claude do OCR?',
      answer:
        'They can read PDFs and images, and handle messy layouts well. Their vendors warn they may make mistakes on poor, rotated or small images, so check numbers and important text.',
    },
    {
      question: 'Is my data used to train the OCR model?',
      answer:
        'It depends on the vendor. Google says it does not train on Document AI customer data; Amazon Textract may use content unless you opt out. Check each vendor’s terms.',
    },
    {
      question: 'Is there offline OCR?',
      answer:
        'Yes. Tesseract is a free open-source engine that runs on your own machine, and desktop tools work locally. They suit sensitive pages that should not leave your systems.',
    },
    {
      question: 'Do you sell OCR software?',
      answer:
        'No. We help you choose an OCR tool, test it on your documents, set checks and connect the results to your systems.',
    },
  ],
};
