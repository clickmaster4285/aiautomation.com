// content/blog/prepare-documents-for-ai-knowledge-base.ts
// Research, keyword ownership and sources: content/seo-content/blog-knowledge-assistants-topic-seo/README.md (15 Dec 2026).
// Primary keyword: "prepare documents for AI knowledge base" (with "how to prepare documents for an AI knowledge
// assistant", "prepare documents for RAG", "knowledge base cleanup for AI", "prepare SharePoint content for Copilot",
// "AI-ready documents", "scanned PDFs AI knowledge base", "knowledge base metadata for AI").
// Supports /services/ai-knowledge-assistants (owner of "AI knowledge assistant development", "RAG development services",
// "copilot vs custom rag"). This post fixes SOURCE DOCUMENTS BEFORE INDEXING. It must not give chunk-size advice or a
// testing method (/blog/rag-evaluation owns those), must not repeat the service page's route table, five readiness
// questions or three-mistakes grid, and must not use "oversharing", "permission-aware retrieval", "RAG evaluation" or
// "AI readiness assessment" in the title, H1, H2s or keywords.
// The worked example (a fictional 120-person distributor) is illustrative, not a client case. "30 to 50 questions" and
// the "fix before launch / can wait" split are Clickmasters' working method and are labelled as such.
// Rules: no Clickmasters prices, durations, statistics, clients or results. No links in FAQ answers.
// Third-party facts are in `sources`, opened 15 Dec 2026. Microsoft Learn URLs move often: re-check before any update.
import type { BlogArticle } from './types';

const IMG = '/images/blog/prepare-documents-for-ai-knowledge-base';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const prepareDocumentsForAiKnowledgeBase: BlogArticle = {
  slug: 'prepare-documents-for-ai-knowledge-base',
  title: 'Prepare Documents for an AI Knowledge Base | Clickmasters',
  metaDescription:
    'How to prepare company documents for an AI knowledge base: choose sources, retire old versions, fix scans and tables, add owners and review dates.',
  keywords:
    'prepare documents for ai knowledge base, how to prepare documents for an ai knowledge assistant, prepare documents for rag, knowledge base cleanup for ai, prepare sharepoint content for copilot, ai-ready documents, scanned pdfs ai knowledge base, knowledge base metadata for ai',
  h1: 'How to Prepare Company Documents for an AI Knowledge Assistant',
  excerpt:
    'A ten-step guide for document owners: choose the sources, retire old versions, fix scans and tables, add owners and review dates, and check access before an AI assistant reads anything.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Knowledge Assistants',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  readMinutes: 14,
  intro: [
    'An AI assistant connected to your SharePoint, Google Drive or wiki answers from whatever it finds there. If three copies of the travel policy sit in three places, it may quote the 2021 one. If the per diem table exists only as a scanned PDF, it may not find it at all. If an HR folder is shared with the whole company, the assistant can surface what is inside it to anyone who asks. None of these is a model problem. Each is a document problem, and each is fixed before the assistant is switched on.',
    'This guide shows how to prepare documents for an AI knowledge base in ten steps: decide what counts, retire what does not, make the rest readable, give every document an owner and a review date, and check who can open it. It is written for operations, IT and document owners in companies of roughly 20 to 500 people who are about to use Microsoft 365 Copilot, Gemini in Google Workspace, an AI feature in their wiki, or a [custom AI assistant](/services/custom-ai-development). None of it needs a developer.',
  ],
  keyTakeaways: [
    'Prepare for **one team and the questions it really gets** before you prepare the whole company.',
    'Keep **one current version** of each document. Mark older copies as superseded and archive them.',
    '**Scans, text in images and complex tables** are where answers go missing. Make them searchable text, then check.',
    'Every document in scope needs a **named owner, an effective date and a next review date**.',
    'Microsoft 365 Copilot and Gemini **respect your existing permissions**, so wrong sharing turns into wrong answers. Fix access before you connect a source.',
  ],
  sections: [
    {
      heading: 'Why document preparation decides answer quality',
      blocks: [
        {
          type: 'p',
          text: 'A knowledge assistant works in two moves. It searches your documents for passages that match the question, then writes an answer from those passages. The search step cannot tell which of two similar documents is current, whether a policy has been replaced, or whether a file should have been shared in the first place. It finds what is there.',
        },
        {
          type: 'p',
          text: 'Microsoft makes the same point in its Copilot training: "Eliminating redundant drafts and outdated versions reduces confusion and contradictions for Microsoft 365 Copilot." The Azure Architecture Center, in its guide to the preparation phase of retrieval-augmented generation (RAG), sets the bar from the other side: "The questions that you ask must be answerable by content in the documents and multimedia, and the content must answer the relevant questions." If the right answer is not in a readable document that the person asking is allowed to open, no model will produce it.',
        },
        {
          type: 'p',
          text: 'So preparing documents for RAG is mostly ordinary document management, done with more discipline than usual. The ten steps below are the ones that change what the assistant says.',
        },
      ],
    },
    {
      heading: 'Before you start: one team and the questions it actually asks',
      blocks: [
        {
          type: 'p',
          text: 'Preparing every file in the company at once is how this work stalls. Start with one team whose questions repeat, such as HR, IT support, finance policy or customer service procedures, and widen the scope once that works. If you are still deciding which team or use case comes first, our [AI strategy and advisory](/services/ai-strategy-advisory) work starts from exactly that question.',
        },
      ],
      subsections: [
        {
          heading: 'Collect real questions first',
          blocks: [
            {
              type: 'p',
              text: 'Gather 30 to 50 real questions the team receives, from tickets, chat channels and inboxes, and next to each one note the document that holds the answer. That number is our working guide, not a standard. The point is to prepare against real demand instead of guessing. A question with no document behind it is a finding in its own right: someone needs to write that answer down before any assistant can give it.',
            },
          ],
        },
        {
          heading: 'Draw the scope line',
          blocks: [
            {
              type: 'p',
              text: 'List the sites, libraries, shared drives or wiki spaces that hold those answers. Then write down what stays out: drafts, personal folders, project working files, casework about individual people, and anything under a legal hold. A smaller, cleaner scope gives better answers than a large messy one, and you can always add sources later.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Ten steps to prepare company documents for an AI knowledge base',
      blocks: [
        {
          type: 'p',
          text: 'Work through the steps in order for the sources in scope. Steps 1 to 4 decide what the assistant should read. Steps 5 to 7 make it readable. Steps 8 to 10 keep it owned, correctly shared and actually indexed.',
        },
        {
          type: 'figure',
          src: `${IMG}/ten-steps-1920.webp`,
          srcSet: srcSet('ten-steps'),
          alt: 'Ten steps to prepare documents for an AI knowledge base: in three groups. Decide what counts: 1 inventory the sources, 2 remove or archive redundant, outdated and trivial content, 3 keep one current version, 4 resolve contradictions. Make it readable: 5 convert scans and images to text, 6 fix tables and layouts, 7 write for the questions people ask. Keep it owned and reachable: 8 add owners, dates and status, 9 check who can open each source, 10 check for files the assistant will skip.',
          width: 1920,
          height: 2915,
        },
      ],
      subsections: [
        {
          heading: 'Step 1: Inventory the sources in scope',
          blocks: [
            {
              type: 'p',
              text: 'For each site, library, folder or space, record its owner, who it is meant for, roughly how many documents it holds and when it was last changed. A spreadsheet is enough; the template further down gives the columns. Libraries nobody has touched in years are the first candidates for step 2.',
            },
          ],
        },
        {
          heading: 'Step 2: Remove or archive redundant, outdated and trivial content',
          blocks: [
            {
              type: 'p',
              text: 'Microsoft’s advice for Copilot is short: "Clean out redundant, outdated, and trivial (ROT) content." That means duplicate copies, abandoned drafts, old meeting notes and documents for products or rules that no longer exist. This knowledge base cleanup for AI is usually the step that changes answers most.',
            },
            {
              type: 'p',
              text: 'Archive rather than delete where retention rules or records obligations apply, and check with whoever owns records retention before removing anything. In Microsoft 365, sites moved to Microsoft 365 Archive stay out of Copilot’s way: Microsoft notes that "Copilot isn’t trained on archived content" and that users cannot open an archived site until it is reactivated.',
            },
          ],
        },
        {
          heading: 'Step 3: Keep one current version of each document',
          blocks: [
            {
              type: 'p',
              text: 'Version history inside one file is fine. The problem is separate files: "Travel policy v3 FINAL (2).docx" next to "Travel policy 2023.pdf" in another site. Choose the current one, give it a plain title, and mark each older copy as superseded with a pointer to its replacement before moving it out of scope. Outdated documents are the most common reason an AI assistant gives an answer that was right two years ago.',
            },
          ],
        },
        {
          heading: 'Step 4: Resolve contradictions between documents',
          blocks: [
            {
              type: 'p',
              text: 'Two current documents can still disagree: the handbook says one thing about leave, the policy page another. The assistant may cite either. The document owner decides which is authoritative and corrects or removes the conflicting passage in the other. Keep a short list of the contradictions you find; it is often the most useful thing the whole exercise produces, assistant or not.',
            },
          ],
        },
        {
          heading: 'Step 5: Convert scans and images into searchable text',
          blocks: [
            {
              type: 'p',
              text: 'Azure’s preparation guidance warns that "scanned images might not let you extract usable information". Scanned PDFs, photographed forms and screenshots of tables all carry this risk. A quick test: pick a distinctive phrase from the scan and search for it with your normal search. If search cannot find it, plan on the assistant not finding it either.',
            },
            {
              type: 'p',
              text: 'The fixes, in order of preference: re-export the document from its original source, run optical character recognition (OCR), or re-type short, critical items such as a rate table. In SharePoint, Microsoft’s OCR service lets you "extract printed or handwritten text from images and documents", and the extracted text is indexed in search. Two limits matter: "Images uploaded after OCR has been enabled are the only images that are scanned", so older scans need another route, and the service uses pay-as-you-go billing. If you have thousands of scanned forms rather than a few policies, that is a document processing job; our guides to [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) cover it.',
            },
          ],
        },
        {
          heading: 'Step 6: Fix tables, multi-column layouts and text in images',
          blocks: [
            {
              type: 'p',
              text: 'Tables are where published advice disagrees. AWS’s guidance on writing for RAG says "Avoid using tables" and suggests multi-level bulleted lists or flat-level syntax instead. Microsoft’s Azure guidance keeps tables but notes that "long tables might require repeating headers in chunks". A practical middle course:',
            },
            {
              type: 'list',
              items: [
                'Keep simple tables, and give each one a heading and a sentence saying what it shows.',
                'Repeat the header row on long tables, so any part of the table still says what each column means.',
                'Turn very wide tables, or tables with merged cells, into several small tables or a list.',
                'Put the key figures from charts and diagrams into the text beside them.',
                'Export multi-column PDFs from their original Word or web source where you can; columns, headers and footers can scramble the reading order.',
              ],
            },
            {
              type: 'p',
              text: 'Then check the result on your own documents rather than trusting either rule. Our guide to [testing what a knowledge assistant actually retrieves](/blog/rag-evaluation) shows how to open the indexed text and see whether a table survived.',
            },
          ],
        },
        {
          heading: 'Step 7: Write for the questions people ask',
          blocks: [
            {
              type: 'p',
              text: 'AI-ready documents read well to people too. AWS notes that "organizing your content with clear headings and subheadings improves readability and helps RAG models understand the structure of your documents". Four habits make the biggest difference:',
            },
            {
              type: 'list',
              items: [
                '**One topic per document.** AWS suggests "dividing the large document into smaller, self-contained documents that have clear titles". A 90-page handbook becomes a set of topic pages.',
                '**Define abbreviations and in-house terms** the first time they appear. AWS lists "defining abbreviations" among the things that help a model understand company content.',
                '**Use consistent, descriptive names.** Microsoft says consistent names "rather than abbreviations" help Copilot "better grasp content".',
                '**State the qualifiers.** "Staff get 25 days of leave" is ambiguous. "Full-time employees in the United States get 25 days of paid leave a year from 1 January 2026" answers the question someone will actually ask. (The figures in this example are illustrative.)',
              ],
            },
          ],
        },
        {
          heading: 'Step 8: Add owners, dates and status to every document',
          blocks: [
            {
              type: 'p',
              text: 'Every document in scope needs four pieces of knowledge base metadata: a named owner (a person, not a team), a status (current, superseded, draft or archived), an effective date and a next review date. Without an owner nobody fixes a wrong answer. Without a review date nobody notices the document going stale.',
            },
            {
              type: 'p',
              text: 'Where you store them depends on the platform. In SharePoint, use library columns: Microsoft says that when someone attaches a library or folder to a Copilot prompt, "Copilot can use the library’s column metadata as additional signals to refine grounding, improve contextual relevance, and increase answer accuracy." In Google Drive or a wiki, a short header block at the top of each document does the job. Microsoft also recommends naming a data steward for Microsoft 365, a person or team responsible for auditing data, setting access rules and monitoring how Copilot uses it; in a smaller company that is often the operations lead.',
            },
          ],
        },
        {
          heading: 'Step 9: Check who can open each source before you connect it',
          blocks: [
            {
              type: 'p',
              text: 'Microsoft 365 Copilot "only retrieves information each user explicitly has access to", and Google says Gemini "only retrieves relevant content in Workspace that the user has access to". That is the right design, and it has a consequence: a folder shared too widely is now easy to find by asking a question. Microsoft also notes that "by default, SharePoint sets sharing settings to the most permissive option."',
            },
            {
              type: 'p',
              text: 'Before a source is connected, review the sharing on every site and library in scope, remove company-wide links from anything sensitive, and keep casework about individuals out of scope until access is right. How an assistant then enforces those rules is part of the build; our pages on [AI knowledge assistant development](/services/ai-knowledge-assistants) and [AI integration services](/products/general-ai-automation/ai-integration-services) explain how access is planned and tested during a build.',
            },
          ],
        },
        {
          heading: 'Step 10: Check for files the assistant will skip',
          blocks: [
            {
              type: 'p',
              text: 'Some files never reach the index, and the assistant does not always tell you. Check these before launch:',
            },
            {
              type: 'list',
              items: [
                '**File types.** Microsoft’s semantic index for Copilot is built "from text-based SharePoint Online files" and lists Word, PowerPoint, PDF, web pages and OneNote among supported types. Convert anything else that matters.',
                '**Protected files.** Microsoft Copilot Studio lists a file with a sensitivity setting of Confidential or Highly Confidential, or with password protection, among the reasons uploaded knowledge gives no answers. Decide whether those files belong in scope at all.',
                '**Item limits.** When an uploaded SharePoint or OneDrive folder exceeds Copilot Studio’s file and folder limits, Microsoft says "it doesn’t process the remaining items, and it doesn’t indicate which items are or aren’t processed." Count what you connect.',
                '**Encryption in Google Workspace.** Google notes that client-side encryption "can restrict Gemini’s access to sensitive data". That may be exactly what you want, but it means those files will not inform answers.',
              ],
            },
          ],
        },
      ],
    },
    {
      heading: 'A document inventory template for your AI knowledge base',
      blocks: [
        {
          type: 'p',
          text: 'Copy these columns into a spreadsheet and fill in one row per document. The two example rows are illustrative.',
        },
        {
          type: 'table',
          caption: 'Document inventory template (example rows are illustrative)',
          head: ['Source', 'Document', 'Owner', 'Audience', 'Status', 'Effective date', 'Next review', 'Replaces', 'Format issue', 'Action'],
          rows: [
            ['HR site / Policies', 'Travel and expenses policy', 'Named HR lead', 'All staff', 'Current', '1 Jan 2026', '1 Jan 2027', 'Travel policy 2023', 'Per diem table is a scan', 'Re-type table as text'],
            ['Shared drive / Finance', 'Travel policy 2023', 'Named HR lead', 'All staff', 'Superseded', '1 Mar 2023', 'None', 'Travel policy 2021', 'None', 'Archive, add pointer to 2026 policy'],
            ['', '', '', '', '', '', '', '', '', ''],
          ],
        },
        {
          type: 'p',
          text: 'The "Action" column becomes your work list. Sort it by audience: anything open to all staff and still marked as a problem gets fixed first.',
        },
      ],
    },
    {
      heading: 'Platform notes: Microsoft 365, Copilot Studio and Google Workspace',
      blocks: [
        {
          type: 'p',
          text: 'The ten steps apply everywhere. These are the platform details worth knowing, as Microsoft and Google document them in December 2026. Which product suits you is a separate question, covered on our service page.',
        },
      ],
      subsections: [
        {
          heading: 'Microsoft 365 Copilot and SharePoint',
          blocks: [
            {
              type: 'p',
              text: 'Microsoft says Copilot and agents "work best for your organization when your content is up to date and well governed" and that they "respect existing permissions, sharing settings, and policies." To prepare SharePoint content for Copilot, SharePoint Advanced Management includes a content management assessment, and Microsoft advises you to "rerun the assessment every 30 days to track your progress and address any new issues." For sites that cannot be fixed in time, Restricted Content Discovery can "reduce accidental exposure while leaving site permissions unchanged", but it hides content from search rather than fixing who can open it.',
            },
          ],
        },
        {
          heading: 'Copilot Studio agents grounded in SharePoint',
          blocks: [
            {
              type: 'p',
              text: 'How you add knowledge changes how fresh it is. Microsoft says content uploaded as files is "synchronized every four to six hours, based on ingestion completion", while the SharePoint connector option works in "real time, and reflects the latest available content". Once you add a SharePoint source, you can filter by the "Modified on" date, which is a simple way to leave old material out while the clean-up continues. With that option, Microsoft says, "the agent surfaces only content that the user has permission to access."',
            },
          ],
        },
        {
          heading: 'Google Workspace with Gemini',
          blocks: [
            {
              type: 'p',
              text: 'Google states that if a user "doesn’t have access to a document or email, Gemini will not retrieve that content", so the sharing review in step 9 applies to Drive just as it does to SharePoint. Google’s privacy documentation does not set out how Gemini handles scanned PDFs, so apply the search test from step 5 to any scan that matters.',
            },
          ],
        },
        {
          heading: 'Wikis and other tools',
          blocks: [
            {
              type: 'p',
              text: 'Confluence, Notion and similar tools follow the same pattern: the assistant reads what its connector can reach, with the access that connector has. Check each connector’s documentation for supported file types, attachment handling and how permissions carry over before you rely on it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'What to fix before launch, and what can wait',
      blocks: [
        {
          type: 'p',
          text: 'Preparation never really finishes, so you need a line. This is the split we use; it is our working view, not a published standard.',
        },
        {
          type: 'table',
          caption: 'Blockers and nice-to-haves before an AI assistant goes live',
          head: ['Fix before launch', 'Can wait until after launch'],
          rows: [
            ['Sensitive sources shared more widely than they should be', 'Renaming files to a consistent convention'],
            ['Superseded policies that still look current', 'Extra tags beyond owner, status and dates'],
            ['An in-scope topic with no owner', 'Archives outside the agreed scope'],
            ['Key answers that exist only in scans or images', 'Rewriting long documents that are already accurate and searchable'],
            ['Contradictions between two current documents', 'Low-traffic libraries nobody has asked about'],
          ],
        },
      ],
    },
    {
      heading: 'Worked example: an HR and travel policy library',
      blocks: [
        {
          type: 'callout',
          title: 'Illustrative example',
          text: 'The company below is fictional. It shows how the steps fit together; it is not a client case, and no results are claimed.',
        },
        {
          type: 'p',
          text: 'A 120-person regional distributor wants an assistant for HR and travel questions. The operations lead collects 40 questions from the HR inbox and the staff chat channel, then inventories the three places they are answered: two SharePoint sites and one Drive folder.',
        },
        {
          type: 'list',
          items: [
            '**Versions:** three travel policies (2021, 2023 and 2025). The 2025 policy is marked current; the other two are marked superseded, given a pointer to it and archived.',
            '**Scans:** the per diem rates exist only as a scanned PDF. A search for one city name finds nothing, so the HR lead re-types the table as text with a header row and a one-line description.',
            '**Structure:** the employee handbook is one long document. It is split into topic pages (leave, expenses, equipment, conduct), each with a clear title and the effective date at the top.',
            '**Owners:** every document gets a named owner and a next review date in library columns.',
            '**Access:** the HR casework folder turns out to be shared with all staff. It is taken out of scope and its sharing is fixed before anything is connected.',
            '**Left for later:** renaming older files and tagging archive material.',
          ],
        },
        {
          type: 'p',
          text: 'What the team has at the end is not an assistant yet. It is an inventory sheet, a short list of blockers that are now fixed, and 40 questions with known answers that can be used to test the assistant once it is built. If you are preparing an HR assistant specifically, our page on [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation) covers HR policy questions in more depth. If some questions are really about orders, accounts or invoices, the answers live in your CRM or ERP, not in documents; see our guide to an [AI assistant connected to company data](/blog/ai-assistant-connected-to-company-data).',
        },
      ],
    },
    {
      heading: 'Keep documents ready after launch',
      blocks: [
        {
          type: 'p',
          text: 'Documents go stale on their own schedule, so the preparation has to become a habit. Three routines keep an AI knowledge base trustworthy:',
        },
        {
          type: 'list',
          items: [
            '**Review dates that someone acts on.** A monthly reminder to owners whose documents are due, which a simple [workflow automation](/services/ai-workflow-automation) can send from the inventory sheet. Microsoft’s own examples include "monthly audits of new data sources that can require access changes" and "quarterly scans of permissions and external sharing to identify any new overexposure."',
            '**Event-triggered reviews.** A policy change, a new system or a reorganization means the related documents are reviewed now, not at their next date.',
            '**Unanswered questions become a backlog.** When the assistant cannot answer, or answers from the wrong document, the fix is usually a document, and the owner gets the task. If answers will feed actions, such as raising a ticket, see [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants) for where the line sits.',
          ],
        },
        {
          type: 'p',
          text: 'After each larger change, re-run your question set against the assistant; our [RAG evaluation guide](/blog/rag-evaluation) covers how. If the assistant also answers customers, the same document discipline applies to the help center behind your [AI chatbots](/services/ai-chatbots).',
        },
        {
          type: 'p',
          text: 'If you would like a second pair of eyes, our [free automation audit](/free-automation-audit) looks at the questions your team asks, where the answers live and how those sources are shared, and tells you what to fix first: whether the assistant you already license will do, or whether a custom build makes sense. When you are ready to build, our [AI knowledge assistant team](/services/ai-knowledge-assistants) connects the prepared sources, tests the answers and hands the system over. For wider data and system connections, see [data and integration services](/services/data-and-integration).',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'How do I prepare documents for an AI knowledge base?',
      answer:
        'Start with one team and the questions it really gets. Inventory the sources that answer them, remove or archive outdated and duplicate content, keep one current version of each document, resolve contradictions, make scans and tables searchable, give every document an owner, status and review date, check who can open each source, and check which files the assistant will skip.',
    },
    {
      question: 'Should we delete old documents before turning on Copilot or a knowledge assistant?',
      answer:
        'Archive them rather than delete them where retention or records rules apply, and move them out of the sources the assistant reads. Mark each superseded document with a pointer to the current one so people who find it later know where to go.',
    },
    {
      question: 'Can an AI assistant read scanned PDFs?',
      answer:
        'Only if the text has been extracted. A scan without optical character recognition is an image, and the assistant may find nothing in it. Search for a distinctive phrase from the scan: if normal search cannot find it, re-export the document, run OCR or re-type the critical part.',
    },
    {
      question: 'Are tables a problem for AI assistants?',
      answer:
        'Long or complex tables can be. Published guidance differs: AWS suggests replacing tables with lists, while Microsoft’s Azure guidance notes that long tables might need their headers repeated in each chunk. Keep simple tables with a heading and a one-line description, split wide or merged-cell tables, and check the indexed result on your own documents.',
    },
    {
      question: 'What metadata does each document need?',
      answer:
        'At minimum a named owner, a status (current, superseded, draft or archived), an effective date and a next review date. Audience and the document it replaces are useful additions. Store them in library columns in SharePoint or a header block in Drive and wiki pages.',
    },
    {
      question: 'Do we need to clean everything before we start?',
      answer:
        'No. Prepare one team’s sources well, launch for that team, and widen the scope afterwards. The blockers are wrong access on sensitive sources, superseded documents that look current, topics with no owner and key answers trapped in scans. Most other improvements can wait.',
    },
    {
      question: 'Does Copilot or Gemini respect our existing file permissions?',
      answer:
        'Yes. Microsoft says Microsoft 365 Copilot only retrieves information each user has access to, and Google says Gemini only retrieves Workspace content the user can access. That is why sharing has to be right before you connect a source: anything shared too widely becomes easy to find.',
    },
    {
      question: 'Why does our AI assistant give outdated answers?',
      answer:
        'Usually because an older copy of a document is still in the sources it reads and looks as current as the new one. Keep one current version, mark and archive the rest, and add an effective date and a review date so stale documents are caught.',
    },
  ],
  related: [
    { href: '/services/ai-knowledge-assistants', label: 'AI knowledge assistant development' },
    { href: '/blog/rag-evaluation', label: 'RAG evaluation for knowledge assistants' },
    { href: '/products/general-ai-automation/ai-integration-services', label: 'AI integration services' },
    { href: '/products/ai-document-data-intelligence/ai-ocr-software', label: 'AI OCR software' },
    { href: '/services/data-and-integration', label: 'Data and integration services' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'Microsoft Learn: Prepare your data for Microsoft 365 Copilot searches (training module)', url: 'https://learn.microsoft.com/en-us/training/modules/implement-microsoft-365-copilot/4-prepare-your-data-copilot-searches', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Get ready for Microsoft Copilot with SharePoint Advanced Management', url: 'https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Semantic indexing for Microsoft Copilot', url: 'https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Overview of optical character recognition (OCR) in SharePoint', url: 'https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/ocr-overview', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Copilot Studio, unstructured data as a knowledge source', url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-unstructured-data', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Copilot Studio, add SharePoint as a knowledge source', url: 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint', checked: '2026-12-15' },
    { label: 'Azure Architecture Center: RAG preparation phase', url: 'https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag/rag-preparation-phase', checked: '2026-12-15' },
    { label: 'AWS Prescriptive Guidance: Documentation best practices for RAG applications', url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/writing-best-practices-rag/best-practices.html', checked: '2026-12-15' },
    { label: 'Google Workspace: Generative AI in Google Workspace Privacy Hub', url: 'https://knowledge.workspace.google.com/admin/generative-ai/generative-ai-in-google-workspace-privacy-hub', checked: '2026-12-15' },
  ],
};
