# 06 · Fact check and evidence

All third-party facts were checked on primary pages on 11 December 2026; quotes, URLs and dates are in the appendices. Sources on the page: content/products/sources.ts (37 entries).

## Notes

- Not stated (unverified on 11 Dec 2026): that Windows 11 includes Power Automate for desktop, the Workspace Studio rename from Flows, Zapier’s autoreplay attempt count. help.asana and monday were blocked.
- Assistant task limits (ChatGPT, Gemini, Copilot) are quoted from vendor help pages and dated; they change often.
- OpenAI Agent Builder shutdown on 30 November 2026 is quoted from OpenAI’s page.
- No statistics or hours-saved figures are used.

## Appendix A · Vendor facts

# AI task automation: vendor facts (primary sources only)

Some quotes came through a page-reading tool. Text in quote marks is the wording that tool returned. Anything not in quote marks is marked (paraphrase). Before publishing, re-check any quote the page will show word for word.

---

## RECENT CHANGES (2025–2026): the most important findings

1. **OpenAI Agent Builder shut down on 30 Nov 2026 (VERIFIED).** OpenAI's API Deprecations page, https://developers.openai.com/api/docs/deprecations, lists these under "Past deprecations":
   - "Agent Builder": shutdown "Nov 30, 2026", announced "Jun 3, 2026"
   - "Evals API and dashboard, Datasets, prompt optimizer, and graders for eval workflows": shutdown "Nov 30, 2026", announced "Jun 3, 2026"
   - "/v1/prompts and reusable prompt objects": shutdown "Nov 30, 2026", announced "Jun 3, 2026"
   - The page has no ChatKit entry. UNVERIFIED (trade press and search snippets only): the recommended migration is to the Agents SDK, or to Workspace Agents for ChatGPT Business, Enterprise and Edu.
2. **Zapier Agents is moving into "AI by Zapier" (VERIFIED, no shutoff date yet).** Source: "Migrating from Agents to AI by Zapier", help.zapier.com, https://help.zapier.com/hc/en-us/articles/47402591569805, last updated 1 Oct 2026.
   - Calls the new home "a more powerful AI experience built directly into the Zap editor."
   - Each converted agent gets "a native trigger step and a single AI by Zapier step."
   - "Zapier has not set a date to turn off Agents yet."
   - (paraphrase) Zapier converts agents to Zaps automatically. You then review, test and publish the Zap, and turn off the original agent so actions don't run twice.
   - (paraphrase) Not yet available: admin-level Bring Your Own Model, some knowledge sources (HubSpot, Asana, Zendesk, Zoom, Jira; planned for Q4 2026) and chat-triggered agents. A webhook trigger is the workaround for chat-triggered agents.
   - UNVERIFIED: the Zapier blog post "Zapier Agents is now AI by Zapier" is dated 6 Oct 2026. I saw it in search results only and did not fetch it.
3. **Microsoft Copilot scheduled prompts are now "scheduled tasks". The legacy Power Platform version retires on 31 Dec 2026 (VERIFIED).** Source: "Manage Scheduled Prompts for Microsoft Copilot", Microsoft Learn, https://learn.microsoft.com/en-us/copilot/manage/scheduled-prompts, updated 8 Dec 2026.
   - "Power Platform scheduled prompts will be retired on December 31, 2026, and will no longer run after that date. Users who want a schedule to remain active must create it again as a new scheduled task before then. Scheduled tasks support up to 10 active and 50 total schedules per user."
   - "Scheduled tasks no longer use a Power Platform environment."
   - "To manage scheduled prompts, you need the Microsoft Copilot license in the Copilot subscription."
   - "Scheduled Prompts is available only in the Work IQ tab in Microsoft Copilot."
   - The user help page, "Schedule your most used Copilot prompts" (Microsoft Support, https://support.microsoft.com/en-us/topic/schedule-your-most-used-copilot-prompts-29dfd5fb-211a-4515-88a6-730b8074e489), says: "If you created a useful Copilot prompt and you'd like to keep using it, you can schedule it to run automatically." It also says "A Microsoft Copilot license is required." (paraphrase) It notes that scheduled prompts are now called "Scheduled tasks."
4. **Excel Office Scripts: built-in scheduling is temporarily disabled (VERIFIED).** Source: "Office Scripts in Excel", Microsoft Learn, https://learn.microsoft.com/en-us/office/dev/scripts/overview/excel, updated 27 Feb 2026.
   - "Script scheduling is temporarily disabled within Office Scripts. Existing scheduled scripts will continue to run. In the interim, use Power Automate to create a flow and schedule your scripts to run in that flow."
5. **Google Workspace Flows is now Workspace Studio. Generally available since Dec 2025 (PARTLY VERIFIED).**
   - Google Workspace blog, "Introducing Google Workspace Studio", dated "December 4, 2025", https://workspace.google.com/blog/product-announcements/introducing-google-workspace-studio-agents-for-everyday-work. It calls Studio "the place to design, manage, and share AI agents in Workspace", "rolling out to business customers over the next few weeks."
   - Neither primary page I fetched says Studio was formerly called "Flows". That rename is UNVERIFIED (search snippets and third-party blogs only). Safer wording: "Google Workspace Studio (the product earlier previewed as Workspace Flows)", or simply call it Workspace Studio.
6. **Zapier error threshold and grace period.** Source: "More time to fix Zap workflows that error", help.zapier.com, https://help.zapier.com/hc/en-us/articles/19532291509901-More-time-to-fix-Zaps-that-error, updated 29 May 2026.
   - (paraphrase) The threshold is a Zap that fails 95% of the time and has run more than 20 times in the last 7 days.
   - "Company plan users get a 72-hour grace period and Team plan users get a 24-hour grace period before Zap deactivation."
   - "Whenever your Zap workflows are nearing deactivation, an email is sent to the account owner."
   - Note: this page still says "Company". Other Zapier pages now say "Enterprise".

---

## 1. Built-in automation (no connector tool)

**Gmail filters.** Source: "Create rules to filter your emails", Google Gmail Help, https://support.google.com/mail/answer/6579.
- "send email to a label, or archive, delete, star, or automatically forward your mail."
- "When you create a filter to forward messages, only new messages will be affected."

**Gemini in Gmail.** Source: "Learn about Gemini features in Gmail", Google Gmail Help, https://support.google.com/mail/answer/16831098.
- Features listed: "AI Inbox", "AI Overview conversation summaries", "AI Overview in Gmail search", "Gmail Live", "Help me schedule", "Help me write", "Proofread", "Suggested Replies", "Summarize and draft emails".
- "Access to Gemini features in Gmail varies based on account type."
- "availability is currently limited to the US for users with personal Gmail accounts without a paid plan."
- The page has no statement that the AI can make mistakes.

**Outlook rules.** Source: "Manage email messages by using rules in Outlook", Microsoft Support, https://support.microsoft.com/en-us/office/manage-email-messages-by-using-rules-in-outlook-c24f5dea-9465-4df4-ad17-a50704d66c59 (no date shown).
- "Use rules to automatically perform specific actions on email that arrives in your inbox."
- "Some rules created in classic Outlook can't be processed by new Outlook because they are client-side rules."
- "A rule with a custom action runs only on the computer where it is installed and only when Outlook is running."
- "Currently, new Outlook does not support rules for managing third-party accounts like Gmail, Yahoo, and iCloud."

**Exchange Online inbox rule limit.** Source: "Exchange Online limits", Microsoft Learn, https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits, updated 23 Nov 2026.
- Table row: "Inbox rule | 256kb" (the same for every plan).
- Footnote: "If a mailbox was migrated to Exchange Online, the inbox rule limit might be set to the value that is lower than the default EXO value. If that is the case, the inbox rule value can be increased."

**Google Apps Script triggers and quotas.** Source: "Quotas for Google Services", Google for Developers, https://developers.google.com/apps-script/guides/services/quotas. The first value is for consumer accounts, the second for Google Workspace accounts.
- "Triggers total runtime | 90 min / day | 6 hr / day"
- "Triggers | 20 / user / script | 20 / user / script"
- "Script runtime | 6 min / execution | 6 min / execution"

Source: "Installable Triggers", Google for Developers, https://developers.google.com/apps-script/guides/triggers/installable.
- "A time-driven trigger (also called a clock trigger) is similar to a cron job in Unix."
- "Installable triggers always run under the account of the person who created them." This is an ownership point: the trigger is tied to one person's account.
- "A given account can't see triggers installed from a second account."

**Excel: Office Scripts with Power Automate.** Source: "Run Office Scripts with Power Automate", Microsoft Learn, https://learn.microsoft.com/en-us/office/dev/scripts/develop/power-automate-integration, updated 9 Feb 2024.
- "To use Office Scripts in Power Automate, you must have a business license of Microsoft 365."
- "The "Run script" action gives people who use the Excel connector significant access to your workbook and its data."
- For the scheduling status, see Recent change 4.

**Slack Workflow Builder.** Source: "Guide to Slack Workflow Builder", Slack Help Center, https://slack.com/help/articles/360035692513-Guide-to-Slack-Workflow-Builder (no date shown).
- "Workflow Builder helps you automate everyday tasks and processes in Slack."
- "Available on paid plans."
- "Workflows that are built to start on a schedule will start automatically."
- "If a workflow starts with a link, you need to find and click that link to use the workflow."
- (paraphrase) Workflows can also start from Slack actions (emoji reactions, joining a channel, creating a channel) or from outside Slack. Connector steps for third-party apps "require you to authenticate your account with the third-party service."
- (paraphrase) By default, all Full Members can create workflows.

**Microsoft Teams Workflows app.** Source: "Get started with the Workflows app in Microsoft Teams", Microsoft Support, https://support.microsoft.com/en-us/teams/apps-service/get-started-with-the-workflows-app-in-microsoft-teams.
- "Create, find, and manage your workflows quickly to efficiently automate your everyday tasks."
- "Create workflows from templates or build them from scratch."
- "Choose a trigger and an action for your workflow. You can update these at any time."
- The app "is available as part of the public preview program" (paraphrase: so it may change). If you don't see it, your organisation may not have enabled it.

**Google Workspace Studio.** Source: "Get started with Google Workspace Studio", Workspace Studio Help, https://support.google.com/workspace-studio/answer/16444479?hl=en.
- "automate routine tasks across Google Workspace services like Gmail, Sheets, and Drive"
- Starter (trigger): "choose an event, schedule, or create a trigger manually."
- Step: "This is a task your flow performs after it starts."
- Eligibility: "an eligible Google Workspace edition or a Google AI expansion add-on". Personal accounts need Google Workspace Experiments.
- (paraphrase) Some steps may need approval, depending on admin security policies.

**HubSpot workflows.** Source: "Create workflows", HubSpot Knowledge Base, https://knowledge.hubspot.com/workflows/create-workflows, last updated 12 Nov 2026.
- "Create workflows in HubSpot to automate your processes."
- Enrolment options: "manual enrollment", "based on a set frequency", or "specific enrollment triggers".
- Trigger types: "Filter-based", "Event-based", "Based on a schedule", "Based on webhooks".
- Plans: available on the Professional or Enterprise tier of Marketing, Sales, Service, Data Hub, Smart CRM and Revenue Hub. Some features also need HubSpot Credits or seats.

---

## 2. Scheduled AI assistant tasks

**ChatGPT scheduled tasks.** Source: "Scheduled tasks in ChatGPT", OpenAI Help Center, https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt (the page said "Updated: 2 hours ago" on 11 Dec 2026).
- "ChatGPT can run one-time or recurring tasks, monitor for changes, and respond to supported events when available."
- Who can use them: "eligible ChatGPT Free, Go, Plus, Pro, Business, Enterprise, and Edu users"
- Active task limits: "3 for Free and Go, 5 for Plus, 10 for Business and Edu, and 15 for Pro and Enterprise."
- "Free and Go accounts cannot create event-triggered tasks."
- (paraphrase) Not supported in voice chats, GPTs or locked chats. Tasks are managed from the "Scheduled" page.
- NEW: event-triggered tasks. This is an expansion beyond the original time-based scheduled tasks.

**Gemini scheduled actions.** Source: "Schedules in Gemini Apps", Gemini Apps Help, https://support.google.com/gemini/answer/16316416.
- (paraphrase) Gemini can run repeating tasks on a timetable you set, such as daily digests.
- (paraphrase) Rolling out "gradually" to "all personal Google Accounts". Also works on qualifying Workspace editions. Gemini Apps history must be on.
- (paraphrase) "Up to 10 active schedules at a time."
- Note: the help page now uses the name "Schedules". Earlier it was "scheduled actions".

**Microsoft 365 Copilot.** See Recent change 3: 10 active and 50 total per user, Microsoft Copilot licence, legacy version retires 31 Dec 2026.

---

## 3. Zapier

**What counts as a task.** Source: "How is task usage measured in Zapier?", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496196837261, updated 10 Dec 2026.
- "A task is any successful action that runs in Zapier."
- "Only successful actions count toward your task usage."
- Do not count: "All trigger steps." and "Any Filter or Paths step." (paraphrase) Tests in the editor and failed or halted steps also don't count.

**Filter.** Source: "Add conditions to Classic Zaps with filters", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496276332557, updated 1 Dec 2026.
- "Filters allow Classic Zaps to only perform actions on the items you want."

**Paths.** Source: "Add branching logic to Classic Zaps with Paths", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496288555917, updated 1 Dec 2026.
- "The Paths app lets you perform different actions in your Classic Zap based on rules that you define."
- "You can add up to 10 path branches within the same path group."
- (paraphrase) Professional, Team and Enterprise plans. Not on Free.
- Note: Zapier now calls the older editor's Zaps "Classic Zaps" throughout its help pages.

**AI by Zapier.** Source: "Use AI by Zapier to analyze and return data", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496342944013, updated 28 Oct 2026.
- "AI by Zapier is a built-in tool that lets you add AI-powered steps to your Zaps, powered by popular AI models."
- "On a Free plan, you cannot add tools or publish a Zap with an AI by Zapier step."
- On review, the only guidance is: "Review the output and edit the prompt or settings as needed."
- UNVERIFIED (search snippet only): "When you add tools to an AI by Zapier step, you create agentic workflows that reason and act autonomously."

**Error notifications.** Source: "Manage notifications when errors occur in Zap workflows", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496289225229, updated 29 May 2026.
- "When errors occur in your Zap workflows, Zapier will send notifications to your Zapier account email address by default."
- (paraphrase) Frequency options: Immediately (the default), Immediately then hourly summary, Hourly summary, or Never (not recommended).
- (paraphrase) Custom per-Zap rules need a Pro, Team or Enterprise plan. "You cannot set up custom notifications while you are on a Zapier trial."

**Autoreplay.** Source: "Replay Classic Zap runs", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496241726989, updated 8 Dec 2026.
- "When you enable autoreplay, Zapier will automatically replay any Classic Zap run with an errored status."
- The account-wide setting "will not replay safely halted Classic Zap runs."
- (paraphrase) Autoreplay is on Professional, Team and Enterprise, not Free. Anyone, Free included, can manually replay errored steps.
- UNVERIFIED (search snippet only, not on the fetched page): up to 5 replay attempts, and error emails held back until the final attempt fails.

**Ownership when someone leaves.** Source: "Remove members from your Team or Enterprise account", help.zapier.com, https://help.zapier.com/hc/en-us/articles/8496281082253, updated 25 Nov 2026.
- "Ownership of all shared and unshared Zaps will transfer to the user selected during removal."
- "Ownership of all app connections will transfer to the new owner."
- If an admin (not the owner) removes the user, "the admin cannot reassign the user's Zaps and app connections to another user". (paraphrase) They go to the account owner.
- "Zapier will rename app connections to "X - connection name"" (X is the removed user's name).

Source: "Safeguard business-critical Zap workflows when a team member transitions", help.zapier.com, https://help.zapier.com/hc/en-us/articles/16534140057485, updated 29 May 2026.
- "Review Zap workflows and connected apps of the member you want to remove"
- "Transfer ownership of Zap workflows to another user"
- "Export a CSV of the member's Zap workflows and app connections for review and record-keeping"
- Important nuance (paraphrase): Zapier transfers who owns the connection. The connection is still logged in as the departed person's app account until someone reconnects it.

---

## 4. Make and n8n

**Make scheduling.** Source: "Schedule a scenario", Make Help Center, https://help.make.com/schedule-a-scenario.
- Options: "Immediately" (instant triggers only), "At regular intervals", "Once", "Daily", "Weekdays (Mon-Fri)", Weekly, Monthly, Specified dates, "On demand".
- "The minimum interval length depends on your plan"

**Make error handling.** Source: "Overview of error handling", Make Help Center, https://help.make.com/Overview-of-error-handling?hl=en.
- "When the scenario finishes with an error the specified number of times in a row, Make disables the scenario."
- "When the module outputs an error, the error handler prevents the scenario from stopping."
- "There are five error handlers in Make": Skip, Retry, Resume, Commit, Rollback.
- Note: older Make docs and third-party guides name "Ignore" and "Break". The current page names Skip and Retry.

**Make connections.** Source: "Locked connections", Make Help Center, https://help.make.com/locked-connections.
- "By default, every member of a team can view, use, edit, and delete the team's connections and keys."
- "When you lock a connection or key you own, only you can edit, reauthorize, or use it in scenarios."
- "Only the owner of a connection or key can lock it."

**n8n credential sharing.** Source: "Share credentials securely", n8n Docs, https://docs.n8n.io/credentials/credential-sharing/.
- "Any users using a shared credential won't be able to view or edit the credential details."
- "Only project admins can share credentials created in and owned by a project."
- (paraphrase) People given the "Can use" role "can run and publish workflows with it, but can't see or edit its details."
- (paraphrase) Available on all n8n Cloud plans, and on Business and Enterprise self-hosted plans.

**n8n projects.** Source: "Organize work in projects", n8n Docs, https://docs.n8n.io/user-management/rbac/projects/.
- (paraphrase) Every user gets "a personal project that n8n creates automatically, on every plan". A team project is "a project that several users can work in."
- Source: "Set permissions and roles (RBAC)", https://docs.n8n.io/user-management/rbac/: "Team projects and project roles aren't available on the Community and Registered Community editions."

**n8n when a user is deleted.** Source: "Add and remove users", n8n Docs, https://docs.n8n.io/user-management/manage-users/.
- Options: "Transfer their workflows, credentials, and data tables to another user or project" or "Delete their workflows, credentials, and data tables".

**n8n error workflow.** Source: "Handle errors gracefully", n8n Docs, https://docs.n8n.io/flow-logic/error-handling/.
- "With an error workflow, you can control how n8n responds to a workflow execution failure."
- "The error workflow must start with the Error Trigger."
- "For each workflow, you can set an error workflow in Workflow Settings."

---

## 5. Power Automate for desktop (RPA)

Source: "Introduction to desktop flows", Microsoft Learn, https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction, updated 24 Aug 2026.
- "Desktop flows broaden the existing robotic process automation (RPA) capabilities in Power Automate and enable you to automate all repetitive desktop processes."

Source: "Prerequisites and limitations", Microsoft Learn, https://learn.microsoft.com/en-us/power-automate/desktop-flows/requirements, updated 24 Mar 2026.
- "If your device runs Windows 10 Home or Windows 11 Home, you can use Power Automate to create desktop flows and monitor them on the Power Automate portal. However, you can't trigger desktop flows from the cloud."
- Table: "Local runtime (attended) | Yes | Yes" and "Cloud runtime (attended/unattended) | No | Yes" (Windows Home vs Enterprise/Pro/Server).
- Sign-in comparison: "Connectivity with cloud flows (triggering/scheduling flows)" is "No" for a Microsoft account and for a basic work or school account, and "Yes" for an Organization premium account.
- The same table says this comes with the premium account: "unattended RPA (with unattended add-on)".
- "devices with ARM processors aren't supported"
- UNVERIFIED (search snippet only, from a Microsoft Tech Community blog): Windows 11 includes Power Automate for desktop by default. I did not confirm this on Microsoft Learn. Safer wording: "free to download for Windows 10 and 11".

---

## 6. Personal vs organisational ownership (Microsoft)

Source: "Change the owner of a cloud flow in Power Automate", Microsoft Learn, https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner, updated 24 Nov 2026.
- "When a flow is created, the creator is automatically set as the flow owner."
- "After the change of ownership completes, the original owner and the new owner become co-owners of the flow."
- "To perform this action, the flow must be a solution-aware flow."
- "You can't change the owner of a non-solution cloud flow in place because the owner is part of the flow identity."
- "If the flow is a scheduled or automated flow, after the owner changes, the flow runs under the license of the new owner and uses their Power Platform request limits."
- "The flow runs for 30 days, giving the new owner time to purchase a license. If the new owner doesn't have a premium license after the grace period, Power Automate turns off the flow."
- "If the flow owner is a service principal application user, the ownership isn't tied to a user that could leave the organization."
- "You can change the owner to an individual (not a distribution list) or a user account used as a service account. If the flow uses a service account, ensure it's licensed correctly to avoid multiplexing."

Source: "Manage orphaned flows when owner leaves organization", Microsoft Learn, https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-management/manage-orphan-flow-when-owner-leaves-org, updated 30 Jun 2026.
- "An orphaned flow is a flow that no longer has a valid owner. These flows can fail if they use connections tied to that user account."

---

## 7. Vendor statements that AI output can be wrong or needs review

- **Make (Maia).** Source: "Maia by Make system card", Make Help Center, https://help.make.com/maia-by-make-system-card?hl=en.
  - "Output is generated by AI, please verify as errors may occur."
  - "Maia may produce scenarios that include bugs or logical errors"
- **Make AI Agents.** Source: "Make AI Agent (New) best practices", Make Help Center, https://help.make.com/make-ai-agent-new-best-practices.
  - "agents could still behave unpredictably and ignore or misinterpret your explicit guardrails."
  - "Agents rarely perform as you expect them to when you first run them, so you'll need to test them multiple times."
  - "Prompting a human to validate outputs" is listed as a guardrail.
- **Microsoft Power Automate for desktop Copilot.** Source: "FAQ for copilot generative answers in Power Automate for desktop", Microsoft Learn, https://learn.microsoft.com/en-us/power-automate/faqs-copilot-generative-answers-power-automate-desktop, updated 29 Oct 2026.
  - "You should constantly review the answers provided by the copilot's generative answers capability before using them."
- **Zapier.** No explicit "AI can be wrong" statement on the AI by Zapier page or on "Use of AI within Zapier" (https://help.zapier.com/hc/en-us/articles/26583719914381, updated 3 Dec 2026). The only guidance is "Review the output and edit the prompt or settings as needed." Zapier does document an approval pause: UNVERIFIED (snippet) "A live run can pause for your review when a tool call needs approval."
- **Microsoft AI Builder.** The text generation page (https://learn.microsoft.com/en-us/ai-builder/azure-openai-model-papp, updated 15 Jan 2026) has no accuracy disclaimer. It says only: "Preview features aren't meant for production use and might have restricted functionality."

---

## Blocked/failed loads
- https://help.make.com/overview-of-error-handling: 404. The ?hl=en variant worked.
- https://slack.com/help/articles/16962782441619: 404. I did not retry and found no other Slack plan page.
- https://help.make.com/error-handling: loaded, but it is only an index page.
- Not fetched, snippet only: Zapier blog "Zapier Agents is now AI by Zapier"; Microsoft Tech Community post on Windows 11 including Power Automate for desktop; trade press on the Agent Builder shutdown.

## Not found on primary pages
- That Workspace Studio was formerly called "Flows". The official pages fetched don't say it.
- A number of Outlook rules (there is a size limit, 256 KB, not a count).
- Zapier's autoreplay retry count, on the current page.


## Appendix B · Rules

Researched 11 Dec 2026

# AI task automation: rules and security facts (primary sources only)

Note on quoting: the fetch tool truncates long quotes, so some quotes below are split segments of one sentence (marked "..."). Anything not word-for-word is marked "(paraphrase)".

---

## 1. UK GDPR: processors (Art 28) and records of processing (Art 30)

**Source:** UK GDPR Article 28, "Processor". Publisher: legislation.gov.uk (The National Archives). URL: https://www.legislation.gov.uk/eur/2016/679/article/28
Version: "Latest available (Revised)". Timeline dates for Art 28: 27/04/2016, 31/01/2020, 31/12/2020, 20/08/2025, 30/09/2026. The latest change (30/09/2026) substituted a word in Art 28(8). **RECENT CHANGE:** the UK GDPR text was amended in 2025–2026 (probably Data (Use and Access) Act 2025 commencement. That is my inference and UNVERIFIED: check the amendment notes on the page). Arts 28(1)-(3) quoted here were not affected.

- Art 28(1): "Where processing is to be carried out on behalf of a controller, the controller shall use only processors providing ... sufficient guarantees to implement appropriate technical and organisational measures in such a manner ... that processing will meet the requirements of this Regulation and ensure the protection of the rights of the data subject."
- Art 28(2): "The processor shall not engage another processor without prior specific or general written authorisation of the controller."
- Art 28(3) opening: "Processing by a processor shall be governed by a contract or other legal act under [domestic law]..." (UK text substitutes "domestic law".)

**Source:** UK GDPR Article 30, "Records of processing activities". legislation.gov.uk. URL: https://www.legislation.gov.uk/eur/2016/679/article/30
Latest recorded change: 30/09/2026 (a word substitution in para 4).

- Art 30(1): "Each controller and, where applicable, the controller's representative, shall maintain a record of processing activities under its responsibility. That record shall contain all of the following information:"
- 30(1)(b): "the purposes of the processing"; (d): "the categories of recipients to whom the personal data have been or will be disclosed"; (g): "where possible, a general description of the technical and organisational security measures".
- Art 30(5) exemption: the obligations "shall not apply to an enterprise or an organisation employing fewer than 250 persons" unless the processing is likely to result in a risk to data subjects' rights, "the processing is not occasional", or it includes special category or criminal-offence data. (Second half of this sentence is a paraphrase around the quoted fragments.)

**Page point (our inference, not a quote):** a SaaS automation tool that stores or moves customer personal data for you acts as a processor. Connecting a new one means Art 28 applies (sufficient guarantees plus a written contract or DPA), and the tool becomes another recipient for the Art 30 record. A recurring automation is "not occasional" processing, so the under-250 exemption usually does not apply to it.

---

## 2. OAuth app consent and third-party app access

### Microsoft Entra ID: user consent
**Title:** "Configure How Users Consent to Applications - Microsoft Entra ID". Microsoft Learn. URL: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent. Updated: 2026-12-07.

- "Before an application can access your organization's data, a user must grant the application permissions to do so."
- "By default, all users are allowed to consent to applications for permissions that don't require administrator consent. For example, by default, a user can consent to allow an app to access their mailbox but can't consent to allow an app unfettered access to read and write to all files in your organization."
- "To reduce the risk of malicious applications attempting to trick users into granting them access to your organization's data, we recommend that you allow user consent only for applications that have been published by a verified publisher."
- Built-in option: "Allow user consent for apps from verified publishers, for selected permissions": "Allow limited user consent only for apps from verified publishers and apps that are registered in your tenant, and only for permissions that you classify as *low impact*."
- Legacy option: "Allow user consent for apps": "This option allows all users to consent to any permission that doesn't require admin consent, for any application".
- User consent can also be disabled entirely (the page has "Disable user consent" sections). (paraphrase)
- "Any updates to user consent settings only affect future consent operations for applications. Existing consent grants remain unchanged..."
- Admin path in the portal: Identity > Applications > Enterprise apps > Consent and permissions > User consent settings.

### Microsoft Entra ID: admin consent workflow
**Title:** "Configure the admin consent workflow - Microsoft Entra ID". Microsoft Learn. URL: https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow. Updated: 2026-02-19.

- "The admin consent workflow gives admins a secure way to grant access to applications that require admin approval. When a user tries to access an application but is unable to provide consent, they can send a request for admin approval. The request is sent via email to admins who are designated as reviewers."
- "Simply designating them as a reviewer doesn't elevate their privileges."
- Setting name: "Users can request admin consent to apps they are unable to consent to".
- "It can take up to an hour for the workflow to become enabled."

### Google Workspace: third-party app access
**Title:** "Control which apps access Google Workspace data". Google Workspace Admin Help. URL: https://knowledge.workspace.google.com/admin/apps/control-which-apps-access-google-workspace-data. Last updated: 2026-12-10.
**RECENT CHANGE:** the old URL https://support.google.com/a/answer/7281227 now 301-redirects to knowledge.workspace.google.com. Cite the new domain.

Access levels admins can set per configured app:
- Trusted: "App has access to all Google Workspace services (OAuth scopes), including restricted services."
- Limited: "App can only access unrestricted Google services."
- Specific Google data: "Can request data access only to scopes that you specify when configuring the app."
- Blocked: "App can't access any Google data."

Settings for unconfigured third-party apps:
- "Allow users to access any third-party apps" (the default)
- "Allow users to access third-party apps that only request basic info needed for Sign in with Google"
- "Don't allow users to access any third-party apps"

---

## 3. NCSC: shadow IT and shadow AI

**Title:** "Shadow IT". NCSC (ncsc.gov.uk). URL: https://www.ncsc.gov.uk/guidance/shadow-it. Published 27 July 2023, reviewed 14 August 2026.
- Shadow IT "refers to the unknown assets that are used within an organisation for business purposes."
- "shadow IT is rarely the result of malicious intent. It's normally due to employees struggling to use sanctioned tools or processes to complete a specific task."
- "Less well understood are shadow cloud services."
- Causes include "approved tools or SaaS services not providing the required functionality".

**Title:** "The hidden risks of shadow AI". NCSC blog, Simon B (Senior Cloud Researcher). URL: https://www.ncsc.gov.uk/blogs/the-hidden-risks-of-shadow-AI. Published 7 September 2026. **NEW (2026).**
- "The NCSC is not recommending that individuals stop using AI" (sentence continues in the source)
- "think carefully about which apps and services you are using before you share data."
- "Providing shadow AI access to company or customer data likely increases the risk of data breaches" (sentence continues in the source)

---

## 4. OWASP Top 10 for LLM Applications 2025: LLM01 Prompt Injection

**Title:** "LLM01:2025 Prompt Injection". OWASP Gen AI Security Project. URL: https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- "A Prompt Injection Vulnerability occurs when user prompts alter the LLM's behavior or output in unintended ways."
- "Indirect prompt injections occur when an LLM accepts input from external sources, such as websites or files."
- Mitigations (paraphrase, the fetch tool would not return verbatim text): give the model least-privilege access and handle tool calls in code instead of handing the model credentials; require human approval for privileged or high-risk actions; separate and mark untrusted external content.
**Page point:** an AI step that reads incoming emails, form text or attachments is taking external input, so the indirect prompt injection risk applies. Its output should feed narrow, validated actions (labels, fields), with a human checking anything high-risk.

---

## 5. EU AI Act Article 4: AI literacy, as amended

**Title:** "Article 4: AI literacy". AI Act Service Desk, European Commission. URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-4. The page marks paragraphs 1–3 "AMENDED" and notes: "Where shown, "NEW" and "AMENDED" identify passages containing additions or amendments to the original AI Act made by the Digital Omnibus on AI."

- Art 4(1): "Providers and deployers of AI systems shall take measures to support the development of AI literacy of their staff and other persons dealing with the operation and use of AI systems on their behalf, taking into account their technical knowledge, experience, education and training and the context the AI systems are to be used in, and considering the persons or groups of persons on whom the AI systems are to be used. This obligation does not require providers or deployers to guarantee any specific level of AI literacy of any individual."
- Art 4(2): "The Commission and the Member States shall support and facilitate the efforts of providers and deployers of AI systems, in particular SMEs, in fulfilling their obligation under paragraph 1 of this Article. For that purpose, the Commission shall publish practical examples of how to comply with that obligation on the single information platform referred to in Article 62(3), point (b)."
- Art 4(3): "The Board shall adopt recommendations, taking into account European competence frameworks, to support the Commission and Member States in the promotion of AI literacy required under paragraph 1, including by setting out common objectives."

**Dates.** Source: "AI Literacy - Questions & Answers", European Commission (digital-strategy.ec.europa.eu), https://digital-strategy.ec.europa.eu/en/faqs/ai-literacy-questions-answers, last updated 26 November 2026.
- Original Art 4 "entered into application on 2 February 2025".
- "The supervision and enforcement rules apply from 2 August 2026 onwards."
- The Omnibus amendments "entered into force in mid-July 2026". The Commission presented the Omnibus "on 19 November 2025".
- Amending act: Regulation (EU) 2026/1744 (EUR-Lex OJ L_202601744). The regulation number comes from the FAQ's ELI link and the EUR-Lex search result. I did not open the OJ page, so the exact publication date is UNVERIFIED.
**RECENT CHANGE:** the old wording required measures "to ensure, to their best extent, a sufficient level of AI literacy" (from memory of the original text, not re-fetched: UNVERIFIED). The amended text says "take measures to support" and adds that no specific level has to be guaranteed. The duty still sits with providers and deployers, so a business using AI steps in its automations is a deployer.

---

## 6. Research on time savings (peer-reviewed only)

**Brynjolfsson, Li, Raymond, "Generative AI at Work"**, The Quarterly Journal of Economics, Vol 140, Issue 2, May 2025, pp. 889–942, published 4 Feb 2025. DOI: https://doi.org/10.1093/qje/qjae044. Record: https://academic.oup.com/qje/article/140/2/889/7990658
- (paraphrase of abstract) Staggered rollout of a generative AI assistant to 5,172 customer-support agents. Productivity (issues resolved per hour) rose about 15% on average. Less experienced and lower-skilled workers gained the most, and the most experienced saw small gains.

**Noy and Zhang, "Experimental evidence on the productivity effects of generative artificial intelligence"**, Science 381(6654): 187–192, 14 July 2023. DOI: 10.1126/science.adh2586 (metadata from api.crossref.org, the DOI registry).
- (paraphrase) Preregistered experiment with 453 college-educated professionals on occupation-specific writing tasks. Half were given ChatGPT. Completion time fell and quality rose. Abstract fragment: "ChatGPT substantially raised productivity."
- The widely cited "40% faster / 18% better" figures come from MIT News, not the journal page I could read: UNVERIFIED. Do not use them.

Caveat for the page: both studies cover AI assistance on knowledge work, not rule-based task automation. Neither gives a figure for time saved by automating a recurring task. Do not present them as automation ROI.

Skipped: vendor surveys (Superhuman's "up to 66%", Zapier/ClickUp stats), arXiv working papers (Dillon et al. 2504.11436, not peer-reviewed), St. Louis Fed blog estimates (commentary built on surveys).

---

## Blocked/failed loads
- https://www.science.org/doi/10.1126/science.adh2586: HTTP 403 (used Crossref metadata instead)
- https://support.google.com/a/answer/7281227: 301 redirect to knowledge.workspace.google.com (followed, loaded)
- EUR-Lex OJ L_202601744: not fetched (date of publication unverified)
