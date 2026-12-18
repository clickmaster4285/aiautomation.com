// content/products/general-ai-automation/enterprise-ai-automation-solutions.ts
// Copy + SEO for /products/general-ai-automation/enterprise-ai-automation-solutions.
// Rewritten 9 December 2026. Package: content/seo-content/products-enterprise-ai-automation-solutions-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Angle: enterprise AI automation run as a program: intake and portfolio scoring, a center of excellence, the
//   enterprise controls on each automation platform, AI in your own cloud, AI around the ERP, the security review
//   and a phased rollout with exit criteria. Do NOT target "enterprise workflow automation" (owned by
//   /products/ai-workflow-business-process-automation/enterprise-workflow-automation) or "enterprise AI agents"
//   (owned by /products/ai-agents-platforms/enterprise-ai-agents); link to them. The workflow hub owns the basic
//   governance list (inventory, service accounts, DLP, usage caps); this page goes deeper, it does not repeat it.
//   Company-level strategy belongs to /services/ai-strategy-advisory.
// - No certifications or compliance claims. Approved phrasing: formal compliance is a shared responsibility that
//   depends on your specific setup and is confirmed for your project.
// - ERP and other system connections are conditional on an API or integration, confirmed during discovery.
//   AI reads first and writes to the ERP only after a named person approves.
// - Vendor facts (Microsoft CoE guidance, CoE Starter Kit status, Power Platform inventory and Managed Environments,
//   Zapier Enterprise admin tools, Make audit logs, SSO and on-prem agent, n8n enterprise features by plan, UiPath
//   governance policies, Entra workload and managed identities, Azure AI Foundry, Amazon Bedrock and Vertex AI data
//   terms, SAP Licensing Guide 2.2, Oracle AI Agent Studio, NetSuite Next admin settings, Business Central agent
//   billing) and standards (NIST AI RMF and AI 600-1, NIST SP 800-53 CM-3 and AC-6, EU AI Act Art. 4, 26, 50 and
//   113, DORA via EIOPA and EBA, AICPA SOC 2 and SOC 3, CSA CAIQ, Shared Assessments SIG, UK GDPR Art. 35, SEC
//   2023 cyber rule) were opened on 9 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts. Not used because the primary page could not be opened: ISO/IEC 42001 (iso.org),
//   ICO AI guidance, DORA text on EUR-Lex, oracle.com and sap.com marketing pages, Zapier plan comparison.
//   Re-check vendor rows before 1 March 2027.
// - No statistics, percentages, prices, testimonials, client names, uptime figures, SLAs or guarantees about
//   Clickmasters. The worked example is labelled as an illustration. Monitoring after launch: "scope and terms are
//   agreed per project". The client owns automations, accounts and documentation and pays platform and AI usage
//   costs directly.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. howItWorks/benefits/whyUs intros and every point or item description are plain text.
// Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const ENTERPRISE_AI_AUTOMATION_SOLUTIONS_PATH = '/products/general-ai-automation/enterprise-ai-automation-solutions';

export const enterpriseAiAutomationSolutionsSeo: HubSeo = {
  name: 'Enterprise AI Automation Solutions',
  path: ENTERPRISE_AI_AUTOMATION_SOLUTIONS_PATH,
  title: 'Enterprise AI Automation with Governance | Clickmasters',
  description:
    'Enterprise AI automation run as a program: intake and scoring, a center of excellence, access, logs, approvals and phased rollout in your own cloud.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'Enterprise AI Automation Solutions', path: ENTERPRISE_AI_AUTOMATION_SOLUTIONS_PATH },
  ],
};

export const enterpriseAiAutomationSolutionsKeywords = [
  'enterprise AI automation',
  'enterprise AI automation solutions',
  'AI automation at scale',
  'automation center of excellence',
  'AI governance for automation',
  'enterprise automation roadmap',
  'automation portfolio management',
  'automation intake and prioritization',
  'ERP AI automation',
  'AI automation security review',
  'enterprise AI automation partner',
  'AI pilot to production',
  'shadow AI governance',
  'private cloud AI automation',
  'AI automation audit logs',
];

// Contextual internal links used in the copy below (all indexable; checked 9 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Is Enterprise AI Automation?' },
  { anchor: 'enterprise workflow automation', href: '/products/ai-workflow-business-process-automation/enterprise-workflow-automation', section: 'What Is Enterprise AI Automation?' },
  { anchor: 'enterprise AI agents', href: '/products/ai-agents-platforms/enterprise-ai-agents', section: 'What Is Enterprise AI Automation?' },
  { anchor: 'AI strategy advisory', href: '/services/ai-strategy-advisory', section: 'The Automation Portfolio: Intake, Scoring and Roadmap' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'The Automation Portfolio: Intake, Scoring and Roadmap' },
  { anchor: 'workflow and process automation', href: '/products/ai-workflow-business-process-automation', section: 'Controls on Every Automation' },
  { anchor: 'AI reporting automation', href: '/services/ai-reporting-automation', section: 'Controls on Every Automation' },
  { anchor: 'AI agents', href: '/products/ai-agents-platforms', section: 'Where AI Prepares and Named People Approve' },
  { anchor: 'AI knowledge assistants', href: '/services/ai-knowledge-assistants', section: 'Where AI Prepares and Named People Approve' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Enterprise Controls on Each Automation Platform' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Enterprise Controls on Each Automation Platform' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Enterprise Controls on Each Automation Platform' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Enterprise Controls on Each Automation Platform' },
  { anchor: 'custom AI development', href: '/services/custom-ai-development', section: 'Private Cloud AI Automation: Your Cloud, Your Data Terms' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'ERP AI Automation: Read First, Write After Approval' },
  { anchor: 'data and integration', href: '/services/data-and-integration', section: 'ERP AI Automation: Read First, Write After Approval' },
  { anchor: 'AI finance and accounting automation', href: '/products/ai-finance-accounting', section: 'ERP AI Automation: Read First, Write After Approval' },
  { anchor: 'end-to-end AI automation', href: '/products/general-ai-automation/end-to-end-ai-automation', section: 'From AI Pilot to Production' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an Enterprise Program Starts' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'How an Enterprise Program Starts' },
] as const;

export const enterpriseAiAutomationSolutions: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'Enterprise AI Automation',
    heading: 'Enterprise AI Automation, Run as a Governed Program',
    accentWords: 2,
    subheading:
      'In a large organisation, building one automation is rarely the hard part. The hard part is choosing which of many requests to fund, passing the security review, keeping every workflow owned and traceable, and getting pilots into production. Clickmasters helps you run enterprise AI automation as a program, in your own cloud and accounts, with named people approving every decision that matters.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/enterprise-ai-automation-solutions/og.webp',
    imageAlt:
      'Enterprise AI automation by Clickmasters: requests moving through intake, scoring, security review, build, pilot and scale, with controls for access, logs and approvals at every stage',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Intake and scoring', 'Center of excellence', 'SSO and roles', 'Per-run logs', 'Approval thresholds', 'Security review', 'Phased rollout'],
  },

  intro: {
    eyebrow: 'Program, Not Projects',
    heading: 'What Is Enterprise AI Automation?',
    paragraphs: [
      'Enterprise AI automation is the use of workflow automation, AI models and system integrations across many departments, run as one program with shared rules. It covers how automations are requested, chosen, built, secured, approved, logged, changed and retired, not only what each workflow does. A single team can build one good automation. An enterprise needs a way to build the hundredth without losing track of the first. That is what AI automation at scale really asks for.',
      'This page is about running that program. If you are starting smaller, our page on [AI automation for business](/products/general-ai-automation) shows the first steps. For the build of a single process that crosses teams, see [enterprise workflow automation](/products/ai-workflow-business-process-automation/enterprise-workflow-automation). For agents that act inside your systems, see [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents).',
      'We are an agency, not a platform vendor. We have no automation platform of our own to sell, so we work with the tools you already license and the standards your IT and security teams already hold. Everything we build runs in your accounts, under identities you control, and is handed over with full documentation. Enterprise AI automation solutions done this way grow at the pace your governance can keep up with.',
    ],
    problems: [
      'Shadow automations multiply. Teams build their own flows and AI tools, and nobody has a full list of what runs where.',
      'Pilots stall. A promising proof of concept never reaches production because nobody owns the step after it.',
      'Security review arrives late. A finished build stops when IT sees it for the first time.',
      'The loudest request wins. There is no shared way to compare requests from different departments.',
      'ERP changes feel risky. Nobody is sure who approves an automation that writes to the system of record.',
      'Knowledge leaves with people. When the builder moves on, the documentation is thin or missing.',
    ],
  },

  explainer: {
    eyebrow: 'The Portfolio',
    heading: 'The Automation Portfolio: Intake, Scoring and Roadmap',
    paragraphs: [
      'Automation portfolio management starts with one front door. Every request, from every department, arrives through the same intake form: what the process is, how often it runs, which systems and data it touches, who owns it today, and what goes wrong now. That single list replaces requests scattered across email, chat and meetings, and it is the first step in shadow AI governance, because a tool that is on the list can be reviewed.',
      'Automation intake and prioritization then scores each request on the same factors: business value, effort, risk, data sensitivity, dependencies on other systems, and how easily the automation could be switched off if it misbehaved. Requests that score well and carry little risk go first. Requests that touch sensitive data or the ERP go later, once the controls are proven. Some requests are better answered by simplifying the process first, which is the idea behind [AI process optimization](/products/general-ai-automation/ai-process-optimization), and some are not worth automating at all.',
      'The result is an enterprise automation roadmap your sponsors can approve: what will be built this quarter, what comes next, and what has been parked and why. Each automation then has a lifecycle: intake, scoring, design review, build, test, pilot, scale, regular review and, eventually, retirement. Company-level questions about AI direction and operating model belong to our [AI strategy advisory](/services/ai-strategy-advisory) work; the portfolio is where that direction turns into a list of builds.',
    ],
    points: [
      { title: 'One Front Door', description: 'Every request arrives through the same intake form, from every department.' },
      { title: 'One Scoring Model', description: 'Value, effort, risk, data sensitivity, dependencies and ease of switching off.' },
      { title: 'An Approved Roadmap', description: 'Sponsors sign off what is built now, next and not at all.' },
      { title: 'A Full Lifecycle', description: 'From intake to retirement, every automation has a stage and an owner.' },
      { title: 'Parked, With Reasons', description: 'Requests that wait are recorded with the reason, so nobody asks twice.' },
    ],
  },

  features: {
    eyebrow: 'Controls',
    heading: 'Controls on Every Automation',
    intro:
      'These controls are agreed before the first build and applied to every automation in the program. They go further than the basic list on our [workflow and process automation](/products/ai-workflow-business-process-automation) page, because an enterprise needs them proven, not just listed. Status, exceptions and usage can feed a leadership view through [AI reporting automation](/services/ai-reporting-automation), so sponsors see what runs without asking.',
    items: [
      { title: 'SSO and Roles', description: 'People sign in through your identity provider, and roles decide who can build, change, run or only view.' },
      { title: 'Workload Identities', description: 'Automations run under identities the organisation controls, never a person’s login.' },
      { title: 'AI Automation Audit Logs', description: 'Each run records its trigger, inputs, AI output, actions taken and who approved.' },
      { title: 'Approval Thresholds', description: 'Higher-risk actions need a named role to approve, set by risk tier, not by habit.' },
      { title: 'Test Before Promote', description: 'Changes move from a development environment to test to live, with sign-off at each step.' },
      { title: 'A Kill Switch', description: 'Every automation can be paused by its owner or by IT without touching the code.' },
      { title: 'Owners and Inventory', description: 'Every automation has a business owner, a technical owner and an entry in the inventory.' },
      { title: 'Usage Limits', description: 'AI and platform usage is capped per automation, with alerts before limits are reached.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'One Request, From Intake to Scale',
    intro:
      'This is how a single request moves through a governed enterprise AI automation program. The stages, scores and sign-offs are agreed with your sponsors before the first request is taken.',
    steps: [
      { title: 'Intake', description: 'A department submits the process through the intake form, with its systems, data, volume and current problems.' },
      { title: 'Scoring', description: 'The request is scored on value, effort, risk, data sensitivity, dependencies and reversibility, and placed on the roadmap.' },
      { title: 'Design Review', description: 'The design, data flows, AI steps and approval points are reviewed with IT and security before any build starts.' },
      { title: 'Build and Test', description: 'The automation is built in a development environment, tested with realistic data and failure cases, then promoted with sign-off.' },
      { title: 'Pilot', description: 'It runs for a small group with agreed exit criteria, such as error rates, exceptions handled and owner sign-off.' },
      { title: 'Scale', description: 'Once the criteria are met, it is rolled out to the wider group, one phase at a time.' },
      { title: 'Review or Retire', description: 'Each automation is reviewed on a schedule, and changed or switched off when the process changes.' },
    ],
  },

  benefits: {
    eyebrow: 'Benefits',
    heading: 'What a Governed Program Changes',
    intro: 'Governance is what lets automation grow across departments without losing control.',
    items: [
      { title: 'Clear Priorities', description: 'Effort goes to the requests that score best, not the loudest ones.' },
      { title: 'Faster Security Review', description: 'Reviewers see documented data flows and controls from the start.' },
      { title: 'Pilots That Finish', description: 'Every pilot has exit criteria and an owner for the next step.' },
      { title: 'Traceable Activity', description: 'Logs show what each automation did and who approved it.' },
      { title: 'Less Shadow AI', description: 'A visible front door gives teams a better route than building alone.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI and People',
    heading: 'Where AI Prepares and Named People Approve',
    paragraphs: [
      'In a governed program, AI reads, sorts, summarises, drafts and flags. It does not approve, pay, sign or change a system of record on its own. Every AI step has a defined output and a defined reviewer, and the review point is set by risk, not by convenience. A summary for an internal approver may need no review. A change to a supplier record always does. [AI agents](/products/ai-agents-platforms) that act inside your systems follow the same rule, with their own register, and [AI knowledge assistants](/services/ai-knowledge-assistants) answer staff questions from your own documents, with the source shown.',
      'The rules point the same way. NIST’s generative AI profile lists confabulation, where a model produces confident but wrong content, among its risks, which is why AI output is checked before it changes anything. In the EU, organisations using high-risk AI systems must assign human oversight to people with the necessary competence, training and authority, and keep the system’s automatic logs for at least six months; for the Annex III categories that applies from 2 December 2027. Most office automations are not high-risk, but we design every program to that standard, because it is easier to build in than to add later.',
    ],
    aiDoes: [
      'Reads requests, emails and documents',
      'Summarises cases for approvers',
      'Drafts replies, records and reports',
      'Flags missing data and policy questions',
      'Looks up records within its permissions',
      'Logs every output for review',
    ],
    peopleDo: [
      'Approve actions above the risk threshold',
      'Approve every change to the system of record',
      'Own each automation as a named person',
      'Sign off the roadmap and each rollout phase',
      'Decide when an automation is retired',
    ],
  },

  spotlight: {
    eyebrow: 'Center of Excellence',
    heading: 'An Automation Center of Excellence That Fits Your Size',
    paragraphs: [
      'An automation center of excellence is the small team that runs the program. Microsoft describes a CoE, which it also calls a Center of Enablement, as offering governance, best practices and support, and lists a core team of roles around it. In practice the CoE owns the intake form and scoring model, sets the platform standards and controls, keeps the inventory, runs the review cadence, and trains the people in each department who build or own automations. It does not have to build everything itself.',
      'Most enterprises end up with a hub and spokes. The hub sets the standards and handles the high-risk work: ERP writes, customer data, AI steps that affect decisions. The spokes, in each department, build simpler automations inside those standards. The tooling has moved too. Microsoft now says its Power Platform CoE Starter Kit is no longer actively maintained and that its core capabilities are part of the Power Platform admin center, whose inventory gives a unified view of agents, apps, flows and sites. So a CoE today starts with what the platform’s own admin tools already report, then adds what they cannot see, such as automations on other platforms.',
      'We help set the CoE up and then hand it over: the intake form, the scoring model, the control standards, the inventory, the review cadence and the training for builders and owners. The aim is a CoE your own people run, with us as a delivery partner for the builds that need specialist work. That is what we mean by an enterprise AI automation partner: one that leaves you able to run the program without us.',
    ],
    points: [
      { title: 'Hub Sets Standards', description: 'Intake, scoring, controls, inventory and reviews are run centrally.' },
      { title: 'Spokes Build Within Them', description: 'Departments build simpler automations inside agreed limits.' },
      { title: 'Platform Tools First', description: 'Built-in admin inventories are used before anything custom.' },
      { title: 'Handed Over', description: 'The CoE is run by your people, with documentation and training.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Platform Controls',
      heading: 'Enterprise Controls on Each Automation Platform',
      accentWords: 3,
      paragraphs: [
        'AI governance for automation depends on what each platform can enforce, and the enterprise controls usually sit on the top plans. [Zapier](/platforms/zapier-automation-services) describes admin tools for its Enterprise accounts, including SAML single sign-on, SCIM provisioning, admin-managed apps where only admins can create, share or delete connections, and an audit log. [Make](/platforms/make-automation-services) says audit logs are available on its Enterprise plan only and are stored for 12 months, and offers SAML single sign-on and an on-premise agent to Enterprise customers. [n8n](/platforms/n8n-automation-services) offers SAML and LDAP sign-in, Git-based environments, log streaming, external secrets and custom roles, with each feature tied to particular Cloud or self-hosted plans.',
        'Microsoft’s Power Platform adds Managed Environments, which it describes as a suite of premium capabilities included with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licences. UiPath’s Automation Ops sets governance policies across its tools, including the use of AI models. For desktop work that has no API, [robotic process automation](/services/robotic-process-automation) follows the same controls. Whatever the platform, automations should run under workload identities, which Microsoft defines as identities assigned to a software workload so it can authenticate to other services. Its managed identities go further: Microsoft says they remove the need for developers to manage credentials at all.',
        'So the first job in any enterprise program is to read the plan you already have. If the controls you need sit on a higher tier, we say so before anything is built, and we compare that cost with the alternatives, such as moving sensitive workflows to a self-hosted platform.',
      ],
      points: [
        { title: 'Read the Plan First', description: 'Which controls your current licences include, platform by platform.' },
        { title: 'SSO and Provisioning', description: 'Sign-in and access tied to your identity provider.' },
        { title: 'Logs Kept and Exported', description: 'Audit logs retained and streamed to your own tools where offered.' },
        { title: 'Secrets Outside Workflows', description: 'Credentials held in your vault, not in the workflow itself.' },
      ],
    },
    {
      eyebrow: 'Your Cloud',
      heading: 'Private Cloud AI Automation: Your Cloud, Your Data Terms',
      accentWords: 3,
      paragraphs: [
        'Private cloud AI automation means the AI models run inside your own cloud account, under your contract, rather than through a tool someone signed up for with a credit card. The three large clouds publish clear data terms. Microsoft says prompts and completions in Azure AI Foundry are not available to OpenAI and are not used to train foundation models without your permission, and that data is processed in the geography you choose unless you pick a global or data zone deployment. AWS says Amazon Bedrock does not share your content with model providers and that providers do not have access to customer prompts and completions. Google says it will not use your data to train or fine-tune any AI or ML models without your prior permission or instruction.',
        'The details matter, which is why we read them for each model you plan to use. AWS notes that some newer Bedrock models require content to be kept for up to 30 days for review. Google says zero data retention on its Gemini platform needs specific steps, and that storage cannot be turned off when grounding with Google Search is used. We set these choices deliberately, document them for your reviewers, and build the automations so a model can be swapped if its terms change. Where a model has to be trained or hosted specially, our [custom AI development](/services/custom-ai-development) work covers it.',
      ],
      points: [
        { title: 'Your Account, Your Contract', description: 'Models run in your cloud, under your agreement with the provider.' },
        { title: 'Region Chosen on Purpose', description: 'Processing location set per workload and documented.' },
        { title: 'Retention Read per Model', description: 'Each model’s data and retention terms checked before use.' },
        { title: 'Models Can Be Swapped', description: 'Automations are built so a model can change without a rebuild.' },
      ],
    },
    {
      eyebrow: 'ERP',
      heading: 'ERP AI Automation: Read First, Write After Approval',
      accentWords: 4,
      paragraphs: [
        'ERP AI automation is where the stakes are highest, because the ERP is the system of record. Our rule is simple: AI reads first, and anything written back to the ERP is approved by a named person first, through the ERP’s own API, under an identity with only the permissions that job needs. Every connection depends on the system offering an API or integration, confirmed during discovery. Our [AI integration services](/products/general-ai-automation/ai-integration-services) and [data and integration](/services/data-and-integration) work cover the connections, and [AI finance and accounting automation](/products/ai-finance-accounting) covers the finance processes that usually come first.',
        'ERP vendors now build their own AI in, and each charges differently. SAP’s licensing guide says that since 12 May 2026 all SAP-delivered AI agents are sold on a consumption basis, using AI Units consumed by agent actions, while its base AI comes at no extra cost. Oracle says AI Agent Studio is included with Oracle Fusion SaaS subscriptions with ready-to-use agent templates, while new or heavily changed agents need a separate subscription. NetSuite says NetSuite Next is being made available in phases, with admins controlling AI settings. Microsoft bills Business Central’s agents, such as its Sales Order Agent, in Copilot Credits, and says the capability is unavailable when credits run out. So before we build an AI step around an ERP, we check what the ERP’s own AI already does on your licence, and what it would cost to switch on.',
      ],
      points: [
        { title: 'Read First', description: 'AI steps read ERP data before anything is written back.' },
        { title: 'Approved Writes Only', description: 'Every write to the system of record is approved by a named person.' },
        { title: 'Least Privilege', description: 'Each identity has only the ERP permissions its job needs.' },
        { title: 'Built-In AI Checked', description: 'The ERP’s own agents and their billing are reviewed before any build.' },
      ],
    },
    {
      eyebrow: 'Security Review',
      heading: 'The AI Automation Security Review: What Reviewers Ask For',
      accentWords: 3,
      paragraphs: [
        'An AI automation security review goes faster when the answers are ready before the questions. Reviewers usually ask for the vendor evidence for each platform and AI provider, such as a SOC 2 report, which the AICPA describes as covering controls over security, availability, processing integrity, confidentiality or privacy. Many also use standard questionnaires: the Cloud Security Alliance’s CAIQ, a set of yes or no questions for cloud providers, or the SIG questionnaire from Shared Assessments. We prepare the data flow diagrams, the list of systems and AI providers, the processing locations, the identities and permissions, and the logging and retention for each automation.',
        'The controls map to frameworks your reviewers already know. NIST SP 800-53 asks organisations to control configuration changes and to employ least privilege, allowing only the access needed for assigned tasks. NIST’s AI Risk Management Framework organises AI risk work into four functions: govern, map, measure and manage. Under UK GDPR, a data protection impact assessment is required where processing, in particular using new technologies, is likely to result in a high risk. EU financial entities under DORA, which has applied since 17 January 2025, must keep a register of their ICT third-party arrangements, and US public companies must disclose material cyber incidents on Form 8-K within four business days of deciding they are material. We do not claim certifications. Formal compliance with any framework your organisation follows is a shared responsibility that depends on your specific setup and is confirmed for your project.',
      ],
      points: [
        { title: 'Evidence Gathered', description: 'Vendor reports and questionnaire answers collected per platform.' },
        { title: 'Data Flows Drawn', description: 'Where data enters, moves, is processed and is stored.' },
        { title: 'Controls Mapped', description: 'Each control linked to the framework your reviewers use.' },
        { title: 'No Certification Claims', description: 'Compliance is confirmed for your setup, not asserted.' },
      ],
    },
    {
      eyebrow: 'Rollout',
      heading: 'From AI Pilot to Production',
      accentWords: 3,
      paragraphs: [
        'AI pilot to production is where most programs stall. A pilot proves the idea works for a few people, then nobody owns the next step, the security review was never done, or the people who would use it were never trained. So every pilot in a governed program starts with written exit criteria: the error rate the owner will accept, how exceptions must be handled, the security sign-off, the training given, and who will own the automation once it is live. If the criteria are met, it scales. If not, it is fixed or stopped, and the reason is recorded.',
        'Phased rollout of enterprise automation then moves one group at a time, with the owner signing off each phase. Training is part of the plan. In the EU, the AI Act has asked providers and deployers of AI systems to take measures to support the AI literacy of their staff since 2 February 2025. That fits good practice anywhere: the people who approve AI output should know what it can get wrong. For processes that run from first trigger to final record across several systems, our page on [end-to-end AI automation](/products/general-ai-automation/end-to-end-ai-automation) shows how they are built.',
      ],
      points: [
        { title: 'Exit Criteria Written First', description: 'Error rate, exceptions, security sign-off, training and owner.' },
        { title: 'One Group at a Time', description: 'Each rollout phase signed off by the owner.' },
        { title: 'Training Included', description: 'Approvers learn what the AI can get wrong.' },
        { title: 'Stopped With Reasons', description: 'Pilots that fail are recorded, not left running.' },
      ],
    },
    {
      eyebrow: 'Illustration',
      heading: 'Example: A 2,000-Person Manufacturer With Shadow Automations',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of a typical program, not a client result. A 2,000-person manufacturer has Microsoft 365, an ERP, a CRM and a service desk. Over two years, departments have built dozens of flows and signed up for several AI tools on their own. IT finds out about each one when it breaks. Finance wants AI to read supplier invoices into the ERP, sales wants AI-drafted quotes, and HR wants a policy assistant. Each request is waiting on a security review nobody has started.',
        'The program would run in four stages. First, an inventory of what already runs, using the platforms’ own admin tools, with an owner found for each automation or the automation switched off. Second, one intake form and scoring model, with the first roadmap approved by the sponsors. Third, the controls: SSO and roles on each platform, workload identities, logs exported to the security team’s tools, and AI models moved into the company’s own cloud account. Fourth, the first builds: the HR policy assistant first, because it reads only, then invoice reading with approval before any ERP write, each piloted with exit criteria before it scales.',
      ],
      points: [
        { title: 'Stage 1: Inventory', description: 'What runs, who owns it, and what is switched off.' },
        { title: 'Stage 2: Intake and Roadmap', description: 'One front door and an approved list of builds.' },
        { title: 'Stage 3: Controls', description: 'Sign-in, identities, logs and private cloud AI in place.' },
        { title: 'Stage 4: First Builds', description: 'Read-only first, ERP writes with approval next.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When an Enterprise AI Automation Program Is Not the Right Fit',
      accentWords: 3,
      paragraphs: [
        'Some requests we turn down, and it is better to say so up front. We do not sell a platform or hold certifications on your behalf. We do not build automations that bypass your security review, run under personal accounts, or write to your ERP without approval. We do not promise uptime, savings or timelines before discovery.',
        'If your organisation has a handful of automations and one team building them, a full program is more process than you need; a simple inventory and a few controls will do, and the audit will say so. If there is no executive sponsor to approve a roadmap, start there first. And if the processes themselves are not agreed across departments, automating them only makes the disagreement faster.',
      ],
      points: [
        { title: 'No Platform to Sell', description: 'We work with the tools you already license.' },
        { title: 'No Shortcuts', description: 'No personal accounts, no skipped reviews, no unapproved ERP writes.' },
        { title: 'No Early Promises', description: 'No uptime, savings or timelines before discovery.' },
        { title: 'Sized to Need', description: 'A small estate gets an inventory, not a bureaucracy.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who Enterprise AI Automation Is For',
    items: [
      { title: 'Transformation and Operations Leaders', description: 'Leaders fielding automation requests from every department and needing a way to rank them.' },
      { title: 'IT and Security Teams', description: 'Teams who need data flows, identities and logs documented before anything goes live.' },
      { title: 'Center of Excellence Leads', description: 'People setting up or rebuilding a CoE for AI as well as workflow automation.' },
      { title: 'Finance and Shared Services', description: 'Teams whose processes run through the ERP and need approval before every write.' },
      { title: 'Executive Sponsors', description: 'Sponsors who want a roadmap and a view of what runs, without manual updates.' },
      { title: 'Regulated Organisations', description: 'Firms whose reviewers expect SOC 2 evidence, questionnaires and impact assessments.' },
    ],
  },

  integrations: {
    eyebrow: 'Integrations',
    heading: 'Technologies and Integrations',
    paragraphs: [
      'Enterprise programs usually span an ERP, a CRM, a service desk, collaboration tools, data platforms and one or more clouds. Every system connection depends on the system offering an API or integration, confirmed during discovery, and runs under a workload identity with only the access it needs.',
      'Orchestration runs on the platforms you already license, or on n8n self-hosted in your cloud when data must stay inside your network. AI models run in your own Azure, AWS or Google Cloud account where possible, so their data terms are part of your existing contracts.',
    ],
    groups: [
      { label: 'ERPs', items: ['SAP', 'Oracle Fusion', 'NetSuite', 'Dynamics 365 Business Central'] },
      { label: 'Orchestration', items: ['Power Automate', 'n8n (self-hosted)', 'Make', 'Zapier', 'UiPath'] },
      { label: 'AI in Your Cloud', items: ['Azure AI Foundry', 'Amazon Bedrock', 'Google Vertex AI'] },
      { label: 'Identity and Secrets', items: ['Microsoft Entra ID', 'Okta', 'Azure Key Vault', 'AWS Secrets Manager', 'HashiCorp Vault'] },
      { label: 'CRMs and Service', items: ['Salesforce', 'HubSpot', 'ServiceNow', 'Zendesk'] },
      { label: 'Collaboration', items: ['Microsoft Teams', 'Outlook', 'Slack'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Enterprises Work With Clickmasters',
    intro: 'We work inside your environment, standards and review processes, and we document everything we build.',
    items: [
      { title: 'No Platform to Sell', description: 'We recommend tools based on your standards and existing licences.' },
      { title: 'Your Cloud, Your Identities', description: 'Automations and AI run in your accounts, under identities you control.' },
      { title: 'Review-Ready From Day One', description: 'Data flows, controls and evidence are prepared before the build.' },
      { title: 'You Own the Result', description: 'You own the automations, accounts and documentation, and pay platform and AI costs directly.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an Enterprise Program Starts',
    intro:
      'Every program follows our six published steps, and your sponsors approve the plan before we build. It starts with a [free automation audit](/free-automation-audit) of what already runs, what is waiting, and which controls your platforms already offer. Where a process needs software no platform provides, we build it as [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software) inside the same controls.',
    steps: [
      { title: 'Discovery', description: 'Stakeholder interviews, an inventory of existing automations and AI tools, and the constraints from IT and security.' },
      { title: 'Strategy and Mapping', description: 'The intake form, scoring model, control standards and first roadmap, approved by your sponsors.' },
      { title: 'Development', description: 'The first automations built in your environment, under your access and change policies.' },
      { title: 'Testing', description: 'Realistic data, failure cases and permission checks, with owners and reviewers involved.' },
      { title: 'Deployment', description: 'Pilots with exit criteria, then phased rollout, with documentation and access handed over.' },
      { title: 'Monitoring and Improvement', description: 'Monitoring and improvement after launch is part of our process; scope and terms are agreed per project.' },
    ],
    note: 'Each rollout phase has its own sign-off, so a problem in one area does not hold up the whole program.',
  },

  cta: {
    bandHeading: 'Planning an enterprise program?',
    heading: 'Start With What Already Runs',
    description:
      'Book a free audit. We will look at the automations and AI tools you already have, the requests waiting, and the controls your platforms offer, then suggest where your program should start and which requests are not worth automating yet.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'Enterprise AI Automation: Common Questions',
  faqSideText: 'Planning an enterprise program? Book a free audit and we will review what already runs and where to start.',
  faqs: [
    {
      question: 'What is enterprise AI automation?',
      answer:
        'It is the use of workflow automation, AI models and system integrations across many departments, run as one program with shared rules for how automations are requested, chosen, built, secured, approved, logged, changed and retired.',
    },
    {
      question: 'How is it different from RPA?',
      answer:
        'RPA works a screen like a person, which is useful when a system has no API. Enterprise AI automation is the wider program: APIs, workflows, AI steps and, where needed, RPA, all under the same intake, controls and owners.',
    },
    {
      question: 'How do you prioritise which processes to automate first?',
      answer:
        'Every request goes through one intake form and is scored on business value, effort, risk, data sensitivity, dependencies and how easily it could be switched off. Low-risk, high-value requests go first; ERP writes and sensitive data come once the controls are proven.',
    },
    {
      question: 'What does an automation center of excellence do?',
      answer:
        'It runs the program: the intake form and scoring, platform standards and controls, the inventory, the review cadence and training for builders and owners. Most enterprises use a hub that sets standards and spokes in each department that build within them.',
    },
    {
      question: 'Why do AI pilots fail to reach production?',
      answer:
        'Usually because nobody owns the next step, the security review was never started, or users were never trained. We write exit criteria before each pilot starts, covering errors, exceptions, security sign-off, training and the future owner.',
    },
    {
      question: 'How do you stop shadow AI?',
      answer:
        'By making the official route easier. An inventory finds what already runs, an owner is found for each tool or it is switched off, and one intake form gives teams a faster way to get what they need than building alone.',
    },
    {
      question: 'Can AI automation run in our own cloud?',
      answer:
        'Yes. Models can run in your own Azure, AWS or Google Cloud account, under your contract, in the region you choose. Each provider publishes its own data terms, and we check the retention terms for each model before it is used.',
    },
    {
      question: 'Is our data used to train AI models?',
      answer:
        'Microsoft, AWS and Google each say they do not use customer prompts to train models without permission on their enterprise AI services, with some retention exceptions per model. We document the terms for every model in your program.',
    },
    {
      question: 'Should AI write directly into the ERP?',
      answer:
        'Not without approval. AI reads first; anything written back to the ERP is approved by a named person and made through the ERP’s API under an identity with only the permissions that job needs.',
    },
    {
      question: 'How do you handle our security review?',
      answer:
        'We prepare data flows, systems and AI providers, processing locations, identities, permissions and logging for each automation, gather vendor evidence such as SOC 2 reports, and answer your reviewers’ questionnaires. We do not claim certifications.',
    },
    {
      question: 'Where do the automations run, and who owns them?',
      answer:
        'They run in your accounts and cloud, under identities you control. You own the automations, accounts and documentation, and pay platform and AI usage costs directly.',
    },
    {
      question: 'How do we choose an enterprise AI automation partner?',
      answer:
        'Look for a partner with no platform to sell, who builds in your accounts, prepares for your security review from the start, documents everything, and leaves your own team able to run the program without them.',
    },
  ],
};
