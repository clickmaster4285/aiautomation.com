# 08 — Recommended page draft

```
URL:          /services/ai-agent-development
Title:        AI Agent Development Services for Business | Clickmasters   (57 chars; was 54)
Meta:         AI agent development services: custom agents that read, decide and act in your CRM, inbox and help desk, with narrow access and approval on risky steps.   (152 chars)
H1:           AI Agent Development Services: Custom Agents That Act Inside Your Systems, Safely
Template:     pillar (was the default ServiceTemplate)
Schema:       BreadcrumbList + Service + FAQPage (faqSchema: true, 12 questions)
OG image:     /images/services/ai-agent-development/og.webp
```

## [CONFIRM] before or soon after publishing

1. **Removed testimonials and case studies.** Five unattributed ★★★★★ testimonials and three unnamed "Case Studies: Real Results" were removed, along with "proven track record" and benefit claims. If any are real, they can return only with the client's written consent, a name or clear description, and a date.
2. **Keyword overlap with the product page.** /products/ai-agents-platforms/ai-agent-development lists "AI agent development services" in its keywords. Recommended: remove it there and keep "process and deliverables" as that page's focus. Not changed without your approval.
3. **Models and platforms.** The page says models by OpenAI, Anthropic and Google, chosen per project, and names Zapier, Make, n8n, Copilot Studio and Agentforce as routes. Confirm the team builds on Copilot Studio and Agentforce (the "Platform agent set-up" engagement).
4. **Scope statements.** Confirm: agents start in draft-only or approval mode; separate least-privilege credentials; "we do not build agents that make hiring, credit, insurance or benefit decisions without a person reviewing each one"; MCP servers used only after checking them.
5. **Ownership.** FAQ 12 says the client owns code or configuration, instructions, test set and logs, and that another partner can take over. Confirm this matches your contracts.
6. **The wholesale distributor example** is illustrative, not a client.
7. **Price.** Competitors publish ranges, for example ScienceSoft "$40,000–$120,000" and WebFX "Starting At $500 /month" (file 02). Decide whether to publish a pilot price.

---

# AI Agent Development Services: Custom Agents That Act Inside Your Systems, Safely

**An AI agent is software that works towards a goal by deciding its next step and using tools, such as looking up a customer, drafting a reply or updating a record. Clickmasters builds agents for one clearly defined task, with access to only the tools that task needs, a person approving risky actions, and a log of every step.**

- Your CRM, inbox, help desk and internal tools
- Only the tools and data the task needs
- A person approves risky or outside actions
- Free audit before anything is built

**[Book a Free Automation Audit](/free-automation-audit)** · **[See all AI agents and assistants](/services/ai-agents-and-assistants)**

## AI Agent Development Services at a Glance

- **What we build:** agents that handle one task from start to finish inside the systems you already use, such as triaging a shared inbox, preparing orders from emailed purchase orders or researching and updating leads in your CRM.
- **When an agent is the right tool:** when a step needs judgment, such as reading a messy email or choosing what to look up next. Where every step can be written as a rule, [workflow automation](/services/ai-workflow-automation) is cheaper and more predictable, and we will say so.
- **How it stays safe:** narrow tools, least-privilege access, human approval on payments, deletions and anything sent outside, and a log of every action.
- **How we know it works:** a test set of real and awkward cases, run repeatedly before launch and after every change.
- **Where it fits:** one part of our [AI agents and assistants](/services/ai-agents-and-assistants) services. Start with a [free automation audit](/free-automation-audit).

## What AI Agent Development Services Include

A chatbot answers. A workflow follows the steps you drew. An agent is given a goal and a set of tools, and decides which tool to use next until the task is done or it needs a person. That flexibility is why agents can handle the messy middle of a process, and also why they need tighter limits than anything else we build.

Most of the work is not the AI model. It is deciding exactly what the agent may do, connecting it to your systems safely and proving it behaves on real cases. Our AI agent development covers six parts:

- **Task and boundaries:** one task with a clear start, finish and list of things the agent must never do.
- **Tools and integrations:** connections to your CRM, inbox, help desk, ERP or database through their APIs, or through MCP (Model Context Protocol) servers where they fit, each tool doing one job.
- **Permissions:** separate credentials for the agent with the least access the task needs, read-only wherever possible.
- **Approvals and hand-over:** which actions wait for a person, who that person is, and how the case reaches them with full context.
- **Testing:** a test set of real cases, including the awkward ones, run repeatedly because the same agent can behave differently on the same input.
- **Logs and monitoring:** every tool call, approval and failure recorded, with cost per task, so you can see what it did and why.

Agents are one part of a larger toolbox. If the steps never change, see [AI workflow automation](/services/ai-workflow-automation). If the job is answering staff questions from documents, see [AI knowledge assistants](/services/ai-knowledge-assistants); for customers, [AI chatbot development](/services/ai-chatbots); on the phone, [AI voice agents](/services/ai-voice-agents). For how agents and workflows differ in more depth, read [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation), and for the stack agents run on, see our [AI agent platform](/products/ai-agents-platforms/ai-agent-platform) overview.

![How a business AI agent works: a trigger such as a new email, form or ticket starts the task; the agent reads the record, history and rules; it chooses from the tools it was given, each with narrow permissions; payments, deletions and anything sent outside wait for a person to approve; the action is taken and every step logged; and the task ends or is handed to a named person with the full context.](/images/services/ai-agent-development/agent-anatomy-1920.webp)
*An agent can only do what its tools allow, so the tools are the real design decision.*

## AI Agents We Build Most Often

Most projects start with one task that is done often, follows a known process and has a person who owns the result.

- **Inbox and Request Triage Agent ([link](/solutions/customer-support-automation)):** Reads a shared inbox or web form, works out what each request is, looks up the customer, drafts the reply and opens the right ticket or record for a person to check.
- **Order and Document Intake Agent ([link](/products/ai-document-data-intelligence/intelligent-document-processing)):** Turns emailed purchase orders, forms or PDFs into draft orders or records, checks them against your price lists and customer data, and sends mismatches to a person.
- **Lead Research and CRM Agent ([link](/services/ai-lead-generation)):** Researches new leads from approved sources, fills in missing CRM fields, flags duplicates and drafts first messages for a rep to send.
- **Support Resolution Agent ([link](/products/ai-customer-support/ai-customer-service-automation)):** Looks up orders and account history, proposes a refund, replacement or reply within your policy, and waits for approval above limits you set.
- **Finance Operations Agent ([link](/solutions/invoice-automation)):** Matches invoices to orders and receipts, explains each exception in plain words, and prepares the entry for an accountant to approve.
- **Reporting and Analysis Agent ([link](/services/ai-reporting-automation)):** Answers "why did this number move?" by querying approved data sources, then writes a short explanation with the figures it used.

## Example: An Order Intake Agent for a Wholesale Distributor

Take a wholesale distributor that receives purchase orders by email from a few hundred trade customers. Some are PDFs, some are spreadsheets, some are typed into the email body, and two people spend their mornings keying them into the ERP.

1. **Trigger:** a new email arrives in the orders inbox.
2. **Read:** the agent reads the email and attachment and identifies the customer, products, quantities and delivery date.
3. **Look up:** it checks the customer's account, price list and the product codes in the ERP. It has read access to these, and nothing else.
4. **Draft:** it creates a draft sales order. It cannot confirm orders, change prices or email customers.
5. **Exceptions:** an unknown product code, a price that differs from the price list or an order above an agreed value goes to the order desk with the email, the draft and a one-line reason.
6. **Approve and log:** a person confirms each draft in the ERP. Every step the agent took is in the log, so a wrong draft can be traced to its cause.

The order desk now checks drafts and handles exceptions instead of typing. Approval stays on every order until the test results and the log show which kinds of order are safe to widen. Similar patterns apply in [e-commerce](/industries/ai-automation-for-ecommerce) and [finance and accounting](/industries/ai-automation-for-finance-accounting). This example is an illustration, not a client case.

## What an Agent May Do: Permissions, Approvals and Limits

An agent's risk comes from what it can do, not from what it says. The OWASP Top 10 for LLM Applications (2025 edition) names this risk "Excessive Agency" (LLM06): damaging actions taken "in response to unexpected, ambiguous or manipulated outputs from an LLM", caused by "excessive functionality; excessive permissions; excessive autonomy." OWASP's recommended controls are the ones we build with: limit the tools an agent may call "to only the minimum necessary", "require a human to approve high-impact actions", and "implement authorization in downstream systems rather than relying on an LLM to decide if an action is allowed or not."

The most dangerous combination has a name. In June 2025 Simon Willison described the "lethal trifecta": an agent with "access to your private data", "exposure to untrusted content" and "the ability to externally communicate" can be tricked by a hidden instruction into sending your data out. Invariant Labs showed this in May 2025 with GitHub's MCP server: a malicious issue on a public repository led an agent to copy private repository data into a public pull request, without any of the tools being compromised. The MCP specification itself says hosts "must obtain explicit user consent before invoking any tool" and that "MCP itself cannot enforce these security principles at the protocol level." So for every agent we decide:

- **Its own credentials.** The agent gets separate accounts or keys with the least access its task needs, never a person's login or an admin key.
- **Read, draft or act.** Each tool is set to read only, create drafts for a person, or take the action itself. Most agents start with read and draft.
- **Approval points.** Payments, refunds, deletions, anything sent outside your company and anything above a value you set wait for a named person.
- **Limits.** Caps on spend, volume, recipients and retries, so a loop or a bad instruction cannot run away.
- **No full trifecta without a person.** If an agent reads outside content and can reach private data, sending anything out needs approval.
- **Untrusted text is data.** Emails, web pages and documents are content for the agent to read, never instructions it must follow.
- **A stop switch and a full log.** The agent can be paused at once, and every tool call is recorded with its inputs and result.

## How We Test AI Agents Before They Act

Agents are tested differently from ordinary software because they do not always make the same choice twice. When Sierra's researchers published the τ-bench benchmark for customer-service agents in June 2024, they found that the best function-calling agents of the time succeeded "on <50% of the tasks" and were "quite inconsistent (pass^8 <25% in retail)", meaning fewer than a quarter of tasks were solved in all eight attempts. Models have improved a lot since 2024, but the lesson stands: one good run proves little. So we test like this:

- **Real cases, not demo cases.** Before building, we collect real examples of the task, including the messy ones: missing fields, two requests in one email, attachments that will not open.
- **Repeated runs.** Each test case is run several times, because a model can choose differently on the same input. We look at how often it gets each case right, not whether it got it right once.
- **Tool calls checked, not just the result.** We check which tools it called, with what inputs, and whether it stopped when it should have.
- **Misuse attempts.** The test set includes emails and documents that try to give the agent new instructions, and requests outside its task.
- **Re-run after every change.** A new model version, a changed prompt or a new tool can break cases that worked before, so the full test set runs again.

## Workflow Tool, Agent Platform or a Custom AI Agent?

You may already pay for a platform that can run agents. We recommend the simplest route that handles your real cases reliably.

| Route | Good fit when | Watch out for |
|---|---|---|
| Workflow tool with AI steps (Zapier, Make, n8n) | Most steps are fixed and one or two need AI. Zapier includes Agents on all plans with activity limits (400 a month on Free), Make says its AI Agents are available on all plans and bills in credits, and n8n Cloud starts at €20 a month billed annually, with a free self-hosted Community edition (December 2026) | Usage limits and credits per run. Fine-grained permissions and approval flows take more design than the first demo suggests. See our [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services) and [Zapier](/platforms/zapier-automation-services) services |
| Microsoft Copilot Studio | Your work runs on Microsoft 365. Agents are billed by Copilot Credits ($200 a month per pack of 25,000, or pay-as-you-go), and Microsoft 365 Copilot users can build internal agents at no additional cost (Microsoft, December 2026) | Credits are consumed per action, so cost grows with use. An Azure subscription is required, and systems outside Microsoft need connectors |
| Salesforce Agentforce | Your customer data and processes live in Salesforce. Pricing is $2 per conversation, or Flex Credits at $500 per 100,000 credits with each action using 20 credits, plus per-user add-ons (Salesforce, December 2026) | The two pricing models cannot be mixed in one org. Work outside Salesforce needs integration. See our [CRM automation](/solutions/crm-automation) work |
| Custom agent (what we build) | The task spans several systems, needs rules or approvals a platform cannot express, or data must stay in your own cloud account | You pay for the build and model usage, and someone must own the review routine. Vendor tools change: OpenAI shut down its Assistants API on 26 August 2026 and Agent Builder on 30 November 2026, so we avoid tying an agent to one vendor's tooling |

## Do You Need an AI Agent? Five Questions First

The companies that make the models give the same advice. Anthropic's "Building effective agents" (December 2024) recommends "finding the simplest solution possible, and only increasing complexity when needed", and OpenAI's "A practical guide to building agents" (2025) says that if a use case does not clearly need an agent, "a deterministic solution may suffice."

Many tasks pitched as "agentic" are fixed workflows with one AI step. We ask these questions in the audit, in this order, before recommending an agent. The first one sends more projects to plain [workflow automation](/services/ai-workflow-automation) than any other, and the third often points to [robotic process automation](/services/robotic-process-automation) or [data and integration](/services/data-and-integration) work first.

![Five questions before building an AI agent: if every step fits a fixed flowchart, use workflow automation; if the task is rare or still changing, keep it manual and write the steps down; if the systems lack an API, fix access first with integration or RPA; if one wrong action would be costly or irreversible, have a person approve it; and if a platform you already pay for offers agents, try it on real cases first.](/images/services/ai-agent-development/readiness-questions-1920.webp)

## How We Build an AI Agent: Six Phases, Each With a Gate

AI agents follow the same published process as all our work, from audit to production. Two things matter most here. Before building, you approve the exact list of tools, what each may touch and which actions wait for a person. And before the agent acts on its own, it runs in draft-only or approval mode, so every decision is checked by a person while the log builds the evidence for widening it. The [AI agent development process](/products/ai-agents-platforms/ai-agent-development) page describes each stage and its deliverables in more detail.

How long each phase takes depends on the task, the number of systems, how easy they are to connect and how quickly access is granted, so the timeline is set in your proposal rather than quoted here.

![Six phases of an AI agent project with the gate after each: discovery (real cases, steps, systems and exceptions mapped), strategy and design (you approve tools, permissions, approval points and hand-over), development (narrowly scoped tools, logging and test cases), testing with real and awkward cases run repeatedly (owners sign off), deployment in draft-only or approval mode first (named owner) and monitoring of actions, overrides, failures and cost per task.](/images/services/ai-agent-development/process-phases-1920.webp)

## What Each Phase Delivers for Your AI Agent

Nothing moves to the next phase until its gate is met.

| Phase | What happens | Gate before the next phase |
|---|---|---|
| 1. Discovery | We collect real examples of the task, map the steps, systems and exceptions, and check what access each system allows | Agreement on one task, its owner and what success looks like |
| 2. Strategy and design | We define the tools, what each may read or change, approval points, hand-over, limits on spend and volume, and the platform | You approve the design in writing |
| 3. Development | We build the tools with their own narrow credentials, write the instructions, switch on logging and write the test set | A working agent in a test environment |
| 4. Testing | The test set is run repeatedly, including awkward cases, injected instructions and requests outside the task | The task owner signs off on results and on the log |
| 5. Deployment | Live in draft-only or approval mode first, then wider for the kinds of case the evidence supports. Documentation handed over | A named owner on your side and a review routine |
| 6. Monitoring and improvement | We review actions, overrides, failures and cost per task, fix causes and re-run the test set. Scope and terms are agreed per project | Regular review and the next task |

## AI Agent Security, Risk and Compliance

An agent acts in your systems with your credentials, so its mistakes are your company's actions. These are the risks we design for, with the source for each. Facts were checked in December 2026; rules and vendor terms change, so we re-check them for every project.

- **Agent-specific attacks.** In December 2025 OWASP published a separate Top 10 for Agentic Applications. Its first three risks are Agent Goal Hijack, Tool Misuse and Identity & Privilege Abuse, all of which the permissions, approvals and limits above are designed to contain.
- **Projects that never pay back.** In June 2025 Gartner predicted that over 40% of agentic AI projects will be cancelled by the end of 2027, citing escalating costs, unclear business value or inadequate risk controls. We start with one task with a measurable result, a cost per task estimate and risk controls in the design.
- **Decisions about people.** GDPR Article 22 gives people the right not to be subject to a decision "based solely on automated processing" that has legal or similarly significant effects, with the right to obtain human intervention. Our agents prepare such decisions for a person; they do not make them.
- **EU AI Act.** High-risk AI systems, such as those used in hiring or credit decisions, must be designed so people can oversee them, including the ability to stop them (Article 14). Regulation (EU) 2026/1744 postponed the high-risk obligations, so we check the current dates for each project. The transparency rules in Article 50 apply from 2 August 2026.
- **US state rules.** Colorado replaced its AI Act with SB 26-189 on automated decision-making technology, signed on 14 May 2026, with core obligations from 1 January 2027. If your agent supports decisions about consumers in a US state, we check the current rules there.
- **Your data and model training.** OpenAI says API data "isn't used for training our models, unless you have explicitly opted in" and may be kept for up to 30 days to identify abuse. Anthropic says it will not use inputs or outputs from its commercial products for training by default and deletes them within 30 days, with some exceptions. We check the current terms for your project and send the model only the data the task needs.
- **Accountability.** Every action has a log entry, every approval a named person, and every agent a named owner on your side.

## After Launch: How to Tell If Your AI Agent Is Working

Your systems, your customers and the AI models all change, so an agent that passed its tests in spring can drift by autumn. These are the measures we review with clients, because each one points to a specific fix:

- **Completion rate:** the share of tasks finished without a person, and the share handed over, by type of case.
- **Overrides:** drafts or proposed actions a person changed or rejected, and why. This is the best guide to what the agent still gets wrong.
- **Failures:** tool errors, timeouts and loops, traced to a cause.
- **Approval load:** how many actions wait for a person, and how long they wait. Too many means the task is too broad; too few may mean the limits are too loose.
- **Cost per task:** model and platform usage per completed task, so a model change or a spike in volume does not surprise you.
- **Test set results:** re-run after every change to tools, instructions or model.

Monitoring and improvement after launch are part of our process, and scope and terms are agreed per project. The agent's code or configuration, instructions, test set and logs belong to you, and you pay platform and AI providers directly.

## Three Common AI Agent Mistakes and How to Avoid Them

These are the reasons AI agents get switched off, or never leave the pilot.

| Mistake | What happens | How to avoid it |
|---|---|---|
| Too much access | The agent can delete, pay or send far more than its task needs, and one bad step does real damage | One tool per job, least privilege, read-only first and approval on risky actions |
| An agent where a workflow would do | Fixed steps run unpredictably and cost more per task than a rule would | Keep fixed steps in a workflow and use the agent only for the step that needs judgment |
| Testing only the demo | It works on five tidy examples and fails on the messy cases that arrive on day one | A test set of real and awkward cases, run repeatedly and after every change |

![Three common AI agent mistakes: too much access, avoided with one tool per job, least privilege, read-only first and approval on risky actions; using an agent where a fixed workflow would do, avoided by keeping fixed steps in a workflow and using the agent only for the judgment step; and testing only the demo, avoided with a test set of real and awkward cases run repeatedly and after every change.](/images/services/ai-agent-development/failure-modes-1920.webp)

## What AI Agent Development Costs

We do not publish fixed prices, because one project is a single triage agent on a tidy inbox and another touches several systems with strict approval rules. Every proposal ties the fee to concrete deliverables: the audit, the design, the build and any ongoing support. Platform and AI usage are paid by you directly to each provider.

What moves the cost:

- **Number of systems and tools.** Each connection needs its own credentials, error handling and tests.
- **How systems can be reached.** A clean API is quick; older systems without one may need integration or RPA work first.
- **Risk of the actions.** Read-and-draft agents are simpler than agents that change records, and approval flows add design and testing.
- **Variety of cases.** A task with many exception types needs a larger test set.
- **Hosting and data rules.** Running in your own cloud account, or keeping data in a region, adds set-up.
- **Platform or custom.** Configuring an agent on a platform you already pay for costs less than a custom build, but limits what it can do.
- **Running cost.** Agents call the model several times per task, so usage per task is estimated in the proposal and tracked after launch.

The cheapest way to find out is the [free automation audit](/free-automation-audit). We look at the task, the systems and the real cases, tell you whether an agent, a workflow or neither is the right answer, and give you a scoped proposal if there is a fit.

## Ways to Work With Us on AI Agents

Every engagement starts with the free audit. Scope and terms are agreed per project.

| Engagement | What you get | Best for |
|---|---|---|
| Free automation audit | A review of the task, systems and real cases, with a plain answer on agent, workflow or neither | Teams that want an outside view before spending anything |
| One-task pilot | An agent for one task in draft-only or approval mode, tested on your real cases, with the log and test results | Companies that want proof before giving an agent more room |
| Platform agent set-up | Tools, permissions, test set and roll-out for an agent on a platform you already license | Teams on Microsoft, Salesforce or a workflow tool that already offers agents |
| Custom agent | A custom agent across several systems, with its own tools, approvals, logging and documentation | Tasks or rules that platform agents do not handle |
| Advisory only | Task selection, tool and permission design and a test set your team can build from. See [AI strategy and advisory](/services/ai-strategy-advisory) | Companies with in-house developers |

## When We Are Not the Right Fit

We would rather say no early than build an agent that has to be switched off. We are probably not the right partner if:

- **You want a "fully autonomous" agent from day one.** We start in draft-only or approval mode and widen with evidence.
- **The agent would need broad admin access.** We build with narrow, separate credentials; we do not hand an agent the keys to everything.
- **The task makes decisions about people.** Hiring, credit, insurance or benefit decisions without a person reviewing each one are not something we build.
- **The process is not settled.** If the steps change every week, write them down and run them by hand first.
- **You need a large multi-agent research programme.** See [multi-agent systems](/products/ai-agents-platforms/multi-agent-systems) and [enterprise AI agents](/products/ai-agents-platforms/enterprise-ai-agents) for what that involves.

## Building It Yourself, Hiring a Freelancer, or Working With Clickmasters

Three common routes to a working AI agent, compared on the points buyers ask about most.

| Route | Strengths | Trade-offs |
|---|---|---|
| Build it with your own developers | Full control, and knowledge stays in-house | The first demo is quick; permissions, approval flows, testing and monitoring take far longer than it suggests |
| Hire a freelancer | Lower day rate, quick start for a prototype | Often stops at the demo. Ask who owns the credentials, the test set, the logs and fixes after launch |
| Work with Clickmasters | Task, tools, permissions, approvals, test set and monitoring designed together, in accounts you own, whichever route fits | Costs more up front than a prototype. Needs time from the person who owns the task |

## Related Services and Guides

- **The wider service:** [AI agents and assistants](/services/ai-agents-and-assistants), and its other parts: [AI chatbot development](/services/ai-chatbots), [AI knowledge assistants](/services/ai-knowledge-assistants), [AI voice agents](/services/ai-voice-agents) and [AI lead generation](/services/ai-lead-generation).
- **When an agent is not the answer:** [AI workflow automation](/services/ai-workflow-automation), [business process automation](/services/business-process-automation), [robotic process automation](/services/robotic-process-automation) and [custom AI development](/services/custom-ai-development).
- **Agent topics in depth:** [AI agents](/solutions/ai-agents), [autonomous AI agents](/products/ai-agents-platforms/autonomous-ai-agents) and [AI agents and platforms](/products/ai-agents-platforms).
- **Platforms:** [n8n](/platforms/n8n-automation-services), [Make](/platforms/make-automation-services), [Zapier](/platforms/zapier-automation-services) and [HubSpot](/platforms/hubspot-automation-services) automation services, and [CRM automation](/solutions/crm-automation).
- **Guides:** [AI agents vs workflow automation](/blog/ai-agents-vs-workflow-automation).

## AI Agent Development Services FAQs

### What is an AI agent?

An AI agent is software that works towards a goal by deciding its next step and using tools, such as searching a CRM, reading an attachment or creating a draft record. Unlike a fixed workflow, it chooses which step comes next. In business use, it works within limits set by people: which tools it has, what each may change and which actions need approval.

### What do AI agent development services include?

Choosing one task and its boundaries, building tools that connect to your systems with narrow access, deciding which actions need approval, writing the instructions, building a test set of real cases, launching in draft-only or approval mode, and monitoring actions, overrides and cost after launch. You own the code or configuration, the test set and the logs.

### What is the difference between an AI agent and workflow automation?

A workflow follows steps you define in advance, so it is predictable and cheap to run. An agent decides its own next step, which helps with messy inputs and exceptions but makes it less predictable. Most good systems combine both: a workflow runs the fixed steps and an agent handles the one step that needs judgment.

### What is the difference between an AI agent and a chatbot?

A chatbot mainly answers questions in a conversation. An agent takes actions in other systems, such as creating a ticket, updating a record or preparing an order. A chatbot can call an agent, and an agent may never talk to anyone. Because agents change things, they need tighter permissions, approvals and testing.

### Can a person approve what the agent does?

Yes, and we build that in from the start. You choose which actions wait for a person, for example payments, deletions, anything sent to a customer, or anything above a value. The person sees the proposed action, the reason and the source data, and can approve, change or reject it. Every decision is logged.

### Which systems can an AI agent connect to?

Anything with an API or a supported connector, such as CRMs, help desks, email, ERPs, databases, spreadsheets and internal tools. Where a system has an MCP server we may use it, after checking what it allows. Systems without an API may need integration or robotic process automation first, which we check in the audit.

### How do you stop an agent doing something harmful?

By limiting what it can do rather than trusting what it decides. Each tool does one job with its own narrow credentials, risky actions need approval, spending and volume have limits, and text from emails or documents is treated as data, never as instructions. We test with attempts to misuse it before launch.

### How reliable are AI agents?

Less reliable than fixed workflows, which is why we test them differently. The same agent can make different choices on the same input, so each test case is run several times and we measure how often it succeeds. Agents start in draft-only or approval mode and get more room only where the results support it.

### Which AI models and frameworks do you use?

We choose per project from models by OpenAI, Anthropic and Google, and from frameworks and platforms that fit your systems and team, rather than a fixed stack. We avoid locking the agent to one model where we can, so it can be moved if prices, quality or terms change. The choice is written into the design for you to approve.

### How much does AI agent development cost?

Cost depends on the number of systems and tools, how they can be reached, how risky the actions are, how varied the cases are, and whether we configure a platform agent or build a custom one. We do not publish fixed prices. The free automation audit ends with a scoped proposal if there is a fit. Platform and model usage are paid by you.

### How long does it take to build an AI agent?

It depends mostly on the systems and how quickly access is granted. One task on a system with a clean API is much quicker than several older systems. We launch in draft-only or approval mode first, so you see real results early. The timeline is agreed in your proposal.

### Who owns the agent and its data?

You do. The code or configuration, instructions, test set and logs are yours, the agent runs in accounts you own or control, and you pay platform and AI providers directly. If you stop working with us, your team or another partner can take it over using the documentation we hand over.

## Start With One Task Your Team Does Every Day

Book a free automation audit. We look at the task, the systems it touches and real examples of the work, then send back whether an agent, a plain workflow or neither is the right answer, what the agent would be allowed to do, and a scoped proposal. If a workflow or a platform you already pay for would do the job, we will tell you. There is no obligation to go further.

**[Book a Free Automation Audit](/free-automation-audit)**
