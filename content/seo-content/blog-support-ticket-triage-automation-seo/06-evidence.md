# 06 — Evidence: Support ticket triage automation

Date checked: 2026-12-16 (every URL below was fetched on this date).

Method and caveats:
- Pages were read with an automated fetch tool that extracts the requested passages. Text inside quotation marks is the wording that tool returned as verbatim. Before publishing, re-open each URL and confirm the exact wording of any quote you use word for word. Vendor help centres change often.
- "Location" gives the section heading the extract reported.
- Nothing here was taken from search snippets or third-party blogs. Search-only leads that were never fetched are listed under "Not verified" at the end and must not be cited.
- Vendor features are plan-dependent. Section 8 collects the plan statements; the article must not assume that any vendor feature is available on every plan.

---

## 1. SLA mechanics

### 1.1 Zendesk: SLA metrics, business vs calendar hours, pause rules
Source: Zendesk help, "Defining SLA policies"
URL: https://support.zendesk.com/hc/en-us/articles/4408829459866-Defining-SLA-policies

| Quote | Location |
|---|---|
| SLA metrics can "use business or calendar hours." | Summary |
| "Optionally, select either calendar hours or business hours for **Hours of operation** for each priority." | Setup, step 9 |
| "First reply time is the time between ticket creation and the first public comment from an agent" | Metrics: First reply time |
| "The first reply time target starts when a customer submits the ticket" | Metrics: First reply time |
| "The requester wait time is the combined total time spent in the New, Open, and On-hold ticket statuses." | Metrics: Requester wait time |
| "It pauses when the ticket has a Pending status." | Requester wait time |
| "Requester wait time starts when the ticket is created and stops once the ticket is solved." | Requester wait time |
| "This metric pauses when the ticket has an On-hold or Pending status." | Agent work time |
| "It pauses when the ticket is changed to the Pending status." | Pausable update |
| "It doesn't pause on any ticket status changes, except for when the ticket is changed to the Solved status." | Total resolution time |
| "Resolution metrics always use the status of the ticket for starting, pausing, and stopping, as opposed to comments." | Resolution metrics |
| "Pick only one resolution time metric: Requester wait time, Agent work time, or Total resolution time." | Resolution metrics |
| "Any time spent in the Solved status is treated as a pause and isn't counted towards the target." | Reopened tickets |
| "Your target status will display the metric closest to becoming breached." | Target status |

Safe to use as: evidence that first-reply and resolution are separate targets; that each target can run on business or calendar hours; and that pausing is tied to status (Pending or On-hold) and differs by metric. Attribute it to Zendesk; do not present it as universal. This page does not define what happens at breach.

### 1.2 Zendesk: business hours, schedules and holidays
Source: Zendesk help, "Setting your schedule with business hours and holidays"
URL: https://support.zendesk.com/hc/en-us/articles/4408842938522-Setting-your-schedule-with-business-hours-and-holidays

| Quote | Location |
|---|---|
| "Your schedule includes a time zone and specific business hours each day in a weekly schedule for Zendesk Support." | What schedules are |
| "You can also set up holidays as exceptions to the business hours set in your schedule." | Holidays |
| "They will be treated as outside of business hours and not count toward any metrics you measure in business hours." | Holidays |
| "You cannot set a partial day holiday." | Holidays |
| "You can create views, SLA policies, triggers, and automations based on your business hours." | SLA / automations |
| "triggers, SLA policies, views, and automations based on business hours will use the schedule applied to the ticket." | Multiple schedules (Enterprise) |
| "On Suite Growth and Professional or Support Professional, you can set only one schedule." | Plan |
| "On Enterprise plans you can set multiple schedules." | Plan |
| "If you set up multiple schedules, the first schedule in the list is your default schedule and applies to all tickets." | Multiple schedules |

Safe to use as: evidence that SLA clocks measured in business hours skip non-working time and holidays, and that the schedule applied to the ticket governs the clock (multi-schedule is Enterprise only).

### 1.3 Zendesk: approaching-breach alerts and their timing limits
Source: Zendesk help, "Workflow: How to alert your team to tickets nearing an SLA breach"
URL: https://support.zendesk.com/hc/en-us/articles/4408820131994-Workflow-How-to-alert-your-team-to-tickets-nearing-an-SLA-breach

| Quote | Location |
|---|---|
| "you'll learn how to create automations that alert your team when an SLA is about to breach" | Intro |
| "The condition **Ticket: Hours until next SLA breach** lets you build an automation" | Workflow |
| "Automations run once every hour, so an automation can send a notification as close as the hour before" | Limitations |
| "You can't send a notification at the exact moment of an SLA breach or use intervals smaller than hourly automations." | Limitations |

The article's worked example uses the value 2 (alert when the breach is less than two hours away).

Safe to use as: evidence that approaching-breach alerting exists and that time-based automations run on a schedule (in Zendesk, hourly), so alerts are not instant. Use this as the source for "set warning lead times wider than the automation interval".

### 1.4 Zendesk: breach-ordered views and breach conditions
Source: Zendesk help, "Using SLA policies"
URL: https://support.zendesk.com/hc/en-us/articles/5604663490458-Using-SLA-policies

| Quote | Location |
|---|---|
| "These columns display the calendar time left before the next target on any given ticket will be breached." | SLA columns |
| "Agents can see these statuses in tickets or in views in the SLA or Group SLA columns." | SLA columns |
| "To make sure the tickets whose targets are most breached or are closest to breaching will get attention first." | Views |
| "You can set up automations based on SLA breach status using two conditions:" (Hours since last SLA breach; Hours until next SLA breach) | Automations |
| "On Enterprise plans, you can create group SLAs, which are separate agreements between your internal teams." | Group SLAs |

Safe to use as: evidence for ordering queues by time to breach and for escalating both before and after a breach.

### 1.5 Freshdesk: SLA targets, business vs calendar hours, reminders and escalations
Source: Freshdesk support, "Understanding SLA Policies" (the "signup after December 2025" version of the page)
URL: https://support.freshdesk.com/support/solutions/articles/37626

| Quote | Location |
|---|---|
| First Response Time: "The time it takes for an agent to send the first reply to a customer after a ticket is created." | SLA targets |
| Every Response Time: "The time taken to respond to each customer message after the first response." | SLA targets |
| Resolution Time: "The total time it takes to fully resolve and close a ticket from the moment it is created." | SLA targets |
| "choose whether SLA should be calculated using Business hours you have set or Calendar hours (24*7)." | Hours |
| Targets can be set in "days, hours, and minutes." | Targets |
| Reminders can be set "from 5 minutes to 4 hours" before the SLA due time. | Reminders |
| Escalations can be set "from immediately (5 minutes) to 1 month." | Escalations |
| Escalation applies "for first response, next response, and resolution time violations." | Escalations |
| Multiple SLA policies are "available starting from the Pro plan in both Freshdesk and Freshdesk Omni." | Plan |
| Reminders are available "from Pro plan onwards". | Plan |

Escalations are also listed from the Pro plan onward. SLA policies are listed for the Growth, Pro and Enterprise plans.

Safe to use as: a second vendor confirming separate first-response, every-response and resolution targets, a business or 24x7 clock, reminders before breach and escalations after a violation. This page does not cover pausing on Pending; see Fetch failures.

### 1.6 Jira Service Management Cloud: start, pause and stop conditions; goals with calendars
Source: Atlassian Support, "Create and edit SLAs in team-managed service projects"
URL: https://support.atlassian.com/jira-service-management-cloud/docs/create-and-edit-slas-in-team-managed-service-projects/

| Quote | Location |
|---|---|
| "Set the **Start**, **Pause on** (optional), and **Stop** conditions." | Steps |
| "These determine the time starts, pauses, and stops for the SLA." | Steps |
| "You can set multiple conditions for each, SLAs will start, pause, or stop" ... "whenever any conditions specified in the SLA configuration are met." | Steps |
| "Under **Goals**, enter your **Work items (JQL)**, **Goal**, and **Calendar**." | Goals |

Safe to use as: evidence that a JSM SLA is defined by start, pause and stop conditions plus goals that each carry a calendar. The fetched page did not include a "waiting for customer" example or a statement about goal-matching order. Do not cite those to this URL.

### 1.7 Salesforce Service Cloud: entitlements, milestones, warnings, business hours
Source A: Trailhead, "Set Up Milestones" (Entitlement Management for Lightning Experience)
URL: https://trailhead.salesforce.com/content/learn/modules/entitlement-management-for-lightning-experience/set-up-milestones

| Quote | Location |
|---|---|
| "milestones represent required steps in your support process." | Milestones |
| an entitlement process is "a customizable timeline of support steps." | Entitlement processes |
| "An entitlement process needs milestones to represent required support steps, otherwise it's just an empty framework." | Entitlement processes |
| A warning action is "a milestone workflow action that warns reps when an open high-priority case is approaching the resolution time limit." | Warning actions |
| "Time Trigger (Minutes) is the number of minutes that reps have to complete the milestone—in other words, how long they have to resolve the case." | Time trigger |
| "Business hours let you specify the hours when your support team is available to serve customers." | Business hours |
| "If you don't set any, your org defaults to 24/7 business hours." | Business hours |

Source B: Trailhead, "Set Up Milestone Actions and Automate Policy Allotment"
URL: https://trailhead.salesforce.com/content/learn/modules/sla-and-entitlements-setup/set-up-milestone-actions-and-automate-policy-allotment

| Quote | Location |
|---|---|
| "Actions are tied to key moments in a milestone, such as when half the time has elapsed or when a deadline is at risk." | Milestone actions |
| "receive a warning email 30 minutes before the 2-hour first response time limit is reached." | Worked example |

Safe to use as: evidence that Salesforce models SLAs as milestones inside entitlement processes, with warning actions before the limit and business hours that default to 24/7. Trailhead is official Salesforce training, not product reference documentation. Neither page defined success or violation actions, and no help.salesforce.com page was fetched.

---

## 2. Routing and assignment

### 2.1 Zendesk omnichannel routing
Source: Zendesk help, "About omnichannel routing"
URL: https://support.zendesk.com/hc/en-us/articles/4409149119514-About-omnichannel-routing

| Quote | Location |
|---|---|
| "Omnichannel routing automatically assigns new and open email, messaging, and call tickets to eligible agents" | What it does |
| "agents can set a single unified status for email, voice, and messaging." | Unified status |
| "You can use capacity rules to limit the amount of work that's assigned to agents at one time." | Capacity |
| "On Professional plans and above, tickets can also be routed based on priority and skills." | Priority and skills |
| "Only tickets with a status of new or open are routed by omnichannel routing." | Statuses |
| "Omnichannel routing uses one or more queues to order and assign tickets to agents" | Queues |
| "a ticket must be assigned to a group to be eligible for routing with omnichannel routing." | Groups (no custom queues) |
| "The availability of omnichannel routing features varies by plan level." | Plan |

The page also reports that routing by SLA breach time is available on the Growth plan and above.

Safe to use as: the core evidence that assignment considers agent status, capacity and (on some plans) skills and priority, and that tickets enter queues or groups before they are assigned to an agent.

### 2.2 Zendesk skills
Source: Zendesk help, "About using skills to route tickets"
URL: https://support.zendesk.com/hc/en-us/articles/5833468891674-About-using-skills-to-route-tickets

| Quote | Location |
|---|---|
| "agents must have skills that match the ticket in addition to having an eligible status" | Skills matching |
| "Skill timeouts reset after the ticket has been assigned to an agent." | Skill timeouts |
| "On Professional plans and above, tickets from all of these channels can also be routed based on priority and skills." | Plan |

The article also says agents need spare capacity for the channel, and that admins can set skill timeouts so tickets are not held indefinitely.

Safe to use as: evidence that skill requirements narrow the pool of eligible agents, and that a timeout guards against tickets waiting forever for a skilled agent.

### 2.3 Freshdesk: round-robin, load-based, skill-based (Omniroute)
Source: Freshdesk support, "Understanding automatic ticket assignment"
URL: https://support.freshdesk.com/support/solutions/articles/196581-understanding-automatic-ticket-assignment

| Quote | Location |
|---|---|
| "Tickets are assigned to available (online) agents within a group in a circular order, ensuring an equally balanced workload." | Round-robin |
| "Tickets are assigned based on the capacity agents can handle across channels." | Load-based |
| "Assign tickets to agents based on their skills." | Skill-based |
| "Omniroute is the routing engine that powers automatic routing." | Omniroute |
| "Only agents with an Available (online) status are considered." | Availability |
| "if an agent has already reached their maximum ticket capacity, they will not receive additional tickets." | Capacity |
| "Since advanced automatic routing is configured at the group level, ensure you have set up the basics before proceeding." | Groups |
| "Advanced automation routing methods are applied within groups." | Groups |

Omniroute plans are listed as "Pro, Enterprise" (Freshdesk and Freshdesk Omni).

Safe to use as: the clearest vendor statement of the two steps: route to a group, then assign within that group by round-robin, load or skills, among online agents with spare capacity.

### 2.4 Salesforce Omni-Channel: queue-based vs skills-based routing
Source: Trailhead, "Improve Work Distribution with Enhanced Omni-Channel"
URL: https://trailhead.salesforce.com/content/learn/modules/enhanced-omni-channel/improve-work-distribution-with-enhanced-omni-channel

| Quote | Location |
|---|---|
| "Queue-based routing and skill-based routing are two separate models." | Queue vs skill |
| "A work item uses one or the other—never both." | Queue vs skill |
| "With queue-based routing, the engine checks queue membership." | Queue vs skill |
| "With skill-based routing, it checks skills." | Queue vs skill |
| "Skill-based routing matches incoming work items to reps who have the specific skills required to handle them." | Skills |
| "If your skill requirements are too narrow, you risk a situation where no rep ever qualifies for the work" | Skills (caution) |
| "Routes the next work item to the rep with the lowest consumed units of capacity." | Capacity |
| "Every rep has two capacities: a primary capacity and an interruptible capacity." | Capacity |

Safe to use as: a vendor-level contrast between queue-based and skills-based models, and the warning about over-narrow skill requirements. Attribute it to Salesforce Enhanced Omni-Channel; it is not a universal rule.

---

## 3. Priority from impact and urgency

### 3.1 ServiceNow: priority lookup rules (Zurich)
Source: ServiceNow docs, Zurich release, IT Service Management > Incident Management, "Define priority lookup rules"
URL: https://www.servicenow.com/docs/r/zurich/it-service-management/incident-management/def-prio-lookup-rules.html

| Quote | Location |
|---|---|
| "These rules ascertain how impact and urgency values combine to determine the priority of each incident." | About this task |
| "Priority is based on impact and urgency, and it identifies how quickly the service desk should address the task." | Field descriptions |
| "By default, the Priority field is read-only and must be set by selecting the Impact and Urgency values." | Procedure |

Sample default lookup (Table 1, as extracted):

| Impact | Urgency | Priority |
|-|-|-|
| 1 - High | 1 - High | 1 - Critical |
| 1 - High | 2 - Medium | 2 - High |
| 1 - High | 3 - Low | 3 - Moderate |
| 2 - Medium | 1 - High | 2 - High |
| 2 - Medium | 2 - Medium | 3 - Moderate |
| 2 - Medium | 3 - Low | 4 - Low |
| 3 - Low | 1 - High | 3 - Moderate |
| 3 - Low | 2 - Medium | 4 - Low |
| 3 - Low | 3 - Low | 5 - Planning |

Safe to use as: the authoritative example of priority derived from an impact x urgency lookup matrix, not typed in directly. Call it a lookup or matrix, not multiplication. The table is ServiceNow's sample; organisations configure their own.

### 3.2 Atlassian: how impact and urgency are used to calculate priority
Source: Atlassian Support, JSM Cloud, "How impact and urgency are used to calculate priority"
URL: https://support.atlassian.com/jira-service-management-cloud/docs/how-impact-and-urgency-are-used-to-calculate-priority

| Quote | Location |
|---|---|
| "Impact measures the effect of an incident on a business' processes. Impact is generally based on how your quality of service is affected." | Impact |
| "Urgency is a measure of the time for an incident to significantly impact your business." | Urgency |
| "For example, a high impact incident may have low urgency if the impact will not affect the business" ... "until the end of the financial year." | Urgency example |
| "Priority is a category that identifies the relative importance of an incident." | Priority |
| "Priority is based on impact and urgency and identifies the required time for actions to be taken." | Priority |
| "Impact and urgency are used to assign a priority in your service space." | Priority |

Safe to use as: plain-language definitions of impact and urgency, and the example of high impact with low urgency, which shows why the two must be separate inputs.

---

## 4. AI classification in helpdesks (confidence, suggestion vs automatic)

### 4.1 Zendesk intelligent triage
Source A: Zendesk help, "Automatically detecting customer intent, sentiment, and language" (the current page content is framed as topic, sentiment and language)
URL: https://support.zendesk.com/hc/en-us/articles/4550640560538-Automatically-detecting-customer-intent-sentiment-and-language

| Quote | Location |
|---|---|
| Classifications are made from "a ticket's subject and the text of the first public comment." | How it works |
| Sentiment: "Feeling of the end user at the time they reached out." | Fields |
| Each field has "an associated confidence field indicating how likely the classification is accurate." | Confidence |
| Confidence fields "help agents verify or correct results." | Confidence |
| "The Zendesk machine learning model automatically classifies your tickets when intelligent triage is turned on." | How it works |
| "Agents can update field values if necessary." | Review |
| "Intelligent triage classifications are available on Suite and Support Professional plans and above." | Plan |
| "Using them in workflows requires the Copilot add-on." | Plan / add-on |

Source B: Zendesk help, "Analyzing intelligent triage classifications"
URL: https://support.zendesk.com/hc/en-us/articles/5201262314266

| Quote | Location |
|---|---|
| "Intelligent triage uses AI to automatically classify new customer support tickets by topic, sentiment, and language." | Intro |
| "First, take a look at the reports you built above and review the High and Medium confidence tickets." | Reviewing confidence |
| "What is the highest level of confidence needed for the workflow to be effective?" | Deciding thresholds |
| "should only tickets with a High confidence level be routed to that group?" | Deciding thresholds |
| "Create a trigger that raises the priority for tickets with certain topics so that agents get to the ticket faster." | Using in triggers |

Safe to use as: a vendor recommending that you review predictions by confidence level, and choose a confidence threshold, before you route on them. Terminology note: the URL slug says "intent", but the fetched text uses "topic". Write "topic (formerly intent)" or just "topic", and do not quote "intent" as the current field name. Neither page defines what High, Medium and Low mean numerically.

### 4.2 Freshdesk Auto Triage (Freddy AI)
Source: Freshdesk support, "Automate Ticket Handling with Auto Triage"
URL: https://support.freshdesk.com/support/solutions/articles/50000002117

| Quote | Location |
|---|---|
| "Auto Triage acts as a digital analyst, evaluating incoming tickets via Email and Portals." | Overview |
| Manual: "Freddy provides a suggestion, but the agent must click Apply manually." | Update type |
| Automatic: "Freddy applies the value in the backend immediately upon ticket creation." | Update type |
| "Auto Triage can predict values for three default ticket fields." (Priority, Group, Type) | Supported fields |
| Recommends "a minimum of 2,000 tickets" of historical data. | Data requirements |
| "Automation Rules always take precedence over AI suggestions." | Precedence |
| "You are on the Freshdesk Pro/Enterprise or Freshdesk Omni Pro/Enterprise plan." | Prerequisites |
| "You have Administrator privileges" | Prerequisites |

Safe to use as: evidence that a vendor lets admins choose, field by field, between suggesting a value and applying it automatically; that deterministic rules override AI; and that the feature needs historical data. This page did not mention a numeric confidence threshold or an add-on requirement.

### 4.3 Salesforce Einstein Case Classification
Source A: Trailhead, "Learn About Einstein Case Classification"
URL: https://trailhead.salesforce.com/content/learn/modules/service_case_class/learn-about-einstein-case-classification

| Quote | Location |
|---|---|
| "For your preferred fields, Einstein recommends the top three values for agents to choose from" | Recommendations |
| "or you can have Einstein select the best value for an agent to confirm." | Select Best Value |
| "For Einstein Case Classification, you can set a threshold where Einstein selects and saves field values automatically." | Automation |
| "To control when Einstein selects or saves field values, set thresholds for prediction confidence." | Thresholds |
| "Einstein Case Classification provides recommendations once, right after a case is created." | Timing |

Source B: Trailhead, "Turn On Einstein Case Classification"
URL: https://trailhead.salesforce.com/content/learn/modules/service_case_class/turn-on-einstein-case-classification

| Quote | Location |
|---|---|
| "To show the field with Einstein's predicted best value already selected, turn on Select Best Value." | Select Best Value |
| "Agents see a BEST label next to the value and must confirm then save it." | Select Best Value |
| "Turn on Automate Value, then drag the slider to choose a prediction confidence threshold for auto-updating the field." | Automate Value |
| "Einstein can update and save the field value without agent review." | Automate Value |
| "the Automate Value threshold must be higher than the Select Best Value threshold." | Thresholds |
| "If you have the paid version of Einstein Case Classification" | Licensing |
| "If you have fewer than 400 closed cases in your segment or example case set" | Data |

Safe to use as: the best vendor example of tiered confidence thresholds: recommend, then pre-select for human confirmation, then auto-save above a higher threshold. Automatic saving is tied to the paid version.

---

## 5. Security: LLMs processing untrusted customer text

### 5.1 OWASP LLM01:2025 Prompt Injection
Source: OWASP Gen AI Security Project, "LLM01:2025 Prompt Injection"
URL: https://genai.owasp.org/llmrisk/llm01-prompt-injection/

| Quote | Location |
|---|---|
| "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways." | Description |
| "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files." | Types |
| "Restrict the model's access privileges to the minimum necessary for its intended operations." | Mitigation |
| "Implement human-in-the-loop controls for privileged operations to prevent unauthorized actions." | Mitigation |
| "Separate and clearly denote untrusted content to limit its influence on user prompts." | Mitigation |

Safe to use as: the definition of prompt injection, and the reason to treat ticket text as untrusted input, keep triage models low-privilege and gate privileged actions behind a human.

### 5.2 OWASP LLM06:2025 Excessive Agency
Source: OWASP Gen AI Security Project, "LLM06:2025 Excessive Agency"
URL: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

| Quote | Location |
|---|---|
| "Excessive Agency is the vulnerability that enables damaging actions to be performed in response to unexpected" ... (the extract was truncated at this point; re-open the page for the full sentence) | Description |
| "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." | Mitigation |
| "Limit the permissions that LLM extensions are granted to other systems to the minimum necessary" | Mitigation |

Safe to use as: support for letting AI triage set fields but not take high-impact actions (refunds, account changes, closures) without approval. Re-fetch the page for the complete definition before quoting it in full.

---

## 6. Classifier thresholds and the precision/recall trade-off

### 6.1 Google Machine Learning Crash Course: Thresholds
Source: Google for Developers, ML Crash Course, "Classification: Thresholds and the confusion matrix"
URL: https://developers.google.com/machine-learning/crash-course/classification/thresholding

| Quote | Location |
|---|---|
| "To make this conversion, you choose a threshold probability, called a classification threshold." | Thresholds |
| "While 0.5 might seem like an intuitive threshold, it's not a good idea if the cost of one type of wrong classification is greater than the other." | Thresholds |
| "Different thresholds usually result in different numbers of true and false positives and true and false negatives." | Effect of threshold |
| "As the threshold increases, the model will likely predict fewer positives overall, both true and false." | Effect of threshold |

### 6.2 Google ML Crash Course: Accuracy, precision, recall
URL: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall

| Quote | Location |
|---|---|
| "Precision is the proportion of all the model's positive classifications that are actually positive." | Precision |
| "increasing the classification threshold tends to decrease the number of false positives" ... "and increase the number of false negatives" | Trade-off |
| "Precision improves as false positives decrease, while recall improves when false negatives decrease." | Trade-off |
| "As a result, precision and recall often show an inverse relationship, where improving one of them worsens the other." | Trade-off |

### 6.3 scikit-learn: Tuning the decision threshold
Source: scikit-learn User Guide, "Tuning the decision threshold for class prediction"
URL: https://scikit-learn.org/stable/modules/classification_threshold.html

| Quote | Location |
|---|---|
| "While these hard-coded rules might at first seem reasonable as default behavior, they are most certainly not ideal for most use cases." | Intro |
| "This emphasis on recall comes, of course, with the trade-off of potentially more false-positive predictions, reducing the precision of the model." | Intro (medical example) |
| "One solution to address the problem stated in the introduction is to tune the decision threshold of the classifier once the model has been trained." | Post-tuning |
| "By default, the balanced accuracy is the metric used but be aware that one should choose a meaningful metric for their use case." | Post-tuning |
| "You should never use the same data for training the classifier and tuning the decision threshold due to the risk of overfitting." | Caveat |

Safe to use as: neutral, authoritative backing for "set the auto-apply threshold from the cost of errors, not 0.5"; "raising the threshold trades recall for precision"; and "tune on held-out data".

---

## 7. Academic review (optional)

"Ticket automation: An insight into current research with applications to multi-level classification scenarios", Expert Systems with Applications, 2023 (ScienceDirect PII S0957417423004864).
- https://www.sciencedirect.com/science/article/pii/S0957417423004864: HTTP 403 Forbidden.
- https://iris.unive.it/handle/10278/5017706 (repository record): HTTP 403.
- https://iris.unive.it/retrieve/183a0af8-4273-4fe7-b537-3bd23594593a/ticket_automation.pdf (open PDF): HTTP 403.

The abstract was not read. Do not quote it. Search snippets suggested its content (authors from Ca' Foscari University of Venice; a finding of more than 28% F1 from embedding choice), but those details are not verified and must not be cited. If the article needs it, open the page in a browser and quote it manually.

---

## 8. Plan-dependency statements (do not assume availability)

| Vendor / feature | Statement | Source |
|---|---|---|
| Zendesk SLA policies | All Suites: "Growth, Professional, Enterprise, or Enterprise Plus"; Support: "Professional or Enterprise" | 1.1 |
| Zendesk multiple schedules | "On Enterprise plans you can set multiple schedules." | 1.2 |
| Zendesk group SLAs | "On Enterprise plans, you can create group SLAs..." | 1.4 |
| Zendesk omnichannel routing | "The availability of omnichannel routing features varies by plan level."; priority and skills routing "On Professional plans and above" | 2.1, 2.2 |
| Zendesk intelligent triage | "available on Suite and Support Professional plans and above"; "Using them in workflows requires the Copilot add-on." | 4.1 |
| Freshdesk SLA | Multiple policies, reminders and escalations from Pro | 1.5 |
| Freshdesk Omniroute | "Pro, Enterprise" | 2.3 |
| Freshdesk Auto Triage | "Freshdesk Pro/Enterprise or Freshdesk Omni Pro/Enterprise plan" | 4.2 |
| Salesforce Einstein Case Classification | auto-save tied to "the paid version of Einstein Case Classification" | 4.3 |

---

## Fetch failures and not-verified items

- Zendesk guessed URLs 4408833009946 (omnichannel) and 4964777090330 (intelligent triage): 404. The correct articles were found and fetched (see above).
- Freshdesk article 37600 (SLA timer off for Pending and custom statuses) and 225301 (custom ticket status) redirect to a login page and could not be read. Search snippets say Freshdesk turns the SLA timer off for Pending and lets admins turn it off for custom statuses such as "Waiting on Customer". This is not verified, so do not cite it. Zendesk (1.1) and JSM (1.6) are the verified sources for pausing.
- Trailhead "Understand Skills-Based Routing" (omni-channel-lex/understand-sbr): 404. Used the Enhanced Omni-Channel unit instead.
- No help.salesforce.com page was fetched; the Salesforce evidence is all from Trailhead.
- Atlassian Server/DC "Setting up SLAs" pages (which, per search snippets, have the "pause while waiting for the customer" example and the "first goal it matches" rule) were not fetched. Do not attribute those statements.
- ScienceDirect and the Venice repository: 403 (section 7).
- OWASP LLM06 definition: the extract was truncated (5.2).
- Third-party blogs (eesel.ai, salesforceben, GitLab handbook) appeared in searches. None were used.
