// content/Platforms/n8n-automation-service.ts
// Platform page: /platforms/n8n-automation-services (route app/platforms/[slug]/page.tsx, pillar template).
// Primary keyword: "n8n automation services", with "n8n experts", "n8n developers", "n8n consultant",
// "n8n agency" and "self-hosted n8n setup". The /solutions/*/with-n8n pages keep their job-specific terms
// (AI workflow, document and reporting automation with n8n); the platform comparison belongs to
// /blog/n8n-vs-zapier-vs-make. Link to them; do not target them. See seo-content/n8n-automation-seo/05.
// Source package: seo-content/n8n-automation-seo/. Diagrams: scripts/content-images/pages/n8n-automation.mjs
// Rules: no prices, durations, statistics about Clickmasters, client names, testimonials, case results,
// partner tiers or certifications. n8n facts are dated and sourced in file 06; n8n changes its plans,
// versions and security releases often, so re-check them before relying on them.
import { ServiceContent } from '../type';

const IMG = '/images/platforms/n8n-automation-services';

const fig = (file: string, alt: string, height: number, caption?: string) => ({
  src: `${IMG}/${file}-1920.webp`,
  srcSet: `${IMG}/${file}-960.webp 960w, ${IMG}/${file}-1920.webp 1920w, ${IMG}/${file}-2560.webp 2560w`,
  alt,
  width: 1920,
  height,
  caption,
});

export const n8nAutomationService: ServiceContent = {
  slug: 'n8n-automation-services',
  template: 'pillar',
  faqSchema: true,
  ogImage: `${IMG}/og.webp`,
  title: 'n8n Automation Services & n8n Developers | Clickmasters',
  metaDescription:
    'n8n automation services: n8n experts who build, secure and look after your workflows and AI agents, on n8n Cloud or a self-hosted setup you control.',
  keywords:
    'n8n automation services, n8n experts, n8n developers, n8n consultant, n8n automation agency, hire n8n developer, self-hosted n8n setup, n8n hosting, n8n AI agents, n8n audit',
  sections: [
    // ========== HERO ==========
    {
      type: 'hero',
      heading: 'n8n Automation Services: Workflows and AI Agents Built, Secured and Looked After by n8n Experts',
      subheading:
        'n8n gives you more control than most automation tools: code where you need it, AI agents with your own tools, pricing per workflow run rather than per step, and the option to run it on servers you control. That control comes with responsibilities that quick builds skip, from error workflows and credentials to hosting, licensing and security updates. Our n8n automation services cover the whole job: choosing between n8n Cloud and self-hosting, building workflows that fail safely, taking over instances that have grown messy, and keeping them patched and running after launch.',
      stats: [
        { label: 'BUILD', value: 'Workflows, AI agents, APIs, databases and code steps' },
        { label: 'HOST', value: 'n8n Cloud or a self-hosted setup you control' },
        { label: 'SECURE', value: 'Credentials, access, updates and security releases' },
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
      heading: 'Our n8n Automation Services at a Glance',
      content: [
        '• **What we do:** design, build, fix and look after n8n workflows and AI agents, and set up or take over the n8n instance they run on.\n• **Typical work:** workflows that reach databases and internal APIs, AI agents that read email and documents, record sync between systems, reporting pipelines, and moving workflows over from other tools.\n• **Where it runs:** on n8n Cloud, or self-hosted on servers or a cloud account you control. Either way it is your instance, your credentials and your workflows.\n• **How we keep it reliable and safe:** an error workflow on every production workflow, credentials stored and shared properly, public access limited to what needs it, and a schedule for updates and security releases.\n• **When we suggest something else:** if your apps, team or volume suit [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or plain code better, we say so in the [free automation audit](/free-automation-audit).',
      ],
    },

    // ========== WHAT AN N8N EXPERT DOES ==========
    {
      type: 'text',
      eyebrow: 'What we do',
      tone: 'paper',
      heading: 'What an n8n Expert Does That a Quick Workflow Does Not',
      content: [
        'An n8n workflow is a set of connected nodes. A trigger, such as a webhook, a form, an app event or a schedule, starts an execution. Each node then reads, transforms, routes or writes data, using ready-made nodes for common apps, the HTTP Request node for any API, and Code nodes for logic in JavaScript or Python. Because n8n is so flexible, it is easy to build something that works in the editor and causes trouble in production.',
        'An n8n consultant earns their fee on the parts a quick build skips:',
        '• **The process first.** We agree what should happen, including the exceptions, before opening the editor. A flexible tool will faithfully automate a badly designed process.\n• **Failure handling.** Every production workflow gets an error workflow that tells a named person what failed and why. Nodes that call other systems get retries for brief outages, and records are tracked by ID so a re-run does not create duplicates.\n• **Code where it helps, not everywhere.** Code nodes are powerful but harder for the next person to follow. We use built-in nodes where they do the job and keep code short and commented.\n• **Credentials and access.** Credentials live in n8n\'s encrypted store, are shared by role, and never sit in node fields or code. Each one has only the access the workflow needs.\n• **The instance, not just the workflow.** Hosting, backups, updates and security releases decide whether your automations are still safe a year from now. We plan for them from the start.',
        'If you want to understand workflow automation more broadly rather than hire help with n8n, start with [AI workflow automation](/solutions/ai-workflow-automation) or our [AI workflow automation services](/services/ai-workflow-automation). For specific jobs on n8n, see [AI workflow automation with n8n](/solutions/ai-workflow-automation/with-n8n), [document automation with n8n](/solutions/document-automation/with-n8n) and [reporting automation with n8n](/solutions/reporting-automation/with-n8n).',
      ],
      figure: fig(
        'workflow-anatomy',
        'Anatomy of a well-built n8n workflow: a webhook, form, app event or schedule starts one execution; IF and Switch nodes route each item; app nodes, HTTP calls and short Code steps do the work; an optional AI Agent reads text and calls only approved tools; records are written once and tracked by ID. Around the workflow: an error workflow alerts a named person, retries handle brief outages, credentials are stored encrypted and shared by role, Git-backed environments hold versions where the plan includes them, and each workflow has a named owner and documentation.',
        1269,
        'The parts of an n8n workflow we build. One execution per run, however many steps; every failure reaches a person.'
      ),
    },

    // ========== WHAT WE BUILD ==========
    {
      type: 'features',
      eyebrow: 'What we build',
      tone: 'secondary',
      heading: 'n8n Workflows We Build Most Often',
      subheading:
        'Starting points, not packages. Each one is scoped to your systems, data rules and process during discovery.',
      items: [
        {
          title: 'AI Agents With Your Own Tools',
          description:
            'Agents that read emails, tickets or documents and call only the tools you approve, such as a customer lookup or a draft reply, with a person approving anything that matters.',
          icon: 'Bot',
          link: '/solutions/ai-agents',
        },
        {
          title: 'Databases and Internal APIs',
          description:
            'Workflows that read from and write to your own databases and internal systems, including ones that never leave your network when n8n is self-hosted.',
          icon: 'Database',
          link: '/services/data-and-integration',
        },
        {
          title: 'Record Sync Between Systems',
          description:
            'Customers, orders, products or projects kept consistent between your CRM, ERP and other tools, with one system named as the source for each field.',
          icon: 'GitBranch',
          link: '/solutions/crm-automation',
        },
        {
          title: 'Document and Email Processing',
          description:
            'Attachments and messages read, sorted and turned into records, with AI used only for the free text that rules cannot handle and uncertain cases sent to a person.',
          icon: 'FileText',
          link: '/solutions/document-automation',
        },
        {
          title: 'Reporting Pipelines',
          description:
            'Data pulled from several systems on a schedule, cleaned and written to a database, sheet or dashboard, with a summary sent to the people who use it.',
          icon: 'BarChart3',
          link: '/solutions/reporting-automation',
        },
        {
          title: 'Moves From Other Tools',
          description:
            'Workflows rebuilt in n8n from Zapier, Make or scripts, when volume, data rules or the need for code make n8n the better fit, with both running side by side until the new one is proven.',
          icon: 'Layers',
          link: '/blog/n8n-vs-zapier-vs-make',
        },
      ],
    },

    // ========== CLOUD OR SELF-HOSTED ==========
    {
      type: 'grid',
      eyebrow: 'Cloud or self-hosted',
      tone: 'paper',
      heading: 'n8n Cloud or Self-Hosted: Which One Fits, and What You Take On',
      subheading:
        'The biggest decision in an n8n project is where it runs. Based on n8n\'s pricing and documentation pages, December 2026.',
      columns: ['Option', 'Choose it when', 'What you take on'],
      items: [
        {
          title: 'n8n Cloud',
          columns: [
            'You want n8n without running servers. n8n says its hosted plans store data in the EU, on Microsoft Azure servers in Frankfurt',
            'Plans limit monthly executions and how many run at once. Data that must stay inside your own network cannot reach a cloud instance without a secure connection',
          ],
        },
        {
          title: 'Self-hosted Community Edition',
          columns: [
            'Data must stay on servers you control, or workflows need to reach systems inside your network, and internal business use is enough',
            'The server, database, backups, updates and security releases are yours. Paid features such as SSO, Git-backed environments and log streaming are not included',
          ],
        },
        {
          title: 'Self-hosted Business or Enterprise',
          columns: [
            'You self-host and need SSO, Git-backed environments, or, on Enterprise, log streaming, external secret stores and high availability',
            'A paid licence metered by executions, as well as everything that comes with running your own servers',
          ],
        },
      ],
    },

    // ========== LICENCE ==========
    {
      type: 'text',
      eyebrow: 'Licence',
      tone: 'ink',
      heading: 'n8n\'s Sustainable Use License: What It Means for Your Business',
      content: [
        'n8n is not open source in the usual sense. Its free, self-hosted edition is published under n8n\'s own Sustainable Use License, which n8n describes as "fair-code": the source is available and you can self-host it, but there are limits on how you use it. This matters more than most buyers realise, because it decides whether the free edition is enough.',
        'According to n8n\'s licence and its licence FAQ:',
        '• **Allowed:** using n8n for your own internal business purposes, or for non-commercial or personal use. Paying a consultant or agency to build, support or advise on your workflows is also fine, which is how we work.\n• **Not allowed without a commercial agreement:** hosting n8n and charging others for access to it, offering a white-labelled version, or selling a product whose value comes mainly from n8n.\n• **Grey areas:** workflows built into a product that your customers use, or that act on your customers\' own accounts, need a closer look. n8n\'s licence FAQ gives examples, and n8n answers specific questions.',
        'For most businesses automating their own work, the free edition is allowed. In discovery we check how your workflows will be used, and if a case looks close to the line, we tell you to confirm with n8n before building rather than after. This is not legal advice; your own lawyer has the final word on any licence.',
      ],
    },

    // ========== SELF-HOSTING SETUP ==========
    {
      type: 'text',
      eyebrow: 'Self-hosting',
      tone: 'secondary',
      heading: 'Self-Hosting n8n: The Setup, and What You Take On',
      content: [
        'A single n8n instance with a small database is fine for testing and light use. Production workloads need more thought. n8n\'s hosting documentation describes queue mode for scaling: a main instance handles the editor, triggers and webhooks, Redis holds the queue of waiting executions, and separate workers run them. n8n\'s docs say SQLite is not supported in queue mode, so PostgreSQL holds workflows, credentials and execution data. They also warn that if Redis loses queued jobs, n8n does not rebuild them from the database but marks those executions as crashed.',
        'What we set up and document for a self-hosted instance:',
        '• **Access.** HTTPS through a reverse proxy, with the editor kept off the public internet where possible and only the webhooks and forms that need to be public exposed.\n• **The encryption key.** n8n encrypts stored credentials with a key. If it is lost, a restored or moved instance cannot read any of them, so it is set explicitly and stored safely.\n• **Backups and restores.** Database backups on a schedule, and a restore that has actually been tested.\n• **Execution data.** n8n\'s docs list pruning as on by default, keeping executions for 336 hours (14 days) or up to 10,000 executions. We set retention to match how long you need to investigate failures, and keep anything needed for audit in your own systems.\n• **Code isolation.** Since n8n 2.0, Code node executions run in separate task runners by default, and Code nodes cannot read environment variables unless that is switched back on. We keep those defaults.\n• **Monitoring.** Health checks, disk space and failed executions watched, with alerts to a named person.',
      ],
      figure: fig(
        'self-hosting-setup',
        'A self-hosted n8n setup in queue mode: a reverse proxy with HTTPS limits public access to the webhooks and forms that need it; the main instance runs the editor, triggers and webhooks and hands executions to the queue; Redis holds waiting executions; workers run them, with Code steps in isolated task runners; PostgreSQL stores workflows, credentials and execution data; and backups, the encryption key and prompt security updates remain the owner\'s job.',
        1335,
        'Based on n8n\'s hosting documentation, December 2026. Smaller setups can run a single instance with PostgreSQL.'
      ),
    },

    // ========== SECURITY AND UPDATES ==========
    {
      type: 'text',
      eyebrow: 'Security and updates',
      tone: 'paper',
      heading: 'Security Releases and Upgrades: The Part of Self-Hosting Most Teams Skip',
      content: [
        'A self-hosted n8n instance holds the credentials to many of your systems, so it is worth attacking, and it has to be kept up to date. 2026 made that plain. On 7 January 2026, n8n published a critical advisory (CVE-2026-21858) for a flaw that let an attacker reach files on the server through certain form-based workflows. It affected versions from 1.65.0 up to the fix in 1.121.0, and the advisory said there was no official workaround other than restricting public webhook and form endpoints until upgrading. Further critical and high-severity advisories followed during the year, several of them reachable by anyone with an account that can edit workflows.',
        'Versions matter too. n8n 3.0 became the default version on n8n Cloud, Docker Hub and GitHub on 1 December 2026. n8n says support for 1.x ends on 31 January 2027, and that 2.x will receive security and critical bug fixes until at least 1 December 2027. There is no direct upgrade from 1.x to 3.x; instances move to 2.x first, and each major version has breaking changes to check.',
        'How we handle it for instances we look after:',
        '• **Watch the advisories.** n8n publishes security advisories on GitHub. We check them, and apply security releases promptly rather than at the next convenient moment.\n• **Limit who can edit.** Many recent flaws needed an account that can edit workflows, so editor access goes only to people who need it, with SSO where your plan includes it.\n• **Limit what is public.** Webhooks and forms that must be public are the only parts exposed. The editor sits behind a VPN or access proxy where possible.\n• **Upgrade on a plan.** Major upgrades are tested on a copy of the instance first, with the breaking changes checked against your workflows.',
        'On n8n Cloud, n8n runs the servers and applies updates; its trust centre lists SOC 2 Type 2 and SOC 3 reports and GDPR documentation. Those reports cover n8n\'s own service. A self-hosted instance is covered by your controls, not theirs.',
      ],
    },

    // ========== EXECUTIONS AND COST OF RUNNING ==========
    {
      type: 'text',
      eyebrow: 'Executions and running cost',
      tone: 'ink',
      heading: 'How n8n Counts Executions, and What Running It Really Costs',
      content: [
        'n8n prices its plans by workflow executions. According to its pricing page, an execution is one run of a whole workflow, however many steps it has and however much data it processes. A two-step workflow and a long AI agent workflow each count as one execution per run. n8n\'s pricing FAQ says workflows keep running if you go over your quota, but overage charges may apply. Cloud plans also limit how many executions can run at the same time, which matters for busy webhooks and chat agents.',
        'That makes n8n good value for long, complex workflows, and changes what you design around:',
        '• **Count triggers, not steps.** Every time a trigger fires, it starts a new execution. A Schedule Trigger set to run every minute starts around 43,000 executions a month, even when there is nothing to do. Webhooks, or checks that match how often data really changes, keep the count down.\n• **Batch where it makes sense.** One execution that processes a day\'s records counts once; one execution per record counts many times. The right choice depends on how quickly each record needs handling.\n• **Sub-workflows and error workflows are runs too.** We include them in the estimate.\n• **Self-hosted Community Edition has no execution fee**, but it has costs: servers, a database, backups, monitoring and someone\'s time for updates. For low volumes, n8n Cloud is often cheaper overall.\n• **AI is billed separately.** AI Agent nodes call the model provider you connect, which bills you for usage directly.',
        'Before building, we give you an estimate of monthly executions for each workflow, and for self-hosted setups, a list of the running costs that sit outside n8n. For a wider comparison of how n8n, Zapier and Make charge, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).',
      ],
    },

    // ========== FEATURES WE USE ==========
    {
      type: 'grid',
      eyebrow: 'n8n features',
      tone: 'secondary',
      heading: 'The n8n Features We Use, and What to Watch For',
      subheading:
        'n8n offers far more than nodes for popular apps. These are the parts we use most, as documented in n8n\'s docs in December 2026.',
      columns: ['Feature', 'What it does', 'What to watch for'],
      items: [
        {
          title: 'HTTP Request node',
          columns: [
            'Calls any API that has no ready-made node, with credentials stored in n8n',
            'Each API\'s limits and errors need handling. n8n\'s docs note the node does not automatically wait for an API\'s Retry-After header, so rate limits need batching or Wait nodes',
          ],
        },
        {
          title: 'Code node',
          columns: [
            'JavaScript or Python for logic the built-in nodes cannot express',
            'Runs in isolated task runners since n8n 2.0. Python needs the external runner set up on self-hosted instances. Keep code short, commented and tested',
          ],
        },
        {
          title: 'AI Agent node',
          columns: [
            'An agent built from a chat model, memory and tools you connect, which decides which tool to call',
            'Give it only the tools a task needs, check its outputs, and keep a person approving actions that commit money or speak for you',
          ],
        },
        {
          title: 'MCP Client Tool and MCP Server Trigger',
          columns: [
            'Let an n8n agent use tools from other MCP servers, and let AI assistants call chosen n8n workflows as tools',
            'Expose only selected tools and require authentication. n8n\'s docs say queue-mode setups need all MCP traffic routed to one webhook replica',
          ],
        },
        {
          title: 'Error Trigger and error workflows',
          columns: [
            'A separate workflow that runs when a linked workflow fails and receives the details',
            'It must be published to work and cannot be tested by running it manually, so we test it with a deliberate failure',
          ],
        },
        {
          title: 'Retry on fail and error output',
          columns: [
            'Re-runs a failing node, or passes the error to the next node so the workflow can handle it',
            'n8n\'s docs limit retries to five tries, up to five seconds apart, which suits brief outages, not longer ones',
          ],
        },
        {
          title: 'Source control and environments',
          columns: [
            'Git-backed versions of workflows, with separate development and production instances',
            'Available on Business and Enterprise plans. Without it, we keep exported versions and a change log',
          ],
        },
      ],
    },

    // ========== WORKED EXAMPLE ==========
    {
      type: 'text',
      eyebrow: 'Worked example',
      tone: 'ink',
      heading: 'Example: A Self-Hosted AI Agent for a Manufacturer\'s Sales Inbox',
      content: [
        'Take a manufacturer whose sales inbox receives orders, quote requests, delivery questions and complaints from trade customers. Today, two people read every email, look the customer up in the ERP, and re-type orders. The ERP database sits on the company\'s own network, and the company does not want customer data copied to another cloud service. This is an illustration of how we would build it in n8n, not a client case.',
        '1. **Hosting:** n8n is self-hosted on a server inside the company\'s network, with PostgreSQL, backups and HTTPS. Only the email connection goes outside; the editor is reachable only from the office network.\n2. **Trigger:** each new email in the shared inbox starts one execution.\n3. **AI Agent:** it classifies the email as an order, quote request, delivery question, complaint or other, and extracts the customer reference and any order lines. Its only tools are a read-only customer lookup and a product lookup.\n4. **Check:** a Switch node routes by type. If the agent is unsure, or the customer or a product code cannot be found, the email goes to a person with the agent\'s notes.\n5. **Orders:** order lines are checked against the product list and written to the ERP as a draft order. Nothing is confirmed until a member of staff approves it.\n6. **Delivery questions:** the order status is looked up in the ERP, and a draft reply is prepared for a person to send.\n7. **Complaints:** these always go to a named person, with the customer\'s recent orders attached.\n8. **Failures:** an error workflow alerts the sales manager with the email and the failed step, and records written to the ERP are tracked by email ID so a re-run does not create a second draft order.',
        'Counting the way n8n does, each email is one execution, whether it takes five steps or twenty. At 3,000 emails a month, that is about 3,000 executions, plus the error workflow\'s runs and a nightly product-list refresh. On the self-hosted Community Edition there is no execution fee, so the running cost is the server, backups, the AI model provider\'s usage and the time to apply updates. Because staff act on every draft and the workflows serve the company\'s own sales team, this sits within internal business use; we would still check the details against n8n\'s licence FAQ in discovery.',
      ],
    },

    // ========== AUDIT AND TAKE OVER ==========
    {
      type: 'text',
      eyebrow: 'Fix and take over',
      tone: 'paper',
      heading: 'n8n Audits: Taking Over an Instance Someone Else Set Up',
      content: [
        'A good share of n8n work is not new building. It is taking over an instance that a developer set up and then left, or workflows that grew one node at a time until nobody could follow them. A self-hosted instance adds questions a cloud tool never raises: what version is it on, who can reach it, and could it be restored tomorrow?',
        'What we check in an existing n8n setup:',
        '• **Version and security.** The running version against n8n\'s published security advisories and supported versions, and whether the editor, webhooks and forms are open to the internet.\n• **Users and access.** Who has accounts, who can edit workflows, and whether people who have left still do.\n• **Credentials.** Credentials tied to personal accounts or former staff, keys with more access than needed, and secrets pasted into node fields or code.\n• **Hosting basics.** Database type, backups and whether a restore has ever been tested, where the encryption key is kept, disk space and execution data retention.\n• **Failures.** Recent failed executions, workflows with no error workflow, and errors that are silently swallowed.\n• **Structure and executions.** Very large workflows that should be split, near-duplicates, and triggers that run far more often than needed.',
        'You get a written report with what to fix first, starting with anything that is a security risk. Fixes go through the same testing as a new build, and we tell you before changing anything that is live.',
      ],
    },

    // ========== WHEN NOT N8N ==========
    {
      type: 'grid',
      eyebrow: 'Choosing the platform',
      tone: 'secondary',
      heading: 'When n8n Is the Right Tool, and When It Is Not',
      subheading:
        'We build on n8n when it fits, and say so when another tool fits better. These are the usual reasons for each choice.',
      columns: ['Option', 'Choose it when', 'Watch out for'],
      items: [
        {
          title: 'n8n',
          columns: [
            'Complex logic, code steps, AI agents with your own tools, high volumes of long workflows, or data that must stay on servers you control',
            'Self-hosting means you run the servers, updates and security releases. Workflows are harder for non-technical staff to change',
          ],
        },
        {
          title: 'Zapier',
          columns: [
            'Simple to moderate logic between well-supported apps, and a team that wants to make small changes itself. See [Zapier automation services](/platforms/zapier-automation-services)',
            'Zapier bills by task, so long, busy workflows cost more to run',
          ],
        },
        {
          title: 'Make',
          columns: [
            'Visual processes with branches, loops and data reshaping, run as a cloud service with a choice of US or EU data zone. See [Make automation services](/platforms/make-automation-services)',
            'Make bills by credit per module run, and it is cloud-only',
          ],
        },
        {
          title: 'Your CRM\'s own workflows',
          columns: [
            'The whole process lives in one system, such as [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) or [Airtable](/platforms/airtable-automation-services)',
            'Steps that reach other systems often need n8n or another tool anyway. Avoid running the same rule in two places',
          ],
        },
        {
          title: 'Custom code',
          columns: [
            'Very high volumes, strict performance needs, or logic that is really an application. See [custom AI development](/services/custom-ai-development)',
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
      heading: 'How We Build n8n Workflows: Six Phases, Each With a Gate',
      content: [
        'Every n8n project follows the same published process as all our work. Two parts matter most on n8n. We settle hosting, licence fit and security before building, because changing them later means moving the instance. And we test with real records, outages and bad data, plus deliberate failures to prove the error workflows reach a person.',
        'How long each phase takes depends on the number of workflows and systems, whether a self-hosted instance is needed, whether AI agents are involved, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.',
      ],
      figure: fig(
        'process-phases',
        'Six phases of an n8n automation project with the gate after each: discovery covers the process, apps, data rules and any existing n8n (gate: scope and hosting agreed); design maps nodes, AI steps, error workflows and estimated executions (gate: you approve the design); set-up and build create the cloud or self-hosted instance and the workflows (gate: runs on test data); testing uses real records, outages, bad data and AI edge cases (gate: your team signs off); launch publishes workflows one at a time with alerts (gate: named owner); and monitoring covers failures, executions, updates and security releases.',
        1127
      ),
    },

    // ========== COMMON MISTAKES ==========
    {
      type: 'text',
      eyebrow: 'Common mistakes',
      tone: 'ink',
      heading: 'Three n8n Mistakes That Put Data and Workflows at Risk',
      content: [
        'Most n8n problems we are asked to fix come from three habits. None of them is n8n\'s fault, and all of them are easy to avoid at the start.',
      ],
      figure: fig(
        'failure-modes',
        'Three common n8n mistakes: self-hosting with no one patching it, so the instance falls behind on security releases while exposed to the internet, avoided with a named owner, a patching schedule and limited public access; no error workflow, so failed executions go unnoticed, avoided with an error workflow that alerts a named person; and losing the encryption key, so a restored instance cannot decrypt stored credentials, avoided by setting the key explicitly, storing it safely and testing a restore.',
        944
      ),
    },

    // ========== COST ==========
    {
      type: 'text',
      eyebrow: 'Cost',
      tone: 'paper',
      heading: 'What n8n Automation Services Cost',
      content: [
        'We do not publish fixed prices, because one workflow can be five nodes between two apps or a self-hosted instance running dozens of workflows and AI agents. Every proposal ties the fee to concrete deliverables: the audit, the hosting set-up, the design, the build and any ongoing support. You pay n8n, your hosting provider and any AI provider directly, so there is no mark-up hidden in a licence.',
        'What moves the cost:',
        '• **Hosting.** Building on n8n Cloud is quicker than setting up, securing and documenting a self-hosted instance with queue mode and backups.\n• **Number of workflows and systems.** Each system, route and API adds build and test work.\n• **How the systems connect.** Apps with good n8n nodes are quicker than internal APIs, databases or code.\n• **AI agents.** They add tool design, instructions, output checks, testing and model usage costs.\n• **State of the existing instance.** Untangling an old, unpatched setup takes longer than starting fresh, but is often necessary.\n• **Ongoing support.** A one-off build costs less up front than a build plus monitoring, updates and changes.',
        'The simplest way to find out is the [free automation audit](/free-automation-audit). We look at what you run by hand and what is already in n8n, tell you what is worth automating or fixing first, and send a scoped proposal if there is a fit.',
      ],
    },

    // ========== WAYS TO WORK ==========
    {
      type: 'grid',
      eyebrow: 'Ways to work',
      tone: 'secondary',
      heading: 'Ways to Work With Our n8n Experts',
      subheading: 'Every engagement starts with the free audit. Scope and terms are agreed per project.',
      columns: ['Engagement', 'What you get', 'Best for'],
      items: [
        {
          title: 'Free automation audit',
          columns: [
            'A review of the work your team does by hand and of any existing n8n setup, with a plain answer on what to automate or fix first',
            'Teams that want an outside view before spending anything',
          ],
        },
        {
          title: 'n8n audit and clean-up',
          columns: [
            'The full audit described above, a written report and the agreed fixes, starting with security',
            'Instances set up by someone who has moved on, or that have not been updated in a while',
          ],
        },
        {
          title: 'Self-hosted set-up',
          columns: [
            'An n8n instance on your servers or cloud account, with HTTPS, PostgreSQL, backups, monitoring and documentation',
            'Businesses whose data or systems need n8n inside their own network',
          ],
        },
        {
          title: 'New workflow build',
          columns: [
            'One process mapped, built, tested and published, with an executions estimate and documentation',
            'A first project, or a new process alongside existing workflows',
          ],
        },
        {
          title: 'Ongoing n8n support',
          columns: [
            'Monitoring of failures, updates and security releases, changes when your systems change, and new workflows as needed',
            'Businesses that rely on n8n but have no one in-house to look after it',
          ],
        },
      ],
    },

    // ========== NOT A FIT ==========
    {
      type: 'text',
      eyebrow: 'Not a fit',
      tone: 'paper',
      heading: 'When We Are Not the Right n8n Partner',
      content: [
        'We would rather say no early than build something you cannot rely on. We are probably not the right fit if:',
        '• **You need one simple workflow between popular apps.** n8n\'s templates or a tool like Zapier will get you there faster.\n• **You want to self-host but nobody will own the server.** An unpatched instance holding your credentials is a risk. If no one will look after it, we will recommend n8n Cloud or ongoing support instead.\n• **You want to resell n8n or build a product on it.** Hosting n8n for paying customers or embedding it in a product you sell needs a commercial agreement with n8n, and is a different kind of project from automating your own work.\n• **You want messages sent to people who have not agreed to receive them.** We will not build that.',
      ],
    },

    // ========== OPTIONS ==========
    {
      type: 'grid',
      eyebrow: 'Your options',
      tone: 'ink',
      heading: 'Build It Yourself, Hire a Freelancer, or Work With Clickmasters',
      subheading:
        'Three common routes to n8n automation. n8n also lists expert partners on its own website.',
      columns: ['Route', 'Strengths', 'Trade-offs'],
      items: [
        {
          title: 'Build it yourself',
          columns: [
            'Lowest cash cost. n8n\'s docs, courses and templates help. Your team learns the tool',
            'Hosting, security releases, error workflows and documentation are often skipped. Knowledge sits with one person',
          ],
        },
        {
          title: 'Hire a freelancer or an expert from a directory',
          columns: [
            'Quick to start for a single, well-defined workflow',
            'Quality and scope vary. Hosting, updates, testing and support after handover may not be included',
          ],
        },
        {
          title: 'Work with Clickmasters',
          columns: [
            'Process mapping, hosting, build, testing, security and documentation from one team. Platform-neutral. Built in your instance',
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
        '• **Other platforms:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) and [Airtable](/platforms/airtable-automation-services).\n• **n8n by job:** [AI workflow automation with n8n](/solutions/ai-workflow-automation/with-n8n), [document automation with n8n](/solutions/document-automation/with-n8n) and [reporting automation with n8n](/solutions/reporting-automation/with-n8n).\n• **Services:** [AI workflow automation services](/services/ai-workflow-automation), [AI agent development](/services/ai-agent-development), [data and integration services](/services/data-and-integration) and [custom AI development](/services/custom-ai-development).\n• **Solutions:** [AI agents](/solutions/ai-agents), [business process automation examples](/solutions/business-process-automation) and [CRM automation](/solutions/crm-automation).\n• **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation) and [workflow automation ROI](/blog/workflow-automation-roi).',
      ],
    },

    // ========== FAQ ==========
    {
      type: 'faq',
      heading: 'n8n Automation Services FAQs',
      items: [
        {
          title: 'What do n8n automation services include?',
          description:
            'They cover the whole job rather than just the workflow: choosing between n8n Cloud and self-hosting, mapping the process, designing nodes, AI steps and error workflows, building in your instance, testing with real records, estimating executions and documenting how each workflow works. Good services also look after the instance after launch, because updates, security releases and changing apps all need attention.',
        },
        {
          title: 'What does an n8n developer do that I cannot do myself?',
          description:
            'For simple workflows, probably nothing, and we will say so. An n8n developer earns their fee on the harder parts: internal APIs and databases, code steps, AI agents with carefully limited tools, error workflows that reach a person, a self-hosted setup that is secure and recoverable, and taking over instances that nobody has looked after for a while.',
        },
        {
          title: 'Should we use n8n Cloud or self-host n8n?',
          description:
            'Choose n8n Cloud if you want n8n without running servers; n8n says its hosted plans store data on servers in Frankfurt. Self-host if data must stay on servers you control or workflows need to reach systems inside your network, and only if someone will own the server, backups and security releases. For low volumes, the cloud is often cheaper overall.',
        },
        {
          title: 'Is self-hosted n8n free?',
          description:
            'The Community Edition is free to self-host under n8n\'s Sustainable Use License, which allows use for your own internal business purposes. You still pay for servers, a database, backups and the time to keep it updated. Features such as SSO, Git-backed environments and log streaming need a paid Business or Enterprise licence.',
        },
        {
          title: 'Can we use the free n8n edition for client work or a product?',
          description:
            'Paying a consultant to build workflows for your own business is fine. Hosting n8n and charging others to use it, white-labelling it, or selling a product whose value comes mainly from n8n needs a commercial agreement. Cases in between, such as workflows inside a product your customers use, need checking against n8n\'s licence FAQ or with n8n directly.',
        },
        {
          title: 'How does n8n count executions?',
          description:
            'According to n8n, an execution is one run of a whole workflow, however many steps it has and however much data it processes. Every time a trigger fires it starts a new execution, so a schedule set to run every minute adds tens of thousands of executions a month. Sub-workflows and error workflows run as executions too. Check n8n\'s current pricing page for plan limits.',
        },
        {
          title: 'How do you keep a self-hosted n8n instance secure?',
          description:
            'We watch n8n\'s published security advisories and apply security releases promptly, limit who can edit workflows, expose only the webhooks and forms that must be public, keep the editor behind a VPN or access proxy where possible, store the encryption key safely, and test backups. Several serious n8n flaws disclosed in 2026 made this routine work essential.',
        },
        {
          title: 'Can you fix or take over an n8n setup someone else built?',
          description:
            'Yes. We check the version against n8n\'s security advisories, review users, credentials and public access, confirm backups and the encryption key, look at failed executions and workflows without error handling, and find triggers that run far more often than needed. You get a written report first, starting with security risks, and fixes are tested before they go live.',
        },
        {
          title: 'Do you build AI agents in n8n?',
          description:
            'Yes, where they help. The AI Agent node combines a chat model, memory and the tools you connect, so it suits reading emails, tickets and documents and deciding what to look up. We give agents only the tools a task needs, check their outputs, and keep a person approving anything that commits money or speaks for your business.',
        },
        {
          title: 'Do we need to upgrade to n8n 3.0?',
          description:
            'n8n 3.0 became the default version on 1 December 2026. n8n says support for 1.x ends on 31 January 2027, and that 2.x will receive security and critical bug fixes until at least 1 December 2027. There is no direct upgrade from 1.x to 3.x, so older instances move to 2.x first. Test each major upgrade on a copy before switching.',
        },
        {
          title: 'How much do n8n automation services cost?',
          description:
            'It depends on whether n8n is cloud or self-hosted, the number of workflows and systems, how the systems connect, whether AI agents are involved, the state of any existing instance and whether we look after it afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay n8n and any hosting directly.',
        },
        {
          title: 'Who owns the workflows and the instance?',
          description:
            'You do. Workflows are built in your n8n instance, on your plan or your servers, with your credentials, and you receive the documentation and any server access details. You can keep us on for monitoring and updates, hand day-to-day changes to your own team, or move the work to someone else later. Nothing depends on an account we control.',
        },
      ],
    },

    // ========== CLOSING CTA ==========
    {
      type: 'cta',
      heading: 'Start With the Workflows You Rely On Most',
      subheading:
        'Book a free automation audit. We look at what your team does by hand and what is already running in n8n, then tell you what to automate or fix first, whether n8n Cloud or self-hosting suits you, and whether n8n is the right tool at all. There is no obligation to go further.',
      cta: {
        text: 'Book a Free Automation Audit',
        link: '/free-automation-audit',
        primary: true,
      },
    },
  ],
};
