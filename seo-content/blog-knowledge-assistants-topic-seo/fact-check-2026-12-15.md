# Fact-check: content/blog/prepare-documents-for-ai-knowledge-base.ts

Checked 15 Dec 2026. Every page below was opened in full with WebFetch. The Google page was also pulled raw with curl so its exact wording could be checked. No search snippets were used. All 9 URLs in `sources` loaded on the URL given. None had moved or returned a 404.

Page "last updated" dates as served: MS training module 26 Oct 2026; SAM Copilot page 20 Nov 2026; semantic index 18 Aug 2026; OCR overview 10 Dec 2026; Copilot Studio unstructured data 5 Nov 2026; Copilot Studio add SharePoint 4 Dec 2026; Azure RAG preparation 5 Nov 2026.

Source key:
- **S1** https://learn.microsoft.com/en-us/training/modules/implement-microsoft-365-copilot/4-prepare-your-data-copilot-searches
- **S2** https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management
- **S3** https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot
- **S4** https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/ocr-overview
- **S5** https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-unstructured-data
- **S6** https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint
- **S7** https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-preparation-phase
- **S8** https://docs.aws.amazon.com/prescriptive-guidance/latest/writing-best-practices-rag/best-practices.html
- **S9** https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub

## Claims table

| # | Draft sentence (short) | URL opened | Verbatim quote from page | Verdict | Correction |
|---|---|---|---|---|---|
| 1 | "Eliminating redundant drafts and outdated versions reduces confusion and contradictions for Microsoft 365 Copilot." (Copilot training) | S1 | "Eliminating redundant drafts and outdated versions reduces confusion and contradictions for Microsoft 365 Copilot." | Exact | None |
| 2 | Azure: "The questions that you ask must be answerable by content in the documents and multimedia, and the content must answer the relevant questions." | S7 | "The questions that you ask must be answerable by content in the documents and multimedia, and the content must answer the relevant questions." | Exact | None |
| 3 | Microsoft's Copilot advice: "Clean out redundant, outdated, and trivial (ROT) content." | S1 | "**Clean out redundant, outdated, and trivial (ROT) content**." | Exact | None |
| 4 | Microsoft 365 Archive: "Copilot isn't trained on archived content" | S2 | "Copilot isn't trained on archived content." | Exact | None |
| 5 | Users cannot open an archived site until it is reactivated | S2 | "Users can't access the site until it's reactivated." | Paraphrase OK | None |
| 6 | Archived sites "stay out of Copilot's way" | S2 + S3 | S2: "Copilot isn't trained on archived content." S3 table: "Archived SharePoint Data \| Not supported \| Not supported" | Paraphrase OK | None |
| 7 | Azure: "scanned images might not let you extract usable information" | S7 | "Scanned images might not let you extract usable information, poor-quality audio recordings might not transcribe accurately…" | Exact | None |
| 8 | SharePoint OCR lets you "extract printed or handwritten text from images and documents" | S4 | "The optical character recognition (OCR) service in SharePoint lets you extract printed or handwritten text from images and documents." | Exact | None |
| 9 | The extracted text is indexed in search | S4 | "The extracted information is indexed in search and can be made available for compliance features like data loss prevention (DLP)." | Paraphrase OK | None |
| 10 | "Images uploaded after OCR has been enabled are the only images that are scanned" | S4 | "Images uploaded after OCR has been enabled are the only images that are scanned." | Exact | None |
| 11 | The OCR service uses pay-as-you-go billing | S4 | "…you can try out a limited amount of optical character recognition … at no cost if you have pay-as-you-go billing set up." | Paraphrase OK | None. Optional: "it is billed through pay-as-you-go billing". The page's free-capacity note ("Through June 2026") has expired, so do not mention a free allowance. |
| 12 | AWS: "Avoid using tables", use multi-level bulleted lists or a flat format | S8 | "**Replace tables** – Avoid using tables. Format this information in multi-level bulleted lists or in a flat-level syntax." | Exact (quote); Paraphrase OK ("flat format") | Optional: "flat-level syntax" would match AWS's own term |
| 13 | Azure: "long tables might require repeating headers in chunks" | S7 | "How long are the tables? Long tables might require repeating headers in chunks." | Exact | None. Context: this is one of the content-analysis questions about chunking, not authoring advice. The body text ("notes that") is fine. See #31 for the FAQ. |
| 14 | AWS: "organizing your content with clear headings and subheadings improves readability and helps RAG models understand the structure of your documents" | S8 | "Organizing your content with clear headings and subheadings improves readability and helps RAG models understand the structure of your documents." | Exact | None |
| 15 | AWS: "dividing the large document into smaller, self-contained documents that have clear titles" | S8 | "Consider dividing the large document into smaller, self-contained documents that have clear titles." | Exact | None |
| 16 | AWS lists "defining abbreviations" among things that help a model understand company content | S8 | "…setting context, defining abbreviations, and avoiding or defining company-specific terminology helps the LLM understand your enterprise data." | Exact | None |
| 17 | Microsoft: consistent names "rather than abbreviations" help Copilot "better grasp content" | S1 | "Organizations that use consistent, descriptive names rather than abbreviations enable Microsoft 365 Copilot to better grasp content." | Exact | None |
| 18 | "Copilot can use the library's column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy." Draft says to store owner/dates in library columns for this reason. | S3 (not in S2) | "When a user attaches a SharePoint document library or folder (or provides its URL) in Copilot, Copilot can use the library's column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy. This metadata understanding applies to queries scoped to a specific library or folder and is available on the web experience." | Exact quote, condition missing | Add the condition. Suggested: "Microsoft says that when a user attaches a SharePoint library or folder to a Copilot prompt, 'Copilot can use the library's column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy.'" |
| 19 | Microsoft recommends naming a data steward for Microsoft 365, "someone who owns the policies" | S1 | "…they should consider designating an experienced data governance expert or a team of governance experts as the official data steward for Microsoft 365. This person should be responsible for auditing data, establishing access rules, training users on hygiene, continuously monitoring how Microsoft 365 and Microsoft 365 Copilot utilize organizational data, and enacting improvements." | Paraphrase: imprecise | Change "someone who owns the policies" to "a person or team responsible for auditing data, setting access rules and monitoring how Copilot uses it" |
| 20 | Microsoft 365 Copilot "only retrieves information each user explicitly has access to" | S1 | "Because Microsoft 365 Copilot only retrieves information each user explicitly has access to." | Exact | None |
| 21 | Gemini "only retrieves relevant content in Workspace that the user has access to" | S9 | "Gemini only retrieves relevant content in Workspace that the user has access to in order to contextualize the prompt and ground responses." | Exact | None |
| 22 | "by default, SharePoint sets sharing settings to the most permissive option." | S2 | "By default, SharePoint sets sharing settings to the most permissive option." | Exact | None |
| 23 | The semantic index is built "from text-based SharePoint Online files" | S3 | "It's an organization-wide index generated from text-based SharePoint Online files." | Exact | None |
| 24 | Supported types include Word, PowerPoint, PDF, web pages and OneNote | S3 | Table: "Word documents (doc/docx)", "PowerPoint (pptx)", "PDF files", "Web pages (aspx)", "OneNote files (one)": all Supported at tenant level | Paraphrase OK | None. PowerPoint support covers .pptx only, not .ppt, so an older .ppt file would need converting. |
| 25 | Copilot Studio: a Confidential/Highly Confidential or password-protected file is among the reasons uploaded knowledge gives no answers | S5 | "The file has a sensitivity setting of *Confidential* or *Highly Confidential*, or has password protection." (FAQ: "One of the files I added appears as part of the knowledge source, but I can't get answers from it. Why?") | Paraphrase OK | None |
| 26 | Item limits: "it doesn't process the remaining items, and it doesn't indicate which items are or aren't processed." | S5 | "What happens if I add a SharePoint or OneDrive folder that exceeds the maximum number of files, folders, and subfolders? Copilot Studio retrieves and indexes up to the maximum number of files, folders, and subfolders. It doesn't process the remaining items, and it doesn't indicate which items are or aren't processed." | Exact quote, context too broad | Narrow the lead-in. Change "When a Copilot Studio knowledge source exceeds its limits" to "When an uploaded SharePoint or OneDrive folder exceeds Copilot Studio's file and folder limits" |
| 27 | Google: client-side encryption "can restrict Gemini's access to sensitive data" | S9 | "Client-side encryption (CSE) can restrict Gemini's access to sensitive data, because no Google system or Google employee have the technical means to access CSE content…" | Exact | None |
| 28 | Copilot and agents "work best for your organization when your content is up to date and well governed" | S2 | "Microsoft Copilot and agents work best for your organization when your content is up to date and well governed." | Exact | None |
| 29 | They "respect existing permissions, sharing settings, and policies." | S2 | "Copilot and agents retrieve data from Microsoft Graph and respect existing permissions, sharing settings, and policies." | Exact | None |
| 30 | SAM includes a content management assessment; "rerun the assessment every 30 days to track your progress and address any new issues." | S2 | "Step 1: Use Content Management Assessment" … "Rerun the assessment every 30 days to track your progress and address any new issues." | Exact | None |
| 31 | FAQ: "Microsoft suggests repeating header rows on long tables" | S7 | "How long are the tables? Long tables might require repeating headers in chunks." | Paraphrase: overstated | Azure raises this as a chunking question, not as a recommendation to authors. Suggested: "while Microsoft's Azure guidance notes that long tables might need their headers repeated in each chunk" |
| 32 | Restricted Content Discovery can "reduce accidental exposure while leaving site permissions unchanged" | S2 | "Reduce accidental exposure while leaving site permissions unchanged" | Exact | None |
| 33 | RCD hides content from search rather than fixing who can open it | S2 | "Prevent content from appearing in Copilot or agentic experiences and in organization-wide search queries" / "useful for content that must remain accessible, but shouldn't be broadly discoverable." | Paraphrase OK | None |
| 34 | Uploaded files "synchronized every four to six hours, based on ingestion completion" | S5 | "Content is synchronized every four to six hours, based on ingestion completion" | Exact | None |
| 35 | SharePoint connector works in "real time, and reflects the latest available content" | S5 | "Real time, and reflects the latest available content" | Exact | None |
| 36 | When you add a SharePoint source you can filter by the "Modified on" date | S6 | "Build your filters … Base the filter on one of the following selections: Title, Author, Modified by, Modified on"; example "`Modified on` \| `on or after` \| `X date`" | Exact ("Modified on") / Paraphrase OK | Optional: the filter is set after the source is added (Edit > Advanced settings). "Once you add a SharePoint source" would be more precise than "When you add". |
| 37 | With that option, "the agent surfaces only content that the user has permission to access." | S6 (also S5) | "By using this option, the agent surfaces only content that the user has permission to access." | Exact | None |
| 38 | Google: if a user "doesn't have access to a document or email, Gemini will not retrieve that content" | S9 | "If the user doesn't have access to a document or email, Gemini will not retrieve that content." | Exact | None |
| 39 | Google's privacy documentation does not set out how Gemini handles scanned PDFs | S9 | Searched the raw page text: no occurrence of "PDF", "scanned", "OCR" or "optical character" | Paraphrase OK (negative claim confirmed on S9) | None |
| 40 | Microsoft: "monthly audits of new data sources that can require access changes" | S1 | "Monthly audits of new data sources that can require access changes." | Exact | None |
| 41 | Microsoft: "quarterly scans of permissions and external sharing to identify any new overexposure." | S1 | "Quarterly scans of permissions and external sharing to identify any new overexposure." | Exact | None |
| 42 | Key takeaway and FAQ: Microsoft 365 Copilot and Gemini respect existing permissions | S1, S2, S9 | See #20, #21, #29, #38 | Paraphrase OK | None |

## Totals

- Claims checked: **42**
- Exact: **28** (#1, 2, 3, 4, 7, 8, 10, 12, 13, 14, 15, 16, 17, 20, 21, 22, 23, 27, 28, 29, 30, 32, 34, 35, 37, 38, 40, 41)
- Paraphrase OK: **10** (#5, 6, 9, 11, 24, 25, 33, 36, 39, 42)
- Needs correction: **4**. Each quote is exact or close and none is factually wrong, but each states its context loosely: #18 (condition missing), #19 (data steward paraphrase imprecise), #26 (context too broad), #31 (FAQ overstates Azure)
- Wrong: **0**
- Could not open / moved / 404: **0**

Every text the draft puts in quotation marks matches its source page word-for-word, apart from case and punctuation. No quote has been reworded.

## Corrections needed (exact text)

1. **Step 8, column metadata (#18).** Replace
   `In SharePoint, use library columns: Microsoft says that "Copilot can use the library’s column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy."`
   with
   `In SharePoint, use library columns: Microsoft says that when someone attaches a library or folder to a Copilot prompt, "Copilot can use the library’s column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy."`
   Also add the semantic-index page (S3) as the source. The quote is not on the SAM page.

2. **Step 8, data steward (#19).** Replace
   `Microsoft also recommends naming a data steward for Microsoft 365, someone who owns the policies;`
   with
   `Microsoft also recommends naming a data steward for Microsoft 365, a person or team responsible for auditing data, setting access rules and monitoring how Copilot uses it;`

3. **Step 10, item limits (#26).** Replace
   `When a Copilot Studio knowledge source exceeds its limits, Microsoft says`
   with
   `When an uploaded SharePoint or OneDrive folder exceeds Copilot Studio’s file and folder limits, Microsoft says`

4. **FAQ "Are tables a problem…" (#31).** Replace
   `while Microsoft suggests repeating header rows on long tables.`
   with
   `while Microsoft’s Azure guidance notes that long tables might need their headers repeated in each chunk.`

Optional precision edits (not errors): #12, use "flat-level syntax" instead of "flat format". #36, "Once you add a SharePoint source" instead of "When you add…". #24, note that PowerPoint support covers .pptx only.

## Clickmasters claims check

No sentence gives Clickmasters prices, durations, statistics, results or client names. The Clickmasters statements in the draft are:

- "That number is our working guide, not a standard." (30 to 50 questions). This is labelled as method, which is acceptable.
- "This is the split we use; it is our working view, not a published standard." This is method, which is acceptable.
- Worked example callout: "The company below is fictional … it is not a client case, and no results are claimed." This is acceptable.
- Step 9: "…explain how we connect sources so each person only sees what they could already open." This describes a service capability. It is acceptable, but it promises an outcome, so the owner should confirm it describes how builds are actually done.
- Closing: "our free automation audit looks at the questions your team asks … and tells you what to fix first" and "our AI knowledge assistant team connects the prepared sources, tests the answers and hands the system over". These describe services, which is acceptable.

No violations.
