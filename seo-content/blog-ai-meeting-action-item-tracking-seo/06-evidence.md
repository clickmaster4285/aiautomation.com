# 06 Evidence: AI meeting action item tracking

Date checked: 2026-12-16. Every quote below was read from the page on that date (WebFetch, or for Jira, Atlassian's published OpenAPI spec). Quotes are verbatim. Long passages are given in consecutive verbatim segments joined with "/". Where the fetch tool only summarised a page, the item is marked **PARAPHRASE ONLY: do not quote**.

Rules for the writer: no legal conclusions; attribute every vendor claim to the vendor; state plan or licence dependencies wherever a feature is named.

---

## 1. Microsoft Teams / Microsoft Graph

### 1.1 Meeting AI Insights API (what it returns, licence, delay)
Source: "Graph APIs to Fetch Meeting Insights - Teams", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/meeting-transcripts/meeting-insights
Page updated: 2026-12-04

| Quote | Location | Safe to use as |
|---|---|---|
| "Meeting AI Insights API is part of the Microsoft 365 Copilot API namespace. You can only fetch insights on behalf of a Microsoft 365 Copilot licensed user." | Important box at top | Licence dependency. Copilot licence per user is required. |
| "To access these APIs, users must have a Microsoft 365 Copilot license. Payment models or evaluation mode aren't applicable for these APIs" | License requirements for Teams meeting AI insights APIs | Same. |
| "The Meeting AI Insights API enables you to programmatically access structured AI-generated insights from transcribed Microsoft Teams meetings. These insights include: Comprehensive conversation summaries / Action items extracted from the discussion / Utterances where participants are directly mentioned" | Intro | What the API returns. |
| "Insights are generated after the meeting concludes and are accessible through Microsoft Graph API endpoints." | Intro | Timing. |
| "AI Insights API doesn't yet support channel meetings." | Note in intro | Limitation. |
| "You must turn on the transcription or recording for the meeting to generate insights." | Prerequisites | No transcript, no insights. |
| "`actionItems` / Contains the action items generated from the meeting conversation. The action items include a summary of the action item and the assigned owner." | Property table under Fetch meeting insights | Shape of output. Example response shows `title`, `text`, `ownerDisplayName` (a display name, not a user ID; owner must still be resolved to an account). |
| "AI-generated insights might take up to four hours to be available after a meeting ends." | Get notified when meeting AI insights are available; repeated in Limitations | Delay to design for. |
| "AI-generated insights are available only after a meeting ends. The API doesn't support accessing live notes during a meeting." | Limitations | Limitation. |
| "Your app might receive more than one notification for the same AI insight object. Use the `id` in `resourceData` to identify and ignore duplicate notifications." | Best practices for AI insight notifications | Official support for dedupe step. |
| "A meeting can have more than one AI insight object, because each meeting transcript has an associated AI insight object." | Best practices for AI insight notifications | Multiple outputs per meeting. |
| "Respond to each notification with a `2xx` status code as soon as possible and process the notification asynchronously." | Best practices for AI insight notifications | Webhook handling pattern. |
| "These classifications are converted into tasks or notes in Azure DevOps, Jira, or Notion and assigned to the correct stakeholders using Graph user identities." | Use cases table, row 2 | Microsoft's own example of the transcript-to-task pattern. |
| "The timestamp type represents the date and time information using the ISO 8601 format and is always in Coordinated Universal Time (UTC)." | createdDateTime property row | Timestamps arrive in UTC. |

### 1.2 callAiInsight resource
Source: "callAiInsight resource type", Microsoft Learn
URL fetched: https://learn.microsoft.com/en-us/graph/api/resources/callaiinsight?view=graph-rest-1.0 (canonical: https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/meeting-insights/resources/callaiinsight)
Page updated: 2025-08-08

| Quote | Location | Safe to use as |
|---|---|---|
| "The collection of AI-generated action items. Read-only." | Properties, actionItems | Field definition. |
| "APIs under the `/beta` version are subject to change. Use of these APIs in production applications is not supported." | Important box | Caveat on beta-only properties (e.g. `recapUrl`). |

### 1.3 callTranscript resource
Source: "callTranscript resource type - Microsoft Graph v1.0", Microsoft Learn
URL: https://learn.microsoft.com/en-us/graph/api/resources/calltranscript?view=graph-rest-1.0
Page updated: 2026-06-29

| Quote | Location | Safe to use as |
|---|---|---|
| "Represents a transcript associated with an online meeting and ad hoc calls." | Intro | Raw transcripts are a separate Graph resource. Note: page points to "Tenant administrator controls for transcript access" (not fetched). |
| "The time-aligned metadata of the utterances in the transcript. Read-only." | Properties, metadataContent | Transcripts carry utterance timing, useful for linking a candidate item back to the source line. |

### 1.4 Recording and transcription notice / consent in Teams
Source: "Manage participant agreement for recording and transcription - Microsoft Teams", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoftteams/participant-agreement-recording-transcription
Page updated: 2026-05-11

| Quote | Location | Safe to use as |
|---|---|---|
| "You can use the Teams admin center or PowerShell to manage whether meetings created by organizers with this assigned policy can require participants to provide explicit consent to be recorded and transcribed." | Intro | Admin can require explicit consent. |
| "When a participant decides to un-mute, turn on their camera, or share content, they're asked to respond 'Yes' or 'No' to consent to be included in the meeting recording and transcription. If a participant responds 'No' to the question, they have a view-only meeting experience." | Intro | Participant experience. |
| "The consent choice for each participant is included in the attendance report." | Intro | Consent is logged. |
| "Off / Disabled / This setting is the default value. For organizers with this policy, participants aren't asked for consent to be recorded and transcribed." | Settings table | Explicit consent is OFF by default; do not imply Teams asks for consent out of the box. |

Source: "Manage Teams recording policies for meetings and events - Microsoft Teams", Microsoft Learn
URL: https://learn.microsoft.com/en-us/microsoftteams/meeting-recording
Page updated: 2026-11-07

| Quote | Location | Safe to use as |
|---|---|---|
| "When organizers turn off Microsoft Copilot in Teams meetings and events, recording and transcription are also turned off." | Note at top | Copilot/transcription coupling. |
| "Both the organizer and recording initiator need to have recording permissions to record the meeting or event." | Allow or prevent users from recording | Admin policy control. |
| "When you add your privacy policy URL, your URL replaces the default Teams meeting recording and transcription privacy statement." | Set a custom privacy policy URL | Organisations can point participants to their own privacy notice. |

FAILURE: https://learn.microsoft.com/en-us/microsoftteams/explicit-recording-consent returned 404. Use the participant-agreement page above instead.

### 1.5 Microsoft accuracy statements
Source: "Recap a Teams meeting", Microsoft Support
URL: https://support.microsoft.com/en-US/teams/meetings-events/recap-a-teams-meeting (no page date returned)

| Quote | Location | Safe to use as |
|---|---|---|
| "Be sure to verify your results because AI-generated content could be incorrect." | Page body | Vendor's own accuracy caveat. |

Source: "Frequently asked questions about meeting audio recap", Microsoft Support
URL: https://support.microsoft.com/en-US/Teams/meetings-events/frequently-asked-questions-about-meeting-audio-recap

| Quote | Location | Safe to use as |
|---|---|---|
| "AI-generated content might be missing key information and contain inaccurate content." | Limitations section | Caveat (note: this page is about audio recap, a related feature; say so if cited). |
| "Users can listen to the meetings' original recordings or read the transcripts to check for accuracy." | Limitations section | Supports "link each item back to the transcript". |

Source: "Application card: Microsoft Copilot (for organizations)", Microsoft Learn
URL fetched: https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (canonical: https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-application-card)
Page updated: 2026-11-04

| Quote | Location | Safe to use as |
|---|---|---|
| "AI can make mistakes. It could potentially generate nonsensical content or fabricate content that might sound reasonable but is factually inaccurate." | Limitations, Information reliability | Vendor statement on fabrication. |
| "However, in summarizing content from various sources, Microsoft Copilot may include information in its response that isn't present in its input sources. In other words, it may produce ungrounded results." | Safety components and mitigations, Grounding in business data | Directly relevant to summaries/action items. |
| "The outputs generated may be inaccurate, incomplete, biased, misaligned, or irrelevant to your intended goals." | Best practices, Exercise human oversight when appropriate | Human review justification. |
| "Overreliance on AI happens when users accept incorrect or incomplete AI outputs, mainly because mistakes in AI outputs may be hard to detect." | Best practices, Be aware of the risk of overreliance | Why approval step matters. |
| "Users should exercise caution when designing and/or deploying agentic AI systems in sensitive domains where agent actions are irreversible or highly consequential." | Best practices, Exercise caution when designing agentic AI | Supports approval before writes. |

---

## 2. Zoom

### 2.1 Meeting summary with AI Companion
Source: "Using Meeting Summary with AI", Zoom Support (KB0058013)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0058013 (no page date shown)

| Quote | Location | Safe to use as |
|---|---|---|
| "Meeting summary uses AI technology, which may include third-party models," / "and allows meeting hosts to initiate an AI-generated summary of their meeting." | Overview | What it is. |
| "When the host enables this feature in a meeting, participants may automatically receive a summary after the meeting ends," / "if the host chose to share it with them." | Overview | Who receives it (host choice). |
| "Meeting summary uses speech-to-text data to generate summary of the meeting." | Overview | Input is transcript. |
| "Participants must be signed in to their Zoom account during the meeting to receive the summary automatically" | Body | Distribution limit. |
| "Anyone who receives the meeting summary may save and share it with apps and others." | Body | Privacy point: summaries travel. |
| "Meeting Summary is available to customers with an active BAA." | Prerequisites | Plan note. |

NOTE: The fetch reported that the term "next steps" does NOT appear in this article, and it contains no accuracy disclaimer. Do not attribute a "next steps" or accuracy statement to KB0058013.

Source: "Enabling or disabling meeting summary with AI", Zoom Support (KB0057960)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057960 (no date shown)

| Quote | Location | Safe to use as |
|---|---|---|
| "Zoom Workplace Pro, Zoom Workplace Pro Plus, Zoom Workplace Business, Zoom Workplace Business Plus," / "Zoom Workplace Enterprise, Zoom Workplace Enterprise Plus, or Enterprise Bundle account" | Prerequisites | Plan dependency (paid plans). |
| "Account owners and admins can enable or disable the Meeting summary with AI feature." | Overview | Admin control. |
| "If enabled, an email notification is sent when sharing the meeting summary with users." | Settings, "Send an email notification when sharing with participants" | Distribution setting. |

"Next steps" not mentioned on this page either.

### 2.2 Zoom "next steps" (vendor blog, self-reported)
Source: "Zoom's federated AI approach delivers superior quality results for AI Companion's most popular features", Zoom blog, Xuedong Huang (CTO), 26 March 2024
URL: https://zoom.com/en/blog/federated-ai-approach-best-quality-for-most-popular-features

| Quote | Location | Safe to use as |
|---|---|---|
| "We recently benchmarked our results for the two most popular components of Meeting Summary: meeting recaps and next steps." | Body | Confirms "next steps" is a Meeting Summary component (official Zoom source). |
| "Zoom AI Companion reduced relative errors by over 20% (for Zoom meeting summary's "recaps") and 60% (for "next steps")" / "in comparison to GPT-4 in our internal human-validated blind benchmarking." | Body | ONLY as an attributed, self-reported vendor claim (2024). Implies next-step extraction has a measurable error rate. Do not present as independent. |

No official Zoom accuracy disclaimer for next steps was found. Community forum posts reporting wrong names or missing items exist but are user posts, not usable as evidence.

### 2.3 Zoom recording and AI notices
Source: "Modifying recording notification prompts", Zoom Support (KB0068228)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0068228 (no date shown)

| Quote | Location | Safe to use as |
|---|---|---|
| "Zoom will always notify meeting participants that a meeting is being recorded." | Body | Built-in recording notice. |
| "For participants joining by desktop app or mobile app, the screen will display a recording consent disclaimer." | Body | Same. |
| "account owners and admins can disable the disclaimer for internal participants" | Body, Enterprise/API/Education/Business 100+ licences | Plan-dependent; disclaimer can be turned off for internal users on larger plans. |

Source: "Customizing the recording consent disclaimer", Zoom Support (KB0068402)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0068402

| Quote | Location | Safe to use as |
|---|---|---|
| "Participants receive a notification when a recording starts or when they join a session that is already being recorded." | Body | Recording notice. |

Source: "Configuring the custom message for AI", Zoom Support (KB0082011)
URL: https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0082011

| Quote | Location | Safe to use as |
|---|---|---|
| "When enabled, non-host participants join meetings with their camera and microphone disabled" | Body | Admin-configurable AI notice that gates participation until accepted. Other details (90-second display) were summarised by the tool: PARAPHRASE ONLY. |

---

## 3. Google Meet "Take notes for me"

Source: "Take notes for me in Google Meet", Google Meet Help
URL: https://support.google.com/meet/answer/14754931?hl=en (no page date returned)

| Quote | Location | Safe to use as |
|---|---|---|
| "This feature requires an eligible Google Workspace edition or Google AI plan." | Introduction | Edition dependency (do not list specific editions; none were quoted). |
| "Next steps: This section lists the actionable items and assigned tasks." | Use "Take notes for me" > Optional customizable settings | What it produces. |
| "Full notes: This tab contains a longer, more detailed overview of the meeting, including a summary, action items, and details." | After the meeting > Review the notes document | Output format (Google Doc). |
| "As the organizer, receive an email with a link to the recap shortly after the meeting ends." | Introduction | Who receives. |
| "Notes are shared only with individuals added to the calendar invite." | FAQs > Who has access permission to the notes doc? | Access scope. |
| "Google Meet informs all meeting participants that notes are being taken." | Optional customizable settings | Participant notice. |
| "Sometimes, the meeting summary can be incomplete, inaccurate, or not generated." | Troubleshooting issues | Vendor accuracy caveat. |
| "This feature supports one language at a time." / "Multiple languages spoken in the same meeting aren't currently supported." | Introduction | Limitation. |
| "The meeting organizer must have the Workspace edition that includes "Take notes for me."" | After the meeting > Find and access the meeting notes | Licence sits with organiser. |

---

## 4. Task tool APIs

### 4.1 Asana: create a task
Source: "Create a task", Asana Developers API reference
URL: https://developers.asana.com/reference/createtask
Page updated: 2026-12-15

| Quote | Location | Safe to use as |
|---|---|---|
| "Every task is required to be created in a specific workspace, and this workspace cannot be changed once set." | Endpoint description | Required context. |
| "A string identifying a user. This can either be the string "me", an email, or the gid of a user." | assignee field | Owner must map to an Asana user (email or gid). |
| "The localized date on which this task is due, or null if the task has no due date." / "This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`." | due_on field | Date-only deadline. |
| "The UTC date and time on which this task is due, or null if the task has no due time." / "This takes an ISO 8601 date string in UTC and should not be used together with `due_on`." | due_at field | Date-time deadline in UTC. |

Idempotency: the create-task page does not mention idempotency (checked first 100,000 of 101,752 characters).

Source: "Rate limits", Asana Developers
URL: https://developers.asana.com/docs/rate-limits
Page updated: 2026-07-03

| Quote | Location | Safe to use as |
|---|---|---|
| "Requests that hit any of our rate limits receive a `429 Too Many Requests` response" / "which contains the standard `Retry-After` header indicating how many seconds the client should wait before retrying." | Body | Retry behaviour. |
| "Automatic retry typically applies to idempotent methods" | Body | Retry caveat. |
| "...if you retry `POST` creates yourself, make them idempotent so a retry can't create a duplicate." | Body (trimmed by tool; leading text not captured) | Asana's own advice: the caller must make creates idempotent. Supports "store an external key / check before create". Quote only the captured fragment. |
| Free vs paid per-minute limits (150 / 1,500) | Table | PARAPHRASE ONLY (tool summarised the table). |

Source: "Webhooks", Asana Developers
URL: https://developers.asana.com/docs/webhooks-guide
Page updated: 2026-03-23

| Quote | Location | Safe to use as |
|---|---|---|
| "This system is designed for at-most-once delivery, meaning in exceptional circumstances we may fail to deliver events." | Body | Do not rely only on webhooks for status sync. |
| "we will retry delivery with exponential backoff." | Body | Delivery retry. |

### 4.2 Jira Cloud: create issue
Source: Jira Cloud platform REST API v3 OpenAPI spec published by Atlassian (the HTML reference page https://developer.atlassian.com/cloud/jira/platform/rest/v3/api-group-issues/ was too large to fetch; content truncated). Spec URL: https://dac-static.atlassian.com/cloud/jira/platform/swagger-v3.v3.json, version string 1001.0.0-SNAPSHOT-153130df..., downloaded 2026-12-16. Text below is the operation description for POST /rest/api/3/issue, which is the same text the reference page renders.

| Quote | Location | Safe to use as |
|---|---|---|
| "Creates an issue or, where the option to create subtasks is enabled in Jira, a subtask." | Create issue, description | Endpoint. |
| "The fields that can be set in the issue or subtask are determined using the Get create issue metadata. These are the same fields that appear on the issue's create screen." | Create issue, description | Fields vary by project; check createmeta. |
| "Permissions required: Browse projects and Create issues project permissions for the project in which the issue or subtask is created." | Create issue, description | Permission requirement. |
| Example body: `"assignee": {"id": "5b109f2e9729b51b54dc274d"}` and `"duedate": "2019-05-11"` | Create issue, request example | Assignee is an Atlassian account ID; duedate is a date-only string. (Describe, do not over-quote.) |

Idempotency: the string "idempot" does not appear anywhere in the Create issue operation. In the whole spec it appears once, on a different endpoint (add watcher: "This operation is idempotent."). Safe to say: Jira's create-issue docs describe no idempotency key.

Source: "Rate limiting", Atlassian Developer (Jira Cloud)
URL: https://developer.atlassian.com/cloud/jira/platform/rate-limiting/
Page: "Last updated Dec 15, 2026"

| Quote | Location | Safe to use as |
|---|---|---|
| "When any limit is exceeded, Jira returns an HTTP `429 Too Many Requests` response." | Body | Rate limiting. |
| "Only retry if the API is idempotent and the response includes a `Retry-After` header." | Retry guidance | Key: blind retries of create calls are discouraged. |
| "Implement retry logic that backs off exponentially rather than retrying immediately." | Retry guidance | Backoff. |
| "Add random jitter to avoid the thundering herd problem." | Retry guidance | Backoff. |
| "Cap the number of retries (e.g., 4 attempts) to prevent infinite loops." | Implementation guidance | Backoff. |

### 4.3 Microsoft Planner (Graph): create plannerTask
Source: "Create plannerTask - Microsoft Graph v1.0", Microsoft Learn
URL: https://learn.microsoft.com/en-us/graph/api/planner-post-tasks?view=graph-rest-1.0
Page updated: 2025-07-23

| Quote | Location | Safe to use as |
|---|---|---|
| "The plannerTask planId property must be set to an existing plannerPlan object's ID." | Request body | Required. |
| Permissions table: Delegated (work or school) "Tasks.ReadWrite"; Application "Tasks.ReadWrite.All"; personal Microsoft account "Not supported." | Permissions | Permission scope. |
| Example request assigns via `"assignments": { "<user-id>": { "@odata.type": "#microsoft.graph.plannerAssignment", ... } }` | Example | Assignee is a user ID. |

### 4.4 Microsoft To Do (Graph): create todoTask
Source: "Create todoTask - Microsoft Graph v1.0", Microsoft Learn
URL: https://learn.microsoft.com/en-us/graph/api/todotasklist-post-tasks?view=graph-rest-1.0
Page updated: 2025-12-03

| Quote | Location | Safe to use as |
|---|---|---|
| "Create a new task object in a specified todoTaskList." | Intro | Endpoint. |
| Permissions: Delegated "Tasks.ReadWrite"; Application "Not supported." | Permissions | To Do creation needs delegated (user) auth, no app-only. |
| "dueDateTime / dateTimeTimeZone / The date in the specified time zone that the task is to be finished." | Request body table | Due date carries a time zone. |
| "reminderDateTime / dateTimeTimeZone / The date and time for a reminder alert of the task to occur." | Request body table | Native reminders. |

Source: "dateTimeTimeZone resource type", Microsoft Learn
URL: https://learn.microsoft.com/en-us/graph/api/resources/datetimetimezone?view=graph-rest-1.0
Page updated: 2025-02-11

| Quote | Location | Safe to use as |
|---|---|---|
| "Describes the date, time, and time zone of a point in time." | Intro | Supports storing zone with date. |
| "Represents a time zone, for example, "Pacific Standard Time"." | timeZone property | Windows-style zone names; IANA names also listed as additional zones. |

### 4.5 Microsoft Graph throttling
Source: "Microsoft Graph throttling guidance", Microsoft Learn
URL: https://learn.microsoft.com/en-us/graph/throttling
Page updated: 2025-08-06

| Quote | Location | Safe to use as |
|---|---|---|
| "Avoid immediate retries, because all requests accrue against your usage limits." | Best practices to handle throttling | Retry pattern. |
| "If no `Retry-After` header is provided by the response, we recommend implementing an exponential backoff retry policy." | Note | Backoff. |
| "You should instead use change tracking and change notifications when available." | Best practices to avoid throttling | Supports webhooks over polling for insights. |

### 4.6 Idempotency summary (safe wording)
- Asana: no idempotency key on create task; Asana's rate-limit page tells callers to make retried POST creates idempotent themselves.
- Jira Cloud: no idempotency key on create issue; Atlassian says only retry if the API is idempotent.
- Graph Planner/To Do: no idempotency key on the create pages read.
- Safe line: "None of the create endpoints we checked accept an idempotency key, so the workflow must store its own reference (meeting ID + item ID) and check for an existing task before creating one." (This is our design inference, not a vendor quote.)

---

## 5. Date and time zone handling

Source: RFC 3339, "Date and Time on the Internet: Timestamps", IETF
URL: https://www.rfc-editor.org/rfc/rfc3339

| Quote | Location | Safe to use as |
|---|---|---|
| "This document defines a date and time format for use in Internet protocols that is a profile of the ISO 8601 standard" | Abstract | Standard reference. |
| "Because the daylight saving rules for local time zones are so convoluted" / "and can change based on local law at unpredictable times," / "true interoperability is best achieved by using Coordinated Universal Time (UTC)." | Section 4.1 | Store timestamps in UTC. |
| "the actual relationship to UTC may be dependent on the unknown or unknowable actions of politicians or administrators." | Section 1 | Why to keep the zone name for future local deadlines. |
| "If the time in UTC is known, but the offset to local time is unknown, this can be represented with an offset of "-00:00"." | Section 4.3 | Optional detail. |

Source: "Time Zone Database", IANA
URL: https://www.iana.org/time-zones (latest release shown: 2026f, 2026-10-27)

| Quote | Location | Safe to use as |
|---|---|---|
| "The Time Zone Database (often called tz or zoneinfo) contains code and data that represent the history of local time" / "for many representative locations worldwide." | Page body | Authority for zone names like Europe/London. |
| "It is updated periodically to reflect changes made by political bodies to time zone boundaries," / "UTC offsets, and daylight-saving rules." | Page body | Why to store a zone ID, not just an offset. |

---

## 6. Recording consent and privacy (no legal conclusions)

### 6.1 US federal: one-party consent baseline
Source: 18 U.S. Code § 2511, Cornell Law School Legal Information Institute
URL: https://www.law.cornell.edu/uscode/text/18/2511

| Quote | Location | Safe to use as |
|---|---|---|
| "It shall not be unlawful under this chapter for a person not acting under color of law to intercept" / "a wire, oral, or electronic communication where such person is a party to the communication" / "or where one of the parties to the communication has given prior consent to such interception" / "unless such communication is intercepted for the purpose of committing any criminal or tortious act" / "in violation of the Constitution or laws of the United States or of any State." | § 2511(2)(d) | Federal law allows one-party consent; note "or of any State": state law can be stricter. Pair with "rules vary by state and country; get legal advice". |

FAILURES (all-party consent state statutes and overviews):
- California Penal Code § 632, leginfo.legislature.ca.gov: HTTP 403.
- California Penal Code § 632, law.justia.com: HTTP 403.
- Justia 50-state survey on recording calls: HTTP 403.
- Washington RCW 9.73.030 (app.leg.wa.gov): connection timeout.
- Florida Statute 934.03 (leg.state.fl.us): connection timeout.
- A curl fallback was blocked by the session's permission policy.
Result: no verified all-party-consent quote. Do NOT name specific all-party states in the article unless verified later. Safe wording: "US federal law permits recording with one party's consent, but the federal statute itself refers to state laws, and some states require more."

### 6.2 UK GDPR transparency and minimisation
Source: UK GDPR (Regulation (EU) 2016/679 as retained), legislation.gov.uk, "Latest available (Revised)"; latest Article 13 amendment listed 30/09/2026
URL: https://www.legislation.gov.uk/eur/2016/679/article/13

| Quote | Location | Safe to use as |
|---|---|---|
| "Where personal data relating to a data subject are collected from the data subject, the controller shall," / "at the time when personal data are obtained, provide the data subject with all of the following information:" | Article 13(1) | Transparency duty. This is the UK version; EU GDPR Article 13(1) has equivalent wording but the EUR-Lex fetch failed, so cite as UK GDPR. |
| "the purposes of the processing for which the personal data are intended as well as the legal basis for the processing;" | Article 13(1)(c) | What participants must be told. |
| "the recipients or categories of recipients of the personal data, if any;" | Article 13(1)(e) | Relevant when transcripts go to an AI vendor or task tool. |
| "the period for which the personal data will be stored, or if that is not possible," / "the criteria used to determine that period;" | Article 13(2)(a) | Retention. |

Source: UK GDPR Article 5, legislation.gov.uk
URL: https://www.legislation.gov.uk/eur/2016/679/article/5

| Quote | Location | Safe to use as |
|---|---|---|
| "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed" ('data minimisation'); | Article 5(1)(c) | Send only needed transcript text to the model / task tool. |
| "kept in a form which permits identification of data subjects for no longer than is necessary" | Article 5(1)(e) | Retention of transcripts. |

FAILURES: ICO pages (right to be informed; data minimisation) returned HTTP 403. EUR-Lex GDPR (two URL forms) returned empty content. EU AI Act not researched (not directly relevant).

---

## 7. LLM risks (OWASP Top 10 for LLM Applications 2025)

Source: "LLM09:2025 Misinformation", OWASP Gen AI Security Project
URL: https://genai.owasp.org/llmrisk/llm092025-misinformation/

| Quote | Location | Safe to use as |
|---|---|---|
| "Misinformation occurs when LLMs produce false or misleading information that appears credible." | Description | Definition. |
| "One of the major causes of misinformation is hallucination—when the LLM generates content that seems accurate but" / "is fabricated." | Description | Hallucination definition (e.g. invented owner or deadline). |
| "Implement human oversight and fact-checking processes, especially for critical or sensitive information." | Prevention and Mitigation | Human review step. |
| "Ensure that human reviewers are properly trained to avoid overreliance on AI-generated content." | Prevention and Mitigation | Reviewer guidance. |

Source: "LLM06:2025 Excessive Agency", OWASP Gen AI Security Project
URL: https://genai.owasp.org/llmrisk/llm062025-excessive-agency/

| Quote | Location | Safe to use as |
|---|---|---|
| "An LLM-based system is often granted a degree of agency by its developer – the ability to call functions or interface" / "with other systems via extensions (sometimes referred to as tools, skills or plugins by different vendors)" / "to undertake actions in response to a prompt." | Description | Context: task creation via API is agency. |
| "excessive functionality;" "excessive permissions;" "excessive autonomy." | Description, root causes | Root causes. |
| "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." | Mitigation, Require user approval | Approval before creating/assigning tasks. |
| "Limit the permissions that LLM extensions are granted to other systems to the minimum necessary" | Mitigation, Minimize extension permissions | Least-privilege scopes (e.g. Tasks.ReadWrite vs Group.ReadWrite.All). |

No page dates were returned for the OWASP pages.

---

## Fetch failures (summary)
1. Jira create-issue HTML reference: truncated; used Atlassian's OpenAPI spec instead.
2. Teams "explicit-recording-consent" URL: 404; used participant-agreement page.
3. California PC 632 (leginfo, Justia), Justia 50-state survey: 403. Washington RCW and Florida statutes: timeout. Curl fallback blocked by permissions.
4. ICO pages: 403. EUR-Lex GDPR: empty. Used legislation.gov.uk (UK GDPR) instead.
5. Zoom: no official doc found that says "next steps" plus an accuracy disclaimer; only the 2024 Zoom blog mentions next steps.
