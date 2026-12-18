# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 11 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (32 entries).

## Notes

- Not stated (unverified on 11 Dec 2026): BPMN or DMN version numbers and OMG/ISO details (blocked), which definition Power Automate uses for in-flight runs, Nintex and Kissflow features, Pega Blueprint speed claims.
- The UK late-payment reforms are stated as planned only; no commencement date is given.
- Form I-9 timing is quoted from USCIS.
- help.sap, developer.salesforce and pcaobus were blocked and are not used.

## Appendix A · Vendor facts

# Business process automation software: vendor and standard facts

Rules followed: primary pages only, verbatim quotes in double quotes, anything else marked (paraphrase). No prices. Where only a search snippet was seen, the fact is marked UNVERIFIED.

---

## 1. Standards: BPMN 2.0 and DMN (OMG)

All omg.org and iso.org pages returned HTTP 403 to the fetcher, so none of these could be read in full. The facts below come from search-result snippets of omg.org pages. **Treat all of them as UNVERIFIED** until someone opens them in a browser.

- **BPMN version:** BPMN 2.0.2, document formal/13-12-09. The OMG index lists it as "December 2013" and the About page gives "Publication Date:: January 2014". Source: "About the Business Process Model and Notation Specification Version 2.0.2", https://www.omg.org/spec/BPMN/2.0.2/About-BPMN (UNVERIFIED snippet)
- **ISO edition:** the snippet says BPMN 2.0.2 "has also been published as an ISO/IEC International Standard, ISO/IEC 19510:2013". (UNVERIFIED snippet; iso.org/standard/62652.html returned 403)
- **What 2.0.2 changed:** the snippet says "Version 2.0.2 contains a minor change to Clause 15." (UNVERIFIED snippet)
- **DMN:** DMN 1.5, formal/24-01-01, "Release Date January 2024". Its decision logic level covers "decision tables, a subset of FEEL for decision tables, and the full syntax and semantics of FEEL". Source: https://www.omg.org/spec/DMN/1.5/About-DMN and https://www.omg.org/spec/DMN/1.5/PDF (UNVERIFIED snippet)
- **Possible recent change:** snippets suggest OMG lists DMN 1.6 with a September 2026 adoption date and a 1.7 beta at https://www.omg.org/spec/DMN. (UNVERIFIED, so do not state a "latest DMN version" without checking.)
- I could not get a verbatim "what BPMN standardises" sentence from a primary page. Safe paraphrase for the page: BPMN is OMG's graphical notation for business process models, and DMN is OMG's notation for decisions, including decision tables. (paraphrase)

---

## 2. Camunda 8 (docs.camunda.io, version 8.10 docs; pages show no last-updated date, footer reads "Copyright © 2026 Camunda")

**User tasks, Tasklist and forms.** Page: "User tasks", https://docs.camunda.io/docs/components/modeler/bpmn/user-tasks/
- "A user task is used to model work that needs to be done by a human"
- Assignment: "User tasks support specifying assignments, using the `zeebe:AssignmentDefinition` extension element." Assignee "Specifies the user assigned to the task." Candidate groups "Specifies the groups of users that the task can be assigned to."
- Caveat: "Candidate users and candidate groups are not used by current Tasklist releases for task visibility or assignment." (paraphrase: access is now controlled by authorizations)
- Due and follow-up dates: "Specifies the due date of the user task." / "Specifies the follow-up date of the user task."
- Forms: "A user task typically includes a form." Forms "can either be displayed in Tasklist, or handled by a custom application."

**Timer events.** Page: "Timer events", https://docs.camunda.io/docs/components/modeler/bpmn/timer-events/
- "Timer events are events triggered by a defined timer."
- Timers can be a date, a duration or a cycle, all in ISO 8601 (paraphrase). Example duration: `PT10M`. Example cycle: `R5/PT10S`.
- Interrupting boundary timers are "often used to model timeouts". (paraphrase: a non-interrupting boundary timer can notify someone, for example support, when work runs past an hour, without stopping the task. This is the BPMN pattern for SLA escalation, but the page does not use the word "SLA".)

**Versioning running instances.** Page: "Versioning process definitions" (best practices), https://docs.camunda.io/docs/components/best-practices/operations/versioning-process-definitions/
- "By default, running instances will continue to run on the basis of the version they started with"
- "You can run several versions of a model in parallel."
- "The process engine is able to manage running instances based on different process definitions in parallel."

**Process instance migration.** Page: "Process instance migration", https://docs.camunda.io/docs/components/concepts/process-instance-migration/
- "Process instance migration fits a running process instance to a different process definition."
- Limits: "Process instance migration can only migrate active process instances"; "All active elements require a mapping."; "The number of active elements cannot be changed."

**Optimize (process reporting).** Page: "What is Optimize?", https://docs.camunda.io/docs/components/optimize/what-is-optimize/
- "Optimize offers business intelligence tooling for Camunda enterprise customers."
- Users can "independently analyze reports and dashboards, gaining actionable insights without affecting runtime."
- (paraphrase) Examples include heatmaps of instance durations, for finding bottlenecks.

**Camunda 7 Community Edition end of life (changed 2025).** Page: "Migrating Solutions from Camunda 7 to Camunda 8—A Strategy Update", Camunda blog, posted 28 Feb 2025, https://camunda.com/blog/2025/02/migrating-solutions-camunda-7-camunda-8-strategy-update/
- "Camunda 7 CE (Community Edition) will reach EOL in October 2025, with a final release (v7.24) on Oct 14, 2025."
- "Camunda 7 EE (Enterprise Edition) customers will continue to receive security patches and bug fixes until at least 2030."
- As of Dec 2026, Camunda 7 CE is past end of life.

---

## 3. Microsoft Power Automate (learn.microsoft.com)

**Run duration limit and what happens when it is reached.** Page: "Limits of automated, scheduled, and instant flows", updated_at 2026-11-11, https://learn.microsoft.com/en-us/power-automate/limits-and-config
- Run duration "30 days": "Run duration is calculated using a run's start time and includes flows with pending steps like approvals. After 30 days, any pending steps time out."
- Run retention in storage: "30 days".
- "Outbound asynchronous request | Configurable up to 30 days"
- Limits apply per version: "Because these limits are for a single version, if you update your flow, it resets the limits." (Note: this is about throughput limits. It is not a statement about which definition in-flight runs use. I found no documented statement on that.)

**Long-running approvals workaround.** Page: "Create and test an approval workflow with Power Automate", updated_at 2026-12-01, https://learn.microsoft.com/en-us/power-automate/modern-approvals
- "If your flow might run for more than 30 days, store your approvals in Microsoft Dataverse. This lets you create flows that act on responses to approval requests, even after the original flow run times out."
- "To do this, use two flows, one to send an approval request, and the other to run business logic on the responses to the approval request, based on the **Create an approval (v2)** action."
- "Approvers can respond to requests from their email inbox, the approvals center in Power Automate, or the Power Automate app."

**Sequential approvals.** Page: "Manage sequential approvals with Power Automate", updated_at 2026-11-25, https://learn.microsoft.com/en-us/power-automate/sequential-modern-approvals
- "Some workflows require pre-approval before the final approver is required to sign off."

**Parallel approvals.** Page: "Create parallel approval workflows", updated_at 2026-10-29, https://learn.microsoft.com/en-us/power-automate/parallel-modern-approvals
- "In a parallel approval workflow, multiple people are required to approve items such as invoices, purchase orders, vacation requests, and others. Each person's approval is independent of all other approvers."

**Process mining.** Page: "Overview of process mining in Power Automate", updated_at 2026-09-01, https://learn.microsoft.com/en-us/power-automate/process-mining-overview
- "By extracting event data from your system of records, it visualizes the processes happening in your organization, allowing you to customize your process mining reports, compare processes, determine the root cause of inefficiencies, and monitor KPIs."

**Copilot changes (retired 30 Nov 2026).** Page: "Important changes (deprecations) coming in Power Platform", updated_at 2026-11-23, https://learn.microsoft.com/en-us/power-platform/important-changes-coming
- "On November 30, 2026, Microsoft retires Copilot in the designer for all customers in cloud flows and agent flows."
- "On November 30, 2026, **Describe it to design it** in Power Automate retires for all customers."
- Replacement: "use the **Power Automate plugin** in a supported AI assistant that your organization approves, such as GitHub Copilot."
- Existing flows are not affected: "This retirement doesn't delete, move, or change existing cloud flows or agent flows".
- Also from the release plan (search snippet only, UNVERIFIED): 2026 release wave 1 adds an "agent node" in Copilot Studio agent flows, with GA listed for Sep 2026. Source: https://learn.microsoft.com/en-us/power-platform/release-plan/2026wave1/

---

## 4. Case management suites (Pega, Appian, ServiceNow)

**Pega: stages, processes, steps.** Page: "Case Lifecycle" (v7), Pega Academy, https://academy.pega.com/topic/case-lifecycle/v7
- "Stages define the top-level organization of actions that your business processes."
- "Processes contain a series of Tasks, or Steps, that users complete as they work on the case."
- "A Step is either a user action or automated action within a Process performed by the application."

**Pega: SLAs, goals and deadlines.** Page: "Managing work deadlines" (v1), Pega Academy, https://academy.pega.com/topic/managing-work-deadlines/v1
- "Service-Level Agreements (SLAs) establish work completion deadlines for Cases."
- Example: "The passed deadline interval is 24 hours and is set to repeat 10 times."
- "Service-Level Agreements can incorporate escalation actions when a Goal, Deadline, or Passed Deadline interval is missed."
- "Notifications of the missed event can be sent to the end-user who is assigned the current Assignment."
- "The Assignment can be reassigned to another specific end-user or Work Queue."
- Caveat: Pega Academy is the vendor's training site, not product reference docs. The docs.pega.com pages did not turn up in search.

**Appian Case Management Studio (version 26.10).** Page: "How to Create Case Categories and Case Types", https://docs.appian.com/suite/help/26.10/creating-case-categories-and-case-types.html
- A case type is "a smaller container within a case category" (paraphrase: it holds the data, tasks, automations and workflow for one kind of case).
- SLA: the Days field lets you "set the number of days after the case is originally submitted for the due date." Option: "Calculate the due date using business days" (paraphrase: this excludes weekends and holidays).
- Assignment routing types: Round Robin, Workload Balance, Shared Queue (paraphrase).
- "Case assignment automation rules are separate from workflow automations and task assignment rules."

**ServiceNow Playbooks (Zurich release; renamed in Xanadu).** Page: "Playbook", https://www.servicenow.com/docs/r/zurich/build-workflows/workflow-studio/process-automation-designer.html
- "A playbook is a ServiceNow AI Platform® representation of a cross-enterprise business process for your organization."
- "A stage is a grouped sequence of activities in a playbook."
- "An activity defines the Workflow Studio content that powers the playbook's automation."
- Rename: "Processes are now called Playbooks" (Xanadu). The tool was formerly called Process Automation Designer. (paraphrase: the URL slug still says process-automation-designer)

Not researched (time): Nintex, Kissflow.

---

## 5. App-connector tools: limits on long-running work

**Zapier Delay.** Page: "Add delays to Zaps", Zapier Help, updated December 1, 2026, https://help.zapier.com/hc/en-us/articles/8496288754829-Add-delays-to-Zaps
- "Tasks can be held for a maximum time of one month (30 days)."
- "If you change any part of your Classic Zap during a delay, your Classic Zap will not continue once the Classic Zap resumes."
- "Any actions scheduled to run while a Classic Zap is off won't run when you turn your Classic Zap on again."

**Zapier Human in the Loop.** Page: "Request approval to keep your workflow running with Human in the Loop", updated December 01, 2026, https://help.zapier.com/hc/en-us/articles/38731463206029-Request-approval-to-keep-your-workflow-running-with-Human-in-the-Loop
- The action "pauses your Classic Zap run and requests one or more reviewers to approve, decline, or change data" (paraphrase: before the Zap continues).
- Plans: Professional, Team and Enterprise. Not available on Free. (paraphrase)
- On timeout: "Skip and continue" or "End run". Units: minutes, hours, days or weeks. The page states no maximum wait.
- "Reviewers must have a Zapier account." "Only one user can complete a review."

**Make scenario run limit.** Page: "Fix errors and warnings", Make Help Center (created 2025-02-03, no updated date), https://help.make.com/fix-errors-and-warnings
- ExecutionInterruptedError happens "when the scenario runs for more than 45 minutes (10 minutes for the Free subscription)"
- Correction: the brief's "40 minutes" figure comes from community forum posts. The current help centre says 45 minutes. "40" appears in the docs only as seconds, for module request timeouts (UNVERIFIED snippet).

**Make Sleep module.** Page: "Tools", Make Help Center, https://help.make.com/util
- "Allows you to delay the scenario flow for up to 300 seconds (5 minutes)."
- "If you wish to pause the flow for longer periods of time, we suggest splitting your scenario into two scenarios."

**n8n Wait node.** Page: "Wait", n8n Docs, https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/
- Resume options: "Wait for a certain amount of time." / "Wait until a specific date and time to continue." / "The node waits until it receives an HTTP call." / "The node waits until it receives a form submission."
- "For wait times less than 65 seconds, the workflow doesn't offload execution data to the database." (paraphrase: longer waits are saved to the database and reloaded when the workflow resumes)

**n8n human approval.** Page: "Slack Approvals", n8n Docs, https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.slack/approvals
- "With the **Message** > **Send and Wait for Response** operation, approvers can approve or decline directly inside Slack."
- Snippet-only (UNVERIFIED): the Gmail and Outlook nodes have a "Send and Wait for Approval" operation, and the docs suggest "For more complex approvals, consider using the Wait node." n8n 2.6+ can require human approval before an AI Agent runs a specific tool.

**n8n execution timeout (self-hosted).** Page: "Execution timeout", https://docs.n8n.io/hosting/configuration/configuration-examples/execution-timeout/
- "A workflow times out and gets canceled after this time (in seconds)." `EXECUTIONS_TIMEOUT` default is `-1` (paraphrase: no timeout by default). The page does not say whether time spent in a Wait counts.

---

## 6. Editing a workflow while runs are in progress

- **Camunda 8:** running instances stay on their start version by default, and migration is optional (quotes in section 2).
- **Zapier Classic Zaps:** "Only one draft can exist at a time." "Edit the draft while the Classic Zap continues to run." "Steps associated with a Classic Zap that has changed significantly will not replay." Page: "Create Zap drafts and versions", updated December 8, 2026, https://help.zapier.com/hc/en-us/articles/9693520498445-Create-Zap-drafts-and-versions. Plus the Delay rule above: if you change a Classic Zap during a delay, it does not continue.
- **Zapier Next Gen Zaps (NEW in 2026):** "A run that already started stays on the version it started on, so publishing does not interrupt work in progress." Next Gen Zaps can hold several drafts. A published version "cannot be changed or deleted" (paraphrase of: a version is a published snapshot that cannot be changed or deleted). Page: https://docs.zapier.com/zaps/create-zap-drafts-and-versions (moved from help.zapier.com; no date shown). The page does not define "Next Gen Zap".
- **Power Automate:** I found no documented statement on which definition in-flight runs use. Do not claim one.

---

## 7. AI agents inside process orchestration (vendor statements)

- **Camunda** ("AI agents", docs 8.10, https://docs.camunda.io/docs/components/agentic-orchestration/ai-agents/):
  - "An AI agent is an addressable execution of an LLM-driven loop with shared memory context across iterations."
  - "Decision-making and execution are intentionally split."
  - "The LLM chooses a path from the allowed options, while Camunda enforces process boundaries and execution reliability."
  - These are factual architecture statements, not performance claims.
- **Appian** ("Use AI Agents in a Process", 26.10, https://docs.appian.com/suite/help/26.10/use-agents-in-a-process.html):
  - "You can run an AI agent from any process model using the Execute AI Agent smart service."
  - The page says nothing about human review.
  - Snippet (UNVERIFIED): the Agent Studio capabilities are "included in Appian's advanced and premium capability tiers".
- **Pega GenAI Blueprint** ("Pega GenAI Blueprint for accelerated application design", Pega Academy, https://academy.pega.com/topic/pega-genai-blueprint-accelerated-application-design/v1):
  - It generates Case Types, Case Life Cycles, Case Type Data Models, data objects and Personas (paraphrase of a list).
  - MARKETING CLAIM: "Blueprint reduces the application design process from weeks to just a few days or hours in some scenarios." The page gives no evidence.
  - MARKETING CLAIM: "Blueprint is the fastest way to convert the business processes..."

---

## Blocked/failed loads
- https://www.omg.org/spec/BPMN (403)
- https://www.omg.org/spec/DMN (403)
- https://www.iso.org/standard/62652.html (403)
- https://www.bpmn.org/ loaded (it is OMG's site) but has no content: no definition, version or date.
- https://camunda.com/blog/2025/02/camunda-7-community-edition-end-of-life/ (404; used the strategy-update post instead)
- https://docs.n8n.io/flow-logic/human-in-the-loop/ (404)
- https://help.make.com/scenario-settings loaded, but it states no time limit.
- Not attempted: Nintex, Kissflow, ServiceNow Workflow Data Fabric.


## Appendix B · Rules

Researched 11 Dec 2026

# BPA software page: rules and standards that shape end-to-end processes

Quotes are verbatim unless marked (paraphrase). The WebFetch tool returned some quotes in fragments. Where a fragment is joined, the joins are marked with " ... ".

## 1. Process records and audit evidence

### F1. SEC Regulation S-K Item 308: management's report on internal control over financial reporting (17 CFR 229.308)
- Source: 17 CFR 229.308, official CFR text on govinfo.gov (US GPO), 2024 annual edition. eCFR redirected to a bot block, so govinfo was used instead.
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title17-vol3/xml/CFR-2024-title17-vol3-sec229-308.xml
- Quote (a): "Provide a report of management on the registrant's internal control over financial reporting ... (as defined in § 240.13a-15(f) or § 240.15d-15(f) of this chapter) that contains:"
- Quote (a)(3): management "is not permitted to conclude that the registrant's internal control over financial reporting is effective" if one or more material weaknesses exist. (Partial quote with surrounding paraphrase.)
- (a)(1) requires a statement of management's responsibility for "establishing and maintaining adequate internal control" over financial reporting. (Partial quote.)
- Use on page: for listed companies, approval steps such as invoice approval are internal controls. Management must report on them, so a process tool's audit trail serves as evidence. Do NOT say SOX requires any particular software.

### F2. COSO Internal Control – Integrated Framework (coso.org)
- Page: "Internal Control", COSO. URL: https://www.coso.org/internal-control. Footer © 2023.
- Quote: the framework was "originally issued in 1992 and refreshed in 2013" (the page calls it ICIF-2013).
- The page lists supporting publications (paraphrase): an RPA guidance document (2024) and a Generative AI document (2026). The 2026 GenAI guidance is new, so flag it.
- RPA guidance page: https://www.coso.org/rpa-icif. Title: "Achieving Effective Internal Control Over Robotic Process Automation: Integrating RPA Governance with the COSO Internal Control Integrated Framework (ICIF)". Quote: it "provides essential guidance for integrating RPA governance requirements with the COSO Internal Control Integrated Framework".
- NOT VERIFIED: the wording of Principle 10 (control activities). It is not on any public coso.org page that loaded. Do not quote it.

## 2. Customer onboarding (KYC)

### F3. UK Money Laundering Regulations 2017, reg 28 (customer due diligence)
- Source: legislation.gov.uk, S.I. 2017/692 reg 28, Latest available (Revised). Up to date with changes in force on or before 08 Dec 2026. Last amendment to reg 28 is dated 18/11/2025.
- URL: https://www.legislation.gov.uk/uksi/2017/692/regulation/28
- Quote 28(2)(a): "identify the customer unless the identity of that customer is known to, and has been verified by, the relevant person;"
- 28(2)(c): "assess, and where appropriate obtain information on, the purpose and intended nature" of the business relationship or occasional transaction. (Partial quote.)
- Quote 28(11): "The relevant person must conduct ongoing monitoring of a business relationship, including—"
- Recent change: the changes-yet-to-be-applied list shows S.I. 2026/621 inserting a new reg 34A and Sch 6 para 7(ga). This does not alter reg 28(1), (2) or (11). The MLRs were amended in 2025 and again in 2026.

### F4. US FinCEN CDD rule, 31 CFR 1010.230 (beneficial ownership of legal entity customers)
- Source: official CFR text on govinfo.gov, 2024 edition, 31 CFR 1010.230. eCFR was bot-blocked.
- URL: https://www.govinfo.gov/content/pkg/CFR-2024-title31-vol3/xml/CFR-2024-title31-vol3-sec1010-230.xml
- Quote (a): "Covered financial institutions are required to establish and maintain written procedures ... that are reasonably designed to identify and verify beneficial owners of legal entity customers ... and to include such procedures in their anti-money laundering compliance program"
- (b)(1), paraphrase: identify the beneficial owners when a new account is opened. (b)(2), paraphrase: verify them using risk-based procedures.
- Caution: this is the 2024 annual edition. No check was made for amendments in 2025–2026. The Corporate Transparency Act BOI reporting changes of 2025 are a separate rule (1010.380), so do not mix them up.

## 3. Invoice approval and late payment

### F5. UK Late Payment of Commercial Debts (Interest) Act 1998, s.4
- URL: https://www.legislation.gov.uk/ukpga/1998/20/section/4 (Latest available, Revised). Last amendment 24/02/2025, to s.4(8). Page note: "There are currently no known outstanding effects".
- Quote s.4(1): "Statutory interest runs in relation to a qualifying debt in accordance with this section (unless section 5 applies)."
- Quote s.4(2): "Statutory interest starts to run on the day after the relevant day for the debt, at the rate prevailing under section 6"
- s.4(2H) defines "The relevant 30-day period". Paraphrase: where no payment date is agreed, the relevant day is the end of a 30-day period from the later of performance or notice of the debt.

### F6. Reporting on Payment Practices and Performance (Amendment) Regulations 2025 (S.I. 2025/75): ENACTED
- URL: https://www.legislation.gov.uk/uksi/2025/75/made
- Quote reg 1(2): "These Regulations come into force on 1st March 2025."
- Reg 1(4): applies to company financial years "beginning on or after 1st April 2025." (Partial quote.)
- Quote, inserted reg 6A: "A qualifying construction contract is a relevant contract which satisfies the conditions in paragraphs (2) and (3)." The amendment brings retention payments into scope (per the search summary of the Explanatory Memorandum, so treat that as unverified).

### F7. Companies (Directors' Report) (Payment Reporting) Regulations 2025 (S.I. 2025/1152): ENACTED, NEW
- URL: https://www.legislation.gov.uk/uksi/2025/1152/made. Made 30 Oct 2025.
- Quote reg 1(2): "These Regulations come into force on 1st January 2026."
- Quote Sch 7 Pt 9 para 28(1): "the directors’ report for a financial year must contain the information specified by sub-paragraphs (2), (3) and (4)."
- (paraphrase) The report must cover: standard payment terms in days; the average number of days taken to pay; the share and value of payments made within 1–30, 31–60 and 61+ days; and the payments not made within the agreed period. It applies to large companies, with exemptions for the first financial year, medium-sized years and some subsidiaries.

### F8. UK late-payment reforms (consultation July 2025, response March 2026): ANNOUNCED, NOT ENACTED
- Consultation page: https://www.gov.uk/government/consultations/late-payments-tackling-poor-payment-practices. Published 30 Jul 2025. Open 31 Jul to 23 Oct 2025. Response added 24 Mar 2026. Annex 2 added 24 Jul 2026.
- Response, web version: https://www.gov.uk/government/consultations/late-payments-tackling-poor-payment-practices/outcome/late-payment-consultation-time-to-pay-up-government-response-web-version (Updated 24 July 2026)
  - "It is our intention to take forward stricter maximum payment terms, limited to 60 days."
  - "we intend to make it a requirement that all commercial contracts will contain a right to statutory interest"
  - "We intend to introduce a time limit for raising disputes."
  - "We intend to provide the SBC with the power to investigate, compel disclosure of information,"
  - "We intend to take forward legislation as soon as Parliamentary time allows."
  - The 60-day cap is to start "no earlier than 2027". (Partial quote.)
- PAGE RULE: present these only as planned. As of the gov.uk pages checked (latest dated 24 Jul 2026), no enacting legislation was shown. There was no check of whether a Bill has since been introduced.

### F9. EU Late Payment Directive 2011/7/EU, Art 3(5)
- EUR-Lex returned empty pages twice. The text was taken from the UK National Archives copy instead: https://www.legislation.gov.uk/eudr/2011/7/article/3. That copy reflects the EUR-Lex text as at 31 Dec 2020, which is fine because Art 3(5) has not been amended.
- Quote: "Member States shall ensure that the period for payment fixed in the contract does not exceed 60 calendar days, unless otherwise expressly agreed in the contract and provided it is not grossly unfair to the creditor within the meaning of Article 7."
- Note: the EU proposed a Late Payment Regulation in 2023 to replace the Directive. Its status was NOT verified, so do not state it.

## 4. Employee onboarding

### F10. UK Employment Rights Act 1996, s.1 (written statement of particulars)
- URL: https://www.legislation.gov.uk/ukpga/1996/18/section/1. Latest available (Revised), up to date to 11 Dec 2026.
- Quote s.1(1): "Where a worker begins employment with an employer, the employer shall give to the worker ... a written statement of particulars of employment."
- Quote s.1(2)(b): "the statement must be given not later than the beginning of the employment."
- In force since 6 Apr 2020 (S.I. 2018/1378 introduced the day-one rule; S.I. 2019/731 extended it from employees to workers). The Employment Rights Act 2025 (c. 36) has changes yet to be applied to other sections but none to s.1(1)–(2). The Employment Rights Act 2025 is new, so flag it, but it does not change this duty.

### F11. US Form I-9 Section 2: within 3 business days
- Page: "Completing Section 2, Employer Review and Attestation", USCIS I-9 Central. Last reviewed/updated 09/18/2026.
- URL: https://www.uscis.gov/i-9-central/completing-form-i-9/completing-section-2-employer-review-and-attestation
- Quote: "within 3 business days of the date of hire of your employee" (hire date = "the first day of work for pay")
- Quote: "For example, if your employee began work for pay on Monday, you must complete Section 2 by Thursday of that week."

## 5. Standards
- ISO 9001:2015, clause 4.4: iso.org returned 403. SKIPPED. Not verified, including whether a 2026 revision has been published.
- BPMN (omg.org/spec/BPMN): 403. SKIPPED, so leave it to the vendor agent. Not verified.

## Blocked/failed loads
- ecfr.gov (both sections): 302 to unblock.federalregister.gov (bot block). govinfo.gov was used instead.
- eur-lex.europa.eu: two URL forms returned empty pages. legislation.gov.uk/eudr was used instead.
- uscis.gov old URL (/complete-and-correct-form-i-9/...): 404. The current URL loaded.
- legislation.gov.uk /section-1 URL form: 404. The /section/1 form loaded.
- omg.org/spec/BPMN: 403. iso.org/standard/62085.html: 403.
- legislation.gov.uk /contents/made pages for 2025/75 and 2025/1152 showed only headings. The /made pages loaded.
