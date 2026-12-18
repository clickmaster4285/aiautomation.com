// content/products/ai-workflow-business-process-automation/enterprise-workflow-automation.ts
// Copy + SEO for /products/ai-workflow-business-process-automation/enterprise-workflow-automation.
// Rewritten 11 December 2026. Package: content/seo-content/products-enterprise-workflow-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Focus is the MECHANICS of workflows that cross departments in large organisations: systems of record and
//   step ownership, approval chains and delegation, segregation of duties between building, approving and
//   deploying, change control for workflows that touch financial reporting, environments and deployment,
//   emergency changes, API limits and throughput, duplicate and out-of-order events, service-account ownership,
//   scaling, and third-party resilience. Owned elsewhere: enterprise-ai-automation-solutions owns the PROGRAM
//   (centre of excellence, intake and portfolio, per-platform enterprise controls such as SSO and audit logs,
//   private cloud AI, security reviews); the parent owns the general governance list and platform billing;
//   business-process-automation-software owns long-running cases, SLAs and versioning of running cases;
//   end-to-end-ai-automation owns delivery, test environments and rollback plans for single projects.
// - No certifications, uptime or scalability guarantees. Rules are described, not compliance claimed.
// - Vendor facts are dated and sourced (Microsoft, Workday, Oracle NetSuite, Stripe, n8n, Make, Zapier). NOT stated
//   (unverified on 11 Dec 2026): Salesforce API limits and event replay, SAP workflow and integration details,
//   ServiceNow delegation, PCAOB AS 2201 paragraphs, ISO 27001 control text. No prices, no statistics.
// - No testimonials, client names or guarantees. Not legal advice. The worked example is an illustration.
// - Third-party facts were opened on 11 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const ENTERPRISE_WORKFLOW_AUTOMATION_PATH =
  '/products/ai-workflow-business-process-automation/enterprise-workflow-automation';

export const enterpriseWorkflowAutomationSeo: HubSeo = {
  name: 'Enterprise Workflow Automation',
  path: ENTERPRISE_WORKFLOW_AUTOMATION_PATH,
  title: 'Enterprise Workflow Automation That Holds Up | Clickmasters',
  description:
    'Enterprise workflow automation across departments: systems of record, approval chains and delegation, separation of duties, change control and API limits.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'AI Workflow & Business Process Automation', path: '/products/ai-workflow-business-process-automation' },
    { name: 'Enterprise Workflow Automation', path: ENTERPRISE_WORKFLOW_AUTOMATION_PATH },
  ],
};

export const enterpriseWorkflowAutomationKeywords = [
  'enterprise workflow automation',
  'cross-department workflow automation',
  'enterprise process automation',
  'system of record',
  'approval chain',
  'approval delegation',
  'segregation of duties',
  'automation change control',
  'emergency changes',
  'deployment pipelines',
  'API rate limits',
  'duplicate events',
  'service accounts',
  'workflow audit trail',
  'how to automate workflows across departments',
];

// Contextual internal links used in the copy below (all indexable; checked 11 Dec 2026).
export const internalLinks = [
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'What Is Enterprise Workflow Automation?' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'What Is Enterprise Workflow Automation?' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'One System of Record per Fact' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What We Build Into Enterprise Workflows' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Where AI Fits in an Enterprise Workflow' },
  { anchor: 'business process automation software', href: '/products/ai-workflow-business-process-automation/business-process-automation-software', section: 'Approval Chains and Delegation at Scale' },
  { anchor: 'AI accounting automation', href: '/products/ai-finance-accounting/ai-accounting-automation', section: 'Change Control for Workflows That Touch the Books' },
  { anchor: 'end-to-end AI automation', href: '/products/general-ai-automation/end-to-end-ai-automation', section: 'Environments and Deployment Pipelines' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'API Rate Limits and Throughput' },
  { anchor: 'invoice automation', href: '/solutions/invoice-automation', section: 'Duplicate Events and Out-of-Order Messages' },
  { anchor: 'AI task automation', href: '/products/ai-workflow-business-process-automation/ai-task-automation', section: 'Service Accounts and Ownership at Scale' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Systems Enterprise Workflows Connect' },
  { anchor: 'intelligent process automation', href: '/products/ai-workflow-business-process-automation/intelligent-process-automation', section: 'Systems Enterprise Workflows Connect' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Systems Enterprise Workflows Connect' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Systems Enterprise Workflows Connect' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Systems Enterprise Workflows Connect' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Automation Platforms as Third-Party Dependencies' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an Enterprise Workflow Project Starts' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How an Enterprise Workflow Project Starts' },
] as const;

export const enterpriseWorkflowAutomation: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'Enterprise Workflow Automation',
    heading: 'Enterprise Workflow Automation That Holds Up Across Departments',
    accentWords: 3,
    subheading:
      'When a workflow crosses procurement, finance, IT and HR, the hard problems are not the steps. They are who owns each piece of data, who may approve when the approver is away, who may change the workflow, what happens when an API says slow down, and how the same event is never processed twice. This guide covers those mechanics.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/enterprise-workflow-automation/og.webp',
    imageAlt:
      'Enterprise workflow automation explained by Clickmasters: systems of record, approval chains and delegation, separation of duties, change control, API limits and duplicate events',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['One system of record', 'Approval chains', 'Separated duties', 'Controlled changes', 'Limits respected', 'Events processed once'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is Enterprise Workflow Automation?',
    paragraphs: [
      'Enterprise workflow automation is automation of work that crosses departments and systems in a large organisation: a purchase request that starts with a manager, passes through procurement and finance, and ends in the ERP; a new joiner who needs an HR record, accounts from IT and equipment from facilities. Each department has its own system, its own rules and its own idea of who should approve what. The workflow has to respect all of them, at volume, for years.',
      'At small scale, an automation that mostly works is fine. At enterprise scale, the edge cases are daily events. Approvers go on leave every week. APIs throttle busy integrations. Events arrive twice. Auditors ask who changed a workflow that posts journals. Staff who built automations move on. Enterprise process automation is the discipline of handling these mechanics on purpose rather than discovering them in production.',
      'This page is one part of our [AI workflow and business process automation](/products/ai-workflow-business-process-automation) work. Running automation as an organisation-wide programme, with a centre of excellence, intake and platform controls, is covered on our [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions) page. This page goes into the workflows themselves.',
    ],
    problems: [
      'Two systems disagree about the same supplier or employee.',
      'Approvals stall whenever someone is on leave.',
      'The person who built a workflow also deploys it alone.',
      'Changes reach production without anyone approving them.',
      'Integrations fail at month-end when volumes peak.',
      'The same invoice or order is processed twice.',
    ],
  },

  explainer: {
    eyebrow: 'Ownership',
    heading: 'One System of Record per Fact',
    paragraphs: [
      'Every fact a workflow uses needs one system of record: the place that holds the true value and the team that owns it. The employee’s manager lives in the HR system. The supplier’s bank details live in the ERP and belong to finance. The cost centre structure lives in finance too. A workflow reads from the system of record and writes back to it; it never keeps its own copy that slowly drifts. Where two systems hold the same fact, one is named the source and the other is updated from it.',
      'Most cross-department workflow automation failures trace back to this. An approval routes to a manager who left months ago because the workflow used a stale list. A payment goes to old bank details because a copy was never updated. We list every fact the workflow uses, its system of record and its owner before building anything, and agree what happens when the source is unavailable. Connecting systems so they agree is part of our [data and integration](/services/data-and-integration) work.',
    ],
    points: [
      { title: 'One Source', description: 'Each fact has one home.' },
      { title: 'Named Owner', description: 'A team responsible for it.' },
      { title: 'Read, Not Copied', description: 'No private copies that drift.' },
      { title: 'Write Back', description: 'Results returned to the source.' },
      { title: 'Outages Planned', description: 'What to do when it is down.' },
    ],
  },

  features: {
    eyebrow: 'What We Build',
    heading: 'What We Build Into Enterprise Workflows',
    intro:
      'We build cross-department workflows in the platforms you already run and connect the systems around them with [AI workflow automation](/services/ai-workflow-automation). Every workflow has a business owner, a technical owner, a documented change route and a workflow audit trail showing who approved each step.',
    items: [
      { title: 'Data Ownership Map', description: 'System of record for every fact.' },
      { title: 'Approval Chains', description: 'Routing from the org structure.' },
      { title: 'Delegation Rules', description: 'Cover without self-approval.' },
      { title: 'Separated Duties', description: 'Builders, approvers, deployers.' },
      { title: 'Change Control', description: 'Recorded, tested, approved.' },
      { title: 'Environments', description: 'Development, test and production.' },
      { title: 'Limit Handling', description: 'Retries that respect throttling.' },
      { title: 'Idempotency', description: 'Each event processed once.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Purchase Request, Four Departments',
    intro: 'A manager requests new laboratory equipment. This is the path the request follows in a typical enterprise set-up.',
    steps: [
      { title: 'Request Raised', description: 'Form with cost centre from finance’s list.' },
      { title: 'Chain Built', description: 'Approvers drawn from the HR structure.' },
      { title: 'Manager Approves', description: 'Or a delegate who is not the requester.' },
      { title: 'Procurement Reviews', description: 'Supplier checked in the ERP.' },
      { title: 'Finance Approves', description: 'Budget limit by amount band.' },
      { title: 'Order Created', description: 'Written once to the ERP, with a unique key.' },
      { title: 'IT Notified', description: 'Asset record prepared for delivery.' },
      { title: 'Trail Kept', description: 'Every decision recorded outside the platform.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Well-Built Enterprise Process Automation Gives You',
    intro: 'Enterprise process automation built on these mechanics keeps working at volume and stands up when someone asks how it works.',
    items: [
      { title: 'Consistent Data', description: 'Systems agree with each other.' },
      { title: 'Approvals Keep Moving', description: 'Delegation without loopholes.' },
      { title: 'Audit-Ready Changes', description: 'Who changed what, approved by whom.' },
      { title: 'Stable at Peaks', description: 'Limits handled, not hit blindly.' },
      { title: 'No Double Processing', description: 'Duplicates caught by design.' },
      { title: 'Ownership Survives Turnover', description: 'Service accounts, not people.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Fits in an Enterprise Workflow',
    paragraphs: [
      'AI is useful in enterprise workflows at the points where unstructured input meets structured systems: reading an emailed request into a form, classifying a free-text ticket, summarising a long case for an approver, or drafting the reason for a rejection. It does not belong in the mechanics described on this page. Routing, approval limits, delegation, duplicate checks and deployments are exact rules, and they must behave the same way every time so they can be tested and audited.',
      'So AI prepares and people or rules decide. An AI step never approves, never changes master data such as bank details, and never deploys anything. Its output is checked by rules or a named person, and its use is recorded on the case. How we decide which steps run alone and which need a person is set out on our [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) page.',
    ],
    aiDoes: [
      'Reads emailed requests into forms',
      'Classifies free-text tickets',
      'Summarises cases for approvers',
      'Drafts rejection reasons',
      'Flags unusual requests for review',
      'Summarises workflow performance',
    ],
    peopleDo: [
      'Own each workflow and its data',
      'Approve within their delegated limits',
      'Approve changes to workflows',
      'Deploy through controlled pipelines',
      'Change master data in its source',
      'Investigate exceptions and incidents',
    ],
  },

  spotlight: {
    eyebrow: 'Approvals',
    heading: 'Approval Chains and Delegation at Scale',
    paragraphs: [
      'An approval chain sends a request up the organisation until someone with enough authority approves it. Workday describes an approval chain step that continues up the chain until it reaches the top or meets an exit condition, routed by position by default. That only works if the chain comes from the system of record for reporting lines, kept current, with amount bands that say how far up a request must go. We build chains from the HR system and the delegated authority policy, never from a list inside the workflow.',
      'Approval delegation is where controls quietly fail. Power Automate lets the person who receives an approval reassign it, but not the requester, who must cancel and resubmit. Workday lets users delegate the initiation of business processes when the security policy allows it, and routes to an alternate delegate when rules prevent routing to the first. The rules we add are simple: no one approves their own request, even as someone’s delegate; delegations have an end date; and every delegated approval records both names. Approvals also cannot wait forever. Microsoft’s own pages give an approval flow about four weeks before it fails, so escalation is designed well inside that. Long-running approval cases are covered on our [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software) page.',
    ],
    points: [
      { title: 'Chain From HR', description: 'Reporting lines from the source.' },
      { title: 'Amount Bands', description: 'How far up each request goes.' },
      { title: 'No Self-Approval', description: 'Even through delegation.' },
      { title: 'Dated Delegations', description: 'Every delegation ends.' },
      { title: 'Escalate Early', description: 'Inside platform time limits.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Duties',
      heading: 'Segregation of Duties in Building and Deploying Automations',
      accentWords: 3,
      paragraphs: [
        'Segregation of duties applies to the automations themselves, not only to the business steps they run. NIST’s security controls ask organisations to identify and document the duties of individuals and define access to support separation of duties. For financial firms in the EU, the technical standards under DORA require ICT change procedures to include mechanisms that keep the people who approve changes independent of those who request and implement them. An automation that posts journals or pays suppliers is exactly that kind of ICT change.',
        'In practice, the person who builds a workflow does not approve its release, and neither of them changes production by hand. Power Platform supports this with delegated deployments, where a pipeline stage deploys as a service principal or stage owner instead of the maker, every delegated deployment waits for approval, and approvers are told to review the sharing and security roles being granted. We set up the same separation in whatever platform you run: builders work in development, an independent approver signs off, and a controlled pipeline deploys.',
      ],
      points: [
        { title: 'Builder', description: 'Works in development only.' },
        { title: 'Approver', description: 'Independent of the builder.' },
        { title: 'Deployer', description: 'A pipeline, not a person’s login.' },
        { title: 'Recorded', description: 'Every step of every release.' },
      ],
    },
    {
      eyebrow: 'Changes',
      heading: 'Change Control for Workflows That Touch the Books',
      accentWords: 3,
      paragraphs: [
        'Automation change control matters most where workflows affect financial reporting. The SEC’s guidance on management’s report on internal control notes that controls may be automated, that automated controls depend on IT general controls, and names program changes and access to programs and data among the areas management may need to evaluate. A workflow that matches invoices, posts accruals or calculates commissions is an automated control, and changing it is a program change. NIST’s configuration change control lists the steps: decide which changes are controlled, review and approve them, document the decision, implement only approved changes and keep records.',
        'Our change route for these workflows is short but firm: a ticket describing the change and its reason, a test in a non-production environment with evidence attached, approval by the business owner and an independent reviewer, deployment through the pipeline, and a check after release. The ticket, test evidence and approvals are kept together, so a year later anyone can see why the workflow behaves as it does. Workflows inside the finance close are covered on our [AI accounting automation](/products/ai-finance-accounting/ai-accounting-automation) page.',
      ],
      points: [
        { title: 'Ticket', description: 'What changes and why.' },
        { title: 'Test Evidence', description: 'From a non-production run.' },
        { title: 'Two Approvals', description: 'Owner and independent reviewer.' },
        { title: 'Post-Release Check', description: 'Confirmed in production.' },
      ],
    },
    {
      eyebrow: 'Releases',
      heading: 'Environments and Deployment Pipelines',
      accentWords: 3,
      paragraphs: [
        'Enterprise workflows need separate places to build, test and run. In Power Platform, unmanaged solutions are developed in development environments and managed solutions are deployed everywhere else, and Microsoft recommends treating the exported managed solution as a build artifact. Its pipelines move the same artifact through each stage in order and prevent tampering with it, so changes cannot bypass test or approval. Environment variables and connection references let the same workflow point at test systems in test and production systems in production. From October 2026, Microsoft notifies admins when pipelines deploy to environments that are not managed environments, and blocks future deployments after 30 days unless they are enabled.',
        'Other platforms do this differently. n8n uses Git branches to back multiple environments on its Business and Enterprise plans; credentials and variables travel only as stubs, with real values set in each environment. We design environments and deployment pipelines for the platforms you run so that no one edits production directly. Delivery practices for single projects, including rollback plans, are covered on our [end-to-end AI automation](/products/general-ai-automation/end-to-end-ai-automation) page.',
      ],
      points: [
        { title: 'Develop', description: 'Changes made here only.' },
        { title: 'Test', description: 'Same artifact, test systems.' },
        { title: 'Production', description: 'Deployed, never edited.' },
        { title: 'Settings per Stage', description: 'Variables and connections.' },
      ],
    },
    {
      eyebrow: 'Urgent Fixes',
      heading: 'Emergency Changes Without Losing Control',
      accentWords: 2,
      paragraphs: [
        'Sometimes a workflow is failing at month-end and cannot wait for the normal route. Emergency changes need their own rules, decided in advance. The DORA technical standards require financial firms to have procedures and tools to manage emergency changes with adequate safeguards, and to document, re-evaluate and approve emergency changes after they are made, including workarounds and patches. They also require fall-back procedures for aborting changes or recovering from changes that fail.',
        'Our emergency route lets a small named group make a fix, with a second person present, and requires the normal ticket, test and approval to be completed within a set number of days afterwards. Every emergency change is reviewed, because a pattern of emergencies usually points to a workflow that needs redesigning. A fall-back, such as switching the workflow off and processing by hand for a day, is written down before it is needed.',
      ],
      points: [
        { title: 'Named Group', description: 'Who may make urgent fixes.' },
        { title: 'Second Person', description: 'Present for the change.' },
        { title: 'Approved After', description: 'Within agreed days.' },
        { title: 'Fall-Back Ready', description: 'Manual route written down.' },
      ],
    },
    {
      eyebrow: 'Limits',
      heading: 'API Rate Limits and Throughput',
      accentWords: 3,
      paragraphs: [
        'API rate limits decide whether an enterprise workflow survives month-end. Microsoft Graph returns a 429 Too Many Requests response with a suggested wait time when it throttles, and Microsoft says backing off for that wait is the fastest way to recover, because requests continue to count against limits during throttling. Dataverse limits each user to 6,000 requests, 20 minutes of execution time and 52 concurrent requests in a five-minute window, and applies the same limits to application users. Power Platform also sets daily request allowances by licence, such as 40,000 a day for premium licences and 250,000 for each Power Automate Process licence. From April 2027, Microsoft begins moving cloud flows under user licences to shared per-user limits, so flows that were fine alone may start to throttle together.',
        'ERPs have their own ceilings. NetSuite governs web services and RESTlet requests at the account level, from five concurrent requests on its Standard tier to 20 on Enterprise and Ultimate, plus 10 for each SuiteCloud Plus licence. So we size every integration against the limits of each system it touches, spread batch jobs away from peaks, honour retry-after signals instead of retrying at once, and alert before allowances run out. Custom connections are built through our [AI integration services](/products/general-ai-automation/ai-integration-services).',
      ],
      points: [
        { title: 'Back Off', description: 'Honour retry-after signals.' },
        { title: 'Size Each Link', description: 'Against every system’s limits.' },
        { title: 'Spread Batches', description: 'Away from month-end peaks.' },
        { title: 'Alert Early', description: 'Before allowances run out.' },
      ],
    },
    {
      eyebrow: 'Events',
      heading: 'Duplicate Events and Out-of-Order Messages',
      accentWords: 4,
      paragraphs: [
        'Enterprise systems announce changes through events and webhooks, and those events are not delivered exactly once. Stripe says endpoints might occasionally receive the same event more than once, that it does not guarantee delivery in the order events were generated, and that you should track event IDs to spot duplicates. Microsoft Graph treats a change notification as delivered only if your endpoint answers within three seconds, retries for up to four hours, and warns that notifications it drops cannot be recovered; its subscriptions also expire unless renewed.',
        'So every workflow that creates something, such as an order, a payment or a journal, checks a unique key before acting, and processing the same event twice has no effect. Incoming events are acknowledged quickly and queued, then processed in order of business meaning rather than arrival. A scheduled reconciliation compares source and target each day to catch anything an event missed. For high-value flows such as supplier payments, this design is part of our [invoice automation](/solutions/invoice-automation) work.',
      ],
      points: [
        { title: 'Unique Keys', description: 'Checked before every write.' },
        { title: 'Repeat-Safe', description: 'Twice has the effect of once.' },
        { title: 'Queue First', description: 'Acknowledge fast, process after.' },
        { title: 'Daily Reconciliation', description: 'Catches missed events.' },
      ],
    },
    {
      eyebrow: 'Ownership',
      heading: 'Service Accounts and Ownership at Scale',
      accentWords: 4,
      paragraphs: [
        'Workflows owned by individuals break when individuals leave. Microsoft recommends service principal ownership for mission-critical flows, so ownership is insulated from an owner leaving or losing a premium licence, though a service principal cannot be added as a co-owner and runs under limits for unlicensed users. Power Automate may also turn off a cloud flow that has not been triggered for 90 days unless its owner has a premium or capacity licence. In Zapier, when a member is removed, their Zaps transfer to a chosen user, but webhook URLs change because they are tied to the Zap owner, and transferred Next Gen Zaps that were on must be republished.',
        'At enterprise scale these details turn into outages. We put production workflows under service accounts or service principals owned by the business, record a business owner and a technical owner for each, and check that ownership after every leaver. Zapier Enterprise accounts created from 5 October 2026 default to allowing only approved apps, which we recommend for older accounts too. Small personal automations are a different matter, covered on our [AI task automation](/products/ai-workflow-business-process-automation/ai-task-automation) page.',
      ],
      points: [
        { title: 'Service Principals', description: 'Not personal accounts.' },
        { title: 'Two Owners', description: 'Business and technical.' },
        { title: 'Leaver Checks', description: 'Ownership reviewed each time.' },
        { title: 'Approved Apps', description: 'Closed by default.' },
      ],
    },
    {
      eyebrow: 'Scale',
      heading: 'Scaling Self-Hosted Workflow Platforms',
      accentWords: 2,
      paragraphs: [
        'Organisations that self-host their workflow platform take on its scaling. n8n’s queue mode splits the work: a main instance handles timers and webhooks and creates executions, a Redis queue holds them, and worker instances run them, each handling 10 executions at a time by default. Its enterprise features add external secret stores such as HashiCorp Vault or Azure Key Vault, so credentials are not held in the platform, and log streaming, which sends workflow, audit and worker events to your own logging tools. Make’s on-premise agent, for Enterprise customers, lets scenarios reach applications on a local network without changing firewall settings.',
        'We size workers to expected peaks, keep secrets in your vault, stream logs to the monitoring your security team already watches, and test failover before relying on it. A self-hosted platform is only as reliable as the operations behind it, so the running costs and responsibilities are agreed before choosing it.',
      ],
      points: [
        { title: 'Queue and Workers', description: 'Scaled to peaks.' },
        { title: 'Secrets in a Vault', description: 'Not in the platform.' },
        { title: 'Logs Streamed', description: 'To existing monitoring.' },
        { title: 'Failover Tested', description: 'Before it is needed.' },
      ],
    },
    {
      eyebrow: 'Resilience',
      heading: 'Automation Platforms as Third-Party Dependencies',
      accentWords: 4,
      paragraphs: [
        'An automation platform that runs core processes is a third-party dependency, and regulators increasingly treat it as one. DORA, which has applied to EU financial firms since 17 January 2025, says firms using ICT services remain fully responsible for their obligations. The UK PRA expects banks and insurers to assess the materiality and risks of all third-party arrangements, including software purchases, whether or not they count as outsourcing. The NIS2 Directive lists business continuity and supply chain security among the minimum security measures for the organisations it covers. Under the UK GDPR, organisations must be able to restore access to personal data in a timely manner after an incident.',
        'For each critical workflow we record which platform and services it depends on, what happens if each is unavailable, how long the business can run on the manual fall-back, and how workflows and their data can be exported if the platform must be replaced. That record supports the vendor and resilience reviews your risk team already runs, and the wider policy is part of our [AI strategy and advisory](/services/ai-strategy-advisory) work. This is not legal advice.',
      ],
      points: [
        { title: 'Dependencies Listed', description: 'Per critical workflow.' },
        { title: 'Outage Plan', description: 'Manual fall-back timed.' },
        { title: 'Exit Plan', description: 'Workflows and data exportable.' },
        { title: 'Risk Reviews Fed', description: 'Evidence for existing processes.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Distributor Running Purchasing Across Three Countries',
      accentWords: 4,
      paragraphs: [
        'This is an illustration, not a client case. A 1,200-person wholesale distributor runs purchasing across three countries on Microsoft 365, Dynamics 365 and an HR system. Purchase approvals use a flow built by one analyst in their own account, with approvers held in a SharePoint list. Leavers stay in the list, delegates can approve their own requests, the analyst edits the live flow directly, and at quarter-end the flow throttles and some orders are created twice.',
        'The workflow is rebuilt with approvers drawn from the HR system and amount bands from the delegated authority policy, and delegation blocks self-approval. Development, test and production environments are set up with a pipeline that deploys as a service principal after approval by the finance systems owner, so the analyst builds but no longer deploys. Orders are written to Dynamics with a unique request key, throttling responses are honoured with backed-off retries, and a nightly reconciliation compares requests with orders. Changes now follow a ticket with test evidence attached, and a written fall-back covers a platform outage at quarter-end.',
      ],
      points: [
        { title: 'Approvers From HR', description: 'No stale lists.' },
        { title: 'Builder Not Deployer', description: 'Pipeline with approval.' },
        { title: 'Unique Keys', description: 'No duplicate orders.' },
        { title: 'Fall-Back Written', description: 'For quarter-end outages.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Enterprise Workflow Automation Is For',
    items: [
      { title: 'Large Organisations', description: 'Workflows across many departments.' },
      { title: 'Finance and Procurement', description: 'Approvals with authority limits.' },
      { title: 'Listed Companies', description: 'Automations inside financial controls.' },
      { title: 'Financial Services', description: 'Change and third-party rules.' },
      { title: 'IT and Platform Teams', description: 'Running automation platforms at scale.' },
      { title: 'Multi-Country Groups', description: 'Different systems, one workflow.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Systems Enterprise Workflows Connect',
    paragraphs: [
      'We work in the platforms you already run, including Power Automate and Power Platform pipelines, [n8n](/platforms/n8n-automation-services) self-hosted or in the cloud, [Make](/platforms/make-automation-services) and [Zapier](/platforms/zapier-automation-services), connected to ERPs such as Dynamics 365, NetSuite and SAP, HR systems such as Workday, and service management tools. Older systems without APIs are reached through [robotic process automation](/services/robotic-process-automation), and workflows that combine bots with AI reading documents are covered on our [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation) page.',
      'Each connection depends on the systems involved offering an API or integration with limits that fit the volume, which is confirmed during discovery, along with your security and change requirements.',
    ],
    groups: [
      { label: 'Workflow Platforms', items: ['Power Automate', 'n8n', 'Make', 'Zapier'] },
      { label: 'ERPs', items: ['Dynamics 365', 'NetSuite', 'SAP'] },
      { label: 'HR Systems', items: ['Workday', 'SuccessFactors', 'HiBob'] },
      { label: 'Delivery', items: ['Power Platform pipelines', 'Git', 'Azure DevOps', 'GitHub'] },
      { label: 'Operations', items: ['Key vaults', 'Log platforms', 'Monitoring'] },
      { label: 'AI Models', items: ['Azure OpenAI', 'Anthropic Claude', 'Google Gemini'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for Enterprise Workflow Automation',
    intro: 'We build workflows that keep working at volume and can be explained to an auditor, in the platforms you already own.',
    items: [
      { title: 'Mechanics First', description: 'Data, approvals, limits and events.' },
      { title: 'Controls Built In', description: 'Separated duties and change routes.' },
      { title: 'Your Platforms', description: 'No new platform unless needed.' },
      { title: 'Yours to Keep', description: 'Pipelines, owners and records in your tenant.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Enterprise Workflow Project Starts',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of one cross-department workflow: its data sources, approvals, change route, volumes and failure history. The project then follows the six steps of our [AI process automation services](/services/ai-automation), and your workflow owner, IT and control functions approve the design before it is built.',
    steps: [
      { title: 'Discovery', description: 'Data owners, approvals, volumes and incidents.' },
      { title: 'Strategy and Mapping', description: 'Ownership map, chains and change route.' },
      { title: 'Development', description: 'Built in development with separated roles.' },
      { title: 'Testing', description: 'Peaks, duplicates, delegation and failures tested.' },
      { title: 'Deployment', description: 'Through the pipeline, with approval.' },
      { title: 'Monitoring and Improvement', description: 'Limits, ownership and changes reviewed. Scope and terms are agreed per project.' },
    ],
    note: 'Bring the workflow’s current design, its approvers list, recent incidents and your change policy.',
  },

  cta: {
    bandHeading: 'Workflows that hold up',
    heading: 'Make Your Cross-Department Workflows Reliable and Auditable',
    description:
      'Book a free automation audit. We will review one cross-department workflow and show where its data, approvals, changes and integrations are likely to fail.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Enterprise Workflow Automation: Common Questions',
  faqSideText: 'Not sure where your cross-department workflows are fragile? Bring one to a free audit.',
  faqs: [
    {
      question: 'What is enterprise workflow automation?',
      answer:
        'Automation of work that crosses departments and systems in a large organisation, built to handle approvals, data ownership, changes, limits and events at volume.',
    },
    {
      question: 'How is it different from your enterprise AI automation page?',
      answer:
        'That page covers running automation as a programme. This one covers how individual cross-department workflows are built so they keep working.',
    },
    {
      question: 'How do we automate workflows across departments?',
      answer:
        'Name a system of record for every fact, build approval chains from the HR structure, separate building from deploying, and design for limits and duplicates.',
    },
    {
      question: 'How should approval delegation work?',
      answer:
        'Delegations should have end dates, record both names and never let anyone approve their own request. Escalation should fire well inside platform time limits.',
    },
    {
      question: 'Who should be allowed to change a workflow?',
      answer:
        'Builders change it in development, an independent person approves, and a pipeline deploys it. No one should edit production directly.',
    },
    {
      question: 'Do workflow changes matter for SOX?',
      answer:
        'If the workflow is part of internal control over financial reporting, changes to it are program changes, so they need to be controlled and evidenced.',
    },
    {
      question: 'What about urgent fixes?',
      answer:
        'Use a pre-agreed emergency route: a named group, a second person, and the normal ticket, test and approval completed within a set number of days.',
    },
    {
      question: 'Why do integrations fail at month-end?',
      answer:
        'Usually API limits. Systems such as Microsoft Graph and Dataverse throttle heavy use. Size integrations to limits, spread batches and honour retry-after signals.',
    },
    {
      question: 'How do you stop orders being created twice?',
      answer:
        'Every create step checks a unique key first, events are queued and processed once, and a daily reconciliation catches anything missed.',
    },
    {
      question: 'Who should own production workflows?',
      answer:
        'Service accounts or service principals owned by the business, with a named business owner and technical owner recorded for each workflow.',
    },
    {
      question: 'Do you guarantee uptime or compliance?',
      answer:
        'No. We design for reliability and help you meet your own controls, but uptime depends on the platforms involved and compliance is your organisation’s to confirm.',
    },
    {
      question: 'Do we need a new platform?',
      answer:
        'Usually not. Most organisations get further by building these mechanics into the platforms they already run.',
    },
  ],
};
