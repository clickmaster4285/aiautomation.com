# Fact-check: content/blog/how-to-automate-business-reporting.ts (12 Dec 2026)

Every source URL in `sources` was opened on 12 Dec 2026 with WebFetch. All ten opened, so no claim is marked "could not open". The quotes were checked against the live pages, and against section 4 of README.md. Differences in apostrophe style (’ against ') are typographic and are not counted.

## Claims and quotes

| # | Claim | Location | Source URL | Verdict | Exact source wording or note |
|---|---|---|---|---|---|
| 1 | dbt: "define metrics on top of existing models and automatically handling data joins" | Define each metric once, list item 3 | https://docs.getdbt.com/docs/use-dbt-semantic-layer/dbt-sl | Confirmed | "The dbt Semantic Layer eliminates duplicate coding by allowing data teams to define metrics on top of existing models and automatically handling data joins." |
| 2 | Power BI semantic model: "measures are defined once and every report built on it uses the same ones" | Define each metric once, list item 2 | (general claim, no source) | Confirmed (general) | Broadly true for reports that connect to a shared semantic model. A report with its own imported model has its own measures, and live-connected reports can add report-level measures. See Optional 1. |
| 3 | Apps Script: "The time might be slightly randomized" | Work back from the cut-off | https://developers.google.com/apps-script/guides/triggers/installable | Confirmed | "The time might be slightly randomized" |
| 4 | "a trigger set for 9 AM may run any time between 9 and 10" | Work back from the cut-off | same | Wording off | "if you create a recurring 9 AM trigger, Apps Script chooses a time between 9 AM and 10 AM, then keeps that timing consistent from day to day so that 24 hours elapse before the trigger fires again." The time is chosen once and then stays the same each day. "Any time" suggests it moves from day to day. |
| 5 | Power BI emails the owner "when the service disables a scheduled refresh due to consecutive failures" | Work back from the cut-off | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data | Confirmed | "Power BI also sends an email notification when the service disables a scheduled refresh due to consecutive failures." It follows a sentence about the owner's failure notifications, so "the owner" is a fair reading. |
| 6 | Power BI subscription emails "a snapshot and link to the report or dashboard or a full attachment" | Send after the refresh, bullet 1 | https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe | Confirmed | "The email contains a snapshot and link to the report or dashboard or a full attachment of the report or dashboard." |
| 7 | Frequency "hourly, daily, weekly, monthly, or after data refresh (once daily)" | same | same | Confirmed | Verbatim. |
| 8 | Subscribing other people "requires a paid license (Pro or PPU)" | same | same | Confirmed | "Subscribing others requires a paid license (Pro or PPU)." |
| 9 | Full-report attachments are limited to "no more than 50 pages and less than 25 MB" | same | same | Wording off | The quote is verbatim, but the post leaves out the condition. Full-report attachments are only offered "If the report is in a workspace backed by a Premium capacity or Premium Per User (PPU) license". As written, the post suggests any subscription can attach the full report. |
| 10 | Tableau subscriptions email "an image or PDF snapshot of a view or workbook" | Send after the refresh, bullet 2 | https://docs.salesforce.com/tableau/current/en-us/online/subscribe_user.md | Confirmed | "Subscriptions email you an image or PDF snapshot of a view or workbook at regular intervals" |
| 11 | Tableau: "Sends only when data in the view or workbook is refreshed" | same | same | Confirmed | The source continues "...is refreshed by running refresh schedules." The cut is acceptable. |
| 12 | Tableau: "After more than five failures, the subscription is suspended and its owner notified." | same | same | Wording off | "If a subscription fails more than five times, you'll receive a notification email that your subscription has been suspended." The page addresses "you" (the subscriber) and never says "owner". The count and the suspension are correct. |
| 13 | Data Studio (formerly Looker Studio) | Send after the refresh, bullet 3 | https://cloud.google.com/blog/products/data-analytics/looker-studio-is-data-studio | Confirmed | "reintroducing a beloved and familiar name, Data Studio (formerly Looker Studio)." (11 Apr 2026) |
| 14 | Data Studio sends the report "attached as a PDF file" on a schedule | same | https://docs.cloud.google.com/looker/docs/studio/schedule-automatic-report-delivery | Confirmed | "Scheduled email delivery lets you regularly send an email with the report attached as a PDF file." |
| 15 | "at most once a day without Data Studio Pro and up to once an hour with it" | same | same | Confirmed | "If you don't have Data Studio Pro, the highest frequency you can set a schedule is once per day." / "If you have Data Studio Pro, you can send a schedule up to once per hour." |
| 16 | "no more than 50 recipient addresses" | same | same | Confirmed | "You can include no more than 50 recipient addresses." |
| 17 | Google Sheets can run a script on a time-driven trigger to rebuild and email a report | Send after the refresh, bullet 4 | https://developers.google.com/apps-script/guides/triggers/installable | Confirmed | "Time-driven triggers let scripts execute at a particular time or on a recurring interval". Emailing is ordinary Apps Script use (MailApp/GmailApp), which this page does not cover. |
| 18 | Power BI limits shared capacity to eight scheduled refreshes a day | Send after the refresh, closing paragraph | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data | Wording off | "Power BI limits semantic models on shared capacity to eight scheduled daily semantic model refreshes." The limit applies to each semantic model, not to the capacity as a whole. |
| 19 | Tableau data-driven alerts "automatically send notifications to key people you specify" when data crosses a threshold | Alerts for the weeks nothing happens | https://help.tableau.com/current/pro/desktop/en-us/data_alerts.htm | Confirmed | "When data reaches important thresholds for your business, data-driven alerts automatically send notifications to key people you specify." |
| 20 | Tableau alerts are sent by email or in Slack | same | same | Confirmed | "Data alerts can be sent as an email, or as a notification either in your Tableau site or in a connected Slack workspace through the Tableau for Slack application." |
| 21 | "a Power BI subscription keeps a report refreshing even if nobody opens it" | same | https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe | Confirmed (paraphrase) | "Power BI automatically pauses refresh on semantic models associated with dashboards and reports that aren't visited in more than two months. However, if you add a subscription to a dashboard or report, it doesn't pause even if it goes unvisited." Accurate, though strictly it is the semantic model's scheduled refresh that is not paused. See Optional 2. |
| 22 | Copilot narrative "pulls information from what is on the report canvas, not the underlying semantic model" | Built-in summaries in BI tools | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-create-narrative | Confirmed | Verbatim. |
| 23 | Copilot narrative "doesn't automatically update", so a summary can lag the figures beside it | same | same | Confirmed | "The narrative visual doesn't automatically update, but there's a refresh button that allows the user to fetch an updated summary according to the applied slicers and filters." The same page also says Copilot "can generate the summary each time a report loads", so the lag applies after filters or slicers change. See Optional 3. |
| 24 | Authoring in the Power BI service needs "a paid dedicated Fabric capacity" | same | same | Confirmed | "To author a Copilot narratives visual in the Power BI service, the workspace needs a paid dedicated Fabric capacity." |
| 25 | RLS "restricts data access for specific users of a Power BI semantic model" | Who sees what, para 1 | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security | Confirmed | Verbatim. |
| 26 | RLS "only restricts data access for users with Viewer permissions", not workspace Admins, Members or Contributors | same; FAQ 6 | same | Confirmed | "RLS only restricts data access for users with **Viewer** permissions. It doesn't apply to workspace **Admin**, **Member**, or **Contributor** roles." |
| 27 | The subscription email image "displays data based on the owner of the subscription" | Who sees what, para 2; FAQ 6 | https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe | Confirmed | "The static image sent in the subscription email displays data ***based on the owner of the subscription***." |
| 28 | Sensitivity labels are not applied to the email or preview image | same | same | Confirmed | "Sensitivity labels aren't applied to a subscription's email or preview image." |
| 29 | Tableau recipients need "View and Download Image/PDF permissions" | same | https://docs.salesforce.com/tableau/current/en-us/online/subscribe_user.md | Confirmed | "To receive a subscription, users must have the View and Download Image/PDF permissions." |
| 30 | Data Studio: for delivery to Google Chat, schedules run with the credentials of whoever last saved them | same | https://docs.cloud.google.com/looker/docs/studio/schedule-automatic-report-delivery | Confirmed | "Schedules run by using the credentials and permissions of the user who last saved the schedule." It sits under the troubleshooting heading for Google Chat deliveries, so limiting it to Chat is correct. The page does not say whose credentials email delivery uses. |
| 31 | Sending a link means the reader's own permissions apply | Who sees what, list | https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-subscribe | Confirmed | "Other than that static image, the report or dashboard itself opens (or not) and displays data based on the user's permissions." |
| 32 | Turn off preview images for sensitive reports | same | same | Confirmed | "To protect against exposure of sensitive data, turn off **Preview image**." |
| 33 | Sources table: connector, API, sync service, export, database, documents, screen, "from most to least reliable" | Data sources table | (general) | Opinion; acceptable | This is the author's own ranking. It names no vendor. |

## General claims (task 3)
- Native connectors, APIs and semantic models are described in general terms with no vendor-specific numbers. The only point to tighten is #2: "every report built on it" is true only for reports connected to that shared model.
- The sentence "Scheduled copies can bypass per-reader filters" is supported for Power BI (#27). For Data Studio the PDF "uses the report's default filter control settings" (README), which is consistent with it.
- No other third-party facts appear without a source.

## Company claims (task 4)
- No Clickmasters results, clients, prices, durations or statistics were found. The CTAs ("in tools you own", the free audit "reviews the reports your team builds by hand and says which to automate, merge or stop") describe services, not results. Check that they match the service page and the /free-automation-audit page (Optional 5).
- The home services example is labelled illustrative in these places: intro ("an illustrative three-branch home services company"), the callout title "Illustrative example, not a client case" with "Every time and figure below is illustrative.", the AI draft callout title "(illustrative figures)", the timeline figure alt ("illustrative"), and the timeline image itself (kicker "ILLUSTRATIVE EXAMPLE, NOT A CLIENT CASE"). The checks figure and the OG image contain no example figures. The H2 does not say illustrative, but the callout comes straight after it (Optional 4).

## Worked example consistency (task 5)
- 182 against 205: (205-182)/205 = 11.2%, so "down 11%" is correct.
- Branch B 80 to 61 (down 19) is within the total drop of 23, so it is consistent.
- Branch C is 44% above its four-week average, beyond the 40% advisory threshold, so the flag is consistent.
- Times: 02:00 pull, 04:00 refresh, 05:00 checks, 06:00 AI, 07:00 review, 08:00 send. These match the timeline figure, its alt text and the image.
- Failure case: the freshness check fails at 05:00, the reconnect is at 08:40 and the send is at 09:10. That fits the earlier hold-message example ("Expected by 10:00"). Thirty minutes for pull, refresh, checks, AI draft and review is tight but possible on a manual rerun (Optional 6).
- Four exports match the four sources in the spec.

## Required changes

1. Apps Script timing (Work back from the cut-off).
   Current: `and a trigger set for 9 AM may run any time between 9 and 10.`
   Replace: `and for a recurring 9 AM trigger, Apps Script "chooses a time between 9 AM and 10 AM, then keeps that timing consistent from day to day".`

2. Power BI full-report attachment (Send after the refresh, bullet 1).
   Current: `Full-report attachments are limited to "no more than 50 pages and less than 25 MB".`
   Replace: `In a Premium capacity or PPU workspace you can attach the full report, limited to "no more than 50 pages and less than 25 MB".`

3. Tableau suspension (Send after the refresh, bullet 2).
   Current: `After more than five failures, the subscription is suspended and its owner notified.`
   Replace: `If a subscription fails more than five times, it is suspended and a notification email is sent.`

4. Power BI refresh limit (Send after the refresh, closing paragraph).
   Current: `Power BI, for example, limits shared capacity to eight scheduled refreshes a day.`
   Replace: `Power BI, for example, limits each semantic model on shared capacity to eight scheduled refreshes a day.`

## Optional

1. Semantic model bullet. Current: `the semantic model, where measures are defined once and every report built on it uses the same ones.` Suggested: `a shared semantic model, where measures are defined once and every report connected to it uses the same ones.`
2. Subscription and refresh. Current: `a Power BI subscription keeps a report refreshing even if nobody opens it` Suggested: `a Power BI subscription stops the service pausing a report's scheduled refresh even if nobody opens it for months`.
3. Copilot lag. Current: `so a summary can lag the figures beside it.` Suggested: `so after filters change, a summary can lag the figures beside it until someone refreshes it.`
4. Add "(illustrative)" to the worked-example H2, for example `Worked example (illustrative): a weekly owner’s report for a three-branch home services company`. Check the heading rules and the TOC slug first.
5. Confirm that the free-audit description ("says which to automate, merge or stop") matches the /free-automation-audit page.
6. Failure case: say the rerun skips the buffers, for example `the run repeats from the pull without the overnight gaps, and the pack goes out at 09:10...`. Alternatively, move the send to 09:40.
7. Google Chat credentials sentence: add "and permissions" to match the source ("credentials and permissions of the user who last saved the schedule").
