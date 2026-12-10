# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 10 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (33 entries).

## Notes

- Adobe Acrobat help pages were blocked; Acrobat is not described. W3C PDF7 is used for the accessibility point.
- Azure gives no total language count; the page does not give one. The 12 handwriting languages are from Microsoft’s table.
- “300 DPI suits all three” is our inference from AWS (at least 150 DPI), Microsoft (8-point at 150 DPI) and Tesseract (at least 300 DPI).
- Mistral file and page limits were not fetched and are not stated.
- Cost section gives billing bases in general terms only (per page for cloud services, by request size for AI models, licences for desktop tools); no prices. The general statements are not tied to a vendor quote.
- Microsoft’s data page says inputs are “not used for any other purpose”; the page quotes that, not “never used for training”.
- Product names as of Dec 2026: Azure Document Intelligence in Foundry Tools (unified with Content Understanding); Amazon Textract Core and Textract Insights.

## Appendix A · Vendor facts

Method: every row was fetched with curl (`-A "Mozilla/5.0"`). Raw text is saved in `C:/Users/pc/AppData/Local/Temp/claude/s/451142287310/scratchpad/ocr/raw/v_*.txt`. No WebFetch [WF] summaries were used. "Date" is the page's own date (ms.date / "Last updated" / doc metadata). Where a page has no date, the entry reads "no page date (retrieved 2026-12-10)". No prices are recorded.

## Renames and retirements as of Dec 2026

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Microsoft | Product name is now "Azure Document Intelligence in Foundry Tools" | "Azure Document Intelligence in Foundry Tools is a cloud-based Foundry Tools service that you can use to build intelligent document processing solutions." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview?view=doc-intel-4.0.0 | ms.date 2026-12-03 |
| Microsoft | Unified with Content Understanding (LLM-based) | "Azure Document Intelligence and Content Understanding is unified as a single platform for analyzing documents, images, audio, and video." / "Azure Content Understanding offers LLM-powered analyzers for complex, unstructured, and multimodal content." | same | ms.date 2026-12-03 |
| Microsoft | API version retirements | v4.0 (2024-11-30) "GA — current"; v3.0 "GA — retiring … March 30, 2029"; v2.1 "GA — retiring … September 15, 2027" | same | ms.date 2026-12-03 |
| AWS | Textract is now split into "Textract Core" and "Textract Insights" (generative AI) | "It is available as Amazon Textract Core and Amazon Textract Insights, a generative AI capability." | https://docs.aws.amazon.com/textract/latest/dg/what-is.html | no page date (retrieved 2026-12-10) |
| AWS | Insights outputs LLM-ready formats, limited regions | "It can also return Markdown, HTML, and plain text for large language model (LLM) and retrieval-augmented generation (RAG) applications. … You can use Amazon Textract Insights in the US East (N. Virginia) and US West (Oregon) AWS Regions." | same | no page date (retrieved 2026-12-10) |
| Google | Vision OCR on Google Distributed Cloud deprecated | Table row: "OCR Google Distributed Cloud (Deprecated)" | https://cloud.google.com/document-ai/docs/enterprise-document-ocr | Last updated 2026-12-08 |
| Mistral | Docs moved to /studio/ path | docs.mistral.ai/capabilities/document_ai/basic_ocr/ redirects to https://docs.mistral.ai/studio/document-processing/basic-ocr | (redirect observed) | 2026-12-10 |
| Anthropic | Docs moved | docs.claude.com/en/docs/build-with-claude/pdf-support redirects to https://platform.claude.com/docs/en/build-with-claude/pdf-support | (redirect observed) | 2026-12-10 |
| OpenAI | PDF guide moved | platform.openai.com/docs/guides/pdf-files redirects to https://developers.openai.com/api/docs/guides/file-inputs | (redirect observed) | 2026-12-10 |

## 1. Azure Document Intelligence in Foundry Tools: Read and Layout

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Azure | Read model: printed and handwritten text | "Document Intelligence Read Optical Character Recognition (OCR) model runs at a higher resolution than Azure Vision Read and extracts print and handwritten text from PDF documents and scanned images. … It detects paragraphs, text lines, words, locations, and languages. The Read model is the underlying OCR engine for other Document Intelligence prebuilt models like Layout…" | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/read?view=doc-intel-4.0.0 | ms.date 2026-08-15 |
| Azure | Scene text should use a different service | "To extract text from external images like labels, street signs, and posters, use the Azure Image Analysis v4.0 Read feature optimized for general (not document) images…" | same | ms.date 2026-08-15 |
| Azure | Handwriting flag per line | "The response includes classifying whether each text line is of handwriting style or not, along with a confidence score." | same | ms.date 2026-08-15 |
| Azure | Input formats | Read supports "PDF", "Image: JPEG/JPG, PNG, BMP, TIFF, HEIF", "Office: Word (DOCX), Excel (XLSX), PowerPoint (PPTX), HTML" | same | ms.date 2026-08-15 |
| Azure | Page limit | "PDFs and TIFFs: For PDFs and TIFFs, up to 2,000 pages can be processed. (With a free-tier subscription, only the first two pages are processed.)" | same | ms.date 2026-08-15 |
| Azure | File size limit | "File size: The file size for analyzing documents is 500 MB for the paid (S0) tier and 4 MB for the free (F0) tier." | same | ms.date 2026-08-15 |
| Azure | Minimum text size | "Text height: The minimum height of the text to be extracted is 12 pixels for a 1024 x 768-pixel image. This dimension corresponds to about 8-point text at 150 dots per inch." | same | ms.date 2026-08-15 |
| Azure | Photo quality advice | "Photos and scans: For best results, provide one clear photo or high-quality scan per document." | same | ms.date 2026-08-15 |
| Azure | Password-locked PDFs | "Password locks: If your PDFs are password-locked, you must remove the lock before submission." | same | ms.date 2026-08-15 |
| Azure | Searchable PDF output | "The searchable PDF capability enables you to convert an analog PDF, such as scanned-image PDF files, to a PDF with embedded text." | same | ms.date 2026-08-15 |
| Azure | Searchable PDF works on Read only | "Currently, only the Read OCR model prebuilt-read supports the searchable PDF capability." / "Searchable PDF is included with the 2024-11-30 GA prebuilt-read model with no added cost for generating a searchable PDF output." | same | ms.date 2026-08-15 |
| Azure | Layout model scope | "The model combines an enhanced version of the powerful optical character recognition (OCR) capabilities with deep learning models to extract text, tables, selection marks, and document structure." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/prebuilt/layout?view=doc-intel-4.0.0 | ms.date 2026-05-01 |
| Azure | Layout logical roles | "…extracts logical roles like titles, section headings, page headers, page footers, and more." | same | ms.date 2026-05-01 |
| Azure | Layout tables | "Extracted table information includes the number of columns and rows, row span, and column span." / "The model supports extracting tables that are rotated." | same | ms.date 2026-05-01 |
| Azure | Layout selection marks | "The layout model also extracts selection marks from documents. … They include the bounding polygon, confidence, and selection state (selected/unselected)." | same | ms.date 2026-05-01 |
| Azure | Markdown output | "The layout API can output the extracted text in Markdown format. Use the outputContentFormat=markdown to specify the output format in Markdown." | same | ms.date 2026-05-01 |
| Azure | Tables as HTML in Markdown | "For v4.0 2024-11-30 (GA), the representation of tables is changed to HTML tables to enable rendering of items like merged cells and multirow headers." | same | ms.date 2026-05-01 |
| Azure | Multi-page tables caveat | "Do your tables span multiple pages? If so, to avoid having to label all the pages, split the PDF into pages before you send it to Document Intelligence. After the analysis, post-process the pages to a single table." | same | ms.date 2026-05-01 |
| Azure | Service limits (S0) | Table: "Max document size … 4 MB [F0] … 500 MB [S0]"; "Max number of pages (Analysis) … 2 [F0] … 2000 [S0]" | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/service-limits?view=doc-intel-4.0.0 | ms.date 2026-12-03 |
| Azure | No language code needed | "Document Intelligence's deep learning based universal models extract all multi-lingual text in your documents, including text lines with mixed languages, and don't require specifying a language code." | https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/language-support/ocr?view=doc-intel-4.0.0 | ms.date 2026-04-18 |
| Azure | Printed language count | The page gives no total. **Our count** of the v4 Read printed-text table (Abaza to Zulu) is about 303 entries. Use "300+ printed languages (per Microsoft's language table)", not a vendor quote. | same | ms.date 2026-04-18 |
| Azure | Handwritten languages (v4 Read) | The table lists: English, Japanese, Chinese Simplified, Korean, French, Portuguese, German, Spanish, Italian, Russian, Thai, Arabic (12). | same | ms.date 2026-04-18 |

## 2. Google Cloud Vision OCR and Document AI Enterprise Document OCR

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Google Vision | TEXT_DETECTION | "TEXT_DETECTION detects and extracts text from any image. For example, a photograph might contain a street sign or traffic sign. The JSON includes the entire extracted string, as well as individual words, and their bounding boxes." | https://cloud.google.com/vision/docs/ocr | Last updated 2026-12-05 |
| Google Vision | DOCUMENT_TEXT_DETECTION | "DOCUMENT_TEXT_DETECTION also extracts text from an image, but the response is optimized for dense text and documents. The JSON includes page, block, paragraph, word, and break information." | same | Last updated 2026-12-05 |
| Google Vision | Points scanned documents to Document AI | "If you are detecting text in scanned documents, try Document AI for optical character recognition, structured form parsing, and entity extraction." | same | Last updated 2026-12-05 |
| Google Vision | Handwriting | "One specific use of DOCUMENT_TEXT_DETECTION is to detect handwriting in an image." | https://cloud.google.com/vision/docs/handwriting | Last updated 2026-12-05 |
| Google Vision | PDF/TIFF limit | "The Vision API accepts PDF and TIFF files up to 2,000 pages. Larger files return an error." | https://cloud.google.com/vision/docs/pdf | Last updated 2026-12-05 |
| Google Document AI | Enterprise Document OCR: languages and handwriting | "This processor allows you to identify and extract text, including handwritten text, from documents in more than 200 languages." | https://cloud.google.com/document-ai/docs/languages | Last updated 2026-12-08 |
| Google Document AI | Detection, including deskew | "Enterprise Document OCR can detect blocks, paragraphs, lines, words, and symbols from PDFs and images, as well as deskew documents for better accuracy." | https://cloud.google.com/document-ai/docs/enterprise-document-ocr | Last updated 2026-12-08 |
| Google Document AI | Digital PDF text | "Extract embedded or native text from digital PDFs: This feature extracts text and symbols exactly as they appear in the source documents, even for rotated texts, extreme font sizes or styles, and partially hidden text." | same | Last updated 2026-12-08 |
| Google Document AI | Image-quality scores | "Image-quality score: Receive quality metrics that can help with document routing. Image-quality score provides you with page-level quality metrics in eight dimensions, including blurriness, the presence of smaller-than-usual fonts, and glare." | same | Last updated 2026-12-08 |
| Google Document AI | Quality score scale | "This quality assessment is returned as a quality score [0, 1], where 1 means perfect quality. If the quality score detected is lower than 0.5, a list of negative quality reasons (sorted by the likelihood) is also returned." | same | Last updated 2026-12-08 |
| Google Document AI | Quality score limitation | "It can return false positive detections with digital documents with no defects. The feature is best used on scanned or photographed documents." | same | Last updated 2026-12-08 |
| Google Document AI | Language and handwriting hints | "Language and handwriting hints: Improve accuracy by providing the OCR model a language or handwriting hint based on the known characteristics of your dataset." | same | Last updated 2026-12-08 |
| Google Document AI | Math OCR (add-on) | "Math OCR: Identify and extract formulas from documents in LaTeX format." | same | Last updated 2026-12-08 |
| Google Document AI | Checkbox and font-style add-ons | "Checkbox extraction: Detect checkboxes and extract their status (marked/unmarked)…" / "Font style detection: Identify word-level font properties including font type, font style, handwriting, weight, and color." | same | Last updated 2026-12-08 |
| Google Document AI | Model versions | "pretrained-ocr-v2.1-2024-08-07 Stable … better printed text recognition, more precise checkbox detection and more accurate reading order"; "pretrained-ocr-v2.1.1-2025-01-31 Release candidate" | same | Last updated 2026-12-08 |
| Google Document AI | OCR page limits | "Enterprise Document OCR … Maximum pages (online/synchronous requests): 15 … (batch/offline/asynchronous requests): 500 … (imageless mode online/synchronous requests): 30" | https://cloud.google.com/document-ai/limits | Last updated 2026-12-08 |
| Google Document AI | File size limits | "Maximum file size for online processing requests 40 MB"; "Maximum file size for batch processing requests 1 GB" | same | Last updated 2026-12-08 |

## 3. AWS Textract (now "Amazon Textract Core")

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| AWS | DetectDocumentText returns text only | "Amazon Textract Core provides synchronous and asynchronous operations that return only the text detected in a document." (sync: DetectDocumentText; async: StartDocumentTextDetection / GetDocumentTextDetection) | https://docs.aws.amazon.com/textract/latest/dg/how-it-works-detecting.html | no page date (retrieved 2026-12-10) |
| AWS | AnalyzeDocument categories | "Amazon Textract Core analysis operations return 5 categories of document extraction — text, forms, tables, query responses, and signatures." | https://docs.aws.amazon.com/textract/latest/dg/how-it-works-analyzing.html | no page date (retrieved 2026-12-10) |
| AWS | Tables | "Amazon Textract Core can extract tables, table cells, the items within table cells, table titles and footers, and the type of table." | same | no page date |
| AWS | Signatures | "Amazon Textract Core can detect the locations of signatures in text documents." | same | no page date |
| AWS | Analyze Document features | "Analyze Document API has the following features – Forms, Tables, Queries, Custom Queries, Signatures, and Layout." | https://aws.amazon.com/textract/faqs/ | no page date (retrieved 2026-12-10) |
| AWS | Layout reading order | "Elements are returned in implied reading order. … For multi-column pages, elements are returned from the top of the leftmost column…" | https://docs.aws.amazon.com/textract/latest/dg/layoutresponse.html | no page date |
| AWS | Languages: more than 40 (CHANGED, no longer six) | "The Amazon Textract Core APIs support more than 40 languages. Language support varies by API operation and by feature." | https://docs.aws.amazon.com/textract/latest/dg/supported-languages.html | no page date (retrieved 2026-12-10) |
| AWS | Language tiers | "Category 1: English"; "Category 2: English, French, German, Italian, Portuguese, and Spanish"; Category 3 (40 languages, Albanian … Ukrainian, incl. Arabic, Chinese (Simplified and Traditional), Hebrew, Hindi, Japanese, Korean). DetectDocumentText, Tables, Signatures and Layout = Category 3; Forms = Category 2; Queries, AnalyzeExpense, AnalyzeID = Category 1. | same | no page date |
| AWS | Handwriting is English-only | "Amazon Textract Core supports both handwritten and printed character recognition. Handwritten character recognition is only supported in English." | https://docs.aws.amazon.com/textract/latest/dg/limits-document.html | no page date |
| AWS | FAQ summary of languages | "Amazon Textract detects printed text, including right-to-left and mixed-script documents, in more than 40 languages … It also recognizes English handwriting." | https://aws.amazon.com/textract/faqs/ | no page date |
| AWS | Input limits | "For synchronous operations, JPEG, PNG, PDF, and TIFF files have a limit of 10 MB in memory. PDF and TIFF files also have a limit of 1 page. For asynchronous operations … PDF and TIFF files have a limit of 500 MB in memory and a limit of 3,000 pages." | https://docs.aws.amazon.com/textract/latest/dg/limits-document.html | no page date |
| AWS | Minimum text size | "The minimum height for text to be detected is 15 pixels. At 150 DPI, this would be the same as 8-point font." | same | no page date |
| AWS | Image quality advice | "Provide as high quality an image as you can, ideally at least 150 DPI." | https://aws.amazon.com/textract/faqs/ | no page date |
| AWS | Insights languages | "Amazon Textract Insights processes documents in six languages: English, French, German, Italian, Portuguese, and Spanish." | https://docs.aws.amazon.com/textract/latest/dg/supported-languages.html | no page date |

## 4. Tesseract (open source)

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Tesseract | LSTM engine | "Tesseract 4 adds a new neural net (LSTM) based OCR engine which is focused on line recognition, but also still supports the legacy Tesseract OCR engine of Tesseract 3 which works by recognizing character patterns." | https://github.com/tesseract-ocr/tesseract (README.md) | README last commit 2026-12-07 |
| Tesseract | Languages | "Tesseract has unicode (UTF-8) support, and can recognize more than 100 languages "out of the box"." | same | same |
| Tesseract | Output formats incl. PDF | "Tesseract supports various output formats: plain text, hOCR (HTML), PDF, invisible-text-only PDF, TSV, ALTO and PAGE." | same | same |
| Tesseract | No GUI | "This project does not include a GUI application." | same | same |
| Tesseract | Current version | "Major version 5 is the current stable version and started with release 5.0.0 on November 30, 2021." Latest GitHub release: 5.5.5, published 2026-11-26 (GitHub API). | same | same |
| Tesseract | DPI guidance | "Tesseract works best on images which have a DPI of at least 300 dpi, so it may be beneficial to resize images." | https://tesseract-ocr.github.io/tessdoc/ImproveQuality.html (source ImproveQuality.md) | last commit 2026-02-23 |
| Tesseract | Preprocessing | "Tesseract does various image processing operations internally (using the Leptonica library) before doing the actual OCR. It generally does a very good job of this, but there will inevitably be cases where it isn't good enough, which can result in a significant reduction in accuracy." | same | same |
| Tesseract | Tables / layout | "It is known tesseract has a problem to recognize text/data from tables … without custom segmentation/layout analysis." | same | same |
| Tesseract | Page assumption | "By default Tesseract expects a page of text when it segments an image." | same | same |

## 5. Desktop tools

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| ABBYY | FineReader PDF OCR | "Featuring ABBYY's latest AI-based OCR technology, FineReader PDF makes it easier to digitize, retrieve, edit, protect, share, and collaborate on all kinds of documents in the same workflow." | https://pdf.abbyy.com/ | no page date (retrieved 2026-12-10) |
| ABBYY | Languages | "198 recognition languages" (key-facts tile) | same | no page date |
| Microsoft | PowerToys Text Extractor | "PowerToys Text Extractor enables you to copy text from anywhere on your Windows screen, including inside images or videos." | https://learn.microsoft.com/en-us/windows/powertoys/text-extractor | ms.date 2026-10-14 |
| Microsoft | Language packs | "Text Extractor can only recognize languages that have the OCR language pack installed." | same | ms.date 2026-10-14 |
| Adobe | Acrobat "Recognize text" | NOT VERIFIED from helpx.adobe.com (Access Denied to curl; the retry was denied by the permission system and not attempted again). Secondary: W3C PDF7 describes Acrobat Pro "Tools → Scan & OCR" and "Recognize Text → Correct Recognized Text". | https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7 | Updated 15 July 2025 |

## 6. OCR-specialised and multimodal LLM APIs

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Mistral | OCR processor | "Use the Document AI OCR processor to extract text and structured content from PDF documents and images. The mistral-ocr-latest alias points to our latest OCR model." | https://docs.mistral.ai/studio/document-processing/basic-ocr | no page date (retrieved 2026-12-10) |
| Mistral | Tables output | "Table formatting supports null, markdown, and html values through the table_format parameter." | same | no page date |
| Mistral | Languages | "Multilingual OCR performs strongly across more than 40 languages." | same | no page date |
| Mistral | Confidence scores | "Confidence scores are available for extracted content at page, block, or word granularity through the confidence_scores_granularity parameter." | same | no page date |
| Anthropic | Claude PDF limits | "Maximum request size 128 MB on the first-party Claude API (varies by platform…)"; "Maximum pages per request 600 (100 when the request's context window is under 1M tokens)"; "Format Standard PDF (no passwords/encryption)" | https://platform.claude.com/docs/en/build-with-claude/pdf-support | no page date (retrieved 2026-12-10) |
| Anthropic | How PDFs are read | "The system converts each page of the document into an image." / "The system extracts the text from each page and provides it alongside that page's image." | same | no page date |
| Anthropic | Vision limitation | "Accuracy: Claude might hallucinate or make mistakes when interpreting low-quality, rotated, or very small images under 200 pixels." | https://platform.claude.com/docs/en/build-with-claude/vision | no page date |
| OpenAI | PDF input | "PDF parsing includes both extracted text and page images in context…"; "each file must be under 50 MB. The combined limit across all files in the request is 50 MB." | https://developers.openai.com/api/docs/guides/file-inputs | no page date (retrieved 2026-12-10) |
| OpenAI | Vision limitations | "Non-English: The model may not perform optimally when handling images with text of non-Latin alphabets, such as Japanese or Korean." / "Rotation: The model may misinterpret rotated or upside-down text and images." | https://platform.openai.com/docs/guides/images-vision | no page date |
| Google Gemini | PDF limits | "File size and length: Up to 50 MB per file, 1,000 pages per PDF, or 2,000 pages or slides per Office or OpenDocument file." | https://ai.google.dev/gemini-api/docs/document-processing | no page date (retrieved 2026-12-10) |
| Google Gemini | Layout-preserving transcription | "Transcribe documents to formats like HTML while preserving layout." | same | no page date |
| Google Gemini | Page rendering | "Gemini renders PDF and Office pages to 2-megapixel images (288 DPI) while preserving aspect ratio." | same | no page date |

## 7. Accessibility and searchable text

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| W3C (WCAG) | Scanned PDFs inaccessible without OCR | "A document that consists of scanned images of text is inherently inaccessible because the content of the document is images, not searchable text." | https://www.w3.org/WAI/WCAG22/Techniques/pdf/PDF7 | Updated 15 July 2025 |
| W3C (WCAG) | OCR then tag | "If authors do not have access to the source file and authoring tool, scanned images of text can be converted to PDF using optical character recognition (OCR)." (The example then tags content with the Reading Order tool and Tags panel.) | same | Updated 15 July 2025 |

## 8. Customer data and model training

| Vendor | Fact | Verbatim | URL | Date |
|---|---|---|---|---|
| Azure DI | Retention and use | "The service stores submitted input data and analyze results for 24 hours after an analysis operation completes. The submitted input data and analyze results are not used for any other purpose." | https://learn.microsoft.com/en-us/azure/ai-foundry/responsible-ai/document-intelligence/data-privacy-security | ms.date 2026-07-22 |
| Azure DI | Region | "The incoming data is processed in the same region where the Document Intelligence resource was created." | same | ms.date 2026-07-22 |
| Google Vision | No training | "Google does not use the content you send to train and improve our Cloud Vision features such as its machine perception model." | https://cloud.google.com/vision/docs/data-usage | Last updated 2026-12-05 |
| Google Document AI | No training | "At Google Cloud, we never use customer data to train our Document AI models." | https://cloud.google.com/document-ai/docs/security | Last updated 2026-12-08 |
| AWS Textract | Content may be used unless opted out | "Amazon Textract Core and Amazon Textract Insights may store and use document and image inputs processed by the service solely to provide and maintain the service and to improve and develop the quality of Amazon Textract and other Amazon machine-learning/artificial-intelligence technologies. … You may opt out … using an AWS Organizations opt-out policy." | https://aws.amazon.com/textract/faqs/ | no page date (retrieved 2026-12-10) |
| AWS Textract | Cross-region storage unless opted out | "Unless you opt out as provided below, some portion of content processed by Amazon Textract may be stored in another AWS Region solely in connection with the continuous improvement…" | same | no page date |
| AWS (general) | AI services opt-out policy | "AWS AI services may use and store customer content for service improvement, such as fixing operational issues, evaluating service performance, debugging, or model training. … You can opt out of use of your content for service improvement by using the AWS Organizations opt-out policy." | https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_ai-opt-out.html | no page date (retrieved 2026-12-10) |
| AWS Textract Insights | Cross-region inference | "Amazon Textract Insights uses cross-Region inference. Your data remains in the geography where the request originates, but during inference, your content may be processed in another AWS Region within the same geography, where it may be stored for abuse detection for up to 30 days." | https://aws.amazon.com/textract/faqs/ | no page date |

## NOT VERIFIED

- **Adobe Acrobat helpx "Recognize text / make scanned PDF searchable".** helpx.adobe.com and adobe.com returned "Access Denied" to curl. A retry with different headers was denied by the permission system, so it was not attempted again. If the page needs Acrobat, use the W3C PDF7 lines above or check the Adobe page by hand.
- **Azure total language count.** Microsoft gives no number. "~303 printed" is our own count of the table.
- **Azure "not used to train models" in those words.** The page only says the data is "not used for any other purpose". Do not write "never used for training" unless you quote that line.
- **Tagged PDF / PDF/A claim from PDF Association.** pdfa.org returned 403. W3C PDF7 is used instead.
- **Mistral OCR file-size and page limits.** These are not on the basic-OCR page and were not fetched.
- **OCR quality of Gemini, Claude and OpenAI for handwriting and tables.** The vendors make no quantified claims. Do not state accuracy figures.
- **Page dates for AWS, Anthropic, OpenAI, Gemini, Mistral and ABBYY pages.** None is shown. Cite "accessed 10 Dec 2026".
- **Textract Insights dedicated page** (textract-insights.html) returned 403. Insights facts come from the what-is page and the FAQ.

