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
// 30 Dec 2026: page shortened and proof added. The permission figures are real output of public/downloads/permission-search-test.mjs.txt
// (if it changes, run it again and update them here and in the FAQ). "At a glance", use cases, testing, freshness, deployment, phase
// gates, "Not a fit" and related links were merged into other sections. Sources re-read 30 Dec 2026 and linked where used. Removed:
// the Stanford 17% figure (page now refuses access), Copilot Studio credits, Glean, Restricted Content Discovery and Slack plan detail.
import { ServiceContent } from '../type';
import { COMPANY_FACTS } from '@/lib/company-facts';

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
  lastReviewed: '2026-12-30',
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

    // ========== WHAT IT IS ==========
    {
      type: 'text',
      eyebrow: 'What it is',
      tone: 'ink',
      heading: 'What AI Knowledge Assistant Development Includes',
      content: [
        'A knowledge assistant is search you can talk to. Someone asks "can I book business class to Singapore?" and gets a short answer with a link to the policy it came from. The method is called RAG (retrieval-augmented generation): find the right passages first, then answer only from them. Most of the work is not the AI. It is these six parts:',
        '• **Sources:** which libraries and folders count, and which stay out, such as drafts and archives.\n• **Permissions:** your existing access rules, applied to every search.\n• **Indexing:** documents split into passages, each with its title, date and owner.\n• **Answers:** short, with links, and "not documented" when nothing fits.\n• **Channel:** Slack, Microsoft Teams or a web page with your company sign-in.\n• **Ownership:** a named person for each topic, and a regular review.',
        'It is one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. For customers rather than staff, see [AI chatbot development](/services/ai-chatbots) and [customer support automation](/solutions/customer-support-automation). For phone calls, see [AI voice agents](/services/ai-voice-agents).',
      ],
      figure: fig(
        'assistant-anatomy',
        'How a permission-aware knowledge assistant answers: approved sources such as SharePoint, Google Drive and Confluence are indexed with titles, dates and owners; a staff member asks in Slack or Teams; the assistant checks what that person is allowed to open, searches only those passages, answers with links to the sources, says "not documented" and names the topic owner when nothing fits, and logs questions for review.',
        1117,
        'Permissions are checked before the search, not after the answer.'
      ),
    },

    // ========== PERMISSION TEST ==========
    // Real output of public/downloads/permission-search-test.mjs.txt (30 Dec 2026, Node 24, all-MiniLM-L6-v2). Everyday questions / restricted
    // ones: none 14/16, hide links 14/16, by file 10/15, remove after 0/0, by passage 0/0. Right open passage supplied 32 of 32 every way.
    {
      type: 'grid',
      eyebrow: 'Our own test',
      tone: 'paper',
      heading: 'Can an AI Assistant Leak Restricted Documents? We Tested Five Set-Ups',
      subheading:
        'An ordinary employee of a made-up company asked 48 questions. The documents held 48 passages: 32 open to all staff, and 16 for HR, finance or managers only. We counted how often restricted text reached the AI model.',
      columns: ['How permissions were applied', 'Restricted text reached the AI', 'What it means for you'],
      items: [
        {
          title: 'No check',
          columns: [
            '**30 of 48 questions**',
            'Even 14 of 32 everyday questions, such as "how many interviews are there", pulled in restricted text',
          ],
        },
        {
          title: 'Links hidden in the answer',
          columns: [
            '**30 of 48**',
            'No protection. The AI has already read the text',
          ],
        },
        {
          title: 'Checked by file',
          columns: [
            '**25 of 48**',
            'A file open to everyone can hold a confidential paragraph. Split such files',
          ],
        },
        {
          title: 'Restricted text removed after the search',
          columns: [
            '**0 of 48**',
            'Worked here. Three questions were left with nothing to read, all about restricted matters',
          ],
        },
        {
          title: 'Checked by passage, before the search',
          columns: [
            '**0 of 48**',
            'The set-up we use. All 32 everyday questions still found the right passage',
          ],
        },
        {
          title: 'Run it yourself',
          columns: [
            'We wrote the documents and questions, and used one small open search model. It tests what the AI is given to read, not its replies',
            '[Download the test](/downloads/permission-search-test.mjs.txt) (a short script; needs Node)',
          ],
        },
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

    // ========== PERMISSIONS ==========
    {
      type: 'text',
      eyebrow: 'Permissions',
      tone: 'ink',
      heading: 'Who Can See What: Permission-Aware Search',
      content: [
        'A knowledge assistant should never use a passage the person could not open themselves. The security group OWASP says to [check access before the search](https://genai.owasp.org/llm2026/llm022026-sensitive-information-disclosure/), because filtering afterwards "cannot undo a chunk already supplied to the model". It also says to [control access by passage](https://genai.owasp.org/llm2026/llm092026-vector-and-embedding-weaknesses/), not only by file.',
        'Permissions only help if your sharing is right. A spreadsheet shared with everyone years ago was hard to find. An assistant finds it in seconds. So we:',
        '• **Review sharing first.** You see what is open to everyone, and decide what to fix before anything is indexed.\n• **Leave whole areas out,** such as HR cases, legal matters and board papers.\n• **Time the delay.** Removed access is not instant: Microsoft says its own search service [does not provide immediate revocation](https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview). We measure it and agree a limit.\n• **Return nothing if the check fails,** instead of everything.\n• **Test with real accounts** that have different access, including people who have just lost it.',
        'Our [AI governance framework](/blog/ai-governance-framework-growing-businesses) covers the wider rules.',
      ],
    },

    // ========== HOW IT WORKS ==========
    {
      type: 'text',
      eyebrow: 'Accuracy',
      tone: 'paper',
      heading: 'How We Keep Answers Accurate and Current',
      content: [
        'Answering from your documents reduces made-up answers but does not remove them. Microsoft says of its own Copilot that responses [are not guaranteed to be 100% factual](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy). So we design for checking:',
        '• **Sources on every answer,** so people can check before they act.\n• **Search by meaning and by exact words,** because policy numbers and names need an exact match.\n• **Current versions only.** Every passage keeps its date. If two documents disagree, the assistant shows both and tells the owners.\n• **Edits and deletions picked up,** and tested with a deleted file.\n• **A test set of real questions,** including some your documents do not answer. It must pass before launch and after every change.',
        'Our guides explain [RAG evaluation](/blog/rag-evaluation) and [how to prepare documents for an AI knowledge base](/blog/prepare-documents-for-ai-knowledge-base).',
      ],
    },

    // ========== WHICH ROUTE ==========
    {
      type: 'grid',
      eyebrow: 'Which route',
      tone: 'secondary',
      heading: 'Copilot, a Knowledge Platform or a Custom Assistant?',
      subheading:
        'You may already pay for an assistant that can search your documents. We recommend the simplest route that passes your test questions. Prices were checked on 30 December 2026.',
      columns: ['Route', 'Good fit when', 'Watch out for'],
      items: [
        {
          title: 'Microsoft 365 Copilot',
          columns: [
            'Your documents live in SharePoint and Teams. It lists at [$30 per user a month](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/enterprise) for enterprise, and [$21 for business](https://www.microsoft.com/en-us/microsoft-365-copilot/pricing), currently discounted to $18, both paid yearly',
            'It can use whatever each person can view, so files shared too widely show up fast',
          ],
        },
        {
          title: 'Google Workspace with Gemini',
          columns: [
            'Your documents live in Google Drive. Check which [Workspace plan](https://workspace.google.com/pricing) includes the features you need',
            'Documents held outside Google need another route',
          ],
        },
        {
          title: 'AI in your wiki or chat tool',
          columns: [
            'Most knowledge sits in one tool, such as Notion, whose Business plan is [$20 per seat a month](https://www.notion.com/pricing), Confluence or Slack',
            'Answers come mainly from that tool. Check what it can reach elsewhere',
          ],
        },
        {
          title: 'Custom assistant',
          columns: [
            'Your documents span several systems, or the search index and logs must sit in your own cloud account',
            'You pay for the build and usage, and someone must own the review. If a tool you license passes your test set, use it',
          ],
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
        'This is an illustration, not a client case. Lease procedures, contractor lists and HR policies live in SharePoint. The same five questions reach the operations manager on Teams every day.',
        '• **Scope.** The assistant covers procedures, contractors and the staff handbook. Legal advice and anything about named employees stay out.\n• **Permissions.** Office staff see their own region\'s contractors. HR policies are open to everyone.\n• **Ask.** "What notice do we give before entering a tenanted flat for a repair?" It answers from the procedure and links to the step.\n• **Not documented.** If the procedures do not cover it, it says so and names the person who owns the topic.\n• **Review.** Each month the owners see unanswered questions and fix the documents.',
        'Similar patterns apply in [real estate](/industries/ai-automation-for-real-estate) and [finance and accounting](/industries/ai-automation-for-finance-accounting).',
      ],
    },

    // ========== FIVE QUESTIONS ==========
    {
      type: 'text',
      eyebrow: 'Are you ready?',
      tone: 'paper',
      heading: 'Is Your Company Ready for an AI Knowledge Assistant? Five Questions',
      content: [
        'An assistant on top of outdated or over-shared documents repeats their problems, quickly and confidently. We ask these questions in the audit, in this order.',
        'We are not the right fit if you want an assistant that ignores permissions, or one that watches what individual staff ask. It can find your guidance, but legal, medical and financial decisions stay with qualified people.',
        'It answers from documents, not live records. "What is our leave policy?" is a document question. "How many days do I have left?" needs a [connection to company data](/blog/ai-assistant-connected-to-company-data). To take actions, see [AI agent development](/services/ai-agent-development), [AI agents vs AI assistants](/blog/ai-agents-vs-ai-assistants), [agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [AI agents for business](/products/ai-agents-platforms). To pull data out of invoices or contracts, see [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing).',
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
        'Two things matter most. Before building, we collect the real questions people ask colleagues and check the sharing on every source. And before launch, the assistant must pass its tests with accounts that have different access. Then it starts with one team.',
        'You receive the working assistant, its instructions, the test set with results, a list of documents to fix and an admin guide. You own what we build for you. For connecting other systems, see [data and integration services](/services/data-and-integration) and [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an AI knowledge assistant project with the gate after each: discovery (real questions collected, sources and sharing checked), strategy and design (you approve scope, sources, permissions and topic owners), development (sources indexed with permissions, test set written), testing with accounts that have different access (owners sign off), launch with one team (named owner, feedback on) and monitoring of unanswered questions, disputed answers and stale documents.',
        1127
      ),
    },

    // ========== RISK & COMPLIANCE ==========
    {
      type: 'text',
      eyebrow: 'Security & privacy',
      tone: 'ink',
      heading: 'Security, Privacy and Where Your Data Goes',
      content: [
        'An internal assistant reads more of your company than any one employee does. We settle these points with you before building:',
        '• **Where it runs.** Documents stay where they are. The search index and logs can sit in your own cloud account.\n• **What leaves.** With an outside AI model, each question and the passages found go to that provider.\n• **Model training.** [OpenAI](https://developers.openai.com/api/docs/guides/your-data) does not train on API data unless you opt in, [Anthropic](https://www.anthropic.com/legal/commercial-terms) may not train on customer content, and [Microsoft](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) does not train its foundation models on Copilot prompts.\n• **Hidden instructions.** Someone could plant commands for the AI [inside a document](https://genai.owasp.org/llmrisk/llm01-prompt-injection/). Ours only reads and answers unless you agree otherwise, and we test with planted files.\n• **Personal data.** Under GDPR, requests to see or delete data cover the assistant and its logs too. We agree how long logs are kept, and who can read them.',
        'This is a summary, not legal advice.',
      ],
    },

    // ========== AFTER LAUNCH ==========
    {
      type: 'text',
      eyebrow: 'After launch',
      tone: 'paper',
      heading: 'After Launch: Common Knowledge Assistant Mistakes and What to Watch',
      content: [
        'Documents change every week. Watch these measures, because each one points to a fix:',
        '• **Questions with no answer:** your list of documents to write.\n• **Answers marked wrong:** each traces to a missing, old or confusing document.\n• **Old sources:** answers that quote documents past their review date.\n• **Failed updates:** files that could not be read, or access changes that did not arrive.\n• **Use by team:** low use usually means missing sources or the wrong channel.',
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
      tone: 'secondary',
      heading: 'What an AI Knowledge Assistant Costs, and Ways to Start',
      content: [
        'We do not publish fixed prices, because a handbook assistant for one team and one across several systems are very different projects. You pay platform and AI usage directly to each provider. What moves the cost:',
        '• **Number of sources.** Each needs a connection, access rules and tests.\n• **State of your sharing.** Years of one-off links need cleaning first.\n• **State of your documents.** Duplicates and old versions need sorting.\n• **Hosting.** Running in your own cloud account adds set-up.\n• **Licensed or custom.** Setting up a tool you already have costs less, but limits what it can do.',
        'Every engagement starts with the [free automation audit](/free-automation-audit).',
        'After that, you can choose:',
        '• **One-team pilot:** one set of sources, tested with real questions and access checks.\n• **Copilot or platform set-up:** sharing clean-up and a test set for a tool you already license.\n• **Custom assistant:** several sources, in Slack, Teams or a web page.\n• **Advice only:** scope, platform choice and a test set for your own team. See [AI strategy and advisory](/services/ai-strategy-advisory).',
      ],
    },

    // ========== COMPARISON ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Licensed Copilot Alone, an In-House Build or Working With Clickmasters',
      subheading:
        'Three common routes to a working knowledge assistant, compared on the points buyers ask about most.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Switch on a licensed assistant',
          columns: [
            'Quick, and it follows your existing permissions',
            'Answers are only as good as the documents and sharing underneath',
          ],
        },
        {
          title: 'Build it with your own developers',
          columns: [
            'Full control, and the knowledge stays in-house',
            'Permissions, testing and review take longer than the first demo suggests',
          ],
        },
        {
          title: 'Clickmasters',
          columns: [
            `Sources, permissions, testing and owners set up together, in accounts you own. Founded in ${COMPANY_FACTS.foundingYear} and led by [${COMPANY_FACTS.founder.name}, ${COMPANY_FACTS.founder.jobTitle}](${COMPANY_FACTS.founder.profilePath}), with ${COMPANY_FACTS.projectsDeliveredText} across all company services, not only knowledge assistants`,
            'Costs more up front than switching on a licence. Needs time from the people who own your documents',
          ],
        },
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
          title: 'Which document sources can it use?',
          description:
            'Common sources are SharePoint and OneDrive, Google Drive, Confluence, Notion, help desk articles and PDFs on a file share. Each source needs a connector that also reads its permissions: some are ready-made, while internal databases and custom systems need integration work. We check each one in the audit, and leave out drafts, archives and personal folders unless you decide otherwise.',
        },
        {
          title: 'Can people see documents they are not allowed to open?',
          description:
            'They should not, but it depends on where permissions are checked. In our own small test, hiding links in the answer protected nothing: restricted text still reached the AI on 30 of 48 questions. Checking each passage before the search cut that to zero. We build it that way, review files shared too widely before indexing, and test with restricted accounts. Removed access takes effect after the next update, not instantly.',
        },
        {
          title: 'Should we just use Microsoft 365 Copilot or Gemini?',
          description:
            'Often, yes, if you already license it and your documents live in that suite. Microsoft 365 Copilot lists at $30 per user a month for enterprise and $21 for Copilot Business (December 2026). It inherits your permissions and needs no custom build. It still needs tidy sharing, current documents and a test set to give good answers. A custom assistant makes sense when sources span several systems or need rules a licensed tool cannot apply.',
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
          title: 'Can we host the system in our own infrastructure?',
          description:
            'Partly, and sometimes fully, depending on your rules. The search index, logs and connectors can run in your own cloud account, and a model can be hosted there too where its quality is good enough; which options we set up for you is agreed in the proposal. If you use a third-party model API, questions and retrieved passages are processed by that provider under its terms, so we agree each part with you before building.',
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
