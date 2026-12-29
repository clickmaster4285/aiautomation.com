// content/blog/ai-governance-framework-growing-businesses.ts
// Research, keyword ownership and sources: AI_GOVERNANCE_BLOG_SEO_AUDIT.md (repo root, 15 Dec 2026).
// Primary keyword: "AI governance framework" (with "AI governance for businesses", "AI risk management",
// "AI usage policy", "human oversight in AI", "AI data security", "AI compliance framework").
// Supports three services: /services/ai-strategy-advisory (ownership and rules) -> /services/custom-ai-development
// (technical controls) -> /services/ai-knowledge-assistants (retrieval limited to the user's own access).
// Keyword boundaries (owned elsewhere, anchor text or body only, never in title, H1, H2s or keywords):
//   "AI governance for small business" and "AI use policy" (/services/ai-strategy-advisory), "AI governance for
//   automation" and "shadow AI governance" (/products/general-ai-automation/enterprise-ai-automation-solutions),
//   "enterprise AI governance" (left out: wrong audience), "AI implementation roadmap" (/blog/ai-implementation-roadmap),
//   "AI readiness assessment" (/blog/ai-readiness-assessment-checklist), "RAG permission testing" (/blog/rag-evaluation).
// Do not repeat: the roadmap post's NIST function-to-stage table, its suggest/act trust ladder, its OWASP LLM01 and
// LLM06 quotes or NIST MANAGE 2.4 quote; the strategy service's framework list (NIST, ISO 42001, EU Art. 4, GDPR Art. 35,
// NYC, Colorado) or its five-item governance list; the readiness post's governance questions 21 to 25.
// Legal content is limited to what was checked on official pages on 15 Dec 2026: NIST AI RMF (voluntary, no certification
// programme found, draft update of 9 Dec 2026), OECD AI Principles (2019, updated May 2024), the European Commission's
// AI Act page (risk-based rules for developers and deployers, AI Omnibus in force 27 July 2026, employment and other
// high-risk areas from 2 December 2027), NYC Local Law 144. Colorado, ISO 42001 and Australian guidance could not be
// fetched and are not used. Not legal advice; the article says so.
// The register rows are illustrative. Rules: no Clickmasters prices, statistics, clients or results. No links in FAQs.
import type { BlogArticle } from './types';

const IMG = '/images/blog/ai-governance-framework-growing-businesses';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const aiGovernanceFramework: BlogArticle = {
  slug: 'ai-governance-framework-growing-businesses',
  title: 'AI Governance Framework for Growing Firms | Clickmasters',
  metaDescription:
    'A practical AI governance framework for growing businesses: an AI register, risk tiers, usage rules, human oversight, access limits and vendor checks.',
  keywords:
    'ai governance framework, ai governance for businesses, ai risk management, ai usage policy, human oversight in ai, ai data security, ai compliance framework',
  h1: 'AI Governance Framework: Policies, Risk Controls and Human Oversight',
  excerpt:
    'How a growing business can use AI across its teams without losing control of its data, decisions or customer trust: a register, three risk tiers, usage rules, oversight by department, access limits, vendor evidence and a 30-day starting plan.',
  ogImage: `${IMG}/og.webp`,
  category: 'AI Strategy',
  datePublished: '2026-12-15',
  dateModified: '2026-12-15',
  readMinutes: 13,
  intro: [
    'AI is probably already in your business in more places than anyone has listed: the chat assistant staff use for drafts, the writing feature that arrived in your CRM with the last update, the meeting summaries in your video tool, perhaps an assistant someone built on the shared drive. Each one reads some of your data and shapes some of your decisions.',
    'An AI governance framework is how a business keeps control of that. In practice it is seven things: a register of every AI use, a risk tier for each, a short set of usage rules, defined human oversight, access limits, evidence from vendors and a review cycle. This guide sets out each part for businesses of roughly 10 to 500 people that use AI built by others more than they build their own. It is general information, not legal advice.',
  ],
  keyTakeaways: [
    'Governance applies to **AI you buy and AI built into software you already use**, not only to AI you build.',
    'Start with a **register**: every AI use, its owner, the data it touches and its risk tier.',
    'Use **three risk tiers** so review effort matches the harm a mistake could do. A tier routes work; it does not make a use safe.',
    'An AI assistant should **never see more than the person using it** can open.',
    'Judge vendors on **evidence you can read**, such as contracts and audit reports, not on marketing claims.',
  ],
  sections: [
    {
      heading: 'What an AI governance framework covers',
      blocks: [
        {
          type: 'p',
          text: 'AI governance is the set of decisions, roles and records that control how a business uses AI: which uses are allowed, who owns each one, what data it may touch, who checks its output and when it is reviewed or switched off. A framework is the written version of those decisions, kept short enough that people follow it.',
        },
        {
          type: 'p',
          text: 'It matters even if you never build a model. When an AI feature drafts a customer reply, summarizes a contract or ranks job applicants, your business is responsible for the result, whoever supplied the software. The vendor controls the model; you control what goes in, who relies on what comes out and what happens when it is wrong.',
        },
        {
          type: 'p',
          text: 'Three terms get used interchangeably and should not be. Keeping them apart tells you who does what:',
        },
        {
          type: 'table',
          caption: 'AI governance, AI security and AI compliance',
          head: ['', 'The question it answers', 'Usually led by', 'Example'],
          rows: [
            ['**Governance**', 'Should we use AI for this, who owns it and how is it checked?', 'Leadership and process owners', 'Deciding that AI may draft refund replies but a person sends any refund over a set amount'],
            ['**Security**', 'Can the AI or its data be reached, leaked or misused?', 'IT or a security provider', 'Single sign-on, least-privilege access, protected API keys, logging'],
            ['**Compliance**', 'Which laws, contracts and standards apply, and can we show we meet them?', 'Owner, with legal or compliance advice', 'A bias audit before an automated hiring tool is used where a law requires one'],
          ],
        },
        {
          type: 'p',
          text: 'Governance decides; security and compliance are two of the inputs. A business can be secure and still let AI make decisions nobody approved, which is a governance gap, not a security one.',
        },
        {
          type: 'figure',
          src: `${IMG}/framework-1920.webp`,
          srcSet: srcSet('framework'),
          alt: 'The seven parts of an AI governance framework: inventory, classify, rules, oversight, access, vendors and monitor, each with the record it produces, and three risk tiers with the approval each needs.',
          width: 1920,
          height: 2556,
        },
      ],
      subsections: [
        {
          heading: 'Voluntary frameworks and binding rules',
          blocks: [
            {
              type: 'p',
              text: 'Most published frameworks are guidance. The [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework) describes itself as "a set of guidelines for voluntary use", and its pages describe no certification against it. On 9 December 2026 NIST released a draft update for public comment until 8 February 2027, so check that page for the current version. The [OECD AI Principles](https://oecd.ai/en/ai-principles), adopted in 2019 and updated in May 2024, set shared values such as transparency, robustness and accountability. Neither makes a business compliant with any law.',
            },
            {
              type: 'p',
              text: 'Laws are different, and which ones apply depends on where you operate, your sector, whether you build or only use the AI, and what you use it for. Two examples: the [EU AI Act](https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai) sets risk-based rules for both developers and deployers, and the European Commission says rules for high-risk areas including employment apply from 2 December 2027. In New York City, [Local Law 144](https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page) bars employers from using an automated employment decision tool unless it has had a bias audit within one year and candidates have been given notice. Treat a framework as the way you organize the work, and take legal advice on what the law requires of you.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Step 1: Build a register of every AI use',
      blocks: [
        {
          type: 'p',
          text: 'You cannot govern what you have not listed. NIST’s framework asks that "mechanisms are in place to inventory AI systems", and for a growing business that means a spreadsheet with one row per use, not per product: the same assistant used to draft marketing copy and to summarize HR cases is two rows with different risks. Look in five places:',
        },
        {
          type: 'list',
          items: [
            '**Approved tools:** the AI products the business pays for, from chat assistants to transcription.',
            '**AI inside existing software:** features in your CRM, help desk, accounting, email and office suite. Check each admin console and recent release notes, because these features are often switched on by default.',
            '**Tools staff chose themselves:** ask every team what they use, with a promise that the answer leads to approval, not blame. Browser extensions and personal accounts are the usual gaps.',
            '**Internal assistants and agents:** anything built in-house or by a supplier that reads your documents or takes actions in your systems.',
            '**Automated decisions:** rules or models that approve, reject, rank, price or route without a person, even if nobody calls them AI.',
          ],
        },
        {
          type: 'table',
          caption: 'AI register template, with illustrative rows',
          head: ['Field', 'Help desk reply drafts', 'Policy assistant on the shared drive', 'Applicant screening feature'],
          rows: [
            ['Tool and plan', 'Help desk’s built-in AI, business plan', 'Assistant built on company documents', 'Recruiting software’s ranking feature'],
            ['Purpose', 'Draft replies to order questions', 'Answer staff questions from policies', 'Rank applicants for interview'],
            ['Owner', 'Support lead', 'Operations manager', 'HR manager'],
            ['Data accessed', 'Ticket text, order history', 'HR and operations policies', 'CVs, application answers'],
            ['Risk tier', 'Medium', 'Medium', 'High'],
            ['Review requirement', 'Agent reads every draft before sending', 'Answers cite sources; monthly sample', 'A person decides; legal check first'],
            ['Status and next review', 'Live; review in 6 months', 'Pilot; review at go-live', 'On hold pending legal advice'],
          ],
        },
        {
          type: 'p',
          text: 'Add columns for vendor, users, date approved and known incidents when you need them. The point of the register is that every row has a named owner who can answer for it.',
        },
      ],
    },
    {
      heading: 'Step 2: Classify AI risk proportionately',
      blocks: [
        {
          type: 'p',
          text: 'Treating every use as high risk buries people in reviews; treating every use as low risk lets the dangerous ones through. AI risk management for a growing business starts by asking what could go wrong for each row, and how badly. These are the risks that come up most:',
        },
        {
          type: 'table',
          caption: 'Common AI risks and a first control for each',
          head: ['Risk', 'What it looks like', 'First control'],
          rows: [
            ['Data exposure', 'Client details pasted into a personal AI account', 'Business accounts only; data rules in the policy'],
            ['Inaccurate output', 'A confident answer that is wrong or invented', 'Review before use; answers that cite sources'],
            ['Bias and unfair outcomes', 'A screening tool that disadvantages a group', 'A person decides; test outcomes by group'],
            ['Prompt injection', 'Hidden text in an email tells the AI to do something else', 'Treat incoming content as untrusted; limit what the AI can do'],
            ['Unauthorized access', 'An assistant shows a file the user could not open', 'Access no wider than the user (Step 5)'],
            ['Vendor risk', 'Terms change, or data is kept or used for training', 'Contract review and evidence (Step 6)'],
            ['Excessive automation', 'An agent sends, pays or deletes without approval', 'Approval steps; narrow permissions'],
            ['No audit trail', 'Nobody can say what the AI did or why', 'Logging; the register; an override log'],
          ],
        },
        {
          type: 'p',
          text: 'The [OWASP Top 10 for LLM applications](https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/) describes the technical versions of several of these, including sensitive information disclosure and [excessive agency](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/), which it traces to excessive functionality, permissions or autonomy. Then give each use one of three tiers:',
        },
        {
          type: 'table',
          caption: 'Three AI risk tiers and the review each needs',
          head: ['Tier', 'Typical uses', 'Who approves', 'Review before use', 'Re-review'],
          rows: [
            ['**Low**', 'Drafting internal notes, summarizing public material, brainstorming', 'The owner', 'The user checks before relying on it', 'Yearly, or when the tool changes'],
            ['**Medium**', 'Customer replies, internal knowledge answers, document extraction into business systems', 'Owner and their manager', 'A person reviews before it leaves the business or reaches a record', 'Every six months, and after incidents'],
            ['**High**', 'Anything affecting hiring, pay, credit, health, legal position or large payments; agents that act without approval', 'A senior leader, with legal advice where laws apply', 'A person makes the decision; AI only prepares', 'Quarterly, and before any change'],
          ],
        },
        {
          type: 'p',
          text: 'A tier is a routing decision, not a safety guarantee. It tells you how much checking a use gets; it does not prove the checking works. Promote a use to a higher tier when it starts touching new data, new people or new actions. For agents that act in your systems, run the checks in our [AI agent evaluation checklist](/blog/ai-agent-evaluation-checklist) before approving them. The [permissions and approval points we set for AI agents](/services/ai-agent-development) show what those limits look like in practice.',
        },
      ],
    },
    {
      heading: 'Step 3: Write an AI usage policy people will follow',
      blocks: [
        {
          type: 'p',
          text: 'An AI usage policy turns the register and tiers into rules staff can apply in the moment. One or two pages is enough if each rule is specific. It should answer seven questions:',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**What may go in?** Public information can go into approved tools. Confidential business information only into approved business accounts. Name the categories that never go in, such as payment card numbers or health details.',
            '**Customer and employee data?** Only in tools approved for that data, and only the fields the task needs.',
            '**Which tools and accounts?** Name the approved tools and require business accounts, so the business controls settings, retention and access when someone leaves.',
            '**Who checks the output?** The person who uses AI output owns it. Facts, figures, names and quotes are verified before use.',
            '**What may go out?** Say when AI-assisted material sent to customers needs a second reader, and whether you disclose AI use.',
            '**What is each employee responsible for?** Following the rules, asking before trying a new tool and completing the training.',
            '**How are mistakes reported?** One named contact, a no-blame first report and a target time to respond.',
          ],
        },
        {
          type: 'p',
          text: 'Writing the policy, register and training around how your teams really work is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. Whoever writes it, test it on three real tasks before publishing: if staff cannot tell from the policy whether a task is allowed, rewrite the rule.',
        },
      ],
    },
    {
      heading: 'Step 4: Define human oversight in AI decisions',
      blocks: [
        {
          type: 'p',
          text: 'Human oversight in AI only works when it is specific: which output, which person, what they check and what they do when the answer is wrong. "A human reviews it" without those details tends to become a quick glance. Sort outputs into three groups:',
        },
        {
          type: 'list',
          items: [
            '**Accepted automatically:** low-impact, easy to reverse and checked by a rule, such as tagging tickets by topic.',
            '**Reviewed before use:** a person approves before the output reaches a customer, a record or a payment.',
            '**Decided by a person:** AI may prepare information, but an accountable person makes the call and can explain it.',
          ],
        },
        {
          type: 'table',
          caption: 'Human oversight by department: examples',
          head: ['Department', 'Accepted automatically', 'Reviewed before use', 'A person decides'],
          rows: [
            ['Customer support', 'Ticket tags and routing', 'Reply drafts; refunds under a set amount', 'Refunds above the limit, complaints, account closures'],
            ['Finance', 'Matching a bill to an existing supplier', 'Extracted invoice fields before posting', 'Payments, new or changed bank details, write-offs'],
            ['HR', 'Scheduling and reminders', 'Job ad and policy drafts', 'Hiring, pay, performance and dismissal decisions'],
            ['Operations', 'Summaries of internal reports', 'Supplier emails, schedule changes', 'Safety matters, contract terms, anything hard to undo'],
          ],
        },
        {
          type: 'p',
          text: 'Set thresholds in terms people can apply: an amount, a customer type, a confidence level the vendor provides, or a missing field. For extracted data, measure the error rate on your own documents before you set the threshold; our guide to [document extraction accuracy](/blog/document-extraction-accuracy) shows how.',
        },
      ],
      subsections: [
        {
          heading: 'Record overrides and exceptions',
          blocks: [
            {
              type: 'p',
              text: 'Every time a reviewer changes or rejects an AI output, log what changed and why. The log shows where the AI is weak and proves review is happening. Exceptions to the policy, such as a team trialing an unapproved tool, need a named approver, an end date and a compensating control, such as no client data during the trial. An exception with no end date becomes the policy.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Step 5: Limit AI data and system access',
      blocks: [
        {
          type: 'p',
          text: 'Most AI data security comes down to one rule: an AI assistant should not have broader access than the employee using it. If it does, any staff member can ask it for what they could never open themselves. Microsoft states the principle for its own assistant: it "only surfaces organizational data to which individual users have at least view permissions" ([Microsoft Learn](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)). That protects you only if the permissions underneath are right, so tidy shared drives before you connect them.',
        },
        {
          type: 'list',
          items: [
            '**Role-based access and least privilege:** each assistant, integration and agent gets only the systems and actions its task needs, through its own account, not a shared admin login.',
            '**Data minimization:** send the fields the task needs, not the whole record.',
            '**Retention and deletion:** decide how long prompts, outputs and logs are kept, and check the vendor’s settings match.',
            '**Credentials and secrets:** API keys live in a secrets store, are never pasted into prompts or code, and are rotated when people leave.',
            '**Logging and audit trails:** record who asked what, what the AI returned and what action followed, for as long as you may need to explain a decision.',
          ],
        },
        {
          type: 'p',
          text: 'Knowledge assistants need particular care, because they read across many documents at once. Each document’s permissions must travel with it into the search index, so a question from one team cannot surface another team’s files. Our [AI knowledge assistants](/services/ai-knowledge-assistants) are built with retrieval limited to what each user may open; whoever builds yours, test it with accounts for each access pattern, as our [RAG evaluation](/blog/rag-evaluation) guide sets out, and [check who can open each source](/blog/prepare-documents-for-ai-knowledge-base) before you connect it. Where you build your own tools, these controls belong in the design from the start; it is how we approach [custom AI development](/services/custom-ai-development).',
        },
      ],
    },
    {
      heading: 'Step 6: Evaluate AI vendors on evidence, not claims',
      blocks: [
        {
          type: 'p',
          text: 'NIST’s framework asks for policies that "address AI risks associated with third-party entities". In practice, separate what a vendor says from what you can verify. A security page is a claim; a signed contract term or an independent auditor’s report is evidence.',
        },
        {
          type: 'table',
          caption: 'AI vendor evaluation checklist',
          head: ['Check', 'Ask', 'Evidence to look for'],
          rows: [
            ['Data retention', 'How long are prompts, files and outputs kept?', 'Retention terms in the contract; admin settings you control'],
            ['Training use', 'Is our data used to train models?', 'A contract clause, not only an FAQ answer'],
            ['Access controls', 'Single sign-on, admin roles, user removal?', 'Settings you can test in a trial'],
            ['Encryption', 'In transit and at rest?', 'Security documentation; the audit report’s scope'],
            ['Data location', 'Where is data processed and stored?', 'Region options in the contract, where it matters to you'],
            ['Subprocessors', 'Which other companies handle our data?', 'A published list with change notifications'],
            ['Incident notice', 'How fast will you tell us about a breach?', 'A time commitment in the data processing agreement'],
            ['Audit evidence', 'Which independent audits cover this product?', 'The report itself: services covered, period, exceptions noted'],
            ['Export and deletion', 'Can we get our data out and have it deleted?', 'Export tools and a deletion commitment'],
            ['Continuity', 'What if the service or model changes or ends?', 'Notice periods, model change notices, an exit plan'],
          ],
        },
        {
          type: 'p',
          text: 'A SOC 2 report, for example, is an independent examination of controls relevant to security, availability, processing integrity, confidentiality or privacy. Ask for the report rather than the badge, and read which services it covers, which period it covers and any exceptions the auditor found. A report on a different product or an old period tells you little. After approval, [ongoing vendor monitoring](/blog/vendor-risk-monitoring-automation) tells you when that evidence is out of date.',
        },
      ],
    },
    {
      heading: 'Step 7: Monitor AI after launch, and retire it',
      blocks: [
        {
          type: 'p',
          text: 'Governance continues once a system is live. NIST’s framework calls for post-deployment monitoring plans that capture input from users and cover "appeal and override, decommissioning, incident response, recovery, and change management". For a growing business that means a short monthly routine:',
        },
        {
          type: 'list',
          items: [
            '**Output quality:** review a sample of outputs, including ones nobody complained about. For customer-facing assistants, re-run a fixed test set as in our [AI chatbot testing](/blog/ai-chatbot-testing) guide.',
            '**Errors and incidents:** log every wrong output that reached a customer or a record, and what was done.',
            '**Permissions:** remove leavers, check new data sources and confirm agents still have only what they need.',
            '**Vendor and model changes:** read release notes; re-test medium and high-tier uses after a model change.',
            '**Cost:** compare usage and spend with what the use was approved for.',
            '**User feedback:** a simple way for staff to flag bad answers.',
            '**Reassessment:** re-tier any use whose data, users or actions have changed.',
          ],
        },
        {
          type: 'p',
          text: 'Retirement is part of the framework too. NIST asks for processes for "decommissioning and phasing out AI systems safely". When a use is no longer worth its risk, switch it off, revoke its accounts and keys, export or delete its data under your retention rules and mark the register row retired, with the date and reason.',
        },
      ],
    },
    {
      heading: 'A 30-day plan to start your AI governance framework',
      blocks: [
        {
          type: 'p',
          text: 'This is a suggested starting plan for a business with no formal governance yet, not a compliance deadline. Larger or regulated businesses will need longer, and some steps may need legal input; organizations running automation across many departments may also need a central team, as our page on [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions) describes.',
        },
        {
          type: 'table',
          caption: 'Suggested 30-day starting plan',
          head: ['Week', 'Focus', 'Done when'],
          rows: [
            ['1', 'Inventory AI tools and assign owners', 'Every known use is a register row with an owner'],
            ['2', 'Classify use cases and define data rules', 'Each row has a tier; the data rules are drafted'],
            ['3', 'Introduce human review and technical safeguards', 'High-tier uses have a named decision-maker; access is checked and business accounts are in place'],
            ['4', 'Set up monitoring, documentation and review dates', 'Policy published, staff briefed, override log running, review dates in the calendar'],
          ],
        },
        {
          type: 'p',
          text: 'If AI projects are also being planned, governance sits alongside the delivery work; our [AI implementation roadmap](/blog/ai-implementation-roadmap) shows where it fits in each stage, and the [AI readiness assessment checklist](/blog/ai-readiness-assessment-checklist) scores whether a process is ready at all.',
        },
      ],
    },
    {
      heading: 'Common AI governance framework mistakes',
      blocks: [
        {
          type: 'list',
          items: [
            '**A policy nobody follows.** Long, vague or never trained on. Short rules tested on real tasks get followed.',
            '**Every use treated as equally risky.** Reviews pile up on note-taking while high-impact uses get the same light touch.',
            '**Ignoring AI already inside your software.** The CRM, help desk and office suite features are often the biggest uses.',
            '**Excessive permissions.** An assistant or agent that can open or change more than its users can.',
            '**Trusting vendor marketing.** A badge on a website is not a contract term or an audit report.',
            '**Human review with no owner.** If nobody is named, nobody is accountable when a reviewed output is wrong.',
            '**Governance as a one-time project.** Tools, models, staff and laws change; the register needs review dates.',
          ],
        },
        {
          type: 'callout',
          title: 'Talk it through with us',
          text: 'Book a [free automation audit](/free-automation-audit): a 30-minute call with no obligation. We map one workflow where your team uses or wants to use AI, give you a straight answer on the risks and controls that matter for it, and send a scoped proposal if there is a fit.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is an AI governance framework in simple terms?',
      answer:
        'It is a business’s written rules for using AI: a list of every AI use and its owner, how risky each use is, what data may go in, who checks the output, what vendors must show, and when each use is reviewed or switched off.',
    },
    {
      question: 'Is the NIST AI Risk Management Framework mandatory?',
      answer:
        'No. NIST describes it as guidelines for voluntary use. It is a useful structure, but following it does not by itself satisfy any law. Your legal obligations depend on where you operate, your sector and how you use AI.',
    },
    {
      question: 'Can a business be certified against the NIST AI RMF?',
      answer:
        'NIST describes the AI RMF as voluntary guidance and its framework pages describe no certification. Be wary of anyone selling a "NIST AI RMF certification". You can document how your practices map to it, which is useful evidence for customers and insurers.',
    },
    {
      question: 'Does a small business really need AI governance?',
      answer:
        'It needs a small version. If staff use AI with customer, employee or financial data, you need at least a register, approved tools, data rules and named reviewers. That can be a spreadsheet and a one-page policy.',
    },
    {
      question: 'What is the difference between an AI usage policy and an AI governance framework?',
      answer:
        'The usage policy is the part staff read: what they may and may not do. The framework is the whole system around it: the register, risk tiers, oversight, access rules, vendor checks and reviews that make the policy enforceable.',
    },
    {
      question: 'Do AI features inside software we already use count?',
      answer:
        'Yes. AI features in a CRM, help desk, office suite or accounting tool read your data and shape outputs just like a standalone tool. Add each one to the register and check its settings, because some are switched on by default.',
    },
    {
      question: 'Who should own AI governance in a growing business?',
      answer:
        'One senior person should own the framework, the policy and the register. Each AI use then needs its own owner, usually the person responsible for the process it supports, who answers for how it performs.',
    },
    {
      question: 'Does the EU AI Act apply to businesses outside the EU?',
      answer:
        'It can, depending on your role and how your AI systems are offered or used in the EU, and it sets duties for deployers as well as developers. If you sell into or operate in the EU, take legal advice on which obligations apply to you and when.',
    },
  ],
  related: [
    { href: '/services/ai-strategy-advisory', label: 'AI strategy and advisory' },
    { href: '/services/custom-ai-development', label: 'Custom AI development' },
    { href: '/services/ai-knowledge-assistants', label: 'AI knowledge assistants' },
    { href: '/blog/ai-implementation-roadmap', label: 'AI implementation roadmap' },
    { href: '/blog/rag-evaluation', label: 'RAG evaluation' },
    { href: '/blog/ai-readiness-assessment-checklist', label: 'AI readiness assessment checklist' },
  ],
  sources: [
    { label: 'NIST: AI Risk Management Framework (voluntary use; draft update released 9 December 2026)', url: 'https://www.nist.gov/itl/ai-risk-management-framework', checked: '2026-12-15' },
    { label: 'NIST AI 100-1: AI RMF 1.0 (GOVERN 1.6, GOVERN 1.7, GOVERN 6.1, MANAGE 4.1)', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', checked: '2026-12-15' },
    { label: 'OECD.AI: OECD AI Principles (adopted 2019, updated May 2024)', url: 'https://oecd.ai/en/ai-principles', checked: '2026-12-15' },
    { label: 'European Commission: AI Act regulatory framework (deployers, AI Omnibus, application dates)', url: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai', checked: '2026-12-15' },
    { label: 'NYC DCWP: Automated Employment Decision Tools (Local Law 144)', url: 'https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page', checked: '2026-12-15' },
    { label: 'OWASP: LLM02:2025 Sensitive Information Disclosure', url: 'https://genai.owasp.org/llmrisk/llm022025-sensitive-information-disclosure/', checked: '2026-12-15' },
    { label: 'OWASP: LLM06:2025 Excessive Agency', url: 'https://genai.owasp.org/llmrisk/llm062025-excessive-agency/', checked: '2026-12-15' },
    { label: 'Microsoft Learn: Data, privacy and security for Microsoft 365 Copilot', url: 'https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy', checked: '2026-12-15' },
    { label: 'AICPA: SOC suite of services (SOC 2 scope: security, availability, processing integrity, confidentiality, privacy)', url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2', checked: '2026-12-15' },
  ],
};
