# 11 · Page content: /platforms/n8n-automation-services

Generated from `content/Platforms/n8n-automation-service.ts`. Do not edit by hand.

**Title:** n8n Automation Services & n8n Developers | Clickmasters  
**Meta:** n8n automation services: n8n experts who build, secure and look after your workflows and AI agents, on n8n Cloud or a self-hosted setup you control.

# n8n Automation Services: Workflows and AI Agents Built, Secured and Looked After by n8n Experts

n8n gives you more control than most automation tools: code where you need it, AI agents with your own tools, pricing per workflow run rather than per step, and the option to run it on servers you control. That control comes with responsibilities that quick builds skip, from error workflows and credentials to hosting, licensing and security updates. Our n8n automation services cover the whole job: choosing between n8n Cloud and self-hosting, building workflows that fail safely, taking over instances that have grown messy, and keeping them patched and running after launch.

- **BUILD:** Workflows, AI agents, APIs, databases and code steps
- **HOST:** n8n Cloud or a self-hosted setup you control
- **SECURE:** Credentials, access, updates and security releases
- **START:** Free audit before anything is built

## Our n8n Automation Services at a Glance

- **What we do:** design, build, fix and look after n8n workflows and AI agents, and set up or take over the n8n instance they run on.
- **Typical work:** workflows that reach databases and internal APIs, AI agents that read email and documents, record sync between systems, reporting pipelines, and moving workflows over from other tools.
- **Where it runs:** on n8n Cloud, or self-hosted on servers or a cloud account you control. Either way it is your instance, your credentials and your workflows.
- **How we keep it reliable and safe:** an error workflow on every production workflow, credentials stored and shared properly, public access limited to what needs it, and a schedule for updates and security releases.
- **When we suggest something else:** if your apps, team or volume suit [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services) or plain code better, we say so in the [free automation audit](/free-automation-audit).


## What an n8n Expert Does That a Quick Workflow Does Not

An n8n workflow is a set of connected nodes. A trigger, such as a webhook, a form, an app event or a schedule, starts an execution. Each node then reads, transforms, routes or writes data, using ready-made nodes for common apps, the HTTP Request node for any API, and Code nodes for logic in JavaScript or Python. Because n8n is so flexible, it is easy to build something that works in the editor and causes trouble in production.

An n8n consultant earns their fee on the parts a quick build skips:

- **The process first.** We agree what should happen, including the exceptions, before opening the editor. A flexible tool will faithfully automate a badly designed process.
- **Failure handling.** Every production workflow gets an error workflow that tells a named person what failed and why. Nodes that call other systems get retries for brief outages, and records are tracked by ID so a re-run does not create duplicates.
- **Code where it helps, not everywhere.** Code nodes are powerful but harder for the next person to follow. We use built-in nodes where they do the job and keep code short and commented.
- **Credentials and access.** Credentials live in n8n's encrypted store, are shared by role, and never sit in node fields or code. Each one has only the access the workflow needs.
- **The instance, not just the workflow.** Hosting, backups, updates and security releases decide whether your automations are still safe a year from now. We plan for them from the start.

If you want to understand workflow automation more broadly rather than hire help with n8n, start with [AI workflow automation](/solutions/ai-workflow-automation) or our [AI workflow automation services](/services/ai-workflow-automation). For specific jobs on n8n, see [AI workflow automation with n8n](/solutions/ai-workflow-automation/with-n8n), [document automation with n8n](/solutions/document-automation/with-n8n) and [reporting automation with n8n](/solutions/reporting-automation/with-n8n).


![Anatomy of a well-built n8n workflow: a webhook, form, app event or schedule starts one execution; IF and Switch nodes route each item; app nodes, HTTP calls and short Code steps do the work; an optional AI Agent reads text and calls only approved tools; records are written once and tracked by ID. Around the workflow: an error workflow alerts a named person, retries handle brief outages, credentials are stored encrypted and shared by role, Git-backed environments hold versions where the plan includes them, and each workflow has a named owner and documentation.](/images/platforms/n8n-automation-services/workflow-anatomy-1920.webp)

## n8n Workflows We Build Most Often

Starting points, not packages. Each one is scoped to your systems, data rules and process during discovery.

- **AI Agents With Your Own Tools** (/solutions/ai-agents): Agents that read emails, tickets or documents and call only the tools you approve, such as a customer lookup or a draft reply, with a person approving anything that matters.
- **Databases and Internal APIs** (/services/data-and-integration): Workflows that read from and write to your own databases and internal systems, including ones that never leave your network when n8n is self-hosted.
- **Record Sync Between Systems** (/solutions/crm-automation): Customers, orders, products or projects kept consistent between your CRM, ERP and other tools, with one system named as the source for each field.
- **Document and Email Processing** (/solutions/document-automation): Attachments and messages read, sorted and turned into records, with AI used only for the free text that rules cannot handle and uncertain cases sent to a person.
- **Reporting Pipelines** (/solutions/reporting-automation): Data pulled from several systems on a schedule, cleaned and written to a database, sheet or dashboard, with a summary sent to the people who use it.
- **Moves From Other Tools** (/blog/n8n-vs-zapier-vs-make): Workflows rebuilt in n8n from Zapier, Make or scripts, when volume, data rules or the need for code make n8n the better fit, with both running side by side until the new one is proven.

## n8n Cloud or Self-Hosted: Which One Fits, and What You Take On

The biggest decision in an n8n project is where it runs. Based on n8n's pricing and documentation pages, December 2026.

| Option | Choose it when | What you take on |
|---|---|---|
| n8n Cloud | You want n8n without running servers. n8n says its hosted plans store data in the EU, on Microsoft Azure servers in Frankfurt | Plans limit monthly executions and how many run at once. Data that must stay inside your own network cannot reach a cloud instance without a secure connection |
| Self-hosted Community Edition | Data must stay on servers you control, or workflows need to reach systems inside your network, and internal business use is enough | The server, database, backups, updates and security releases are yours. Paid features such as SSO, Git-backed environments and log streaming are not included |
| Self-hosted Business or Enterprise | You self-host and need SSO, Git-backed environments, or, on Enterprise, log streaming, external secret stores and high availability | A paid licence metered by executions, as well as everything that comes with running your own servers |

## n8n's Sustainable Use License: What It Means for Your Business

n8n is not open source in the usual sense. Its free, self-hosted edition is published under n8n's own Sustainable Use License, which n8n describes as "fair-code": the source is available and you can self-host it, but there are limits on how you use it. This matters more than most buyers realise, because it decides whether the free edition is enough.

According to n8n's licence and its licence FAQ:

- **Allowed:** using n8n for your own internal business purposes, or for non-commercial or personal use. Paying a consultant or agency to build, support or advise on your workflows is also fine, which is how we work.
- **Not allowed without a commercial agreement:** hosting n8n and charging others for access to it, offering a white-labelled version, or selling a product whose value comes mainly from n8n.
- **Grey areas:** workflows built into a product that your customers use, or that act on your customers' own accounts, need a closer look. n8n's licence FAQ gives examples, and n8n answers specific questions.

For most businesses automating their own work, the free edition is allowed. In discovery we check how your workflows will be used, and if a case looks close to the line, we tell you to confirm with n8n before building rather than after. This is not legal advice; your own lawyer has the final word on any licence.


## Self-Hosting n8n: The Setup, and What You Take On

A single n8n instance with a small database is fine for testing and light use. Production workloads need more thought. n8n's hosting documentation describes queue mode for scaling: a main instance handles the editor, triggers and webhooks, Redis holds the queue of waiting executions, and separate workers run them. n8n's docs say SQLite is not supported in queue mode, so PostgreSQL holds workflows, credentials and execution data. They also warn that if Redis loses queued jobs, n8n does not rebuild them from the database but marks those executions as crashed.

What we set up and document for a self-hosted instance:

- **Access.** HTTPS through a reverse proxy, with the editor kept off the public internet where possible and only the webhooks and forms that need to be public exposed.
- **The encryption key.** n8n encrypts stored credentials with a key. If it is lost, a restored or moved instance cannot read any of them, so it is set explicitly and stored safely.
- **Backups and restores.** Database backups on a schedule, and a restore that has actually been tested.
- **Execution data.** n8n's docs list pruning as on by default, keeping executions for 336 hours (14 days) or up to 10,000 executions. We set retention to match how long you need to investigate failures, and keep anything needed for audit in your own systems.
- **Code isolation.** Since n8n 2.0, Code node executions run in separate task runners by default, and Code nodes cannot read environment variables unless that is switched back on. We keep those defaults.
- **Monitoring.** Health checks, disk space and failed executions watched, with alerts to a named person.


![A self-hosted n8n setup in queue mode: a reverse proxy with HTTPS limits public access to the webhooks and forms that need it; the main instance runs the editor, triggers and webhooks and hands executions to the queue; Redis holds waiting executions; workers run them, with Code steps in isolated task runners; PostgreSQL stores workflows, credentials and execution data; and backups, the encryption key and prompt security updates remain the owner's job.](/images/platforms/n8n-automation-services/self-hosting-setup-1920.webp)

## Security Releases and Upgrades: The Part of Self-Hosting Most Teams Skip

A self-hosted n8n instance holds the credentials to many of your systems, so it is worth attacking, and it has to be kept up to date. 2026 made that plain. On 7 January 2026, n8n published a critical advisory (CVE-2026-21858) for a flaw that let an attacker reach files on the server through certain form-based workflows. It affected versions from 1.65.0 up to the fix in 1.121.0, and the advisory said there was no official workaround other than restricting public webhook and form endpoints until upgrading. Further critical and high-severity advisories followed during the year, several of them reachable by anyone with an account that can edit workflows.

Versions matter too. n8n 3.0 became the default version on n8n Cloud, Docker Hub and GitHub on 1 December 2026. n8n says support for 1.x ends on 31 January 2027, and that 2.x will receive security and critical bug fixes until at least 1 December 2027. There is no direct upgrade from 1.x to 3.x; instances move to 2.x first, and each major version has breaking changes to check.

How we handle it for instances we look after:

- **Watch the advisories.** n8n publishes security advisories on GitHub. We check them, and apply security releases promptly rather than at the next convenient moment.
- **Limit who can edit.** Many recent flaws needed an account that can edit workflows, so editor access goes only to people who need it, with SSO where your plan includes it.
- **Limit what is public.** Webhooks and forms that must be public are the only parts exposed. The editor sits behind a VPN or access proxy where possible.
- **Upgrade on a plan.** Major upgrades are tested on a copy of the instance first, with the breaking changes checked against your workflows.

On n8n Cloud, n8n runs the servers and applies updates; its trust centre lists SOC 2 Type 2 and SOC 3 reports and GDPR documentation. Those reports cover n8n's own service. A self-hosted instance is covered by your controls, not theirs.


## How n8n Counts Executions, and What Running It Really Costs

n8n prices its plans by workflow executions. According to its pricing page, an execution is one run of a whole workflow, however many steps it has and however much data it processes. A two-step workflow and a long AI agent workflow each count as one execution per run. n8n's pricing FAQ says workflows keep running if you go over your quota, but overage charges may apply. Cloud plans also limit how many executions can run at the same time, which matters for busy webhooks and chat agents.

That makes n8n good value for long, complex workflows, and changes what you design around:

- **Count triggers, not steps.** Every time a trigger fires, it starts a new execution. A Schedule Trigger set to run every minute starts around 43,000 executions a month, even when there is nothing to do. Webhooks, or checks that match how often data really changes, keep the count down.
- **Batch where it makes sense.** One execution that processes a day's records counts once; one execution per record counts many times. The right choice depends on how quickly each record needs handling.
- **Sub-workflows and error workflows are runs too.** We include them in the estimate.
- **Self-hosted Community Edition has no execution fee**, but it has costs: servers, a database, backups, monitoring and someone's time for updates. For low volumes, n8n Cloud is often cheaper overall.
- **AI is billed separately.** AI Agent nodes call the model provider you connect, which bills you for usage directly.

Before building, we give you an estimate of monthly executions for each workflow, and for self-hosted setups, a list of the running costs that sit outside n8n. For a wider comparison of how n8n, Zapier and Make charge, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make).


## The n8n Features We Use, and What to Watch For

n8n offers far more than nodes for popular apps. These are the parts we use most, as documented in n8n's docs in December 2026.

| Feature | What it does | What to watch for |
|---|---|---|
| HTTP Request node | Calls any API that has no ready-made node, with credentials stored in n8n | Each API's limits and errors need handling. n8n's docs note the node does not automatically wait for an API's Retry-After header, so rate limits need batching or Wait nodes |
| Code node | JavaScript or Python for logic the built-in nodes cannot express | Runs in isolated task runners since n8n 2.0. Python needs the external runner set up on self-hosted instances. Keep code short, commented and tested |
| AI Agent node | An agent built from a chat model, memory and tools you connect, which decides which tool to call | Give it only the tools a task needs, check its outputs, and keep a person approving actions that commit money or speak for you |
| MCP Client Tool and MCP Server Trigger | Let an n8n agent use tools from other MCP servers, and let AI assistants call chosen n8n workflows as tools | Expose only selected tools and require authentication. n8n's docs say queue-mode setups need all MCP traffic routed to one webhook replica |
| Error Trigger and error workflows | A separate workflow that runs when a linked workflow fails and receives the details | It must be published to work and cannot be tested by running it manually, so we test it with a deliberate failure |
| Retry on fail and error output | Re-runs a failing node, or passes the error to the next node so the workflow can handle it | n8n's docs limit retries to five tries, up to five seconds apart, which suits brief outages, not longer ones |
| Source control and environments | Git-backed versions of workflows, with separate development and production instances | Available on Business and Enterprise plans. Without it, we keep exported versions and a change log |

## Example: A Self-Hosted AI Agent for a Manufacturer's Sales Inbox

Take a manufacturer whose sales inbox receives orders, quote requests, delivery questions and complaints from trade customers. Today, two people read every email, look the customer up in the ERP, and re-type orders. The ERP database sits on the company's own network, and the company does not want customer data copied to another cloud service. This is an illustration of how we would build it in n8n, not a client case.

1. **Hosting:** n8n is self-hosted on a server inside the company's network, with PostgreSQL, backups and HTTPS. Only the email connection goes outside; the editor is reachable only from the office network.
2. **Trigger:** each new email in the shared inbox starts one execution.
3. **AI Agent:** it classifies the email as an order, quote request, delivery question, complaint or other, and extracts the customer reference and any order lines. Its only tools are a read-only customer lookup and a product lookup.
4. **Check:** a Switch node routes by type. If the agent is unsure, or the customer or a product code cannot be found, the email goes to a person with the agent's notes.
5. **Orders:** order lines are checked against the product list and written to the ERP as a draft order. Nothing is confirmed until a member of staff approves it.
6. **Delivery questions:** the order status is looked up in the ERP, and a draft reply is prepared for a person to send.
7. **Complaints:** these always go to a named person, with the customer's recent orders attached.
8. **Failures:** an error workflow alerts the sales manager with the email and the failed step, and records written to the ERP are tracked by email ID so a re-run does not create a second draft order.

Counting the way n8n does, each email is one execution, whether it takes five steps or twenty. At 3,000 emails a month, that is about 3,000 executions, plus the error workflow's runs and a nightly product-list refresh. On the self-hosted Community Edition there is no execution fee, so the running cost is the server, backups, the AI model provider's usage and the time to apply updates. Because staff act on every draft and the workflows serve the company's own sales team, this sits within internal business use; we would still check the details against n8n's licence FAQ in discovery.


## n8n Audits: Taking Over an Instance Someone Else Set Up

A good share of n8n work is not new building. It is taking over an instance that a developer set up and then left, or workflows that grew one node at a time until nobody could follow them. A self-hosted instance adds questions a cloud tool never raises: what version is it on, who can reach it, and could it be restored tomorrow?

What we check in an existing n8n setup:

- **Version and security.** The running version against n8n's published security advisories and supported versions, and whether the editor, webhooks and forms are open to the internet.
- **Users and access.** Who has accounts, who can edit workflows, and whether people who have left still do.
- **Credentials.** Credentials tied to personal accounts or former staff, keys with more access than needed, and secrets pasted into node fields or code.
- **Hosting basics.** Database type, backups and whether a restore has ever been tested, where the encryption key is kept, disk space and execution data retention.
- **Failures.** Recent failed executions, workflows with no error workflow, and errors that are silently swallowed.
- **Structure and executions.** Very large workflows that should be split, near-duplicates, and triggers that run far more often than needed.

You get a written report with what to fix first, starting with anything that is a security risk. Fixes go through the same testing as a new build, and we tell you before changing anything that is live.


## When n8n Is the Right Tool, and When It Is Not

We build on n8n when it fits, and say so when another tool fits better. These are the usual reasons for each choice.

| Option | Choose it when | Watch out for |
|---|---|---|
| n8n | Complex logic, code steps, AI agents with your own tools, high volumes of long workflows, or data that must stay on servers you control | Self-hosting means you run the servers, updates and security releases. Workflows are harder for non-technical staff to change |
| Zapier | Simple to moderate logic between well-supported apps, and a team that wants to make small changes itself. See [Zapier automation services](/platforms/zapier-automation-services) | Zapier bills by task, so long, busy workflows cost more to run |
| Make | Visual processes with branches, loops and data reshaping, run as a cloud service with a choice of US or EU data zone. See [Make automation services](/platforms/make-automation-services) | Make bills by credit per module run, and it is cloud-only |
| Your CRM's own workflows | The whole process lives in one system, such as [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) or [Airtable](/platforms/airtable-automation-services) | Steps that reach other systems often need n8n or another tool anyway. Avoid running the same rule in two places |
| Custom code | Very high volumes, strict performance needs, or logic that is really an application. See [custom AI development](/services/custom-ai-development) | Costs more to change and needs developers to maintain |

## How We Build n8n Workflows: Six Phases, Each With a Gate

Every n8n project follows the same published process as all our work. Two parts matter most on n8n. We settle hosting, licence fit and security before building, because changing them later means moving the instance. And we test with real records, outages and bad data, plus deliberate failures to prove the error workflows reach a person.

How long each phase takes depends on the number of workflows and systems, whether a self-hosted instance is needed, whether AI agents are involved, and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.


![Six phases of an n8n automation project with the gate after each: discovery covers the process, apps, data rules and any existing n8n (gate: scope and hosting agreed); design maps nodes, AI steps, error workflows and estimated executions (gate: you approve the design); set-up and build create the cloud or self-hosted instance and the workflows (gate: runs on test data); testing uses real records, outages, bad data and AI edge cases (gate: your team signs off); launch publishes workflows one at a time with alerts (gate: named owner); and monitoring covers failures, executions, updates and security releases.](/images/platforms/n8n-automation-services/process-phases-1920.webp)

## Three n8n Mistakes That Put Data and Workflows at Risk

Most n8n problems we are asked to fix come from three habits. None of them is n8n's fault, and all of them are easy to avoid at the start.


![Three common n8n mistakes: self-hosting with no one patching it, so the instance falls behind on security releases while exposed to the internet, avoided with a named owner, a patching schedule and limited public access; no error workflow, so failed executions go unnoticed, avoided with an error workflow that alerts a named person; and losing the encryption key, so a restored instance cannot decrypt stored credentials, avoided by setting the key explicitly, storing it safely and testing a restore.](/images/platforms/n8n-automation-services/failure-modes-1920.webp)

## What n8n Automation Services Cost

We do not publish fixed prices, because one workflow can be five nodes between two apps or a self-hosted instance running dozens of workflows and AI agents. Every proposal ties the fee to concrete deliverables: the audit, the hosting set-up, the design, the build and any ongoing support. You pay n8n, your hosting provider and any AI provider directly, so there is no mark-up hidden in a licence.

What moves the cost:

- **Hosting.** Building on n8n Cloud is quicker than setting up, securing and documenting a self-hosted instance with queue mode and backups.
- **Number of workflows and systems.** Each system, route and API adds build and test work.
- **How the systems connect.** Apps with good n8n nodes are quicker than internal APIs, databases or code.
- **AI agents.** They add tool design, instructions, output checks, testing and model usage costs.
- **State of the existing instance.** Untangling an old, unpatched setup takes longer than starting fresh, but is often necessary.
- **Ongoing support.** A one-off build costs less up front than a build plus monitoring, updates and changes.

The simplest way to find out is the [free automation audit](/free-automation-audit). We look at what you run by hand and what is already in n8n, tell you what is worth automating or fixing first, and send a scoped proposal if there is a fit.


## Ways to Work With Our n8n Experts

Every engagement starts with the free audit. Scope and terms are agreed per project.

| Engagement | What you get | Best for |
|---|---|---|
| Free automation audit | A review of the work your team does by hand and of any existing n8n setup, with a plain answer on what to automate or fix first | Teams that want an outside view before spending anything |
| n8n audit and clean-up | The full audit described above, a written report and the agreed fixes, starting with security | Instances set up by someone who has moved on, or that have not been updated in a while |
| Self-hosted set-up | An n8n instance on your servers or cloud account, with HTTPS, PostgreSQL, backups, monitoring and documentation | Businesses whose data or systems need n8n inside their own network |
| New workflow build | One process mapped, built, tested and published, with an executions estimate and documentation | A first project, or a new process alongside existing workflows |
| Ongoing n8n support | Monitoring of failures, updates and security releases, changes when your systems change, and new workflows as needed | Businesses that rely on n8n but have no one in-house to look after it |

## When We Are Not the Right n8n Partner

We would rather say no early than build something you cannot rely on. We are probably not the right fit if:

- **You need one simple workflow between popular apps.** n8n's templates or a tool like Zapier will get you there faster.
- **You want to self-host but nobody will own the server.** An unpatched instance holding your credentials is a risk. If no one will look after it, we will recommend n8n Cloud or ongoing support instead.
- **You want to resell n8n or build a product on it.** Hosting n8n for paying customers or embedding it in a product you sell needs a commercial agreement with n8n, and is a different kind of project from automating your own work.
- **You want messages sent to people who have not agreed to receive them.** We will not build that.


## Build It Yourself, Hire a Freelancer, or Work With Clickmasters

Three common routes to n8n automation. n8n also lists expert partners on its own website.

| Route | Strengths | Trade-offs |
|---|---|---|
| Build it yourself | Lowest cash cost. n8n's docs, courses and templates help. Your team learns the tool | Hosting, security releases, error workflows and documentation are often skipped. Knowledge sits with one person |
| Hire a freelancer or an expert from a directory | Quick to start for a single, well-defined workflow | Quality and scope vary. Hosting, updates, testing and support after handover may not be included |
| Work with Clickmasters | Process mapping, hosting, build, testing, security and documentation from one team. Platform-neutral. Built in your instance | Costs more up front than doing it yourself. Needs time from the people who run the process |

## Related Services, Solutions and Guides

- **Other platforms:** [Zapier](/platforms/zapier-automation-services), [Make](/platforms/make-automation-services), [HubSpot](/platforms/hubspot-automation-services), [GoHighLevel](/platforms/gohighlevel-automation-services) and [Airtable](/platforms/airtable-automation-services).
- **n8n by job:** [AI workflow automation with n8n](/solutions/ai-workflow-automation/with-n8n), [document automation with n8n](/solutions/document-automation/with-n8n) and [reporting automation with n8n](/solutions/reporting-automation/with-n8n).
- **Services:** [AI workflow automation services](/services/ai-workflow-automation), [AI agent development](/services/ai-agent-development), [data and integration services](/services/data-and-integration) and [custom AI development](/services/custom-ai-development).
- **Solutions:** [AI agents](/solutions/ai-agents), [business process automation examples](/solutions/business-process-automation) and [CRM automation](/solutions/crm-automation).
- **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).


## n8n Automation Services FAQs

### What do n8n automation services include?

They cover the whole job rather than just the workflow: choosing between n8n Cloud and self-hosting, mapping the process, designing nodes, AI steps and error workflows, building in your instance, testing with real records, estimating executions and documenting how each workflow works. Good services also look after the instance after launch, because updates, security releases and changing apps all need attention.

### What does an n8n developer do that I cannot do myself?

For simple workflows, probably nothing, and we will say so. An n8n developer earns their fee on the harder parts: internal APIs and databases, code steps, AI agents with carefully limited tools, error workflows that reach a person, a self-hosted setup that is secure and recoverable, and taking over instances that nobody has looked after for a while.

### Should we use n8n Cloud or self-host n8n?

Choose n8n Cloud if you want n8n without running servers; n8n says its hosted plans store data on servers in Frankfurt. Self-host if data must stay on servers you control or workflows need to reach systems inside your network, and only if someone will own the server, backups and security releases. For low volumes, the cloud is often cheaper overall.

### Is self-hosted n8n free?

The Community Edition is free to self-host under n8n's Sustainable Use License, which allows use for your own internal business purposes. You still pay for servers, a database, backups and the time to keep it updated. Features such as SSO, Git-backed environments and log streaming need a paid Business or Enterprise licence.

### Can we use the free n8n edition for client work or a product?

Paying a consultant to build workflows for your own business is fine. Hosting n8n and charging others to use it, white-labelling it, or selling a product whose value comes mainly from n8n needs a commercial agreement. Cases in between, such as workflows inside a product your customers use, need checking against n8n's licence FAQ or with n8n directly.

### How does n8n count executions?

According to n8n, an execution is one run of a whole workflow, however many steps it has and however much data it processes. Every time a trigger fires it starts a new execution, so a schedule set to run every minute adds tens of thousands of executions a month. Sub-workflows and error workflows run as executions too. Check n8n's current pricing page for plan limits.

### How do you keep a self-hosted n8n instance secure?

We watch n8n's published security advisories and apply security releases promptly, limit who can edit workflows, expose only the webhooks and forms that must be public, keep the editor behind a VPN or access proxy where possible, store the encryption key safely, and test backups. Several serious n8n flaws disclosed in 2026 made this routine work essential.

### Can you fix or take over an n8n setup someone else built?

Yes. We check the version against n8n's security advisories, review users, credentials and public access, confirm backups and the encryption key, look at failed executions and workflows without error handling, and find triggers that run far more often than needed. You get a written report first, starting with security risks, and fixes are tested before they go live.

### Do you build AI agents in n8n?

Yes, where they help. The AI Agent node combines a chat model, memory and the tools you connect, so it suits reading emails, tickets and documents and deciding what to look up. We give agents only the tools a task needs, check their outputs, and keep a person approving anything that commits money or speaks for your business.

### Do we need to upgrade to n8n 3.0?

n8n 3.0 became the default version on 1 December 2026. n8n says support for 1.x ends on 31 January 2027, and that 2.x will receive security and critical bug fixes until at least 1 December 2027. There is no direct upgrade from 1.x to 3.x, so older instances move to 2.x first. Test each major upgrade on a copy before switching.

### How much do n8n automation services cost?

It depends on whether n8n is cloud or self-hosted, the number of workflows and systems, how the systems connect, whether AI agents are involved, the state of any existing instance and whether we look after it afterwards. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. You pay n8n and any hosting directly.

### Who owns the workflows and the instance?

You do. Workflows are built in your n8n instance, on your plan or your servers, with your credentials, and you receive the documentation and any server access details. You can keep us on for monitoring and updates, hand day-to-day changes to your own team, or move the work to someone else later. Nothing depends on an account we control.


## Start With the Workflows You Rely On Most

Book a free automation audit. We look at what your team does by hand and what is already running in n8n, then tell you what to automate or fix first, whether n8n Cloud or self-hosting suits you, and whether n8n is the right tool at all. There is no obligation to go further.

[Book a Free Automation Audit](/free-automation-audit)

