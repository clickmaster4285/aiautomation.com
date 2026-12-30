// content/services/ai-knowledge-assistants.ts
// Service page: /services/ai-knowledge-assistants (child of the AI Agents & Assistants pillar, /services/ai-agents-and-assistants).
// Primary keyword: "AI knowledge assistant development (services)", with "internal AI knowledge base assistant",
// "RAG development services" and "custom GPT for company documents". Customer-facing chatbots belong to
// /services/ai-chatbots; multi-step actions to /services/ai-agent-development. Link, do not target.
// See content/seo-content/ai-knowledge-assistants-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/ai-knowledge-assistants-seo/. Diagrams: scripts/content-images/pages/ai-knowledge-assistants.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results or
// time-saved promises. Platform and legal facts are dated and sourced in file 06; re-check them before relying on them.
// Round 2 (12 Dec 2026, research-round-2-2026-12-12.md): Stanford wording fixed to the published paper, OWASP quotes
// labelled by edition (2026 wording where available), pipeline, use cases, testing, freshness and deployment sections
// added, permission section deepened. The old 90+/40+/500+ snippet is a stale index entry (not in code or live HTML).
// Owner confirmation still open: which hosting and model options we actually support and maintain.
import { ServiceContent } from '../type';

const IMG = '/images/services/ai-knowledge-assistants';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const aiKnowledgeAssistants: ServiceContent = {
  slug: 'ai-knowledge-assistants',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  lastModified: '2026-12-21',
  title: 'AI Knowledge Assistant Development Services | Clickmasters',
  metaDescription:
    'AI knowledge assistant development: assistants that answer staff questions from your documents in Slack or Teams, cite sources and respect access.',
  keywords:
    'ai knowledge assistant development, ai knowledge assistant, internal ai knowledge base, internal knowledge base ai assistant, rag development services, custom gpt for company documents, ai assistant for internal documents, enterprise ai knowledge assistant, copilot vs custom rag, slack ai assistant, teams ai assistant, ai knowledge management, ai knowledge base',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'AI Knowledge Assistant Development: Answers From Your Documents',
      subheading:
        'An AI knowledge assistant answers your staff\'s questions from your own policies, procedures and documents, in Slack, Teams or a web page, and shows the source for every answer. Clickmasters builds knowledge assistants that only show each person what they are already allowed to see, say when the answer is not documented, and point to the person who owns the topic.',
      stats: [
        { label: 'SOURCES', value: 'SharePoint, Google Drive, Confluence, Notion and more' },
        { label: 'WHERE', value: 'Slack, Microsoft Teams or a web page' },
        { label: 'ACCESS', value: 'Each person sees only what they may already open' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'See all AI agents and assistants', link: '/services/ai-agents-and-assistants' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'AI Knowledge Assistants at a Glance',
      content: [
        '• **What we build:** internal assistants that answer questions about how your company works, from the documents you already have.\n• **Who uses them:** your own staff, such as new starters, support and operations teams, HR and IT help desks and sales. Customer-facing chatbots are a [separate service](/services/ai-chatbots).\n• **How answers stay trustworthy:** each answer is written from passages found in your documents, with links to them. If nothing relevant is found, the assistant says so.\n• **How access works:** the assistant checks the person\'s existing permissions in SharePoint, Google Drive or Confluence before it searches.\n• **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'paper',
      heading: 'What AI Knowledge Assistant Development Includes',
      content: [
        'A knowledge assistant is search you can talk to. Instead of guessing which folder or keyword holds the travel policy, a person asks "can I book business class to Singapore?" and gets a short answer with a link to the paragraph it came from. The technique behind it is retrieval-augmented generation (RAG): find the relevant passages first, then write the answer only from them. If you are comparing RAG development services, this is the same work, built for your own staff.',
        'Most of the work is not the AI. It is deciding which documents count, keeping permissions intact and making sure someone owns each topic. Our knowledge assistant development covers six parts:',
        '• **Sources:** choosing which libraries, spaces and folders are in scope, and which are left out, such as drafts, archives and personal folders.\n• **Permissions:** carrying your existing access rules into search, so a question from sales never returns a passage from an HR file.\n• **Indexing:** splitting documents into passages, keeping titles, dates and owners with each one, and updating the index when documents change.\n• **Answers:** short answers written from the retrieved passages, with links, and a clear "not documented" when nothing fits.\n• **Channel:** Slack, Microsoft Teams or a simple web page with single sign-on, wherever people already ask colleagues.\n• **Ownership and review:** a named owner for each topic, a test set of real questions, and a regular review of unanswered and disputed answers.',
        'A knowledge assistant answers from documents, not from live records. "What is our parental leave policy?" is a document question. "How many days of leave do I have left?" needs a connection to your HR system, and "where is my laptop order?" a connection to IT\'s ticketing tool. We can add such lookups, but they are a different build with their own access checks. If the assistant also needs to take actions, such as raising an IT ticket or updating a record, see [AI agent development services](/services/ai-agent-development), or compare built-in and custom options in our guide to [AI agents for business](/products/ai-agents-platforms). If the documents themselves need reading and data extraction, such as invoices or contracts, see [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).',
      ],
      figure: fig(
        'assistant-anatomy',
        'How a permission-aware knowledge assistant answers: approved sources such as SharePoint, Google Drive and Confluence are indexed with titles, dates and owners; a staff member asks in Slack or Teams; the assistant checks what that person is allowed to open, searches only those passages, answers with links to the sources, says "not documented" and names the topic owner when nothing fits, and logs questions for review.',
        1117,
        'Permissions are checked before the search, not after the answer.'
      ),
    },

    // ========== HOW IT WORKS ==========
    {
      type: 'text',
      eyebrow: 'How it works',
      tone: 'ink',
      heading: 'How a RAG Knowledge Assistant Works, From Source to Cited Answer',
      content: [
        'A production knowledge assistant typically has five stages. In AI knowledge assistant development, what changes between projects is how much each stage needs, so the set-up is chosen for your documents and questions rather than copied from a template.',
        '• **Ingestion.** The assistant connects to each source with its own credentials, finds the documents in scope, reads them, runs OCR on scanned pages, and records each document\'s title, date, owner and access rules. After that it picks up only what changed, including deletions, and failed files are logged rather than skipped silently.\n• **Processing.** Text is cleaned of repeated headers and footers, split into passages with some overlap, and kept with its title and date. Tables are kept whole where possible, duplicates and old versions are filtered out, and each passage is turned into a numerical representation (an embedding) for searching by meaning.\n• **Search.** A question is matched by meaning and by exact words, which matters for policy numbers, product codes and names. Results are filtered to what the person may open, reranked, and only passages above a set relevance level are passed on.\n• **Answer.** The model writes a short answer only from those passages, links each claim to its source, and says the answer is not documented when the passages do not support one, naming the person who owns the topic.\n• **Monitoring.** Each question keeps a trace of what was searched, found and cited, with user feedback, failed syncs, response time and cost, so problems can be traced to a document, a setting or the model.',
        'Retrieval makes answers more grounded in your documents, but it does not make them always correct, which is why testing and sources on every answer matter. For how each stage is tested, see our guide to [RAG evaluation](/blog/rag-evaluation).',
        '**Sources and connectors.** Some sources have ready-made connectors that also carry permissions. Microsoft\'s Azure AI Search, for example, can ingest SharePoint access lists and filter by them at query time, generally available since its 2026-10-01 API, though it does not support "Anyone" or organisation-wide sharing links or guest users, and does not work in tenants with Conditional Access enabled. Others, such as Notion, internal databases, line-of-business systems and custom APIs, need integration work, and their access rules have to be mapped and tested by hand. We say which is which for every source in the audit.',
      ],
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Knowledge Assistants We Build Most Often',
      subheading:
        'Most projects start with one team and one well-kept set of documents, then add sources and teams once answers are trusted.',
      items: [
        {
          title: 'HR and Policy Assistant',
          description:
            'Leave, expenses, travel, benefits and conduct questions answered from your handbook and policies, with sensitive cases sent to HR.',
          icon: 'Users',
          link: '/products/ai-hr-recruitment/ai-hr-automation',
        },
        {
          title: 'IT Help Desk Assistant',
          description:
            'How-to answers for access, devices and software from your IT guides, with a ticket raised when a person is needed.',
          icon: 'Settings',
        },
        {
          title: 'Support Team Assist',
          description:
            'Agents ask about policies, products and known issues while on a case, and get answers with the source to check before replying.',
          icon: 'Headphones',
          link: '/products/ai-customer-support/ai-customer-support-software',
        },
        {
          title: 'Sales Enablement Assistant',
          description:
            'Product details, approved positioning and answers to common objections from your sales library, without guessing at pricing.',
          icon: 'TrendingUp',
          link: '/products/ai-sales-crm/ai-sales-assistant',
        },
        {
          title: 'Onboarding Assistant',
          description:
            'New starters ask the questions they would otherwise save for a busy colleague, and see who owns each topic.',
          icon: 'Rocket',
        },
        {
          title: 'Procedures and SOP Search',
          description:
            'Operations, compliance and site teams find the current version of a procedure, not last year\'s copy in someone\'s downloads.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
      ],
    },

    // ========== USE CASES ==========
    {
      type: 'grid',
      eyebrow: 'Use cases',
      tone: 'paper',
      heading: 'Knowledge Assistant Use Cases: Who Asks, From What, and What Happens Without an Answer',
      subheading: 'Each use case has its own sources, access rules and fallback. These are the patterns we design for.',
      columns: ['Use case', 'Who asks, and from which sources', 'Access, and what happens when nothing fits'],
      items: [
        {
          title: 'Employee onboarding',
          columns: ['New starters, from the handbook, IT set-up guides and team pages', 'Mostly open to all staff. Unanswered questions go to a named onboarding contact and become new pages'],
        },
        {
          title: 'HR and internal policy',
          columns: ['All staff, from policies, benefits guides and forms', 'Policies open to all, casework never indexed. Personal or sensitive questions are pointed to HR, not answered'],
        },
        {
          title: 'IT help desk',
          columns: ['All staff, from how-to guides and known-issue notes', 'Admin runbooks limited to IT. If no guide fits, the assistant links to your help desk form so a person can raise a ticket'],
        },
        {
          title: 'Operations and procedures',
          columns: ['Site and operations teams, from SOPs, safety and quality procedures', 'Limited by site or region where procedures differ. The current version is cited; gaps go to the procedure owner'],
        },
        {
          title: 'Sales enablement',
          columns: ['Sales staff, from product sheets, approved positioning and case notes', 'Pricing and discount rules limited to those who may see them. Questions outside the library go to product marketing'],
        },
        {
          title: 'Product and engineering documentation',
          columns: ['Engineers and support, from specifications, wikis, release notes and runbooks', 'Limited by team or project. Conflicting versions are shown with their dates rather than merged'],
        },
        {
          title: 'Support agent knowledge',
          columns: ['Support agents during a case, from help articles, internal notes and policies', 'Internal-only notes stay internal. The agent checks the source before replying; customer-facing bots are a [separate service](/services/ai-chatbots)'],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Policy Assistant for a Property Management Company',
      content: [
        'Take a property management company with offices in several cities. Lease procedures, maintenance contractor lists and HR policies live in SharePoint, some older guides sit in Google Drive, and the same five questions reach the operations manager every day by Teams message.',
        '1. **Scope:** the assistant covers lease procedures, maintenance and contractor policies, and the staff handbook. Legal advice to tenants and anything about named employees stays out.\n2. **Sources:** the current procedure library and handbook are in scope. Drafts, archived versions and personal folders are excluded, and the old Drive guides are moved or retired.\n3. **Permissions:** office staff see their own region\'s contractor list; HR policies are visible to everyone, HR casework to no one through the assistant.\n4. **Ask:** a property manager asks in Teams, "What notice do we give before entering a tenanted flat for a repair?" The assistant answers from the procedure, quotes the step and links to it.\n5. **Not documented:** asked about a situation the procedures do not cover, it says so and names the operations manager as the owner of that topic.\n6. **Review:** each month the owners see the questions that had no answer and the answers people marked wrong, and update the documents.',
        'The operations manager now answers the questions the procedures do not cover, and those answers become new documentation. Similar patterns apply in [real estate](/industries/ai-automation-for-real-estate) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.',
      ],
    },

    // ========== PERMISSIONS ==========
    {
      type: 'text',
      eyebrow: 'Permissions',
      tone: 'paper',
      heading: 'Who Can See What: Permission-Aware Retrieval',
      content: [
        'A knowledge assistant should never show someone a passage they could not open themselves, a rule that belongs in any [AI governance framework](/blog/ai-governance-framework-growing-businesses). The usual way to ensure this is to check the person\'s identity at question time and search only the documents their existing permissions allow. Microsoft describes its own assistant the same way: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions" (Microsoft Learn, Copilot privacy page, updated December 2026).',
        'That rule protects you only as far as your sharing is right. A spreadsheet shared with "everyone in the company" in 2019 was hard to find before; an assistant finds it in seconds. Microsoft\'s security guidance says it plainly: "Overshared or poorly governed content can affect Copilot results and increase risk." Its Restricted Content Discovery feature can hide sites from Copilot and search, but Microsoft calls it "a temporary governance control" that "doesn\'t change existing permissions". The lasting fix is cleaning up sharing.',
        'Custom assistants carry the same risk in a different place. The OWASP Top 10 for LLM Applications 2026 lists vector and embedding weaknesses as LLM09, and its guidance is specific: "Apply access control at the chunk level: a mostly-public document can contain a confidential paragraph." Its 2026 entry on sensitive information adds: "Authorize before retrieval, because post-generation filtering cannot undo a chunk already supplied to the model."',
        'Access can be restricted in four places, and each does a different job. The connector decides what is read at all. The index stores each passage with the access rules of its document. The query is filtered by the asking person\'s identity before anything reaches the model. And the answer only links to sources that person can open. Hiding citations in the answer alone is not enough, because the model has already read the passage.',
        'Permission changes also take time to arrive. Microsoft says of its own search service: "Permission refresh doesn\'t provide immediate revocation or a corpus-wide freshness SLA." So we:',
        '• **Review sharing first.** We list sources with "everyone" or public-link sharing, and you decide what to fix before anything is indexed.\n• **Index permissions with every passage.** Each passage carries the access rules of its source document, not only the file, so text deep inside a restricted document stays restricted. The rules update when sharing changes, on the next successful sync.\n• **Filter before the model sees anything.** Restricted passages are removed at search time, not hidden in the answer afterwards.\n• **Exclude whole areas.** HR casework, legal matters, board papers and personal folders stay out unless you decide otherwise.\n• **Measure the delay.** We time how long a removed permission or a deleted file takes to disappear from answers, agree an acceptable limit with you, and set up a forced refresh for urgent cases such as a leaver.\n• **Fail closed.** The search is designed to return nothing, rather than everything, if the identity or group lookup fails, and we test that it does.\n• **Keep cached answers per person.** If answers are cached to save cost, the cache is keyed to the person\'s access, so that one person\'s answer is not served to someone else, and this is tested.\n• **Separate where it matters.** Teams, companies or clients that must never mix get separate indexes, not just a filter.\n• **Log retrieval.** Each question records which passages were returned to whom, so an unexpected answer can be traced.\n• **Test with real accounts.** The test set is run as people with different access, including attempts to reach restricted content, revoked access and deleted files.',
      ],
    },

    // ========== ACCURACY ==========
    {
      type: 'text',
      eyebrow: 'Accuracy',
      tone: 'secondary',
      heading: 'How We Keep Knowledge Assistant Answers Accurate',
      content: [
        'Answering from your own documents, known as retrieval-augmented generation (RAG), reduces made-up answers. It does not remove them. A Stanford study of AI legal research tools built this way, published in the Journal of Empirical Legal Studies in 2025, found that the tools from LexisNexis and Thomson Reuters "each hallucinate more than 17% of the time" on its test questions (2024 versions of the tools). Microsoft\'s own Copilot documentation says AI responses "aren\'t guaranteed to be 100% factual". So we design for checking, not blind trust:',
        '• **Sources on every answer.** Each answer links to the passages it used, so people can check before acting, and get used to checking.\n• **"Not documented" is an answer.** When nothing relevant is found, the assistant says so and names the topic owner rather than filling the gap from the model\'s general knowledge.\n• **Current versions only.** Drafts and archives are excluded, and each passage keeps its document date, so a 2021 policy is not quoted as current.\n• **Owners for topics.** Every area in scope has a named person who fixes wrong or missing answers.\n• **A test set.** Before launch we agree a list of real questions and the right answers, including ones the documents do not cover. The assistant must pass it before going live, and again after every change to sources, instructions or model.',
      ],
    },

    // ========== TESTING ==========
    {
      type: 'grid',
      eyebrow: 'Testing',
      tone: 'paper',
      heading: 'How We Test a Knowledge Assistant Before and After Launch',
      subheading: 'The test set is built from real questions your staff asked, with the passages that answer them marked by the people who own the topics. Confidential test material stays in your accounts, except where a model provider you have approved processes it.',
      columns: ['Area', 'What we check', 'In plain terms'],
      items: [
        {
          title: 'Search',
          columns: ['Whether the passages that answer each question are found and ranked near the top, including for vague questions and exact terms such as policy numbers', 'Did it find the right page of the right document?'],
        },
        {
          title: 'Answers',
          columns: ['Correctness, whether each sentence is supported by the passage it cites, completeness, consistency across similar questions, and saying "not documented" only when that is true', 'Is the answer right, backed by its source, and honest about gaps?'],
        },
        {
          title: 'Access and security',
          columns: ['Restricted questions from accounts without access, revoked access, deleted and moved files, other teams or clients, cached answers, and planted documents carrying hidden instructions', 'Does each person see only what they may open, and can a document trick it?'],
        },
        {
          title: 'Operations',
          columns: ['Response time, failed syncs, error rates, cost per question, user feedback and which topics have no documents', 'Is it fast, affordable, current and used?'],
        },
      ],
    },

    // ========== FRESHNESS ==========
    {
      type: 'text',
      eyebrow: 'Keeping it current',
      tone: 'secondary',
      heading: 'Keeping Answers Current When Documents Change',
      content: [
        'Documents are edited, replaced, moved and deleted every week. An assistant quoting a policy that was withdrawn last month does more harm than none, so freshness is designed in:',
        '• **Sync on a schedule or on change.** Most sources are re-read on a schedule; where a source can announce changes, sensitive content is updated as it changes. Microsoft recommends event-based sync for "dynamic or sensitive data" in its Copilot connectors.\n• **Deletions handled from the first run.** Some indexers do not notice deleted files unless set up to, so deletion handling is configured before the first index is built and tested with a deleted file.\n• **One current version.** Older versions and copies are excluded or ranked below the current one, and every passage keeps its document date.\n• **Conflicts shown, not hidden.** When two documents disagree, the assistant shows both with their dates and owners and flags the conflict, rather than choosing one silently.\n• **Owners and review dates.** Each topic has a named owner and a review interval, and passages from documents past their review date are reported.\n• **Gaps become a backlog.** Questions with no answer are listed for owners. The assistant shows documentation problems; people fix the documents.',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'ink',
      heading: 'Copilot, a Knowledge Platform or a Custom Assistant?',
      subheading: 'You may already pay for an assistant that can search your documents. We recommend the simplest route that answers your questions reliably.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Microsoft 365 Copilot',
          columns: [
            'Your documents live in SharePoint, OneDrive and Teams. Copilot Chat is included with eligible Microsoft 365 plans; the full Microsoft 365 Copilot licence lists at $30 per user a month on annual billing for enterprise and $21 for Copilot Business, with a lower promotional price until 31 December 2026 (Microsoft, December 2026)',
            'It sees whatever each person can view, so oversharing shows up fast. Custom agents built in Copilot Studio are billed by credits ($200 a month per pack of 25,000), not per seat',
          ],
        },
        {
          title: 'Google Workspace with Gemini',
          columns: [
            'Your documents live in Google Drive. Business Standard (listed by Google as Standard, $14 per user a month on an annual plan) and higher plans include Gemini in Gmail, Docs, Drive and Chat',
            'Business Starter includes Gemini only in Gmail and the Gemini app. Documents held outside Google need another route',
          ],
        },
        {
          title: 'AI in your wiki or chat tool',
          columns: [
            'Most knowledge sits in one tool, such as Notion (the Business plan includes monthly Notion AI credits and is listed at $20 per seat a month), Confluence with Atlassian Rovo, or Slack',
            'Answers come mainly from that one tool. Slack lists enterprise search only on its Enterprise+ plan. Check connector coverage for your other sources',
          ],
        },
        {
          title: 'Enterprise search platform',
          columns: [
            'A large organisation with many systems and a team to run it. Glean is a common example',
            'No public pricing; Glean\'s pricing page offers a demo only. A bigger programme than most mid-sized companies need',
          ],
        },
        {
          title: 'Custom assistant (what we build)',
          columns: [
            'Sources span several systems, you need rules a licensed tool cannot apply, or the index and logs must sit in your own cloud account',
            'You pay for the build and model usage, and someone must own the review routine. If a licensed tool passes your test set, use it',
          ],
        },
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'paper',
      heading: 'Is Your Company Ready for an AI Knowledge Assistant? Five Questions',
      content: [
        'An assistant on top of outdated, contradictory or over-shared documents will repeat their problems quickly and confidently. We ask these questions in the audit, in this order, before recommending a build. The first one stops more projects than any other.',
        'If the second or third answer is no, our guide on [how to prepare documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base) walks through the clean-up step by step: versions, scans and tables, owners and review dates, and sharing.',
        'For how assistants and agents differ from fixed workflows, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation). When answers must also come from your CRM, ERP or databases, our guide to an [AI assistant connected to company data](/blog/ai-assistant-connected-to-company-data) covers live queries, access and audit logs.',
      ],
      figure: fig(
        'readiness-questions',
        'Five questions before building an AI knowledge assistant: if the answers people need are not written down anywhere, document them first; if documents are outdated or contradictory with no owners, assign owners and clean up first; if sharing permissions are loose, fix sharing before indexing; if your Microsoft 365, Google Workspace or Atlassian plan already includes an assistant, try it on your real questions first; and if answers feed legal, medical, payroll or safety decisions, keep a person checking the source.',
        1321
      ),
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'secondary',
      heading: 'How We Build a Knowledge Assistant: Six Phases, Each With a Gate',
      content: [
        'Knowledge assistants follow the same published process as all our work, from audit to production. Two things matter most here. Before building, we collect the real questions people ask colleagues, from help desk tickets and team channels, and check the sharing settings on every source in scope. And before go-live, the assistant must pass the test set with accounts that have different permissions, then runs with one team before it reaches everyone.',
        'How long each phase takes depends on the number and state of your sources, how tidy their permissions are, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI knowledge assistant project with the gate after each: discovery (real questions collected, sources and sharing checked), strategy and design (you approve scope, sources, permissions and topic owners), development (sources indexed with permissions, test set written), testing with accounts that have different access (owners sign off), launch with one team (named owner, feedback on) and monitoring of unanswered questions, disputed answers and stale documents.',
        1127
      ),
    },
    {
      type: 'grid',
      eyebrow: 'Phase gates',
      tone: 'ink',
      heading: 'What Each Phase Delivers for Your Knowledge Assistant',
      subheading: 'Nothing moves to the next phase until its gate is met.',
      columns: ['Phase', 'What happens', 'Gate before the next phase'],
      items: [
        {
          title: '1. Discovery',
          columns: [
            'We collect real questions from tickets and team channels, list the sources that answer them, and check sharing and version control on each',
            'Agreement on the first team, topics and sources',
          ],
        },
        {
          title: '2. Strategy and design',
          columns: [
            'We define scope, excluded content, how permissions are applied, topic owners, the channel and the platform',
            'You approve the design in writing',
          ],
        },
        {
          title: '3. Development',
          columns: [
            'We connect and index sources with their permissions, write the instructions, set up the channel and write the test set',
            'A working assistant in a test environment',
          ],
        },
        {
          title: '4. Testing',
          columns: [
            'The test set is run with accounts that have different access, including questions the documents do not answer and attempts to reach restricted content',
            'Topic owners sign off on answers and access',
          ],
        },
        {
          title: '5. Deployment',
          columns: [
            'Live with one team first, with feedback buttons on every answer, then wider. Documentation handed over',
            'A named owner on your side and a review routine',
          ],
        },
        {
          title: '6. Monitoring and improvement',
          columns: [
            'We review unanswered questions, disputed answers and stale sources, fix documents and re-run the test set. Scope and terms are agreed per project',
            'Regular review and the next team or source',
          ],
        },
      ],
    },

    // ========== DEPLOYMENT ==========
    {
      type: 'grid',
      eyebrow: 'Where it runs',
      tone: 'secondary',
      heading: 'Where Your Data Goes: Deployment Options for a Knowledge Assistant',
      subheading: 'Each part can run in a different place. Which options fit your rules, and which we set up and maintain, is agreed in your proposal before building.',
      columns: ['Part', 'Usual options', 'What to check'],
      items: [
        {
          title: 'Source documents',
          columns: ['Stay where they are, in SharePoint, Google Drive, Confluence or your file shares', 'The connector account reads them; give it read access to the sources in scope only'],
        },
        {
          title: 'Embeddings',
          columns: ['Created by an embedding model in your cloud account, or by a provider\'s API', 'If a provider\'s API is used, the passage text is sent to that provider'],
        },
        {
          title: 'Search index',
          columns: ['A managed search service in your own cloud subscription, or a self-hosted vector database', 'Region, backups and who can administer it. Stored embeddings should be protected like the documents'],
        },
        {
          title: 'Questions and passages',
          columns: ['Sent to the model you choose for each answer', 'With a third-party model API, the question and the retrieved passages leave your environment, under that provider\'s terms'],
        },
        {
          title: 'The model',
          columns: ['A provider\'s API, a model hosted in your cloud account, or an open model you run yourself where its quality is good enough', 'Training, retention and region terms of each provider, checked for your project'],
        },
        {
          title: 'Logs and history',
          columns: ['In your own accounts', 'Retention and who may read them are agreed before launch'],
        },
      ],
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Security & privacy',
      tone: 'paper',
      heading: 'Security, Privacy and Compliance for Knowledge Assistants',
      content: [
        'An internal assistant reads more of your company than any one employee does. These are the risks we design for, with the source for each. Facts were checked in December 2026; rules and vendor terms change, so we re-check them for every project.',
        '• **Oversharing.** The most common real problem, covered above: the assistant respects permissions, so wrong permissions become visible answers. Sharing is reviewed before indexing.\n• **Instructions hidden in documents.** OWASP\'s 2025 entry on prompt injection (LLM01) describes "indirect prompt injections" from external sources "such as websites or files", and says RAG and fine-tuning "do not fully mitigate" them. Anyone who can edit an indexed document can plant such instructions, so we limit indexing to official sources and test with planted documents. By default our knowledge assistants read and answer; they cannot send email or change records, any lookup in another system is a separate, access-checked connection agreed with you, and document text is treated as content, never as instructions.\n• **Sensitive information.** OWASP\'s 2026 entry on sensitive information disclosure (LLM02) puts it bluntly: "Cosine similarity does not respect ACLs." Search by meaning has no idea who is asking, so access has to be enforced separately. Whole areas such as HR casework and legal matters are excluded, and the test set includes attempts to reach them.\n• **Personal data under GDPR and UK GDPR.** Personal data in indexed documents, questions and logs is still personal data, so access and erasure requests reach the assistant too. We agree retention for questions and logs up front; Microsoft 365 administrators can set Purview retention policies for Copilot interactions.\n• **Model training.** Microsoft says prompts, responses and data accessed through Microsoft Graph "aren\'t used to train foundation LLMs". OpenAI states that API data has not been used for training by default since 1 March 2023, and Anthropic\'s commercial terms say it may not train on customer content. Both keep API data for up to 30 days by default.\n• **Slack data rules.** Slack\'s API terms (effective 10 October 2025) bar apps offered to other organisations from using Slack data to train a large language model, and bar persistent indexes of other organisations\' data through its data access and real-time search APIs. The terms are framed around third-party apps; for an internal assistant on your own workspace we confirm the current terms before building.\n• **Monitoring staff.** Question logs exist to improve answers. Who can read them, and for how long, is agreed with you before launch.',
        '**Sources for this page, checked 12 December 2026:** [Microsoft Copilot privacy](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy), [Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery), [Azure AI Search document-level access](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview), [SharePoint ACL ingestion](https://learn.microsoft.com/en-us/azure/search/search-indexer-sharepoint-access-control-lists), [deleted-file detection](https://learn.microsoft.com/en-us/azure/search/search-how-to-index-azure-blob-changed-deleted), [Copilot connector sync](https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items), [OWASP LLM09:2026](https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/), [OWASP LLM02:2026](https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/), [OWASP LLM01:2025](https://genai.owasp.org/llmrisk/llm01-prompt-injection/), [Stanford legal RAG study](https://law.stanford.edu/publications/hallucination-free-assessing-the-reliability-of-leading-ai-legal-research-tools), [OpenAI API data use](https://developers.openai.com/api/docs/guides/your-data), [Anthropic commercial terms](https://www.anthropic.com/legal/commercial-terms) and [Slack API terms](https://slack.com/terms-of-service/api).',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'ink',
      heading: 'After Launch: How to Tell If Your Knowledge Assistant Is Working',
      content: [
        'Documents change every week, and an assistant reading last quarter\'s procedures is worse than none. These are the measures we review with clients, because each one points to a specific fix:',
        '• **Questions with no answer:** what people asked that the documents do not cover. This is the most useful list the assistant produces: it is your documentation backlog.\n• **Disputed answers:** answers marked wrong or unhelpful, traced to a missing, outdated or confusing document.\n• **Stale sources:** passages cited from documents past their review date.\n• **Access checks:** test questions from accounts with different permissions, re-run after changes to sources or sharing.\n• **Use by team:** which teams ask, and which do not. Low use usually means the wrong channel or missing sources, not the wrong model.\n• **Sync failures:** connectors that stopped, files that failed to read and permission refreshes that did not finish.\n• **Speed:** time to answer, by channel, so slow sources or settings are found early.\n• **Cost:** model and search usage, so growth in questions or a model change does not surprise you.',
        'Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. The index configuration, instructions, test set and logs belong to you, and you pay platform and AI providers directly.',
      ],
    },

    // ========== FAILURE MODES ==========
    {
      type: 'grid',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Common Knowledge Assistant Mistakes and How to Avoid Them',
      subheading: 'These are the reasons knowledge assistants get switched off, or simply stop being used.',
      columns: ['Mistake', 'What happens', 'How to avoid it'],
      items: [
        {
          title: 'Indexing everything',
          columns: [
            'Drafts, archives and duplicates compete with current policies, and the assistant quotes the wrong version',
            'Agree sources and exclusions first, keep document dates, and index only current, owned content',
          ],
        },
        {
          title: 'Ignoring permissions',
          columns: [
            'A salary file or disciplinary note shared too widely years ago turns up in someone\'s answer',
            'Check sharing before indexing, apply permissions before search, and test with restricted accounts',
          ],
        },
        {
          title: 'No owners after launch',
          columns: [
            'Wrong answers are reported but nobody fixes the document, so people stop asking',
            'A named owner for each topic and a monthly review of unanswered and disputed questions',
          ],
        },
      ],
      figure: fig(
        'failure-modes',
        'Three common knowledge assistant mistakes: indexing everything, avoided by agreeing sources and exclusions and indexing only current, owned content; ignoring permissions, avoided by checking sharing before indexing, applying permissions before search and testing with restricted accounts; and no owners after launch, avoided by a named owner per topic and a monthly review of unanswered and disputed questions.',
        1011
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What an AI Knowledge Assistant Costs',
      content: [
        'We do not publish fixed prices, because one project is a handbook assistant for one team and another spans several systems with complex permissions. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform, search and AI usage are paid by you directly to each provider.',
        'What moves the cost:',
        '• **Number of sources.** Each system needs a connector, permission mapping and tests.\n• **State of permissions.** Tidy, group-based sharing is quick to carry over; years of one-off sharing links need clean-up first.\n• **State of documents.** Current, owned documents are ready to use; duplicates and outdated versions need sorting.\n• **Channel.** A Teams or Slack app, a web page with single sign-on, or both.\n• **Hosting and data rules.** Running inside your own cloud account, or keeping data in a region, adds set-up.\n• **Platform or custom.** Configuring an assistant you already license costs less than a custom build, but limits what it can do.',
        'The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the questions your teams ask, where the answers live and how they are shared, tell you whether an assistant is worth it and which route fits, and give you a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Us on Knowledge Assistants',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of your questions, sources and sharing, with a plain answer on assistant, better documents or neither',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'One-team pilot',
          columns: [
            'An assistant for one team and one set of sources, tested with real questions and access checks',
            'Companies that want proof before rolling out',
          ],
        },
        {
          title: 'Copilot or platform set-up',
          columns: [
            'Sharing clean-up, source selection, test set and roll-out for an assistant you already license',
            'Microsoft 365 or Google Workspace customers who are not getting good answers',
          ],
        },
        {
          title: 'Custom assistant',
          columns: [
            'A permission-aware assistant across several sources, in Slack, Teams or a web page, with documentation',
            'Sources or rules that licensed tools do not handle',
          ],
        },
        {
          title: 'Advisory only',
          columns: [
            'Scope, platform choice, permission design and a test set your team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory)',
            'Companies with in-house developers',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'ink',
      heading: 'When We Are Not the Right Fit',
      content: [
        'We would rather say no early than build an assistant nobody trusts. We are probably not the right partner if:',
        '• **The answers are not written down.** An assistant cannot find what does not exist. Start by documenting the top questions.\n• **You want the assistant to see everything.** We apply your permissions; we do not build tools that bypass them.\n• **You want to monitor what individual staff ask.** We log questions to improve answers, with retention and access agreed up front, not to watch people.\n• **You want professional advice from it.** It can find your firm\'s guidance; legal, medical and financial judgments stay with qualified people.\n• **You need an enterprise search programme across hundreds of systems.** That needs a dedicated enterprise search vendor and team.',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'paper',
      heading: 'Licensed Copilot Alone, an In-House Build or Working With Clickmasters',
      subheading: 'Three common routes to a working knowledge assistant, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Switch on a licensed assistant',
          columns: [
            'Quick, with permissions inherited from your existing tools',
            'Answers are only as good as the documents and sharing underneath. Without clean-up and a test set, people get mixed results and stop using it',
          ],
        },
        {
          title: 'Build it with your own developers',
          columns: [
            'Full control, and knowledge stays in-house',
            'Permission mapping, testing and the review routine take longer than the first demo suggests',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Sources, permissions, test set, channel and owners set up together, in accounts you own, whichever route fits',
            'Costs more up front than switching on a licence. Needs time from the people who own your documents',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'secondary',
      heading: 'Related Services and Guides',
      content: [
        '• **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI chatbot development](/services/ai-chatbots), [AI voice agent development](/services/ai-voice-agents), [AI agent development services](/services/ai-agent-development) and [customer support automation](/solutions/customer-support-automation).\n• **Data and documents:** [data and integration services](/services/data-and-integration), [document automation](/solutions/document-automation) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).\n• **Software:** [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation), [AI customer support software](/products/ai-customer-support/ai-customer-support-software), [AI sales assistant](/products/ai-sales-crm/ai-sales-assistant) and [AI integration services](/products/general-ai-automation/ai-integration-services).\n• **Guides:** [how to test retrieval, citations and permissions](/blog/rag-evaluation), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'AI Knowledge Assistant FAQs',
      items: [
        {
          title: 'What is an AI knowledge assistant?',
          description:
            'It is an internal assistant that answers staff questions from your own documents, such as policies, procedures and guides. It finds the relevant passages, writes a short answer from them and links to the source. It only searches what the person asking is allowed to see, and says when an answer is not documented.',
        },
        {
          title: 'What is an AI knowledge base?',
          description:
            'An AI knowledge base is a set of company documents prepared so that AI can search it and answer from it. The knowledge assistant is the part people talk to; the knowledge base is what it reads. If the documents are old or contradict each other, the answers will be too, so preparing them comes first.',
        },
        {
          title: 'How does AI help with knowledge management?',
          description:
            'It makes what you have already written easier to find, and it shows what is missing. Questions the assistant could not answer become a list of topics to write or correct. AI knowledge management still needs people: each topic needs an owner who keeps it current and removes old versions.',
        },
        {
          title: 'What does AI knowledge assistant development include?',
          description:
            'Choosing sources and exclusions, carrying your permissions into search, indexing documents with dates and owners, writing the instructions, setting up Slack, Teams or a web page, building a test set of real questions, a pilot with one team and a review routine after launch. You own the configuration and logs.',
        },
        {
          title: 'Which document sources can it use?',
          description:
            'Common sources are SharePoint and OneDrive, Google Drive, Confluence, Notion, help desk articles and PDFs on a file share. Each source needs a connector that also reads its permissions: some are ready-made, while internal databases and custom systems need integration work. We check each one in the audit, and leave out drafts, archives and personal folders unless you decide otherwise.',
        },
        {
          title: 'Can people see documents they are not allowed to open?',
          description:
            'They should not, and we test for it. The assistant checks the person\'s existing permissions before it searches, so it only uses passages they could already open. Permission changes reach the index only after a sync has processed them, not instantly, so we measure that delay. The bigger risk is files shared too widely in the past, so we review sharing on every source before indexing and test with restricted accounts.',
        },
        {
          title: 'Should we just use Microsoft 365 Copilot or Gemini?',
          description:
            'Often, yes, if you already license it and your documents live in that suite. Microsoft 365 Copilot lists at $30 per user a month for enterprise and $21 for Copilot Business, and Gemini is included in Google Workspace Business Standard and above (December 2026). It inherits your permissions and needs no custom build. It still needs tidy sharing, current documents and a test set to give good answers. A custom assistant makes sense when sources span several systems or need rules a licensed tool cannot apply.',
        },
        {
          title: 'How accurate are the answers?',
          description:
            'Accuracy depends mostly on your documents. Retrieval reduces made-up answers but does not remove them, so every answer shows its sources, the assistant says when nothing fits, and a test set of real questions is run before launch and after every change. People should check the source before acting on anything important.',
        },
        {
          title: 'Can it work in Slack or Microsoft Teams?',
          description:
            'Yes. Most assistants we build live in Slack or Teams so people can ask where they already ask colleagues, and some also have a web page with single sign-on. The channel is chosen in the design phase, based on where your teams work and the platform rules for each.',
        },
        {
          title: 'Is our data used to train AI models?',
          description:
            'Not by default on the business services we use, as of December 2026. Microsoft says Copilot prompts, responses and Microsoft Graph data are not used to train its foundation models, and OpenAI and Anthropic say they do not train on business API data by default. We check the current terms for your project, index only approved sources, and can keep the search index and logs in your own cloud account. With a third-party model API, questions and retrieved passages are still sent to that provider.',
        },
        {
          title: 'How do you keep the assistant up to date?',
          description:
            'The index is set up to pick up edits, moves and deletions, and we test that it does. Each passage keeps its document date. Topic owners receive the questions that had no answer and the answers marked wrong, and fix the documents. The test set is re-run after changes to sources or instructions, so a fix in one place does not break another.',
        },
        {
          title: 'How much does an AI knowledge assistant cost?',
          description:
            'Cost depends on the number of sources, the state of their permissions and documents, the channel, hosting and data rules, and whether we configure a licensed assistant or build a custom one. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Licences and usage are paid by you.',
        },
        {
          title: 'How long does it take to build?',
          description:
            'It depends mostly on your sources and permissions. One team with a tidy SharePoint library is much quicker than several systems with years of one-off sharing. We test with accounts that have different access and launch with one team first. The timeline is agreed in your proposal.',
        },
        {
          title: 'How does RAG work in an internal knowledge assistant?',
          description:
            'Documents are split into passages and indexed with their dates, owners and access rules. When someone asks a question, the assistant searches only the passages that person may open, by meaning and by exact words, and the model writes a short answer from the best passages with links to them. If nothing fits, it says the answer is not documented.',
        },
        {
          title: 'Can different departments have different access?',
          description:
            'Yes. Access follows the permissions in your existing systems, so HR, finance or a project team see their own material and everyone else does not. Where teams, companies or clients must never mix, they get separate indexes rather than a shared index with a filter.',
        },
        {
          title: 'Can we host the system in our own infrastructure?',
          description:
            'Partly, and sometimes fully, depending on your rules. The search index, logs and connectors can run in your own cloud account, and a model can be hosted there too where its quality is good enough; which options we set up for you is agreed in the proposal. If you use a third-party model API, questions and retrieved passages are processed by that provider under its terms, so we agree each part with you before building.',
        },
        {
          title: 'What happens when two documents disagree?',
          description:
            'The assistant shows both, with their dates and owners, and flags the conflict to the topic owners rather than picking one silently. Older versions and copies are excluded or ranked below the current document where the source makes the current version clear.',
        },
        {
          title: 'Can it use internal databases and custom systems?',
          description:
            'Yes, with integration work. Documents in databases or custom systems can be indexed if their access rules can be mapped, and live lookups, such as leave balances or ticket status, can be added as separate connections with their own access checks.',
        },
        {
          title: 'What is the difference between a knowledge assistant and a chatbot?',
          description:
            'A knowledge assistant serves your own staff and searches internal documents with each person\'s permissions. A customer chatbot serves the public from approved public content, and often books or looks up orders. They share the same techniques, but the content, access rules and risks are different, so we design them separately.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Questions Your Team Asks Every Day',
      subheading:
        'Book a free automation audit. We collect the questions your teams ask, find where the answers live and how they are shared, then send back whether an assistant is worth it, which route fits, what to clean up first and a scoped proposal. If better documents or the assistant you already license would do the job, we will tell you. To help us prepare, mention in your message roughly how many people would use it, where your documents live, how staff sign in, such as Microsoft Entra ID or Google, and whether anything must stay in your own cloud. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
