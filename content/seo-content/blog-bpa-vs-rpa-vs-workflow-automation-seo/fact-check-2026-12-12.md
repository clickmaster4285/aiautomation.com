# Fact-check: bpa-vs-rpa-vs-workflow-automation (12 Dec 2026)

Post: `content/blog/bpa-vs-rpa-vs-workflow-automation.ts`. Read-only check; no repo file edited.
Method: every URL in `sources` was downloaded (curl, IPv4) on 12 Dec 2026 and searched for the exact sentence; one extra Microsoft Learn page was opened for the FAQ claim. All 16 sources opened (none failed).

## Claims

| # | Claim in post (location) | Verdict | Source quote (verbatim) / correction |
|---|---|---|---|
| 1 | IBM: BPA is "a strategy that uses software to automate complex and repetitive business processes" (short answer list) | CONFIRMED | IBM BPA: "Business process automation (BPA) is a strategy that uses software to automate complex and repetitive business processes." |
| 2 | IBM: BPA "is customized to an organization’s needs and can use various technologies, including robotic process automation (RPA), workflow orchestration, business process management (BPM), artificial intelligence (AI) and cloud platforms" | CONFIRMED | IBM BPA: "It is customized to an organization’s needs and can use various technologies, including robotic process automation (RPA), workflow orchestration, business process management (BPM), artificial intelligence (AI) and cloud platforms." |
| 3 | IBM: "RPA falls under the umbrella of BPA, but is focused on automating routine, repetitive tasks that mimic human interactions with software applications, like data entry or transferring data between applications." | CONFIRMED | Identical sentence on IBM BPA page. |
| 4 | IBM: "due to its narrower focus, RPA can often be implemented more quickly than broader BPA initiatives" | CONFIRMED | "Due to its narrower focus, RPA can often be implemented more quickly than broader BPA initiatives." (capital D in source; lower-case mid-sentence is fine) |
| 5 | FAQ paraphrase of IBM "umbrella" sentence | CONFIRMED | Fair paraphrase of #3. |
| 6 | IBM RPA: bots let you "implement bots in situations where you don’t have an application programming interface (API) or the resources to develop deep integrations" | CONFIRMED | IBM RPA: "So, you can implement bots in situations where you don’t have an application programming interface (API) or the resources to develop deep integrations." |
| 7 | UiPath: RPA uses "software robots to automate repetitive, rule-based tasks like data entry and system integration" | CONFIRMED | UiPath: "Robotic process automation (RPA) uses software robots to automate repetitive, rule-based tasks like data entry and system integration." |
| 8 | Zapier: a Zap "is an automated workflow that connects your apps and runs on Zapier on its own" | CONFIRMED | Zapier Help: a Zap is "an automated workflow that connects your apps and runs on Zapier on its own." |
| 9 | Zapier: "A task is the unit Zapier uses to measure usage." (billing table) | CONFIRMED | Zapier Help defines a task as "the unit Zapier uses to measure usage." |
| 10 | FAQ: Zapier "runs workflows called Zaps on its own servers" | WORDING-OFF (minor) | Source says only "runs on Zapier on its own" (no mention of servers). "On its own" there means unattended, not "on Zapier's own servers". Change to: "runs workflows called Zaps on Zapier's platform" (or "in the cloud"). |
| 11 | Zapier blog: "Workflow automation can connect tech stacks and systems via integrations or APIs, move data, and automate tasks; RPA works by mimicking a human’s clicks and keystrokes on the screen." | CONFIRMED | Identical sentence on Zapier blog (straight apostrophe in source). |
| 12 | FAQ: "Zapier itself says RPA is not the same as workflow automation." | CONFIRMED | Zapier blog: "It's worth noting that RPA isn't the same as workflow automation." |
| 13 | "Zapier is not RPA" / does not click through screens (takeaway, FAQ) | CONFIRMED (inference) | Not stated in those words; Zapier blog: Zapier "connects directly to 10,000+ apps, so you can link your tools without mimicking a single click". Acceptable. |
| 14 | Make: "Operations count the activities performed in your scenarios, while credits are what you pay for those activities." | CONFIRMED | Identical sentence on help.make.com/credits-and-operations. |
| 15 | n8n: workflow is "a collection of nodes connected together to automate a process" | CONFIRMED | n8n Docs: "A workflow is a collection of nodes connected together to automate a process." |
| 16 | n8n: "An execution is a single run of a workflow." Can also be self-hosted. | CONFIRMED | n8n Docs (executions): "An execution is a single run of a workflow." Same page: "Paid plans, whether cloud or self-hosted, have an execution limit quota." Note: docs.n8n.io/workflows/executions/ now resolves to docs.n8n.io/build/understand-workflows/understand-executions; old URL still works. |
| 17 | Microsoft: cloud flows are "automated workflows that connect your apps and services" | CONFIRMED | Overview of cloud flows: "Cloud flows are automated workflows that connect your apps and services to help you automate tasks and processes." |
| 18 | Cloud flows started "automatically, instantly, or via a schedule" | CONFIRMED | Types of flows: "Create a cloud flow when you want your automation to be triggered either automatically, instantly, or via a schedule." |
| 19 | Desktop flows "broaden the existing robotic process automation (RPA) capabilities in Power Automate" | CONFIRMED | Intro to desktop flows: "Desktop flows broaden the existing robotic process automation (RPA) capabilities in Power Automate and enable you to automate all repetitive desktop processes." |
| 20 | Desktop flows work an app "by using application UI elements, images, or coordinates" | CONFIRMED | "You can interact with the machine by using application UI elements, images, or coordinates." |
| 21 | Power Automate Premium: $15 per user per month, paid yearly; covers cloud flows and attended desktop flows (RPA) | CONFIRMED | Pricing: "Power Automate Premium $15.00 user/month, paid yearly"; plan text: "Experience the power of automation with cloud flows, attended desktop flows, and process mining for individual users." Features: "Cloud flows (DPA)", "Desktop flows (RPA) in attended mode". (Post omits process mining; not an error.) |
| 22 | Power Automate Process: $150 per bot per month, paid yearly; unattended desktop flows | CONFIRMED | "Power Automate Process $150.00 bot/month, paid yearly"; "Automate core enterprise processes and run unattended automation." Features: "Cloud flows (DPA)", "Desktop flows (RPA) in unattended mode". Optional precision: Process also includes cloud flows. |
| 23 | "a bot can execute one unattended desktop flow run at a time" | CONFIRMED | Footnote 5: "Assigned to a machine, a bot can execute one unattended desktop flow run at a time." |
| 24 | Power Automate Hosted Process: $215 per bot per month, paid yearly; unattended RPA on a Microsoft-hosted VM | CONFIRMED | "Power Automate Hosted Process $215.00 bot/month, paid yearly"; "run unattended automation with a virtual machine managed by Microsoft and hosted on Azure infrastructure." Feature: "Microsoft hosted virtual machine". |
| 25 | FAQ: "In Power Automate, a cloud flow can run alongside a desktop flow in the same process." | CONFIRMED but vague; reword | Not in cited sources. Confirmed by https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows (title "Trigger desktop flows from cloud flows"): "Create a new cloud flow that you'll later use to trigger your desktop flow." and "Desktop flows can contain input and output variables to pass data between desktop and cloud flows." Suggest: "In Power Automate, a cloud flow can trigger a desktop flow and pass data to and from it." Add this URL to `sources`. |
| 26 | UiPath table: workflow automation "Executes in real time."; RPA "Operates at human-like speed." | CONFIRMED | UiPath docs table, Speed row: RPA workflows "Operates at human-like speed."; API workflows "Executes in real time." Caveat: these describe UiPath's own *API workflows* vs *RPA workflows*, not workflow platforms generally; the caption ("UiPath, which sells both, describes the same split") makes that acceptable. |
| 27 | Table "Where it runs": platform's servers / machine or VM with app installed | CONFIRMED (own wording, not UiPath's) | UiPath Runtime row: RPA "Managed robots on virtual or hybrid infrastructure."; API workflows "Serverless". Post's wording is a fair generalisation and is not presented as a UiPath quote. |
| 28 | Table "Reaches the system through": RPA = screen | MINOR WORDING-OFF | UiPath Target row: RPA workflows are "Human-centric automations involving user interfaces (UI) and APIs." API workflows: "System-to-system integrations through APIs." Because the caption ties the table to UiPath, optional fix: RPA cell "Mainly its screen: buttons, fields, menus". |
| 29 | Callout: "UiPath’s documentation lists API workflows and agentic processes alongside RPA workflows." | CONFIRMED | The same Studio Web user guide (navigation on the cited page) has the sections "Agentic processes", "About agentic processes", "Creating an agentic project"; the cited page compares "RPA workflows" and "API workflows". The cited page body itself does not mention agentic processes; optionally also cite https://docs.uipath.com/studio-web/automation-cloud/latest/user-guide/about-agentic-processes |
| 30 | Blue Prism presents itself as SS&C Blue Prism, platform SS&C WorkHQ | CONFIRMED | blueprism.com title: "Agentic Automation Company ... SS&C Blue Prism"; "SS&C WorkHQ: The Enterprise Platform for All Automated Work". |
| 31 | Automation Anywhere leads with "agentic process automation" | CONFIRMED | Site description: "Discover the unparalleled capabilities of our Agentic Process Automation System, enriched with Agentic Process Automation (APA)..." Nav: "Agentic process automation (APA)". |
| 32 | Tungsten Automation, formerly Kofax, announced its change of name in January 2024 | CONFIRMED | Tungsten About: "Tungsten Automation, formerly Kofax, ..." and "In January 2024, we announced our decision to evolve from Kofax to Tungsten Automation." |

## Generic or unsourced claims (no primary source)

| Claim | Assessment | Suggested wording |
|---|---|---|
| "Screens change more often than APIs, so bots usually need more upkeep" (takeaway, maintenance list, FAQ) | Unsourced opinion stated as fact. Widely held, but no source in `sources`. | "Screens tend to change without notice, while APIs are usually versioned, so bots often need more upkeep." Apply in all three places. |
| "unattended RPA is usually charged per bot" (billing para, FAQ) | Supported only for Power Automate (per bot). "Usually" across vendors is unsourced. | "Unattended RPA is often charged per bot (Power Automate charges per bot per month)". |
| "Workflow automation is usually faster and more robust where an API exists" (FAQ) | Opinion; "faster" partly supported by UiPath speed row. Acceptable. | Optional: "is usually quicker and less fragile". |
| "For most steps in modern cloud apps, workflow automation costs less to run and to maintain" (FAQ) | Unsourced opinion. | "...usually costs less to run and maintain". |
| "Platforms keep a run history and can alert someone when a run fails" | Generic; true of Zapier/Make/n8n/Power Automate but not sourced. Low risk. | Keep, or "Most platforms keep...". |
| "Most of the confusion in the articles that rank for these terms comes from treating them as rivals" (intro) / "Comparisons rarely mention cost" | Editorial opinion about SERP; unverifiable but framed as observation. Low risk. | Optional: "Much of the confusion...". |
| "It happens a few times a month → ... build and upkeep will cost more than the time saved" | Stated as certain. | "will usually cost more". |

## Clickmasters claims

- No prices, durations, statistics, client names, results or certifications for Clickmasters. The invoice example is explicitly labelled "an illustration, not a client case". Free automation audit is a service mention only.
- "This is the shape of most [invoice automation] we see" (Built as BPA section): an unsupported company-experience claim (implies a body of client work). Recommend: "This is a common shape for [invoice automation]" or "This is how [invoice automation] is usually structured".
- "it is the only one of the three in which someone owns the outcome": opinion, internally consistent with the post's definition; acceptable.

## Required changes

1. FAQ "Is Zapier RPA?": replace "runs workflows called Zaps on its own servers" with "runs workflows called Zaps on Zapier's platform" (source: "runs on Zapier on its own" means unattended, not own servers).
2. FAQ "Can RPA and workflow automation be used together?": replace last sentence with "In Power Automate, a cloud flow can trigger a desktop flow and pass data to and from it." and add source `Microsoft Learn: Trigger desktop flows from cloud flows`, https://learn.microsoft.com/en-us/power-automate/desktop-flows/trigger-desktop-flows, checked 2026-12-12.
3. "This is the shape of most invoice automation we see" -> "This is a common shape for invoice automation" (remove implied company experience).
4. Soften "screens change more often than APIs, so bots usually need more upkeep" in the key takeaway, the "What breaks" list and the "Which is cheaper" FAQ (see wording above).
5. Soften "unattended RPA is usually charged per bot" to "often charged per bot (Power Automate charges per bot)" in the billing paragraph and the FAQ.
6. Optional: comparison table RPA "Reaches the system through" -> "Mainly its screen: buttons, fields, menus" (UiPath says RPA workflows involve "user interfaces (UI) and APIs").
7. Optional: add https://docs.uipath.com/studio-web/automation-cloud/latest/user-guide/about-agentic-processes to `sources` for the agentic-processes callout claim (currently supported only by the cited page's navigation).
8. Optional: Power Automate Process row could read "Cloud flows and unattended desktop flows (RPA)" to match the pricing page features.

All 30+ double-quoted quotations were found verbatim in their sources (apostrophe style aside). All prices match the pricing page as published 12 Dec 2026.
