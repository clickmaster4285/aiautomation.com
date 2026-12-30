// content/blog/bpa-vs-rpa-vs-workflow-automation.ts
// Research, keyword ownership and sources: content/seo-content/blog-bpa-vs-rpa-vs-workflow-automation-seo/README.md (12 Dec 2026).
// Primary keyword: "BPA vs RPA" (long form "business process automation vs RPA"), with "RPA vs BPA", "difference between
// RPA and BPA", "RPA vs workflow automation", "BPA vs RPA vs workflow automation", "is Zapier RPA" and "desktop flows vs
// cloud flows". "Business process automation vs workflow automation" is used in ONE H2 only, never in the title, H1 or
// meta: the BPA service page's comparison H2 starts with that phrase.
// Supports /services/business-process-automation. Do NOT repeat: the RPA service page's step table (RPA/API/AI/IDP/agents),
// attended vs unattended detail, RPA platform list or RPA cost; the solutions hub's definition, examples by department,
// which-process-first method or its 4-row technology table; the BPA software page's run-time limits or BPM comparison.
// Do not use "IDP vs RPA" or "intelligent process automation" as headings (product pages own them).
// The supplier-invoice example is illustrative, not a client case. No prices, durations, statistics, client names or
// results for Clickmasters. Third-party facts and quotes are in `sources`, opened 12 Dec 2026; prices as published that
// day. Gartner (403) and IEEE 2755 definitions (paywalled) are deliberately not quoted. No links inside FAQ answers.
// 19 Dec 2026: Search Console query "bpa vs rpa" raised from 5 to about 8 visible uses (three body sentences).
// 21 Dec 2026 (owner: "complete and fix"): inline links added to the IBM, Zapier and UiPath quotes (rechecked with curl).
// 21 Dec 2026: Search Console queries "bpa rpa", "rpa bpa" and "rpa and bpa" worked in (about 8 each) with a new section
// "Reading a proposal that mentions RPA and BPA", one mistake, one FAQ and list-style mentions. Owner asked for 8 to 9 uses.
// 28 Dec 2026: "BPA suite vs workflow tool" H3 with table, decision row and FAQ; BPA vs BPI vs BPR H3; "Is RPA still relevant?" FAQ. No new third-party facts.
// 30 Dec 2026: Search Console query "business process automation vs robotic process automation" worked in once; the rest were covered.
import type { BlogArticle } from './types';

const IMG = '/images/blog/bpa-vs-rpa-vs-workflow-automation';
const srcSet = (name: string) => `${IMG}/${name}-960.webp 960w, ${IMG}/${name}-1920.webp 1920w, ${IMG}/${name}-2560.webp 2560w`;

export const bpaVsRpaVsWorkflowAutomation: BlogArticle = {
  slug: 'bpa-vs-rpa-vs-workflow-automation',
  title: 'BPA vs RPA vs Workflow Automation Explained | Clickmasters',
  metaDescription:
    'BPA vs RPA vs workflow automation, explained with one process built three ways, a decision table by situation, and how each is billed and maintained.',
  keywords:
    'bpa vs rpa, business process automation vs rpa, rpa vs bpa, difference between rpa and bpa, rpa vs workflow automation, bpa vs rpa vs workflow automation, is zapier rpa, bpa suite vs workflow tool, desktop flows vs cloud flows, rpa and bpa',
  h1: 'BPA vs RPA vs Workflow Automation: Which Does Your Process Need?',
  excerpt:
    'BPA vs RPA vs workflow automation in plain terms: one is the whole process, the other two are ways of doing its steps. One invoice process built three ways, a decision table, and how each is billed and maintained.',
  ogImage: `${IMG}/og.webp`,
  category: 'Business Process Automation',
  datePublished: '2026-12-12',
  dateModified: '2026-12-30',
  readMinutes: 13,
  intro: [
    'Business process automation vs RPA vs workflow automation sounds like a choice between three products. It is not. The three terms answer different questions: BPA is about how much of the work you automate, while workflow automation and RPA are two different ways of getting a computer to do a step. Much of the confusion around these terms comes from treating them as rivals.',
    'This guide is written for a small or mid-sized business deciding how to automate a process, not for an enterprise buying a platform. It explains the difference in plain terms, builds one process three ways so you can see it, gives a decision table by situation, and covers what most comparisons leave out: how each one is billed and what breaks.',
  ],
  keyTakeaways: [
    '**BPA is the scope**: the whole process, with its owner, rules, approvals, exceptions and record. **Workflow automation and RPA are techniques** for doing the steps.',
    '**Workflow automation** joins systems through their APIs and connectors. **RPA** works through a screen, the way a person clicks and types.',
    '**Use workflow automation where a system can be connected**; keep RPA for the step where it cannot.',
    'A process that **crosses teams, waits on approvals and loses exceptions** needs BPA: redesign first, then build with whichever technique each step needs.',
    '**They are billed differently**: per task, credit or execution on workflow platforms, per user or per bot for RPA. Screens tend to change without notice, while APIs are usually versioned, so bots often need more upkeep.',
    '**Zapier is not RPA.** Power Automate has both: cloud flows are workflow automation, desktop flows are RPA.',
  ],
  sections: [
    {
      heading: 'BPA vs RPA vs workflow automation: the short answer',
      blocks: [
        {
          type: 'p',
          text: '**Business process automation (BPA)** is automating a whole process from start to finish: who owns it, which rules run, where a person approves, what happens to the odd cases and where the record is kept. **Workflow automation** connects apps through their APIs so a step in one triggers steps in others. **Robotic process automation (RPA)** uses a software robot to work an application’s screen the way a person would. A BPA project usually uses workflow automation for most steps and RPA only where a system cannot be connected any other way. So BPA, RPA and workflow automation are not three rival products.',
        },
        {
          type: 'list',
          items: [
            '**BPA**: [IBM defines it](https://www.ibm.com/think/topics/business-process-automation) as "a strategy that uses software to automate complex and repetitive business processes". It is about scope and ownership, not one tool.',
            '**Workflow automation**: [in Zapier’s words](https://help.zapier.com/hc/en-us/articles/8496181725453-Learn-key-concepts-in-Zapier), a Zap "is an automated workflow that connects your apps and runs on Zapier on its own". Make scenarios, n8n workflows and Power Automate cloud flows work the same way.',
            '**RPA**: [UiPath describes it](https://www.uipath.com/rpa/robotic-process-automation) as using "software robots to automate repetitive, rule-based tasks like data entry and system integration". The robot reaches the system through its user interface.',
          ],
        },
        {
          type: 'figure',
          src: `${IMG}/scope-1920.webp`,
          srcSet: srcSet('scope'),
          alt: 'BPA is the frame, the other two are ways of doing steps: a business process automation frame holds the owner, rules, approvals, exceptions and record; inside it, an email is read and a bill is created through the API by workflow automation, a supplier portal with no API is checked by an RPA bot, a person approves invoices over the limit, and the payment run and record are handled through the API.',
          width: 1920,
          height: 2310,
        },
        {
          type: 'p',
          text: 'If you are still deciding what business process automation covers in your company, our page on [business process automation](/solutions/business-process-automation) explains it with examples by department. This guide assumes you have a process in mind and want to know how to automate it.',
        },
      ],
    },
    {
      heading: 'BPA vs RPA: scope versus technique',
      blocks: [
        {
          type: 'p',
          text: 'Business process automation vs robotic process automation sounds like a contest between two versions of the same thing, but the difference between RPA and BPA is not size alone. BPA answers "which process are we automating, and how should it run?". RPA answers "how does a computer do this one step on a system we cannot connect to?". That is why the two are not really alternatives: one can contain the other, and the difference between BPA and RPA is one of scope, not quality. So the useful BPA vs RPA question is not which one to buy, but which steps of your process need a robot at all.',
        },
      ],
      subsections: [
        {
          heading: 'What business process automation includes that a tool does not',
          blocks: [
            {
              type: 'p',
              text: 'IBM notes that BPA "is customized to an organization’s needs and can use various technologies, including robotic process automation (RPA), workflow orchestration, business process management (BPM), artificial intelligence (AI) and cloud platforms". The parts no tool supplies on its own are the decisions: a named process owner, the rules written down and agreed, which approvals stay with a person, where each exception goes and by when, and one record of where every case stands. Those are what turn a set of automated steps into an automated process.',
            },
          ],
        },
        {
          heading: 'What RPA actually does',
          blocks: [
            {
              type: 'p',
              text: 'An RPA bot opens applications, reads what is on the screen, clicks, types and copies, following rules you set. IBM’s point is that this lets you "implement bots in situations where you don’t have an application programming interface (API) or the resources to develop deep integrations". Bots can run with a person at the computer (attended) or on their own (unattended); our [robotic process automation services](/services/robotic-process-automation) page covers both, and the platforms, in detail.',
            },
          ],
        },
        {
          heading: 'Is RPA part of BPA?',
          blocks: [
            {
              type: 'p',
              text: 'Yes, when it is used inside a wider process. [IBM puts it plainly](https://www.ibm.com/think/topics/business-process-automation): "RPA falls under the umbrella of BPA, but is focused on automating routine, repetitive tasks that mimic human interactions with software applications, like data entry or transferring data between applications." It adds that, "due to its narrower focus, RPA can often be implemented more quickly than broader BPA initiatives". BPA and RPA work at different levels: a bot on its own automates a task. The same bot inside a process with an owner, rules and an exception queue is one part of BPA. That is the practical answer to most BPA vs RPA debates: you rarely pick one instead of the other. In most projects RPA and BPA sit together: the process is the BPA, and the bot is one of its steps.',
            },
          ],
        },
        {
          heading: 'BPA vs BPI vs BPR: automating, improving or redesigning',
          blocks: [
            {
              type: 'p',
              text: 'Three more abbreviations often turn up next to BPA. They describe how much of the process changes, not which tool is used:',
            },
            {
              type: 'list',
              items: [
                '**Business process improvement (BPI):** small, continuous changes to an existing process, such as removing a duplicate approval or a re-keying step.',
                '**Business process reengineering (BPR):** redesigning a process from scratch, often changing who does the work and which systems are involved.',
                '**Business process automation (BPA):** making software run the steps of a process, whether that process is unchanged, improved or redesigned.',
              ],
            },
            {
              type: 'p',
              text: 'The order matters. Automating a process that needs improving makes its flaws run faster, so most projects improve the process first, and automate it second. RPA then sits inside that work as one technique, used only for the steps that have no better route.',
            },
          ],
        },
      ],
    },
    {
      heading: 'RPA vs workflow automation: screens versus APIs',
      blocks: [
        {
          type: 'p',
          text: 'RPA vs workflow automation is the comparison small businesses actually face, because both can move data from one app to another. The difference is how they reach the app. Zapier’s own explanation is a fair summary: "Workflow automation can connect tech stacks and systems via integrations or APIs, move data, and automate tasks; RPA works by mimicking a human’s clicks and keystrokes on the screen."',
        },
        {
          type: 'table',
          caption: 'How the two techniques differ (UiPath, which sells both, describes the same split)',
          head: ['', 'Workflow automation', 'RPA'],
          rows: [
            ['Reaches the system through', 'Its API or a ready-made connector', 'Mainly its screen: buttons, fields, menus'],
            ['Speed', 'UiPath: "Executes in real time."', 'UiPath: "Operates at human-like speed."'],
            ['Where it runs', 'On the platform’s servers, or your own for self-hosted n8n', 'On a machine or virtual machine with the app installed'],
            ['What usually breaks it', 'An API or connector change, an expired connection', 'A changed screen, a new pop-up, a login or MFA prompt'],
            ['Best for', 'Modern cloud apps that can be connected', 'Old or closed systems with no API or export'],
          ],
        },
      ],
      subsections: [
        {
          heading: 'How a Zap, a Make scenario or an n8n workflow reaches a system',
          blocks: [
            {
              type: 'p',
              text: 'A workflow platform starts on a trigger, such as a new email or a signed document, then calls each app’s API through a connector. n8n’s documentation describes a workflow as "a collection of nodes connected together to automate a process"; Make calls its equivalent a scenario. Nothing moves on a screen. This is the work our [AI workflow automation services](/services/ai-workflow-automation) build, on the platforms compared in [AI workflow automation software](/products/ai-workflow-business-process-automation/ai-workflow-automation-software). Where there is no ready-made connector but the app has an API, a custom connection is usually still better than a bot; that is [data and integration services](/services/data-and-integration) work.',
            },
          ],
        },
        {
          heading: 'When there is no API',
          blocks: [
            {
              type: 'p',
              text: 'Some systems cannot be connected: an old desktop accounting package, a supplier or government portal with no API, a terminal application. If the data cannot be exported either, a person currently types it in, and RPA is the way to take that step over. Use it for that step only. If the same process also touches modern apps, connect those through their APIs rather than having the bot click through them too. To decide which of those screen tasks deserve a bot, see [processes suitable for RPA](/blog/processes-suitable-for-rpa).',
            },
          ],
        },
        {
          heading: 'Desktop flows vs cloud flows: both in one Microsoft product',
          blocks: [
            {
              type: 'p',
              text: 'Many small businesses meet both techniques in one product, Microsoft Power Automate. Microsoft describes **cloud flows** as "automated workflows that connect your apps and services", started "automatically, instantly, or via a schedule". **Desktop flows** "broaden the existing robotic process automation (RPA) capabilities in Power Automate", and can work an application "by using application UI elements, images, or coordinates". So the desktop flows vs cloud flows choice inside Power Automate is the RPA vs workflow automation choice: cloud flows where a connector exists, desktop flows where only the screen does.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Business process automation vs workflow automation: when a workflow stops being enough',
      blocks: [
        {
          type: 'p',
          text: 'A single workflow, a trigger and a few actions in one platform, is often all a task needs. It stops being enough when the problem is the process rather than the steps. Signs you have a process problem:',
        },
        {
          type: 'list',
          items: [
            '**Several teams own a piece**, and cases wait days between them.',
            '**Approvals sit in inboxes**, and nobody can see who is holding a case.',
            '**Exceptions have no home**: the odd case is forwarded until someone deals with it.',
            '**There is no single status** for each case, so people ask each other where it is.',
            '**Several workflows already exist** for the same process, built at different times by different people.',
          ],
        },
        {
          type: 'p',
          text: 'Automating each step faster will not fix any of these. The process needs an owner, agreed rules and an exception queue first, and then the steps can be built. Some processes also run for weeks, waiting on people or documents, which is where [business process automation software](/products/ai-workflow-business-process-automation/business-process-automation-software) built for long-running cases can matter more than a workflow platform.',
        },
      ],
      subsections: [
        {
          heading: 'BPA suite vs workflow tool: which one to buy',
          blocks: [
            {
              type: 'p',
              text: 'The same question often arrives as a buying decision: a BPA suite vs workflow tool. A workflow tool, such as Zapier, Make or n8n, connects apps through their APIs and runs a trigger and its actions. A BPA suite, also sold as business process management (BPM) or process orchestration software, models the whole process: cases, roles, approvals, deadlines, exception queues and one status for every case, often over weeks.',
            },
            {
              type: 'table',
              caption: 'BPA suite vs workflow tool at a glance',
              head: ['', 'Workflow tool', 'BPA suite'],
              rows: [
                ['Unit of work', 'One trigger and its actions', 'One case, from start to finish'],
                ['Typical duration', 'Seconds to minutes', 'Hours to weeks, waiting on people or documents'],
                ['People in the loop', 'Optional approval steps', 'Roles, task queues, deadlines and escalation'],
                ['Status and audit', 'Run history per workflow', 'One status and history per case'],
                ['How it is built', 'Quickly, by operations staff or a partner', 'Usually a project with a named process owner'],
                ['What it costs to start', 'Low; billed by how much runs', 'Higher; depends on the vendor and plan'],
              ],
            },
            {
              type: 'p',
              text: 'The process decides a BPA suite vs workflow tool choice, not the feature list. If none of the signs above apply, a workflow tool is enough and much cheaper to run. If they do apply, a workflow tool alone will not give you a case status or an exception queue, so you need a BPA suite or a process designed around your existing systems. Many businesses end up with both: the BPA suite owns the case, and workflow tools do the app-to-app steps inside it.',
            },
          ],
        },
      ],
    },
    {
      heading: 'One process, built three ways: supplier invoice to payment',
      blocks: [
        {
          type: 'p',
          text: 'The example is an illustration, not a client case. It shows how BPA, RPA and workflow automation each handle the same work. A 40-person wholesaler receives supplier invoices by email. Each one is entered into the accounting system (QuickBooks Online or Xero, say). Invoices over a set amount need the operations manager’s approval. For one large supplier, someone must also check its web portal, which has no API, to confirm the goods were delivered before the invoice is paid. Payments go out in a weekly run.',
        },
        {
          type: 'figure',
          src: `${IMG}/three-ways-1920.webp`,
          srcSet: srcSet('three-ways'),
          alt: 'Illustrative supplier invoice process built three ways. Workflow automation only: invoice read from email, bill created by API, approval request in chat, but the portal check stays manual and exceptions have no owner. RPA only: a bot opens the email, the portal and the accounting screens and types what a clerk would; it works without APIs but is slower and breaks when a screen changes. BPA: the process is redesigned first with one inbox, one approval limit, a named owner, an exception queue and a status per invoice, then built from workflows for the API steps and one bot for the portal check.',
          width: 1920,
          height: 2096,
        },
      ],
      subsections: [
        {
          heading: 'Built as workflow automation',
          blocks: [
            {
              type: 'p',
              text: 'A workflow platform watches the invoices inbox, reads each invoice with a document-reading step, creates a draft bill in the accounting system through its API and posts an approval request in Slack or Teams for invoices over the limit. It is quick to build and cheap to run. But the portal check stays manual, because the portal cannot be connected, and when something odd happens (a credit note, a duplicate, a supplier missing from the system) the workflow either fails or passes it through, and nobody owns the result.',
            },
          ],
        },
        {
          heading: 'Built as RPA',
          blocks: [
            {
              type: 'p',
              text: 'A bot opens the mailbox, the supplier portal and the accounting system’s screens, and does what the clerk did: reads the invoice, checks the portal, types the bill. It handles the portal, which nothing else can. But it is slower than an API, it needs a machine and logins to run on, and it breaks whenever any of the three screens changes, even the two that could have been connected through an API.',
            },
          ],
        },
        {
          heading: 'Built as business process automation',
          blocks: [
            {
              type: 'p',
              text: 'The process is fixed before anything is built: one invoices inbox, one approval limit, the operations manager named as owner, an exception queue with a due time for each type of odd case, and a status for every invoice from received to paid. Then each step gets the technique it needs: workflows for the email, the bill and the approval, one small bot for the portal check, and a person for approvals and exceptions. This is a common shape for [invoice automation](/solutions/invoice-automation), and the reading step is what [AI invoice processing software](/products/ai-finance-accounting/ai-invoice-processing-software) handles. To [automate a whole business process](/services/business-process-automation) this way is more work up front than either single technique, and it is the only one of the three in which someone owns the outcome.',
            },
          ],
        },
      ],
    },
    {
      heading: 'Which do you need? A decision table by situation',
      blocks: [
        {
          type: 'p',
          text: 'Start from your situation, not from a label such as BPA, RPA or workflow automation. The table covers the cases small and mid-sized businesses meet most; for a task-by-task check of whether RPA is the right tool, see [the questions we ask before building a bot](/services/robotic-process-automation).',
        },
        {
          type: 'table',
          head: ['Your situation', 'Start with', 'Why'],
          rows: [
            ['Every app involved can be connected, and one team owns the work', 'Workflow automation', 'Fastest to build and cheapest to run; no screens to break'],
            ['One key system has no API and no export', 'Workflow automation, plus RPA for that one step', 'The bot does only what nothing else can'],
            ['The work crosses teams, waits on approvals and loses exceptions', 'BPA: fix the process first, then build', 'Faster steps will not fix hand-offs nobody owns'],
            ['The inputs are emails, PDFs or scans', 'Workflow automation with a document-reading step', 'Reading is the hard part; see [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing)'],
            ['Each case needs judgement and the path changes case by case', 'Rules first; consider an AI agent only for the judgement', 'See [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation)'],
            ['You are comparing a BPA suite vs workflow tool before buying', 'Map the process first', 'One team and a few apps: a workflow tool. Cases that cross teams and wait for weeks: a BPA suite'],
            ['It happens a few times a month', 'A written checklist, not automation', 'The build and upkeep are unlikely to pay back'],
          ],
        },
        {
          type: 'p',
          text: 'Before choosing between RPA, BPA and a plain workflow, check that the process itself is sound. If the steps are inconsistent or full of rework, [AI process optimization](/products/general-ai-automation/ai-process-optimization) comes first; automating a broken process only makes it break faster. Our guide on [how to automate a business process](/blog/how-to-automate-a-business-process) walks through the steps from there.',
        },
      ],
    },
    {
      heading: 'How each is billed and maintained',
      blocks: [
        {
          type: 'p',
          text: 'Comparisons rarely mention cost beyond saying RPA is cheaper or dearer. The honest answer is that the three are charged in different units, so the cheaper one depends on your volume and on upkeep.',
        },
      ],
      subsections: [
        {
          heading: 'How you are charged',
          blocks: [
            {
              type: 'table',
              caption: 'Billing models as published on 12 December 2026 (check the vendor’s page before buying)',
              head: ['Tool', 'Technique', 'What you pay for'],
              rows: [
                ['Zapier', 'Workflow automation', 'Tasks: "A task is the unit Zapier uses to measure usage."'],
                ['Make', 'Workflow automation', 'Credits: "Operations count the activities performed in your scenarios, while credits are what you pay for those activities."'],
                ['n8n', 'Workflow automation', 'Executions: "An execution is a single run of a workflow." Can also be self-hosted.'],
                ['Power Automate Premium', 'Cloud flows and attended desktop flows (RPA)', '$15 per user per month, paid yearly'],
                ['Power Automate Process', 'Cloud flows and unattended desktop flows (RPA)', '$150 per bot per month, paid yearly; "a bot can execute one unattended desktop flow run at a time"'],
                ['Power Automate Hosted Process', 'Unattended RPA on a Microsoft-hosted virtual machine', '$215 per bot per month, paid yearly'],
              ],
            },
            {
              type: 'p',
              text: 'Workflow platforms charge by how much runs; unattended RPA is often charged per bot (Power Automate does this), whether it runs once a day or all day. When you compare BPA, RPA and workflow automation costs, remember that a BPA project adds a one-off build on top of whichever of these it uses. To turn these units into a payback figure, see [workflow automation ROI](/blog/workflow-automation-roi), and for the three workflow platforms side by side, [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
            },
          ],
        },
        {
          heading: 'What breaks, and who fixes it',
          blocks: [
            {
              type: 'p',
              text: 'RPA, BPA and workflow automation fail in different ways, so each needs a different kind of owner:',
            },
            {
              type: 'list',
              items: [
                '**Workflow automation** breaks when an app changes its API or a connection expires. Platforms keep a run history and can alert someone when a run fails, so the fix is usually quick if an owner is watching.',
                '**RPA** breaks when a screen changes: a moved button, a new pop-up, a changed login or a security prompt. Because screens tend to change without notice, while APIs are usually versioned, bots often need more upkeep, and someone has to test them after every update to the systems they use.',
                '**BPA** breaks in a different way: when the business changes the process and nobody updates the rules. The fix is the owner, who approves changes and keeps the rules current.',
              ],
            },
          ],
        },
        {
          heading: 'Licences you may already own',
          blocks: [
            {
              type: 'p',
              text: 'Before buying anything for RPA, BPA or workflows, or weighing a BPA suite vs workflow tool, check what you have. Your CRM, accounting system and help desk probably have built-in automation for steps inside each one. If you use Microsoft 365, check which Power Automate rights your licences include. Specialists such as [Zapier automation services](/platforms/zapier-automation-services), [Make automation services](/platforms/make-automation-services) and [n8n automation services](/platforms/n8n-automation-services) can usually tell quickly whether a platform you already pay for covers the job.',
            },
          ],
        },
      ],
    },
    {
      heading: 'How business process automation, RPA and workflow automation work together',
      blocks: [
        {
          type: 'p',
          text: 'In a typical small or mid-sized business, BPA and RPA fit together with workflow automation like this: a workflow platform as the backbone, connecting the CRM, accounting system, inbox and chat; one bot for the system that cannot be connected; a document-reading step where inputs arrive as PDFs or emails; a named owner; and a log showing where each case stands. When the CRM and accounting system have to agree on the same customer, [CRM and ERP integration](/blog/crm-erp-integration) covers which system owns which data.',
        },
        {
          type: 'p',
          text: 'AI agents are a newer layer: software that chooses its own steps toward a goal. They suit judgement-heavy work, but most steps in a process are better as fixed rules. When AI, document reading and RPA are combined in one build, it is often called [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).',
        },
        {
          type: 'callout',
          title: 'The vendors are converging',
          text: 'The big RPA vendors now sell more than RPA. UiPath’s Studio Web documentation covers API workflows and agentic processes alongside RPA workflows. Blue Prism now presents itself as SS&C Blue Prism, with a platform called SS&C WorkHQ. Automation Anywhere leads with what it calls agentic process automation. Tungsten Automation, formerly Kofax, announced its change of name in January 2024. A vendor’s label tells you less than it used to; ask how each step will reach each system, whatever mix of RPA, BPA and workflow tools is on offer.',
        },
      ],
    },
    {
      heading: 'Reading a proposal that mentions RPA and BPA',
      blocks: [
        {
          type: 'p',
          text: 'Quotes and job titles often bundle the terms: an “RPA/BPA developer”, a job ad for an “RPA BPA analyst”, or a quote for “BPA, RPA and integration work”. The labels tell you little on their own. Whether a proposal is framed as RPA vs BPA or as BPA and RPA together, ask for a step-by-step map of your process that shows, for each step:',
        },
        {
          type: 'list',
          items: [
            '**How it reaches the system:** an API or connector, a bot working the screen, a document-reading step, or a person.',
            '**Who owns it after launch**, and who is told when it fails.',
            '**Where exceptions go**, and how long they may wait.',
            '**How it is billed:** per task, per run, per user or per bot.',
          ],
        },
        {
          type: 'p',
          text: 'A good BPA, RPA and integration proposal answers those four points for every step. If most steps are marked “bot” for systems that have an API, the proposal is selling RPA where workflow automation would do. If nobody is named as the process owner, it is selling tools rather than BPA. RPA and BPA work well together, but only when each step uses the right technique and the whole process has an owner.',
        },
      ],
    },
    {
      heading: 'Common mistakes when choosing between them',
      blocks: [
        {
          type: 'list',
          items: [
            '**Using a bot where an API exists.** It works on day one and breaks with the next screen update.',
            '**Buying a process platform for a three-step task.** A single workflow is enough when one team owns the work and nothing waits.',
            '**Automating the process exactly as it runs today**, rework and all.',
            '**Buying BPA, RPA and workflow licences before mapping the process.** The map decides which tools you need; the licences cannot.',
            '**Leaving nobody in charge.** Whatever the technique, an automation without an owner drifts until it is switched off.',
            '**Choosing by label.** Treating BPA vs RPA as a product choice hides the real question. Ask what each step needs: an API call, a screen, a document read or a person.',
          ],
        },
        {
          type: 'p',
          text: 'If you want a process automated end to end, our [business process automation services](/services/business-process-automation) map it, fix it and build it with whichever technique each step needs, as part of our wider [AI process automation services](/services/ai-automation). For a workflow across your apps, see [AI workflow automation](/solutions/ai-workflow-automation). Not sure whether you need RPA, BPA or a single workflow? A [free automation audit](/free-automation-audit) maps one workflow with you and shows where the time goes.',
        },
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the difference between RPA and BPA?',
      answer:
        'The difference between BPA and RPA is scope. BPA automates a whole process from start to finish, including its owner, rules, approvals, exceptions and records. RPA is one technique for automating a step: a software robot works an application’s screen the way a person would. A BPA project may use RPA for a step that cannot be connected any other way.',
    },
    {
      question: 'Can RPA and BPA be used together?',
      answer:
        'Yes. RPA and BPA are not alternatives. BPA is the whole process, and RPA can be the technique for one step inside it, usually a system with no API. Choosing between RPA, BPA and workflow automation is really choosing, step by step, how each part of the process reaches its system.',
    },
    {
      question: 'Is RPA part of business process automation?',
      answer:
        'It can be. IBM describes RPA as falling under the umbrella of BPA but focused on routine, repetitive tasks that mimic how people use software. A bot on its own automates a task; inside a process with an owner and rules, it is part of BPA.',
    },
    {
      question: 'Is workflow automation the same as RPA?',
      answer:
        'No. Workflow automation connects apps through their APIs and connectors, so data moves between systems without anything happening on a screen. RPA works through the screen, clicking and typing like a person. Workflow automation is usually faster and more robust where an API exists; RPA is for systems that cannot be connected.',
    },
    {
      question: 'Is Zapier RPA?',
      answer:
        'No. Zapier connects apps through their APIs and runs workflows called Zaps on Zapier’s platform; it does not click through screens. Zapier itself says RPA is not the same as workflow automation. Power Automate desktop flows, UiPath and similar tools are RPA.',
    },
    {
      question: 'Can RPA and workflow automation be used together?',
      answer:
        'Yes, and that is common. A workflow platform handles the steps where systems can be connected, and a bot handles the one system that cannot. In Power Automate, a cloud flow can trigger a desktop flow and pass data to and from it.',
    },
    {
      question: 'Which is cheaper, RPA or workflow automation?',
      answer:
        'It depends on volume and upkeep. Workflow platforms charge by usage, in tasks, credits or executions. Unattended RPA is often charged per bot, as Power Automate does, and bots often need more maintenance because screens can change without notice. For steps in modern cloud apps that can be connected, workflow automation is usually the lower-upkeep choice.',
    },
    {
      question: 'Is RPA still relevant?',
      answer:
        'Yes, for a narrower job than it once had. More business software now offers APIs and built-in automation, and AI agents can handle steps that need judgement, so fewer tasks need a bot clicking through screens. But legacy desktop systems, portals and virtual desktops without an API still exist, and RPA remains the practical way to automate them.',
    },
    {
      question: 'Do small businesses need RPA?',
      answer:
        'Usually only for one or two steps. Most apps a small business uses can be connected through their APIs. RPA earns its place when a key system, such as an old desktop package or a supplier portal, has no API and no export, and a person is currently typing the data in.',
    },
    {
      question: 'BPA suite vs workflow tool: which should a business choose?',
      answer:
        'Choose a workflow tool when the work is a trigger and a few actions between apps. Choose a BPA suite when the work is a case that crosses teams, waits on approvals and needs one status and an exception queue. In a BPA suite vs workflow tool decision, the process decides, and many businesses use workflow tools for the steps inside a BPA process.',
    },
    {
      question: 'When does workflow automation become business process automation?',
      answer:
        'When the work crosses several teams or systems and needs an owner, agreed rules, approvals, an exception queue and one status for each case. At that point the job is designing the process, and the workflows become parts of it.',
    },
  ],
  related: [
    { href: '/services/business-process-automation', label: 'Business process automation services' },
    { href: '/services/robotic-process-automation', label: 'Robotic process automation services' },
    { href: '/solutions/business-process-automation', label: 'Business process automation' },
    { href: '/blog/how-to-automate-a-business-process', label: 'How to automate a business process' },
    { href: '/blog/n8n-vs-zapier-vs-make', label: 'n8n vs Zapier vs Make' },
    { href: '/free-automation-audit', label: 'Free automation audit' },
  ],
  sources: [
    { label: 'IBM: What is business process automation?', url: 'https://www.ibm.com/think/topics/business-process-automation', checked: '2026-12-21' },
    { label: 'IBM: What is robotic process automation (RPA)?', url: 'https://www.ibm.com/think/topics/rpa', checked: '2026-12-12' },
    { label: 'UiPath: What is robotic process automation?', url: 'https://www.uipath.com/rpa/robotic-process-automation', checked: '2026-12-21' },
    { label: 'UiPath Studio Web docs: RPA workflows vs. API workflows', url: 'https://docs.uipath.com/studio-web/automation-cloud/latest/user-guide/rpa-vs-api-workflows', checked: '2026-12-12' },
    { label: 'Zapier Help Center: Learn key concepts in Zapier', url: 'https://help.zapier.com/hc/en-us/articles/8496181725453-Learn-key-concepts-in-Zapier', checked: '2026-12-21' },
    { label: 'Zapier blog: Robotic process automation', url: 'https://zapier.com/blog/robotic-process-automation/', checked: '2026-12-12' },
    { label: 'Make Help Center: Credits and operations', url: 'https://help.make.com/credits-and-operations', checked: '2026-12-12' },
    { label: 'n8n Docs: Workflows', url: 'https://docs.n8n.io/workflows/', checked: '2026-12-12' },
    { label: 'n8n Docs: Understand executions', url: 'https://docs.n8n.io/workflows/executions/', checked: '2026-12-12' },
    { label: 'Microsoft Learn: Types of flows in Power Automate', url: 'https://learn.microsoft.com/en-us/power-automate/flow-types', checked: '2026-12-12' },
    { label: 'Microsoft Learn: Overview of cloud flows', url: 'https://learn.microsoft.com/en-us/power-automate/overview-cloud', checked: '2026-12-12' },
    { label: 'Microsoft Learn: Introduction to desktop flows', url: 'https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction', checked: '2026-12-12' },
    { label: 'Microsoft Learn: Trigger desktop flows from cloud flows', url: 'https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows', checked: '2026-12-12' },
    { label: 'Microsoft: Power Automate pricing', url: 'https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing', checked: '2026-12-12' },
    { label: 'Tungsten Automation: About', url: 'https://www.tungstenautomation.com/about', checked: '2026-12-12' },
    { label: 'SS&C Blue Prism', url: 'https://www.blueprism.com/', checked: '2026-12-12' },
    { label: 'Automation Anywhere', url: 'https://www.automationanywhere.com/', checked: '2026-12-12' },
  ],
};
