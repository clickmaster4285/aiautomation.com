// content/products/ai-hr-recruitment/ai-hr-automation.ts
// Copy + SEO for /products/ai-hr-recruitment/ai-hr-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-ai-hr-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI HR automation", covered as HR SERVICE DELIVERY: employee questions answered from
//   approved policies, HR requests and cases, employee data requests, letters, policy acknowledgements,
//   communications, approvals, permissions, worker rules and metrics. Do NOT target terms owned elsewhere:
//   AI HR and recruitment automation (parent /products/ai-hr-recruitment); hiring, screening, interview
//   scheduling (sibling pages); employee records, lifecycle, joiners-movers-leavers, provisioning, offboarding,
//   HRIS integration, "AI HR software" (ai-employee-management-software). Link to them instead.
// - People policy (same as the parent): AI never scores, ranks, shortlists, disciplines or decides about a
//   person. Grievances, harassment, disciplinary matters, health and accommodation requests, pay disputes,
//   terminations and whistleblowing go straight to a person. Do not describe payroll processing, time and
//   attendance, performance reviews or employee monitoring as things we build.
// - Clickmasters sells no HR software; it builds on the client's HR system, chat and document tools. No
//   statistics about Clickmasters, prices, durations, testimonials, guarantees, certifications or legal advice.
//   Third-party prices are left out: billing bases only.
// - Third-party facts (Microsoft Employee Self-Service declarative agents, Copilot permissions, Restricted
//   Content Discovery, SharePoint Advanced Management, data access governance reports, Teams Approvals;
//   Workday Sana Self-Service Agent, skills and Workday Help; Personio Assistant; HiBob Bob Companion;
//   BambooHR Ask BambooHR; Rippling AI; Slack AI and Workflow Builder; Jira Service Management HR; Freshservice
//   HR; Google Gems and Gemini Notebook sharing; OpenAI and Anthropic business data use) and rules (GDPR Art 12(3),
//   15; UK GDPR Arts 12A, 15(1A), 5(1)(d); ERA 1996 s.1; CCPA employee exemption expiry; NLRA s.7; ESIGN 7001(a);
//   29 CFR 516.5–516.6; EU AI Act Annex III point 4, Art 26(7), Art 50(1), Art 4 and Art 113 as amended by
//   Regulation (EU) 2026/1744; EEOC AI documents removed) were opened on 10 December 2026 and are listed in the
//   package's 06 file and in content/products/sources.ts.
//   Not used: ServiceNow HR Service Delivery and Now Assist (site blocked), NLRB Stericycle standard (site
//   unreachable), California Labor Code 1198.5 and 226(b) (leginfo blocked), EU GDPR omnibus status (not
//   adopted as far as found), Workday Assistant status, BambooHR package for e-signatures, every statistic in
//   the search results.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_HR_AUTOMATION_PATH = '/products/ai-hr-recruitment/ai-hr-automation';

export const aiHrAutomationSeo: HubSeo = {
  name: 'AI HR Automation',
  path: AI_HR_AUTOMATION_PATH,
  title: 'AI HR Automation for HR Service Delivery | Clickmasters',
  description:
    'AI HR automation for HR service delivery: sourced policy answers, HR requests and cases, data requests, letters and acknowledgements, with HR deciding.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI HR & Recruitment', path: '/products/ai-hr-recruitment' },
    { name: 'AI HR Automation', path: AI_HR_AUTOMATION_PATH },
  ],
};

export const aiHrAutomationKeywords = [
  'AI HR automation',
  'HR workflow automation',
  'HR process automation',
  'how to automate HR tasks',
  'HR policy chatbot',
  'HR knowledge assistant',
  'employee self-service AI',
  'HR service delivery',
  'HR request management',
  'HR case management',
  'HR letter automation',
  'employment verification letter',
  'policy acknowledgement tracking',
  'HR approval workflow',
  'HR service metrics',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI HR and recruitment', href: '/products/ai-hr-recruitment', section: 'What Is AI HR Automation?' },
  { anchor: 'AI employee management software', href: '/products/ai-hr-recruitment/ai-employee-management-software', section: 'What Is AI HR Automation?' },
  { anchor: 'AI recruitment software', href: '/products/ai-hr-recruitment/ai-recruitment-software', section: 'What Is AI HR Automation?' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Three Tiers of HR Service Delivery' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'What AI HR Automation Covers' },
  { anchor: 'AI agents', href: '/solutions/ai-agents', section: 'Employee Self-Service AI Already Inside HR and Office Tools' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Permissions and Oversharing: What an HR Knowledge Assistant Can Find' },
  { anchor: 'business process automation', href: '/solutions/business-process-automation', section: 'HR Request Management and HR Case Management' },
  { anchor: 'AI document processing software', href: '/products/ai-document-data-intelligence/ai-document-processing-software', section: 'Employee Data Requests: A Deadline the Workflow Must Track' },
  { anchor: 'document automation', href: '/solutions/document-automation', section: 'HR Letter Automation, From Request to Signed Letter' },
  { anchor: 'AI workflow automation software', href: '/products/ai-workflow-business-process-automation/ai-workflow-automation-software', section: 'HR Approval Workflow: Rules Route, People Decide' },
  { anchor: 'AI resume screening software', href: '/products/ai-hr-recruitment/ai-resume-screening-software', section: 'Worker Rules: The EU AI Act and Telling Staff' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'Worker Rules: The EU AI Act and Telling Staff' },
  { anchor: 'AI automation for professional services', href: '/industries/ai-automation-for-professional-services', section: 'Example: A 180-Person Company With Two Offices' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Tools an HR Workflow Connects' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Tools an HR Workflow Connects' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Tools an HR Workflow Connects' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Tools an HR Workflow Connects' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How We Set Up AI HR Automation' },
] as const;

export const aiHrAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'AI HR Automation',
    heading: 'AI HR Automation for Employee Questions, Requests and Letters',
    accentWords: 4,
    subheading:
      'Most of an HR team’s week goes on service: the same policy questions, requests for letters, forms to chase, acknowledgements to collect and data requests with a legal deadline. AI HR automation can answer, route, draft and remind. It should never decide about a person. This page explains how to build that line into every workflow, and what to check in the HR tools you already pay for.',
    primaryCta: { text: 'Book a Free HR Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Seven Steps', href: '#how-it-works' },
    image: '/images/products/ai-hr-automation/og.webp',
    imageAlt:
      'AI HR automation explained by Clickmasters: policy answers with sources, HR requests and cases, employee data requests, letters, acknowledgements and approvals, with HR deciding',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Policy answers with sources', 'HR requests and cases', 'Data requests on time', 'Letters drafted for approval', 'Acknowledgements tracked', 'People decide about people'],
  },

  intro: {
    eyebrow: 'HR Service Delivery',
    heading: 'What Is AI HR Automation?',
    paragraphs: [
      'AI HR automation is the use of workflows and AI to run the service side of HR: answering employee questions from approved policies, taking in and routing HR requests, drafting standard letters, tracking who has read and accepted a policy, sending announcements, and keeping the deadlines on requests that have them. Rules handle the predictable steps, a model handles reading and drafting, and a named person in HR approves anything that matters. That split is the whole design.',
      'This page is one part of [AI HR and recruitment](/products/ai-hr-recruitment). Keeping each employee’s record accurate as people join, move and leave, and the accounts that follow it, is covered on [AI employee management software](/products/ai-hr-recruitment/ai-employee-management-software). Hiring, from application to offer, is covered on [AI recruitment software](/products/ai-hr-recruitment/ai-recruitment-software).',
      'We do not sell HR software. Most HR systems, chat tools and office suites now include an AI assistant of some kind, so the first question in any project is what you already license and how it handles permissions. We set up and connect those tools where they fit, build workflows around them where they do not, and spend most of the design time on the questions this page covers: which requests a machine may touch, what the assistant may see, and who signs off.',
    ],
    problems: [
      'HR answers the same policy questions every week, even though the answers are written down somewhere.',
      'Requests arrive by email, chat and corridor, with no owner, no status and no record.',
      'Letters are rebuilt by hand from old copies, so wording and figures drift.',
      'Nobody can say who has accepted the current version of a policy.',
      'An employee asks for a copy of their data, and the legal deadline is tracked in someone’s head.',
    ],
  },

  explainer: {
    eyebrow: 'Three Tiers',
    heading: 'Three Tiers of HR Service Delivery',
    paragraphs: [
      'HR service delivery is usually described in tiers, and the tiers are the simplest way to decide what to automate. Tier one is information: questions whose answers are already written in a policy or handbook. Tier two is transactions: requests with a known set of steps, such as a letter, a change of address or a form. Tier three is cases: anything that needs judgement, confidentiality or care.',
      'AI belongs mostly in tier one, where an [AI knowledge assistant](/services/ai-knowledge-assistants) answers from your own documents and shows the source. Workflows belong in tier two, with HR approving the output. Tier three belongs to people. Automation can log a tier-three case, acknowledge it and put it in front of the right person, but it should not read it for a verdict, draft a reply or suggest an outcome.',
    ],
    points: [
      { title: 'Tier 1: Answers', description: 'Policy and handbook questions, answered from approved documents with the source shown, and handed to HR when the documents are silent.' },
      { title: 'Tier 2: Requests', description: 'Letters, forms and routine changes, taken in once, routed by type, drafted from templates and approved by HR.' },
      { title: 'Tier 3: Cases', description: 'Grievances, health, conduct, pay disputes and anything sensitive, logged and passed straight to a named person.' },
      { title: 'One Front Door', description: 'One form or chat entry point for all three, so employees never need to know which tier their question is.' },
    ],
  },

  features: {
    eyebrow: 'What It Covers',
    heading: 'What AI HR Automation Covers',
    intro:
      'These are the HR process automation jobs that come up most in audits. Use them as a checklist when you look at a vendor’s assistant or a build. Connecting the HR system, chat tool and document store safely is often the longest part of the work; our [data and integration](/services/data-and-integration) service covers it.',
    items: [
      { title: 'Policy Answers With Sources', description: 'Answers come from approved HR documents, quote the policy they came from and say when no policy covers the question.' },
      { title: 'One Request Front Door', description: 'A single form or chat entry point logs every request with a type, an owner and a status.' },
      { title: 'Routing by Type and Country', description: 'Requests reach the right person, and answers come from the right policy, by request type, entity and location.' },
      { title: 'Sensitive Topics Diverted', description: 'Words that signal a grievance, health issue or complaint send the request straight to a person, unanswered.' },
      { title: 'Letters From Templates', description: 'Standard letters are drafted from approved templates and record data, then approved by HR before sending.' },
      { title: 'Data Request Tracking', description: 'Employee requests for their own data are logged with the legal deadline and the steps needed to answer them.' },
      { title: 'Acknowledgement Tracking', description: 'Who has received, read and accepted each version of each policy is recorded, with reminders.' },
      { title: 'Targeted Announcements', description: 'Messages written and approved once reach the right groups at the right time.' },
      { title: 'Approvals in Chat', description: 'Anything that needs sign-off waits for a named approver in Teams, Slack or email.' },
      { title: 'Unanswered-Question Log', description: 'Questions the assistant could not answer are collected, so HR can see where the handbook has gaps.' },
      { title: 'Permission Checks', description: 'The assistant can only see documents the employee could already open, and HR files are checked for oversharing first.' },
      { title: 'Service Metrics', description: 'Request age, reopened requests, letters issued and deadlines met, reported by type.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How to Automate HR Tasks',
    heading: 'How to Automate HR Tasks in Seven Steps',
    intro:
      'This is the order we follow. It starts with the documents and the rules, because an HR assistant is only as good as the policies it answers from and the permissions around them.',
    steps: [
      { title: '1. List the Requests', description: 'Collect a few months of HR emails and messages and sort them into answers, requests and cases. Count each type.' },
      { title: '2. Mark the No-Go Topics', description: 'Agree with HR which topics always go straight to a person. Write them down before anything is built.' },
      { title: '3. Fix the Source Documents', description: 'Give every policy an owner, a version date and a country or entity tag. Retire old copies so the assistant cannot find them.' },
      { title: '4. Check Permissions', description: 'Find HR folders that more people can open than should. Fix access before any assistant is connected.' },
      { title: '5. Build One Tier at a Time', description: 'Start with answers or with one request type, such as letters. Add the next only when the first is measured.' },
      { title: '6. Test With Real Questions', description: 'Run past questions through the assistant and past requests through the workflow, and have HR mark every answer right or wrong.' },
      { title: '7. Launch, Label and Review', description: 'Tell employees it is an AI assistant, give them a route to a person, and review a sample of answers every month.' },
    ],
  },

  benefits: {
    eyebrow: 'What Changes',
    heading: 'What HR Workflow Automation Changes for HR and Staff',
    intro:
      'The aim is not fewer people in HR. It is HR people spending their time on the conversations that need them, with the routine work done the same way every time.',
    items: [
      { title: 'Answers at Any Hour', description: 'Routine policy questions are answered at once, with a link to the policy itself.' },
      { title: 'Requests With an Owner', description: 'Every request has a status, so nothing waits unseen in a shared inbox.' },
      { title: 'Consistent Letters', description: 'Letters come from approved templates and current records, not from last year’s copy.' },
      { title: 'Deadlines Kept', description: 'Data requests and other dated tasks are tracked against the clock, with reminders before they are due.' },
      { title: 'Proof of Acceptance', description: 'HR can show who accepted which version of a policy, and when.' },
      { title: 'A Better Handbook', description: 'The log of unanswered questions shows exactly where policies are missing or unclear.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'People Decide About People',
    heading: 'What AI Does in HR Automation and What HR Decides',
    paragraphs: [
      'AI is useful in HR for three things: finding the paragraph that answers a question, reading a form or message to see what it is about, and drafting a standard document from a template. It is not used to judge people. Our workflows never score, rank, discipline or decide about an employee, and they do not draft replies to complaints. That is the same rule we apply across all our HR and hiring work.',
      'Every workflow also has a visible way out. An employee can always reach a person, an answer always shows its source, and anything the assistant is unsure about goes to HR rather than being guessed. HR owns the policies, the templates and the approval points, and can switch any automated step off.',
    ],
    aiDoes: [
      'Finds the policy passage that answers a question',
      'Sorts incoming requests by type and urgency',
      'Spots sensitive topics and diverts them to a person',
      'Drafts standard letters from approved templates',
      'Drafts announcements and reminders for approval',
      'Collects the questions it could not answer',
    ],
    peopleDo: [
      'Own every policy and template',
      'Approve letters and anything sent outside HR',
      'Handle grievances, health, conduct and pay disputes',
      'Answer data requests after reviewing what is released',
      'Make every decision about an employee',
    ],
  },

  spotlight: {
    eyebrow: 'Built-In Assistants',
    heading: 'Employee Self-Service AI Already Inside HR and Office Tools',
    paragraphs: [
      'Before building anything, check what you already license. As of December 2026, most HR systems and office suites offer employee self-service AI, and they differ mainly in where they read from and how they bill. Microsoft offers Employee Self-Service declarative agents inside Microsoft 365 Copilot. They draw HR knowledge from SharePoint and from ServiceNow knowledge articles, can get, create and update cases in ServiceNow HR Service Delivery, and support Workday self-service tasks. Microsoft says access is rolling out in waves. Usage is included in a Microsoft 365 Copilot licence when the agent acts as the signed-in employee; without that licence, it consumes Copilot Credits.',
      'Workday presents its AI as Sana. Its Self-Service Agent answers HR questions, summarises policies and, among its skills, lets employees request reference letters and submit support requests; it is billed through Workday Flex Credits. BambooHR’s Ask BambooHR answers questions from HR system data on Core, and from uploaded company documents such as handbooks on Pro. Personio Assistant answers according to each user’s permissions and can be connected to Confluence or SharePoint. HiBob’s Bob Companion answers HR and policy questions within existing permissions, and HiBob says it and its AI providers never use customer data to train models. Rippling says its AI runs on existing permissions and asks for approval before it takes an action. If none of these fits, a custom assistant or one of the [AI agents](/solutions/ai-agents) we build can sit on top of the same documents.',
    ],
    points: [
      { title: 'Where It Reads From', description: 'HR system data only, uploaded documents, or connected sites such as SharePoint and Confluence. This decides what it can answer.' },
      { title: 'Whose Permissions', description: 'Every vendor above says answers follow the user’s permissions. That only helps if the permissions are right.' },
      { title: 'How It Bills', description: 'Included in a licence tier, per credit or per use. Check which plan includes handbook answers.' },
      { title: 'What It Can Do', description: 'Answering is one thing. Creating cases, requesting letters or changing records needs separate testing and approval rules.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Wrong Answers',
      heading: 'When the HR Policy Chatbot Gets It Wrong',
      accentWords: 3,
      paragraphs: [
        'An HR policy chatbot will sometimes be wrong, and an employee who acts on its answer will reasonably treat it as HR’s answer. Most wrong answers trace back to the documents, not the model: two versions of the same policy, a UK policy answering a US question, a draft left in a shared folder, or a handbook that never covered the question at all. Fixing the sources prevents more errors than tuning the assistant.',
        'We design for that. The assistant answers only from documents HR has approved, names the policy and section it used, and says plainly when the documents do not cover a question, with a button to ask HR instead. Answers that touch pay, leave entitlements, notice or anything contractual carry a link to the policy itself. Every month HR reviews a sample of answers and the log of questions the assistant could not answer, and updates the documents rather than the prompts wherever it can.',
      ],
      points: [
        { title: 'Approved Sources Only', description: 'A named library of current policies, not the whole intranet or every shared drive.' },
        { title: 'One Version per Policy', description: 'Old versions are archived where the assistant cannot read them.' },
        { title: 'Country and Entity Tags', description: 'Each policy is tagged so a question is answered from the policy that applies to that employee.' },
        { title: 'Say When It Does Not Know', description: 'No answer is better than a confident wrong one. The question goes to HR with the employee’s wording.' },
        { title: 'Monthly Answer Review', description: 'HR marks a sample of answers right or wrong and fixes the source of each error.' },
      ],
    },
    {
      eyebrow: 'Permissions',
      heading: 'Permissions and Oversharing: What an HR Knowledge Assistant Can Find',
      accentWords: 5,
      paragraphs: [
        'An HR knowledge assistant can only be as private as the folders it reads. Microsoft says its Copilot only surfaces organisational data to which individual users have at least view permission. That sounds safe, but it means that if a salary spreadsheet or a disciplinary file sits in a folder everyone can open, the assistant can find it for anyone who asks the right question. Slack says the same of its AI: responses only include information available to the user. The assistant does not create the oversharing; it makes existing oversharing easy to find.',
        'So permissions come before the assistant. In Microsoft 365, data access governance reports help find sites with potentially overshared or sensitive content, and Restricted Content Discovery can keep chosen SharePoint sites out of organisation-wide search and Copilot responses while they are reviewed; it does not change the permissions themselves. In Google Workspace, anyone with access to a shared Gem can view the files uploaded to it, and viewers of a shared Gemini Notebook can read all of its sources, so HR files should never be loaded into a shared one. On the model side, OpenAI says it does not use data from its business plans or API for training by default, and Anthropic’s commercial terms say it may not train models on customer content from its services. Connecting these pieces safely is the work of our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Separate the Libraries', description: 'Policies the assistant may read are kept apart from case notes, personnel files and pay data.' },
        { title: 'Find Oversharing First', description: 'Run the access reports your platform offers, and fix wide-open HR folders before connecting anything.' },
        { title: 'Least Access for Workflows', description: 'Service accounts get only the folders and fields each workflow needs.' },
        { title: 'Business Terms Only', description: 'Models are used through business plans or APIs whose terms exclude training on your content.' },
        { title: 'No Shared Personal Copies', description: 'Staff are told not to load HR files into personal or shared AI notebooks and Gems.' },
      ],
    },
    {
      eyebrow: 'Requests and Cases',
      heading: 'HR Request Management and HR Case Management',
      accentWords: 6,
      paragraphs: [
        'HR request management covers the tier-two work: a request comes in, gets a type, an owner and a target date, and is tracked to done. HR case management covers tier three: confidential matters handled by a named person, with restricted access and a careful record. Many tools now do both. Workday Help is Workday’s case management system, with an AI layer it calls Sana Concierge. Atlassian offers HR service desk templates in Jira Service Management, now sold as part of its Service Collection. Freshworks offers Freshservice for HR, with case management, service levels and workflows that cover document generation, signing and approvals. Where a request is really a step in a longer process, such as a move between teams, it belongs in [business process automation](/solutions/business-process-automation).',
        'Whatever the tool, some requests should never be automated beyond logging and acknowledging them: grievances and complaints, harassment or bullying, disciplinary matters, health and adjustment requests, pay disputes, terminations, and whistleblowing. For these, the workflow records that a request arrived, tells the employee who will contact them, and puts it in front of the right person with restricted access. It does not summarise, classify the severity or draft a reply.',
      ],
      points: [
        { title: 'Request Types With Owners', description: 'Each type has a named owner, a target time and an escalation route.' },
        { title: 'Restricted Case Access', description: 'Tier-three cases are visible only to the people handling them.' },
        { title: 'Status for the Employee', description: 'The person who asked can see where their request stands without chasing.' },
        { title: 'No Machine Reading of Cases', description: 'Sensitive cases are routed by the employee’s choice of topic, not by a model reading the content.' },
      ],
    },
    {
      eyebrow: 'Data Requests',
      heading: 'Employee Data Requests: A Deadline the Workflow Must Track',
      accentWords: 6,
      paragraphs: [
        'Employees can ask for a copy of the personal data held about them, and HR is usually where those requests land. Under the EU GDPR, the reply is due without undue delay and within one month of receipt, extendable by two further months for complex or numerous requests, with the employee told of the extension within the first month. In the UK, the rules changed on 5 February 2026: the month now runs from the latest of receiving the request, any identity information asked for, and any fee, and the clock stops while the employer waits for clarification it reasonably needs. UK law now also limits the search to one that is reasonable and proportionate. In California, employees and job applicants count as consumers under the CCPA, because the exemption for employment information expired on 31 December 2022.',
        'This is a good use of a workflow and a poor use of a model. The workflow logs the request, records the dates that start and pause the clock, sends reminders, lists the systems to search, and collects what each system owner returns. A person reviews everything before it is released, because records about one employee often mention others. Reading and sorting the collected files can use the same methods as our [AI document processing software](/products/ai-document-data-intelligence/ai-document-processing-software), with a person checking every page.',
      ],
      points: [
        { title: 'Dates Recorded', description: 'Received, identity confirmed, clarification asked and answered, all stored with the request.' },
        { title: 'Deadline Reminders', description: 'Owners are reminded well before the deadline, and HR before any extension notice is due.' },
        { title: 'Systems Checklist', description: 'Each request lists the systems to search and who owns each one.' },
        { title: 'Human Release', description: 'Nothing is sent to the employee until a person has reviewed it.' },
      ],
    },
    {
      eyebrow: 'Letters',
      heading: 'HR Letter Automation, From Request to Signed Letter',
      accentWords: 6,
      paragraphs: [
        'HR letter automation is one of the easiest wins, because the letters are standard and the data already sits in the HR system. An employment verification letter, a reference confirming dates of employment, a salary confirmation for a mortgage lender, or a visa support letter all follow a template. The workflow takes the request, checks who it is for, fills the template from the current record, and puts the draft in front of HR to approve and sign. Generating documents like these from templates is the core of our [document automation](/solutions/document-automation) work.',
        'Two checks matter. Before pay or other personal details go to a third party such as a lender or landlord, the workflow confirms the employee asked for it and agreed to what is shared. And letters that are contractual, such as a written statement of employment terms, need the most care: in the UK, the written statement of particulars must be given no later than the first day of employment. Automation can make sure the right template is drafted in time; HR decides what it says.',
      ],
      points: [
        { title: 'Approved Templates Only', description: 'Each letter type has one template owned by HR, with version dates.' },
        { title: 'Data From the Record', description: 'Names, dates and figures come from the HR system, not from old letters.' },
        { title: 'Consent Before Disclosure', description: 'Pay and personal details go to third parties only when the employee has asked.' },
        { title: 'Signed and Filed', description: 'Approved letters are signed, sent and filed with the request.' },
      ],
    },
    {
      eyebrow: 'Acknowledgements',
      heading: 'Policy Acknowledgement Tracking and Employee Communications',
      accentWords: 3,
      paragraphs: [
        'Policy acknowledgement tracking answers a question auditors, insurers and courts ask: did this person receive and accept this version of this policy? A workflow sends each new or changed policy to the people it applies to, records who opened and accepted it and when, reminds those who have not, and reports the gaps to HR. In the US, the ESIGN Act says a signature or record may not be denied legal effect solely because it is electronic. In Microsoft Teams, the Approvals app can collect e-signatures through a third-party provider, which needs its own licence and stores the signed records in that provider’s cloud.',
        'Announcements follow the same pattern: written once, approved by HR, sent to the right groups at the right time, and logged. Policy wording itself stays with HR and its advisers. In the US, for example, Section 7 of the National Labor Relations Act protects employees’ right to act together for mutual aid or protection, so rules about what staff may discuss are a matter for legal review, not a template.',
      ],
      points: [
        { title: 'Version-Level Records', description: 'Acceptance is recorded against a specific policy version, not just a policy name.' },
        { title: 'Reminders, Then HR', description: 'People who have not accepted are reminded, then listed for HR to follow up.' },
        { title: 'Groups by Rule', description: 'Messages reach people by location, team or entity, from HR system data.' },
        { title: 'Approved Wording', description: 'Every announcement is approved before the workflow sends it.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'HR Approval Workflow: Rules Route, People Decide',
      accentWords: 4,
      paragraphs: [
        'An HR approval workflow sends a request to the right person, in the right order, and records the answer. Most of the tools HR teams already use can do this. Microsoft Teams Approvals offers templates and shows approvals created in Power Automate, and stores approvals where only the people on the approval and a tenant admin can access them. Slack’s Workflow Builder can show a form and pause a workflow until someone clicks a button. Our page on [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software) compares the wider platforms.',
        'The rules that make approvals stand up later are simple. The approver is chosen by rule, from request type, entity and amount, not by whoever is free. The approver sees the draft and the record it came from. Every approval needs a backup for absences. And the decision, with the time and the version approved, is kept with the request.',
      ],
      points: [
        { title: 'Approvers by Rule', description: 'Request type, entity and value decide who approves, and the rules are written down.' },
        { title: 'Evidence on Screen', description: 'The approver sees the draft and the source record side by side.' },
        { title: 'Backups and Reminders', description: 'Waiting approvals are chased, then passed to a backup after a set time.' },
        { title: 'Decision Kept', description: 'Who approved what, when, and which version, is stored with the request.' },
      ],
    },
    {
      eyebrow: 'Worker Rules',
      heading: 'Worker Rules: The EU AI Act and Telling Staff',
      accentWords: 5,
      paragraphs: [
        'The EU AI Act treats AI used to make decisions affecting work relationships, promotion or termination, to allocate tasks based on behaviour or personal traits, or to monitor and evaluate workers, as high-risk (Annex III, point 4). After the Digital Omnibus on AI, Regulation (EU) 2026/1744, those obligations apply from 2 December 2027. Employers using such a system will have to inform workers’ representatives and the affected workers before putting it into use (Article 26(7)). The HR service workflows on this page are built to stay outside that category: they answer, route and draft, and do not evaluate or decide about anyone. Hiring tools are a different matter, covered on [AI resume screening software](/products/ai-hr-recruitment/ai-resume-screening-software).',
        'Two other rules apply more widely. Under Article 50(1), providers of AI systems that interact with people must design them so people are told they are talking to an AI, unless that is obvious; we label every HR assistant clearly. And Article 4, as amended in 2026, asks providers and deployers to take measures to support the AI literacy of staff who use AI systems. In the US, the EEOC’s technical-assistance documents on AI in employment are no longer on its website, but its strategic enforcement plan still lists the use of technology that contributes to discrimination as a focus. If you need a staff AI policy or training plan first, our [AI strategy advisory](/services/ai-strategy-advisory) covers it.',
      ],
      points: [
        { title: 'Stay Out of Evaluation', description: 'No scoring, ranking, task allocation by traits or monitoring of staff.' },
        { title: 'Label the Assistant', description: 'Employees are told they are using an AI assistant and how to reach a person.' },
        { title: 'Talk to Staff Early', description: 'Employee representatives are told what the assistant does before launch, even where no law requires it.' },
        { title: 'Train the Approvers', description: 'People who approve AI drafts learn what it gets wrong.' },
      ],
    },
    {
      eyebrow: 'Metrics',
      heading: 'HR Service Metrics That Show Whether It Works',
      accentWords: 4,
      paragraphs: [
        'A count of chatbot conversations says little. HR service metrics should show whether employees got a right answer or a finished request, and whether HR got time back. Measure a few weeks of the manual process before launch, so there is a baseline.',
        'Keep records only as long as you need them. Request logs often hold personal data, and the GDPR requires personal data to be accurate and kept up to date. US employers also have their own record periods, such as payroll records for at least 3 years under federal wage and hour rules, which HR systems already handle. A service log should have its own retention period, agreed with HR.',
      ],
      points: [
        { title: 'Right-Answer Rate', description: 'From HR’s monthly review of a sample of assistant answers, not from thumbs-up clicks.' },
        { title: 'Handed to HR', description: 'How many questions the assistant passed on, and why, by topic.' },
        { title: 'Request Age by Type', description: 'Time from request to done, and the oldest open item in each queue.' },
        { title: 'Reopened Requests', description: 'Requests that came back because the first answer did not settle them.' },
        { title: 'Deadlines Met', description: 'Data requests and other dated tasks answered on time.' },
        { title: 'Acknowledgement Gaps', description: 'People who have not accepted the current version of each policy.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A 180-Person Company With Two Offices',
      accentWords: 3,
      paragraphs: [
        'An illustration, not a client case. A 180-person firm has offices in London and Boston and runs on Microsoft 365 with Teams. Two HR people answer the same questions about leave, expenses and benefits, rebuild employment verification letters from old copies, and chase policy sign-offs by email before every insurance renewal. The first data access request they received was answered on the last day.',
        'The first month is spent on documents and permissions. Policies are moved into one HR library, each with an owner, a version date and a UK or US tag. A data access governance report shows that an old HR folder with salary files is open to all staff; access is fixed before anything is connected. Then a Teams assistant answers from the HR library only, names its source, and hands anything unanswered to HR. A request form covers letters, data requests and general questions, with sensitive topics routed straight to the HR lead. Letters are drafted from templates and approved in Teams. Policy acknowledgements are tracked by version. Nothing in the workflow decides anything about an employee. Firms in similar sectors will find more on [AI automation for professional services](/industries/ai-automation-for-professional-services).',
      ],
      points: [
        { title: 'Starting Point', description: 'Repeated questions, hand-built letters, sign-offs by email, a data request handled late.' },
        { title: 'Fixed First', description: 'One tagged policy library and an overshared salary folder closed.' },
        { title: 'Where AI Fits', description: 'Answering from the library with sources, sorting requests and drafting letters.' },
        { title: 'What Stays Human', description: 'Approving letters, sensitive cases, data request releases and every decision about staff.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When AI HR Automation Is the Wrong Project',
      accentWords: 4,
      paragraphs: [
        'AI HR automation needs written policies and a steady volume of the same requests. If your handbook is out of date or missing, write it first; an assistant that answers from bad documents spreads the errors faster. If HR receives a handful of requests a week, a shared form and a checklist may be all you need.',
        'It is also the wrong tool for judgement. We do not build systems that screen, score or rank people, monitor staff, decide pay or allocate work by personal traits, and we do not automate replies to complaints, grievances or health matters. If what you need is a better hiring process or cleaner employee records, the sibling pages linked above are the better starting point.',
      ],
      points: [
        { title: 'No Written Policies', description: 'Write and approve the handbook first; then automate answers from it.' },
        { title: 'Very Low Volume', description: 'A form, a template folder and a checklist may be enough.' },
        { title: 'Decisions About People', description: 'Out of scope: screening, scoring, monitoring, pay and conduct decisions.' },
        { title: 'Sensitive Replies', description: 'Complaints, grievances and health matters are answered by people only.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who AI HR Automation Is For',
    items: [
      { title: 'Small HR Teams', description: 'One to five people serving a growing company, where routine questions crowd out everything else.' },
      { title: 'Multi-Country Employers', description: 'Companies whose staff need answers from the policy that applies where they work.' },
      { title: 'Microsoft 365 and Slack Users', description: 'Teams that want an assistant where staff already work, with permissions checked first.' },
      { title: 'HR System Owners', description: 'Companies on Workday, BambooHR, Personio, HiBob or Rippling deciding whether the built-in AI is enough.' },
      { title: 'Regulated Employers', description: 'Businesses that must show policy acceptance, data request handling and a record of approvals.' },
      { title: 'Founder-Led HR', description: 'Founders and operations managers who handle HR alongside everything else.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Tools an HR Workflow Connects',
    paragraphs: [
      'HR workflow automation connects the tools HR already uses rather than adding another platform. We build workflows in [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) or Power Automate, connect assistants to an approved policy library, and use the HR system’s own API where one exists. For older systems with no API, [robotic process automation](/services/robotic-process-automation) can work through the screens.',
      'What connects in your stack, and with what permissions, is confirmed during the audit. If the built-in assistant in your HR system or office suite covers what you need, we will say so and help you set it up rather than build something new.',
    ],
    groups: [
      { label: 'Where Staff Ask', items: ['Microsoft Teams', 'Slack', 'Intranet pages', 'Request forms', 'Email'] },
      { label: 'HR Systems', items: ['Workday', 'BambooHR', 'Personio', 'HiBob', 'Rippling'] },
      { label: 'Policy Libraries', items: ['SharePoint', 'Confluence', 'Google Drive', 'Notion'] },
      { label: 'Requests and Cases', items: ['Jira Service Management', 'Freshservice', 'Workday Help', 'Airtable'] },
      { label: 'Workflow and Approvals', items: ['n8n', 'Make', 'Zapier', 'Power Automate', 'Teams Approvals', 'Slack Workflow Builder'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Build HR Automation With Clickmasters',
    intro:
      'Clickmasters is an AI automation agency. We do not sell HR software, so we can recommend the assistant you already license, a workflow around it, or a custom build, and we build on tools you own.',
    items: [
      { title: 'People Decide About People', description: 'Our HR workflows never score, rank or decide about an employee.' },
      { title: 'Documents and Permissions First', description: 'Policy sources and folder access are fixed before any assistant is connected.' },
      { title: 'Tested on Your Questions', description: 'HR marks real past questions right or wrong before launch, and a sample every month after.' },
      { title: 'Sensitive Topics Diverted', description: 'Grievances, health and conduct go straight to a person, unread by a model.' },
      { title: 'Deadlines Built In', description: 'Data requests and other dated tasks are tracked against the clock.' },
      { title: 'You Own Everything', description: 'Workflows and documentation are handed over. You pay platform and AI usage costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How We Set Up AI HR Automation',
    intro:
      'We start with the requests that take most of HR’s time, and with the documents and permissions behind them. It begins with a [free automation audit](/free-automation-audit), and you approve a written plan before anything is built.',
    steps: [
      { title: 'Free Audit', description: 'We sort a sample of HR requests by tier and type, and check what your HR system and office suite already offer.' },
      { title: 'No-Go List and Rules', description: 'Topics that always go to a person, approvers, templates and deadlines are agreed in writing.' },
      { title: 'Documents and Access', description: 'Policies get owners, versions and tags; overshared HR folders are found and fixed.' },
      { title: 'Build', description: 'The assistant, request form, letter workflow and trackers are built in your tools.' },
      { title: 'Test With HR', description: 'Past questions and requests are run through, and HR marks every result.' },
      { title: 'Launch and Review', description: 'Staff are told what the assistant is and how to reach a person; answers are reviewed monthly.' },
    ],
    note: 'Your written quote sets out the workflows in scope, the platforms involved, deliverables, usage costs and a timeline for each stage.',
  },

  cta: {
    bandHeading: 'See which HR requests can run on their own',
    heading: 'Give Your HR Team Its Week Back',
    description:
      'Book a free, no-obligation HR automation audit. We will sort your HR requests by type, check what your current tools already do, and show you where automation would help and where a person should stay in charge.',
    primary: { text: 'Book a Free Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI HR Automation: Common Questions',
  faqSideText: 'Not sure which HR requests to automate first? Book a free audit and we will sort them with you.',
  faqs: [
    {
      question: 'What is AI HR automation?',
      answer:
        'It is the use of workflows and AI to run the service side of HR: answering policy questions from approved documents, routing requests, drafting standard letters, tracking acknowledgements and keeping deadlines. HR approves what matters and makes every decision about people.',
    },
    {
      question: 'Which HR tasks should we automate first?',
      answer:
        'Usually the most repeated: policy questions that already have written answers, and standard letters such as employment verification. Sort a few months of HR requests by type first; the counts show where to start.',
    },
    {
      question: 'Can an HR policy chatbot give wrong answers?',
      answer:
        'Yes. Most wrong answers come from out-of-date or conflicting documents. Limit the chatbot to approved, versioned policies, make it show its source and say when it does not know, and have HR review a sample of answers every month.',
    },
    {
      question: 'Will the assistant show employees files they should not see?',
      answer:
        'Assistants such as Microsoft Copilot follow existing permissions, so they can surface anything a user could already open. Find and fix overshared HR folders before connecting an assistant, and keep policies separate from personnel files.',
    },
    {
      question: 'Do we need new HR software?',
      answer:
        'Often not. Many HR systems and office suites now include an employee assistant. Check which plan includes handbook answers, where it reads from and how it bills before buying or building anything.',
    },
    {
      question: 'Which HR requests should never be automated?',
      answer:
        'Grievances, harassment, disciplinary matters, health and adjustment requests, pay disputes, terminations and whistleblowing. The workflow can log them and tell the employee who will be in touch, but a person handles everything else.',
    },
    {
      question: 'Can it handle employee requests for their own data?',
      answer:
        'It can track them: log the request, record the dates that start or pause the deadline, remind owners and collect records from each system. A person reviews everything before it is released.',
    },
    {
      question: 'Can AI write employment verification letters?',
      answer:
        'It can draft them from an approved template and the current HR record. HR approves and signs each one, and details go to a lender or landlord only when the employee asked for that.',
    },
    {
      question: 'How do we track who has accepted a policy?',
      answer:
        'A workflow sends each policy version to the people it applies to, records who accepted it and when, sends reminders and reports the gaps to HR. Electronic acceptance is generally valid, but check any special rules for your country.',
    },
    {
      question: 'Does the EU AI Act apply to HR assistants?',
      answer:
        'AI used to evaluate workers or decide about their jobs is high-risk under the Act, with those duties applying from 2 December 2027. Assistants that only answer policy questions and draft letters are designed to stay outside that, but must still tell people they are AI.',
    },
    {
      question: 'Is employee data used to train AI models?',
      answer:
        'Not with business plans used correctly. OpenAI and Anthropic say business and API data is not used for training by default. We use those terms and check each HR vendor’s own statement.',
    },
    {
      question: 'How do we get started?',
      answer:
        'Book a free audit. We sort your HR requests, check what your tools already offer, agree the first workflow and send a written quote covering scope, platforms, deliverables, usage costs and timeline.',
    },
  ],
};
