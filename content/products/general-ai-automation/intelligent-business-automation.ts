// content/products/general-ai-automation/intelligent-business-automation.ts
// Copy + SEO for /products/general-ai-automation/intelligent-business-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-intelligent-business-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "intelligent business automation", treated as a DESIGN METHOD: deciding step by step what
//   rules, AI and people do, the checks that replace "confidence", the exception path, review that is not a rubber
//   stamp (automation bias), approvals in Zapier / Make / n8n / Power Automate, audit logs and history limits,
//   the law on automated decisions, a worked example and when rules alone are enough. Do NOT target the AI + RPA
//   stack ("intelligent process automation", the IPA page), "AI process optimization" (process redesign before
//   building), "AI agent development" or "AI integration services" (siblings).
// - Financial, legal, clinical, safety and hiring decisions stay with people. Healthcare use is administrative only.
// - No statistics, percentages, prices, testimonials, client names, certifications, compliance claims or
//   guarantees. Not legal advice. The worked example is an illustration, not a client case.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts: IBM definition of intelligent automation; Parasuraman & Manzey 2010 (PubMed
//   record); Bansal et al. 2021 and Zhang, Liao & Bellamy 2020 (arXiv); GPT-4 Technical Report calibration; NIST
//   AI 600-1; Zapier Human in the Loop and Zap history; Make incomplete executions and log days; n8n
//   human-in-the-loop tools, Send and Wait, execution pruning; Power Automate approvals and 30-day run limit;
//   Copilot Studio multistage approvals (preview); Azure Document Intelligence confidence; Amazon A2I closed to
//   new customers; Google Document AI HITL deprecated; OpenAI logprobs, Structured Outputs and API data use;
//   Anthropic hallucination guidance and retention; UK GDPR Arts 22A–22D (in force 5 Feb 2026, SI 2026/82);
//   EU GDPR Art 22; EU AI Act Arts 12, 14 and 113 (as amended); CFPB Circular 2022-03.
//   Not used: ICO guidance (ico.org.uk refused automated fetches; draft ADM guidance of April 2026 unconfirmed),
//   Zapier per-plan history windows, n8n Cloud retention, every statistic in the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const INTELLIGENT_BUSINESS_AUTOMATION_PATH = '/products/general-ai-automation/intelligent-business-automation';

export const intelligentBusinessAutomationSeo: HubSeo = {
  name: 'Intelligent Business Automation',
  path: INTELLIGENT_BUSINESS_AUTOMATION_PATH,
  title: 'Intelligent Business Automation, Designed | Clickmasters',
  description:
    'Intelligent business automation designed step by step: what rules, AI and people each do, real checks, not AI confidence, exceptions, approvals, logs.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'Intelligent Business Automation', path: INTELLIGENT_BUSINESS_AUTOMATION_PATH },
  ],
};

export const intelligentBusinessAutomationKeywords = [
  'intelligent business automation',
  'intelligent automation for business',
  'cognitive automation',
  'rules plus AI automation',
  'human-in-the-loop automation',
  'human-on-the-loop',
  'confidence thresholds in AI automation',
  'exception handling automation',
  'AI triage and routing',
  'automation with approvals',
  'human review of AI output',
  'automation bias',
  'audit log for AI decisions',
  'AI decision automation',
  'automated decision-making rules',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Is Intelligent Business Automation?' },
  { anchor: 'intelligent process automation', href: '/products/ai-workflow-business-process-automation/intelligent-process-automation', section: 'What Is Intelligent Business Automation?' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'What Is Intelligent Business Automation?' },
  { anchor: 'business process automation services', href: '/services/business-process-automation', section: 'Rules, AI or a Person: Deciding Each Step' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Rules, AI or a Person: Deciding Each Step' },
  { anchor: 'AI data extraction software', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Confidence Thresholds in AI Automation' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'Confidence Thresholds in AI Automation' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'Exception Handling Automation' },
  { anchor: 'customer support automation', href: '/solutions/customer-support-automation', section: 'Exception Handling Automation' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Automation With Approvals in the Tools You Use' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Automation With Approvals in the Tools You Use' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Automation With Approvals in the Tools You Use' },
  { anchor: 'AI agent development', href: '/products/ai-agents-platforms/ai-agent-development', section: 'Automation With Approvals in the Tools You Use' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'An Audit Log for AI Decisions' },
  { anchor: 'AI resume screening software', href: '/products/ai-hr-recruitment/ai-resume-screening-software', section: 'Automated Decision-Making Rules' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Example: A Distributor’s Shared Orders Inbox' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'When Rules Alone Are Enough' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'When Rules Alone Are Enough' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Tools We Build Intelligent Automation With' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Design and Build It' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Design and Build It' },
] as const;

export const intelligentBusinessAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'Intelligent Business Automation',
    heading: 'Intelligent Business Automation That Knows When to Ask a Person',
    accentWords: 5,
    subheading:
      'Intelligent business automation splits a process between fixed rules, AI and people, step by step, so routine cases run on their own and the cases that need judgment reach the right person with the facts attached. This page covers how to decide each step, the checks that stand in for AI “confidence”, exceptions, approvals that are not a rubber stamp, logs and the law on automated decisions.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Design Steps', href: '#how-it-works' },
    image: '/images/products/intelligent-business-automation/og.webp',
    imageAlt:
      'Intelligent business automation explained by Clickmasters: rules, AI and people each taking a step, with checks, exceptions, approvals and audit logs',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Rules for what must be exact', 'AI for reading and drafting', 'People for consequences', 'Checks, not guesses', 'Exceptions with context', 'Every decision logged'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is Intelligent Business Automation?',
    paragraphs: [
      'Intelligent business automation is a way of designing a process so that each step goes to whatever does it best. Fixed rules do anything that must be exact and repeatable. An AI model reads, sorts and drafts from messy input such as emails, PDFs and form comments. People take the decisions that carry consequences, and they handle the cases the rules and the model cannot settle. Every step is recorded, so anyone can see later what happened and who decided.',
      'Vendors use the phrase in different ways. IBM, for example, describes intelligent automation, which it says is sometimes called cognitive automation, as the combination of AI, business process management and robotic process automation. That is a description of the technology stack. This page is about the design decisions inside it: which step goes where, how the automation knows when to stop, and how a person’s review stays meaningful. Intelligent automation for business is mostly those decisions, not the software.',
      'It sits inside our wider work on [AI automation for business](/products/general-ai-automation). If you want the technical view of AI working alongside bots and rules-based workflows, see [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation). If the process itself needs untangling before anything is automated, start with [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    ],
    problems: [
      'Requests arrive as free text, so rules alone cannot read them.',
      'A share of cases are always exceptions, and they pull people back in.',
      'Automations either stop at the first odd case or guess and get it wrong.',
      'Reviewers click “approve” on AI output without really checking it.',
      'Nobody can say afterwards why a case was handled the way it was.',
      'Platform run history expires before anyone needs to look at it.',
    ],
  },

  explainer: {
    eyebrow: 'Rules, AI or People',
    heading: 'Rules, AI or a Person: Deciding Each Step',
    paragraphs: [
      'The work starts with a list of every step in the process and one question for each: what goes wrong if this step is done badly? The answer decides who or what does it. Rules plus AI automation works because the two fail in different ways. A rule fails loudly when the input is not what it expects. A model fails quietly: it produces a fluent answer that can be wrong.',
      'So rules take every step where the answer must be exact: amounts, dates, stock levels, status checks, routing on a field, writing to a system of record. This is ordinary process automation, the work of our [business process automation services](/services/business-process-automation), and where an old system has no API, [robotic process automation](/services/robotic-process-automation) can work its screens. AI takes the reading and writing: working out what an email asks for, pulling fields out of a document, summarising a long thread, drafting a reply. People take anything that commits money, changes a customer’s position, affects an employee, or needs a judgment the business would want to defend.',
      'Some steps are a mix. AI can suggest a category, and a rule then checks the suggestion against the record before anything happens. That pairing, AI proposes and a rule or a person disposes, is the pattern we use most. AI decision automation in the strict sense, where a model alone takes a decision that matters, is something we design out rather than in.',
    ],
    points: [
      { title: 'Must Be Exact', description: 'Amounts, dates, statuses and system updates go to rules that behave the same way every time.' },
      { title: 'Must Be Read', description: 'Emails, attachments and free-text fields go to AI, whose output is then checked.' },
      { title: 'Has Consequences', description: 'Refunds, credits, exceptions to policy and anything about a person go to a named person.' },
      { title: 'Fails Loudly or Quietly', description: 'Rules stop when input is odd; models can be confidently wrong. Design for both.' },
      { title: 'Proposes, Then Checked', description: 'AI suggests, a rule or person confirms. The model never has the last word on a decision that matters.' },
    ],
  },

  features: {
    eyebrow: 'Design Controls',
    heading: 'Eight Controls Every Build Includes',
    intro:
      'These controls decide when a case continues on its own, when it stops for a person and how every decision can be checked later. They are written into the design before anything is built.',
    items: [
      { title: 'Checks Before Confidence', description: 'Required fields present, values that match the record, totals that add up. Hard checks decide first; a model’s confidence is never the only gate.' },
      { title: 'Measured Thresholds', description: 'Where a confidence score is used, the cut-off is set from a test run on your own past cases, then reviewed as real cases come in.' },
      { title: 'A Defined Exception Path', description: 'Every way a case can fail has a queue, an owner and a time limit. Nothing fails silently or sits in an error log.' },
      { title: 'Escalation With Context', description: 'The person receives the original input, what the AI read, which checks failed and a suggested next step.' },
      { title: 'Approval Points', description: 'Steps that commit money or change a customer’s position wait for a named approver, whatever the confidence.' },
      { title: 'Sampling of Auto-Completed Cases', description: 'A share of cases that passed every check is reviewed by a person, so errors the checks miss are still found.' },
      { title: 'An Audit Log You Keep', description: 'Input, AI output, checks, decision and approver for each case, stored in your own system rather than only in platform history.' },
      { title: 'A Pause Switch', description: 'One setting sends every case to people, for when a model, a system or a policy changes unexpectedly.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How We Design an Intelligent Business Automation',
    intro: 'The same eight steps for any process, from a shared inbox to a document queue.',
    steps: [
      { title: 'List the Steps', description: 'Every step the team takes today, including the ones people do from memory.' },
      { title: 'Collect Real Cases', description: 'A set of past cases, including awkward ones, to design and test against.' },
      { title: 'Assign Each Step', description: 'Rules, AI or a person, decided by what goes wrong if the step is done badly.' },
      { title: 'Write the Checks', description: 'The hard checks that must pass before a case continues without a person.' },
      { title: 'Design the Exception Path', description: 'Queues, owners, time limits and what the person sees when a case arrives.' },
      { title: 'Place the Approvals', description: 'Named approvers for every step with real consequences, agreed with you.' },
      { title: 'Test on Past Cases', description: 'Run the past cases through, measure where it is right and wrong, set any thresholds.' },
      { title: 'Launch With Everything Reviewed', description: 'People review every case at first, then less as the results justify it.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What a Well-Designed Split Gives Your Team',
    intro:
      'The point is not to remove people. It is to stop spending their time on steps a rule or a model can do, so their attention goes where it matters. That is where intelligent automation creates business value: more cases handled without a person, fewer errors reaching customers, and decisions that can be explained afterwards.',
    items: [
      { title: 'More of the Work Handled', description: 'The automation no longer stops at the first case that does not fit a rule.' },
      { title: 'Fewer Confident Mistakes', description: 'Cases that fail a check go to a person instead of being guessed.' },
      { title: 'Faster Exceptions', description: 'Escalations arrive with the facts gathered, so people decide instead of digging.' },
      { title: 'Clear Accountability', description: 'Named approvers and a record of who decided what, and on what information.' },
      { title: 'Room to Adjust', description: 'Checks and thresholds change as real cases show where the design is too strict or too loose.' },
      { title: 'Answers When Someone Asks', description: 'A customer, an auditor or a regulator can be told how a decision was made.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Human Review of AI Output That Means Something',
    paragraphs: [
      'Human-in-the-loop automation means a person acts inside the process: a case waits until someone approves, edits or rejects it. Human-on-the-loop means the process runs on its own while a person watches it, samples the results and can stop it. Most of our builds use both: in the loop for decisions with consequences, on the loop for routine cases that pass every check.',
      'Either way, the person needs the authority to overrule the automation, the information to do it, and enough time. A reviewer who sees only “AI suggests: approve” and a button is not really reviewing. A reviewer who sees the original email, the order record and the one check that failed can decide in seconds and be right.',
    ],
    aiDoes: [
      'Works out what an email or form is asking for',
      'Pulls names, references, dates and amounts from text',
      'Notes anything missing or contradictory',
      'Suggests a category, a route or a next step',
      'Drafts replies and case summaries',
      'Summarises a case for the person who picks it up',
    ],
    peopleDo: [
      'Approve refunds, credits and exceptions to policy',
      'Decide cases that fail a check',
      'Handle complaints and upset customers',
      'Sample cases that passed automatically',
      'Own financial, legal, clinical, safety and hiring decisions',
      'Change the rules when the business changes',
    ],
  },

  spotlight: {
    eyebrow: 'Confidence',
    heading: 'Confidence Thresholds in AI Automation',
    paragraphs: [
      'Most guides on confidence thresholds in AI automation say: if the AI is confident, continue; if not, send it to a person. That is right for some tools and risky for others, because “confidence” means different things in different places.',
      'Document services give a real number per field. Microsoft’s documentation for Azure Document Intelligence describes field confidence as an estimated probability between 0 and 1 that the prediction is correct, and says that where accuracy is critical, confidence can decide whether to accept a prediction or flag it for human review. That is the kind of score [AI data extraction software](/products/ai-document-data-intelligence/ai-data-extraction-software) and [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) work with, and it can be tested against your own documents.',
      'Large language models are different. OpenAI’s GPT-4 Technical Report found that the pre-trained model was highly calibrated, meaning its confidence matched how often it was right, but that after post-training the calibration was reduced. Asking a chat model how sure it is, and trusting the answer, is not a reliable gate. OpenAI’s API can return token probabilities (logprobs), which its own cookbook suggests for setting classification thresholds, and Anthropic’s guidance says that letting Claude admit it does not know can sharply reduce false answers but does not eliminate them.',
      'So we put hard checks first. Does the order number exist? Does the extracted total match the line items? Is the customer on the account the email came from? OpenAI’s Structured Outputs guarantees that a reply matches a set format, and its documentation is clear that the application must still check business rules the format cannot express. Where a confidence score is used on top, the threshold is set by running a few hundred of your past cases through and seeing where mistakes cluster. It starts cautious and moves only when the results justify it.',
    ],
    points: [
      { title: 'Document Field Scores', description: 'A probability per field that can be tested on your own documents and used as a cut-off.' },
      { title: 'Chat Model Self-Assessment', description: 'Not a reliable gate on its own; post-training can reduce how well confidence matches accuracy.' },
      { title: 'Token Probabilities', description: 'Usable for simple classification thresholds, once tested on your cases.' },
      { title: 'Format Guarantees', description: 'Structured output fixes the shape of an answer, not whether the values are right.' },
      { title: 'Hard Checks', description: 'Lookups, totals and matches against the record decide first.' },
      { title: 'Thresholds From Your Data', description: 'Set on past cases, started cautious, moved only on evidence.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Exceptions',
      heading: 'Exception Handling Automation: Designing the Path for Odd Cases',
      accentWords: 3,
      paragraphs: [
        'Every process has cases that do not fit. Exception handling automation is the part of the design that decides what happens to them, and it is usually the part that decides whether a project works. If exceptions land in an error log nobody reads, customers wait and the team stops trusting the automation.',
        'For each way a case can fail, we decide four things: which queue it goes to, who owns that queue, how long it can wait, and what happens if nobody picks it up in time. A missing order number might go back to the customer with a request for it. A refund above your limit goes to a named approver. A case where the AI could not tell what was being asked goes to the team’s shared queue with a summary. This is AI triage and routing done with a safety net, the same pattern used in [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) and in wider [customer support automation](/solutions/customer-support-automation).',
        'The person who picks up an exception should not have to start from scratch. They see the original message, the record it relates to, what the AI understood, which check failed and a suggested next step. Once a month, exceptions are reviewed as a group. If the same kind keeps arriving, a new rule or a clearer instruction usually takes it out of the queue for good.',
      ],
      points: [
        { title: 'One Queue per Failure Type', description: 'Missing data, policy limits and unclear requests go to different places.' },
        { title: 'A Named Owner', description: 'Every queue has a person or team responsible for clearing it.' },
        { title: 'Time Limits', description: 'What happens if nobody acts: a reminder, a second approver or a safe default.' },
        { title: 'Context Attached', description: 'Input, record, AI reading, failed check and suggested action in one view.' },
        { title: 'Monthly Exception Review', description: 'Repeating exceptions become new rules or better instructions.' },
      ],
    },
    {
      eyebrow: 'Automation Bias',
      heading: 'Why People Rubber-Stamp AI, and How to Design Against It',
      accentWords: 3,
      paragraphs: [
        'Putting a person in the loop does not by itself make a process safe. Research on automation bias, the tendency to go along with an automated suggestion, is consistent on this. A widely cited review by Parasuraman and Manzey in Human Factors (2010) found that automation bias leads to both errors of omission and errors of commission when decision aids are imperfect, that it affects experts as well as novices, and that it cannot be prevented by training or instructions alone.',
        'Two newer studies point the same way. Bansal and colleagues (CHI 2021) found that AI explanations increased the chance that people accepted the AI’s recommendation, whether or not it was correct. Zhang, Liao and Bellamy (2020) found that showing a confidence score can help people calibrate their trust, but that this alone is not enough to improve decisions; it also depends on whether the person brings knowledge the AI lacks. NIST’s Generative AI Profile (AI 600-1) lists over-reliance and automation bias among the risks of human-AI configurations.',
        'The design response is practical. Show reviewers the evidence, such as the original document and the record, rather than a long AI explanation. Put the check that failed at the top. Send some cases to review without the AI’s suggestion, so you can see whether people agree with it independently. Track how often reviewers change the AI’s answer; if it is almost never, either the AI is very good or nobody is really looking, and sampling will tell you which.',
      ],
      points: [
        { title: 'Evidence Over Explanation', description: 'Original input and the record first; AI reasoning, if shown, second.' },
        { title: 'Failed Check on Top', description: 'The reviewer sees immediately why the case stopped.' },
        { title: 'Blind Samples', description: 'Some cases reviewed without the AI’s answer, to test agreement honestly.' },
        { title: 'Override Rate', description: 'How often people change the AI’s answer, watched over time.' },
        { title: 'Reasonable Workload', description: 'Review queues sized so people have time to read, not just click.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'Automation With Approvals in the Tools You Use',
      accentWords: 3,
      paragraphs: [
        'Most of the automation platforms small and mid-sized businesses use can now pause a run and wait for a person. What differs is how long they wait, what the person can change and what happens when nobody answers. We build automation with approvals on all four of the platforms below, and we choose per process, not per brand.',
        '[Zapier](/platforms/zapier-automation-services) has a Human in the Loop tool that pauses a Zap so someone can approve, change data or supply missing information. It is a premium app on paid plans, and its help centre notes that on a Pro account requests can only be sent to yourself. You set how long the Zap waits and whether it continues or stops when time runs out. Power Automate’s “Start and wait for an approval” action holds a flow until approvers respond, but Microsoft’s limits page says that after 30 days any pending step, approvals included, times out. Microsoft has also added multistage approvals that mix AI and human stages in Copilot Studio agent flows; at the time of writing they are in preview.',
        'In [n8n](/platforms/n8n-automation-services), a “send and wait” operation pauses a workflow until someone approves, replies or fills in a form, with an optional time limit, and an AI agent can be set to require a person’s approval before it uses a particular tool. That last control matters for [AI agent development](/products/ai-agents-platforms/ai-agent-development), where the risk is an agent acting, not just answering. In [Make](/platforms/make-automation-services), we did not find a built-in approval module in Make’s own documentation, so approvals are built with a link or form that resumes the scenario. Make can store failed runs as incomplete executions so they can be fixed and resumed, but the setting is off by default; we switch it on.',
      ],
      points: [
        { title: 'Zapier', description: 'Human in the Loop pauses a Zap for approval or data; paid plans; you set the wait and the timeout action.' },
        { title: 'Power Automate', description: 'Start and wait for an approval; pending steps time out after 30 days.' },
        { title: 'n8n', description: 'Send and wait for approval, reply or form; human approval before an AI agent uses a tool.' },
        { title: 'Make', description: 'Approvals built with a link or form; incomplete executions switched on to keep failed runs.' },
        { title: 'Timeouts Decided', description: 'What happens when nobody answers is part of the design, never left to the default.' },
      ],
    },
    {
      eyebrow: 'Audit Logs',
      heading: 'An Audit Log for AI Decisions That Outlasts Platform History',
      accentWords: 3,
      paragraphs: [
        'Every automation platform keeps a run history, and every one of them deletes it. Zapier says it can only guarantee a maximum of 60 days of Classic Zap run data. Make’s pricing page lists how many days detailed execution logs are kept on each plan, from 7 on the free plan to 60 on Enterprise. Self-hosted n8n prunes execution data by default, keeping 14 days and 10,000 executions unless the settings are changed. Power Automate keeps run history for 30 days.',
        'That is fine for debugging and not enough as a record of decisions. When a customer asks in six months why their request was refused, the platform history will be gone. So each build writes its own audit log for AI decisions to a place you control: a database table, a spreadsheet the team cannot edit, or a field on the record in your CRM or help desk. Larger organisations usually fold this into wider governance, which we cover under [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions).',
        'The AI provider keeps its own copy for a time as well. OpenAI says that by default API abuse-monitoring logs are kept for up to 30 days, and that data sent to its API has not been used to train its models since 1 March 2023. Anthropic says it deletes API inputs and outputs within 30 days by default, with exceptions such as content flagged by its safety systems. Your log should not depend on either.',
      ],
      points: [
        { title: 'What Came In', description: 'The original email, form or document, or a link to it.' },
        { title: 'What the AI Produced', description: 'Its reading, extracted fields and any suggestion, with the model and instruction version.' },
        { title: 'Which Checks Ran', description: 'Each hard check and whether it passed.' },
        { title: 'Who Decided', description: 'Automatic, or the named person who approved, edited or rejected it, and when.' },
        { title: 'What Happened Next', description: 'The update made, the message sent or the case closed.' },
      ],
    },
    {
      eyebrow: 'The Law',
      heading: 'Automated Decision-Making Rules You Need to Know',
      accentWords: 3,
      paragraphs: [
        'In the UK, the automated decision-making rules changed on 5 February 2026, when the Data (Use and Access) Act 2025 replaced Article 22 of the UK GDPR with Articles 22A to 22D. A decision counts as based solely on automated processing if there is no meaningful human involvement, and it is a significant decision if it has a legal or similarly significant effect on the person. Such decisions must come with safeguards: telling people about them, letting them make representations, letting them get a person to step in, and letting them contest the decision. Decisions based on special category data, such as health, face stricter limits.',
        'In the EU, Article 22 of the GDPR gives people the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects, subject to exceptions, and where it is allowed, the right to human intervention, to express their view and to contest the decision. The EU AI Act adds human oversight duties (Article 14) and logging duties (Article 12) for high-risk AI systems, such as some used in hiring or credit. After the 2026 amendments, the high-risk rules for Annex III systems apply from 2 December 2027. Article 14 names automation bias directly.',
        'In the US, the Consumer Financial Protection Bureau’s Circular 2022-03 says that creditors cannot use complex algorithms if that means they cannot give specific and accurate reasons when they turn someone down. Most of what we automate is nowhere near these lines, but some processes are. Hiring is one; our page on [AI resume screening software](/products/ai-hr-recruitment/ai-resume-screening-software) explains why people make every hiring decision. This section is general information, not legal advice.',
      ],
      points: [
        { title: 'UK Articles 22A–22D', description: 'In force from 5 February 2026: safeguards for significant decisions taken without meaningful human involvement.' },
        { title: 'EU GDPR Article 22', description: 'A right not to be subject to solely automated decisions with significant effects, with exceptions and safeguards.' },
        { title: 'EU AI Act Articles 12 and 14', description: 'Logging and human oversight for high-risk AI; Annex III rules from 2 December 2027.' },
        { title: 'US Credit Decisions', description: 'CFPB Circular 2022-03: complex algorithms do not excuse vague reasons for refusals.' },
        { title: 'Meaningful Involvement', description: 'A person with authority, information and time, not a click-through.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Intelligent Automation Example: A Distributor’s Shared Orders Inbox',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of how we would design the split, not a client case. A distributor of catering equipment with about 30 staff receives order changes, delivery questions, returns and quote requests in one shared inbox, mostly as free-text emails, some with PDFs attached. The team works in Microsoft 365, keeps orders in its ERP and uses a help desk for customer cases.',
        'AI reads each email and attachment, works out the request type, and pulls out the order number, the items and the change asked for. Rules then look up the order: has it shipped, does the change alter the price, is the customer on the account that sent the email? A delivery-date question on an unshipped order, with every check passing, gets a drafted reply that a person approves with one click for the first month and that is later sent automatically, with a sample still reviewed each week. A change that alters the price waits for the sales desk. A return above the agreed value waits for the operations manager. Anything the AI could not read goes to the shared queue with a summary.',
        'Supplier invoices that arrive in the same inbox are routed out to the finance team’s own process, built with [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) and its own approval rules. Every case writes a line to an audit table the team can filter by customer, approver and outcome.',
      ],
      points: [
        { title: 'AI Reads', description: 'Request type, order number, items and the change requested, from email and PDF.' },
        { title: 'Rules Check', description: 'Order status, price impact and whether the sender is on the account.' },
        { title: 'People Approve', description: 'Price changes, returns over the limit and anything unclear.' },
        { title: 'Trust Earned', description: 'Replies approved by a person at first, automatic later, still sampled weekly.' },
        { title: 'Logged', description: 'One line per case in a table the team can search.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Rules Alone Are Enough, and When We Say No',
      accentWords: 4,
      paragraphs: [
        'If every input arrives in a fixed format and every step has a clear answer, you do not need AI in the process at all. Plain rules are cheaper to run, easier to test and do not change when a model is updated. Our page on [AI workflow and business process automation](/products/ai-workflow-business-process-automation) covers choosing the right kind of tool per process, and our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) explains why a fixed workflow often beats an agent.',
        'We will also say no to designs where a model takes a decision with real consequences on its own: refusing a customer, approving a payment, judging a job applicant, or anything clinical. And if a process has no owner, or each person runs it differently, the first step is to agree one version of it, not to automate it.',
      ],
      points: [
        { title: 'Fixed Inputs, Clear Answers', description: 'Rules only. No AI needed.' },
        { title: 'Very Low Volume', description: 'A checklist may serve better than any automation.' },
        { title: 'AI Taking Consequential Decisions Alone', description: 'We design a person into the step instead.' },
        { title: 'No Owner, No Agreed Process', description: 'Agree and simplify first; automate second.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Intelligent Business Automation Suits',
    items: [
      { title: 'Shared Inbox Teams', description: 'Customer service and order desks working through free-text requests with a steady share of exceptions.' },
      { title: 'Operations Teams', description: 'Change requests that need a policy check and sometimes a manager’s decision.' },
      { title: 'Finance Operations', description: 'Supplier queries and document checks where payment decisions stay with people.' },
      { title: 'Sales Operations', description: 'Inbound enquiries sorted and routed, with unclear ones reviewed before assignment.' },
      { title: 'Back-Office Document Teams', description: 'Forms and attachments read by AI and checked against records before anything is updated.' },
      { title: 'Regulated Businesses', description: 'Firms that must be able to show how a decision was made and who made it.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Tools We Build Intelligent Automation With',
    paragraphs: [
      'We build in the platforms you already pay for where they can do the job: Zapier, Make, n8n or Power Automate for the workflow, with AI models from OpenAI, Anthropic or Google, and your CRM, help desk, ERP and email as the systems of record. Each connection depends on the system offering an API or integration, which is confirmed during discovery.',
      'Where the AI needs to reach company data or several systems at once, the connection work itself is covered on our [AI integration services](/products/general-ai-automation/ai-integration-services) page. Older systems without an API can sometimes be reached through files or screen automation, decided case by case. Document-heavy steps use [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing), and screen automation is covered by our [robotic process automation](/services/robotic-process-automation) service.',
    ],
    groups: [
      { label: 'Workflow Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Document AI', items: ['Azure Document Intelligence', 'Model-based extraction'] },
      { label: 'Help Desks and CRMs', items: ['Zendesk', 'Freshdesk', 'HubSpot', 'Salesforce'] },
      { label: 'Email and Chat', items: ['Outlook', 'Gmail', 'Microsoft Teams', 'Slack'] },
      { label: 'Audit and Data', items: ['SQL databases', 'Airtable', 'SharePoint lists'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Intelligent Business Automation',
    intro: 'We design for the awkward cases from the first day, and we keep people in charge of the decisions that matter.',
    items: [
      { title: 'Checks Before Confidence', description: 'Hard checks against your records decide first; AI scores are tested on your cases before they are trusted.' },
      { title: 'Review Designed to Work', description: 'Reviewers get evidence, time and the power to overrule, and their agreement rate is tracked.' },
      { title: 'Logs You Own', description: 'Every decision is recorded in your own system, not only in platform history that expires.' },
      { title: 'Built in Your Accounts', description: 'You own the workflows and documentation and pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Design and Build It',
    intro:
      'Our intelligent automation services start with a [free automation audit](/free-automation-audit), where we look at one process, its exceptions and who decides what. Projects then follow the same steps as our [AI process automation services](/services/ai-automation), and you approve the design before anything is built.',
    steps: [
      { title: 'Discovery', description: 'Process discovery: which process to automate first, then its systems, the people involved and a set of real cases, including the awkward ones.' },
      { title: 'Design', description: 'The rules, AI and people split, the checks, the exception paths, the approvals and the log, written down for you to approve.' },
      { title: 'Build', description: 'Workflows, AI instructions and review screens, built in your accounts.' },
      { title: 'Test on Past Cases', description: 'Your past cases run through; results measured; any thresholds set from the results.' },
      { title: 'Launch With Full Review', description: 'People review every case at first, then less as the evidence supports it.' },
      { title: 'Monitor and Adjust', description: 'Exceptions, overrides and samples reviewed; checks and instructions updated. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a week of real cases to the audit, including the ones that caused trouble. They tell us more than any process diagram.',
  },

  cta: {
    bandHeading: 'Put judgment where it belongs',
    heading: 'Map Who Decides What in One Process',
    description:
      'Book a free automation audit and we will map one of your processes into what rules, AI and your people should each do, with the checks and approvals in between.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Intelligent Business Automation: Common Questions',
  faqSideText: 'Have a process where exceptions keep pulling people back in? Bring it to a free audit and we will show you how it could be split.',
  faqs: [
    {
      question: 'What is intelligent business automation?',
      answer:
        'It is a way of designing a process so that fixed rules handle exact steps, AI handles reading and drafting, and people take decisions with consequences. Checks decide when a case can continue alone, exceptions go to a named person with context, and every decision is logged.',
    },
    {
      question: 'Is intelligent automation the same as cognitive automation?',
      answer:
        'The terms overlap. IBM, for example, says intelligent automation is sometimes called cognitive automation. Both usually mean automation that uses AI to handle input a rule cannot read. We use intelligent business automation for the design side: deciding which step goes to rules, AI or a person.',
    },
    {
      question: 'How is it different from RPA?',
      answer:
        'RPA follows fixed steps on screens and works when input is predictable. Intelligent business automation adds AI to read messy input and people to decide uncertain or important cases. RPA can still be one part of the build, for a system with no API.',
    },
    {
      question: 'What technologies are used in intelligent automation?',
      answer:
        'Usually a mix: a workflow platform such as Zapier, Make, n8n or Power Automate to run the steps, AI models to read and draft, intelligent document processing for forms and attachments, robotic process automation for systems with no API, and process mining or a simple step-by-step review to find which processes to automate. We use only the parts a process needs.',
    },
    {
      question: 'What is human-in-the-loop automation?',
      answer:
        'It is automation where a case waits for a person to approve, edit or reject it before it continues. Human-on-the-loop is the lighter version: the process runs alone while a person monitors, samples results and can stop it. Most builds use both.',
    },
    {
      question: 'Can we trust the AI’s confidence score?',
      answer:
        'It depends on the tool. Document services give per-field scores that can be tested on your documents. A chat model’s view of its own certainty is not reliable on its own. We put hard checks against your records first and set any threshold from your past cases.',
    },
    {
      question: 'What happens when the automation hits an exception?',
      answer:
        'The case goes to a queue with a named owner and a time limit. The person sees the original input, the related record, what the AI read, which check failed and a suggested next step. Repeating exceptions are reviewed monthly and often become new rules.',
    },
    {
      question: 'How do you stop reviewers rubber-stamping AI output?',
      answer:
        'Reviewers see evidence rather than long explanations, the failed check comes first, some cases are reviewed without the AI’s answer, and the rate at which people change the AI’s answer is tracked. Queues are sized so people have time to read.',
    },
    {
      question: 'Which tools can pause a workflow for an approval?',
      answer:
        'Zapier has Human in the Loop on paid plans, Power Automate has approval actions that time out after 30 days, and n8n can send and wait for an approval or require approval before an AI agent uses a tool. In Make, approvals are built with a link or form.',
    },
    {
      question: 'How long is the record of each decision kept?',
      answer:
        'As long as you decide. Platform run history expires, so each build writes its own audit log to a database, spreadsheet or record field you control, with the input, AI output, checks, decision and approver.',
    },
    {
      question: 'Are automated decisions legal?',
      answer:
        'Most automated steps are ordinary. Decisions with legal or similarly significant effects on a person carry extra rules: in the UK, Articles 22A to 22D of the UK GDPR from 5 February 2026, and in the EU, GDPR Article 22. This is general information, not legal advice.',
    },
    {
      question: 'Which processes suit intelligent automation?',
      answer:
        'Intelligent automation solutions suit processes with many similar requests that arrive in varied, free-text form, plus a steady share of exceptions: shared inboxes, request intake and document-heavy back-office work. If every input is structured and every answer is clear, rules alone are usually better.',
    },
    {
      question: 'Who owns the automation once it is built?',
      answer:
        'You do. It runs in your accounts, you own the workflows, instructions and documentation, and you pay platform and AI usage costs directly to the providers.',
    },
  ],
};
