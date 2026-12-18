# Fact check: support-ticket-triage-automation (16 Dec 2026)

Article: `content/blog/support-ticket-triage-automation.ts`. The article was not edited.
Method: I re-opened every cited URL with WebFetch on 16 Dec 2026 and checked the wording below against the live page. I used `06-evidence.md` only as a lead. WebFetch returns quotes from an extraction tool, so check the wording against the live page before quoting it word for word.

Result: **no must-fix errors**. Every vendor attribution matches its source in meaning. There are **9 should-fix items**: missing plan caveats, generalizations stated as universal, one unsupported number and one unsupported origin claim.

---

## Confirmed claims (ok)

| Article claim | Source wording | Location |
|---|---|---|
| Atlassian: impact = effect on business processes; urgency = how soon it becomes significant; end-of-financial-year example | "Impact measures the effect of an incident on a business' processes." "Urgency is a measure of the time for an incident to significantly impact your business." "a high impact incident may have low urgency if the impact will not affect the business until the end of the financial year." | JSM_PRIORITY, Impact / Urgency sections |
| ServiceNow: priority read-only by default, set from impact and urgency lookup | "By default, the Priority field is read-only and must be set by selecting the Impact and Urgency values." "Priority is calculated according to the following sample data lookup rules" | SN_PRIORITY, Procedure |
| Freshdesk: group level; round-robin, load-based, skill-based; only available agents | "advanced automatic routing is configured at the group level"; methods "Round-robin", "Load-based", "Skill-based"; "Only agents with an Available (online) status are considered." | FD_ASSIGN (plans: Pro, Enterprise) |
| Freshdesk SLA on business or calendar hours | "choose whether SLA should be calculated using Business hours you have set or Calendar hours (24*7)" | FD_SLA |
| Freshdesk Auto Triage: per field, suggest vs apply; rules take precedence | "Choose the Update Type as Manual or Automatic for each field." Manual: "Freddy provides a suggestion, but the agent must click Apply manually." "Automation Rules always take precedence over AI suggestions." | FD_AUTO_TRIAGE |
| Zendesk omnichannel routing: eligible agents, capacity rules | "automatically assigns new and open email, messaging, and call tickets to eligible agents"; capacity rules "limit the amount of work that's assigned to agents at one time" | ZD_ROUTING |
| Zendesk holidays outside business hours | "They will be treated as outside of business hours and not count toward any metrics you measure in business hours." | ZD_HOURS, Holidays |
| Zendesk SLA pause rules | Requester wait time: "It pauses when the ticket has a Pending status." Agent work time: "This metric pauses when the ticket has an On-hold or Pending status." Total resolution time: "It doesn't pause on any ticket status changes, except for when the ticket is changed to the Solved status." | ZD_SLA, Metrics |
| Zendesk automations hourly; no alert at the exact moment of breach | "Automations run once every hour, so an automation can send a notification as close as the hour before or the hour after an SLA breach." "You can't send a notification at the exact moment of an SLA breach..." | ZD_BREACH, Limitations |
| Zendesk confidence field helps agents verify or correct | "Each field has an associated confidence field indicating how likely the classification is accurate." "Confidence fields help agents verify or correct results." | ZD_TRIAGE |
| Zendesk analyzing page: whether to route only High-confidence tickets | "should only tickets with a High confidence level be routed to that group?" (The page asks the question but does not answer it.) | ZD_TRIAGE_REVIEW, workflow design section |
| JSM start, pause and stop conditions | "Set the Start, Pause on (optional), and Stop conditions." | JSM_SLA |
| Salesforce: queue-based vs skill-based are separate models | "Queue-based routing and skill-based routing are two separate models. A work item uses one or the other—never both." | SF_OMNI |
| Salesforce narrow-skills warning | "If your skill requirements are too narrow, you risk a situation where no rep ever qualifies for the work." | SF_OMNI (the article cites it without a link; SF_OMNI is linked in the previous paragraph, which is acceptable) |
| Einstein: pre-select for the agent to confirm; auto-save above a higher threshold | "Agents see a BEST label next to the value and must confirm then save it." "the Automate Value threshold must be higher than the Select Best Value threshold." | SF_EINSTEIN |
| Salesforce milestone actions | "Actions are tied to key moments in a milestone, such as when half the time has elapsed or when a deadline is at risk." | SF_MILESTONES |
| OWASP LLM01 mitigations | "Restrict the model's access privileges to the minimum necessary for its intended operations." "Separate and clearly denote untrusted content to limit its influence on user prompts." "Implement human-in-the-loop controls for privileged operations to prevent unauthorized actions." | OWASP_LLM01, Mitigations 4, 5 and 6 |
| OWASP LLM06 human approval | "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." | OWASP_LLM06, Mitigation |
| Google MLCC, 0.5 threshold | "While 0.5 might seem like an intuitive threshold, it's not a good idea if the cost of one type of wrong classification is greater than the other." | MLCC_THRESHOLD |
| scikit-learn, tune on data not used for training | "You should never use the same data for training the classifier and tuning the decision threshold due to the risk of overfitting." | SKLEARN_THRESHOLD, 3.3.1.2 (the warning is given in the context of `cv="prefit"`; the article's paraphrase is fair) |

**Illustrative labels confirmed.** Each of these is labeled illustrative or as an example:
- the taxonomy table
- the priority model
- the routing decision table
- the escalation sequence ("stages are examples, not an industry standard")
- the confidence bands
- the worked example (in the text and in the table caption)

The metrics table says "no benchmarks implied". The escalation stages are given as a share of the target, not as times, and the article states no SLA times or percentages anywhere.

**UK spellings.** None found. The article already uses US forms: prioritize, normalize, summarizing, analyzing, acknowledgment. "Financial year" stays because it is Atlassian's own wording. Three phrases are optional changes to more common US idioms: "fills in the form" (US: "fills out the form"), "out of hours" (US: "after hours", in the routing table and its fallback column) and "first time" (US: "the first time", in the SLA-breach FAQ).

---

## Should fix

### 1. "All three features depend on the plan or edition you have."
- **Sources.**
  - Zendesk: "Intelligent triage classifications are available on Suite and Support Professional plans and above." "Using them in workflows requires the Copilot add-on."
  - Freshdesk: "Freshdesk Pro/Enterprise or Freshdesk Omni Pro/Enterprise plan."
  - Einstein: Automate Value needs "the paid version of Einstein Case Classification". The Trailhead pages state no edition requirement.
- **Problem.** "Plan or edition" leaves out the Zendesk add-on and the Salesforce paid license. Routing on Zendesk confidence needs the Copilot add-on.
- **Severity.** Should fix.
- **Replacement.** "All three depend on your plan, add-ons or license: Zendesk needs a Professional plan or above, plus the Copilot add-on to use classifications in workflows; Freshdesk Auto Triage needs a Pro or Enterprise plan; and Einstein saves values automatically only in the paid version."

### 2. Freshdesk assignment sentence: no plan caveat
- **Article text.** "In Freshdesk, automatic assignment is configured at the group level, using round-robin, load-based or skill-based methods, and only agents marked available are considered."
- **Source.** The source says "*advanced* automatic routing", and the page lists Pro and Enterprise as the applicable plans.
- **Severity.** Should fix.
- **Replacement.** "In Freshdesk, advanced automatic routing (on Pro and Enterprise plans) is configured at the group level, using round-robin, load-based or skill-based methods, and only agents marked available are considered."

### 3. Zendesk skills routing: plan caveat and precision
- **Article text.** "Zendesk skills routing offers skill timeouts so a ticket does not wait indefinitely for a perfect match."
- **Source.** After a timeout, "the optional skills are dropped". Without a timeout, tickets "remain in the queue indefinitely until an agent with all of the ticket's skills becomes available." Routing on skills is available "On Professional plans and above".
- **Severity.** Should fix (minor).
- **Replacement.** "Zendesk skills routing (Professional plans and above) offers skill timeouts that drop optional skills after a set time, so a ticket does not wait indefinitely for an agent with every skill."

### 4. JSM calendar
- **Article text.** "Jira Service Management lets each SLA define its own start, pause and stop conditions and calendar."
- **Source.** "Under Goals, enter your Work items (JQL), Goal, and Calendar." The calendar belongs to each goal, not to the SLA as a whole. The page covers team-managed projects.
- **Severity.** Should fix.
- **Replacement.** "In Jira Service Management, each SLA has its own start, pause and stop conditions, and each goal within it has its own calendar."

### 5. "IT service management tools have long derived priority from two inputs."
- **Problem.** No source supports "long", which is a historical claim. Both sources describe current behavior only.
- **Severity.** Should fix.
- **Replacement.** "IT service management tools commonly derive priority from two inputs."

### 6. FAQ: "Most help desks support rules, SLA policies, routing settings, APIs and webhooks, and several offer built-in AI classification on some plans."
- **Problem.** "Most" has no support, since only Zendesk, Freshdesk, JSM and Salesforce were checked. SLA policies are plan-dependent too:
  - Zendesk SLA policies are on Growth and above (Suite) or Professional and above (Support).
  - Freshdesk SLA policies are on Growth, Pro and Enterprise; multiple policies, reminders and escalations need Pro.
  - Webhooks were not verified for any vendor.
- **Severity.** Should fix.
- **Replacement.** "Usually, yes. Major help desks such as Zendesk and Freshdesk offer rules, SLA policies, routing settings and APIs, and several offer built-in AI classification, but many of these features depend on your plan. Triage can run inside the help desk, or in a separate workflow that reads and updates tickets through the API. Check which features your plan includes."

### 7. FAQ, automated routing: stated as universal
- **Article text.** "Within that team, the help desk assigns it to an available agent by round-robin, workload or skills."
- **Problem.** These methods are vendor- and plan-specific (Freshdesk Omniroute is Pro and above; Zendesk skills routing is Professional and above). Salesforce uses queue-based or skill-based routing, never both.
- **Severity.** Should fix.
- **Replacement.** "Within that team, the help desk can assign it to an available agent by round-robin, workload or skills, depending on the tool and plan."

### 8. "Take a few hundred representative past tickets"
- **Problem.** "A few hundred" is an unsourced sample size. Vendor minimums differ: Freshdesk recommends at least 2,000 historical tickets for Auto Triage, and Einstein warns when there are fewer than 400 closed cases. Both figures are for training, not for testing.
- **Severity.** Should fix.
- **Replacement.** "Take a representative set of past tickets that the model has not seen, with enough examples in every category to judge it, and with categories agreed by your agents."

### 9. "The word comes from emergency medicine: sort first, then treat."
- **Problem.** No source is cited. The word comes from French *trier* ("to sort"). Its medical use began in battlefield medicine, not emergency medicine.
- **Severity.** Should fix (unsupported origin claim).
- **Replacement.** "The word comes from the French *trier*, to sort, and is best known from medicine: sort first, then treat."

---

## Minor wording (optional)

| Article text | Issue | Suggested replacement |
|---|---|---|
| "Most AI classifiers return a confidence value with each prediction" | A generalization. Language-model outputs often have no calibrated confidence. | "Many AI classifiers return a confidence score with each prediction" |
| "Channel, customer tier, keyword and form-field rules often route a large share of tickets with no AI at all." | Unsupported quantity. | "...can route many tickets with no AI at all." |
| "A ticket assigned fast to the wrong team is slower overall." | Stated as always true. | "...is often slower overall." |
| "Help desks tend to model these as two steps." | Salesforce routes on queue or skills, but this is reasonable as a generalization. | ok as is, or "Many help desks model these as two steps." |
