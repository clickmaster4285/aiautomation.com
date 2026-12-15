// content/products/ai-workflow-business-process-automation/business-process-automation-software.ts
// Copy + SEO for /products/ai-workflow-business-process-automation/business-process-automation-software.
// Rewritten 11 December 2026. Package: seo-content/products-business-process-automation-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is what process-level BPA software does that app-connector tools do not: process models, human task
//   inboxes and forms, long-running cases, timers and SLA escalation, versioning of running cases, case
//   management, process reporting and audit trails, plus the rules that make processes long-running. Owned
//   elsewhere: the parent owns "six kinds of automation software", choosing per process and platform billing;
//   ai-workflow-automation-software owns multi-step workflow mechanics; ai-process-optimization owns mapping
//   and removing steps; intelligent-business-automation owns the rules/AI/people design method and approvals per
//   platform; enterprise-workflow-automation owns governance at scale; the hubs own bare "business process
//   automation".
// - Vendor facts are dated and sourced (Microsoft, Camunda, Pega Academy, Appian, ServiceNow, Zapier, Make, n8n).
//   NOT stated (unverified on 11 Dec 2026): BPMN or DMN version numbers and OMG/ISO details, which definition
//   Power Automate uses for in-flight runs, Nintex and Kissflow features, Pega Blueprint speed claims, the UK
//   late-payment reforms as law (they are stated as planned only). No prices, no statistics.
// - No testimonials, client names or guarantees. Not legal advice. The worked example is an illustration.
// - Third-party facts were opened on 11 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const BUSINESS_PROCESS_AUTOMATION_SOFTWARE_PATH =
  '/products/ai-workflow-business-process-automation/business-process-automation-software';

export const businessProcessAutomationSoftwareSeo: HubSeo = {
  name: 'Business Process Automation Software',
  path: BUSINESS_PROCESS_AUTOMATION_SOFTWARE_PATH,
  title: 'Business Process Automation Software Guide | Clickmasters',
  description:
    'Business process automation software for processes that run for days: human tasks, deadlines and escalation, running versions, case records and audit trails.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Workflow & Business Process Automation', path: '/products/ai-workflow-business-process-automation' },
    { name: 'Business Process Automation Software', path: BUSINESS_PROCESS_AUTOMATION_SOFTWARE_PATH },
  ],
};

export const businessProcessAutomationSoftwareKeywords = [
  'business process automation software',
  'BPA software',
  'end-to-end process automation',
  'process orchestration',
  'BPM vs workflow automation',
  'case management software',
  'long-running processes',
  'SLA escalation',
  'approval process automation',
  'process versioning',
  'process audit trail',
  'client onboarding automation',
  'invoice approval automation',
  'employee onboarding automation',
  'how to automate a business process',
];

// Contextual internal links used in the copy below (all indexable; checked 11 Dec 2026).
export const internalLinks = [
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'What Is Business Process Automation Software?' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'What Is Business Process Automation Software?' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'BPM vs Workflow Automation: Where the Line Falls' },
  { anchor: 'AI task automation', href: '/products/ai-workflow-business-process-automation/ai-task-automation', section: 'BPM vs Workflow Automation: Where the Line Falls' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Where AI Fits in a Long-Running Process' },
  { anchor: 'intelligent process automation', href: '/products/ai-workflow-business-process-automation/intelligent-process-automation', section: 'Where AI Fits in a Long-Running Process' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'Modelling the Process Before Building It' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Invoice Approval Automation From Receipt to Payment' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'Invoice Approval Automation From Receipt to Payment' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'Employee Onboarding Automation Against Legal Deadlines' },
  { anchor: 'enterprise workflow automation', href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation', section: 'A Process Audit Trail That Stands Up' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Where Business Process Automation Runs' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Where Business Process Automation Runs' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Where Business Process Automation Runs' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Where Business Process Automation Runs' },
  { anchor: 'AI automation for accounting firms', href: '/industries/ai-automation-for-finance-accounting', section: 'Example: An Accountancy Firm’s Client Onboarding' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set It Up' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How We Set It Up' },
] as const;

export const businessProcessAutomationSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'Business Process Automation Software',
    heading: 'Business Process Automation Software for Processes That Take Days, Not Seconds',
    accentWords: 4,
    subheading:
      'Onboarding a client, approving an invoice and starting a new employee all take days or weeks, involve several people and must leave a record. Connector tools move data between apps in seconds; they struggle with work that waits. This guide explains what process-level software adds, when you need it and how we choose.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/business-process-automation-software/og.webp',
    imageAlt:
      'Business process automation software explained by Clickmasters: human tasks, deadlines and escalation, running versions, case records and audit trails for long-running processes',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Processes that wait', 'Human task inboxes', 'Deadlines and escalation', 'Safe versioning', 'One case record', 'Audit trail'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is Business Process Automation Software?',
    paragraphs: [
      'Business process automation software runs a whole process from start to finish: a request comes in, work passes between people and systems over days or weeks, deadlines are watched, and the outcome is recorded. Think of onboarding a new client, from enquiry and identity checks through engagement letter and first invoice, or approving a supplier invoice, from receipt through coding, approval and payment. Each instance of the process is a case with its own record, status and history.',
      'What separates BPA software from an app connector is how it handles waiting and people. A process might pause for a week while a manager approves, chase someone who has not acted, escalate when a deadline passes, and still need to know exactly where every case stands. It may need to change while hundreds of cases are part-way through. And at the end, someone may ask to see who decided what, and when. Those needs decide which kind of software fits.',
      'This page is one part of our [AI workflow and business process automation](/products/ai-workflow-business-process-automation) work, which also compares the wider kinds of automation software. Our [business process automation](/solutions/business-process-automation) work covers redesigning and running processes as a service.',
    ],
    problems: [
      'Nobody can say where a given case is right now.',
      'Approvals sit in someone’s inbox for a week.',
      'Deadlines are missed because nothing watches them.',
      'Automations break when a process waits too long.',
      'Changing the process breaks cases already running.',
      'Auditors ask for evidence that takes days to gather.',
    ],
  },

  explainer: {
    eyebrow: 'The Line',
    heading: 'BPM vs Workflow Automation: Where the Line Falls',
    paragraphs: [
      'Workflow automation tools such as Zapier, Make and n8n are built for flows that start, run and finish quickly, and their limits show it. A Make scenario stops if it runs for more than 45 minutes, or 10 minutes on the Free plan, and its Sleep module pauses for at most five minutes, with Make suggesting two scenarios for longer waits. A Zapier Delay can hold a task for up to 30 days, and Zapier warns that changing a Classic Zap during a delay means that run will not continue. A Power Automate cloud flow run lasts at most 30 days, including pending approvals, after which pending steps time out. These are sensible limits for workflows. They are hard limits for processes.',
      'Business process management (BPM) and process orchestration software is built for the long case. Camunda models processes with user tasks for work done by people, timers for waits and deadlines, and keeps each running case on the version of the process it started with. Pega and Appian organise work as cases with stages and service levels. ServiceNow describes its Playbooks as representations of cross-enterprise business processes. The question in BPM vs workflow automation is not which is better, but how long cases live and how many people touch them. Multi-step flows are covered on our [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) page and single jobs on our [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) page.',
    ],
    points: [
      { title: 'Minutes', description: 'Connector tools: quick flows between apps.' },
      { title: 'Days to Weeks', description: 'BPA software: cases that wait for people.' },
      { title: 'People Involved', description: 'Task inboxes, forms and reassignment.' },
      { title: 'Deadlines', description: 'Timers, reminders and escalation.' },
      { title: 'Evidence', description: 'Who did what, and when.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build',
    intro:
      'We build processes in the platform that fits how long they run and who is involved, and connect the systems around them with [AI workflow automation](/services/ai-workflow-automation). Every process has a named owner, a status for each case and a record of each decision.',
    items: [
      { title: 'Process Models', description: 'Steps, owners and paths agreed and drawn.' },
      { title: 'Case Records', description: 'One record per request, with status.' },
      { title: 'Task Inboxes', description: 'People see what is waiting for them.' },
      { title: 'Forms', description: 'Structured input at each human step.' },
      { title: 'Deadlines', description: 'Reminders and escalation when time runs out.' },
      { title: 'Approvals', description: 'Sequential or parallel, with delegation.' },
      { title: 'Versioning', description: 'Changes without breaking open cases.' },
      { title: 'Process Reports', description: 'Cycle times, backlogs and bottlenecks.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Case, From Request to Closed',
    intro: 'A new client signs up with a professional services firm. This is the path the onboarding case follows in a typical set-up.',
    steps: [
      { title: 'Case Opened', description: 'The enquiry creates a case with an ID.' },
      { title: 'Checks Requested', description: 'Identity documents asked for by form.' },
      { title: 'Waiting Watched', description: 'Reminders if documents do not arrive.' },
      { title: 'Review Task', description: 'A person reviews the checks in their inbox.' },
      { title: 'Approval', description: 'A partner approves taking on the client.' },
      { title: 'Letter Sent', description: 'Engagement letter generated and signed.' },
      { title: 'Systems Set Up', description: 'Client created in billing and practice tools.' },
      { title: 'Case Closed', description: 'History kept as the audit trail.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What End-to-End Process Automation Gives You',
    intro: 'End-to-end process automation turns a process people chase by memory into one the software watches for them.',
    items: [
      { title: 'Every Case Visible', description: 'Status and owner at a glance.' },
      { title: 'Fewer Stalled Approvals', description: 'Reminders and escalation built in.' },
      { title: 'Deadlines Met', description: 'Timers watch what people forget.' },
      { title: 'Consistent Steps', description: 'Same process for every case.' },
      { title: 'Safe Changes', description: 'Open cases unaffected by updates.' },
      { title: 'Ready Evidence', description: 'History kept for every decision.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Fits in a Long-Running Process',
    paragraphs: [
      'AI is arriving inside process platforms. Camunda describes AI agents running within its processes and states that decision-making and execution are intentionally split: the model chooses a path from the allowed options, while the process engine enforces the boundaries. Appian lets an AI agent run from any process model. Microsoft, by contrast, retired Copilot in the Power Automate designer on 30 November 2026 and now points makers to a plugin in an approved AI assistant instead, a reminder that AI features in these tools change quickly.',
      'In a long-running process, AI is most useful at the edges of human steps: reading an incoming document into a form, summarising a case for the person who must decide, drafting a letter, or suggesting which queue a request belongs in. The decision itself, and anything with legal or financial weight, stays with a named person whose action is recorded. How we decide which steps run alone is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page, and processes that combine AI reading with bots are covered on our [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation) page.',
    ],
    aiDoes: [
      'Reads documents into case forms',
      'Summarises a case for the decider',
      'Drafts letters and notifications',
      'Suggests the right queue or category',
      'Flags missing information',
      'Summarises process reports',
    ],
    peopleDo: [
      'Own each process and its changes',
      'Make approvals and decisions',
      'Handle exceptions and escalations',
      'Sign letters and agreements',
      'Review cases flagged as unusual',
      'Decide when to change the process',
    ],
  },

  spotlight: {
    eyebrow: 'Deadlines',
    heading: 'Long-Running Processes and SLA Escalation',
    paragraphs: [
      'Long-running processes need something watching the clock. In BPA software this is built in. Pega’s service levels set goals, deadlines and a passed-deadline interval for each piece of work, and can notify the person assigned, or reassign the work to another person or queue, when a goal or deadline is missed. Appian sets a case’s due date as a number of days after submission, optionally counting business days only. Camunda uses timer events in the process model, written as dates, durations or repeating cycles, and a timer on a task can notify someone without stopping the work.',
      'Connector tools can imitate this, but with care. Power Automate’s 30-day limit on a run includes approvals still waiting, so Microsoft’s documented answer for longer approvals is to store them in Dataverse and use two flows, one to send the request and one to act on the response. We design SLA escalation in three steps: a reminder to the assignee, an alert to their manager, then reassignment. Each step’s timing is agreed with the process owner, and each escalation is recorded on the case.',
    ],
    points: [
      { title: 'Goal', description: 'When work should be done.' },
      { title: 'Deadline', description: 'When it must be done.' },
      { title: 'Escalation', description: 'Reminder, manager, reassignment.' },
      { title: 'Business Days', description: 'Weekends and holidays excluded.' },
      { title: 'Recorded', description: 'Every escalation on the case.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Modelling',
      heading: 'Modelling the Process Before Building It',
      accentWords: 3,
      paragraphs: [
        'Every process we build starts as a drawing that the people who do the work agree with. Process platforms such as Camunda use BPMN, a standard notation for business processes, in which tasks, decisions, waits and messages each have their own symbol. The same drawing then becomes the running process, so what the team agreed and what the software does stay the same. Simpler tools do not run the drawing directly, but we still draw it, because a process nobody has drawn usually has three versions in three people’s heads.',
        'The drawing records who does each step, what information they need, what happens when the answer is no, and how long each step may take. Where the process itself needs redesigning, removing steps and waits before anything is automated, the method on our [AI process optimization](/products/general-ai-automation/ai-process-optimization) page comes first.',
      ],
      points: [
        { title: 'Agreed Drawing', description: 'Signed off by the people who do it.' },
        { title: 'Owners per Step', description: 'Who acts, and with what.' },
        { title: 'The No Path', description: 'What happens when it fails.' },
        { title: 'Time per Step', description: 'Basis for deadlines.' },
      ],
    },
    {
      eyebrow: 'Cases',
      heading: 'Case Management Software and Human Task Inboxes',
      accentWords: 3,
      paragraphs: [
        'Case management software organises work around the thing being processed: a client, an invoice, a claim, a new hire. Pega describes stages as the top-level organisation of a case, each made of processes whose steps are either user actions or automated actions. Appian groups case types into categories, each holding its own data, tasks and automations, and routes cases by round robin, workload balance or a shared queue. ServiceNow’s Playbooks group activities into stages across a cross-enterprise process.',
        'For the people involved, the visible part is the task inbox. Camunda’s user tasks can be assigned to a person or a group, carry due dates and follow-up dates, and usually include a form, shown in its Tasklist or in your own application. A good inbox shows each person what is waiting for them, why, and by when, with the case history one click away. That is what replaces the email chain.',
      ],
      points: [
        { title: 'One Case Record', description: 'Data, tasks and history together.' },
        { title: 'Stages', description: 'Where the case is in its life.' },
        { title: 'Task Inbox', description: 'What each person must do next.' },
        { title: 'Routing', description: 'Round robin, workload or queue.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'Approval Process Automation That Does Not Stall',
      accentWords: 3,
      paragraphs: [
        'Approval process automation is the most common reason a process outgrows a simple workflow. Power Automate supports sequential approvals, where one approver signs off before the next, and parallel approvals, where several people approve independently, and approvers can respond from email, the approvals centre or the mobile app. Zapier’s Human in the Loop step, on Professional plans and above, pauses a Zap for one or more reviewers to approve, decline or change data, with a timeout that either skips ahead or ends the run. n8n can send a message and wait for an approval in Slack or email.',
        'The hard parts are not the buttons. They are what happens when the approver is on holiday, when the amount changes after approval, and when no one answers. We set a delegate for every approver, send changed requests back for fresh approval, escalate unanswered requests on a timer, and record every decision with its time and approver. The design method behind approvals per platform is on our intelligent business automation page.',
      ],
      points: [
        { title: 'Sequential or Parallel', description: 'Chosen per decision.' },
        { title: 'Delegates', description: 'Holidays do not stop work.' },
        { title: 'Changed, Re-Approved', description: 'No stale sign-offs.' },
        { title: 'Recorded', description: 'Approver, decision and time.' },
      ],
    },
    {
      eyebrow: 'Versions',
      heading: 'Process Versioning Without Breaking Open Cases',
      accentWords: 2,
      paragraphs: [
        'Processes change: a new check is added, an approval limit moves, a step is removed. When cases take weeks, there are always cases part-way through. Process versioning decides what happens to them. Camunda keeps running instances on the version they started with by default, runs several versions in parallel, and offers process instance migration to move running cases to a new version, with limits, such as needing a mapping for every active step. Zapier’s newer Next Gen Zaps keep a run that has already started on its original version, so publishing does not interrupt work in progress.',
        'Older and simpler tools are less forgiving. With Classic Zaps, a run waiting in a delay will not continue if the Zap is changed. We plan every change: which cases finish on the old version, which move, and how the team is told. For processes with many open cases, that planning is one of the strongest reasons to use a platform built for it.',
      ],
      points: [
        { title: 'Old Cases Finish', description: 'On the version they started.' },
        { title: 'Planned Migration', description: 'Where cases must move.' },
        { title: 'Parallel Versions', description: 'Old and new side by side.' },
        { title: 'Team Told', description: 'Before changes go live.' },
      ],
    },
    {
      eyebrow: 'Example Process',
      heading: 'Client Onboarding Automation With Checks Built In',
      accentWords: 3,
      paragraphs: [
        'Client onboarding automation shows why some processes are regulated by nature. In the UK, businesses covered by the Money Laundering Regulations must identify a customer unless the customer is already known and verified, assess the purpose and intended nature of the relationship, and conduct ongoing monitoring. In the US, covered financial institutions must have written procedures to identify and verify the beneficial owners of legal entity customers. These are not steps a connector can skip when a document is late.',
        'So onboarding runs as a case: documents requested by form, reminders when they do not arrive, a review task for a trained person, an approval before the relationship starts, and a date for the next review once it does. The case record holds every document, decision and date, which is what a supervisor asks to see. This is not legal advice.',
      ],
      points: [
        { title: 'Identity First', description: 'Before the relationship starts.' },
        { title: 'Reminders', description: 'When documents are late.' },
        { title: 'Reviewed by People', description: 'Trained staff decide.' },
        { title: 'Next Review Set', description: 'Ongoing monitoring dated.' },
      ],
    },
    {
      eyebrow: 'Example Process',
      heading: 'Invoice Approval Automation From Receipt to Payment',
      accentWords: 3,
      paragraphs: [
        'Invoice approval automation runs against payment rules. In the UK, statutory interest on late commercial payments runs from the day after the agreed payment date, or after 30 days where none was agreed. For financial years starting on or after 1 January 2026, large UK companies must report their payment practices in their directors’ report, including average days to pay and the share of payments made late. The government has also said it intends to cap maximum payment terms at 60 days, starting no earlier than 2027, as soon as Parliamentary time allows. In the EU, contract payment periods between businesses may not exceed 60 calendar days unless expressly agreed and not grossly unfair to the supplier.',
        'Approval delays are the most common reason invoices are paid late, which is why the deadline belongs inside the process. Each invoice case carries its due date, escalates before it, and records when it was approved and paid. Reading invoices into the case is covered on our [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page, and the wider build is part of our [invoice automation](/solutions/invoice-automation) work.',
      ],
      points: [
        { title: 'Due Date on the Case', description: 'Watched from receipt.' },
        { title: 'Escalation Before Due', description: 'Not after.' },
        { title: 'Dates Recorded', description: 'Approved and paid.' },
        { title: 'Reporting Ready', description: 'Payment practice data kept.' },
      ],
    },
    {
      eyebrow: 'Example Process',
      heading: 'Employee Onboarding Automation Against Legal Deadlines',
      accentWords: 3,
      paragraphs: [
        'Employee onboarding automation has fixed legal dates. In the UK, a worker must receive a written statement of the main terms of their employment no later than their first day. In the US, the employer must complete Section 2 of Form I-9 within three business days of the first day of work for pay. Around those dates sit equipment, accounts, training and payroll set-up, each owned by a different team.',
        'So onboarding runs as a case that starts with the signed offer and finishes after the first weeks, with tasks for HR, IT, the manager and payroll, each with a deadline tied to the start date. Late tasks escalate before the employee arrives, not after. The employee record and account steps are covered on our [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software) page.',
      ],
      points: [
        { title: 'Day One Statement', description: 'UK terms before work starts.' },
        { title: 'I-9 in Three Days', description: 'US Section 2 deadline.' },
        { title: 'Teams Coordinated', description: 'HR, IT, manager and payroll.' },
        { title: 'Escalated Early', description: 'Before the start date.' },
      ],
    },
    {
      eyebrow: 'Evidence',
      heading: 'A Process Audit Trail That Stands Up',
      accentWords: 4,
      paragraphs: [
        'A process audit trail records who did what to each case and when: who submitted it, who approved it, what changed, which deadline was missed and who was told. For US listed companies, approvals such as invoice sign-off are internal controls over financial reporting, which management must report on and cannot call effective if a material weakness exists. The audit trail is how the process shows the control worked.',
        'Platform run histories are not enough on their own: Power Automate keeps run history for 30 days, for example. We write the key events of each case to a record the business owns and keeps for as long as its policy requires, separate from the platform’s own logs. Wider controls across many processes, such as who may change a process and how changes are approved, are covered on our [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) page.',
      ],
      points: [
        { title: 'Who and When', description: 'Every action on every case.' },
        { title: 'Owned Record', description: 'Not just platform history.' },
        { title: 'Kept to Policy', description: 'As long as required.' },
        { title: 'Control Evidence', description: 'Ready for auditors.' },
      ],
    },
    {
      eyebrow: 'Choosing',
      heading: 'How We Choose BPA Software for a Process',
      accentWords: 3,
      paragraphs: [
        'We choose BPA software by the process, not the brochure. Short processes with one or two human steps usually run well in a connector tool or Power Automate, with approvals stored where the 30-day limit cannot cut them off. Processes with many people, long waits, strict deadlines and many open cases point to a process platform such as Camunda, or to the case management already inside a system you own, such as ServiceNow. Platforms also change: Camunda 7’s Community Edition reached end of life in October 2025, which matters for anyone still running it.',
        'Four questions settle most choices: how long does a case live, how many people touch it, what happens to open cases when the process changes, and what evidence must be kept. We also look at who will maintain the process after we hand it over, because a powerful platform nobody in-house can change is its own risk.',
      ],
      points: [
        { title: 'Case Length', description: 'Minutes, days or weeks.' },
        { title: 'People Involved', description: 'One approver or many teams.' },
        { title: 'Change Handling', description: 'What open cases need.' },
        { title: 'Who Maintains It', description: 'After handover.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Accountancy Firm’s Client Onboarding',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A 70-person accountancy firm onboards new clients through email, a shared spreadsheet and a Zap that creates the client in its practice software. Identity documents arrive late, partners approve by replying to emails, and the Zap sometimes runs before checks are finished. When the firm’s supervisor asks for evidence of checks on a sample of clients, it takes two people a week to gather.',
        'Onboarding is rebuilt as a case in a process tool connected to the practice software. The enquiry opens a case, documents are requested by form with reminders, a trained person reviews the checks in a task inbox, and a partner approves in the same place. Only after approval is the engagement letter generated and the client created in the practice and billing systems. Each step has a deadline, late steps escalate to the onboarding manager, and every document and decision stays on the case. A planned change to the checks is introduced as a new version, with open cases finishing on the old one. More on firms like this is on our [AI automation for accounting firms](/industries/ai-automation-for-finance-accounting) page.',
      ],
      points: [
        { title: 'Case, Not Spreadsheet', description: 'One record per client.' },
        { title: 'Checks Before Setup', description: 'Approval gates the systems.' },
        { title: 'Escalation', description: 'Late steps chased automatically.' },
        { title: 'Evidence on File', description: 'Ready when asked.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Business Process Automation Software Suits',
    items: [
      { title: 'Operations Leaders', description: 'Processes that cross several teams.' },
      { title: 'Finance Teams', description: 'Approvals with deadlines and evidence.' },
      { title: 'Professional Services', description: 'Client onboarding with checks.' },
      { title: 'HR Teams', description: 'Onboarding tied to legal dates.' },
      { title: 'Regulated Businesses', description: 'Processes that must leave a record.' },
      { title: 'Growing Companies', description: 'Outgrowing email and spreadsheets.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Where Business Process Automation Runs',
    paragraphs: [
      'We build in the platform that fits the process: Power Automate in Microsoft businesses, Camunda for long-running processes with many people, case management already inside tools such as ServiceNow, Pega or Appian where you own them, and [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) or [Zapier](/platforms/zapier-automation-services) for shorter processes and the connections around a process platform. Older systems without an API are reached through [robotic process automation](/services/robotic-process-automation).',
      'Each connection depends on the systems involved offering an API or integration, which is confirmed during discovery, along with who will maintain the process afterwards.',
    ],
    groups: [
      { label: 'Process Platforms', items: ['Camunda', 'Power Automate', 'ServiceNow', 'Pega', 'Appian'] },
      { label: 'Connector Tools', items: ['n8n', 'Make', 'Zapier'] },
      { label: 'Business Systems', items: ['CRMs', 'ERPs', 'Accounting software', 'HR systems'] },
      { label: 'Documents', items: ['E-signature', 'Document storage', 'Forms'] },
      { label: 'Desktop', items: ['RPA for systems without APIs'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Business Process Automation',
    intro: 'We build processes that the people doing the work recognise, the software watches and auditors can follow.',
    items: [
      { title: 'Process First', description: 'Drawn and agreed before building.' },
      { title: 'Right-Sized Platform', description: 'Chosen by how cases behave.' },
      { title: 'Deadlines Built In', description: 'Escalation on every human step.' },
      { title: 'Yours to Keep', description: 'Models and records in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set It Up',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of one process, traced through a few real cases from request to close. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and the process owner approves the model, deadlines and approvals before anything goes live.',
    steps: [
      { title: 'Discovery', description: 'Real cases traced, owners and rules listed.' },
      { title: 'Strategy and Mapping', description: 'Process drawn, platform chosen.' },
      { title: 'Development', description: 'Cases, tasks, forms and deadlines built.' },
      { title: 'Testing', description: 'Test cases through every path, including no.' },
      { title: 'Deployment', description: 'New cases first, old ones finish as they were.' },
      { title: 'Monitoring and Improvement', description: 'Cycle times and backlogs reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a description of the process and two or three recent cases, including one that went wrong.',
  },

  cta: {
    bandHeading: 'Processes that run themselves',
    heading: 'Run Your Longest Process From Request to Record',
    description:
      'Book a free automation audit. We will trace one process through real cases and show where it waits, where it breaks and what kind of software it needs.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Business Process Automation Software: Common Questions',
  faqSideText: 'Not sure whether your process needs a process platform? Bring two recent cases to a free audit.',
  faqs: [
    {
      question: 'What is business process automation software?',
      answer:
        'Software that runs a whole process as cases, from request to completion, with tasks for people, deadlines, approvals and a record of every decision.',
    },
    {
      question: 'What is the difference between BPA and workflow automation?',
      answer:
        'Workflow tools move data between apps quickly. BPA software handles cases that wait for people over days or weeks, with deadlines, versions and audit trails.',
    },
    {
      question: 'Can Zapier or Make run a business process?',
      answer:
        'Short ones, yes. Their limits on run time and waiting, such as Make’s 45-minute run limit, make long processes with many people harder to run safely.',
    },
    {
      question: 'What about Power Automate?',
      answer:
        'It handles approvals well, but a run lasts at most 30 days including pending approvals. Longer approvals need to be stored in Dataverse with a second flow.',
    },
    {
      question: 'What happens to open cases when we change the process?',
      answer:
        'It depends on the platform. Camunda keeps them on their original version by default; some simpler tools stop runs that were waiting. We plan every change.',
    },
    {
      question: 'How do you stop approvals stalling?',
      answer:
        'Delegates for every approver, reminders, escalation to a manager on a timer, and fresh approval whenever the request changes.',
    },
    {
      question: 'Does AI make the decisions in the process?',
      answer:
        'No. AI reads documents, summarises cases and drafts letters. Approvals and decisions stay with named people, and their actions are recorded.',
    },
    {
      question: 'What is case management software?',
      answer:
        'Software that organises work around the thing being processed, such as a client or an invoice, with stages, tasks, data and history in one record.',
    },
    {
      question: 'How do we automate a business process?',
      answer:
        'Trace real cases, draw and agree the process, choose a platform by how long cases live, then build tasks, deadlines and approvals and test every path.',
    },
    {
      question: 'Do we need BPMN?',
      answer:
        'Not to start. A clear drawing everyone agrees with matters more. Platforms such as Camunda run BPMN models directly, which keeps the drawing and the software the same.',
    },
    {
      question: 'Is the platform’s run history a good enough audit trail?',
      answer:
        'Rarely. Histories are often kept for a limited time. We write each case’s key events to a record the business keeps for as long as its policy requires.',
    },
    {
      question: 'Which business process should we automate first?',
      answer:
        'One that runs often, frustrates people, has clear owners and leaves a cost when it stalls, such as approvals with payment deadlines.',
    },
  ],
};
