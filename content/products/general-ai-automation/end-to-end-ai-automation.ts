// content/products/general-ai-automation/end-to-end-ai-automation.ts
// Copy + SEO for /products/general-ai-automation/end-to-end-ai-automation.
// Rewritten 10 December 2026. Package: content/seo-content/products-end-to-end-ai-automation-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "end-to-end AI automation", treated as a DELIVERY MODEL: who does what at each stage, building
//   in the client's own accounts, test environments and versions, monitoring and failure alerts, launch and rollback,
//   handover, upkeep after launch, AI literacy and leaving us. Do NOT target what gets built (custom AI automation
//   software), process redesign (AI process optimization), governed programs and pilots at scale (enterprise AI
//   automation solutions) or the rules/AI/people split (intelligent business automation).
// - Clickmasters' published six steps: Discovery, Strategy and Mapping, Development, Testing, Deployment, Monitoring
//   and Improvement. No SLAs, response times, uptime figures, durations, prices or guarantees. Scope and terms of
//   support after launch are agreed per project.
// - No statistics, percentages, testimonials, client names, certifications or compliance claims. Not legal advice.
//   The worked example is an illustration, not a client case.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts: Zapier asset ownership on member removal, Classic Zap version history by plan,
//   error notifications and autoreplay; Make organization roles, invitations, scenario versions (60 days) and error
//   handlers (Skip, Retry, Resume, Commit, Rollback; Break/Ignore rename claim dropped 11 Dec 2026, no primary source) and error emails; n8n projects
//   and roles, user deletion transfer, moving workflows, Git-based environments, workflow history, error workflows;
//   Power Automate co-owners, service principal owners, failure notifications, flow checker; Power Platform ALM test
//   environments and solutions; OpenAI evaluation best practices and the Evals dashboard shutdown (30 Nov 2026);
//   Anthropic success criteria and evaluations; EU AI Act Article 4 as amended (AI Act Service Desk).
//   Not used: Zapier plan scope for member transfer, the autoreplay attempt count, Make moves between teams, any
//   OpenAI quote about model upgrades, the amending regulation's number.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const END_TO_END_AI_AUTOMATION_PATH = '/products/general-ai-automation/end-to-end-ai-automation';

export const endToEndAiAutomationSeo: HubSeo = {
  name: 'End-to-End AI Automation',
  path: END_TO_END_AI_AUTOMATION_PATH,
  title: 'End-to-End AI Automation Delivery | Clickmasters',
  description:
    'End-to-end AI automation from one team, built in your own accounts: who does what at each stage, testing, alerts, launch and rollback, handover and upkeep.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'End-to-End AI Automation', path: END_TO_END_AI_AUTOMATION_PATH },
  ],
};

export const endToEndAiAutomationKeywords = [
  'end-to-end AI automation',
  'end-to-end automation services',
  'AI automation implementation partner',
  'done-for-you AI automation',
  'AI automation project lifecycle',
  'AI automation delivery process',
  'client-owned automation accounts',
  'test environment for automation',
  'automation version control',
  'automation monitoring and alerts',
  'automation rollback plan',
  'AI evaluation before launch',
  'automation handover and documentation',
  'AI literacy training',
  'automation maintenance and support',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'AI automation for business', href: '/products/general-ai-automation', section: 'What Is End-to-End AI Automation?' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'What Is End-to-End AI Automation?' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'Who Does What at Each Stage' },
  { anchor: 'AI process optimization', href: '/products/general-ai-automation/ai-process-optimization', section: 'Who Does What at Each Stage' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What Every Delivery Includes' },
  { anchor: 'AI agent development services', href: '/services/ai-agent-development', section: 'What Every Delivery Includes' },
  { anchor: 'Zapier', href: '/platforms/zapier-automation-services', section: 'Client-Owned Automation Accounts' },
  { anchor: 'Make', href: '/platforms/make-automation-services', section: 'Client-Owned Automation Accounts' },
  { anchor: 'n8n', href: '/platforms/n8n-automation-services', section: 'Client-Owned Automation Accounts' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'A Test Environment for Automation, and Versions' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'Automation Monitoring and Alerts' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'AI Evaluation Before Launch' },
  { anchor: 'AI integration services', href: '/products/general-ai-automation/ai-integration-services', section: 'Tools and Systems We Deliver In' },
  { anchor: 'data and integration services', href: '/services/data-and-integration', section: 'Tools and Systems We Deliver In' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Tools and Systems We Deliver In' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'Example: A Letting Agency’s Repair Requests' },
  { anchor: 'custom AI automation software', href: '/products/general-ai-automation/custom-ai-automation-software', section: 'When End-to-End Is Not the Right Model' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How an End-to-End Project Starts' },
  { anchor: 'who we are and how we work', href: '/about', section: 'How an End-to-End Project Starts' },
] as const;

export const endToEndAiAutomation: ProductPageContent = {
  layout: { introTone: 'secondary', featuresColumns: 4 },

  hero: {
    badge: 'End-to-End AI Automation',
    heading: 'End-to-End AI Automation, Built in Your Accounts and Handed Over',
    accentWords: 5,
    subheading:
      'End-to-end AI automation means one team carries a project from the first audit to a monitored, documented system that runs in accounts you own. This page sets out who does what at each stage, how builds are tested and versioned, how failures reach a person, how launch and rollback work, what you receive at handover and what upkeep looks like.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See the Delivery Stages', href: '#how-it-works' },
    image: '/images/products/end-to-end-ai-automation/og.webp',
    imageAlt:
      'End-to-end AI automation delivery explained by Clickmasters: stages from audit to handover, built in client-owned accounts with testing, alerts and rollback',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['One team, every stage', 'Built in your accounts', 'Tested before launch', 'Failures reach a person', 'A rollback plan', 'Handover you can use'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is End-to-End AI Automation?',
    paragraphs: [
      'End-to-end AI automation is a delivery model for AI automation implementation. One team takes a project through every stage: understanding the process, designing the automation, building it, testing it, putting it live, and looking after it once it runs. The same people who heard how your team works are the people who build it and answer for it when something fails. Nothing is lost between a strategist, a builder and whoever is left to maintain it.',
      'The phrase is used loosely. Some providers mean they will build everything inside their own platform and rent it back to you. Others mean a consultancy that hands a design to a subcontractor. We use it in a narrower sense: our end-to-end automation services cover every stage, but the result lives in accounts you own, with documentation good enough that someone else could take it over. A done-for-you AI automation project should leave you more in control, not less.',
      'This page is about how the work is delivered. For the kinds of automation themselves, see [AI automation for business](/products/general-ai-automation). For the six published steps every project follows, see our [AI process automation services](/services/ai-automation). What follows is the detail behind those steps: responsibilities, accounts, testing, monitoring, launch, handover and upkeep.',
    ],
    problems: [
      'A strategy is written by one firm and built by another, and the rules get lost in between.',
      'Automations run in a freelancer’s account that nobody else can open.',
      'Changes are made straight in the live workflow, with no way back.',
      'Failures go to an inbox nobody reads, so customers notice first.',
      'There is no written record of what the automation does or why.',
      'When the original builder leaves, nobody can safely change anything.',
    ],
  },

  explainer: {
    eyebrow: 'Responsibilities',
    heading: 'Who Does What at Each Stage',
    paragraphs: [
      'An AI automation implementation partner should be able to say, for every stage, what they do, what you do and what decision ends it. Vague answers here are a common reason projects stall: the builder waits for sample data, the client waits for a design, and the people who will use the automation hear about it at launch.',
      'Your side is smaller than you might expect, but it cannot be skipped. You name one owner for the process, someone who can answer questions and make decisions. You give access to the systems involved, ideally through accounts created for the purpose. You provide a set of real past cases, including the awkward ones. You test the build with the people who will use it. And you approve each stage before the next one starts.',
      'Our side is the rest of the AI automation delivery process: interviewing the people who do the work, mapping it, designing the automation, building, testing, launching, documenting and monitoring. If the question is which processes to automate across the whole company, that is earlier work under [AI strategy and advisory](/services/ai-strategy-advisory). If the process itself is tangled, it is redesigned first, which we cover under [AI process optimization](/products/general-ai-automation/ai-process-optimization).',
    ],
    points: [
      { title: 'Discovery', description: 'We interview and observe. You provide the process owner, access and real past cases. Ends with an agreed scope and the measures of success.' },
      { title: 'Strategy and Mapping', description: 'We design the steps, checks and approvals. You review the plan. Ends with your written approval.' },
      { title: 'Development', description: 'We build in your accounts. You answer questions as they come up. Ends with a build ready to test.' },
      { title: 'Testing', description: 'We run past cases and failure scenarios. Your team tries it. Ends with your sign-off to launch.' },
      { title: 'Deployment', description: 'We switch it on with a rollback plan. You tell the team. Ends with the handover pack.' },
      { title: 'Monitoring and Improvement', description: 'We watch alerts and results. You report what feels wrong. Scope and terms are agreed per project.' },
    ],
  },

  features: {
    eyebrow: 'What Is Included',
    heading: 'What Every Delivery Includes',
    intro:
      'Whether the build is [AI workflow automation](/services/ai-workflow-automation) across a few tools or an agent built through our [AI agent development services](/services/ai-agent-development), the same eight things are part of the delivery.',
    items: [
      { title: 'A Written Plan You Approve', description: 'Triggers, steps, checks, approvals and exceptions, agreed before anything is built.' },
      { title: 'Your Accounts, Not Ours', description: 'Workflows, connections and AI keys created in accounts your business owns.' },
      { title: 'A Place to Test', description: 'A separate test setup or copy, so changes are never tried out on live work.' },
      { title: 'Versions You Can Return To', description: 'Saved, named versions and a record of what changed and why.' },
      { title: 'Alerts That Reach a Person', description: 'Failures sent to a named owner and a backup, not only to the builder.' },
      { title: 'A Rollback Plan', description: 'How to switch the automation off and return to the manual process, written down and tested.' },
      { title: 'A Handover Pack', description: 'Diagrams, settings, credentials list, runbook and test cases, in your files.' },
      { title: 'Training for the People Involved', description: 'Users and approvers taught what the automation does and what the AI can get wrong.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'The AI Automation Project Lifecycle, Stage by Stage',
    intro: 'From idea to production in eight stages: our six published steps, with the free audit before them and handover shown as its own stage. Each one ends with something you can see.',
    steps: [
      { title: 'Free Audit', description: 'One process looked at with you, and an honest view of whether it is worth automating.' },
      { title: 'Discovery', description: 'Interviews, real cases, the systems involved and who decides what.' },
      { title: 'Strategy and Mapping', description: 'The design written down: steps, checks, approvals, exceptions and the log.' },
      { title: 'Development', description: 'Built in your accounts, in a test setup, with versions saved as it grows.' },
      { title: 'Testing', description: 'Past cases, failure scenarios and your team’s own tries, with results recorded.' },
      { title: 'Deployment', description: 'Switched on with alerts, a rollback plan and the team told what to expect.' },
      { title: 'Handover', description: 'Documentation, credentials list, runbook and training delivered and walked through.' },
      { title: 'Monitoring and Improvement', description: 'Alerts, exceptions and AI output watched; changes made in test first.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What One Team From Audit to Upkeep Gives You',
    intro:
      'The gain is not speed for its own sake. It is fewer gaps: fewer rules lost in a handoff, fewer surprises at launch and fewer systems nobody understands.',
    items: [
      { title: 'One Point of Accountability', description: 'The team that designed it is the team that fixes it.' },
      { title: 'Nothing Lost in Handoffs', description: 'The exceptions heard in discovery are the ones built and tested.' },
      { title: 'Ownership From Day One', description: 'Everything lives in your accounts, so access stays with your business.' },
      { title: 'Safer Changes', description: 'Tested away from live work, with a saved version to return to.' },
      { title: 'Problems Found Early', description: 'Alerts go to people who can act, before customers notice.' },
      { title: 'Freedom to Move On', description: 'Documentation good enough for your team or another provider to take over.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'Testing the AI',
    heading: 'AI Evaluation Before Launch',
    paragraphs: [
      'Ordinary workflow steps either work or they do not, and a handful of test runs shows which. The AI steps are different: a model can handle nine emails well and misread the tenth. So AI evaluation before launch is a stage of its own. Anthropic’s guidance on evaluations says that building a successful LLM-based application starts with clearly defining success criteria and then designing evaluations to measure performance against them, and that evaluations should mirror the real-world task distribution, edge cases included.',
      'In practice we build a test set from your own past cases, agree with you what a correct result looks like for each, and run the AI step against it. The results are recorded per case, so everyone can see where it fails and whether a failure matters. OpenAI’s evaluation best practices suggest continuous evaluation, running evals on every change. We follow that: the same test set is run again whenever the instructions, the model or the input changes. OpenAI shut down its own Evals dashboard on 30 November 2026, which is a good reminder to keep test sets in your files rather than in any one vendor’s tool. Our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation) explains why the more freedom an AI step has, the larger this test set needs to be.',
    ],
    aiDoes: [
      'Reads and classifies incoming requests',
      'Pulls fields out of emails and documents',
      'Drafts replies, notes and summaries',
      'Suggests a route or next step',
      'Flags cases that look unusual',
      'Is re-tested on every change',
    ],
    peopleDo: [
      'Decide what a correct result looks like',
      'Approve the test results before launch',
      'Take decisions with consequences',
      'Report outputs that feel wrong',
      'Approve changes to instructions or models',
      'Own the process and its rules',
    ],
  },

  spotlight: {
    eyebrow: 'Ownership',
    heading: 'Client-Owned Automation Accounts',
    paragraphs: [
      'The single most important delivery decision is whose account the automation lives in. We build in client-owned automation accounts, so you hold the subscription, the workflows and the connections, and we are invited in as users. Each platform handles this differently, and the details matter when someone leaves.',
      'In [Zapier](/platforms/zapier-automation-services), when an account admin removes a member, ownership of that person’s Zaps and folders transfers to a new owner the admin chooses, or to the account owner. Zapier’s help centre also says to check that the new owner has access to every app connection a Zap uses, and to share any connection they lack. In [Make](/platforms/make-automation-services), the Owner is the only role that can transfer ownership of an organization or delete it, and only owners and admins can invite people, which is why the owner should always be someone in your business.',
      'In [n8n](/platforms/n8n-automation-services), workflows and credentials are grouped into projects, and the built-in project roles are Admin, Editor and Viewer, though team projects are not available on the Community editions. When a user is deleted in the n8n interface, their workflows, credentials and data tables can be transferred to another user or project; n8n’s documentation notes that deleting a user through the API removes their data permanently unless a transfer target is given. In Power Automate, Microsoft says a flow shared with co-owners keeps running if an owner remains, though actions using a departed person’s connections might fail. A flow can also be owned by a service principal, which Microsoft notes is not tied to a user who could leave the organization; the flow has to be in a solution for this.',
      'So every build uses accounts and connections that belong to your business, with at least two people of yours able to sign in as owner or admin. Our own access follows the same rule: we work through user accounts you create for us, with only the access each task needs, credentials stay in your systems rather than in documents or messages, and we are removed at the end of the engagement, or kept with whatever access you choose.',
    ],
    points: [
      { title: 'Zapier', description: 'Removed members’ Zaps move to an owner you choose or the account owner; check connections.' },
      { title: 'Make', description: 'Only the Owner can transfer or delete the organization; keep that role in-house.' },
      { title: 'n8n', description: 'Projects with Admin, Editor and Viewer roles; transfer work before deleting a user.' },
      { title: 'Power Automate', description: 'Co-owners keep flows running; a service principal owner does not leave.' },
      { title: 'Two Owners of Yours', description: 'At least two people in your business with full access.' },
      { title: 'Our Access, Your Choice', description: 'Removed at the end, or kept at the level you decide.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Testing and Versions',
      heading: 'A Test Environment for Automation, and Versions',
      accentWords: 4,
      paragraphs: [
        'Changes to a live automation should never be tried out on live work. Microsoft’s guidance for Power Platform recommends keeping at least one test environment separate from development and production, and says any healthy practice should include using a test environment before deploying anything to production. In Power Platform, solutions are the mechanism for moving flows between those environments. Larger organisations take this further, which we cover under [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions); smaller ones still need a safe place to test.',
        'What that place looks like depends on the platform and plan. n8n supports environments through Git-based source control, on its Enterprise Cloud plan and its Business and Enterprise self-hosted plans, and a newer version of the feature is in preview. On other plans, and in Zapier and Make, a test environment for automation usually means a copy of the workflow pointed at test data, a sandbox account in the connected system, or a test inbox.',
        'Automation version control is the other half. Zapier keeps version history for Classic Zaps by plan: none on Free, one month on Professional, six months on Team and one year on Enterprise. Make stores each saved version of a scenario for 60 days, and keeps the latest version until a newer one is saved; it notes that a restored version is not saved automatically. n8n keeps workflow versions from the last 24 hours for all users, longer on paid plans, and never prunes named versions automatically. Because these windows differ, we also export each released version to your own files with a short note of what changed.',
      ],
      points: [
        { title: 'Test Away From Live Work', description: 'A separate environment, a copy on test data or a sandbox account.' },
        { title: 'Named Releases', description: 'Each version that goes live is named and described.' },
        { title: 'Exports in Your Files', description: 'Released versions saved outside the platform, so history limits do not matter.' },
        { title: 'Change Notes', description: 'What changed, why and who approved it.' },
        { title: 'Re-Test Before Release', description: 'The same test cases run again on every change.' },
      ],
    },
    {
      eyebrow: 'Monitoring',
      heading: 'Automation Monitoring and Alerts',
      accentWords: 4,
      paragraphs: [
        'Every platform can tell someone when a run fails. The question is who that someone is. By default Zapier emails the account for each error as it happens, but it does not send those emails when an error handler runs, so a handled error is silent unless the handler itself reports it. Make emails by default when an error stops a scenario and when it disables a scenario because of repeated errors. In n8n, a separate error workflow starting with an Error Trigger node can be set for each workflow, and one error workflow can serve many. Power Automate emails a flow’s owners and co-owners when a failure matches a known issue with a specific fix, with a 28-day cooldown per flow, and sends a weekly digest that covers all failures. Microsoft notes that these emails are never sent to environment or tenant admins.',
        'So automation monitoring and alerts are designed, not assumed. Each workflow has a named owner in your business and a backup. Failures go to a shared channel they watch, with the run link and the input that failed. Handled errors are counted too, because a rising number of handled errors is often the first sign that something upstream has changed.',
        'Platforms also offer recovery tools. Make’s error handlers let a scenario skip a failed item, retry, carry on with a substitute value, or stop and either commit or roll back what was done. Zapier’s autoreplay re-runs errored Classic Zap runs on paid plans. We use these carefully: retrying an action that sends an email or creates an invoice can do it twice. The AI side is watched as well, through sampled outputs and the exception queues described under [intelligent business automation](/products/general-ai-automation/intelligent-business-automation).',
      ],
      points: [
        { title: 'Named Owner and Backup', description: 'In your business, for every workflow.' },
        { title: 'A Watched Channel', description: 'Failures posted where people look, with the run link and input.' },
        { title: 'Handled Errors Counted', description: 'A rise is an early warning of an upstream change.' },
        { title: 'Retries With Care', description: 'Never on steps that would send or charge twice.' },
        { title: 'AI Output Sampled', description: 'Correct-looking runs checked, not only failed ones.' },
      ],
    },
    {
      eyebrow: 'Launch',
      heading: 'Going Live With an Automation Rollback Plan',
      accentWords: 5,
      paragraphs: [
        'Launch day is planned like any other change to how a team works. Before anything is switched on, there is a written automation rollback plan: how to turn the automation off, how work returns to the manual process, who decides to do it, and how cases caught halfway are found and finished. The plan is tested in the test setup, not just written.',
        'Where possible we launch narrowly. One request type, one team or one mailbox goes first, while everything else stays manual. For the first period, people review every AI output before it takes effect, and the review drops only when the results justify it. If something goes wrong, the previous version is restored or the automation is paused, and the cases in between are handled by hand using the log.',
        'The people affected are told before launch: what will change for them, what to do when the automation gets something wrong, and who to tell. Much of the trust an automation earns, or loses, is decided in its first weeks.',
      ],
      points: [
        { title: 'Off Switch Documented', description: 'How to stop it and who can decide to.' },
        { title: 'Manual Process Kept', description: 'The old way still works while the new one proves itself.' },
        { title: 'Half-Done Cases Found', description: 'The log shows which cases need finishing by hand.' },
        { title: 'Narrow First', description: 'One request type, team or mailbox before the rest.' },
        { title: 'Team Told Beforehand', description: 'What changes, what to do when it is wrong, who to tell.' },
      ],
    },
    {
      eyebrow: 'Handover',
      heading: 'Automation Handover and Documentation',
      accentWords: 4,
      paragraphs: [
        'Automation handover and documentation is the part easily skipped, and the part that decides whether you can ever change provider. Our handover pack is written for someone who was not in the project: a new operations manager, your own IT team or another agency.',
        'It contains a plain-language description of what the automation does and does not do; a diagram of each workflow; every setting that matters, including AI instructions and the model used; a list of every account and connection, who owns it and where the credentials are held (never the credentials themselves in the document); the runbook for common failures; the rollback plan; and the test cases with their expected results. The pack lives in your own files, and we walk through it with the people who will own the automation.',
      ],
      points: [
        { title: 'What It Does and Does Not Do', description: 'In plain language, for anyone in the business.' },
        { title: 'Diagrams and Settings', description: 'Every workflow, AI instruction and model choice.' },
        { title: 'Accounts and Connections', description: 'Who owns each one and where credentials are held.' },
        { title: 'Runbook and Rollback', description: 'What to do when it fails, and how to switch it off.' },
        { title: 'Test Cases', description: 'Inputs and expected results, to re-run after any change.' },
      ],
    },
    {
      eyebrow: 'After Launch',
      heading: 'Automation Maintenance and Support After Launch',
      accentWords: 5,
      paragraphs: [
        'Automations change even when nobody touches them. A connected app changes a field, an API is retired, a platform renames a feature, or an AI provider updates a model so the same instruction gives a slightly different answer. Automation maintenance and support is how those changes are caught before they cause harm.',
        'Monitoring and improvement is the sixth step of our process, and the scope and terms are agreed per project. Typically it covers watching alerts and exception queues, re-running the AI test set when a model or instruction changes, checking the measures agreed in discovery, such as time per case, error rate and volume, against the figures from before launch, applying platform changes in the test setup first, reviewing sampled outputs, and suggesting improvements as real cases show where the design is too strict or too loose. Every change follows the same route as the original build: tested away from live work, approved, released as a named version and noted in the handover pack.',
        'You can take this over yourselves once the automation is stable, which the handover pack is designed for, or keep us involved. Either is fine; the choice should be yours, and it should be easy to change.',
      ],
      points: [
        { title: 'Upstream Changes Caught', description: 'App fields, retired APIs and renamed platform features.' },
        { title: 'Model Updates Re-Tested', description: 'The AI test set run again before the change goes live.' },
        { title: 'Same Route for Every Change', description: 'Test, approve, release a named version, update the pack.' },
        { title: 'Your Choice of Who Runs It', description: 'Your team, us, or a mix, and easy to change.' },
      ],
    },
    {
      eyebrow: 'People',
      heading: 'AI Literacy Training for the People Who Use It',
      accentWords: 3,
      paragraphs: [
        'An automation is only as safe as the people around it. The approver who clicks through AI output without reading it, and the user who assumes the AI is always right, are two common causes of trouble. So AI literacy training is part of the handover, sized to the role: users learn what the automation does and what to do when it is wrong; approvers learn what the AI is likely to get wrong and what to check; owners learn how to read the alerts, the log and the test results.',
        'In the EU this is also a legal duty. Article 4 of the AI Act, as amended in 2026, requires providers and deployers of AI systems to take measures to support the development of AI literacy of their staff and others operating AI systems on their behalf, taking into account their knowledge and experience and the context the systems are used in. The amended text says this does not require guaranteeing any specific level of AI literacy for any individual. This is general information, not legal advice.',
        'Training also answers the question people ask first: what this means for their job. In the delivery described here, people stay in the process. They review, approve and handle the exceptions, and the automation takes the retyping and chasing. Any change to roles is your decision, and it is easier when the people affected understand what the automation does.',
      ],
      points: [
        { title: 'Users', description: 'What the automation does and what to do when it is wrong.' },
        { title: 'Approvers', description: 'What the AI tends to get wrong and what to check.' },
        { title: 'Owners', description: 'Reading alerts, logs and test results.' },
        { title: 'EU AI Act Article 4', description: 'As amended: take measures to support AI literacy, suited to role and context.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: A Letting Agency’s Repair Requests',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of how a delivery would run, not a client case. A letting agency managing a few hundred homes receives repair requests from tenants by email and web form. Staff read each one, work out the trade and urgency, log a job in the property management system and ask a contractor for a slot. Urgent leaks get lost among routine requests.',
        'In discovery, we sit with the two people who handle requests and collect a few months of past ones. In mapping, we agree the design: AI reads each request and suggests the trade and urgency, a rule checks the property and tenancy, an urgent request goes straight to a named person, and routine jobs are logged automatically with a drafted contractor request that a person approves. The agency approves the plan. Development happens in the agency’s own automation account and a test copy of its job log. Testing runs the past requests through, and the AI’s urgency calls are compared with what staff decided at the time.',
        'Launch starts with one office. For the first weeks staff approve every logged job, and urgent misses are reviewed daily. The handover pack, the rollback plan and a short training session go to the office manager, who becomes the owner, with a colleague as backup. Choosing the right tools for a process like this is covered on our page on [AI workflow and business process automation](/products/ai-workflow-business-process-automation).',
      ],
      points: [
        { title: 'Discovery', description: 'Two staff interviewed; months of past requests collected.' },
        { title: 'Design', description: 'AI suggests trade and urgency; rules check; people approve.' },
        { title: 'Testing', description: 'AI urgency calls compared with what staff decided.' },
        { title: 'Launch', description: 'One office first, every job approved at the start.' },
        { title: 'Handover', description: 'Office manager as owner, a colleague as backup.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When End-to-End Is Not the Right Model',
      accentWords: 4,
      paragraphs: [
        'If you have a capable in-house team and only need a design reviewed, or one difficult integration built, paying for every stage makes little sense. If the need is a piece of software rather than a workflow, our page on [custom AI automation software](/products/general-ai-automation/custom-ai-automation-software) covers that. And if nobody in your business can own the automation after launch, the first step is finding that person, because an automation with no owner will eventually fail without anyone noticing.',
        'We will also say no if the request is to build in an account we control and rent it back, or to launch without testing on real cases. Both make the project faster at the start and much harder later.',
      ],
      points: [
        { title: 'Strong In-House Team', description: 'A design review or one build may be all you need.' },
        { title: 'Software, Not a Workflow', description: 'A custom application may fit better.' },
        { title: 'No Owner After Launch', description: 'Find the owner first.' },
        { title: 'Our Account, or No Testing', description: 'We decline both.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Who End-to-End AI Automation Suits',
    items: [
      { title: 'Teams Without Automation Staff', description: 'Businesses with no in-house builder who still want to own what is built.' },
      { title: 'Owners Burned by Handoffs', description: 'Teams whose earlier projects stalled between a strategist and a builder.' },
      { title: 'Operations Leads', description: 'People responsible for a process who want one team to answer to.' },
      { title: 'Growing Businesses', description: 'Firms adding automations who need them documented and maintainable.' },
      { title: 'Teams Inheriting Automations', description: 'Businesses with workflows built by someone who has left.' },
      { title: 'Firms With EU Staff or Customers', description: 'Teams that want training and records in place from the start.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Tools and Systems We Deliver In',
    paragraphs: [
      'We deliver in the platforms you already pay for where they can do the job: Zapier, Make, n8n or Power Automate for workflows, with AI models from OpenAI, Anthropic or Google, and your CRM, help desk, finance system and email as the systems of record. Each connection depends on the system offering an API or integration, which is confirmed during discovery.',
      'Where the AI needs to reach company data or several systems at once, the connection work is covered on our [AI integration services](/products/general-ai-automation/ai-integration-services) page, and deeper data work under [data and integration services](/services/data-and-integration). Older systems without an API can sometimes be reached with [robotic process automation](/services/robotic-process-automation), decided case by case.',
    ],
    groups: [
      { label: 'Workflow Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'AI Models', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Version and Release', items: ['Git', 'Power Platform solutions', 'Exported workflow files'] },
      { label: 'Alerts', items: ['Microsoft Teams', 'Slack', 'Email'] },
      { label: 'Documentation', items: ['SharePoint', 'Google Drive', 'Notion', 'Confluence'] },
      { label: 'Systems of Record', items: ['CRMs', 'Help desks', 'Finance systems', 'Databases'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for End-to-End AI Automation',
    intro: 'We carry the whole project, and we build it so you never depend on us to keep it running.',
    items: [
      { title: 'Your Accounts From Day One', description: 'You own the workflows, connections and documentation, and pay platform and AI usage costs directly.' },
      { title: 'Tested on Your Cases', description: 'The AI is evaluated on your past cases before launch and again after every change.' },
      { title: 'Failures Reach Your People', description: 'Alerts go to named owners in your business, not only to us.' },
      { title: 'Easy to Leave', description: 'A handover pack written so another team could take over.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'Getting Started',
    heading: 'How an End-to-End Project Starts',
    intro:
      'Every project starts with a [free automation audit](/free-automation-audit) of one process, with no obligation to continue. It then follows our published six steps, and you approve each one before the next begins. You can read more about [who we are and how we work](/about).',
    steps: [
      { title: 'Discovery', description: 'How the process really runs, the systems involved, real past cases and who decides what.' },
      { title: 'Strategy and Mapping', description: 'The design written down for you to approve before anything is built.' },
      { title: 'Development', description: 'Built in your accounts, in a test setup, with versions saved.' },
      { title: 'Testing', description: 'Past cases, failure scenarios and your team’s tries, with results recorded.' },
      { title: 'Deployment', description: 'Switched on narrowly, with alerts, a rollback plan, handover and training.' },
      { title: 'Monitoring and Improvement', description: 'Alerts, exceptions and AI output watched; changes tested first. Scope and terms are agreed per project.' },
    ],
    note: 'Bring the name of the person who will own the process. Without an owner, no automation stays healthy for long.',
  },

  cta: {
    bandHeading: 'One team, your accounts',
    heading: 'One Team From Audit to Handover, in Your Accounts',
    description:
      'Book a free automation audit and we will look at one process with you and explain how we would carry it from design to a documented, monitored system you own.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'End-to-End AI Automation: Common Questions',
  faqSideText: 'Want to see how your first project would run? Book a free automation audit, with no obligation to proceed.',
  faqs: [
    {
      question: 'What is end-to-end AI automation?',
      answer:
        'It is a delivery model where one team handles every stage of an automation project: discovery, design, build, testing, launch, handover and upkeep. In our version, everything is built in accounts you own and documented so someone else could take it over.',
    },
    {
      question: 'What do we have to do during the project?',
      answer:
        'Name one owner for the process, give access to the systems involved, provide real past cases including awkward ones, test the build with the people who will use it, and approve each stage before the next begins.',
    },
    {
      question: 'Whose account does the automation run in?',
      answer:
        'Yours. Workflows, connections and AI keys are created in accounts your business owns, with at least two of your people able to sign in as owner or admin. We are invited in as users and removed at the end, or kept at the level you choose.',
    },
    {
      question: 'How are our data and system access handled?',
      answer:
        'Your data stays in your own accounts and systems. We are invited in as users with only the access each task needs, credentials are kept in your systems and never written into documents, and our access is removed at the end or kept at the level you choose. Which AI provider and plan processes the data is agreed with you during discovery.',
    },
    {
      question: 'How do you test before going live?',
      answer:
        'Workflow steps are tested in a separate setup or a copy pointed at test data. AI steps are evaluated against a set of your past cases, with what counts as correct agreed with you. Results are recorded per case and you sign off before launch.',
    },
    {
      question: 'What happens when an automation fails?',
      answer:
        'The failure goes to a named owner in your business and a backup, in a channel they watch, with the run link and the input. Handled errors are counted too. Retries are used only where repeating a step cannot send or charge something twice.',
    },
    {
      question: 'Can we undo a change if something goes wrong?',
      answer:
        'Yes. Every release is a named version, exported to your own files, and there is a written rollback plan for switching the automation off and returning to the manual process. Platform version history varies by plan, so we do not rely on it alone.',
    },
    {
      question: 'What is in the handover pack?',
      answer:
        'A plain description of what the automation does and does not do, workflow diagrams, settings and AI instructions, a list of accounts and connections with their owners, a runbook, the rollback plan and the test cases. Credentials are never written into it.',
    },
    {
      question: 'Do you support the automation after launch?',
      answer:
        'Monitoring and improvement is the sixth step of our process, and scope and terms are agreed per project. It usually covers alerts, exception queues, re-testing the AI when a model changes and applying platform changes in test first.',
    },
    {
      question: 'How do we know the automation is working?',
      answer:
        'In discovery we agree a few measures, such as time per case, error or rework rate and volume, and record your figures from before the build. After launch the same measures are checked, along with alerts, exceptions and how often people correct the AI. That shows whether it is working on your own numbers rather than a general promise.',
    },
    {
      question: 'What happens when an AI model is updated?',
      answer:
        'The same instruction can give slightly different answers after an update, so the AI test set is run again before the change reaches live work. If results drop, the instruction is adjusted or the previous model is kept where the provider allows it.',
    },
    {
      question: 'Do our staff need training?',
      answer:
        'Yes, sized to the role. Users learn what to do when the automation is wrong, approvers learn what the AI tends to get wrong, and owners learn to read alerts and logs. In the EU, Article 4 of the AI Act also asks for measures supporting AI literacy.',
    },
    {
      question: 'Do we need technical staff to run it after handover?',
      answer:
        'Not for day-to-day running. You need a named owner and a backup who watch the alerts, follow the runbook and know when to switch the automation off. Changes to the workflows themselves need someone comfortable with the platform, which can be your own team, us or another provider, using the handover pack.',
    },
    {
      question: 'What do we pay for in an end-to-end project?',
      answer:
        'Three things: the delivery work, scoped in a proposal after the free audit; any support after launch, with scope and terms agreed per project; and the platform and AI usage, which you pay directly to the providers because the accounts are yours. We do not publish fixed prices, because the work depends on the process and systems involved.',
    },
    {
      question: 'How long does an end-to-end project take?',
      answer:
        'It depends on the process, the systems involved and how quickly past cases and access can be provided. The plan agreed in discovery sets out the stages and what each one needs from you.',
    },
    {
      question: 'Can we move to another provider later?',
      answer:
        'Yes. Because everything runs in your accounts and the handover pack is written for someone who was not in the project, your own team or another provider can take over without starting again.',
    },
  ],
};
