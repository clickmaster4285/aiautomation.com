# 08 — Recommended page draft

```
URL:          /services/robotic-process-automation
Title:        Robotic Process Automation (RPA) Services | Clickmasters   (56 chars)
Meta:         Robotic process automation services: software bots for systems with no API, built, run and monitored for you, with secure logins and exceptions to people.   (154 chars)
H1:           Robotic Process Automation Services for Systems With No API
Template:     pillar (was the default ServiceTemplate)
Schema:       BreadcrumbList + Service + FAQPage (faqSchema: true, 13 questions)
OG image:     /images/services/robotic-process-automation/og.webp
```

## [CONFIRM] before or soon after publishing

1. **Removed claims.** These were removed as unapproved. If any are real and can be evidenced, they can come back with permission, a source and a date.
   - five reviews attributed to named people (Hiroshi Tanaka, Elena Petrova, Carlos Mendez, Amara Okafor, Wei Zhang);
   - three case studies;
   - "USA-based support";
   - "a noticeable difference within weeks".
2. **RPA as a service.** This offer was on the old page and is kept. Confirm it still stands:
   - a monthly plan;
   - an agreed service level;
   - hosting or managing the bot machines;
   - fixes when screens change;
   - bots can run on client machines;
   - full handover on exit.
3. **"Rescue and take over".** Confirm that the team will review, stabilise and run bots someone else built. This was on the old page as "take over, stabilise and document".
4. **Platforms.** Power Automate, UiPath and Automation Anywhere are described with dated facts. Confirm which ones the team builds on, and whether "a coded browser bot" (custom development) is offered.
5. **Scope statements.** Confirm:
   - "we do not automate access a portal prohibits";
   - "enterprise centres of excellence need a large RPA partner";
   - "bots never speak to customers".
6. **The wholesaler example** is illustrative, not a client.
7. **Price.** Competitors publish ranges: Purrweb "$25,000–$80,000", Velvetech "$5,000 and $15,000" for small-scale work. Decide whether to publish a pilot price and an RPA-as-a-service monthly range.

---

# Robotic Process Automation Services for Systems With No API

**Robotic process automation (RPA) uses software bots that work through a system's screens the way a person does: logging in, reading fields, typing, clicking and saving. It is the right tool when the work has to happen in a desktop application, a legacy system or a web portal that offers no API. Clickmasters builds the bots, runs them on dedicated machines with secure logins, and sends anything unusual to a person.**

- Legacy desktop apps, ERPs and portals with no API
- On dedicated machines, never a staff laptop
- Unusual items sent to a named person
- Free audit before anything is built

**[Book a Free Automation Audit](/free-automation-audit)** · **[See all AI automation services](/services/ai-automation)**

## Robotic Process Automation Services at a Glance

- **What we do:** build, run and maintain software bots for repetitive screen work in systems that cannot be connected any other way.
- **Typical tasks:** re-keying between a portal and a desktop system, invoice and order entry, account set-up, after-call notes and report pulls from legacy software.
- **When we recommend it:** only where there is no usable API or export. If a system can be connected directly, an [integration](/services/data-and-integration) is cheaper to run and less likely to break.
- **How it runs:** as a one-off project you take over, or as RPA as a service, where we host, monitor and fix the bots for you.
- **Where it fits:** one part of our [AI process automation services](/services/ai-automation). Start with a [free automation audit](/free-automation-audit).

## What Robotic Process Automation Services Include

An RPA bot is a recorded and engineered set of steps that a computer performs on screen: open the application, sign in, find the record, read or type values, check the result and move to the next item. Bots come in two kinds. **Attended** bots run on a person's desktop when they start them, for example to fill in after-call notes. **Unattended** bots run on their own on a dedicated machine, on a schedule or from a queue of work.

RPA is a workaround for systems that cannot be reached any other way, so we treat it as the last option, not the first. An RPA service from us covers six things:

- **Feasibility:** checking whether an API, export or vendor feature could do the job instead, and whether the portal's terms allow automated access.
- **Bot design:** the steps, the checks after each step, and what the bot does when a screen looks different.
- **Secure set-up:** a dedicated machine and bot accounts, with logins kept in a credential vault rather than in the bot.
- **Exceptions:** items the bot cannot complete go to a named person with a screenshot and the reason.
- **Monitoring:** every run logged, failed runs retried or flagged, and alerts when a bot stops.
- **Maintenance:** bots updated when screens, fields or rules change.

RPA is usually one step in a larger process. For whole processes across teams, see [business process automation](/services/business-process-automation). For flows between apps that do have APIs, see [AI workflow automation](/services/ai-workflow-automation). Where documents must be read first, see [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing) and [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation).

![Anatomy of a production RPA bot: work arrives in a queue, the bot signs in with credentials from a vault, reads the screen and finds the record, enters or updates values, checks the result on screen, sends anything it cannot complete to a named person with a screenshot, and logs every item, with alerts when a run fails.](/images/services/robotic-process-automation/bot-anatomy-1920.webp)

## Tasks We Automate With RPA Most Often

These are starting points. Each one is checked for a better route, such as an API, before a bot is built.

### [Legacy Desktop Systems](/services/data-and-integration)

Entering and updating records in older ERPs, practice systems and line-of-business applications that have no API or import.

### Supplier, Carrier and Government Portals

Downloading statements, submitting forms and checking statuses on websites that offer no data feed, where their terms allow it.

### [Finance Back Office](/solutions/invoice-automation)

Invoice entry into older accounting systems, bank statement downloads, payment status checks and reconciliation steps.

### [HR and IT Administration](/products/ai-hr-recruitment/ai-hr-automation)

Creating and removing accounts in systems without provisioning, updating payroll records and filing documents for new starters.

### [Contact Centre Wrap-Up](/solutions/customer-support-automation)

Gathering customer details from several screens and writing call outcomes into the CRM and ticketing tools once the agent confirms them.

### [Report Pulls and Data Moves](/services/ai-reporting-automation)

Scheduled exports from systems that can only produce reports on screen, ready for a dashboard or a migration.

## Example: Order Entry From a Supplier Portal Into a Legacy ERP

Take a wholesaler whose customers place orders on a trading portal, while the warehouse runs on a desktop ERP with no API. Two people spend each morning copying orders from the portal into the ERP, and mistakes in quantities and delivery addresses surface only when goods are picked.

1. **Check for a better route:** we confirm the portal has no order feed and the ERP has no import the team can use, and that the portal's terms allow automated access for the customer's own account.
2. **Collect:** an unattended bot signs in to the portal with credentials from the vault, downloads new orders and adds each one to a work queue.
3. **Validate:** each order is checked against the customer list, product codes and the address on file. Anything that does not match goes to the sales administrator instead of the ERP.
4. **Enter:** the bot opens the ERP, creates the order, reads back the order number and checks the totals on screen match the portal.
5. **Confirm:** the ERP order number is written back to the portal or a shared log.
6. **Handle exceptions:** if a screen does not load or a value is rejected, the bot stops that item, saves a screenshot and passes it to a person.
7. **Report:** each morning the team sees orders entered, exceptions and anything still waiting.

The two people now handle the exceptions and customer questions rather than the copying. If the ERP later gains an API or is replaced, the bot is retired and the flow moves to an [integration](/services/data-and-integration). Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce), [healthcare](/industries/ai-automation-for-healthcare) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation). This example is an illustration, not a client case.

## API Integration, RPA or AI: Which Fits Each Step?

Bots are the most fragile way to connect systems, so each step gets the most robust option available.

| Situation | Best option | Why |
|---|---|---|
| The system has an API or a reliable import | [Integration](/services/data-and-integration) | Faster, cheaper to run and unaffected by screen changes |
| No API, and the screens are stable | RPA | The bot works through the same screens a person uses |
| No API, and the screens change often | Ask the vendor, or keep it manual | A bot on a changing screen breaks often and costs more to maintain than it saves |
| Inputs are emails, scans or varied documents | AI reads, the bot enters | AI extracts and checks the values; the bot types them into the system; uncertain items go to a person |
| A step needs judgment or approval | A person | The bot prepares the work and records the decision |

## Power Automate, UiPath or Another RPA Platform?

We choose the platform by fit with your systems, volumes and licences. Many businesses already pay for one without using it.

| Platform | Good fit when | Watch out for |
|---|---|---|
| Microsoft Power Automate | Businesses on Microsoft 365. Building desktop flows and running them by hand on Windows 10 or 11 is included at no extra cost; attended runs from the cloud need Premium, at $15 per user per month paid yearly | Unattended bots need the Process plan, at $150 per bot per month or $215 on a Microsoft-hosted machine (paid yearly), and a machine with all users signed out. One bot runs one unattended flow at a time |
| UiPath | Higher volumes, complex desktop work and virtual desktops such as Citrix. Plans run from a free Community edition and Basic from $25 per month to Standard and Enterprise, priced on request | Larger plans are quoted by sales, and UiPath says its Basic plan is changing. It now markets itself around agentic automation, so check which features you actually need |
| Automation Anywhere | Organisations already standardised on it. Now marketed as an agentic process automation platform | No price is published on its website as of December 2026, so costs come only through sales |
| Browser automation in code | Web portals only, where a small script is enough and no desktop application is involved | Needs a developer to maintain it. See [custom AI development](/services/custom-ai-development) |

## Is RPA the Right Tool for This Task? Five Questions

Most RPA disappointment comes from using a bot where something sturdier would have worked. We ask these questions about each task in the audit, in this order. The first one rules out more bots than any other.

For a comparison of workflow platforms that connect apps through APIs, see [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make), and for where AI agents fit alongside bots, see [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).

![Five questions before building an RPA bot: if the system has an API or import, integrate instead; if the screens change often, ask the vendor or keep it manual; if the task runs only a few times a month, keep it manual with a checklist; if the portal's terms prohibit automated access, do not automate it; and if inputs are documents or free text, add an AI step that reads them before the bot enters the data.](/images/services/robotic-process-automation/rpa-decision-1920.webp)

## Our RPA Implementation Process: Six Phases, Each With a Gate

RPA follows the same published process as all our work, from audit to production. Two things matter most for bots. Before building, we record the task with the person who does it, including the odd cases they handle from memory, and confirm no better route exists. And before go-live, the bot works through real past cases on the real screens, then runs with someone watching before it runs alone.

How long each phase takes depends on the number of systems and screens, access to test environments and how quickly bot accounts are set up, so the timeline is set in your proposal rather than quoted here.

![Six phases of an RPA project with the gate after each: discovery (task recorded and better routes ruled out), strategy and design (you approve the steps, checks and exceptions), development (runs in a test environment), testing on real past cases (your team signs off), supervised deployment on a dedicated machine (named owner and alerts on) and monitoring of runs, exceptions and screen changes.](/images/services/robotic-process-automation/process-phases-1920.webp)

## What Each Phase Delivers for Your Bots

Nothing moves to the next phase until its gate is met.

| Phase | What happens | Gate before the next phase |
|---|---|---|
| 1. Discovery | We watch and record the task with the person who does it, count volumes and exceptions, and check for an API, import or vendor feature | Agreement that RPA is the right tool, and on the first task |
| 2. Strategy and design | We write down every step, the check after each one, what counts as an exception, and who receives it | You approve the design in writing |
| 3. Development | We build the bot with stable screen selectors, credentials in a vault, a work queue and logging | A working bot in a test environment |
| 4. Testing | The bot works through real past cases, including missing data, slow screens and rejected values | Your team signs off |
| 5. Deployment | Moved to a dedicated machine with its own accounts, run under supervision, then alone. Documentation handed over | A named owner on your side and working alerts |
| 6. Monitoring and improvement | We watch success rates, exceptions and screen changes, and update the bot. Scope and terms are agreed per project | Regular review and the next task, or a bot to retire |

## Running Bots Safely: Security, Reliability and Compliance

A bot holds logins to your systems and acts on them, often with nobody watching. Production set-up is the difference between a useful bot and a liability. These are the risks we design for:

- **Projects that stall after the demo.** In its 2016 report Get ready for robots, EY wrote that it had "seen as many as 30 to 50% of initial RPA projects fail", adding that this was not a reflection of the technology. The usual causes are planning ones: the wrong task, no production set-up and no owner. The phases and gates above exist to catch them.
- **Logins.** Microsoft and UiPath both document keeping bot credentials in a vault, such as Azure Key Vault or CyberArk for Power Automate and credential assets in UiPath Orchestrator, and fetching them at run time rather than storing passwords in the bot. Each bot also gets its own account with access only to what it needs, which keeps its actions separate in audit logs.
- **Screens that change.** Bots find buttons and fields through selectors. Power Automate can try fallback selectors in order, and UiPath's Object Repository keeps UI elements in one place so they can be updated once. We use these, and every step checks its result, so a changed screen stops the item rather than entering wrong data.
- **Virtual desktops.** On Citrix or a remote desktop a bot may see only an image of the screen. Microsoft's agent for virtual desktops gives bots native access to screen elements on Windows RDP, RemoteApp and Citrix, and other virtual desktop platforms are not supported, so we test your environment before committing.
- **Unattended machines.** Power Automate needs a machine with all users signed out for unattended runs, and locks the screen while the bot works. Unattended bots therefore run on dedicated machines, never on a staff laptop.

Two things bots should not do:

- **Break a site's terms.** Some platforms prohibit automated access outright. LinkedIn's User Agreement, for example, forbids using "bots or other unauthorized automated methods to access the Services". We check each portal's terms before building and do not automate access that is prohibited.
- **Take instructions from documents.** Where AI reads emails or documents before a bot enters the data, hidden text can try to steer it. OWASP ranks this first, as LLM01 Prompt Injection, in its 2026 Top 10 for LLM applications. The AI step only extracts values, which are checked against your records, and it cannot trigger actions on its own.

Bots often handle personal data. Under GDPR Article 5(1)(c), a bot should reach only the data its task needs, and Article 32 requires security appropriate to the risk, which separate bot accounts with limited access and logged actions support.

Platform prices and documentation above are correct as of December 2026 and change often, so check them again before you rely on them. Formal compliance is a shared responsibility that depends on your setup and is confirmed for your project. We do not provide legal advice.

## RPA Project or RPA as a Service?

There are two ways to own bots. In a **project**, we build and test the bot, set it up in your environment, and hand over the documentation for your team to run. In **RPA as a service**, we build the bots and keep running them for you: hosting or managing the machines they run on, watching every run, and fixing them when a screen or rule changes, under an agreed service level and a monthly plan.

- **Choose a project** when you have an IT team ready to own bots, the screens rarely change, and you already hold platform licences.
- **Choose RPA as a service** when you would rather not manage bots, the systems change often, or you want to start with one task and add more as each proves its value.
- **Either way,** the bot designs, documentation and run logs are yours. If you move bots in-house later, we hand everything over. Bots can run on machines you control if your data must stay in your environment.

Already have bots that were built but never made it into production, or that break every month? We can review, stabilise and document them, then run them or hand them back.

## RPA in the Contact Centre

Contact centre agents spend much of each call switching between systems: finding the customer in the CRM, the order system and the billing tool, then typing the outcome into each one after the call. Attended bots take on that background work while the agent stays with the customer.

- **Lookups:** account, order and case details gathered from several screens into one view when the call starts.
- **After-call work:** call outcome, notes and follow-up tasks written into the CRM and ticketing tools once the agent confirms them.
- **Routine updates:** an address or contact preference changed in every system that holds it.
- **Refunds and credits:** requests checked against your policy and prepared for a person to approve.

The best first project is usually the after-call step agents complain about most, because it is frequent, rule-based and easy to measure in your own handling-time reports. Bots in this setup never speak to customers. For automation that does, see [AI voice agents](/services/ai-voice-agents), [AI chatbots](/services/ai-chatbots) and [customer support automation](/solutions/customer-support-automation).

## After Launch: How to Tell If Your Bots Are Working

Applications update, portals redesign their pages, and passwords expire. These are the measures we review with clients, because each one points to a specific fix:

- **Success rate:** the share of items each bot completes without help. A sudden drop usually means a screen changed.
- **Exception reasons:** why items went to a person. Repeated reasons are usually a rule to add or a data problem upstream.
- **Run failures and restarts:** how often a run stopped, and whether it recovered on its own.
- **Time to fix:** how long a broken bot stayed broken after a change.
- **Work still done by hand:** items people still enter themselves, and why.
- **Retirement candidates:** bots that can be replaced by an API or vendor feature that has since become available.

Monitoring and maintenance after launch are part of our process, and scope and terms are agreed per project. Either way, the bots, designs and logs belong to you, and you pay platform licences directly to the vendor.

## Three Common RPA Mistakes and How to Avoid Them

These are the reasons bots end up switched off, or quietly fixed by hand every morning.

| Mistake | What happens | How to avoid it |
|---|---|---|
| Using a bot where an API exists | The bot breaks with every screen update and costs more to maintain than an integration would | Check for an API, import or vendor feature first. Use RPA only where none exists |
| Building the demo, not the production bot | It works on one laptop, then fails on the first slow screen, expired password or odd record | Dedicated machine, credentials in a vault, a check after each step and an exception route from day one |
| Nobody watching after go-live | A portal changes its layout, the bot fails every night, and the backlog is found a week later | Alerts on failure, a daily run summary and a named owner for each bot |

![Three common RPA mistakes: using a bot where an API exists, avoided by checking for an API, import or vendor feature first; building the demo rather than the production bot, avoided by using a dedicated machine, a credential vault, checks after each step and an exception route; and nobody watching after go-live, avoided by alerts, a daily run summary and a named owner for each bot.](/images/services/robotic-process-automation/failure-modes-1920.webp)

## What Robotic Process Automation Services Cost

We do not publish fixed prices, because one bot can be a simple portal download or a multi-system task with many exceptions. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing service. Platform licences are paid by you directly to the vendor, so there is no mark-up hidden in a licence fee.

What moves the cost:

- **Number of applications and screens.** Each one adds steps, checks and testing.
- **How stable the screens are.** Desktop applications that rarely change are cheaper to automate and maintain than web portals that redesign often.
- **Exceptions.** Tasks with many odd cases need more rules and a review queue.
- **Attended or unattended.** Unattended bots need a dedicated machine, bot accounts and licences for running on their own.
- **AI steps.** Reading documents or emails before the bot enters data adds instructions, testing and checks.
- **Project or service.** A one-off build costs less up front; RPA as a service spreads the cost and includes monitoring and fixes.

The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the screen work your team repeats, tell you which tasks suit a bot, which need an integration instead and which to leave alone, and give you a scoped proposal if there is a fit.

## Ways to Work With Us on RPA

Every engagement starts with the free audit. Scope and terms are agreed per project.

| Engagement | What you get | Best for |
|---|---|---|
| Free automation audit | A review of your repetitive screen work, with a plain answer on bot, integration or leave it | Teams that want an outside view before spending anything |
| Single bot pilot | One task automated end to end, tested on real cases and run under supervision before it runs alone | Teams new to RPA who want proof before scaling |
| RPA as a service | Bots built, hosted or managed, monitored and fixed for you under an agreed service level and a monthly plan | Businesses without in-house RPA developers |
| Rescue and take over | Existing bots reviewed, stabilised and documented, then run by us or handed back | Bots that break often or never reached production |
| Advisory only | Task assessment, platform choice and a design your own team can build. See [AI strategy and advisory](/services/ai-strategy-advisory) | Companies with internal developers |

## When We Are Not the Right Fit

We would rather say no early than build a bot that breaks every week. We are probably not the right partner if:

- **The systems already have APIs.** We will build an [integration](/services/data-and-integration) instead, and tell you why.
- **You want a bot to get around a site's terms.** We do not automate access that a portal or platform prohibits, or scrape data you are not entitled to.
- **You need an enterprise automation centre of excellence.** Programmes with hundreds of bots and their own governance teams need a large RPA partner.
- **The screens change every few weeks.** The bot would cost more to maintain than the work it saves.
- **You want bots to make decisions about customers or staff.** Bots prepare and record the work; people decide.

## Building Bots In-House, Hiring a Freelancer, or Working With Clickmasters

Three common routes to working bots, compared on the points buyers ask about most.

| Route | Strengths | Trade-offs |
|---|---|---|
| Build bots in-house | Lowest cash cost if you already hold licences. Your team knows the screens and exceptions | Bots often run on one person's laptop with their login. When that person is away or the screen changes, the work stops |
| Hire a freelance RPA developer | Quick to start for a single, well-defined bot | Monitoring, credentials and fixes after a screen change are often outside the engagement |
| Work with Clickmasters | Feasibility first, production set-up, exceptions to people, monitoring and maintenance, in accounts you own | Costs more up front than a quick script. Needs time from the person who does the task today |

## Related Services and Guides

- **The wider service:** [AI process automation services](/services/ai-automation), and its other parts: [business process automation](/services/business-process-automation), [AI workflow automation](/services/ai-workflow-automation) and [AI reporting automation](/services/ai-reporting-automation).
- **Other AI services:** [data and integration services](/services/data-and-integration), [AI agents and assistants](/services/ai-agents-and-assistants), [AI voice agents](/services/ai-voice-agents) and [custom AI development](/services/custom-ai-development).
- **Solutions:** [invoice automation](/solutions/invoice-automation), [document automation](/solutions/document-automation) and [customer support automation](/solutions/customer-support-automation).
- **Software:** [intelligent process automation](/products/ai-workflow-business-process-automation/intelligent-process-automation), [intelligent document processing](/products/ai-document-data-intelligence/intelligent-document-processing), [AI OCR software](/products/ai-document-data-intelligence/ai-ocr-software) and [AI integration services](/products/general-ai-automation/ai-integration-services).
- **By industry:** [finance and accounting](/industries/ai-automation-for-finance-accounting), [healthcare](/industries/ai-automation-for-healthcare), [e-commerce](/industries/ai-automation-for-ecommerce) and [logistics](/products/industry-specific-ai-automation/ai-logistics-automation).
- **Guides:** [n8n vs Zapier vs Make](/blog/n8n-vs-zapier-vs-make) and [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).

## Robotic Process Automation Services FAQs

### What do robotic process automation services include?

They cover checking whether RPA is the right tool, designing the bot's steps and checks, building it, setting it up on a dedicated machine with credentials in a vault, testing on real cases, a supervised go-live, and monitoring and maintenance afterwards. You can take the bots over after handover or have us run them as a service.

### When should we use RPA instead of an API integration?

Only when there is no usable API, import or vendor feature, for example in an older desktop system or a portal with no data feed. Integrations are faster, cheaper to run and unaffected by screen changes. In the audit we check every system for a better route before recommending a bot.

### What is the difference between attended and unattended RPA?

An attended bot runs on a person's computer when they start it, such as filling in after-call notes while the agent watches. An unattended bot runs on its own on a dedicated machine, from a schedule or a queue of work. Unattended bots need their own machine, accounts and the right licences.

### What is RPA as a service?

It is a model where we build your bots and keep running them: hosting or managing the machines, monitoring every run and fixing bots when screens or rules change, under an agreed service level and a monthly plan. You get working automation without hiring RPA developers. The designs, documentation and logs remain yours.

### Which RPA platform do you use?

We choose by fit. Microsoft Power Automate is often the natural choice for businesses on Microsoft 365, and UiPath suits larger volumes and complex desktop work. For web portals alone, a coded browser bot can be enough. If you already pay for a platform, we start there. Licences are paid by you directly to the vendor.

### Can RPA work with legacy and desktop systems?

Yes, that is what it is for. Bots work through the same screens your team uses, so they can enter and read data in older desktop applications and line-of-business systems. Virtual desktops such as Citrix need extra care, because the bot may see only an image of the screen, which we test before committing.

### What happens when a screen or website changes?

Bots are built to check each step, so a changed screen causes the item to stop and alert the owner rather than enter wrong data. We then update the bot. Under RPA as a service, fixes after screen changes are part of the plan. Frequent changes are a sign the task may suit an integration better.

### How do you keep logins and data secure?

Each bot has its own accounts with access only to what it needs, and its logins are kept in a credential vault rather than written into the bot. Bots run on dedicated machines, not on staff laptops, and every action is logged. Where your data must stay in your environment, the bots run on machines you control.

### Can RPA work with AI?

Yes. Where inputs are emails, scans or varied documents, an AI step reads them and extracts the values, those values are checked against your records, and the bot enters them into the system. Uncertain items go to a person. The AI step cannot approve or submit anything on its own.

### How much do RPA services cost?

Cost depends on the number of applications and screens, how stable they are, the exceptions, attended or unattended running, AI steps and whether you choose a project or RPA as a service. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform licences are paid by you.

### How long does it take to build a bot?

It depends on the number of systems and screens, the exceptions, and how quickly test environments and bot accounts are set up. A single portal download is much quicker than a task across three desktop applications. We test on real past cases and run under supervision before the bot runs alone. The timeline is agreed in your proposal.

### Does RPA replace employees?

It replaces copying, typing and clicking, not the people who understand the work. The person who did the task usually handles the exceptions, checks the results and moves to work that needs judgment. We design bots with the people who do the task today, because they know the odd cases a bot must handle.

### Will AI agents replace RPA bots?

Not for stable, rule-based screen work, where a bot that follows the same steps every time is cheaper and easier to audit. AI agents are better at varied inputs and decisions across tools. Most new projects combine the two: AI reads and classifies, a bot or integration enters the data, and a person approves anything that matters.

## Start With the Screen Work Your Team Repeats Every Day

Book a free automation audit. We look at the repetitive screen work your team does, check each system for an API or a better route, then send back which tasks suit a bot, how exceptions will be handled, whether a project or RPA as a service fits, and a scoped proposal. If a bot is the wrong tool, we will tell you. There is no obligation to go further.

**[Book a Free Automation Audit](/free-automation-audit)**
