# 11 · Page content: /products/ai-document-data-intelligence/ai-ocr-software

Generated from `content/products/ai-document-data-intelligence/ai-ocr-software.ts`. Do not edit by hand.

**Title:** AI OCR Software for Scans, Photos and PDFs | Clickmasters  
**Meta:** AI OCR software explained: classic OCR vs document services vs LLMs, scans and phone photos, tables, handwriting, searchable PDFs, checking accuracy, privacy.

# AI OCR Software That Reads Your Scans and Shows Its Doubts

AI OCR software turns scans, phone photos and image-only PDFs into text you can search, copy and pass to other systems. The choice is between classic OCR engines, document OCR services that understand layout, and AI models that read pages like a person, and each fails differently. This page covers which to use, scan quality, tables, handwriting, searchable PDFs, checking accuracy and where your pages go.

## What Is AI OCR Software?

Optical character recognition (OCR) reads the text in an image: a scanned letter, a photo of a delivery note, a PDF made from a scanner. AI OCR software does this with machine learning models rather than fixed character patterns, and the better services also work out the layout: which text is a heading, which is a table cell, which box is ticked, and in what order the columns should be read. Image to text OCR is the first step; what you do with the text comes next.

This page is about reading. Pulling named fields such as invoice numbers or totals into a system is covered on [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software). The whole flow, from a document arriving to it being filed, is covered on [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), and the wider picture on [AI document and data intelligence](/products/ai-document-data-intelligence).

Clickmasters does not sell an OCR product. We help you choose the OCR service or tool that fits your documents, test it on your own pages, set the checks that catch errors, and connect the results to where they are needed, on services and platforms you own.

- Scanned PDFs cannot be searched, so documents are found by memory.
- Text is retyped from photos and scans by hand.
- Tables come out of OCR as a jumble of numbers in the wrong order.
- Handwritten notes and forms are skipped or guessed.
- Nobody knows whether the OCR output is right until something goes wrong.

## AI OCR vs Traditional OCR: Three Kinds of Tool

AI OCR vs traditional OCR is really a choice between three kinds of tool. Classic OCR engines, such as the open-source Tesseract, recognise lines of text; Tesseract 4 added a neural network engine focused on line recognition, and it reads more than 100 languages out of the box, but its own guidance says it has trouble with tables without custom layout analysis. Document OCR services, such as Azure Document Intelligence, Google Document AI and Amazon Textract, add layout: Azure’s Layout model extracts text, tables, selection marks and structure such as titles, section headings, page headers and footers. Multimodal AI models, sometimes called LLM OCR, read a page image the way a person would and can return it as text, Markdown or HTML; Google’s Gemini documentation describes transcribing documents to formats like HTML while preserving layout.

The three fail in different ways, and that matters more than any accuracy claim. A classic engine fails visibly: garbled characters you can spot. A layout service tells you how sure it is: Azure flags whether each line is handwritten, with a confidence score, and Mistral’s OCR offers confidence scores at page, block or word level. An AI model can fail invisibly, with fluent, plausible text that is not what the page says. Anthropic notes that Claude may hallucinate or make mistakes with low-quality, rotated or very small images; OpenAI notes its models may misread rotated text and may not perform optimally on non-Latin scripts such as Japanese or Korean.

- **Classic Engines:** Tesseract and desktop OCR: text lines, visible errors.
- **Document OCR Services:** Azure, Google, AWS: text plus layout, tables and confidence.
- **Multimodal AI Models:** Read the page as an image; fluent, but can invent.
- **Desktop Tools:** FineReader, PowerToys Text Extractor, for one-off jobs.

## What a Good AI OCR Workflow Does

Use this list when you test OCR on your own documents. Reading is one step in a longer method, covered on [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).

- **Printed Text:** Paragraphs, lines and words, with their position on the page.
- **Reading Order:** Columns read top to bottom, left column first.
- **Tables:** Rows, columns and merged cells kept together.
- **Checkboxes:** Ticked or not, with a confidence score.
- **Handwriting:** Recognised where supported, and flagged as handwritten.
- **Many Languages:** Mixed languages on one page, without setting a code.
- **Confidence Scores:** How sure it is, per word, line or page.
- **Quality Checks:** Blurred or poor pages detected before reading.
- **Searchable PDFs:** A hidden text layer added behind the scan.
- **Structured Output:** Text, Markdown or HTML for the next step.
- **Review Queue:** Low-confidence pages sent to a person.
- **Data Controls:** Region, retention and training settings checked.

## How to Set Up AI OCR Software

Start from your documents, not from a vendor’s demo. These are the steps we follow.

1. **1. Gather Real Pages:** Fifty to a hundred pages, including the worst scans and photos.
2. **2. Type the Answers:** Hand-type a sample to compare against.
3. **3. Test Two or Three Tools:** Same pages through each, results compared.
4. **4. Fix Capture:** Scanner settings and photo guidance for staff.
5. **5. Set Thresholds:** Which pages and fields go to a person.
6. **6. Connect the Output:** Searchable PDFs filed, text passed on.
7. **7. Check Monthly:** A sample compared again, errors traced to the cause.

## What Changes With Well-Run OCR

OCR accuracy depends on the pages you feed it as much as the tool. These are the changes to look for when both are right.

- **Searchable Archives:** Scanned files found by what they say, not their file name.
- **Less Retyping:** Text copied from scans and photos instead of typed.
- **Tables Kept Whole:** Rows and columns that survive into a spreadsheet.
- **Doubts Made Visible:** Unclear pages flagged instead of silently guessed.
- **Better Scans:** Capture settings fixed once, for every page after.
- **Accessible Documents:** Scanned PDFs that screen readers can read.

## LLM OCR and the Risk of OCR Hallucination

OCR hallucination is the name for an AI model writing text that is not on the page: a total “corrected” to a number that adds up, a smudged word replaced with a likely one, a missing line filled in. It happens because multimodal models are built to produce fluent, likely text, and a page they cannot read clearly invites a guess. Classic OCR rarely does this; it produces nonsense instead, which is easier to catch. That is why LLM OCR needs checks that do not rely on the text looking right.

The checks are simple. Compare totals with the sum of their lines. Compare dates and reference numbers with the system they should match. Keep the original image next to the text for anyone reviewing it. For important documents, read the page with a layout service that returns confidence scores, and use the AI model for what it does well: making sense of messy layouts, or answering questions about a page, with the source in view.

**AI does:**
- Reads printed text and many handwriting styles
- Works out layout, tables and reading order
- Scores its confidence per word, line or page
- Detects blurred or poor-quality pages
- Produces searchable PDFs and structured text
- Transcribes messy layouts into clean formats

**People do:**
- Choose which tool reads which documents
- Review flagged pages and low-confidence text
- Check totals, dates and references against systems
- Fix scanner settings and capture habits
- Decide what sensitive pages may be sent where

## Best DPI for OCR and Phone Photos of Documents

Most OCR errors start at capture. The best DPI for OCR depends on the tool, and vendors publish their own numbers. Amazon says to provide as high quality an image as you can, ideally at least 150 DPI, and that the minimum text height is 15 pixels, about 8-point text at 150 DPI. Microsoft gives a minimum text height of 12 pixels in a 1024 by 768 image, about 8-point text at 150 DPI. Tesseract’s guidance says it works best on images of at least 300 DPI. Scanning business documents at 300 DPI suits all three; smaller print needs more.

An OCR phone photo of a document needs the same care: one document per photo, flat, evenly lit, the whole page in frame and the camera parallel to the page. Microsoft advises one clear photo or high-quality scan per document. Google’s Document AI can score image quality on eight dimensions, including blurriness, small fonts and glare, and lists reasons when a page scores below 0.5; it notes the score works best on scanned or photographed pages and can give false alarms on clean digital files. Use it to send poor photos back for a retake before anyone relies on the text.

- **300 DPI as a Default:** Meets every vendor’s guidance for normal print.
- **One Page per Photo:** Flat, lit evenly, whole page in frame.
- **Score Quality First:** Poor pages sent back for a retake.
- **Remove Passwords:** Password-locked PDFs must be unlocked first.

## OCR for Scanned PDFs: Know What You Have

OCR for scanned PDFs starts with a simple question: does the PDF already contain text? A PDF made from a word processor has real text, and running OCR on it only adds risk. Google’s Enterprise Document OCR can extract embedded text from digital PDFs exactly as it appears, even rotated or partly hidden text, rather than reading the image. Many files are mixed: a contract typed and saved as PDF, with a signed scanned page at the end. Process the pages that need it, and leave the rest.

File limits matter for large archives. Azure’s Read model processes up to 2,000 pages of a PDF or TIFF on the paid tier, with a 500 MB file limit; on the free tier, only the first two pages are processed. Amazon Textract’s asynchronous operations accept PDF and TIFF files up to 500 MB and 3,000 pages, while its synchronous operations take one page. Google Vision accepts PDF and TIFF files up to 2,000 pages, and Document AI’s OCR processor takes 15 pages per online request and 500 per batch request. Password-locked PDFs must be unlocked before Azure will read them.

- **Check for Text First:** Digital PDFs need no OCR.
- **Mixed Files:** OCR only the scanned pages.
- **Know the Limits:** Pages and file size per request vary by service.
- **Unlock First:** Remove passwords before processing.

## OCR Table Recognition: Why Tables Break

OCR table recognition fails in predictable ways. Text read in the wrong order turns a table into a list of numbers; merged cells and headers spanning two rows lose their meaning; a table that runs across pages splits in two. Layout services handle these better than classic engines. Azure’s Layout model returns the number of rows and columns, row span and column span, supports rotated tables, and in its current version writes tables as HTML so merged cells and multi-row headers survive. For tables that span pages, Microsoft suggests splitting the PDF into pages and joining the table afterwards. Amazon Textract returns tables, cells, titles and footers, and gives multi-column pages in reading order, starting with the leftmost column.

Check tables with arithmetic: do the rows add up to the total, do the columns have the right number of entries? Those checks catch most table errors without anyone reading every number. Turning table rows into records in a system is the job of [document automation](/solutions/document-automation), and line items on supplier bills are covered on [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software).

- **Reading Order:** Columns read in the right sequence.
- **Merged Cells:** Spans kept, often as HTML tables.
- **Multi-Page Tables:** Split by page, joined afterwards.
- **Check With Sums:** Rows that do not add up get flagged.

## Handwriting OCR and Intelligent Character Recognition

Handwriting OCR, sometimes sold as intelligent character recognition (ICR), is where support narrows sharply. Amazon Textract reads printed text in more than 40 languages but handwriting only in English. Azure’s Read model lists 12 languages for handwritten text, including English, French, German, Spanish, Arabic, Chinese, Japanese and Korean, and marks each line as handwritten or not, with a confidence score. Google’s Enterprise Document OCR reads handwritten text and accepts handwriting hints. Google Vision’s document text detection can be used to detect handwriting in an image.

Even where handwriting is supported, results vary with the writer. Block capitals in boxes on a form read far better than joined-up notes in a margin. Treat handwriting as a candidate for review: send handwritten lines with low confidence to a person, with the image beside the text, and redesign forms to use boxes and tick marks where you can.

- **Check the Language:** Handwriting support is narrower than print.
- **Flagged as Handwritten:** Some services mark each handwritten line.
- **Review by Default:** Low-confidence handwriting goes to a person.
- **Better Forms:** Boxes and tick marks read better than free text.

## Multilingual OCR: Counts Are Not Quality

Multilingual OCR is easy to advertise and harder to judge. Google says its Enterprise Document OCR handles more than 200 languages; ABBYY lists 198 recognition languages for FineReader PDF; Tesseract reads more than 100; Amazon Textract more than 40 for printed text; Mistral says its OCR performs strongly across more than 40. Microsoft says its models extract text in mixed languages without needing a language code. A count tells you a language is supported, not how well it reads your documents.

Language support also varies by feature. Textract’s plain text detection, tables and layout cover its widest set of languages; its forms feature covers six; its queries cover English only. Its newer generative Insights capability works in six languages and two US regions. Test each language you receive on real pages, especially non-Latin scripts, right-to-left text and pages that mix two languages.

- **Support Is Not Quality:** Test each language on real pages.
- **Feature by Feature:** Tables, forms and queries differ.
- **Mixed Pages:** Some services need no language code.
- **Non-Latin Scripts:** Test separately; AI models may struggle.

## Searchable PDF OCR and Accessibility

Searchable PDF OCR keeps the scanned image and adds a hidden text layer behind it, so the file looks the same but can be searched and copied. Azure’s Read model can produce searchable PDFs from scanned-image PDFs, and says this is included with the current Read model at no added cost for the output. Tesseract can produce PDF and invisible-text-only PDF output. A searchable PDF still contains whatever errors the OCR made, so a search may miss a word that was misread.

Searchable text is also an accessibility matter. The W3C’s WCAG techniques say a document made of scanned images of text is inherently inaccessible, because its content is images, not text, and describe using OCR and then tagging the result. Searchable archives are what make contract review and question answering possible: see [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis) and [AI knowledge assistants](/services/ai-knowledge-assistants).

- **Hidden Text Layer:** The scan stays; text sits behind it.
- **Errors Remain:** Misread words will not be found by search.
- **Accessibility:** Scanned-only PDFs cannot be read by screen readers.
- **Feeds Search and AI:** Searchable files are the base for review tools.

## How to Check OCR Accuracy

How to check OCR accuracy without a data science team: take a sample of real pages, type the correct text for each by hand, and compare it with the OCR output. Count the wrong characters, or simply the wrong words and numbers, and note where errors cluster: a document type, a scanner, a handwriting field, a language. Researchers express this as a character error rate; for a business, the useful question is which errors would cause harm.

Then check in production. Numbers that must add up, dates that must be valid, reference numbers that must exist in your system, and confidence scores below a threshold all send a page to a person. Each month, compare a fresh sample against hand-typed text to see whether accuracy is holding. Vendor accuracy figures are measured on their documents, not yours.

- **Hand-Typed Sample:** The correct text to compare against.
- **Count What Matters:** Wrong numbers and names before commas.
- **Automatic Checks:** Sums, dates and references validated.
- **Monthly Resample:** Accuracy checked again on fresh pages.

## Where Your Pages Go: Privacy and Model Training

Scanned documents often hold the most sensitive data a business has: identity documents, medical letters, payslips, signed contracts. Before choosing a service, check where pages are processed, how long they are kept, and whether they may be used to improve the vendor’s models. Microsoft says Azure Document Intelligence stores input data and results for 24 hours after an analysis completes, does not use them for any other purpose, and processes them in the region where the resource was created. Google says it does not use content sent to Cloud Vision to train its Vision features, and never uses customer data to train its Document AI models.

Amazon’s Textract FAQ says documents processed by the service may be stored and used to improve Amazon’s AI technologies, and that some content may be stored in another AWS Region, unless you opt out with an AWS Organizations policy; its Insights capability may process content in another Region within the same geography. Offline OCR avoids sending pages anywhere: Tesseract runs on your own machine, and desktop tools work locally. Avoid free online converters for sensitive scans. Sector rules for legal and medical documents are covered on [AI automation for law firms](/industries/ai-automation-for-law-firms) and [AI automation for healthcare](/industries/ai-automation-for-healthcare).

- **Region:** Where pages are processed and stored.
- **Retention:** How long inputs and results are kept.
- **Training Use:** Whether uploads improve vendor models; opt out where needed.
- **Offline Options:** Tesseract and desktop tools keep pages local.

## Tesseract vs Google Vision vs Textract and Others

Tesseract vs Google Vision vs Textract is the comparison most teams start with, but it mixes very different things. Tesseract is a free, open-source engine without a user interface; it suits offline OCR of clean printed pages and needs extra work for tables. Google offers two services: Vision OCR for text in general images, such as a street sign in a photo, and dense documents, and Document AI’s Enterprise Document OCR for scanned documents, with quality scores, handwriting and add-ons for checkboxes and maths. Amazon Textract, now called Amazon Textract Core alongside a generative Textract Insights capability, adds forms, tables, queries, signatures and layout. Azure Document Intelligence, now part of Microsoft Foundry Tools and unified with Content Understanding, offers Read for text and Layout for structure.

For one-off jobs, desktop tools are simpler. ABBYY FineReader PDF is a PDF application with built-in OCR. Microsoft’s PowerToys Text Extractor copies text from anywhere on a Windows screen, including images, for languages whose OCR pack is installed. For pages with messy layouts, multimodal AI models from Anthropic, OpenAI and Google can read PDFs directly: they see each page as an image, with extracted text where available, within per-request limits on file size and pages. Choose by testing on your own pages, not on a feature table.

- **Tesseract:** Free, offline, printed text; tables need extra work.
- **Google:** Vision for images; Document AI for scanned documents.
- **Amazon Textract:** Text, forms, tables, queries, signatures, layout.
- **Azure:** Read and Layout, with searchable PDF output.

## What AI OCR Costs

OCR is billed in a few ways. Cloud services bill by usage, which for documents is usually counted in pages; check whether layout, tables or forms are billed separately. Free tiers have tight limits: Azure’s free tier reads only the first two pages of a PDF. Multimodal AI models bill by the size of each request, so long or image-heavy documents cost more. Desktop tools are sold as licences or subscriptions, and open-source engines are free but need someone to run them.

The larger costs are usually elsewhere: people reviewing flagged pages, fixing capture problems, and connecting the output. We do not quote third-party prices on this page, because they change; check each vendor’s current pricing against your page volume before choosing.

- **Per Page:** Cloud services; check how layout and tables are billed.
- **Per Request Size:** Multimodal AI models; longer documents cost more.
- **Licences:** Desktop OCR tools, as licences or subscriptions.
- **Review Time:** People checking flagged pages.

## Example: A Freight Forwarder’s Scanned Delivery Notes

An illustration, not a client case. A small freight forwarder receives signed delivery notes back from drivers as phone photos and scans: some printed, some with handwritten notes about damage or shortages, a few in Polish or Romanian. Staff retype the reference number, date and any notes into the transport system, and search old notes by scrolling through folders.

A test on 80 real pages, with hand-typed answers, compares a layout service and an AI model. The layout service is chosen for reading, because it returns confidence scores and flags handwritten lines. Drivers get a one-page photo guide; poor-quality photos are sent back automatically. Every page is saved as a searchable PDF. Reference numbers are checked against open jobs; handwritten damage notes and anything below the confidence threshold go to a person, with the photo beside the text. Billing documents follow a separate flow, covered on [invoice automation](/solutions/invoice-automation), and the old transport system without an API is updated by [RPA bots for systems without an API](/services/robotic-process-automation).

- **Starting Point:** Photos and scans retyped; notes unsearchable.
- **Tested on 80 Pages:** Two tools against hand-typed answers.
- **Capture Fixed:** A photo guide and automatic retake requests.
- **People Check:** Handwritten damage notes and low-confidence pages.

## When AI OCR Software Is Not the Answer

OCR is the wrong answer when the text already exists digitally: ask the sender for the original file, export from the source system, or use a form that collects data directly. It is also a poor fit for very small volumes, where typing is quicker than setting up and checking a workflow, and for documents where every word must be right and no one has time to check.

We do not sell an OCR product, guarantee recognition rates or give legal advice. We help you choose a tool, test it on your documents, fix capture, set checks and connect the results, on services you own and pay for directly.

- **Text Already Digital:** Get the original file instead.
- **Tiny Volumes:** Typing may be quicker.
- **No One to Check:** Critical text needs a reviewer.
- **Outside Our Scope:** Our own OCR product, guaranteed rates, legal advice.

## Who AI OCR Software Is For

- **Paper-Heavy Offices:** Teams still scanning letters, forms and signed copies.
- **Field Teams:** Drivers, engineers and inspectors who send phone photos.
- **Archives:** Years of scanned PDFs that nobody can search.
- **Multilingual Teams:** Documents arriving in several languages.
- **Regulated Sectors:** Legal, medical and financial pages needing data controls.
- **Small Teams:** Businesses without staff to retype every page.

## Tools an OCR Workflow Connects

OCR sits between where pages arrive and where text is needed. We connect inboxes, upload forms and cloud folders to the OCR service, and send searchable PDFs and text on, with tools such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) and [n8n](/platforms/n8n-automation-services), which can be self-hosted, and with [Airtable](/platforms/airtable-automation-services) for review lists. The wider approach is described on [data and integration](/services/data-and-integration).

Connections to other business systems are covered by [AI integration services](/products/general-ai-automation/ai-integration-services). What can be connected in your set-up is confirmed during the audit.

- **Document OCR Services:** Azure Document Intelligence, Google Document AI, Amazon Textract
- **Engines and Desktop:** Tesseract, ABBYY FineReader PDF, PowerToys Text Extractor
- **AI Models:** Claude, OpenAI, Gemini, Mistral OCR
- **Storage:** Google Drive, SharePoint, Dropbox
- **Workflow:** Zapier, Make, n8n, Airtable

## Why Set Up OCR With Clickmasters

Clickmasters is an AI automation agency. We do not sell an OCR product, so we choose the tool by testing it on your pages.

- **Tested on Your Pages:** Tools compared on your documents, against hand-typed answers.
- **Capture Fixed First:** Scanner settings and photo guidance before software.
- **Doubts Visible:** Low-confidence pages go to a person.
- **Checks Built In:** Sums, dates and references validated.
- **Data Controls:** Region, retention and training use checked before launch.
- **You Own Everything:** Accounts and set-up are in your name. You pay software costs directly.

## How We Set Up Your OCR Workflow

We start with a sample of your real pages, including the worst ones. It begins with a [free automation audit](/free-automation-audit). If you want a wider plan for AI across the business first, our [AI strategy advisory](/services/ai-strategy-advisory) is the place to start.

1. **Free Audit:** We review your documents, volumes and where the text is needed.
2. **Test Set:** Real pages with hand-typed answers.
3. **Tool Choice:** Two or three tools tested; the choice written down.
4. **Capture and Checks:** Scan settings, photo guide, thresholds and validations.
5. **Connect:** Searchable PDFs filed and text sent on.
6. **Handover:** You get the test set, the thresholds and a monthly check.

Your written quote covers scope, tools, deliverables, software costs and timeline. Software subscriptions are billed to you by each vendor.

## AI OCR Software: Common Questions

### What is AI OCR software?

Software that reads the text in images, scans and image-only PDFs using machine learning models, and in the better services also works out layout, tables and checkboxes.

### How is AI OCR different from traditional OCR?

Traditional OCR matches character patterns line by line. AI OCR uses trained models, understands layout and gives confidence scores. Multimodal AI models go further but can write text that is not on the page.

### Can OCR read handwriting?

Often, but support is narrower than for print. Amazon Textract reads handwriting only in English; Azure lists 12 languages for handwriting. Low-confidence handwriting should go to a person.

### What DPI should I scan at for OCR?

300 DPI suits most business documents and meets every major vendor’s guidance. Amazon recommends at least 150 DPI; Tesseract works best at 300 or more.

### Can I use phone photos instead of scans?

Yes, if they are clear: one page per photo, flat, evenly lit and fully in frame. Some services score image quality, so poor photos can be sent back for a retake.

### How do I make a scanned PDF searchable?

Run OCR that adds a hidden text layer behind the image. Azure’s Read model and Tesseract both produce searchable PDFs. Check first whether the PDF already contains text.

### Can OCR read tables?

Layout services can, returning rows, columns and merged cells. Classic engines struggle. Check tables with sums, and split multi-page tables by page before joining them.

### Is AI OCR accurate?

It depends on your pages. Vendor figures are measured on their documents. Test on a sample of your own pages against hand-typed text, and keep checking monthly.

### Can ChatGPT or Claude do OCR?

They can read PDFs and images, and handle messy layouts well. Their vendors warn they may make mistakes on poor, rotated or small images, so check numbers and important text.

### Is my data used to train the OCR model?

It depends on the vendor. Google says it does not train on Document AI customer data; Amazon Textract may use content unless you opt out. Check each vendor’s terms.

### Is there offline OCR?

Yes. Tesseract is a free open-source engine that runs on your own machine, and desktop tools work locally. They suit sensitive pages that should not leave your systems.

### Do you sell OCR software?

No. We help you choose an OCR tool, test it on your documents, set checks and connect the results to your systems.

## Turn Scans and Photos Into Text You Can Trust

Book a free, no-obligation OCR audit. Bring a sample of your real pages, and we will show what reads well, what needs checking and what to fix at capture.
