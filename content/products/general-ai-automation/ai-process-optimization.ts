// content/products/general-ai-automation/ai-process-optimization.ts
// Copy + SEO for /products/general-ai-automation/ai-process-optimization.
// Rewritten 10 December 2026. Package: seo-content/products-ai-process-optimization-seo (01–11).
//
// Accuracy rules for this page (keep them when editing):
// - Primary keyword is "AI process optimization": hands-on analysis and redesign of ONE process before it is
//   automated: mapping without process-mining software (interviews, real cases walked through, system exports),
//   as-is and to-be maps, bottlenecks in office queues (Little's Law), lean waste, removing steps, where approvals
//   and segregation of duties sit, and the automation opportunity assessment (this page owns that term; the parent
//   hub's five questions are the starting point). Do NOT target company-wide roadmaps (AI strategy and advisory),
//   the rules/AI/people split (intelligent business automation), the delivery model (end-to-end AI automation) or
//   the AI + RPA stack (intelligent process automation).
// - Clickmasters does NOT use process-mining or task-mining software. Say so where relevant.
// - No statistics, percentages, time-saved figures, prices, testimonials, client names, certifications,
//   compliance claims, guarantees or SLAs. The worked example and the Little's Law numbers are illustrations.
// - Third-party facts were opened on 10 December 2026 and are listed in the package's 06 file and in
//   content/products/sources.ts: Lean Enterprise Institute lexicon (value-stream mapping, muda, seven wastes);
//   J.D.C. Little, "Little's Law as Viewed on Its 50th Anniversary" (Operations Research, 2011); Hammer, HBR 1990
//   (title and date only); Microsoft Learn process mining and task mining; Celonis and SAP Signavio process mining
//   definitions; ISO 9001 Auditing Practices Group "Guidance on: Processes" (2020); HM Treasury Managing Public
//   Money (April 2026) Box 4.4 on separating authorisation and payment.
//   Re-verified 11 Dec 2026 (all unchanged); added Microsoft Support (Visio) on swimlanes in cross-functional flowcharts.
//   The Microsoft process-mining sentence joins two Microsoft sentences: keep it an unquoted paraphrase.
//   Not used: BPMN specification (omg.org refused automated fetches), Little 1961 (publisher refused), COSO text on
//   segregation of duties (not found), any search-result statistic.
//
// Inline links use [anchor text](/path) and only work in rich fields: paragraphs, features.intro and
// gettingStarted.intro. Every link used is listed in `internalLinks`. No links to noindex /solutions/*/for-* pages.

import type { HubSeo } from '@/lib/hub-seo';
import type { ProductPageContent } from '@/content/products/types';

export const AI_PROCESS_OPTIMIZATION_PATH = '/products/general-ai-automation/ai-process-optimization';

export const aiProcessOptimizationSeo: HubSeo = {
  name: 'AI Process Optimization',
  path: AI_PROCESS_OPTIMIZATION_PATH,
  title: 'AI Process Optimization Before You Automate | Clickmasters',
  description:
    'AI process optimization: map how work really flows, find where it waits, remove steps and place approvals before you automate. No process-mining software used.',
  crumbs: [
    { name: 'Home', path: '/' },
    { name: 'General AI Automation', path: '/products/general-ai-automation' },
    { name: 'AI Process Optimization', path: AI_PROCESS_OPTIMIZATION_PATH },
  ],
};

export const aiProcessOptimizationKeywords = [
  'AI process optimization',
  'business process optimization with AI',
  'process mapping for automation',
  'as-is and to-be process mapping',
  'process bottleneck analysis',
  'automation opportunity assessment',
  'process redesign before automation',
  'removing steps before automating',
  'value-stream mapping',
  'lean waste in office work',
  'Little’s Law',
  'process mining vs process mapping',
  'segregation of duties',
  'where approvals sit in a process',
  'process documentation for automation',
  'current-state map',
  'process discovery',
  'root cause analysis',
];

// Contextual internal links used in the copy below (all indexable; checked 10 Dec 2026).
export const internalLinks = [
  { anchor: 'choosing the first process to automate', href: '/products/general-ai-automation', section: 'What Is AI Process Optimization?' },
  { anchor: 'AI strategy and advisory', href: '/services/ai-strategy-advisory', section: 'What Is AI Process Optimization?' },
  { anchor: 'business process automation services', href: '/services/business-process-automation', section: 'Process Redesign Before Automation' },
  { anchor: 'intelligent business automation', href: '/products/general-ai-automation/intelligent-business-automation', section: 'What the Optimization Covers' },
  { anchor: 'AI workflow automation', href: '/services/ai-workflow-automation', section: 'What the Optimization Covers' },
  { anchor: 'data and integration services', href: '/services/data-and-integration', section: 'Process Mapping for Automation Without Process-Mining Software' },
  { anchor: 'intelligent document processing', href: '/products/ai-document-data-intelligence/intelligent-document-processing', section: 'Lean Waste in Office Work' },
  { anchor: 'AI customer service automation', href: '/products/ai-customer-support/ai-customer-service-automation', section: 'Process Bottleneck Analysis for Office Queues' },
  { anchor: 'AI reporting automation', href: '/services/ai-reporting-automation', section: 'Removing Steps Before Automating' },
  { anchor: 'AI invoice processing software', href: '/products/ai-finance-accounting/ai-invoice-processing-software', section: 'Where Approvals Sit in a Process' },
  { anchor: 'enterprise AI automation', href: '/products/general-ai-automation/enterprise-ai-automation-solutions', section: 'Automation Opportunity Assessment' },
  { anchor: 'robotic process automation', href: '/services/robotic-process-automation', section: 'Automation Opportunity Assessment' },
  { anchor: 'AI agents versus workflow automation', href: '/blog/ai-agents-vs-workflow-automation', section: 'Automation Opportunity Assessment' },
  { anchor: 'how to calculate workflow automation ROI', href: '/blog/workflow-automation-roi', section: 'Automation Opportunity Assessment' },
  { anchor: 'how to automate a business process', href: '/blog/how-to-automate-a-business-process', section: 'Automation Opportunity Assessment' },
  { anchor: 'intelligent process automation', href: '/products/ai-workflow-business-process-automation/intelligent-process-automation', section: 'When Optimization Is Not Needed' },
  { anchor: 'matter intake and legal workflow redesign', href: '/products/industry-specific-ai-automation/ai-legal-automation', section: 'Tools Used in the Work' },
  { anchor: 'AI workflow and business process automation', href: '/products/ai-workflow-business-process-automation', section: 'Tools Used in the Work' },
  { anchor: 'free automation audit', href: '/free-automation-audit', section: 'How the Work Runs' },
  { anchor: 'AI process automation services', href: '/services/ai-automation', section: 'How the Work Runs' },
  { anchor: 'one team carrying it through to launch', href: '/products/general-ai-automation/end-to-end-ai-automation', section: 'How the Work Runs' },
] as const;

export const aiProcessOptimization: ProductPageContent = {
  layout: { introTone: 'paper', featuresColumns: 4 },

  hero: {
    badge: 'AI Process Optimization',
    heading: 'AI Process Optimization: Fix the Process, Then Automate It',
    accentWords: 3,
    subheading:
      'Automating a process with too many steps, handoffs and workarounds gives you a faster version of the same problem. AI process optimization maps how the work really runs, finds where it waits, removes what does not need to exist and places the approvals, so that what gets automated is the simpler process. We do it with interviews, real cases and your own system exports, not process-mining software.',
    primaryCta: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondaryCta: { text: 'See How It Works', href: '#how-it-works' },
    image: '/images/products/ai-process-optimization/og.webp',
    imageAlt:
      'AI process optimization explained by Clickmasters: as-is and to-be process maps, office queue bottlenecks, removed steps and approval points before automation',
    imageWidth: 1200,
    imageHeight: 630,
    marquee: ['Map how it really runs', 'Find where work waits', 'Remove before automating', 'Place the approvals', 'Score each step', 'Then automate'],
  },

  intro: {
    eyebrow: 'The Basics',
    heading: 'What Is AI Process Optimization?',
    paragraphs: [
      'AI process optimization is the work done on one process before it is automated: finding out how it really runs, where work waits, which steps add nothing and where decisions belong, then redesigning it so the version that gets automated is simpler. The “AI” is in two places. It is part of the redesigned process, doing the reading and sorting that people used to do by hand. And it helps with the analysis itself, for example by grouping a few hundred past emails by what they asked for.',
      'Search for the term and you find two different things: industrial optimisation, where models tune a plant or a supply chain, and business process optimization with AI, where office work is redesigned, sometimes called process improvement or workflow optimization. This page is the second. It is also narrower than company-wide planning. Deciding which processes across the business to work on is [AI strategy and advisory](/services/ai-strategy-advisory); this page starts once one process has been chosen, often with the five questions we use for [choosing the first process to automate](/products/general-ai-automation).',
      'One thing we do not do is process mining. We do not install software that reads event logs or records people’s screens. For the size of business we work with, interviews, a sample of real cases and exports from your existing systems show where the problems are, and they cost far less.',
    ],
    problems: [
      'Work waits for days in inboxes and approval queues, then takes minutes.',
      'The same data is typed into two or three systems.',
      'Cases bounce back because something was missing at the start.',
      'Approvals were added after past mistakes and never removed.',
      'Each person runs the process slightly differently.',
      'Nobody has written down how it works, only how it should.',
    ],
  },

  explainer: {
    eyebrow: 'Redesign First',
    heading: 'Process Redesign Before Automation',
    paragraphs: [
      'The argument for process redesign before automation is old. Michael Hammer made it in the Harvard Business Review in 1990 in an article titled “Reengineering Work: Don’t Automate, Obliterate”. The lean tradition makes it from the other side. The Lean Enterprise Institute defines muda, or waste, as any activity that consumes resources without creating value for the customer. Automating waste just produces it faster, and makes it harder to remove later because it is now built into software.',
      'In practice, most processes we look at have three kinds of steps. Some create value: the decision that matters, the reply the customer reads. Some are needed but add nothing the customer would notice: a record kept for audit, a check required by policy. And some exist only because of how the process grew: re-keying data from one system to another, chasing a missing attachment, waiting for a sign-off that is never refused. The third kind is removed first. The second is made as light as possible. Only then is the first kind supported with automation.',
      'Redesign is not a long report. The output is a to-be process clear enough to build from: every step, who or what does it, what it needs, what it produces and what happens when it fails. That is the brief for [business process automation services](/services/business-process-automation), and it is the document that stops the build from copying today’s problems.',
    ],
    points: [
      { title: 'Value Steps', description: 'The decisions and outputs someone actually wants. Supported, not removed.' },
      { title: 'Required Steps', description: 'Audit records and policy checks. Kept, made as light as possible.' },
      { title: 'Accidental Steps', description: 'Re-keying, chasing and needless sign-offs. Removed before anything is built.' },
      { title: 'A Buildable To-Be', description: 'Every step, its owner, inputs, outputs and failure path.' },
    ],
  },

  features: {
    eyebrow: 'What Is Covered',
    heading: 'What the Optimization Covers',
    intro:
      'Eight pieces of work, all on one chosen process. The result feeds directly into the design of [intelligent business automation](/products/general-ai-automation/intelligent-business-automation) or plain [AI workflow automation](/services/ai-workflow-automation), whichever the process needs.',
    items: [
      { title: 'Interviews With the People Who Do It', description: 'Not just the manager. The people who handle the cases every day.' },
      { title: 'Real Cases Walked Through', description: 'A sample of past cases followed from start to finish, including the awkward ones.' },
      { title: 'System Exports', description: 'Timestamps, statuses and volumes pulled from the systems you already have.' },
      { title: 'An As-Is Map', description: 'How the process really runs, with handoffs, waits and rework loops shown.' },
      { title: 'Queue and Wait Analysis', description: 'Where work sits, how much of it and for how long.' },
      { title: 'Steps Removed or Merged', description: 'Each step challenged: does it need to exist, and does it need a person?' },
      { title: 'Approvals Placed', description: 'Where sign-off is needed, by whom, and where duties must be kept apart.' },
      { title: 'A Scored Opportunity List', description: 'Each remaining step assessed for automation, with a recommended first build.' },
    ],
  },

  howItWorks: {
    eyebrow: 'How It Works',
    heading: 'How We Optimize a Process Before Automating It',
    intro: 'Eight steps for one process, from first interview to an agreed design.',
    steps: [
      { title: 'Agree the Boundaries', description: 'Where the process starts and ends, and the owner who decides.' },
      { title: 'Interview the Team', description: 'Everyone who touches it, including the exceptions they handle from memory.' },
      { title: 'Walk Real Cases', description: 'A sample of past cases followed through every system and inbox.' },
      { title: 'Pull System Data', description: 'Exports of timestamps, statuses and volumes to measure waits.' },
      { title: 'Draw the As-Is Map', description: 'Steps, handoffs, waits and loops, checked with the team.' },
      { title: 'Challenge Every Step', description: 'Remove, merge, move earlier or keep, with the reason recorded.' },
      { title: 'Draw the To-Be Map', description: 'The simpler process, with approvals and failure paths in place.' },
      { title: 'Assess and Recommend', description: 'Each step scored for automation and a first build proposed.' },
    ],
  },

  benefits: {
    eyebrow: 'What You Gain',
    heading: 'What Optimizing First Gives You',
    intro:
      'The main gain is that the automation you build is smaller, cheaper to run and easier to change, because it supports a process that no longer carries old workarounds. The as-is numbers also give you a baseline, so the effect of each change can be measured rather than guessed.',
    items: [
      { title: 'Less to Build', description: 'Steps removed before the build never need to be automated or maintained.' },
      { title: 'Shorter Waits', description: 'Queues found and shortened, often by changing the process, not the software.' },
      { title: 'Fewer Bounce-Backs', description: 'Missing information caught at the start instead of halfway through.' },
      { title: 'Clear Ownership', description: 'Each step has an owner, and approvals sit where they are needed.' },
      { title: 'A Process People Agree On', description: 'One written version instead of several private ones.' },
      { title: 'A Better First Build', description: 'The first automation is chosen on evidence, not on who asked loudest.' },
    ],
  },

  aiAutomation: {
    eyebrow: 'AI in the Analysis',
    heading: 'Where AI Helps the Analysis, and Where It Does Not',
    paragraphs: [
      'AI is useful in the analysis itself, mostly for reading volume. Given a few hundred past emails or tickets, a model can group them by what they asked for, which shows what the process really receives rather than what people remember. It can summarise interview notes, draft a first version of a map from a written description, and point out where two people described the same step differently.',
      'It is not a substitute for watching the work. A model reading exports does not know that a step is skipped every Friday, or that one person keeps a private spreadsheet that holds the process together. People confirm every map, and the decisions about what to remove, where approvals go and what to automate are taken by the process owner, not the model.',
    ],
    aiDoes: [
      'Groups past emails and tickets by request type',
      'Summarises interview notes',
      'Drafts a first map from a written description',
      'Flags steps described differently by different people',
      'Totals volumes and waits from system exports',
      'Drafts the process documentation',
    ],
    peopleDo: [
      'Describe how the work really runs',
      'Confirm or correct every map',
      'Decide which steps to remove',
      'Decide where approvals sit',
      'Choose what to automate first',
      'Own the redesigned process',
    ],
  },

  spotlight: {
    eyebrow: 'Mapping',
    heading: 'Process Mapping for Automation Without Process-Mining Software',
    paragraphs: [
      'Process mining vs process mapping is a common question, and the difference is the source of the evidence. Microsoft describes process mining as a technology that helps businesses understand their real processes by extracting event data from their systems of record. Celonis says every step of a business process leaves a digital footprint, event log data, in transactional systems. SAP Signavio describes it as a data-driven method that reconstructs how processes actually run from event logs. Task mining goes further: Microsoft describes it as capturing the detailed steps of tasks people perform on their desktops.',
      'These tools are built for large organisations whose processes run through a few big systems that log every event. Most small and mid-sized businesses do not work like that. Half the process happens in email, chat and spreadsheets that log nothing useful, and recording people’s screens raises questions most teams would rather not face. So our process discovery, the stage of finding out how the work really runs, uses three cheaper sources that, together, catch what event logs miss.',
      'The first is interviews with the people who do the work, one at a time, asking them to describe the last few cases they handled rather than the process in general. The second is walking real cases through: taking a sample of past cases and following each one through every inbox and system, noting every handoff and wait. The third is exports from your existing systems, such as created and closed dates from a help desk or approval timestamps from a finance system, which turn “it feels slow” into numbers. Where an export needs joining across systems, that is ordinary [data and integration services](/services/data-and-integration) work.',
    ],
    points: [
      { title: 'Process Mining', description: 'Software reconstructs the process from system event logs. Suited to large, log-rich systems.' },
      { title: 'Task Mining', description: 'Software records the steps people take on their desktops.' },
      { title: 'Process Mapping', description: 'People describe and walk through the process; the map is drawn and checked with them.' },
      { title: 'Interviews', description: 'The last few real cases each person handled, not the process in general.' },
      { title: 'Cases Walked Through', description: 'A sample followed through every inbox and system.' },
      { title: 'System Exports', description: 'Dates and statuses that turn impressions into numbers.' },
    ],
  },

  extras: [
    {
      eyebrow: 'Maps',
      heading: 'As-Is and To-Be Process Mapping',
      accentWords: 3,
      paragraphs: [
        'ISO’s quality management guidance defines a process as a set of interrelated or interacting activities that use inputs to deliver an intended result, and describes the process approach as understanding and managing activities as interrelated processes that function as a coherent system. That is a fair description of what as-is and to-be process mapping is for: seeing the process as one system rather than as a series of separate jobs.',
        'The as-is map, also called the current-state map, shows the process as it runs today, not as the procedure says. We use simple swimlane diagrams, one lane per role or system, because everyone can read them. Microsoft’s Visio guidance describes the same idea: in a cross-functional flowchart, the swimlanes represent functional units such as departments or positions. Each step records who does it, what it needs, what it produces and how long work typically waits before it. Rework loops, where a case goes back a step, are drawn explicitly, because they are often where most of the delay hides. Each loop gets a simple root cause analysis: the case is traced back to the step where the problem started, which is often earlier than the step where it was noticed. The team checks the map before anything else happens.',
        'The to-be, or future-state, map is the redesigned process. It is drawn in the same way so the two can be compared side by side, and each change is labelled with its reason. This pair of maps becomes the core of the process documentation for automation: the builder works from the to-be map, and the as-is map explains why the design is the way it is.',
      ],
      points: [
        { title: 'One Lane per Role or System', description: 'Simple swimlanes anyone in the business can read.' },
        { title: 'Inputs and Outputs per Step', description: 'What each step needs and what it hands on.' },
        { title: 'Waits Marked', description: 'How long work typically sits before each step.' },
        { title: 'Rework Loops Traced', description: 'Where cases go back, and the step where the problem started.' },
        { title: 'Changes Labelled', description: 'Every difference between as-is and to-be has a reason.' },
      ],
    },
    {
      eyebrow: 'Bottlenecks',
      heading: 'Process Bottleneck Analysis for Office Queues',
      accentWords: 4,
      paragraphs: [
        'Most guides to process bottleneck analysis are written for factories, where the bottleneck is a machine. In office work it is usually a queue: an inbox, an approval list or a shared mailbox where cases wait for someone to have time. The work itself may take ten minutes; the wait before it can take days.',
        'Little’s Law is the simplest tool for this. As John Little put it in a 2011 article in Operations Research, the average number of items in a queuing system equals the average arrival rate multiplied by the average time an item spends in the system, written L = λW. Little also notes that in most cases, service is the bottleneck that creates the queue. You can rearrange the formula to estimate how long work waits without timing anything: divide the number of items waiting by the number arriving per day.',
        'Here is an illustration. If an approval queue usually holds about 60 items and about 20 new ones arrive each working day, the average item spends about three working days in that queue. Add more approvers and the wait falls; remove the approval for low-value items and both the queue and the wait shrink. The numbers come from your own exports, and they show which change would matter most. The same reasoning applies to a support inbox, which is why [AI customer service automation](/products/ai-customer-support/ai-customer-service-automation) often starts with sorting rather than answering.',
      ],
      points: [
        { title: 'Queues, Not Machines', description: 'Office bottlenecks are usually places where work waits for a person.' },
        { title: 'L = λW', description: 'Items waiting equal arrival rate times time spent waiting, on average.' },
        { title: 'Wait From Two Numbers', description: 'Items in the queue divided by arrivals per day.' },
        { title: 'Your Own Exports', description: 'Counts and dates from the systems you already use.' },
        { title: 'Compare Fixes', description: 'More capacity, fewer arrivals or a removed step, judged on numbers.' },
      ],
    },
    {
      eyebrow: 'Lean',
      heading: 'Lean Waste in Office Work',
      accentWords: 4,
      paragraphs: [
        'The Lean Enterprise Institute lists Taiichi Ohno’s seven wastes as overproduction, waiting, conveyance, processing, inventory, motion and correction. They were described for mass production, but every one has an office version, and naming them makes the as-is map easier to read. Value-stream mapping, which the Institute describes as diagramming every step in the material and information flows needed to bring a product from order to delivery, is the lean method that puts those wastes on a page.',
        'In office work, overproduction is the report nobody reads. Waiting is the approval queue. Conveyance is the handoff: a case forwarded from one inbox to another. Processing is doing more than the next step needs, such as a full review where a check would do. Inventory is the backlog. Motion is switching between systems to find one piece of information. Correction is rework, a case sent back because something was missing. Documents are a frequent source of the last two, which is where [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) can help once the process is right.',
      ],
      points: [
        { title: 'Overproduction', description: 'Reports and copies nobody uses.' },
        { title: 'Waiting', description: 'Cases sitting in queues and inboxes.' },
        { title: 'Conveyance', description: 'Handoffs between people, teams and inboxes.' },
        { title: 'Processing', description: 'More checking or detail than the next step needs.' },
        { title: 'Inventory and Motion', description: 'Backlogs, and switching systems to find information.' },
        { title: 'Correction', description: 'Rework when something was missing or wrong.' },
      ],
    },
    {
      eyebrow: 'Simplify',
      heading: 'Removing Steps Before Automating',
      accentWords: 3,
      paragraphs: [
        'Every step on the as-is map is challenged with four questions, in order. Does it need to exist at all? If it does, could it be merged with another step? Could it move earlier, so problems are caught at the start instead of halfway? And does it need a person, or only a rule? Removing steps before automating is the cheapest improvement there is, because a removed step needs no software, no maintenance and no monitoring.',
        'The common removals are predictable. Re-keying disappears when systems are connected. Chasing missing information disappears when the intake form or email reply asks for it up front. Reports nobody reads are stopped rather than automated; the ones that matter are rebuilt properly, which we cover under [AI reporting automation](/services/ai-reporting-automation). Sign-offs that are never refused are questioned, though not automatically removed, because some exist for good reasons covered in the next section.',
        'Where each person runs the process slightly differently, the to-be map sets one standard path for the normal case and a separate, named path for genuine exceptions, so that one unusual case does not shape the process for everyone. For each step it also records whether the step will be automated, removed or moved to another role, and why.',
      ],
      points: [
        { title: 'Does It Need to Exist?', description: 'If nobody would miss it, it goes.' },
        { title: 'Can It Be Merged?', description: 'Two checks by two people may be one check by one.' },
        { title: 'Can It Move Earlier?', description: 'Catch missing information at intake, not halfway.' },
        { title: 'Does It Need a Person?', description: 'Or only a rule that behaves the same every time.' },
        { title: 'One Standard Path', description: 'The normal case runs one way; real exceptions get their own path.' },
      ],
    },
    {
      eyebrow: 'Approvals',
      heading: 'Where Approvals Sit in a Process',
      accentWords: 4,
      paragraphs: [
        'Approvals accumulate. Each one was added after something went wrong, and few are ever taken away. Deciding where approvals sit in a process is therefore part of the redesign: which ones protect against a real risk, which only add a wait, and where each should go so it is effective without blocking everything else.',
        'Some approvals must stay, and some duties must stay apart. Segregation of duties means the person who authorises something is not the person who carries it out. The UK Treasury’s Managing Public Money, for example, lists among the essentials of systems for committing and paying funds the separation of authorisation and payment, with controls at each step to provide a clear audit trail. Private businesses follow the same principle for payments, refunds and supplier changes. Automation must keep these apart, not merge them because it is now technically easy.',
        'Good placement usually means approving earlier and less often: one approval at the point of commitment rather than several along the way, thresholds that send low-value items straight through, and the evidence attached so the approver does not have to look it up. Invoice approval is a typical case, set out on our [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) page. The thresholds themselves are your decision, not ours.',
      ],
      points: [
        { title: 'Protect or Just Delay?', description: 'Each approval is tested against the risk it covers.' },
        { title: 'Duties Kept Apart', description: 'Who authorises is not who pays, even when automated.' },
        { title: 'One Point of Commitment', description: 'Approve once, where the decision is made.' },
        { title: 'Thresholds You Set', description: 'Low-value items can pass straight through if you choose.' },
        { title: 'Evidence Attached', description: 'The approver sees what they need without searching.' },
      ],
    },
    {
      eyebrow: 'Assessment',
      heading: 'Automation Opportunity Assessment, Step by Step',
      accentWords: 3,
      paragraphs: [
        'Once the to-be process is agreed, each remaining step gets an automation opportunity assessment. It starts from the five questions on our hub page: how often the step happens, whether the rules can be written down, what the input looks like, what a mistake costs and what data it touches. To those we add three that only make sense at step level: how long work waits before this step today, whether the system involved offers an API or integration, and whether the step depends on judgment the business would want a person to keep.',
        'Each step is then placed in one of four groups: automate with rules, automate with an AI step and a check, keep with a person but support them with prepared information, or leave alone. The scoring is written down so you can see why each step landed where it did and change it if you disagree. Larger organisations run the same kind of scoring across a whole portfolio of processes, which we cover under [enterprise AI automation](/products/general-ai-automation/enterprise-ai-automation-solutions).',
        'The assessment ends with a recommended first build: usually the step or group of steps with the longest wait, clear rules and a low cost of error. Systems without an API may need [robotic process automation](/services/robotic-process-automation), and steps where the path varies case by case raise the question covered in our article on [AI agents versus workflow automation](/blog/ai-agents-vs-workflow-automation). To check that the first build will pay for itself, see [how to calculate workflow automation ROI](/blog/workflow-automation-roi). For the build itself, from rules and exceptions to testing and handover, see [how to automate a business process](/blog/how-to-automate-a-business-process).',
      ],
      points: [
        { title: 'Five Hub Questions', description: 'Frequency, written rules, input type, cost of a mistake, data touched.' },
        { title: 'Three Step-Level Questions', description: 'Wait before the step, API available, judgment to keep.' },
        { title: 'Four Outcomes', description: 'Rules, AI with a check, person supported, or leave alone.' },
        { title: 'Scoring Written Down', description: 'You can see and challenge every placement.' },
        { title: 'A First Build Proposed', description: 'Long wait, clear rules, low cost of error.' },
      ],
    },
    {
      eyebrow: 'Worked Example',
      heading: 'Example: An Engineering Consultancy’s Expense Claims',
      accentWords: 3,
      paragraphs: [
        'This is an illustration of the method, not a client case. A consultancy of about 40 people handles expense claims by email: staff send a spreadsheet and photos of receipts to their line manager, who forwards approved claims to finance, who check them, ask for missing receipts, enter them into the accounting system and pay them with the monthly run.',
        'Interviews and a sample of past claims show the as-is process: nine steps, three handoffs and a rework loop that most claims go through at least once, because a receipt is missing or a project code is wrong. Exports from the accounting system show about 30 claims waiting at month end with about 10 arriving per working day, so by Little’s Law a typical claim waits about three working days before finance even looks at it.',
        'The redesign moves the checks to the start: a form that will not submit without a receipt and a valid project code. Claims under a limit the partners set go straight to finance; larger ones go to the line manager first. AI reads each receipt and compares it with the line claimed, and a mismatch goes back to the claimant immediately. The person who approves is never the person who pays. Only after that is anything automated.',
      ],
      points: [
        { title: 'As-Is', description: 'Nine steps, three handoffs, a rework loop most claims hit.' },
        { title: 'Measured Wait', description: 'About 30 waiting, about 10 a day: roughly three days.' },
        { title: 'Checks Moved Earlier', description: 'Receipt and project code required at submission.' },
        { title: 'Approval by Threshold', description: 'Set by the partners; larger claims to the line manager.' },
        { title: 'Duties Apart', description: 'Approver and payer are always different people.' },
      ],
    },
    {
      eyebrow: 'Not a Fit',
      heading: 'When Optimization Is Not Needed',
      accentWords: 3,
      paragraphs: [
        'Some processes are already simple. If a task has a handful of steps, one owner and no queue, mapping it in detail is a waste of your money; it can go straight to a build. Some are already well documented and measured by your own team, in which case we start from your maps. And where the main problem is old systems that cannot be connected, rather than the process itself, the question is the technology stack, covered under [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).',
        'We will also say when a process should not be automated at all: very low volume, rules that change every month, or decisions the business would want a person to own.',
      ],
      points: [
        { title: 'Already Simple', description: 'Few steps, one owner, no queue. Build directly.' },
        { title: 'Already Mapped', description: 'We start from your documentation.' },
        { title: 'A Systems Problem', description: 'Old systems, not the process, are the obstacle.' },
        { title: 'Not Worth Automating', description: 'Low volume, changing rules or judgment to keep.' },
      ],
    },
  ],

  audience: {
    eyebrow: 'Who It Is For',
    heading: 'Processes We Often Redesign',
    items: [
      { title: 'Approval-Heavy Finance Work', description: 'Expense claims, purchase requests and supplier invoices waiting for sign-off.' },
      { title: 'Shared Inboxes', description: 'Requests forwarded between people before anyone acts on them.' },
      { title: 'Client and Matter Intake', description: 'Forms, checks and handoffs at the start of a client relationship.' },
      { title: 'Order Changes and Returns', description: 'Cases that bounce between sales, operations and finance.' },
      { title: 'Employee Requests', description: 'Leave, equipment and access requests that pass through several people.' },
      { title: 'Recurring Reports', description: 'Data gathered by hand from several systems every week or month.' },
    ],
  },

  integrations: {
    eyebrow: 'Tools',
    heading: 'Tools Used in the Work',
    paragraphs: [
      'The analysis uses ordinary tools: interviews, a diagramming tool for the maps, and exports from the systems you already have, such as your help desk, CRM, finance system and email. No new software is installed and no screens are recorded. Exports depend on what each system offers, which is confirmed during discovery.',
      'The redesigned process is then built in the platforms that suit it, covered on our page on [AI workflow and business process automation](/products/ai-workflow-business-process-automation). Some redesigns follow industry rules, such as [matter intake and legal workflow redesign](/products/industry-specific-ai-automation/ai-legal-automation), where lawyers keep every legal decision.',
    ],
    groups: [
      { label: 'Evidence', items: ['Interviews', 'Sampled past cases', 'System exports'] },
      { label: 'Maps', items: ['Swimlane diagrams', 'Miro', 'Lucidchart', 'Visio'] },
      { label: 'Data', items: ['Spreadsheets', 'SQL queries', 'Help desk reports'] },
      { label: 'AI in the Analysis', items: ['OpenAI GPT', 'Anthropic Claude', 'Google Gemini'] },
      { label: 'Build Platforms', items: ['Zapier', 'Make', 'n8n', 'Power Automate'] },
      { label: 'Not Used', items: ['Process-mining software', 'Screen recording'] },
    ],
  },

  whyUs: {
    eyebrow: 'Why Clickmasters',
    heading: 'Why Clickmasters for AI Process Optimization',
    intro: 'We redesign one process properly, with the people who run it, before anyone writes a line of automation.',
    items: [
      { title: 'Evidence From Your Team', description: 'Interviews, real cases and your own exports, not assumptions or screen recording.' },
      { title: 'Removal Before Automation', description: 'Every step challenged; the cheapest step is the one that no longer exists.' },
      { title: 'Controls Kept', description: 'Approvals placed deliberately and duties kept apart.' },
      { title: 'Your Choice What Happens Next', description: 'Stop after the redesign, build it yourselves, or have us build it in your accounts.' },
    ],
  },

  gettingStarted: {
    eyebrow: 'How the Work Runs',
    heading: 'How the Work Runs',
    intro:
      'It starts with a [free automation audit](/free-automation-audit) of the process you have in mind. Optimization sits in the first two of the six steps used by our [AI process automation services](/services/ai-automation). You can stop after the redesign, or continue with [one team carrying it through to launch](/products/general-ai-automation/end-to-end-ai-automation).',
    steps: [
      { title: 'Discovery', description: 'Interviews, real cases walked through and system exports on the chosen process.' },
      { title: 'Strategy and Mapping', description: 'The as-is map, the waits and waste found, the to-be map and the scored assessment, for you to approve.' },
      { title: 'Development', description: 'The redesigned process automated in your accounts, if you choose to continue.' },
      { title: 'Testing', description: 'Real cases run through it, including failure scenarios.' },
      { title: 'Deployment', description: 'It goes live, with documentation and access handed over.' },
      { title: 'Monitoring and Improvement', description: 'Waits and exceptions measured against the as-is numbers, which serve as the baseline. Scope and terms are agreed per project.' },
    ],
    note: 'Bring a sample of real cases from the last month to the audit, including the ones that went wrong.',
  },

  cta: {
    bandHeading: 'Simplify first',
    heading: 'Simplify the Process, Then Automate It',
    description:
      'Book a free automation audit and we will look at one process with you, show where the work waits and suggest what could be removed before anything is built.',
    primary: { text: 'Book a Free Automation Audit', href: '/free-automation-audit' },
    secondary: { text: 'Contact the Team', href: '/contact' },
  },

  faqHeading: 'AI Process Optimization: Common Questions',
  faqSideText: 'Have a process that feels slower than it should? Bring it to a free audit and we will show you where the work waits.',
  faqs: [
    {
      question: 'What is AI process optimization?',
      answer:
        'It is the analysis and redesign of one process before it is automated: mapping how it really runs, finding where work waits, removing steps that add nothing and placing approvals. AI then does reading and sorting in the redesigned process, and helps analyse past cases.',
    },
    {
      question: 'Should you fix a process before automating it?',
      answer:
        'Usually, yes. Automating a process with unnecessary steps and workarounds builds them into software, where they are harder to remove. Simple processes with few steps and no queue can go straight to a build.',
    },
    {
      question: 'Do you use process-mining software?',
      answer:
        'No. We use interviews with the people who do the work, a sample of real cases followed through every system, and exports from the systems you already have. Nothing is installed and no screens are recorded.',
    },
    {
      question: 'What is the difference between process mining and process mapping?',
      answer:
        'Process mining uses software to rebuild a process from event logs in your systems. Process mapping draws the process from what people describe and what real cases show, then checks the map with the team. Mapping suits work that runs partly in email and spreadsheets.',
    },
    {
      question: 'How do you find bottlenecks in office work?',
      answer:
        'Look for queues: inboxes, approval lists and shared mailboxes where cases wait. Using Little’s Law, divide the number of items usually waiting by the number arriving per day to estimate the average wait, then compare possible fixes.',
    },
    {
      question: 'What is an automation opportunity assessment?',
      answer:
        'It is a scored review of each step in the redesigned process: how often it happens, whether the rules can be written down, the input type, the cost of a mistake, the data involved, the wait before it, whether an API exists and whether a person should keep it.',
    },
    {
      question: 'What are the seven wastes of lean?',
      answer:
        'The Lean Enterprise Institute lists overproduction, waiting, conveyance, processing, inventory, motion and correction. In office work they show up as unread reports, approval queues, handoffs, over-checking, backlogs, switching systems and rework.',
    },
    {
      question: 'What is value-stream mapping?',
      answer:
        'It is a lean method for diagramming every step in the material and information flows needed to bring a product from order to delivery, so waste and waiting become visible. Our as-is maps borrow from it, using simple swimlanes.',
    },
    {
      question: 'Will automation remove our approvals?',
      answer:
        'Only where you decide they add nothing. Approvals that protect against real risk stay, and duties such as authorising and paying stay with different people. Good placement usually means approving once, earlier, with evidence attached.',
    },
    {
      question: 'What do we receive at the end?',
      answer:
        'An as-is map, a to-be map with every change explained, the queue and wait numbers, the scored assessment of each step and a recommended first build. You can stop there or continue to the build.',
    },
    {
      question: 'How is this different from AI strategy work?',
      answer:
        'Strategy work decides which processes across the business are worth attention. Process optimization starts once one process has been chosen and goes deep into how it runs and how it should run.',
    },
    {
      question: 'How long does process optimization take?',
      answer:
        'It depends on the size of the process, how many people handle it and how quickly exports can be pulled from your systems. The timeline is agreed before the work starts, once the boundaries of the process are set.',
    },
    {
      question: 'How do you get the team to work the new way?',
      answer:
        'By building the new process with them. The people who do the work are interviewed, walk through real cases and check both maps, so the to-be process reflects how they say the work should run. The process owner signs it off, and the written process goes to everyone who uses it.',
    },
    {
      question: 'Can we optimize a process ourselves?',
      answer:
        'Yes. The method on this page, from interviews and real cases to the four questions for each step, can be run by your own team. Outside help is most useful when nobody has time to step back from the daily work, or when the people closest to the process no longer notice its workarounds.',
    },
    {
      question: 'Who decides what changes?',
      answer:
        'The process owner in your business. We gather the evidence, draw the maps and recommend changes with reasons, but removing steps, setting approval thresholds and choosing what to automate are your decisions.',
    },
  ],
};
