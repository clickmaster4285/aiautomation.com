// content/Platforms/zapier-automation-service.ts
// Platform page: /platforms/zapier-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "Zapier automation services", with "Zapier experts", "Zapier consultant" and "Zapier agency".
// "Zapier workflow automation" belongs to /solutions/ai-workflow-automation/with-zapier, and the
// platform comparison to /blog/n8n-vs-zapier-vs-make. Link to them; do not target them.
// See content/seo-content/zapier-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/zapier-automation-seo/. Diagrams: scripts/content-images/pages/zapier-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner tiers or certifications. Zapier facts are dated and sourced in file 06; Zapier changes its plans
// often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/zapier-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const zapierAutomationService: ServiceContent = {
  slug: 'zapier-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Zapier Automation Services & Zapier Experts | Clickmasters',
  metaDescription:
    'Zapier automation services: Zapier experts who build, fix and look after your Zaps, with error alerts, sensible task use and AI steps only where they help.',
  keywords:
    'zapier automation services, zapier experts, zapier expert, zapier consultant, zapier automation agency, hire a zapier expert, zapier integration services, zapier audit, fix broken zaps',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Zapier Automation Services: Zaps Built, Fixed and Looked After',
      subheading:
        'Zapier makes it easy to connect two apps. It is harder to run forty Zaps that nobody fully understands, that fail without telling anyone and that use more tasks than they need to. Our Zapier automation services cover the whole job: mapping the process, building Zaps with proper error handling, cleaning up accounts that have grown messy, and keeping them running after launch, all in your own Zapier account.',
      stats: [
        { label: 'BUILD', value: 'Multi-step Zaps, Paths, Sub-Zaps, webhooks and code' },
        { label: 'FIX', value: 'Audits and clean-ups of existing Zapier accounts' },
        { label: 'AI', value: 'AI by Zapier steps only where reading or drafting helps' },
        { label: 'START', value: 'Free audit before anything is built' },
      ],
      ctas: [
        { text: 'Book a Free Automation Audit', link: '/free-automation-audit', primary: true },
        { text: 'Compare n8n, Zapier and Make', link: '/blog/n8n-vs-zapier-vs-make' },
      ],
    },

    // ========== AT A GLANCE ==========
    {
      type: 'text',
      eyebrow: 'At a glance',
      tone: 'ink',
      heading: 'Our Zapier Automation Services at a Glance',
      content: [
        '• **What we do:** design, build, fix and look after Zaps, plus the Zapier Tables, Interfaces and AI steps around them.\n• **Typical work:** lead and enquiry routing, order and payment follow-up, client onboarding, record sync between apps, and alerts and summaries for your team.\n• **Where it runs:** in your Zapier account, on your plan, with your app connections. You own everything we build.\n• **How we keep it reliable:** error paths, alerts to a named person, replay of failed runs, and a log you can check.\n• **When we suggest something else:** if your volume, logic or data rules suit [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services) or code better, we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT A ZAPIER EXPERT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What a Zapier Expert Does That a Quick Zap Does Not',
      content: [
        'A Zap is a workflow in Zapier: a trigger, such as a new form entry or a paid invoice, followed by one or more actions in other apps. Anyone can build a two-step Zap in a few minutes, and that is Zapier\'s strength. The trouble starts later. Zaps get copied and tweaked, built by people who have since left, and connected with personal logins. One day a field is renamed in your CRM and three of them stop working, and nobody notices for a fortnight.',
        'A Zapier consultant is useful for the parts that a quick build skips:',
        '• **The process first.** We agree what should happen, including the exceptions, before opening the Zap editor. A badly designed process runs badly in Zapier too.\n• **Structure.** Clear names, folders, one Zap per job, Sub-Zaps for logic you use in several places, and lookups so records are updated rather than duplicated.\n• **Error handling.** What happens when an app is down, a field is empty or a search finds nothing. Failures go to a named person instead of an inbox nobody reads.\n• **Sensible task use.** Zapier bills by task, so we put filters before actions and avoid steps that run when they do not need to.\n• **Documentation and ownership.** Each Zap is written up, connections use shared or service accounts where possible, and the account stays yours.',
        'If you want to understand workflow automation more broadly rather than hire help with Zapier, start with [AI workflow automation](/solutions/ai-workflow-automation) and the Zapier workflow examples built from it.',
      ],
      figure: fig(
        'zap-anatomy',
        'Anatomy of a well-built Zap: a trigger starts the run, a filter stops runs that should not continue, a lookup finds the existing record so nothing is duplicated, Formatter steps clean the data, Paths branch on the result, actions update your apps, an optional AI by Zapier step reads or drafts text, and an error path alerts a named owner so failed runs can be replayed.',
        1269,
        'The parts of a Zap we build. Filters and lookups come early; errors go to a person, not to nobody.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Zapier Automations We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your apps and process during discovery.',
      items: [
        {
          title: 'Lead and Enquiry Routing',
          description:
            'Website forms, ad lead forms and booking tools feed your CRM, with duplicate checks, an owner assigned by rule and a quick alert to that person.',
          icon: 'Target',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Order and Payment Follow-Up',
          description:
            'A paid order or invoice in Stripe, Shopify or your accounting app triggers the next steps: access, receipts, fulfilment tasks and updates to your records.',
          icon: 'ShoppingCart',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Client and Customer Onboarding',
          description:
            'A signed contract or new account sets up folders, tasks, welcome emails and calendar links in the right order, with a checklist the team can see.',
          icon: 'UserCheck',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Record Sync Between Apps',
          description:
            'Contacts, deals, projects or stock kept consistent between two systems, with one system named as the source for each field so they never overwrite each other.',
          icon: 'Database',
          link: '/services/data-and-integration',
        },
        {
          title: 'Support and Inbox Triage',
          description:
            'Emails, chats and form messages sorted and sent to the right person or help desk queue, with AI by Zapier used to read free text when rules cannot.',
          icon: 'MessageSquare',
          link: '/solutions/customer-support-automation',
        },
        {
          title: 'Alerts, Digests and Reports',
          description:
            'Slack or Teams alerts for the events that matter, and scheduled summaries pulled from your apps, instead of someone checking five dashboards.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
      ],
    },

    // ========== ZAPIER BUILDING BLOCKS ==========
    {
      type: 'grid',
      eyebrow: 'Zapier features',
      tone: 'paper',
      heading: 'The Zapier Features We Use, and What to Watch For',
      subheading:
        'Zapier is more than single Zaps now. These are the parts we use most, as documented by Zapier in December 2026.',
      columns: ['Feature', 'What it does', 'What to watch for'],
      items: [
        {
          title: 'Filters and Formatter',
          columns: [
            'Stop a run unless conditions are met, and clean up text, dates and numbers between steps',
            'They do not use tasks, so a filter placed early is the cheapest way to avoid wasted actions',
          ],
        },
        {
          title: 'Paths',
          columns: [
            'Branch a Zap so different cases follow different steps',
            'Up to 10 branches per Paths step and three levels of nesting, within a limit of 100 steps per Zap. Beyond that, split the logic into Sub-Zaps',
          ],
        },
        {
          title: 'Sub-Zaps',
          columns: [
            'Reusable logic that several Zaps call, such as "find or create this contact"',
            'Every branch must return a result, or the calling Zap can stall. We add a fallback branch',
          ],
        },
        {
          title: 'Webhooks and API requests',
          columns: [
            'Connect apps that have no ready-made Zapier integration, or use API endpoints the integration does not cover',
            'Webhooks by Zapier needs a paid plan. Each endpoint\'s authentication, limits and error codes need handling',
          ],
        },
        {
          title: 'Code by Zapier',
          columns: [
            'Short JavaScript or Python steps for logic a visual step cannot express',
            'Run time is limited by plan: 1 second on Free, 30 seconds on Professional and Team, 2 minutes on Enterprise, with paid extended runtimes up to 10 minutes. Long jobs belong elsewhere',
          ],
        },
        {
          title: 'AI by Zapier',
          columns: [
            'An AI step inside a Zap that reads, classifies, extracts or drafts text, optionally calling tools',
            'Each run uses tasks at 1, 3 or 5 times the normal rate depending on the model tier, plus tasks for each tool call. Zapier\'s own help articles disagree on whether new steps default to the 3x or the 5x tier, so we set the tier on every step',
          ],
        },
        {
          title: 'Tables and Interfaces',
          columns: [
            'A simple database built for automation, and forms or basic pages on top of it',
            'Good for queues, approvals and small reference lists. Not a replacement for your CRM or accounting system',
          ],
        },
        {
          title: 'Agents, MCP and Next Gen Zaps',
          columns: [
            'AI agents built in Zapier, Zapier MCP for connecting AI tools such as Claude or ChatGPT to your apps, and a new kind of Zap that agents can build and repair',
            'Agents and Next Gen Zaps were in beta in December 2026, and MCP tool calls use tasks. We use them where they fit, not by default',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: From Course Payment to Enrolled Student in One Zap',
      content: [
        'Take a training company that sells online courses. Today, when someone pays, an administrator copies their details into the learning platform, adds them to the right email list, creates an invoice in the accounting system and tells the trainer in Slack. On a busy launch day it falls a day behind, and students email to ask where their login is. This is an illustration of how we would build it, not a client case.',
        '1. **Trigger:** a successful payment in Stripe starts the Zap. It is an instant trigger, so the run starts within moments rather than on a polling schedule.\n2. **Filter:** test payments and refunds stop here. Filters use no tasks.\n3. **Lookup:** the Zap searches the learning platform for the student\'s email, so a returning student is enrolled on the new course instead of getting a second account.\n4. **Formatter:** the course code is turned into the course ID and email list the other apps expect, from a lookup table rather than a chain of Paths.\n5. **Actions:** enrol the student, add them to the course\'s email list, create the invoice and post one Slack message to the trainer.\n6. **Error path:** if the learning platform is unavailable, the run is held for replay and the administrator gets one alert with the student\'s name, rather than the student getting silence.\n7. **Log:** each run appears in Zap history, and a row in a Zapier Table records the enrolment for the weekly check.',
        'Counting tasks the way Zapier does, the trigger, the filter and the Formatter step are free. The search and the four actions use five tasks per sale, so 300 sales a month use about 1,500 tasks. Knowing that before launch helps you choose the plan, and it shows where an AI step, at three or five times the rate, would be worth its cost and where it would not.',
      ],
    },

    // ========== TASKS AND BILLING ==========
    {
      type: 'text',
      eyebrow: 'Tasks and cost',
      tone: 'paper',
      heading: 'How Zapier Counts Tasks, and How We Design Zaps to Use Fewer',
      content: [
        'Zapier bills by tasks. According to its help centre, a task is used each time an action step runs successfully. Searches usually use one too; a search that finds nothing and stops the Zap does not. Triggers do not use tasks, and nor do Filter, Paths, Formatter or Delay steps. Steps that do not run, because a filter stopped the run or an earlier step failed, do not count either. Each plan includes a monthly number of tasks, and on paid plans Zaps keep running when you go over, with the extra tasks charged individually.',
        'Three further details shape how we build:',
        '• **Polling speed depends on your plan.** Triggers that check for new data do so every 15 minutes on Free, every 2 minutes on Professional and every minute on Team and Enterprise. Where speed matters, we use instant (webhook) triggers instead.\n• **AI steps cost more.** AI by Zapier runs at 1, 3 or 5 times the normal task rate depending on the model tier, and each tool the AI calls is charged at the same rate. Zapier\'s help articles disagree on whether new AI steps default to the Advanced (3x) or Premium (5x) tier, so we set the tier deliberately on every step and cap tasks per run.\n• **Design changes the bill more than plans do.** A filter at the start, a lookup instead of a duplicate check later, and one Zap per job rather than several near-copies often matter more than which plan you are on.',
        'Zapier changes its plans and rates from time to time, so we check the current pricing page during discovery and give you an estimate of monthly task use for each Zap before it is built. For a wider comparison of how Zapier, Make and n8n charge, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
      figure: fig(
        'task-usage',
        'What uses Zapier tasks and what does not, with a design tip for each: triggers use no tasks, so use instant triggers where speed matters; Filter, Paths, Formatter and Delay steps use no tasks, so filter early; each action that succeeds uses one task per run, so keep one Zap per job; a search usually uses one, so search first and update rather than create; an AI by Zapier step uses 1, 3 or 5 times the rate, so choose the model tier on purpose; and steps that never ran use none.',
        1100,
        'Based on Zapier\'s help centre, December 2026. Check the current pricing page before choosing a plan.'
      ),
    },

    // ========== AUDIT AND FIX ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'secondary',
      heading: 'Zapier Audits: Fixing an Account That Has Grown Messy',
      content: [
        'Much of our Zapier work is not new building. It is taking over an account that grew one Zap at a time, often after the person who built it has moved on. A Zapier audit answers four questions: what is running, what is failing, what is costing tasks for no reason, and what would break if one person\'s login stopped working.',
        'What we check in an existing account:',
        '• **Inventory.** Every Zap, whether it is on or off, what triggers it, which apps it touches and who owns it. Zaps that are off but still referenced, and near-duplicates, are flagged.\n• **Failures.** Zap history for errors and held runs. Zapier guarantees up to 60 days of history for standard Zaps, so we look early, before the evidence ages out.\n• **Task use.** Which Zaps use the most tasks, and why. Late filters, repeated searches and loops that run more often than needed are common causes.\n• **Connections.** App connections tied to personal accounts or to people who have left, and connections with more access than the Zap needs.\n• **Duplicates and overwrites.** Two Zaps writing the same field, or create steps where an update was meant, which leave duplicate records in your CRM.\n• **Replay and alerts.** Whether Autoreplay is on, who gets error emails, and whether anyone reads them.',
        'You get a written report with what to fix first. Fixes go through the same testing as a new build, and we tell you before changing anything that is live.',
      ],
    },

    // ========== WHEN NOT ZAPIER ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the platform',
      tone: 'ink',
      heading: 'When Zapier Is the Right Tool, and When It Is Not',
      subheading:
        'We build on Zapier when it fits, and say so when another tool fits better. These are the usual reasons for each choice.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'Zapier',
          columns: [
            'Your apps are well supported, the logic is simple to moderate, and your team wants to make small changes itself',
            'Task costs at high volumes, and AI steps at three or five times the rate. History is kept for a limited time, so long-term records belong in your own systems',
          ],
        },
        {
          title: 'Make',
          columns: [
            'Heavy branching, loops and data transformation, with a visual map of the whole flow. See [Make automation services](/platforms/make-automation-services)',
            'Make bills in credits per module run. Large scenarios get hard for non-specialists to change',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, or data that must stay on servers you control. See [n8n automation services](/platforms/n8n-automation-services)',
            'Self-hosting means you run the server, updates and backups. Paid cloud plans bill per workflow execution',
          ],
        },
        {
          title: 'Your CRM\'s own workflows',
          columns: [
            'The whole process lives in one system, such as [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) or [Airtable](/platforms/airtable-automation-services)',
            'Steps that reach other apps often need Zapier or another tool anyway. Avoid running the same rule in two places',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Very high volumes, long-running jobs or unusual systems. See [custom AI development](/services/custom-ai-development)',
            'Costs more to change and needs developers to maintain',
          ],
        },
      ],
    },

    // ========== PROCESS ==========
    {
      type: 'text',
      eyebrow: 'Our process',
      tone: 'paper',
      heading: 'How We Build Zaps: Six Phases, Each With a Gate',
      content: [
        'Every Zapier project follows the same published process as all our work. Two parts matter most on Zapier. We estimate task use for each Zap before building it, so the running cost is known in advance. And we test with real records from your apps, including the awkward ones, before a Zap is switched on for live data.',
        'How long each phase takes depends on the number of Zaps and apps, whether webhooks or code are needed, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a Zapier automation project with the gate after each: discovery reviews the process, apps and any existing Zaps (gate: scope agreed); design maps triggers, steps, lookups, error paths and estimated task use (gate: you approve the design); build creates the Zaps in your account with clear names and folders (gate: runs on test records); testing uses real records, failures and duplicates (gate: your team signs off); launch switches Zaps on one at a time with alerts and Autoreplay set (gate: named owner); and monitoring reviews errors and task use and makes changes.',
        1127
      ),
    },

    // ========== RELIABILITY AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Reliability & security',
      tone: 'ink',
      heading: 'Keeping Zaps Reliable and Your Data Safe',
      content: [
        'Zaps fail for ordinary reasons: an app is briefly down, a login expires, a field is renamed or a record is missing. What matters is that failures are seen and fixed, and that nothing is lost or duplicated. We use what Zapier provides and add what it does not:',
        '• **Replay.** Failed runs can be replayed from Zap history, and only the failed steps run again. Autoreplay, on Professional plans and above, retries failed runs automatically on a back-off schedule, with the last attempt about 10 hours after the first error. Held runs still need a manual replay.\n• **Error paths and alerts.** Where a step can fail, the Zap carries on to a step that alerts a named owner with the details, instead of relying on Zapier\'s error emails reaching the right inbox.\n• **Records you keep.** Zap history is limited, so anything you need for audit or reporting is written to your own systems or a Zapier Table.\n• **Least access.** Each app connection gets only the access the Zap needs, and shared connections on Team plans avoid Zaps breaking when one person leaves.',
        'On data protection, Zapier says it holds an independent SOC 2 Type II report, available under NDA, and a public SOC 3 report. It acts as a processor under its data processing addendum and relies on the EU-US Data Privacy Framework, with standard contractual clauses as the fallback, for data from the EU. Data passes through Zapier\'s infrastructure in the US. If your data has to stay in a particular region or on your own servers, a self-hosted [n8n](/platforms/n8n-automation-services) setup is usually the better fit. Where AI steps are involved, we send only the fields a task needs and confirm how the AI provider handles your data before launch.',
      ],
    },

    // ========== COMMON MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'paper',
      heading: 'Three Zapier Mistakes That Cost Time and Tasks',
      content: [
        'Most Zapier problems we are asked to fix come from three habits. None of them is Zapier\'s fault, and all of them are easy to avoid at the start.',
      ],
      figure: fig(
        'failure-modes',
        'Three common Zapier mistakes: building Zaps on one person\'s logins, so they stop when that person leaves, avoided with shared or service-account connections and a named owner; using create steps without a lookup, which fills your CRM with duplicates, avoided by searching first and updating the existing record; and nobody watching errors, so failed runs pile up unseen, avoided with an error path that alerts a named person, Autoreplay and a weekly check.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'ink',
      heading: 'What Zapier Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one Zap can be three steps between two apps or forty steps with Paths, webhooks and AI. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay your Zapier subscription and any AI usage directly, so there is no mark-up hidden in a licence.',
        'What moves the cost:',
        '• **Number of Zaps and steps.** Each app, branch and lookup adds build and test work.\n• **How the apps connect.** Apps with good Zapier integrations are quicker than ones that need webhooks, API requests or code.\n• **State of the existing account.** Cleaning up an account with many overlapping Zaps takes longer than starting fresh, but is often the better choice.\n• **AI steps.** They add instructions, output checks, testing and task use at a higher rate.\n• **Ongoing support.** A one-off build costs less up front than a build plus monitoring and changes.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at what you run by hand and what is already in Zapier, tell you what is worth automating or fixing first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'paper',
      heading: 'Ways to Work With Our Zapier Experts',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the work your team does by hand and of any existing Zaps, with a plain answer on what to automate or fix first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Zapier account audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, documented',
            'Accounts that grew one Zap at a time, or that someone else built',
          ],
        },
        {
          title: 'New Zap build',
          columns: [
            'One process mapped, built, tested and switched on, with a task estimate and documentation',
            'A first project, or a new process alongside existing Zaps',
          ],
        },
        {
          title: 'Ongoing Zapier support',
          columns: [
            'Monitoring of errors and task use, changes when your apps or process change, and new Zaps as needed',
            'Businesses that rely on Zapier but have no one in-house to look after it',
          ],
        },
        {
          title: 'Training and handover',
          columns: [
            'Walk-throughs of your Zaps and which parts are safe to change, so your team can make small edits',
            'Teams that want to own day-to-day changes themselves',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'secondary',
      heading: 'When We Are Not the Right Zapier Partner',
      content: [
        'We would rather say no early than build something you cannot rely on. We are probably not the right fit if:',
        '• **You need one simple Zap.** A two-step Zap between well-known apps is quick to build yourself, and Zapier\'s templates will often do it.\n• **Your volume or data rules point elsewhere.** Very high volumes, long-running jobs or data that must stay on your servers usually suit [n8n](/platforms/n8n-automation-services) or code. We will say so.\n• **You want a Zapier integration for your own software product.** Building and publishing an app on Zapier\'s developer platform is a different kind of project from automating your own workflows.\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Build It Yourself, Hire a Freelancer, or Work With Clickmasters',
      subheading:
        'Three common routes to Zapier automation. Zapier also lists independent partners in its own directory; Clickmasters is not currently listed there.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'Lowest cash cost. Fast for simple Zaps. Your team learns the tool',
            'Error handling, lookups and documentation are often skipped. Knowledge sits with one person',
          ],
        },
        {
          title: 'Hire a freelancer or a partner from a directory',
          columns: [
            'Quick to start for a single, well-defined Zap. Zapier\'s directory shows partner tiers and reviews',
            'Quality and scope vary. Process mapping, testing and support after handover may not be included',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Process mapping, build, testing, monitoring and documentation from one team. Platform-neutral. Built in your account',
            'Costs more up front than doing it yourself. Needs time from the people who run the process',
          ],
        },
      ],
    },

    // ========== RELATED ==========
    {
      type: 'text',
      eyebrow: 'Related',
      tone: 'paper',
      heading: 'Related Services, Solutions and Guides',
      content: [
        '• **Other platforms:** [Make](/platforms/make-automation-services), [n8n](/platforms/n8n-automation-services), [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **Zapier solutions:** [workflow automation with Zapier](/solutions/ai-workflow-automation), [support automation with Zapier](/solutions/customer-support-automation) and [chatbots with Zapier](/solutions/ai-chatbots).\n• **Services:** [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [data and integration services](/services/data-and-integration), [AI process automation services](/services/ai-automation) and [AI agent development services](/services/ai-agent-development).\n• **Solutions by job:** [CRM automation](/solutions/crm-automation), [lead generation automation](/solutions/lead-generation-automation), [invoice automation](/solutions/invoice-automation) and [reporting automation](/solutions/reporting-automation).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Zapier Automation Services FAQs',
      items: [
        {
          title: 'What do Zapier automation services include?',
          description:
            'They cover the whole job rather than just the Zap: mapping the process, designing the Zaps with lookups and error paths, building them in your account, testing with real records, estimating task use and documenting how each one works. Good services also look after Zaps after launch, because apps change and Zaps that nobody watches fail quietly.',
        },
        {
          title: 'What does a Zapier expert do that I cannot do myself?',
          description:
            'For simple Zaps, probably nothing, and we will say so. An expert earns their fee on the harder parts: multi-step Zaps with Paths and Sub-Zaps, webhooks and API requests for apps without full integrations, avoiding duplicate records, handling failures properly, keeping task use down, and cleaning up accounts that have grown messy over time.',
        },
        {
          title: 'Can you fix Zaps someone else built?',
          description:
            'Yes. Much of our Zapier work is taking over existing accounts. We list every Zap, check the history for errors and held runs, find the ones using the most tasks, and flag connections tied to people who have left. You get a written report first. Fixes are tested before they go live, and sometimes the right answer is to rebuild a fragile Zap more simply.',
        },
        {
          title: 'How does Zapier count tasks?',
          description:
            'According to Zapier, a task is used each time an action step runs successfully, and searches usually use one too. Triggers do not use tasks, and nor do Filter, Paths, Formatter or Delay steps. AI by Zapier steps use tasks at one, three or five times the rate depending on the model tier. Zapier changes its plans from time to time, so check its current pricing page.',
        },
        {
          title: 'How can we reduce our Zapier task usage?',
          description:
            'Put filters at the start so runs that should not continue stop before any action. Search for existing records instead of creating and later cleaning up duplicates. Merge near-identical Zaps, use Formatter lookup tables instead of extra steps, and choose AI model tiers deliberately. An audit of the Zaps using the most tasks usually shows where the waste is.',
        },
        {
          title: 'Can Zapier handle complex workflows?',
          description:
            'Often, yes. Paths allow up to 10 branches per step and three levels of nesting, Sub-Zaps hold logic you reuse, and webhooks and code steps cover apps and logic without ready-made steps. A Zap can have up to 100 steps. When logic, volume or data rules go beyond that comfortably, Make, n8n or custom code may suit better, and we will tell you.',
        },
        {
          title: 'Do you add AI to Zaps?',
          description:
            'Where it helps. AI by Zapier steps are useful for reading free text, such as working out what an email is asking for or pulling details out of a message. They are not needed for moving values between apps or calculating prices, which rules do more cheaply and consistently. We check AI outputs before they are used and send uncertain cases to a person.',
        },
        {
          title: 'What happens when a Zap fails?',
          description:
            'In a well-built Zap, the failure is seen and fixed. Steps that can fail lead to an alert for a named owner with the details. Failed runs can be replayed from Zap history, and on Professional plans and above Autoreplay retries them automatically over several hours. Held runs need a manual replay, so we check them as part of monitoring.',
        },
        {
          title: 'Is Zapier secure enough for business data?',
          description:
            'Zapier says it holds an independent SOC 2 Type II report and a public SOC 3 report, encrypts data in transit and at rest, and acts as a processor under its data processing addendum. Data passes through its US infrastructure. If your data must stay in a particular region or on your own servers, a self-hosted platform such as n8n is usually a better fit.',
        },
        {
          title: 'Should we use Zapier, Make or n8n?',
          description:
            'Zapier suits teams that want well-supported apps and Zaps they can edit themselves. Make suits heavy branching and data transformation. n8n suits complex logic and data that must stay on your servers. Cost depends on how each one counts usage and on your volume. We are not tied to any of them and recommend one per project.',
        },
        {
          title: 'How much do Zapier automation services cost?',
          description:
            'It depends on the number of Zaps and steps, how the apps connect, the state of any existing account, whether AI steps are needed and whether we look after the Zaps afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay your Zapier subscription directly to Zapier.',
        },
        {
          title: 'Who owns the Zaps you build?',
          description:
            'You do. Zaps are built in your Zapier account, on your plan, with your app connections, and you receive the documentation. You can keep us on for monitoring and changes, hand day-to-day edits to your own team, or move the work to someone else later. Nothing depends on an account we control.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Zaps You Rely On Most',
      subheading:
        'Book a free automation audit. We look at what your team does by hand and what is already running in Zapier, then tell you what to automate or fix first, what it should cost in tasks, and whether Zapier is the right tool for it. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
