// content/products/ai-hr-recruitment/ai-employee-management-software.ts
// Copy + SEO for /products/ai-hr-recruitment/ai-employee-management-software.
// Rewritten 9 December 2026. Package: content/seo-content/products-ai-employee-management-software-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: the employee record and lifecycle, built around the HR system the client already uses. The HR
//   system (HRIS) is the record of truth; we connect it to identity (Microsoft Entra ID, Okta, Google
//   Workspace) and the other tools that copy employee data, and run joiner / mover / leaver steps from it.
//   Task-level HR admin (onboarding paperwork, HR requests, policy Q&A, announcements) belongs to the AI HR
//   automation sibling; hiring belongs to the recruitment children and the parent. Link there instead.
// - People policy (same as the parent): AI never scores, ranks or monitors people and never makes a
//   decision about a person (hiring, pay, promotion, discipline, termination). AI reads documents into
//   fields, matches requests to records, flags mismatches and drafts notices a person approves.
// - Out of scope: payroll, attendance, time-off tracking, performance reviews and employee monitoring. Pay
//   changes are passed to the person who runs payroll as a task, never written by a workflow.
// - Clickmasters builds inside the client's existing tools: not an HRIS, identity provider or SaaS app.
//   Vendors are named only with facts from their own documentation; connections only "where the system
//   offers an API or integration, confirmed during discovery".
// - Vendor facts (BambooHR, HiBob, Personio, Microsoft Entra ID, Okta, Google Workspace, Slack, SCIM RFC 7644)
//   and rules (Form I-9, UK right to work guide of 1 Oct 2026, UK GDPR Art 5 / 12A / 22A–22D, EU GDPR Art 22,
//   EU AI Act Annex III and AI Omnibus date, NIST SP 800-53 PS-4/PS-5, 42 USC 653a) were opened on
//   9 December 2026 and are listed in the package's 06 file and in content/products/sources.ts. Re-check
//   vendor rows before 1 March 2027. Not used because the source could not be opened: ICO guidance pages,
//   Illinois HB 3773 text, Personio Assistant, Rippling and Workday developer docs.
// - No statistics, prices, testimonials, client names or guarantees about Clickmasters. The worked example is
//   labelled as an illustration. Monitoring after launch: "scope and terms are agreed per project". The
//   client owns automations, accounts and documentation and pays platform and AI usage costs directly.
// - Nothing on this page is legal advice; the client confirms obligations with its own advisers.
//
// Keyword ownership: this page owns "AI employee management software", "AI HR software" and the
// record/lifecycle terms in `aiEmployeeManagementSoftwareKeywords`. "AI HR automation" belongs to the sibling,
// "AI HR and recruitment automation" to the parent.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_EMPLOYEE_MANAGEMENT_SOFTWARE_PATH = '/products/ai-hr-recruitment/ai-employee-management-software';

export const aiEmployeeManagementSoftwareSeo: HubSeo = {
  name: 'AI Employee Management Software',
  path: AI_EMPLOYEE_MANAGEMENT_SOFTWARE_PATH,
  title: 'AI Employee Management Software | Clickmasters',
  description:
    'AI employee management software built on your HR system: accurate records, joiner, mover and leaver workflows, and access removed when people leave.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: '/products/ai-hr-recruitment' },
    { name: 'AI Employee Management Software', path: AI_EMPLOYEE_MANAGEMENT_SOFTWARE_PATH },
  ],
};

export const aiEmployeeManagementSoftwareKeywords = [
  'AI employee management software',
  'AI HR software',
  'employee lifecycle automation',
  'employee records automation',
  'joiners movers leavers process',
  'employee offboarding automation',
  'HRIS integration',
  'employee data management',
  'keep employee data in sync',
  'HR-driven provisioning',
  'role change workflow',
  'BambooHR integration',
  'how to automate employee record updates',
  'how to remove access when an employee leaves',
  'do I need to replace my HRIS',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI HR and recruitment', href: '/products/ai-hr-recruitment', section: 'What Is AI Employee Management Software?' },
  { anchor: 'AI HR automation', href: '/products/ai-hr-recruitment/ai-hr-automation', section: 'What Is AI Employee Management Software?' },
  { anchor: 'AI recruitment software', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'What Is AI Employee Management Software?' },
  { anchor: 'enterprise workflow automation', href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation', section: 'Three Places Every Employee Lives' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Three Places Every Employee Lives' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Three Places Every Employee Lives' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Three Places Every Employee Lives' },
  { anchor: 'how n8n, Zapier and Make compare', href: '/blog/n8n-vs-zapier-vs-make', section: 'Three Places Every Employee Lives' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'What We Automate Across the Employee Lifecycle' },
  { anchor: 'AI task automation', href: '/products/ai-workflow-business-process-automation/ai-task-automation', section: 'What We Automate Across the Employee Lifecycle' },
  { anchor: 'AI data extraction', href: '/products/ai-document-data-intelligence/ai-data-extraction-software', section: 'Where AI Helps and Where HR Decides' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Where AI Helps and Where HR Decides' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'Where AI Helps and Where HR Decides' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'HRIS Integration: BambooHR, HiBob, Personio and Others' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'HRIS Integration: BambooHR, HiBob, Personio and Others' },
  { anchor: 'Airtable', href: '/platforms/airtable-automation-services', section: 'HRIS Integration: BambooHR, HiBob, Personio and Others' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'HR-Driven Provisioning' },
  { anchor: 'hiring rules on our HR and recruitment page', href: '/products/ai-hr-recruitment', section: 'Records, Retention and the Rules' },
  { anchor: 'AI automation for professional services firms', href: '/industries/ai-automation-for-professional-services', section: 'Records, Retention and the Rules' },
  { anchor: 'business process automation service', href: '/services/business-process-automation', section: 'Example: A 220-Person Company on Personio' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'How an Employee Management Project Runs' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an Employee Management Project Runs' },
] as const;

export const aiEmployeeManagementSoftware: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Employee Management',
    heading: 'AI Employee Management Software Built Around Your HR System',
    accentWords: 3,
    subheading:
      'Most companies already have an HR system, an identity provider and a dozen tools that hold employee details. The work that slips is keeping them in step. Clickmasters builds AI employee management software inside those accounts, so every joiner, mover and leaver is handled once, accounts follow the record, and HR approves every change that matters.',
    primaryCta: { text: 'Book a Free Employee Management Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-employee-management-software/og.webp',
    imageAlt:
      'AI employee management software by Clickmasters: one employee record in the HR system driving joiner, mover and leaver steps across identity, apps and team tasks, with HR approving',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Employee records', 'Joiner set-up', 'Role changes', 'Leaver access removal', 'Identity sync', 'Record retention'],
  },

  intro: {
    eyebrow: 'The Employee Record',
    heading: 'What Is AI Employee Management Software?',
    paragraphs: [
      'AI employee management software is the set of rules, workflows and AI assistants that keep an employee’s record accurate and act on every change to it. When someone joins, the record in your HR system creates their accounts and starts each team’s tasks. When they change role, their access and details follow. When they leave, their access is removed on time and their records are kept only as long as the rules require. HR approves the changes that need judgment.',
      'This page covers the record and lifecycle side of our work on [AI HR and recruitment](/products/ai-hr-recruitment). The everyday admin around it, such as onboarding paperwork, HR requests and policy questions, is covered on our page on [AI HR automation](/products/ai-hr-recruitment/ai-hr-automation). Hiring itself, up to the accepted offer, is covered by [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software). This page starts where hiring ends: the moment a person becomes an employee record.',
      'We are an automation agency, not an HR software vendor. We do not sell an HR system, and we do not ask you to replace yours. The kind of AI HR software we build is a layer around the system you have: it connects it to identity and the other tools, checks each change, and runs the steps that follow. You own all of it.',
    ],
    problems: [
      'The same employee exists in the HR system, the IT directory, a spreadsheet and the chat tool, with different details in each.',
      'A promotion is recorded in HR, but the person’s access and manager still show their old role elsewhere.',
      'Leavers keep accounts, shared files or app logins for days after their last day.',
      'New starters wait for laptops and logins because IT heard about them late.',
      'People who move teams keep old access, and it builds up over the years.',
      'Nobody is sure how long old employee records should be kept, so they are kept forever.',
    ],
  },

  explainer: {
    eyebrow: 'Your Stack',
    heading: 'Three Places Every Employee Lives, and Where the Gaps Are',
    paragraphs: [
      'Every employee exists in at least three places. The first is the HR system, which holds the employment record: job, manager, team, location, start date and leaving date. The second is identity: Microsoft Entra ID, Okta or Google Workspace, which decide what the person can log into. The third is everything else: chat, project tools, the finance system, the equipment list and the many apps teams sign up to.',
      'Good employee data management means one of these is the source and the others follow. In most companies the HR system should be the source, because it is where employment changes are approved. The gap is the connection. HR updates the record, then emails IT, which updates identity by hand, which may or may not reach every app. This is where errors and delays come from. We build that connecting layer with [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation) on platforms such as [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or [n8n](/platforms/n8n-automation-services). If you are choosing between them, here is [how n8n, Zapier and Make compare](/blog/n8n-vs-zapier-vs-make). n8n can be self-hosted, which some companies prefer for employee data.',
      'Do I need to replace my HRIS to automate the employee lifecycle? Almost never. Many HR systems and identity providers already connect to each other, and many include their own onboarding checklists. So the first step is to switch on what you already pay for, then build only the connections and checks the tools cannot make on their own.',
    ],
    points: [
      { title: 'Place 1: The HR System', description: 'The employment record and the approval of each change.' },
      { title: 'Place 2: Identity', description: 'Accounts, groups and licences that decide what each person can use.' },
      { title: 'Place 3: Everything Else', description: 'Apps, chat, finance, equipment and team trackers that copy employee details.' },
      { title: 'One Source', description: 'The HR system leads; identity and apps follow it.' },
      { title: 'You Own the Result', description: 'Workflows, accounts and documentation belong to your company.' },
    ],
  },

  features: {
    eyebrow: 'What We Automate',
    heading: 'What We Automate Across the Employee Lifecycle',
    intro:
      'Each area is a building block, scoped per company. Employee lifecycle automation is a classic case of [business process automation](/solutions/business-process-automation): one event in one system starts tasks for several teams. Smaller pieces, such as a reminder or a single update, are closer to [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation). Most companies start with leavers, because that is where the risk is highest.',
    items: [
      { title: 'Record Changes Once', description: 'Changes are made in the HR system and passed to every tool that holds the same details.' },
      { title: 'Change Requests', description: 'Managers request moves and updates through one form, checked and routed to HR to approve.' },
      { title: 'Joiner Set-Up', description: 'A new record creates accounts, groups and tasks for IT, facilities and the manager, timed to the start date.' },
      { title: 'Role Change Workflow', description: 'A new role, team or manager updates access on the effective date and removes what no longer fits.' },
      { title: 'Employee Offboarding Automation', description: 'A leaving date schedules access removal, file handover, equipment return and final tasks.' },
      { title: 'Daily Reconciliation', description: 'A daily check compares the HR system with identity and apps, and flags anything out of step.' },
      { title: 'Document Capture', description: 'Details from submitted documents are read into fields for HR to confirm before they are saved.' },
      { title: 'Retention Reminders', description: 'Records reach the end of their keeping period and are flagged to HR for review and deletion.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Employee, From Accepted Offer to Leaving',
    intro:
      'This is how one person moves through connected employee lifecycle automation. The triggers, approval points and timings are mapped with HR and IT and approved before anything is built.',
    steps: [
      { title: 'Offer Accepted', description: 'The accepted offer creates the employee record in the HR system, with start date, role, manager and location checked for gaps.' },
      { title: 'Before Day One', description: 'Identity accounts and groups are prepared to switch on at the start date. IT, facilities and the manager get their tasks with due dates.' },
      { title: 'First Week', description: 'Work-eligibility checks are tracked against their deadlines, and HR is alerted if any are still open.' },
      { title: 'Role Change', description: 'An approved move updates the record. On the effective date, access for the new role is added and access for the old role is removed.' },
      { title: 'Leaving Date Set', description: 'HR records the leaving date. Access removal is scheduled, file ownership is planned and equipment return is booked.' },
      { title: 'Last Day', description: 'Accounts are disabled at the agreed time, sessions are ended, and a checklist shows what was removed and when.' },
      { title: 'After Leaving', description: 'Records are kept for the periods your rules require, then flagged to HR for review and deletion.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What Changes for HR, IT and Managers',
    intro: 'Routine record work moves into the background, so people spend their time on people.',
    items: [
      { title: 'One Version of Each Person', description: 'Every connected tool shows the same role, team and manager.' },
      { title: 'Ready on Day One', description: 'New starters have accounts and equipment waiting when they arrive.' },
      { title: 'Access Ends on Time', description: 'Leavers lose access on their last day, with a record to prove it.' },
      { title: 'No Access Build-Up', description: 'Movers lose old access when they gain new access.' },
      { title: 'A Clear History', description: 'Each change shows who asked, who approved and what ran.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Helps and Where HR Decides',
    paragraphs: [
      'Most employee records automation is reliable rules, not AI: when this field changes, do these steps. AI helps where information arrives messy. With [AI data extraction](/products/ai-document-data-intelligence/ai-data-extraction-software), details from a submitted form or document are read into fields for HR to confirm. AI can match a free-text request to the right person, spot a record that disagrees with identity, and draft a notice for a manager. [AI knowledge assistants](/services/ai-knowledge-assistants) can answer staff questions about the process from your own documents. Many HR systems now include assistants too, such as Ask BambooHR and HiBob’s Bob Companion, which both say they only show what each user is already allowed to see.',
      'What AI never does is make decisions about people. It does not decide pay, promotion, discipline or dismissal, and it does not score, rank or monitor employees. That is our policy, and the law points the same way. Under the EU GDPR, people have the right not to be subject to a decision based solely on automated processing that has legal or similarly significant effects. The EU AI Act lists AI used to make decisions on promotion or termination, to allocate tasks based on personal traits, or to monitor and evaluate workers as high-risk. If you are looking at [AI agents](/products/ai-agents-platforms) for HR, the same line applies: agents can prepare and route, and people decide.',
    ],
    aiDoes: [
      'Reads submitted documents into fields for HR to confirm',
      'Matches free-text requests to the right employee record',
      'Flags records that differ between systems',
      'Drafts change notices for managers and teams',
      'Answers process questions from your own documents',
    ],
    peopleDo: [
      'Approve every change to employment terms',
      'Make every decision about pay, promotion and leaving',
      'Run payroll and approve pay changes',
      'Decide who can see and change which details',
      'Handle sensitive moves and departures personally',
    ],
  },

  spotlight: {
    eyebrow: 'Your HR System',
    heading: 'HRIS Integration: BambooHR, HiBob, Personio and Others',
    paragraphs: [
      'HRIS integration is where employee management automation succeeds or fails, so we read the vendor’s own documentation before we plan anything. HR systems tell other tools about changes through webhooks, and each does it differently. For a BambooHR integration, webhooks fire when monitored employee fields change. Global webhooks watch a fixed list of standard fields, while permissioned webhooks can watch any field the API user is allowed to see, including custom fields but not custom tables. BambooHR does not publish its rate limits, and since 16 September 2026 it returns a standard “too many requests” error when a limit is hit, so our workflows slow down and retry.',
      'HiBob’s webhooks include events for when an employee is created, updated, joins or leaves, and its lifecycle events fire on the effective date, not the day HR types the change. Personio’s newer API sends webhooks when a person or an employment is created, updated or deleted. It has no separate “terminated” event: a leaver shows up as an updated employment with a termination date, so the workflow must look for that. Personio also says that where webhooks are available, repeated polling is not permitted, and it retries a failed webhook only three times within a minute. So we add a daily reconciliation that catches anything a webhook missed.',
      'Other systems open up in different ways. Some, such as Rippling and Workday, keep their detailed developer documentation behind a login, so access is confirmed with you during discovery. Where a system offers an API or integration, confirmed during discovery, we connect to it. Where it does not, the step becomes a clear task for a person. Our [data and integration](/services/data-and-integration) work and [AI integration services](/products/general-ai-automation/ai-integration-services) cover custom connections, and some teams keep lightweight trackers, such as equipment lists, in [Airtable](/platforms/airtable-automation-services).',
    ],
    points: [
      { title: 'Read the Docs First', description: 'Each connection is planned from the vendor’s own API documentation and your plan.' },
      { title: 'Effective Dates', description: 'Changes run on the date they take effect, not the day they are typed.' },
      { title: 'Catch What Is Missed', description: 'A daily reconciliation finds changes a webhook did not deliver.' },
      { title: 'Company-Held Access', description: 'API keys and connections are created under your accounts and documented.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Identity',
      heading: 'HR-Driven Provisioning: Accounts That Follow the Record',
      accentWords: 3,
      paragraphs: [
        'HR-driven provisioning means the HR system, not an IT ticket, decides when accounts are created, changed and disabled. The identity providers support this directly. Microsoft Entra ID connects to cloud HR systems such as Workday and SuccessFactors, and Microsoft says that when an employee is terminated in Workday, their account is disabled automatically in Active Directory and Entra ID. For other HR systems, Entra’s API-driven inbound provisioning accepts workers from any system of record, which Microsoft says could be an HR app, a payroll app, a spreadsheet or a database. Okta describes HR systems such as Workday or BambooHR as the authoritative source for employee data in the same way.',
        'These features come with limits and licences that shape the design. Entra’s API-driven provisioning allows 40 calls in any five-second window and a daily tenant limit of 2,000 calls on P1 or P2 licences, or 6,000 with Entra ID Governance. Its Lifecycle Workflows, which run joiner, mover and leaver tasks such as disabling and removing accounts, need an Entra ID Governance or Entra Suite licence. We check which licences you have before we design anything, because it can be cheaper to switch on a feature you already own than to build around it.',
        'Beyond identity, apps are kept in step through SCIM, an open standard whose stated aim is to reduce the cost and complexity of user management across services. Slack, for example, supports SCIM on its Plus and Enterprise plans, and notes that users cannot be deleted from Slack, only deactivated. For tools with no API or SCIM at all, [robotic process automation](/services/robotic-process-automation) can make the change through the tool’s screens, or the step becomes a tracked task for IT.',
      ],
      points: [
        { title: 'HR Leads, IT Follows', description: 'Account changes are triggered by approved HR events, not emails.' },
        { title: 'Licences Checked First', description: 'Built-in provisioning you already pay for is used before anything is built.' },
        { title: 'SCIM Where Possible', description: 'Apps that support SCIM are kept in step through it.' },
        { title: 'Tasks for the Rest', description: 'Tools with no connection get a tracked task, not a gap.' },
      ],
    },
    {
      eyebrow: 'Leavers',
      heading: 'Employee Offboarding Automation: Access Gone on the Last Day',
      accentWords: 3,
      paragraphs: [
        'How do you remove access when an employee leaves? Start from the leaving date in the HR system, not from a reminder. NIST SP 800-53, the US government’s catalogue of security and privacy controls, says that when employment ends, an organisation should disable system access within a time it defines and revoke the person’s credentials. It also says automated mechanisms can disable access quickly and thoroughly. So the leaving date becomes a schedule: access removal at an agreed time on the last day, sooner for urgent exits, and a checklist that shows what was removed and when.',
        'The details matter. In Google Workspace, an admin can transfer a leaver’s files to someone else, and Google warns that if the user is deleted, files not yet transferred are deleted too. So the workflow transfers ownership first and deletes later. Equipment return, shared mailbox access, final pay information for the person who runs payroll, and exit tasks for the manager are each sent as tracked tasks. HR sees one view of what is done and what is still open.',
      ],
      points: [
        { title: 'Scheduled From the Date', description: 'The leaving date in the HR system schedules every step.' },
        { title: 'Files Before Deletion', description: 'File ownership is transferred before accounts are removed.' },
        { title: 'Urgent Exits', description: 'HR can trigger immediate removal when a departure cannot wait.' },
        { title: 'Proof of Removal', description: 'A checklist records what was removed, when and by which step.' },
      ],
    },
    {
      eyebrow: 'Movers',
      heading: 'Role Changes Without Access Build-Up',
      accentWords: 3,
      paragraphs: [
        'Movers are the part of the joiners movers leavers process most companies forget. A person changes team, gains new access, and keeps the old access too. After a few moves they can see far more than their job needs. NIST’s control for personnel transfers says access should be changed to match the new operational need. So our role change workflow adds and removes in the same step: on the effective date, groups for the new role are added and groups for the old role are taken away, with the old manager asked to confirm anything that should stay for a handover period.',
        'Moves also change who approves what. The new manager becomes the approver for leave or expenses in other tools, team lists update, and payroll is told about any change in pay by a task for the person who runs it. The workflow never writes pay changes itself. This is how you keep employee data in sync without one person carrying every update in their head.',
      ],
      points: [
        { title: 'Add and Remove Together', description: 'New access is added and old access removed on the same date.' },
        { title: 'Handover Periods', description: 'Old access can stay for an agreed time, then ends automatically.' },
        { title: 'Approvers Updated', description: 'The new manager becomes the approver in connected tools.' },
        { title: 'Pay Stays With People', description: 'Pay changes go to payroll as a task, never as an automatic update.' },
      ],
    },
    {
      eyebrow: 'Rules',
      heading: 'Records, Retention and the Rules That Shape the Build',
      accentWords: 3,
      paragraphs: [
        'A few rules change how the workflows themselves are built. In the US, a new employee must complete Section 1 of Form I-9 no later than their first day, and the employer must complete Section 2 within three business days after it. The form must be kept for three years after the first day or one year after employment ends, whichever is later. Federal law also requires new hires to be reported to the state within 20 days of hire. So the joiner workflow tracks these dates and alerts HR, and the leaver workflow calculates each form’s keep-until date.',
        'In the UK, the Home Office guide of 1 October 2026 says right to work checks must be done before the person starts, and copies must be kept securely for the whole employment and two years after, then securely destroyed. Digital checks for British and Irish passport holders can be done through a registered digital verification service provider, but the employer stays responsible. Under UK GDPR, personal data must be kept no longer than necessary, and a request from an employee for their data must be answered within one month, which can be extended in some cases. Since 5 February 2026, the UK rules on automated decisions require safeguards that let people get human intervention and contest a decision.',
        'In the EU, the AI Act’s rules for high-risk AI in employment apply from 2 December 2027, after the AI Omnibus amendments. Our workflows do not make the kinds of decisions those rules cover, but they keep a record of every automated step so you can show that. For the rules on hiring tools, see the [hiring rules on our HR and recruitment page](/products/ai-hr-recruitment). Agencies placing contractors can read about [AI automation for professional services firms](/industries/ai-automation-for-professional-services). Nothing here is legal advice; please confirm your own obligations with your advisers.',
      ],
      points: [
        { title: 'Deadlines Tracked', description: 'I-9, right to work and new hire reporting dates are tracked and alerted.' },
        { title: 'Keep-Until Dates', description: 'Each record gets a retention date based on your rules.' },
        { title: 'Deletion Reviewed', description: 'Records past their date are flagged to HR, who approves deletion.' },
        { title: 'A Log of Every Step', description: 'Automated steps are recorded so you can show what ran and why.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A 220-Person Company on Personio',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical project, not a client result. A 220-person software company with offices in London and Berlin uses Personio as its HR system, Microsoft 365 with Entra ID for identity, Slack for chat and a spreadsheet for laptops. HR emails IT about every joiner and leaver. A recent audit found former staff still active in Slack, and several people who had moved teams still in their old project groups.',
        'The project would run in three stages. First, Personio employments are sent to Entra ID through API-driven inbound provisioning, with a daily check that compares the two, and leavers are spotted from the termination date on an updated employment. Second, the leaving date schedules account disabling, file transfer and Slack deactivation through SCIM, and the laptop spreadsheet becomes a tracked equipment list. Third, role changes add and remove groups on the effective date, and UK right to work and German records get keep-until dates for HR to review. Our [business process automation service](/services/business-process-automation) covers the wider joiner-mover-leaver design across teams.',
      ],
      points: [
        { title: 'Stage 1: Records to Identity', description: 'Personio to Entra ID, with a daily comparison.' },
        { title: 'Stage 2: Leavers', description: 'Scheduled removal, file transfer and Slack deactivation.' },
        { title: 'Stage 3: Movers and Retention', description: 'Groups follow the role; records get keep-until dates.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI Employee Management Software Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not build payroll, attendance, time-off tracking, performance reviews or employee monitoring. We do not build tools that score, rank or rate employees, or that make decisions about pay, promotion, discipline or dismissal. We do not replace your HR system or your identity provider.',
        'If your company has a few dozen people, one HR system and an identity provider that already connect to each other, you may not need anything built. Switching on what you already pay for is the better first step, and the audit will tell you so. The same goes for companies that have not agreed who owns which employee details: automating an unclear process only spreads the confusion faster.',
      ],
      points: [
        { title: 'No Payroll or Time Tracking', description: 'Payroll, attendance and time-off stay in the tools built for them.' },
        { title: 'No Decisions About People', description: 'No scoring, ranking, monitoring or decisions about pay or jobs.' },
        { title: 'No Replacement Platforms', description: 'Your HR system and identity provider stay in place.' },
        { title: 'No Unclear Ownership', description: 'Who owns each detail is agreed before anything is automated.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI Employee Management Software Is For',
    items: [
      { title: 'HR and People Teams', description: 'Teams who want each change made once and every tool kept in step.' },
      { title: 'IT and Security Teams', description: 'Teams who want accounts driven by the HR record and leavers removed on time.' },
      { title: 'HR Operations Leads', description: 'Leads responsible for employee data management across several systems.' },
      { title: 'Growing Companies', description: 'Companies adding people and changing teams faster than records keep up.' },
      { title: 'Multi-Country Employers', description: 'Employers with different record and retention rules in each country.' },
      { title: 'Companies After a Merger', description: 'Businesses joining two sets of systems and cleaning up records.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'We build on your existing stack. HR systems, identity providers and apps are connected where each system offers an API or integration, confirmed during discovery. Identity changes use the provider’s own provisioning features first, and SCIM for apps that support it. Where a system has no usable connection, the step becomes a tracked task for a person.',
      'AI models read documents, match requests and draft notices. Alerts and tasks go to Slack or Microsoft Teams, and email runs through Outlook or Gmail. Every workflow runs in your accounts, with the access it needs and no more.',
    ],
    groups: [
      { label: 'HR Systems (Where an API Exists)', items: ['BambooHR', 'HiBob', 'Personio', 'Rippling', 'Workday'] },
      { label: 'Identity', items: ['Microsoft Entra ID', 'Okta', 'Google Workspace', 'SCIM'] },
      { label: 'Automation Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Communication', items: ['Slack', 'Microsoft Teams', 'Outlook', 'Gmail'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Data and Trackers', items: ['Airtable', 'SQL databases', 'REST APIs', 'Webhooks'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Companies Work With Clickmasters on Employee Records',
    intro: 'We automate the systems you already use, with HR kept in charge of every decision about people.',
    items: [
      { title: 'Built-In First', description: 'We switch on what your HR system and identity provider already include before building.' },
      { title: 'HR Stays in Charge', description: 'Decisions about people and pay are always made by people.' },
      { title: 'Rules in the Design', description: 'Deadlines, retention dates and access removal are built into the workflow.' },
      { title: 'You Own the Result', description: 'You own the workflows, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Employee Management Project Runs',
    intro:
      'Every project follows our six published steps, and you approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of where employee details live and how each change moves today. Where a process has steps that add nothing, we suggest simplifying it first, which is the idea behind [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    steps: [
      { title: 'Discovery', description: 'We trace where employee details live, how changes move, and which systems offer an API on your plan.' },
      { title: 'Strategy and Mapping', description: 'We agree the source for each detail, the approval points and the timing of each step.' },
      { title: 'Development', description: 'We build in your accounts, usually starting with leavers.' },
      { title: 'Testing', description: 'We test with sample joiners, movers and leavers, including back-dated changes and failed connections.' },
      { title: 'Deployment', description: 'The workflows go live in your environment, with documentation and access handed to your team.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'The free audit looks at your current process and tools, with no obligation to proceed.',
  },

  cta: {
    bandHeading: 'Find out where your employee records drift',
    heading: 'Book a Free Employee Management Audit',
    description:
      'We look at how joiners, movers and leavers move through your HR system, identity and apps today, show you where details drift or access lingers, and tell you what to automate first and what your tools already do.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Employee Management Software: Common Questions',
  faqSideText: 'Not sure whether to switch on what your HR system already has or build something new? Book a free audit and we will look at it with you.',
  faqs: [
    {
      question: 'What is AI employee management software?',
      answer:
        'It is the set of rules, workflows and AI assistants that keep employee records accurate and act on each change: setting up joiners, updating access for movers, removing access for leavers and tracking how long records are kept. HR approves the changes that need judgment.',
    },
    {
      question: 'Do I need to replace my HRIS?',
      answer:
        'Usually not. Your HR system stays the record of truth. We connect it to identity and other tools where each offers an API or integration, and switch on features you already pay for before building anything new.',
    },
    {
      question: 'What is the joiners, movers, leavers process?',
      answer:
        'It is the set of steps that follow the three main changes in a person’s time at a company: starting, changing role or team, and leaving. Each one needs records updated, access changed and tasks done by several teams.',
    },
    {
      question: 'How do you remove access when an employee leaves?',
      answer:
        'The leaving date in the HR system schedules everything: files are transferred, accounts are disabled at an agreed time on the last day, apps are deactivated, and a checklist records what was removed and when. HR can trigger immediate removal for urgent exits.',
    },
    {
      question: 'How do you automate employee record updates?',
      answer:
        'Changes are requested through one form, checked against the existing record and approved by HR. Once saved in the HR system, they are passed to identity and connected tools on the effective date, and a daily check catches anything that did not arrive.',
    },
    {
      question: 'Does it work with BambooHR, HiBob or Personio?',
      answer:
        'Yes, where your plan and permissions allow API access. Each sends changes differently, so we read its documentation first. Personio, for example, has no separate leaver event, so the workflow looks for a termination date on an updated employment.',
    },
    {
      question: 'How does it work with Microsoft Entra ID, Okta or Google Workspace?',
      answer:
        'The HR system drives identity. Entra ID and Okta both support HR-driven provisioning, and Entra can take workers from any system of record through its API. Some features need specific licences, which we check before designing anything.',
    },
    {
      question: 'Can AI make decisions about promotion, pay or dismissal?',
      answer:
        'Not in what we build. AI reads documents, matches requests and drafts notices. Decisions about pay, promotion, discipline and dismissal are made by people. EU rules treat AI used for those decisions as high-risk, and data protection law limits decisions based solely on automated processing.',
    },
    {
      question: 'How long should employee records be kept?',
      answer:
        'It depends on the record and the country. For example, US Form I-9 is kept three years after hire or one year after leaving, whichever is later, and UK right to work copies for the employment plus two years. We build keep-until dates from rules you confirm with your advisers.',
    },
    {
      question: 'Do you build payroll, attendance or performance tools?',
      answer:
        'No. Payroll, attendance, time-off tracking, performance reviews and employee monitoring are not what we build. Pay changes are passed to the person who runs payroll as a task.',
    },
    {
      question: 'How is this different from AI HR automation?',
      answer:
        'AI HR automation covers task-level admin such as onboarding paperwork, HR requests and policy questions. Employee management covers the record itself, the accounts that follow it, and what happens when people join, move and leave.',
    },
    {
      question: 'Who owns the automations, and who pays for the tools?',
      answer:
        'Your company owns the workflows, accounts and documentation. You pay your HR system, identity, platform and AI usage costs directly to the providers.',
    },
  ],
};
