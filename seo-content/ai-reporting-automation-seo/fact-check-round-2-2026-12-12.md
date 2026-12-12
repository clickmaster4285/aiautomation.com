# Fact-check, round 2: AI reporting automation service page (12 Dec 2026)

Page: `content/services/ai-reporting-automation.ts` (rebuilt 12 Dec 2026, including "Report Delivery, Alerts and Failure Notifications" and "Security, Access and Data Protection in Automated Reporting").
Compared with: the pre-revision backup (`rep-before.ts`) using `git diff --no-index`. Only new or changed text was checked.
Method: every source below was opened directly on 12 Dec 2026. None failed to open.

Text that was only moved, not changed (Panko/EuSpRIG, Public Health England 15,841 cases, Excel 1,048,576 / .xls 65,536 rows, GA4 2 or 14 months, GDPR Art. 5(1)(c) and Art. 28, "AI providers whose business terms say your data is not used for training") was out of scope and not checked again. It is still sourced in file 06.

Verdicts: **Verified** = matches the primary source. **Imprecise** = supported, but the wording goes further than the source or is looser than it. **Owner to confirm** = a Clickmasters capability or promise that no public source can confirm. **Absolute** = absolute wording that needs a decision.

## Results

| # | Claim | Location | Source | Verdict | Exact source wording or note |
|---|---|---|---|---|---|
| 1 | Copilot summary in Power BI subscriptions is "enabled by default" for new eligible subscriptions | AI summaries section, para 4 | learn.microsoft.com/en-us/power-bi/create-reports/copilot-summaries-in-subscriptions (updated 20 Nov 2026) | Verified | "For new subscriptions that are Copilot eligible, the Copilot summary is enabled by default." The UI section is labelled "Summary by Copilot (preview)" |
| 2 | "All email subscription recipients receive the Copilot summary" | same | same | Verified | "All email subscription recipients receive the Copilot summary in the email." |
| 3 | "Copilot doesn't support user-defined prompts" | same | same | Verified | "Copilot doesn't support user-defined prompts." (Limitations list) |
| 4 | Tableau Pulse language model "doesn't analyze your data" and draws on "pre-calculated insights" | same | docs.salesforce.com/tableau/current/en-us/online/pulse_intro.md (Pulse release notes, entry of 2 Jul 2026) | Verified | "Note that this model doesn't analyze your data." … "Instead, it draws upon pre-calculated insights that are rooted in statistical analysis done by Tableau" |
| 5 | Anthropic: models "can sometimes generate text that is factually incorrect"; validate critical information | same | platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Verified (re-used) | "Even the most advanced language models, such as Claude, can sometimes generate text that is factually incorrect or inconsistent with the given context." … "Always validate critical information, especially for high-stakes decisions." |
| 6 | OpenAI: hallucinations "a fundamental challenge for all large language models" (September 2025) | same | openai.com/index/why-language-models-hallucinate | Verified (re-used) | "Hallucinations remain a fundamental challenge for all large language models, but we are working hard to further reduce them." Dated 5 Sep 2025 |
| 7 | Tableau subscriptions email a PNG or PDF snapshot | Tools grid, Tableau row | help.tableau.com/current/pro/desktop/en-us/subscribe_user.htm | Verified | "Choose the format for your snapshot: as a PNG image, a PDF attachment, or both." |
| 8 | Tableau data-driven alerts need a continuous numeric axis | Tools grid, Tableau row | help.tableau.com/current/pro/desktop/en-us/data_alerts.htm | Verified | "Select a continuous numeric axis of any chart other than a Gantt chart or map." "Numeric bins and discrete numeric axes aren't supported." |
| 9 | "Tableau data-driven alerts on numeric charts" | Delivery grid, Threshold alerts row | same | Imprecise | The source requires a continuous numeric axis and excludes Gantt charts, maps, numeric bins and discrete numeric axes. "Numeric charts" is looser than that. See Required change 1 |
| 10 | 8 scheduled refreshes a day per semantic model on shared capacity; up to 48 on Premium or Fabric | Tools grid, Power BI row | learn.microsoft.com/en-us/power-bi/connect-data/refresh-data (updated 1 Oct 2026) | Verified | "Power BI limits semantic models on shared capacity to eight scheduled daily semantic model refreshes." … "If the semantic model resides on a Premium capacity, PPU, or Fabric capacity, you can schedule up to 48 refreshes per day". The page leaves out PPU, which is acceptable |
| 11 | "By default, Power BI emails refresh failures to the semantic model owner" | Delivery grid, Failure notifications row | same | Verified | "By default, Power BI sends refresh failure notifications to the semantic model owner through email" |
| 12 | The image in a Power BI subscription email shows data as the subscription owner sees it | Delivery grid, Scheduled email row | learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe (updated 20 Nov 2026) | Verified | "The static image sent in the subscription email displays data ***based on the owner of the subscription***." |
| 13 | A single subscription for everyone can show one branch or client another's figures | Delivery grid, Role-based distribution row | same | Verified (inference) | This follows from #12: the static image shows the owner's view, so recipients can see data outside their own RLS scope |
| 14 | Power BI data alerts work on dashboard tiles | Delivery grid, Threshold alerts row | learn.microsoft.com/en-us/power-bi/create-reports/service-set-data-alerts (updated 20 Nov 2026) | Verified | "You can only set alerts on tiles pinned from report visuals, and only on gauges, KPIs, and cards." |
| 15 | "Alerts only work on refreshed data" | same row | same | Verified | "Alerts only work on refreshed data. They don't work on static data." |
| 16 | RLS "only restricts data access for users with Viewer permissions", not workspace Admins, Members or Contributors | Security section, Role-based permissions bullet | learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security (updated 24 Nov 2026) | Verified | "RLS only restricts data access for users with **Viewer** permissions. It doesn't apply to workspace **Admin**, **Member**, or **Contributor** roles." |
| 17 | Slack says a webhook URL "contains a secret" | Delivery grid, Slack row | docs.slack.dev/messaging/sending-messages-using-incoming-webhooks | Verified | "Your webhook URL contains a secret. Don't share it online, including via public version control repositories." |
| 18 | Teams: Workflows app replaced Office 365 connectors in May 2026 | Delivery grid, Microsoft Teams row | learn.microsoft.com/en-us/microsoftteams/platform/webhooks-and-connectors/what-are-webhooks-and-connectors (updated 7 Apr 2026) | Verified | "Office 365 Connectors in Teams, including connector-based Incoming Webhooks, were retired in May 2026. To receive webhook requests and post messages in Teams, use the Workflows app." |
| 19 | A workflow is tied to its owner and can be orphaned with no co-owner | same row | same | Verified | "Workflows are linked only to specific users (referred to as owners of the workflow) … Workflows can become orphan flows in the absence of an owner if no co-owners assigned." |
| 20 | "…so we add one" (co-owner) | same row | n/a | Owner to confirm | This is a Clickmasters practice |
| 21 | Native connector example: Google Ads in Data Studio | Data sources grid, Native connector row | docs.cloud.google.com/looker/docs/studio/connect-to-google-ads | Verified | Google's page describes the Data Studio Google Ads connector, which is a built-in data source option |
| 22 | Tableau delivery (Tableau row; "Tableau subscriptions" in Scheduled email row; Tableau in the At a Glance list) | Tools grid, Delivery grid, At a Glance | n/a | Owner to confirm | The page did not offer Tableau before. The file comment also says this needs owner confirmation |
| 23 | Microsoft Teams delivery | At a Glance; Delivery grid | n/a | Owner to confirm | The page did not offer Teams before (the old text said "email or Slack") |
| 24 | Handover documentation list: metric definitions, source and connection map, checks and tolerances, AI instructions, run-log location, runbook, access list | Maintenance section, para 3 | n/a | Owner to confirm | This is a new, specific deliverable list |
| 25 | "Our access is removed when the work is handed over, unless you keep us on." | Security, Handover bullet | n/a | Owner to confirm | This is a new promise |
| 26 | "Data moves over encrypted API connections; nothing is published through public links." | Security, Secure connections bullet | n/a | Owner to confirm + Absolute | The same page also lists scheduled exports, emailed files and read-only database access as sources, so "API connections" does not cover every route. "Nothing" is absolute |
| 27 | Client separation: "…so one client's report cannot draw on another's data." | Security, Client separation bullet | n/a | Owner to confirm + Absolute | "Cannot" reads as a guarantee. See Required change 2 |
| 28 | "Run logs and access are kept for an agreed period, then removed." | Security, Logs and retention bullet | n/a | Owner to confirm | This is a new retention promise |
| 29 | Credentials kept in your accounts or a secrets store, "never in a spreadsheet or a shared document" | Security, Credential management bullet | n/a | Owner to confirm + Absolute | This is a new promise using "never" |
| 30 | Least-privilege, read-only service accounts for each connection | Security, first bullet | n/a | Owner to confirm | Some sources may not offer read-only service accounts. Consider "where the system allows" |
| 31 | Illustrative AI summary ("New leads 412, down 9%…") | AI summaries section, para 3 | n/a | Owner to confirm (labelled) | It is introduced as "An example of the kind of draft a reviewer sees (illustrative figures)". The label is clear enough, though a stronger one is optional |
| 32 | "An automated step compares each number in the draft with the table before anyone reads it" and "every summary we build follows the same steps" | AI summaries section, paras 1–2 | n/a | Owner to confirm | Method promises. The old page already said "we check that each number in the text matches the table", so this extends an existing claim |
| 33 | "Each step runs in order on every run. If a blocking check fails, the report is held" | Preparation & checks subheading | n/a | Owner to confirm | Consistent with old claims ("held and its owner alerted"). "No method makes data perfect" is a hedge, not an absolute |
| 34 | "Every report we build uses one agreed definition per metric" | Metric definitions subheading | n/a | Owner to confirm | This is a process promise |
| 35 | "Each failure has a named owner and a backup" | Delivery grid, Failure notifications row | n/a | Owner to confirm | This is a new promise (a backup person) |
| 36 | "Each subscription is created by an account that sees only that audience's data" | Delivery grid, Role-based distribution row | n/a | Owner to confirm | This is a method promise. It is technically sound per #12 |
| 37 | "We do not claim certifications or regulatory compliance on your behalf." | Security, para 3 | n/a | OK | This is a disclaimer, not a claim. The page makes no new compliance or certification claims |

Counts: Verified 18 (#1–8, #10–19, #21, counting #13 as an inference). Imprecise 1 (#9). Owner to confirm 16 (#20, #22–36; 3 of them also flagged Absolute: #26, #27, #29). OK 1 (#37). Nothing was found wrong, and no source failed to open.

## Required changes

1. Delivery grid, Threshold alerts row.
   Current: `Tableau data-driven alerts on numeric charts`
   Replace with: `Tableau data-driven alerts on charts with a continuous numeric axis`

2. Security section, Client separation bullet (absolute guarantee).
   Current: `so one client\'s report cannot draw on another\'s data.`
   Replace with: `so each client\'s report is built only from that client\'s data.`

## Owner to confirm

1. Tableau as a build and delivery option (Tools grid Tableau row, "Tableau subscriptions" in the delivery grid, "Tableau" in At a Glance).
2. Microsoft Teams delivery through the Workflows app, and the promise to add a co-owner ("so we add one").
3. The handover documentation list in the Maintenance section.
4. "Our access is removed when the work is handed over, unless you keep us on."
5. "Data moves over encrypted API connections; nothing is published through public links." Suggested wording if needed: "Connections use the providers' encrypted (HTTPS) APIs where available, and reports are not shared through public links."
6. Client separation (after Required change 2).
7. "Run logs and access are kept for an agreed period, then removed."
8. "never in a spreadsheet or a shared document" (credential storage).
9. Read-only service account per connection. Suggested addition: "where the system allows".
10. "Each failure has a named owner and a backup."
11. "Each subscription is created by an account that sees only that audience's data."
12. AI summary method promises (automated number check on every draft; same steps for every summary), and "Every report we build uses one agreed definition per metric".
13. Illustrative AI summary: the "(illustrative figures)" label is present. Confirm it is acceptable.

## Optional

1. AI summaries section: after "Copilot in Power BI can add a summary to email subscriptions", add "(a preview feature)". Microsoft's UI label is "Summary by Copilot (preview)".
2. Illustrative summary label: change "(illustrative figures)" to "(illustrative example, not client data)" to make it unmistakable.
3. Tools grid, Power BI row (text not changed this round): "Copilot summaries need paid Fabric capacity" is sourced to the narrative visual page ("the workspace needs a paid dedicated Fabric capacity"). The subscriptions page only lists "Enable Fabric Copilot in Power BI" plus subscription requirements. Consider "Copilot features need a paid Fabric capacity (not trial)" if you want it tied to the subscriptions feature too.
4. Data sources grid, Direct API row: "API rate limits and token expiry, which we confirm per system in discovery". No rate limits were cited, so this is fine as written. Do not add specific figures without checking them (research file section 4, "Unverified").
