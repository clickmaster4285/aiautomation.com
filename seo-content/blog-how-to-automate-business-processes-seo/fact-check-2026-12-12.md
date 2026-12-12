# Fact-check: /blog/how-to-automate-a-business-process (12 Dec 2026)

Source file checked: `content/blog/how-to-automate-a-business-process.ts`. Read-only check; no repo file edited.
All 11 URLs in `sources` opened on 12 Dec 2026. None failed. No secondary sources used.

## Third-party claims

| # | Claim in post (location) | Verdict | Source quote / correction |
|---|---|---|---|
| 1 | Zapier: "Testing is live and may result in changes made in your app." (Step 7) | CONFIRMED (verbatim) | Test Zap steps: "Testing is live and may result in changes made in your app." |
| 2 | Zapier: testing steps in the editor does not use tasks (Step 7) | CONFIRMED | Test Zap steps: "Testing steps in the Zap editor does not use tasks." |
| 3 | Zapier: a tested action can still create or change real records (Step 7) | CONFIRMED | Follows from #1; the article says action tests run live in the connected app. |
| 4 | Zapier emails errors to the account's email address by default (Step 8 and FAQ) | CONFIRMED | Manage notifications: "When errors occur in your Zap workflows, Zapier will send notifications to your Zapier account email address by default." |
| 5 | Zapier custom notification settings need a Pro, Team or Enterprise plan (Step 8) | CONFIRMED | Custom notifications section is labelled "Pro plans Team and Enterprise plans". Optional extra from the source: "You cannot set up custom notifications while you are on a Zapier trial." |
| 6 | Zapier: each run has a status, and each step has its own status with the data in and out (Step 8) | CONFIRMED | View Zap run details: "Each run will have a Classic Zap run status and each step will have a separate step run status." Also "Data In: the data that was sent to the connected app for the given step." / "Data Out: the data that was received from the connected app for the given step." |
| 7 | Zapier: "Step logs are kept for 7 days." (Step 8) | WORDING-OFF (minor) | Source: "Logs are only available for up to 7 days after a step runs, including replay attempts." Correction: "Step logs are available for up to 7 days after a step runs." |
| 8 | Make History tab shows each run's date and time, status (success, warning or error), duration and credits used (Step 8) | CONFIRMED | Scenario history lists "Run date and time", "Status (Success, Warning, Error)", "Run duration", "Credits consumed" (along with operations, data size and other fields). The post gives part of the list, which is acceptable. |
| 9 | Make: how long entries are kept depends on your plan (Step 8) | CONFIRMED | "The number of days your scenario run history entries are stored depends on your pricing plan." |
| 10 | Make "rolls a failed run back by default when no error handler is set and incomplete executions are turned off" (Step 8) | WORDING-OFF | The default condition is correct: "Rollback is the default error handling if you don't set any error handling and when you keep incomplete executions disabled." But Rollback only "stops the scenario run and reverts any changes in modules that support transactions" (ACID-tagged modules such as Data Store or MySQL). Saying "rolls a failed run back" suggests every change is undone. Correction: "Make's default, when no error handler is set and incomplete executions are turned off, is Rollback: it stops the run and reverts changes only in modules that support transactions." |
| 11 | Make deactivates the scenario after 3 consecutive errors by default (Step 8 and FAQ) | CONFIRMED (with caveat) | "The default number of consecutive errors is 3." / "When the scenario finishes with an error the specified number of times in a row, Make disables the scenario." Caveat: "Make disables instantly triggered scenario immediately if an error happens." Webhook-triggered scenarios, and certain error types, skip the count. Optional: add "(scenarios with instant triggers are disabled after the first error)". |
| 12 | Make Retry handler stores incomplete runs so they can be retried (Step 8) | CONFIRMED | Overview of error handling: Retry "stores the error details and remaining steps as an incomplete execution"; "When you use the Retry error handler in your scenario, you have to enable incomplete executions." |
| 13 | Make: retry only while the scenario is active (Step 8) | CONFIRMED | Manage incomplete executions: "You can retry incomplete executions only when the scenario is active." |
| 14 | n8n uses an error workflow, started by an Error Trigger (Step 8) | CONFIRMED | Handle errors: "For each workflow, you can set an error workflow in Workflow Settings." / "The error workflow must start with the Error Trigger." |
| 15 | n8n Error Trigger fires only for automatic runs and cannot be tested by running manually (Step 8) | CONFIRMED | Error Trigger node page: "The Error Trigger only runs when an automatic workflow errors." / "You can't test error workflows when running workflows manually." (This is not on the Handle errors page; it is on the Error Trigger page.) |
| 16 | n8n: "an execution is a single run of a workflow" (Step 8) | CONFIRMED (verbatim, not in quote marks in the post) | Understand executions: "An execution is a single run of a workflow." |
| 17 | n8n: executions can be listed per workflow or across all workflows (Step 8) | CONFIRMED | "this execution list shows the executions for a single workflow." / "this list shows all executions for all your workflows." |
| 18 | FAQ: "n8n needs an error workflow" (to alert on failure) | CONFIRMED (paraphrase) | Supported by #14: n8n runs the error workflow "when an execution fails". The sources do not describe any other default alert. |
| 19 | Power Automate: 28-day run history for each cloud flow, where you can open a failed run by its date (Step 8) | CONFIRMED | Troubleshoot a cloud flow: "In the **28-day run history** section, select the date of the failed run." |
| 20 | Power Automate emails repair tips to the flow's owners when a cloud flow fails (Step 8) | CONFIRMED (with caveat) | "Repair tips are sent to flow owners via email whenever a cloud flow fails." The source also says: "Repair tips emails are optional. If you don't want to receive them, turn them off from the properties menu for the specific flow." Optional: add "unless turned off". |
| 21 | Power Automate: resubmitting "might result in duplicated data or emails" (Step 6) | CONFIRMED (verbatim) | Test cloud flows: "For example, if your flow creates records or sends emails, resubmitting it might result in duplicated data or emails." The post's paraphrase of the condition is accurate. |
| 22 | Power Automate static outputs let you "run an action with mock data" (Step 7) | CONFIRMED (verbatim) | Test cloud flows: "The static outputs option in Power Automate lets you run an action with mock data." |
| 23 | FAQ: Zapier, Make and Power Automate "connect common apps without code" | NOT SUPPORTED by listed sources | This is generally accepted and low risk, but none of the 11 sources states it. Keep it as general framing, or add a source. |
| 24 | FAQ: "a self-hosted tool such as n8n" | NOT SUPPORTED by listed sources | No source in `sources` covers self-hosting. n8n also has a cloud offering, so "self-hosted tool" is incomplete. Suggest "a tool you can self-host, such as n8n", or add the n8n hosting docs as a source. |
| 25 | FAQ: "testing a step on many platforms acts on your live apps" | Partly supported | Only Zapier's testing is sourced (#1). Power Automate's manual test also performs the real trigger (Test cloud flows: "perform the action that triggers the flow"). "Many platforms" is a fair generalisation, but it is not sourced for Make or n8n. |

All quotations in double quotes are verbatim: #1, #21 and #22.

## Clickmasters company claims

The post gives no results, prices, durations, client names, statistics or certifications for Clickmasters. Two lines describe the service but make no measurable claim:
- "one process at a time, owned by your team at the end" (Where to go next). This is a delivery promise. Confirm it matches how the service is actually sold.
- "A free automation audit maps one workflow and shows where the time goes." Confirm this matches the /free-automation-audit offer.

## Sentences presented as fact with no source

- Step 2: "Competitor guides rarely cover this, and it is the most common reason a working automation quietly stops being trusted." The "most common reason" part is an unsupported superlative.
- Step 4: "Exceptions are where most automations fail, and where most how-to guides go quiet." The "most automations fail" part is unsupported.
- Intro: "Most guides on how to automate a business process list the steps in the abstract". This is editorial and acceptable if the SERP research in the README backs it.

## Required changes

1. Step 8, Zapier: change "Step logs are kept for 7 days." to "Step logs are available for up to 7 days after a step runs."
2. Step 8, Make: make clear that Rollback only reverts changes in modules that support transactions. For example: "Make's default, when no error handler is set and incomplete executions are turned off, is Rollback, which stops the run and reverts changes only in modules that support transactions."
3. Step 2: remove or soften "it is the most common reason a working automation quietly stops being trusted". For example: "it is a common reason ...", or drop the clause.
4. Step 4: soften "Exceptions are where most automations fail". For example: "Exceptions are where automations most often break in practice", stated as advice, or "where many automations fail".
5. FAQ (no-code answer): change "a self-hosted tool such as n8n" to "a tool you can self-host, such as n8n", or add an n8n hosting source.

Optional precision, not errors:
- Make: note that scenarios with instant triggers are disabled immediately on error.
- Power Automate: repair tips emails are optional ("unless turned off").
- n8n: the n8n Error Trigger source is the node page, not the Handle errors page. Both are already listed.
