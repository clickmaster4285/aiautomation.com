// content/Platforms/make-automation-service.ts
// Platform page: /platforms/make-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "Make automation services", with "Make.com experts", "Make consultant" and "Make agency".
// There are no /solutions/*/with-make pages; the platform comparison belongs to /blog/n8n-vs-zapier-vs-make.
// Link to it; do not target it. See content/seo-content/make-automation-seo/05-cannibalization-audit.md.
// Source package: content/seo-content/make-automation-seo/. Diagrams: scripts/content-images/pages/make-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner tiers or certifications. Make facts are dated and sourced in file 06; Make changes its plans
// and credit rates often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/make-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const makeAutomationService: ServiceContent = {
  slug: 'make-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'Make.com Automation Services & Make Experts | Clickmasters',
  metaDescription:
    'Make.com automation services: Make experts who build, fix and look after your scenarios, with error handlers, sensible credit use and AI where it helps.',
  keywords:
    'make automation services, make.com automation services, make.com experts, make expert, make consultant, make automation agency, hire a make expert, make scenario development, make.com audit, integromat expert',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'Make.com Automation Services: Scenarios Built, Fixed, Looked After',
      subheading:
        'Make is at its best when a process has real logic in it: orders with many line items, data that needs reshaping between apps, and branches for every kind of case. That is also where scenarios go wrong, quietly using credits on loops, stopping on the first failed call, or growing so large nobody dares change them. Our Make automation services cover the whole job: mapping the process, building scenarios with proper error handling, cleaning up organizations that have grown messy, and keeping them running after launch, all in your own Make account.',
      stats: [
        { label: 'BUILD', value: 'Routers, iterators, aggregators, data stores, webhooks and APIs' },
        { label: 'FIX', value: 'Audits and clean-ups of existing Make organizations' },
        { label: 'AI', value: 'Make AI modules and agents only where reading or drafting helps' },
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
      heading: 'Our Make Automation Services at a Glance',
      content: [
        '• **What we do:** as a Make.com automation agency, we design, build, fix and look after Make scenarios, plus the data stores, webhooks, custom API calls and AI modules around them.\n• **Typical work:** multi-line orders into accounting and fulfilment, leads from several sources cleaned into one format, record sync between apps, scheduled data pulls and reports, and document and email processing.\n• **Where it runs:** in your Make organization, on your plan, in the data zone you chose, with your app connections. You own everything we build.\n• **How we keep it reliable:** an error handler on every call that can fail, incomplete executions stored for re-running, alerts to a named person, and documentation.\n• **When we suggest something else:** if your apps, team or data rules suit [Zapier](/platforms/zapier-automation-services), [n8n](/platforms/n8n-automation-services) or code better, we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT A MAKE EXPERT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What a Make Expert Does That a Quick Scenario Does Not',
      content: [
        'A scenario is a workflow in Make, formerly known as Integromat. It starts with a trigger, such as a new order or a webhook from your website, and passes data as bundles through modules that search, transform, branch and update your apps. The visual editor shows the whole flow, which is why Make suits processes with real logic. It also makes it easy to build something that works on the first test and fails on the hundredth record.',
        'A Make consultant earns their fee on the parts a quick build skips:',
        '• **The process first.** We agree what should happen, including the exceptions, before opening the scenario editor. Make will faithfully automate a badly designed process.\n• **Data shape.** Orders, invoices and form entries arrive as arrays and nested fields. Iterators split them into bundles, aggregators join them back, and the mapping is checked against real records, not just the sample.\n• **Error handling.** Every module that calls another app can fail. Each one gets an error handler, and incomplete executions are stored so a failed run can be finished instead of lost.\n• **Sensible credit use.** Make bills in credits per module run, so filters come before actions, loops end in an aggregator, and schedules are not set to check every minute when nothing changes that often.\n• **Structure and ownership.** Smaller scenarios with one job each, clear names, folders, documented connections and a named owner. The organization stays yours.',
        'If you want to understand workflow automation more broadly rather than hire help with Make, start with [AI workflow automation](/solutions/ai-workflow-automation) or our [AI workflow automation services](/services/ai-workflow-automation).',
      ],
      figure: fig(
        'scenario-anatomy',
        'Anatomy of a well-built Make scenario: a trigger starts the run from an instant webhook or a scheduled check and uses one credit; filters and routers send only the right bundles down each route at no credit cost; an iterator splits an order into line items; actions update your apps once per bundle; an aggregator joins the results back into one bundle; a data store remembers IDs so nothing is sent twice; an optional AI module reads or drafts text and is billed on tokens; error handlers retry, skip, resume, commit or roll back; incomplete executions are stored so they can be finished; and each scenario has a named owner and documentation.',
        1269,
        'The parts of a scenario we build. Filters and routers are free; loops end in an aggregator; every call that can fail has a handler.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'Make Scenarios We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your apps and process during discovery.',
      items: [
        {
          title: 'Orders With Many Line Items',
          description:
            'Web, marketplace or wholesale orders split into line items, matched to products and stock, and sent to accounting and fulfilment as one invoice and one pick list.',
          icon: 'ShoppingCart',
          link: '/solutions/invoice-automation',
        },
        {
          title: 'Leads From Several Sources',
          description:
            'Forms, ad lead forms, chat and email enquiries reshaped into one format, checked for duplicates and routed to the right owner in your CRM.',
          icon: 'Target',
          link: '/solutions/lead-generation-automation',
        },
        {
          title: 'Record Sync Between Apps',
          description:
            'Contacts, projects, products or stock kept consistent between systems, with a data store holding the IDs that link them and one system named as the source for each field.',
          icon: 'Database',
          link: '/services/data-and-integration',
        },
        {
          title: 'Scheduled Data Pulls and Reports',
          description:
            'Data collected from several apps on a schedule, cleaned and written to a sheet, database or dashboard, with a summary sent to the people who use it.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Document and Email Processing',
          description:
            'Attachments and emails read, sorted and turned into records, with AI modules used only for the free text that rules cannot handle.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Client Onboarding and Handoffs',
          description:
            'A signed contract or new account sets up folders, tasks, access and welcome messages in the right order, across the tools your team already uses.',
          icon: 'UserCheck',
          link: '/solutions/crm-automation',
        },
      ],
    },

    // ========== MAKE BUILDING BLOCKS ==========
    {
      type: 'grid',
      eyebrow: 'Make features',
      tone: 'paper',
      heading: 'The Make Features We Use, and What to Watch For',
      subheading:
        'Make offers far more than modules for popular apps. These are the parts we use most, as documented in Make\'s help centre in December 2026.',
      columns: ['Feature', 'What it does', 'What to watch for'],
      items: [
        {
          title: 'Routers and filters',
          columns: [
            'Branch a scenario into routes, with a filter on each route and a fallback route for anything that matches none',
            'They use no credits, so a filter placed early is the cheapest way to avoid wasted module runs',
          ],
        },
        {
          title: 'Iterators and aggregators',
          columns: [
            'Split an array, such as an order\'s line items, into separate bundles, and join bundles back into one',
            'Every module between them runs once per bundle. Without an aggregator, every later step runs once per item too',
          ],
        },
        {
          title: 'Data stores',
          columns: [
            'A small built-in database for IDs, lookups and state that scenarios share',
            'Storage comes out of your plan. Good for reference data and "already sent" checks, not as a replacement for your CRM or accounting system',
          ],
        },
        {
          title: 'Webhooks and HTTP',
          columns: [
            'Start a scenario the moment another system sends data, and call any API that has no ready-made Make app',
            'Queued webhook items are limited by plan, and Make rejects new data once a queue is full. Each API\'s authentication, limits and errors need handling',
          ],
        },
        {
          title: 'Make Code',
          columns: [
            'Short JavaScript or Python for logic that the built-in functions cannot express',
            'Billed at two credits per second of run time. Long jobs belong in your own code, not in a scenario',
          ],
        },
        {
          title: 'Make AI modules and AI Agents',
          columns: [
            'AI steps that read, classify, extract or draft text, and agents that choose which scenarios to call as tools',
            'With Make\'s own AI provider, credits depend on tokens and the model. With your own provider key, Make charges per operation and the provider bills you separately',
          ],
        },
        {
          title: 'MCP server',
          columns: [
            'Lets AI tools such as Claude or ChatGPT run chosen scenarios in your Make account',
            'Scenarios must be set to run on demand, and access is controlled by scopes and toolboxes. We expose only the scenarios an assistant needs',
          ],
        },
        {
          title: 'Make Grid',
          columns: [
            'An automatic map of your scenarios, webhooks and the apps they connect, on paid plans',
            'Useful in an audit to see what depends on what. Each person sees only the scenarios they have permission to view',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: From Wholesale Web Order to Invoice and Pick List',
      content: [
        'Take a wholesale supplier that sells to trade customers through its website. Each order has anywhere from one to thirty lines. Today, someone re-types every order into the accounting system, checks stock for each line, prints a pick list for the warehouse and emails the customer. On a busy Monday it falls a day behind, and mistakes on large orders are common. This is an illustration of how we would build it in Make, not a client case.',
        '1. **Trigger:** the shop sends each new order to a Make webhook, so the run starts immediately instead of on a schedule.\n2. **Filter:** test orders and orders already marked as paid by card stop here, because a separate scenario handles those. Filters use no credits.\n3. **Search:** the scenario finds the customer in the accounting system. If none is found, a separate route creates them and alerts the sales team.\n4. **Iterator:** the order\'s line items are split into bundles.\n5. **Data store lookup:** each product code is matched to the accounting system\'s item ID and the warehouse location, held in a data store that a nightly scenario keeps up to date.\n6. **Aggregator:** the lines are joined back into one bundle, so the invoice and the pick list are each created once per order, not once per line.\n7. **Actions:** create the invoice, create the pick list in the warehouse app and send the customer one confirmation.\n8. **Error handling:** if the accounting system is unavailable, the Retry handler stores the run as an incomplete execution and tries again later. An unknown product code goes to a person with the order number, rather than stopping the whole order.',
        'Counting credits the way Make does, an order with eight lines uses about fifteen: one for the trigger, one for the search, one for the iterator, eight for the data store lookups, one for the aggregator and three for the final actions. The filter and router use none. At 400 orders a month, that is roughly 6,000 credits. Without the aggregator, the invoice, pick list and email steps would run once per line, and the same orders would use far more. Knowing that before launch helps you choose the plan, and shows where an AI module, billed on tokens, would be worth its cost.',
      ],
    },

    // ========== CREDITS AND BILLING ==========
    {
      type: 'text',
      eyebrow: 'Credits and cost',
      tone: 'paper',
      heading: 'How Make Counts Credits, and How We Design Scenarios to Use Fewer',
      content: [
        'Make bills in credits. On 27 August 2025 it replaced operations with credits as its billing unit, converting existing balances one for one, and for most modules nothing changed: one module run is still one credit. According to Make\'s help centre, a trigger uses one credit per run even when it finds no new data, and a search uses one per run however many results it returns. An action uses one credit for each bundle it processes. Routers, filters and error handlers use none. Iterators and aggregators use one each time they run. Make Code uses two credits per second of run time.',
        'The main exception is AI. Modules that use Make\'s own AI provider are billed partly on tokens, so the credits depend on how much text goes in and out and which model is chosen. If you connect your own AI provider key, Make charges per operation and the provider bills you for tokens directly. Make has changed its AI credit rates several times, including a change announced for 10 December 2026, so we check the current rates during discovery.',
        'Three habits shape how we build:',
        '• **Instant beats frequent.** A scenario that checks for new data every minute uses at least one credit a minute, even on a quiet day. Where an app can send a webhook, we use it. Where it cannot, the schedule matches how often data really changes. On Make\'s pricing page, the shortest interval is 15 minutes on the Free plan and 1 minute on paid plans.\n• **Loops end in an aggregator.** Everything inside a loop runs once per item. Aggregating before the final actions is usually the biggest single saving.\n• **AI by choice.** AI modules run only where rules cannot do the job, with the model chosen deliberately and inputs kept short.',
        'Before building, we give you an estimate of monthly credit use for each scenario. For a wider comparison of how Make, Zapier and n8n charge, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
      figure: fig(
        'credit-usage',
        'What uses Make credits and what does not, with a design tip for each: a trigger uses one credit per run even when there is no new data, so use instant webhooks instead of frequent checks; routers, filters and error handlers use none, so filter early; a search uses one credit per run however many results it returns; an action uses one credit per bundle it processes, so aggregate before acting where the app allows; an iterator or aggregator uses one credit each time it runs, so pair them; and Make AI modules are billed on tokens while Make Code uses two credits per second.',
        1167,
        'Based on Make\'s help centre, December 2026. Check the current pricing page before choosing a plan.'
      ),
    },

    // ========== ERROR HANDLING ==========
    {
      type: 'grid',
      eyebrow: 'Error handling',
      tone: 'secondary',
      heading: 'Make Error Handlers: Which One We Use, and When',
      subheading:
        'Make attaches an error handler to a module as a separate route. Make has renamed two of them: Ignore is now Skip, and Break is now Retry. Older guides still use the old names.',
      columns: ['Handler', 'What it does', 'When we use it'],
      items: [
        {
          title: 'Retry (formerly Break)',
          columns: [
            'Stores the failed run as an incomplete execution and can retry it automatically on a schedule; the run ends with a warning',
            'Calls to apps that are sometimes briefly unavailable, where the run must finish rather than be dropped',
          ],
        },
        {
          title: 'Skip (formerly Ignore)',
          columns: [
            'Drops the bundle that failed and carries on with the rest; the run is marked as successful',
            'Only where losing one record is acceptable, and always with an alert, because the failure is otherwise invisible',
          ],
        },
        {
          title: 'Resume',
          columns: [
            'Replaces the failed module\'s output with a substitute value and continues',
            'Optional data, such as a missing company logo or a lookup that may return nothing',
          ],
        },
        {
          title: 'Commit',
          columns: [
            'Stops the run and keeps the changes already made in apps that support transactions',
            'When the steps already done are valid on their own and should stand',
          ],
        },
        {
          title: 'Rollback',
          columns: [
            'Stops the run and reverts changes in modules that support transactions; the default when no handler is set and incomplete executions are off',
            'Rarely by choice. Most apps do not support transactions, so we do not rely on it to undo work',
          ],
        },
      ],
    },

    // ========== INCOMPLETE EXECUTIONS ==========
    {
      type: 'text',
      eyebrow: 'Reliability',
      tone: 'ink',
      heading: 'Incomplete Executions, Logs and Alerts: Keeping Scenarios Running',
      content: [
        'Scenarios fail for ordinary reasons: an app is briefly down, a login expires, a rate limit is hit or a record has a field nobody expected. What matters is that failed runs are seen and finished, and that nothing is lost or sent twice. Make provides most of the tools; the work is in switching them on and deciding what each failure should do.',
        '• **Incomplete executions.** With this setting on, a failed run is stored so it can be finished later, and Make automatically retries common temporary errors such as connection and rate-limit errors. It is off by default, and stored runs count against your plan\'s storage, so we set it deliberately.\n• **Alerts to a person.** Where a step can fail, an error route sends a named owner the details, instead of relying on Make\'s notification emails reaching the right inbox.\n• **No duplicates on re-run.** Records that a scenario has already created are tracked by ID in a data store or in the target app, so finishing an incomplete run does not create a second invoice.\n• **Logs you keep.** Make keeps scenario history for a limited time. Its pricing page lists 30 days of execution logs on Core, Pro and Teams and 60 days on Enterprise, and webhook logs are kept for 3 days, or 30 on Enterprise. Anything you need for audit or reporting is written to your own systems.\n• **Run limits.** Make\'s help centre says a run stops with a warning after 45 minutes, or 10 minutes on the Free plan. Large batches are split so they finish well within that.',
      ],
    },

    // ========== AUDIT AND FIX ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'paper',
      heading: 'Make Scenario Audits: Fixing an Organization That Has Grown Messy',
      content: [
        'A good share of Make work is not new building. It is taking over scenarios that someone built in a hurry, or that grew one module at a time until nobody could follow them. A Make audit answers four questions: what is running, what is failing or silently skipping records, what is using credits for no reason, and what would break if one connection stopped working.',
        'What we check in an existing organization:',
        '• **Inventory.** Every scenario, whether it is on, how it is scheduled, which apps and webhooks it touches and who owns it. Make Grid helps show what depends on what.\n• **Failures and warnings.** Scenario history and incomplete executions, including runs that ended with a warning or were marked successful after a Skip handler dropped a record.\n• **Credit use.** Which scenarios use the most credits, and why. Frequent schedules on quiet apps, loops without aggregators and searches inside loops are common causes.\n• **Error handling.** Modules that call other apps without a handler, and Skip handlers with no alert.\n• **Connections and access.** Connections tied to personal accounts or to people who have left, and API keys with more access than the scenario needs.\n• **Structure.** Very large scenarios that should be split, and near-duplicates that should be merged.',
        'You get a written report with what to fix first. Fixes go through the same testing as a new build, and we tell you before changing anything that is live.',
      ],
    },

    // ========== DATA ZONES AND SECURITY ==========
    {
      type: 'text',
      eyebrow: 'Data & security',
      tone: 'secondary',
      heading: 'Where Make Runs Your Data, and How We Keep It Safe',
      content: [
        'Each Make organization is created in a data zone in the US or the EU, and Make\'s help centre says the zone cannot be changed after the organization is created. For businesses that need data processed in Europe, choosing an EU zone at the start matters, because moving later means rebuilding the organization.',
        'There is an important caveat for AI. Make says an EU zone does not by itself mean every AI request stays in the EU. Some of its AI features are always processed in the US, and if you connect your own AI provider, where the request goes depends on that provider. Where data location matters, we check each AI step against Make\'s current list before launch, send only the fields a task needs, and keep personal data out of AI steps where we can.',
        'On security, Make says it holds a SOC 2 Type II report, shared on request, and ISO 27001 certification, encrypts data at rest and in transit, and describes itself as GDPR compliant. We add the controls that sit with you: connections with only the access a scenario needs, shared or service accounts rather than personal logins, and data stores that hold IDs rather than copies of personal data. If your data has to stay on your own servers, a self-hosted [n8n](/platforms/n8n-automation-services) setup is usually the better fit.',
      ],
    },

    // ========== WHEN NOT MAKE ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the platform',
      tone: 'ink',
      heading: 'When Make Is the Right Tool, and When It Is Not',
      subheading:
        'We build on Make when it fits, and say so when another tool fits better. These are the usual reasons for each choice.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'Make',
          columns: [
            'Processes with branches, loops and data that needs reshaping, where a visual map of the whole flow helps, and EU hosting is wanted',
            'Large scenarios are hard for non-specialists to change. Frequent schedules and loops without aggregators use credits quickly',
          ],
        },
        {
          title: 'Zapier',
          columns: [
            'Simple to moderate logic between well-supported apps, and a team that wants to make small changes itself. See [Zapier automation services](/platforms/zapier-automation-services)',
            'Zapier bills by task, and heavy branching or looping is less natural to build',
          ],
        },
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, or data that must stay on servers you control. See [n8n automation services](/platforms/n8n-automation-services)',
            'Self-hosting means you run the server, updates and backups',
          ],
        },
        {
          title: 'Your CRM\'s own workflows',
          columns: [
            'The whole process lives in one system, such as [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) or [Airtable](/platforms/airtable-automation-services)',
            'Steps that reach other apps often need Make or another tool anyway. Avoid running the same rule in two places',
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
      heading: 'How We Build Make Scenarios: Six Phases, Each With a Gate',
      content: [
        'Every Make project follows the same published process as all our work. Two parts matter most on Make. We estimate credit use for each scenario before building it, so the running cost is known in advance. And we test with real records from your apps, including the largest orders and the oddest data, because that is where loops and mappings break.',
        'How long each phase takes depends on the number of scenarios and apps, whether custom API calls or code are needed, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of a Make automation project with the gate after each: discovery reviews the process, apps and any existing scenarios (gate: scope agreed); design maps routes, loops, data stores, error handlers and estimated credit use (gate: you approve the design); build creates the scenarios in your organization with clear names and folders (gate: runs on test data); testing uses real records, large orders, outages and bad data (gate: your team signs off); launch switches scenarios on one at a time with handlers and alerts set (gate: named owner); and monitoring reviews errors, incomplete executions and credit use.',
        1127
      ),
    },

    // ========== COMMON MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three Make Mistakes That Cost Credits and Data',
      content: [
        'Most Make problems we are asked to fix come from three habits. None of them is Make\'s fault, and all of them are easy to avoid at the start.',
      ],
      figure: fig(
        'failure-modes',
        'Three common Make mistakes: no error handlers, so one failed call stops the run and later bundles are never processed, avoided with a handler on every call that can fail and incomplete executions stored; loops without an aggregator, so every line item runs every later step and credit use multiplies, avoided by aggregating after the loop; and one giant scenario nobody can follow, avoided by splitting it into smaller scenarios with one job each.',
        910
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What Make Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one scenario can be four modules between two apps or sixty modules with routes, loops, custom API calls and AI. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. You pay your Make subscription and any AI usage directly, so there is no mark-up hidden in a licence.',
        'What moves the cost:',
        '• **Number of scenarios and modules.** Each app, route, loop and lookup adds build and test work.\n• **How the apps connect.** Apps with good Make modules are quicker than ones that need HTTP calls, custom apps or code.\n• **Data shape.** Nested arrays, many line items and messy source data take longer to map and test.\n• **State of the existing organization.** Untangling large scenarios takes longer than starting fresh, but is often the better choice.\n• **AI modules.** They add instructions, output checks, testing and token-based credit use.\n• **Ongoing support.** A one-off build costs less up front than a build plus monitoring and changes.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at what you run by hand and what is already in Make, tell you what is worth automating or fixing first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Our Make Experts',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the work your team does by hand and of any existing scenarios, with a plain answer on what to automate or fix first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'Make audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, documented',
            'Organizations that grew one scenario at a time, or that someone else built',
          ],
        },
        {
          title: 'New scenario build',
          columns: [
            'One process mapped, built, tested and switched on, with a credit estimate and documentation',
            'A first project, or a new process alongside existing scenarios',
          ],
        },
        {
          title: 'Ongoing Make support',
          columns: [
            'Monitoring of errors, incomplete executions and credit use, changes when your apps or process change, and new scenarios as needed',
            'Businesses that rely on Make but have no one in-house to look after it',
          ],
        },
        {
          title: 'Training and handover',
          columns: [
            'Walk-throughs of your scenarios and which parts are safe to change, so your team can make small edits',
            'Teams that want to own day-to-day changes themselves',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right Make Partner',
      content: [
        'We would rather say no early than build something you cannot rely on. We are probably not the right fit if:',
        '• **You need one simple scenario.** A trigger and one or two actions between well-known apps is quick to build yourself from Make\'s templates.\n• **Your data must stay on your own servers.** Make is a cloud service. A self-hosted [n8n](/platforms/n8n-automation-services) setup or code usually suits that better, and we will say so.\n• **You want a public Make app for your own software product.** Building and publishing an app for other Make users is a different kind of project from automating your own workflows.\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Build It Yourself, Hire a Freelancer, or Work With Clickmasters',
      subheading:
        'Three common routes to Make automation. Make also lists partners in its own directory; Clickmasters is not currently listed there.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'Lowest cash cost. Make Academy and templates help. Your team learns the tool',
            'Error handlers, aggregators and documentation are often skipped. Knowledge sits with one person',
          ],
        },
        {
          title: 'Hire a freelancer or a partner from a directory',
          columns: [
            'Quick to start for a single, well-defined scenario. Make\'s directory shows partner tiers',
            'Quality and scope vary. Process mapping, testing and support after handover may not be included',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Process mapping, build, testing, monitoring and documentation from one team. Platform-neutral. Built in your organization',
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
        '• **Other platforms:** [Zapier](/platforms/zapier-automation-services), [n8n](/platforms/n8n-automation-services), [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **Services:** [AI workflow automation services](/services/ai-workflow-automation), [business process automation services](/services/business-process-automation), [data and integration services](/services/data-and-integration), [AI process automation services](/services/ai-automation) and [AI agent development services](/services/ai-agent-development).\n• **Solutions by job:** [business process automation examples](/solutions/business-process-automation), [CRM automation](/solutions/crm-automation), [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation) and [reporting automation](/solutions/reporting-automation).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'Make Automation Services FAQs',
      items: [
        {
          title: 'What do Make automation services include?',
          description:
            'They cover the whole job rather than just the scenario: mapping the process, designing routes, loops and data stores, adding error handlers, building in your Make organization, testing with real records, estimating credit use and documenting how each scenario works. Good services also look after scenarios after launch, because apps change and scenarios that nobody watches fail quietly.',
        },
        {
          title: 'What does a Make expert do that I cannot do myself?',
          description:
            'For simple scenarios, probably nothing, and we will say so. An expert earns their fee on the harder parts: orders and records with many line items, data that needs reshaping between apps, custom API calls, error handlers that finish failed runs instead of dropping them, credit-efficient design, and cleaning up organizations that have grown messy.',
        },
        {
          title: 'Is Make the same as Integromat?',
          description:
            'Yes. Integromat was renamed Make in 2022, and older guides and job posts still use the old name. Scenarios, modules, routers and bundles work on the same ideas, although the editor, billing and AI features have changed a good deal since then. Billing moved from operations to credits in August 2025.',
        },
        {
          title: 'How does Make count credits?',
          description:
            'According to Make, most modules use one credit per run: a trigger uses one per run even with no new data, a search uses one however many results it returns, and an action uses one per bundle it processes. Routers, filters and error handlers use none. AI modules on Make\'s own AI provider are billed partly on tokens. Check Make\'s current pricing page.',
        },
        {
          title: 'How can we reduce our Make credit usage?',
          description:
            'Use instant webhooks instead of frequent scheduled checks, put filters before actions, and add an aggregator after loops so later steps run once per order rather than once per item. Avoid searches inside loops where a data store lookup will do, and choose AI models deliberately. An audit of the scenarios using the most credits usually shows where the waste is.',
        },
        {
          title: 'Can you fix scenarios someone else built?',
          description:
            'Yes. Much of our Make work is taking over existing organizations. We list every scenario, check history and incomplete executions, find the ones using the most credits, look for calls without error handlers and flag connections tied to people who have left. You get a written report first, and fixes are tested before they go live.',
        },
        {
          title: 'What happens when a Make scenario fails?',
          description:
            'In a well-built scenario, the failure is handled rather than lost. Each call that can fail has an error handler, and with incomplete executions switched on, a failed run is stored so it can be finished later. Make retries common temporary errors automatically. A named owner gets an alert with the details, and re-runs are designed not to create duplicates.',
        },
        {
          title: 'Can Make keep our data in the EU?',
          description:
            'Make lets you create an organization in an EU data zone, and the zone cannot be changed later, so it needs choosing at the start. Make says an EU zone does not guarantee that every AI request stays in the EU, because some AI features and your own AI provider may process elsewhere. We check each AI step against Make\'s current guidance before launch.',
        },
        {
          title: 'Do you add AI to Make scenarios?',
          description:
            'Where it helps. Make AI modules and AI Agents are useful for reading free text, such as sorting emails or pulling details from documents. They are not needed for moving values between apps or calculating totals, which ordinary modules do more cheaply and consistently. We check AI outputs before they are used and send uncertain cases to a person.',
        },
        {
          title: 'Should we use Make, Zapier or n8n?',
          description:
            'Make suits processes with branches, loops and data reshaping, and teams that like a visual map of the whole flow. Zapier suits simpler logic that your team wants to edit itself. n8n suits complex logic and data that must stay on your servers. Cost depends on how each one counts usage and on your volume. We recommend one per project.',
        },
        {
          title: 'How much do Make automation services cost?',
          description:
            'It depends on the number of scenarios and modules, how the apps connect, the shape of your data, the state of any existing organization, whether AI modules are needed and whether we look after the scenarios afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay Make directly.',
        },
        {
          title: 'Who owns the scenarios you build?',
          description:
            'You do. Scenarios are built in your Make organization, on your plan, with your app connections, and you receive the documentation. You can keep us on for monitoring and changes, hand day-to-day edits to your own team, or move the work to someone else later. Nothing depends on an account we control.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Scenarios You Rely On Most',
      subheading:
        'Book a free automation audit. We look at what your team does by hand and what is already running in Make, then tell you what to automate or fix first, what it should cost in credits, and whether Make is the right tool for it. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
