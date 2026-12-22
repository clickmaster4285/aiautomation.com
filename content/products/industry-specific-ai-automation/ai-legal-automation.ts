// content/products/industry-specific-ai-automation/ai-legal-automation.ts
// Copy + SEO for /products/industry-specific-ai-automation/ai-legal-automation.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-legal-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: the software side of legal workflow automation for law firms (and in-house teams second): what the
//   practice management, intake, document and e-signature tools already do, how they connect (APIs, webhooks),
//   what we build between them, and one matter traced from enquiry to billing. The sector view and the full
//   ethics rules belong to /industries/ai-automation-for-law-firms; contract review and clause extraction belong
//   to /products/ai-document-data-intelligence/ai-contract-analysis. Link there instead of repeating their detail.
// - Automation does NOT give legal advice, decide whether to take a matter, clear conflicts, decide terms or scope,
//   calculate deadlines or docket, sign anything, do legal research, or move client money. Lawyers review all
//   legal output and make every legal decision; the person responsible for conflicts makes the conflicts call;
//   the billing partner approves every invoice.
// - Confidentiality phrasing (do not change): "We design with confidentiality in mind; your professional
//   obligations on client confidentiality and data handling are a shared responsibility that depends on your
//   specific setup and is confirmed for your project." No compliance or certification claims.
// - Practice management, document management, conflicts and e-signature systems connect only "where the system
//   offers an API or integration, confirmed during discovery". Vendors are named only with facts from their own
//   documentation; none is presented as a standard integration.
// - Vendor facts (Clio Manage API, webhooks and rate limits, Clio Grow, Clio Work, MyCase, PracticePanther,
//   Smokeball, Actionstep, LEAP, NetDocuments and iManage connectors, DocuSign, Acrobat Sign, Word template action,
//   Microsoft Copilot permissions, LawPay) and rules (Rule 1.18 / Opinion 510, Opinion 512, State Bar of California
//   guidance of 14 May 2026, SRA Code for Firms 6.3/6.5, SRA Transparency Rules, SRA Garfield.Law release, GDPR
//   Art. 28, FBI IC3 2025 report and PSA of 8 Oct 2024, Ayinde v Haringey) were opened on 9 December 2026 and are
//   listed in the package's 06 file and in content/products/sources.ts. Opinion 512 was read via the NCBE Bar
//   Examiner because americanbar.org could not be opened (re-check by hand). Re-check vendor rows before
//   1 March 2027. Not used because the primary page could not be opened: Clio Duo, Filevine API, ABA Model
//   Rules 1.5, 1.15 and 5.3 text, Florida Bar Opinion 24-1 text.
// - No statistics, prices, testimonials, client names or guarantees about Clickmasters. The worked example is
//   labelled as an illustration. Monitoring after launch: "scope and terms are agreed per project". The firm
//   owns automations, accounts and documentation and pays platform and AI usage costs directly.
//
// Keyword ownership: this page owns "legal workflow automation", "AI legal automation" and the matter-stage
// software terms in `aiLegalAutomationKeywords`. "AI automation for law firms" belongs to the industry page.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_LEGAL_AUTOMATION_PATH = '/products/industry-specific-ai-automation/ai-legal-automation';

export const aiLegalAutomationSeo: HubSeo = {
  name: 'AI Legal Automation',
  path: AI_LEGAL_AUTOMATION_PATH,
  title: 'Legal Workflow Automation for Law Firms | Clickmasters',
  description:
    'Legal workflow automation for law firms: intake, conflict check prep, engagement letters, matter opening and billing admin, with lawyers approving.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'Industry-Specific AI Automation', path: '/products/industry-specific-ai-automation' },
    { name: 'AI Legal Automation', path: AI_LEGAL_AUTOMATION_PATH },
  ],
};

export const aiLegalAutomationKeywords = [
  'legal workflow automation',
  'AI legal automation',
  'law firm automation',
  'law firm intake automation',
  'conflict check automation',
  'engagement letter automation',
  'matter onboarding automation',
  'legal document automation',
  'legal billing automation',
  'Clio automation',
  'practice management integration',
  'legal admin automation',
  'what law firm tasks can be automated',
  'can conflict checks be automated',
  'is it ethical for lawyers to use AI',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'industry-specific automation', href: '/products/industry-specific-ai-automation', section: 'What Is Legal Workflow Automation?' },
  { anchor: 'AI automation for law firms', href: '/industries/ai-automation-for-law-firms', section: 'What Is Legal Workflow Automation?' },
  { anchor: 'AI contract analysis', href: '/products/ai-document-data-intelligence/ai-contract-analysis', section: 'What Is Legal Workflow Automation?' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'Three Layers of Law Firm Software' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Layers of Law Firm Software' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Layers of Law Firm Software' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Layers of Law Firm Software' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Layers of Law Firm Software' },
  { anchor: 'CRM automation', href: '/solutions/crm-automation', section: 'What We Automate Across the Matter' },
  { anchor: 'appointment booking automation', href: '/solutions/appointment-booking-automation', section: 'What We Automate Across the Matter' },
  { anchor: 'AI chatbots', href: '/services/ai-chatbots', section: 'Where AI Helps and Where Lawyers Decide' },
  { anchor: 'AI voice agents', href: '/services/ai-voice-agents', section: 'Where AI Helps and Where Lawyers Decide' },
  { anchor: 'AI receptionist case study', href: '/case-studies/ai-receptionist-lead-response-automation', section: 'Where AI Helps and Where Lawyers Decide' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Where AI Helps and Where Lawyers Decide' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'Clio Automation and Other Practice Management Systems' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Clio Automation and Other Practice Management Systems' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'Engagement Letters and Document Assembly' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'Engagement Letters and Document Assembly' },
  { anchor: 'ethics rules for law firm automation in full', href: '/industries/ai-automation-for-law-firms', section: 'Rules That Change How Legal Automation Is Built' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Trust Money and Wire Fraud' },
  { anchor: 'AI CRM software', href: '/products/ai-sales-crm/ai-crm-software', section: 'Example: An Eight-Lawyer Firm on Clio' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'How a Legal Automation Project Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How a Legal Automation Project Runs' },
] as const;

export const aiLegalAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Legal Automation',
    heading: 'Legal Workflow Automation for Law Firms, With Lawyers in Charge',
    accentWords: 3,
    subheading:
      'Most firms already pay for practice management, a document system, e-signature and email. The admin that slips is what happens between them. Clickmasters builds legal workflow automation inside those accounts, so every enquiry is logged, every conflict search is prepared, every letter starts from your template, and lawyers approve each step that matters.',
    primaryCta: { text: 'Book a Free Legal Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-legal-automation/og.webp',
    imageAlt:
      'Legal workflow automation by Clickmasters: one matter moving from enquiry to intake, conflict check, engagement letter, matter opening, client updates and billing, with lawyer approval at each gate',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Enquiry and intake', 'Conflict check prep', 'Engagement letters', 'Matter opening', 'Document assembly', 'Client updates', 'Billing admin'],
  },

  intro: {
    eyebrow: 'What It Is',
    heading: 'What Is Legal Workflow Automation?',
    paragraphs: [
      'Legal workflow automation is the set of rules, workflows and AI assistants that move a matter from one admin step to the next without someone typing the same details again. It logs an enquiry, sends an intake form, lays out the names for a conflict search, drafts the engagement letter from your template, opens the matter once the letter is signed, and reminds fee earners about missing time. A person signs off every step that needs judgment.',
      'This page covers the software side for law firms, and for in-house legal teams where it applies: what your practice management and document tools already automate, how they connect, what we build between them, and one matter traced from first enquiry to the first bill. It is one of our pages on [industry-specific automation](/products/industry-specific-ai-automation). For the wider view of the sector and its ethics rules, see [AI automation for law firms](/industries/ai-automation-for-law-firms). Reviewing contract clauses is a separate job, covered on our page on [AI contract analysis](/products/ai-document-data-intelligence/ai-contract-analysis).',
      'We are an automation agency, not a legal software vendor. We do not sell a practice management system, and we do not replace the one you have. We build in your accounts, around the tools your lawyers and staff already know, and hand over the result with full documentation. AI legal automation, done this way, takes the admin off people. It does not take legal decisions away from them.',
    ],
    problems: [
      'Enquiries arrive by phone, web form, email and referral, and each one is logged a different way, or not at all.',
      'Intake forms ask for too much, too early, before anyone has checked for a conflict.',
      'Party names are typed into the conflicts search by hand, with spellings that differ from the file.',
      'Engagement letters are built from last year’s letter for another client, not from the current template.',
      'Matter opening means the same details typed into four systems, a day or two after the letter is signed.',
      'Time entries are chased at month-end, and pre-bills wait for someone to put them together.',
    ],
  },

  explainer: {
    eyebrow: 'Your Stack',
    heading: 'Three Layers of Law Firm Software, and Where the Gaps Are',
    paragraphs: [
      'Most firms run on three layers. The first is practice management: matters, contacts, calendars, time, billing and often trust accounting. Systems such as Clio, MyCase, PracticePanther, Smokeball, Actionstep and LEAP sit here, and many now include their own intake forms, task templates and AI features. The second layer is the work tools: a document management system, Microsoft Word and Outlook or Google Workspace, e-signature, payments and the phone.',
      'The third layer is the connections between them. That is where most of the admin lives, and where most of the delay comes from. An enquiry in the inbox does not create a lead. A signed engagement letter does not open the matter. A new matter does not create its folder in the document system. People carry the details across by hand. This connecting layer is what we build, with [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) and platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). If you are choosing between them, here is [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make). n8n can be self-hosted, which some firms prefer for tighter control of client data.',
      'So the first question in law firm automation is never which new app to buy. It is what each layer already does, what has been switched off or half set up, and which hand-offs between layers still depend on someone remembering. We set up what you already pay for first, then build only the connections the tools cannot make on their own.',
    ],
    points: [
      { title: 'Layer 1: Practice Management', description: 'Matters, contacts, calendars, time, billing and trust records, often with built-in intake and AI.' },
      { title: 'Layer 2: Work Tools', description: 'Document management, Word, email, e-signature, payments and phones, each holding part of the matter.' },
      { title: 'Layer 3: The Connections', description: 'Workflows that pass names, dates, documents and status between the first two layers.' },
      { title: 'Use What You Pay For', description: 'Built-in intake, templates and AI are set up first; we build only what they cannot do.' },
      { title: 'You Own the Result', description: 'Automations, accounts and documentation belong to your firm.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate Across the Matter',
    intro:
      'Each area is a building block, scoped per firm. Most firms start with enquiries and intake, because that is where good [CRM automation](/solutions/crm-automation) and [appointment booking automation](/solutions/appointment-booking-automation) pay off first. The rest follows the matter: conflicts, letters, opening, documents, updates and billing. This is legal admin automation. The legal work itself stays with your lawyers.',
    items: [
      { title: 'Enquiry Capture', description: 'Calls, forms and emails are logged once as leads, with the source recorded and a reply sent from approved wording.' },
      { title: 'Law Firm Intake Automation', description: 'Short intake forms that collect only what is needed to check conflicts, summarised for the lawyer who reviews them.' },
      { title: 'Conflict Check Preparation', description: 'Party and related names are laid out and searched in your system, and results go to the person who decides.' },
      { title: 'Engagement Letter Automation', description: 'Letters drafted from your current template and intake data, released only after conflicts clear and a lawyer approves.' },
      { title: 'Matter Onboarding Automation', description: 'On signature, the matter, folders, tasks and contacts are created in one pass, with nothing typed twice.' },
      { title: 'Legal Document Automation', description: 'First drafts of standard documents filled from matter data and your clause library, for lawyer review.' },
      { title: 'Client Updates', description: 'Milestone updates drafted from matter events and sent only after the responsible lawyer approves them.' },
      { title: 'Legal Billing Automation', description: 'Time entry reminders, pre-bill drafts and payment reminders on schedule, with every invoice approved by the billing partner.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Matter, From Enquiry to First Bill',
    intro:
      'This is how a single matter moves through connected legal workflow automation. The triggers, rules and approval points are mapped with your team and approved before anything is built.',
    steps: [
      { title: 'Enquiry', description: 'A call, form or email arrives. A lead is created or matched, the source is recorded, and a reply confirms receipt and says the firm has not yet agreed to act.' },
      { title: 'Intake', description: 'A short form collects the names and facts needed for a conflict search, and no more. AI summarises the answers for the reviewing lawyer.' },
      { title: 'Conflict Check', description: 'Names are laid out and searched in your conflicts or practice management system. The results go to the person responsible, who decides.' },
      { title: 'Engagement', description: 'Once conflicts clear and the lawyer decides to act, the letter is drafted from the right template. The lawyer edits, approves and sends it for e-signature.' },
      { title: 'Matter Opening', description: 'The signed letter triggers matter opening: the matter record, document folders, task list and contacts are created, and the team is told.' },
      { title: 'Work and Updates', description: 'Standard documents are drafted for review, and milestone updates are drafted from matter events for the lawyer to approve and send.' },
      { title: 'Time and Billing', description: 'Fee earners are reminded about missing time, pre-bills are drafted, and the billing partner approves each invoice before it goes out.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for Lawyers, Staff and Partners',
    intro: 'Routine admin moves into the background, so people spend their time on clients and legal work.',
    items: [
      { title: 'No Enquiry Goes Unlogged', description: 'Every enquiry is recorded with its source, whoever is busy when it arrives.' },
      { title: 'Conflicts Checked Before Anything Else', description: 'Letters and matter opening wait for the conflicts decision, so the order is always right.' },
      { title: 'One Entry per Matter', description: 'Details typed once at intake flow into every system that needs them.' },
      { title: 'Review, Not Rebuild', description: 'Lawyers check drafts made from current templates instead of starting from old files.' },
      { title: 'Billing on Schedule', description: 'Time is chased weekly, not at month-end, and pre-bills are ready for review.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Helps and Where Lawyers Decide',
    paragraphs: [
      'AI is useful in a law firm where it reads, sorts and drafts. It can summarise a long intake form, pull party names out of an email, sort a new enquiry by practice area, draft a client update from matter notes, or answer staff questions from your own procedures. [AI chatbots](/services/ai-chatbots) and [AI voice agents](/services/ai-voice-agents) can take enquiries out of hours and book consultations, as our [AI receptionist case study](/case-studies/ai-receptionist-lead-response-automation) shows for missed calls. [AI knowledge assistants](/services/ai-knowledge-assistants) can answer “how do we do this here?” from your precedents and procedures, with the source shown.',
      'Is it ethical for lawyers to use AI and automation? Bar regulators say it can be, with care. The duties stay with the lawyer: understanding the tool, protecting client information, checking what it produces and billing fairly. So the design keeps the lawyer at each gate. AI never gives legal advice in an intake chat, never decides whether to act, never clears a conflict, never signs, and never does legal research for a filing. In England and Wales, the High Court said in June 2025 that freely available generative AI tools “are not capable of conducting reliable legal research”. We keep AI out of that work entirely.',
    ],
    aiDoes: [
      'Logs each enquiry and sends an approved reply',
      'Summarises intake forms for the reviewing lawyer',
      'Lays out party names for the conflict search',
      'Drafts letters and documents from your templates',
      'Drafts client updates from matter events',
      'Chases missing time entries and drafts pre-bills',
    ],
    peopleDo: [
      'Decide whether to take each matter',
      'Make every conflicts decision',
      'Set scope, fees and terms, and sign letters',
      'Review every legal document and client message',
      'Approve every invoice and trust transfer',
    ],
  },

  spotlight: {
    eyebrow: 'Practice Management',
    heading: 'Clio Automation and Other Practice Management Systems',
    paragraphs: [
      'Practice management integration is where most legal workflow automation succeeds or fails, so we read the vendor’s own documentation before we plan anything. Take Clio as an example. Clio Manage has a public API that uses OAuth 2.0. Its webhooks let another system react when something changes: each webhook covers one model, such as matters, contacts, tasks, documents, calendar entries, bills or Clio Payments payments. Matters also have their own events for when a matter is opened, pended or closed. So a matter opening in Clio can create the document folders, the task list and the welcome email, without anyone re-typing.',
      'Clio automation has limits that shape the build. Every Clio webhook has an expiry date. It defaults to three days and can be set to at most 31 days, so a working setup must renew its webhooks before they lapse, and we build that renewal in and alert someone if it fails. The API also has a default limit of 50 requests per minute at peak hours, so bulk jobs are spread out and retried when Clio asks them to wait. Clio Grow, Clio’s intake and CRM product, has its own intake forms and follow-up for unsigned agreements, and Clio Work, its legal AI, follows the user permissions already set in Clio Manage. Where those built-in features do the job, we set them up rather than build around them.',
      'Other systems open up in different ways, and this is why every connection is confirmed during discovery. MyCase says its Open API is available only on its Advanced tier, with credentials issued by MyCase to an account admin. PracticePanther asks firms to request API access first, then uses OAuth 2. Smokeball publishes a REST API with access through a registration of interest. Actionstep and LEAP publish REST APIs. Where a system offers an API or integration, confirmed during discovery, we connect to it. Where it does not, the workflow stops at a clear task for a person instead of a fragile workaround. Our [data and integration](/services/data-and-integration) work and [AI integration services](/products/general-ai-automation/ai-integration-services) cover the custom connections in between.',
    ],
    points: [
      { title: 'Read the Docs First', description: 'Each connection is planned from the vendor’s own API documentation and your plan level.' },
      { title: 'Events, Not Polling', description: 'Webhooks start the next step when a matter, contact or document changes.' },
      { title: 'Renewal Built In', description: 'Expiring webhooks and access tokens are renewed, with alerts if renewal fails.' },
      { title: 'Firm-Held Access', description: 'API access is set up under the firm’s own accounts and documented at handover.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Intake and Conflicts',
      heading: 'Intake and Conflict Check Automation: Collect Less, Decide Nothing',
      accentWords: 3,
      paragraphs: [
        'Can conflict checks be automated? The search can be prepared and run. The decision cannot. Conflict check automation means the names a lawyer needs searched are collected once, cleaned and searched in the same way every time: the prospective client, the other parties, related companies and, where it applies, opposing counsel. The results are then routed to the person responsible for conflicts, who decides. Nothing downstream, such as the engagement letter or matter opening, moves until that decision is recorded.',
        'Intake is where firms most often collect too much, too soon. Under ABA Model Rule 1.18, people who consult a lawyer about possibly hiring them are owed confidentiality even if the firm never takes the matter, and lawyers are expected to take reasonable measures to avoid hearing more than they need to decide whether to act. The ABA’s Formal Opinion 510 says information gathered at this stage should be limited to what is necessary, and that the prospective client should be warned the lawyer has not yet agreed to take the matter. So our intake forms ask for names and a short description first, the reply says the firm has not yet agreed to act, and the detailed questionnaire is sent only after conflicts clear.',
        'Law firm intake automation built this way is faster and safer at the same time. The lawyer gets a clean summary instead of a long email chain, the conflicts search runs on correctly spelled names, and the firm avoids holding detailed information it should not have asked for. The same pattern works for in-house legal teams, where business requests come through one intake form, are sorted by type and urgency, and go to the right lawyer with the key facts attached. Our [step-by-step guide from first inquiry to opened matter](/blog/law-firm-client-intake-matter-opening-automation) covers each stage, its exceptions and the metrics to watch.',
      ],
      points: [
        { title: 'Names First', description: 'The first form asks only for what the conflicts search needs.' },
        { title: 'Not Yet Acting', description: 'Every early reply says the firm has not yet agreed to take the matter.' },
        { title: 'Same Search Every Time', description: 'Names are cleaned and searched consistently, including related parties.' },
        { title: 'A Person Decides', description: 'Results go to the conflicts owner, and nothing moves until they decide.' },
      ],
    },
    {
      eyebrow: 'Letters and Documents',
      heading: 'Engagement Letters and Document Assembly From Your Templates',
      accentWords: 3,
      paragraphs: [
        'Engagement letter automation starts with the template, not the AI. Each matter type gets one current template with the scope, fee basis and terms your firm has approved. When the lawyer decides to act, the letter is filled from the intake data and the lawyer’s choices. The lawyer edits and approves it, and only then is it sent for signature. A completed signature becomes the trigger for matter opening. DocuSign’s Connect service, for example, posts a message to a listening system when an envelope is completed, and Adobe Acrobat Sign has webhooks for the same purpose.',
        'Legal document automation follows the same rule for the rest of the matter. Standard documents are filled from matter data and your clause library, then checked by a lawyer. Many firms can do this inside Microsoft 365. Power Automate’s “Populate a Microsoft Word template” action fills a Word template with matter data, but it is a premium action, it does not support every type of field (rich text, date pickers and check boxes are not supported), and Microsoft says it cannot be used if a multi-factor authentication conditional access policy is enabled. Firms with complex templates often use a dedicated tool such as HotDocs, which has its own web API. We check which fits your templates and security set-up before we build.',
        'Our [document automation](/solutions/document-automation) work covers templates and assembly across industries, and [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software) handles the reverse job of reading incoming documents, such as filing them to the right matter and pulling out key details for a person to confirm. When a document needs clause-by-clause review against your playbook, that belongs to contract analysis, not to the workflow.',
      ],
      points: [
        { title: 'One Template per Matter Type', description: 'Letters start from the current approved template, never from an old letter.' },
        { title: 'Conflicts Before Letters', description: 'No letter is drafted until the conflicts decision is recorded.' },
        { title: 'Signed Means Opened', description: 'A completed signature starts matter opening automatically.' },
        { title: 'Lawyer Review Always', description: 'Every letter and document is checked by a lawyer before it goes out.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Rules That Change How Legal Automation Is Built',
      accentWords: 3,
      paragraphs: [
        'A few rules change the design of the software itself, not just the wording of messages. Our page on [ethics rules for law firm automation in full](/industries/ai-automation-for-law-firms) goes further; these are the ones that shape what we build. In the US, the ABA’s Formal Opinion 512 on generative AI, issued in July 2024, says a client’s informed consent is needed before information about the matter goes into a generative AI tool that learns from what it is given, and that lawyers who bill by the hour may bill only for their actual time. So the AI providers we use are set up so that your data is not used for training, where the provider offers that setting, and this is confirmed in discovery.',
        'The State Bar of California’s practical guidance, approved on 14 May 2026, goes further on automation. It says an attorney must not deploy an agentic AI system in a way that lets it send client information out on its own, including automated communications, filings or data transfers, without appropriate safeguards and human review. That matches how we build: client-facing messages with legal content are drafted, a lawyer approves them, and only then do they go out. Routine notices, such as a receipt or a booking confirmation, use fixed wording your firm has approved.',
        'In England and Wales, the SRA Code of Conduct for Firms requires firms to keep the affairs of current and former clients confidential, so access to each workflow is limited to the people and matters it needs. The SRA’s Transparency Rules require firms that offer certain services, such as residential conveyancing, uncontested probate and some employment and immigration work, to publish cost information on their website, so any intake assistant answers price questions only from what the firm has published. Under UK GDPR and the EU GDPR, a firm may use only processors that give sufficient guarantees, under a written contract, so the data processing terms for each platform and AI provider are checked as part of the project. We design with confidentiality in mind; your professional obligations on client confidentiality and data handling are a shared responsibility that depends on your specific setup and is confirmed for your project.',
      ],
      points: [
        { title: 'Consent and Settings', description: 'AI provider data settings are confirmed in discovery, and no client data is used for training where the provider allows that choice.' },
        { title: 'Human Review Before Sending', description: 'Messages with legal content wait for a lawyer’s approval.' },
        { title: 'Least Access', description: 'Each workflow sees only the matters and data it needs.' },
        { title: 'Processor Terms Checked', description: 'Data processing terms are reviewed for every platform in the build.' },
      ],
    },
    {
      eyebrow: 'Trust Money',
      heading: 'Trust Money and Wire Fraud: What Automation Never Touches',
      accentWords: 3,
      paragraphs: [
        'Law firms hold client money and send large payments, which makes them a target. The FBI’s Internet Crime Complaint Center recorded 24,768 business email compromise complaints in 2025, with reported losses of $3,046,598,558. Its 2025 report describes a home buyer who received an email impersonating their own attorneys and sent a wire of over $449,000 before the money was frozen. In October 2024 the FBI also warned of a counterfeit check scam aimed at law firms, in which the firm deposits a fake check into its client trust account and then wires the money on to the supposed creditor.',
        'So our rule is fixed. Automated messages never send, change or confirm bank or payment details, and automation never moves trust money. Any email that mentions new bank details is flagged to a person, not acted on. Clients are told early, in approved wording, that the firm will never change payment details by email. Legal billing automation stops at reminders and drafts: payment links come from your payment provider, and every invoice and trust transfer is approved by a person. Payment tools built for law firms handle the split themselves; LawPay, for example, says it connects trust and operating accounts so earned and unearned funds are not mixed. For supplier bills on the firm’s own side, [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) can read and route them, with the same rule that payment details are checked by a person.',
      ],
      points: [
        { title: 'No Payment Details', description: 'Automated messages never include, change or confirm bank details.' },
        { title: 'No Money Movement', description: 'Trust and operating transfers are always made and approved by people.' },
        { title: 'Flagged to a Person', description: 'Any message mentioning new bank details goes to a person, not a workflow.' },
        { title: 'One Standing Warning', description: 'Clients are told early that payment details never change by email.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: An Eight-Lawyer Firm on Clio',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. An eight-lawyer family and estate planning firm uses Clio Manage for matters and billing, Microsoft 365 for email and documents, and DocuSign for signatures. Enquiries come in by phone and a website form. Intake is a long Word questionnaire sent to everyone, conflicts are searched by hand, engagement letters are copied from old files, and new matters take a day or two to open because the same details are typed into Clio, Outlook and the folder structure.',
        'The project would run in three stages. First, website and phone enquiries are logged in one place, a short names-first intake form replaces the long questionnaire, and each early reply says the firm has not yet agreed to act. Second, the names are searched consistently, and the conflicts decision gates the engagement letter, which is filled from the current template for that matter type and approved by the lawyer before DocuSign sends it. Third, the completed signature opens the matter in Clio through its API, creates the folders and tasks, and sends the welcome email, while weekly time reminders and pre-bill drafts go to fee earners and the billing partner. The firm’s enquiry records could later move into [AI CRM software](/products/ai-sales-crm/ai-crm-software) if referral tracking grows.',
      ],
      points: [
        { title: 'Stage 1: Enquiries and Intake', description: 'One log for every enquiry, and a names-first form.' },
        { title: 'Stage 2: Conflicts and Letters', description: 'Consistent searches, and letters released only after the decision.' },
        { title: 'Stage 3: Opening and Billing', description: 'Signature opens the matter; time and pre-bills on schedule.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Legal Workflow Automation Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build tools that give legal advice, decide whether to take a matter, clear conflicts, calculate court deadlines or replace your docketing system, or carry out legal research. We do not build outreach that solicits people who have not contacted you. We do not move client money. Deadline workflows we build only send reminders from dates your team has entered and checked; the calendar and the people who own it stay the record.',
        'If your firm opens a handful of matters a month and your practice management system’s own intake forms and task templates already cover them, you may not need anything built. Switching on what you already pay for is the better first step, and the audit will tell you so. The same goes for firms that have not yet agreed how a matter should run: automating an unclear process only makes the confusion faster.',
      ],
      points: [
        { title: 'No Legal Advice', description: 'Assistants answer general questions only and hand legal ones to a lawyer.' },
        { title: 'No Automated Decisions', description: 'Taking a matter, clearing conflicts and setting terms stay with people.' },
        { title: 'No Docketing Replacement', description: 'Reminders support your calendar; they never calculate court deadlines.' },
        { title: 'No Replacement Platforms', description: 'Your practice management and document systems stay in place.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Legal Workflow Automation Is For',
    items: [
      { title: 'Managing Partners', description: 'Partners who want matters to start complete and billing to run on schedule.' },
      { title: 'Practice and Operations Managers', description: 'Staff who run intake, matter opening and templates across fee earners.' },
      { title: 'Intake and Reception Teams', description: 'Teams who want every enquiry logged and routed by rules the firm sets.' },
      { title: 'High-Volume Practice Groups', description: 'Groups handling many similar matters with repeatable letters and documents.' },
      { title: 'In-House Legal Teams', description: 'Departments that need business requests sorted, routed and tracked in one place.' },
      { title: 'UK Solicitors’ Firms', description: 'Firms working to the SRA Code of Conduct and Transparency Rules.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'We build on your existing stack. Practice management, document management, conflicts and e-signature systems are connected where each system offers an API or integration, confirmed during discovery. Some document systems connect through Microsoft’s Power Platform: NetDocuments and iManage Work both have connectors listed on Microsoft Learn, and those connectors have their own limits, such as how many calls they accept per minute. Where a system has no usable connection, the workflow hands that step to a person.',
      'AI models summarise intake forms, sort enquiries and draft letters and updates. Messages run through Outlook or Gmail for email, Twilio for SMS and calls, and Microsoft Teams or Slack for internal alerts. If your firm uses Microsoft Copilot, Microsoft says it only shows organisational data that each user already has permission to view, so clean permissions in your document system matter before any AI is switched on.',
    ],
    groups: [
      { label: 'Practice Management (Where an API Exists)', items: ['Clio', 'MyCase', 'PracticePanther', 'Smokeball', 'Actionstep', 'LEAP'] },
      { label: 'Documents and Signature', items: ['Microsoft Word', 'NetDocuments', 'iManage Work', 'HotDocs', 'DocuSign', 'Adobe Acrobat Sign'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Communication', items: ['Outlook', 'Gmail', 'Twilio', 'Microsoft Teams', 'Slack'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Open-source models'] },
      { label: 'Connections', items: ['REST APIs', 'Webhooks', 'Airtable', 'SQL databases'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Law Firms Work With Clickmasters',
    intro: 'We automate the systems your firm already uses, with lawyers kept in charge of every legal step.',
    items: [
      { title: 'Built-In First', description: 'We set up what your practice management system already includes before building anything new.' },
      { title: 'Lawyers Stay in Charge', description: 'Matters, conflicts, terms, documents and client advice are always decided by a person.' },
      { title: 'Rules in the Design', description: 'Names-first intake, conflict gates and payment safety are built into the workflow.' },
      { title: 'You Own the Result', description: 'You own the automations, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How a Legal Automation Project Runs',
    intro:
      'Every project follows our six published steps, and you approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of how enquiries arrive, how matters open and where staff re-type details. Where a process has steps that add nothing, we suggest simplifying it first, which is the idea behind [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    steps: [
      { title: 'Discovery', description: 'We walk through your matter lifecycle with partners and staff, and confirm which systems offer an API on your plan.' },
      { title: 'Strategy and Mapping', description: 'We map triggers, approval points and the record of truth for each detail, stage by stage.' },
      { title: 'Development', description: 'We build in your accounts, starting with one stage, usually enquiries and intake.' },
      { title: 'Testing', description: 'We test with sample matters: unusual names, incomplete intake, unsigned letters and failed connections.' },
      { title: 'Deployment', description: 'The workflows go live in your environment, with documentation and access handed to your team.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'The free audit looks at your current process and tools, with no obligation to proceed.',
  },

  cta: {
    bandHeading: 'Not sure which stage to automate first?',
    heading: 'Book a Free Legal Automation Audit',
    description:
      'We look at how enquiries, conflicts, letters and new matters move through your systems today, show you where work waits or gets re-typed, and tell you what to automate first and what your tools already do.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Legal Workflow Automation: Common Questions',
  faqSideText: 'Not sure whether to switch on what your practice management system already has or build something new? Book a free audit and we will look at it with you.',
  faqs: [
    {
      question: 'What is legal workflow automation?',
      answer:
        'It is the set of rules, workflows and AI assistants that move a matter through its admin steps without manual re-typing: logging enquiries, sending intake forms, preparing conflict searches, drafting engagement letters, opening matters and chasing time. Lawyers approve every step that needs judgment.',
    },
    {
      question: 'What law firm tasks can be automated?',
      answer:
        'The admin around matters: enquiry logging, intake forms, conflict search preparation, engagement letter drafts, matter opening, standard document drafts, client update drafts, time reminders and pre-bills. Legal advice, conflicts decisions, terms, signing, court deadlines and legal research stay with people.',
    },
    {
      question: 'Can conflict checks be automated?',
      answer:
        'The preparation and the search can be. Names are collected once, cleaned and searched the same way every time in your system. The decision cannot be automated: results go to the person responsible for conflicts, and letters and matter opening wait until they decide.',
    },
    {
      question: 'How do you automate client intake at a law firm?',
      answer:
        'With a short first form that asks only for what a conflict search needs, an early reply saying the firm has not yet agreed to act, an AI summary for the reviewing lawyer, and a detailed questionnaire sent only after conflicts clear.',
    },
    {
      question: 'How do you automate engagement letters?',
      answer:
        'Each matter type gets one approved template. After conflicts clear and the lawyer decides to act, the letter is filled from intake data, the lawyer edits and approves it, and it is sent for e-signature. The completed signature then opens the matter.',
    },
    {
      question: 'Is it ethical for lawyers to use AI and automation?',
      answer:
        'Bar guidance says it can be, if lawyers understand the tools, protect client information, check the output, supervise its use and bill fairly. We build so that lawyers approve legal content before it is sent and AI is kept away from legal advice and legal research.',
    },
    {
      question: 'Does it work with Clio?',
      answer:
        'Yes, where your Clio plan and permissions allow API access. Clio Manage has an OAuth 2.0 API and webhooks for matters, contacts, tasks, documents and bills. Its webhooks expire after at most 31 days, so we build renewal in, and bulk jobs respect its rate limits.',
    },
    {
      question: 'What about MyCase, PracticePanther, Smokeball or other systems?',
      answer:
        'Each opens up differently. MyCase limits its Open API to its Advanced tier, PracticePanther asks firms to request API access, and Smokeball takes a registration of interest. We confirm what your system and plan allow during discovery, and hand any unconnectable step to a person.',
    },
    {
      question: 'How is client confidentiality protected?',
      answer:
        'Each workflow sees only the data it needs, runs in your accounts where possible and logs what it does, and AI provider data settings and processing terms are confirmed in discovery. We design with confidentiality in mind; your professional obligations on client confidentiality and data handling are a shared responsibility that depends on your specific setup and is confirmed for your project.',
    },
    {
      question: 'Can automation handle trust account payments?',
      answer:
        'No. Automation never moves trust or operating money and never sends, changes or confirms bank details. It can send payment reminders with links from your payment provider and draft pre-bills, but every invoice and transfer is approved by a person.',
    },
    {
      question: 'Does legal workflow automation work for in-house legal teams?',
      answer:
        'Yes. Business requests come through one intake form, are sorted by type and urgency, and are routed to the right lawyer with the key facts attached. Standard documents are drafted from templates, and status updates go back to the person who asked.',
    },
    {
      question: 'Who owns the automations, and who pays for the tools?',
      answer:
        'Your firm owns the automations, accounts and documentation. You pay your practice management, platform and AI usage costs directly to the providers.',
    },
  ],
};
