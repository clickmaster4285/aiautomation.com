# 02 – Competitor research: AI meeting action item tracking

Research date: 16 Dec 2026. Method: WebFetch of 8 assigned URLs plus 4 supplementary pages surfaced by search; 6 web searches. The search tool is **not Google**: it is a US-only web search, so result order is only a rough proxy for Google rankings. Word counts are estimates from the fetch tool, excluding navigation and ads.

Statistics rule: a figure is usable only if it has a named, linked primary source we then verify ourselves. Uncited = unusable. Vendor first-party figures = usable only as attributed vendor claims, not as facts.

---

## Pages that failed to load

- **workflowmitra.com/blog/meeting-notes-automation/** – only the `<title>` came back ("Meeting Notes Automation to CRM and Slack | WorkflowMitra"); body is client-rendered. No analysis possible. Not retried further.
- **atlassian.com/work-management/project-collaboration/team-meetings/action-items** (supplementary) – body truncated, only navigation returned. Search snippet only: "Scan outstanding action items from the previous session before the agenda goes out. Unresolved items should carry forward, not disappear." Not verified on page.

---

## 1. Zoho Workplace – AI meeting notes

- **URL:** https://www.zoho.com/workplace/articles/ai-meeting-notes.html
- **Publisher type:** Vendor (Zoho), article by a Zoho marketing lead.
- **Title:** "AI Meeting Notes to Action Items: A 7-Step Workflow"; **H1:** "How to turn AI meeting notes into action items that actually get done"
- **H2s:** Key takeaways; Why do AI meeting action items get lost?; What makes a good action item from a meeting?; How do you turn a meeting summary into tasks? A seven-step workflow (H3s: before / during / after within 24 hours / at the next meeting); Where does AI get action items wrong? (H3: What should a human always check?; Is it OK to record meetings for AI notes?); In Zoho Workplace: from meeting to tasks in Cliq and Mail; FAQ.
- **Depth:** ~1,900–2,000 words.
- **Extraction:** AI captures commitments; Zoho Cliq generates action items after recorded meetings; recommends an end-of-meeting read-back to improve extraction.
- **Owner:** one named person per item; misattribution listed as an error. No explanation of how a spoken name maps to an account.
- **Due dates:** rejects "next week" in favour of calendar dates. No rule for resolving relative dates or for items that never get a date.
- **Decisions vs suggestions:** delete ideas logged as commitments; keep decisions separate from actions. No in-meeting method.
- **Human review:** strong – review within 24 hours, checklist, exact wording for customer-facing/legal items.
- **Integrations:** manual creation in Zoho Mail Tasks; Zia subtasks; no cross-tool sync.
- **Notifications:** follow-up channel post only; no reminders/overdue alerts.
- **Status / carry-forward:** Step 7 – open the next meeting with previous open items. No tooling.
- **Duplicates:** merge duplicates during review.
- **AI errors:** table – ideas as commitments, wrong owner, dropped qualifiers, duplicates, garbled names.
- **Privacy/consent:** announce recording, consent varies by jurisdiction, keep confidential content out of wide channels. No retention/vendor data-use.
- **Does well:** five-field action-item standard, error table, tool-agnostic first half.
- **Missing:** reminders, status over time, non-Zoho integrations, relative-date rules, data handling.
- **Statistics:** "57% of meetings are ad hoc calls without a calendar invite" and "interrupted every two minutes during core hours" – cited and linked to Microsoft 2025 Work Trend Index special report. **Potentially usable after verifying on Microsoft's page.** Other numbers ("within 24 hours", "five minutes") are guidance, not data.

## 2. iTechGuides – How to turn AI meeting notes into assigned tasks and follow-ups

- **URL:** https://www.itechguides.com/how-to-turn-ai-meeting-notes-into-assigned-tasks-and-follow-ups/
- **Publisher type:** Software directory/blog (ad-heavy, affiliate-style links; unrelated PC-repair ads).
- **H1:** "How to Turn AI Meeting Notes Into Assigned Tasks and Follow-Ups" (dated 26 Oct 2026).
- **H2s:** What makes an AI meeting note a real task?; How do I turn AI meeting notes into assigned tasks? (6 steps: define task schema, extract commitments, rewrite each commitment, verify against transcript, publish to system of record, confirm delivery and set next checkpoint); What prompt should I use…?; Can Microsoft Teams create tasks…?; Can Google Meet…?; What can Zoom My Notes automate?; How do Otter and Fireflies handle action items?; Which platform fits…?; How do I protect accuracy, privacy, and accountability?; What should I do when task extraction goes wrong?; How should follow-ups be managed after publication?; FAQ.
- **Depth:** ~3,000 words. **The most complete process competitor.**
- **Extraction:** separates decisions, open questions, commitments; sample prompt with fixed output schema.
- **Owner:** exactly one accountable owner, collaborators separate; speaker verification; "needs confirmation" flag.
- **Due dates:** calendar dates, time zones, checkpoint when date uncertain. No relative-phrase resolution.
- **Decisions vs suggestions:** strong – "we should" / "someone needs to" stay review items until someone accepts ownership; decisions may need no task.
- **Human review:** formal gate (speaker, scope, date, evidence, permission, retention, delivery); approval queue before automating.
- **Integrations:** names Trello, ClickUp, Asana, Notion, CRMs, API/webhooks; no configuration detail.
- **Notifications:** initial owner confirmation + checkpoint reviews only.
- **Status / carry-forward:** status field; review blocked/overdue at next meeting; traceable updates.
- **Duplicates:** good – meeting ID + source timestamp as idempotency key, second-pass dedupe.
- **AI errors:** quotes vendor warnings; symptom-to-fix table; no explicit fabrication failure mode.
- **Privacy:** least privilege, retention, sensitive content. **No recording consent / participant notice.**
- **Does well:** schema, verification gate, idempotency key, troubleshooting table, platform caveats.
- **Missing:** consent, ongoing reminders, relative dates, links to vendor docs, verification dates; trust damaged by ad clutter.
- **Statistics:** "may take up to four hours to become available" (Microsoft Insights) – no link in article, **but confirmed on Microsoft Learn (page 6 below)**. Vendor warnings quoted without links. No research data.

## 3. Zapier – Action item tracking (executive meeting management)

- **URL:** https://zapier.com/automations/executives/meeting-management/action-item-tracking
- **Publisher type:** Vendor template/use-case hub.
- **H1:** "Streamline your action item tracking with Zapier"
- **H2s:** Overview; Automations (20 templates shown); How it works; Transform your action item tracking with Zapier (H3s: Turn meeting notes into clear next steps; Keep every action item tied to an owner; See follow-up progress before items stall); Why Zapier; Related use cases.
- **Depth:** ~1,850 words incl. template list.
- **Extraction:** pull tasks from Fathom, Fireflies.ai, Zoom notes; flag "phrases that signal commitments, deadlines, or executive action items". No method/accuracy.
- **Owner:** "Use ChatGPT (OpenAI) or Anthropic (Claude) to identify owners, due dates, and next steps from raw notes"; routing by role/project. No name-to-account matching.
- **Due dates:** from notes/recap fields; due-date change triggers. No relative/missing handling.
- **Decisions vs suggestions:** not covered.
- **Human review:** some templates send to docs "for review"; no approval gate.
- **Integrations:** strongest – Asana, ClickUp, monday.com, Microsoft To Do, Notion, Trello, Airtable, Zapier Tables, Google Sheets; Slack, Gmail, Google Calendar, Outlook, Teams; Fathom, Fireflies.ai, Granola, tl;dv, Chorus, Zoom; ChatGPT, Claude, AI by Zapier; Formatter, Filter, Delay, Looping, Code, Webhooks, Schedule, Sub-Zap.
- **Notifications:** Slack alerts to assignees, overdue/stall reminders, digest reports, escalation for overdue executive items.
- **Status:** open/overdue/completed to Sheets or Notion; completion sync back from Asana/ClickUp/monday.
- **Carry-forward:** weak (daily tracker only).
- **Duplicates, AI errors, privacy/consent:** not covered.
- **Does well:** concrete app-by-app patterns, reminders and escalation.
- **Missing:** governance, quality control, dedupe, date logic, carry-forward, evidence.
- **Statistics:** "137 automations available" (only 20 shown); "within one hour" / "within minutes" timing claims. **Uncited – unusable.**

## 4. Asana – AI Meetings feature page

- **URL:** https://asana.com/features/project-management/meetings
- **Publisher type:** Vendor product page.
- **Title tag:** "AI Meeting Notes, Summaries & Action Items • Asana"; **H1:** "AI Meetings"
- **Headings:** H3s – Keep work moving with AI-suggested tasks; Reference summaries powered by the Work Graph®; Ask Dash about your meetings; FAQ.
- **Depth:** ~750 words body.
- **Extraction:** "Every action item from the discussion becomes a suggested task."
- **Owner:** assigned to "the person or AI Teammate who owns the work"; method not explained.
- **Due dates:** not mentioned.
- **Decisions vs suggestions:** items framed as suggestions; Dash answers questions about decisions; no decision log.
- **Human review:** strong framing – accept/reject each or accept all; "You review each suggestion before it becomes a task."
- **Integrations:** transcribes Zoom, Google Meet, Microsoft Teams via Google Calendar or Outlook; no external task tools (it is the task tool).
- **Notifications, duplicates, AI errors:** not covered. Status/carry-forward: vague ("connects what was discussed to the work in flight").
- **Privacy:** only a Privacy Policy/ToS link.
- **Does well:** clear human-approval model (suggested task → accepted task); plan availability stated: "AI Meetings is available on Asana's Advanced, Enterprise, and Enterprise+ plans." (verify before use).
- **Missing:** everything operational.
- **Statistics:** "Indeed saves $300,000 annually" – vendor customer story, not tied to this feature. **Unusable.**

## 5. monday.com – Meeting summary workflow

- **URL:** https://monday.com/blog/ai-agents/meeting-summary-workflow/
- **Publisher type:** Vendor blog (promotes monday AI Notetaker). Dated 16 Nov 2026.
- **H1:** "Meeting summary workflow: From transcript to action plan"
- **H2s:** Key takeaways; What is a meeting summary workflow?; Why your team needs…; Five stages (capture, AI summary, action items, distribution, tracking); How to build…; How to automate…; Meeting summary vs minutes vs transcript; Examples by team (sales discovery, sprint retros, client kickoffs, ops reviews); How to keep meeting recordings and summaries secure; What to look for in a platform; How monday AI Notetaker turns meetings into tracked work; How to turn every meeting into an action plan; FAQs.
- **Depth:** ~4,000 words (longest).
- **Extraction:** Stage 3 – what/who/when. No accuracy discussion.
- **Owner:** AI identifies who committed; editable. No unclear-owner handling.
- **Due dates:** required per item; no relative/missing handling.
- **Decisions vs suggestions:** separates discussion from decisions; tentative ideas not addressed.
- **Human review:** largely absent – no approval step before distribution or creation.
- **Integrations:** monday boards, Google/Outlook calendars, Slack/Teams posting, CRM board example.
- **Notifications:** links to a "nudger" agent; no mechanics.
- **Status:** status columns, deadlines. Carry-forward implied (retro → backlog).
- **Duplicates, AI errors:** not covered.
- **Privacy:** best of the set – recording consent, access, sharing, retention, privacy defaults; lists SOC 2 Type II, ISO 27001, GDPR, HIPAA (vendor claims).
- **Does well:** summary vs minutes vs transcript distinction, team examples, governance section, cited stats.
- **Missing:** failure modes, human-in-the-loop, edge cases, reminders.
- **Statistics (cited, linked):** "66% of AI users" (Microsoft 2026 Work Trend Index); "only 49% of U.S. employees" strongly agree they know what is expected (Gallup); "42% of organizations switch" tools because work is scattered (Capterra buyer insights). **Cited but only tangential; usable only after checking the primary pages, and none measures action-item completion.**

## 6. Microsoft Learn – Meeting AI Insights API (primary source)

- **URL:** https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/meeting-transcripts/meeting-insights
- **Publisher type:** Platform documentation (primary source). Updated 4 Dec 2026.
- **H1:** "Graph APIs to Fetch Meeting Insights - Teams"; **H2s:** Use cases; Prerequisites; License requirements; Fetch meeting insights; Get notified when meeting AI insights are available (best practices); Limitations; Code sample.
- **Depth:** ~1,500 words + code.
- **Facts (verbatim, usable as primary):**
  - "You can only fetch insights on behalf of a Microsoft 365 Copilot licensed user."
  - Insights include "Comprehensive conversation summaries", "Action items extracted from the discussion", "Utterances where participants are directly mentioned".
  - "AI Insights API doesn't yet support channel meetings." Supported: private scheduled meetings, town halls, webinars, Meet Now.
  - Prerequisite: "You must turn on the transcription or recording for the meeting to generate insights."
  - `actionItems` fields in the example: `title`, `text`, `ownerDisplayName`. **No due-date field** in the documented schema; owner is a display name, not a user ID.
  - "AI-generated insights might take up to four hours to be available after a meeting ends."
  - "The API doesn't support accessing live notes during a meeting."
  - Dedup guidance: "Your app might receive more than one notification for the same AI insight object. Use the `id` in `resourceData` to identify and ignore duplicate notifications."
  - "A meeting can have more than one AI insight object, because each meeting transcript has an associated AI insight object."
  - Endpoint: `GET /copilot/users/{userId}/onlineMeetings/{onlineMeetingId}/aiInsights`; `recapUrl` "available in the beta endpoint".
  - Use-case table suggests mapping action items into Azure DevOps, Jira or Notion "using Graph user identities".
- **Value for our article:** concrete proof that platform-extracted action items arrive without due dates and with a display-name owner, so a mapping/approval step is required; also delay, licence and dedupe facts.

## 7. iTechGuides – Who is responsible for AI meeting action items?

- **URL:** https://www.itechguides.com/who-is-responsible-for-ai-meeting-action-items/
- **Publisher type:** Software directory/blog (same ad clutter).
- **Title:** "How to Turn AI Meeting Notes Into Assigned, Trackable Work"; **H1:** "Who Is Responsible for AI Meeting Action Items?"
- **H2s:** Capture is a handoff, not a completed task; What AI can do in the action pipeline (capture; find decisions and proposed tasks; suggest owner and destination; create/update work record; monitor completion); A practical workflow…; How meeting assistants connect to work systems; Questions to ask before enabling automation; Accuracy, context, and privacy limits; Common failure modes and fixes (no owners; wrong person; wrong system; duplicates; summary changes meaning; integration silently stops); A compact action-item format; Who is accountable when AI creates the task?
- **Depth:** ~2,000–2,200 words.
- **Extraction:** classify decisions/questions/risks/follow-ups; vague-to-specific rewrite example.
- **Owner/accountability:** inferred from "I'll take that" but must be confirmed; roles – meeting owner, task owner, workflow administrator, process owner. **Best accountability model in the set.**
- **Due dates:** due date, next checkpoint, or explicit "no deadline agreed". No relative-date method.
- **Decisions vs suggestions:** "Work type" field (decision / task / information-only).
- **Human review:** Proposed → Approved status; approval gate for customer commitments and regulated records.
- **Integrations:** Circleback, Fellow, Webex comparison; advises verifying current fields/permissions.
- **Notifications:** brief – reminders, escalation, alerts when automation runs fail.
- **Status / carry-forward:** complete / reassign / defer / cancel at stand-up.
- **Duplicates:** match on meeting ID + title + owner + due date, or update known record.
- **AI errors:** missing sentences, crosstalk/poor audio, long transcripts, **negation errors ("do not deploy" → "deploy")**.
- **Privacy:** consent, pause/resume, access, retention/deletion, jurisdiction caveat; no vendor data-use.
- **Does well:** accountability roles, failure-mode list incl. silent integration failure, minimum record format.
- **Missing:** accuracy evidence, reminder mechanics, relative dates, enterprise privacy.
- **Statistics:** none. Cites arXiv 2307.15793 (LLM meeting-recap system) without reporting findings.

## 8. WorkflowMitra – Meeting notes automation

- **URL:** https://workflowmitra.com/blog/meeting-notes-automation/
- **Status:** **failed to load** (title only). No analysis.

---

## Supplementary pages (from searches)

### Granola – Meeting action items: how AI extracts commitments
- https://www.granola.ai/blog/meeting-action-items-ai-extraction – vendor blog, ~2,900 words.
- Covers commitment language ("I will", "we need to"), entity recognition, speaker diarization + calendar attendee mapping for owners, deadlines from phrases like "by end of week", implied/conditional commitments need human interpretation, review checklist. No duplicates. Privacy: vendor claims (audio deleted after transcription, SOC 2 Type 2, GDPR).
- Stats: "Most founders run 5-8 meetings daily" (uncited – unusable); "70% weekly retention" (first-party). Unusable.

### Fellow – How to track action items
- https://fellow.ai/blog/how-to-track-action-items-steps-to-ensure-follow-through/ – vendor blog, ~2,000 words.
- Good on carry-forward (incomplete items move to next recurring agenda) and two-way sync; no human review, duplicates or AI errors.
- Stats: "Studies show that 44% of action items from meetings never get completed"; "71% of meetings fail to achieve their objectives because of poor follow-through"; "the average professional attends 25+ meetings per week". **All uncited – unusable. Flag: these circulate widely; do not repeat.**

### KodeKloud – Extract action items from a meeting transcript with AI
- https://kodekloud.com/blog/extract-action-items-meeting-transcript/ – ed-tech vendor blog, ~3,000 words, 13 Aug 2026.
- The only page with a measured test: one author-written transcript, 11 ground-truth commitments, 5 runs per configuration (55 items). Extracting from a summary "dropped recall to 71%"; extractor reading raw transcript scored 55/55. Uses JSON `owner`/`task`/`due`, keeps relative phrases as spoken and uses `null` for missing dates ("invented dates are worse than missing ones").
- **Stats are the author's own tiny test – not a usable statistic.** The *method* (extract from transcript not summary; null not invented dates) is a useful, citable idea only as "one practitioner test".

### Other result types seen
- Zapier blog "automate meeting action items", Zapier and Make templates, Taskade/Notion converters, Tallyfy, Smartsheet/Miro/Airtable tracker templates, RingCentral and Atlassian practice guides, Dialpad/Fireflies/Circleback/tl;dv/Tactiq product pages, G2 discussion, DEV Community tool comparisons, Microsoft Copilot for Sales follow-up docs (which say generated emails may miss nuances and should be reviewed), arXiv 2312.17581 (action-item-driven summarisation on the AMI corpus; reports summary quality, not extraction precision/recall).

---

## Search results summary (tool is not Google)

| Query | Dominant page types |
|---|---|
| AI meeting action item tracking | Notetaker vendor blogs (Fireflies, Granola, Fellow, Circleback, Tactiq), Zapier templates, Asana feature page, G2 discussion, DEV post |
| automate meeting action items | Almost entirely Zapier (blog + ~15 template pages) and Make template |
| meeting notes to tasks | AI converters (Taskade, Notion agent), Zapier templates, Tallyfy, ClickUp feature request, Peerlist guide |
| meeting follow-up automation | Tutorials (Hostinger/OpenClaw, Nylas, OpenAI Codex use case), Zapier, Microsoft Copilot for Sales docs, Granola, sales-email automation |
| meeting action items tracking | Practice guides (Atlassian, RingCentral) and tracker templates (Smartsheet, Miro, Airtable) |
| action item extraction accuracy | Academic (NSF PAR, arXiv 2312.17581), KodeKloud test, DEV comparison, vendor claims (Fireflies 99% *transcription* accuracy – not extraction) |

**No independent, published benchmark of AI action-item extraction accuracy was found.** Transcription accuracy claims are routinely conflated with extraction accuracy.

---

## (a) Content gaps a vendor-neutral practical guide can fill

1. **AI-proposed vs human-approved task as an explicit state model** (Proposed → Confirmed/Approved → In progress → Done / Deferred / Cancelled / Rejected). Only iTechGuides hints at it; no one shows it end to end across tools.
2. **Relative and missing due dates.** Nobody gives a rule set: resolve "Friday"/"end of next week" against meeting date and time zone; keep the spoken phrase as evidence; leave `null` + "date needed" flag rather than invent; set a default checkpoint, not a fake deadline.
3. **Owner resolution from display name to real account** (diarisation label → attendee list → directory user; unknown/external people; "we"/"someone" = unowned). Microsoft's API returns only `ownerDisplayName` – a perfect concrete example.
4. **Evidence link per task** (transcript timestamp/quote) so reviewers can verify quickly – mentioned only in passing.
5. **Duplicates and idempotency** across re-runs, multiple transcripts per meeting, and repeated mentions (Microsoft docs confirm duplicate notifications and multiple insight objects per meeting).
6. **Carry-forward rules** for recurring meetings: when to roll, when to escalate, when to close as stale.
7. **Failure modes with fixes**, including negation flips, conditional promises turned into commitments, ideas logged as tasks, wrong-owner, silent integration failure, and extracting from a summary instead of the transcript.
8. **Measuring the workflow yourself** (sample review: missed items, false items, wrong owner, wrong date; approval and completion rates) – nobody gives a simple QA method, and no public benchmark exists.
9. **Consent, access and data handling** in one place: recording notice, jurisdiction, who sees tasks from confidential meetings, retention, vendor training use, least-privilege integration accounts.
10. **Tool-agnostic architecture**: capture source → extraction → review queue → task system of record → reminders → meeting-to-meeting review, with notes on native features (Asana, Teams/Copilot, Zoom, Meet) vs automation platforms (Zapier, Make, n8n).
11. **When not to automate** (sensitive HR/legal meetings, low-volume teams, meetings with no recording consent).

## (b) Must-cover subtopics

- Definition: what counts as an action item vs decision vs suggestion vs open question vs information.
- Minimum task record (title as verb-object, single owner, collaborators, due date or "no date agreed", source meeting, evidence quote/timestamp, status, destination).
- Extraction: transcript vs summary; commitment language; conditional/hedged statements.
- Owner identification and confirmation.
- Due-date handling (relative, missing, time zone).
- Human review/approval gate and who does it (meeting owner), with a time limit (e.g. same day / 24h as competitor guidance – present as practice, not data).
- Pushing to task tools (system of record) + two-way status sync.
- Notifications: owner confirmation, reminders, overdue escalation, digest.
- Status tracking and carry-forward to next meeting.
- Duplicate prevention.
- Common AI errors and fixes.
- Privacy, consent, access, retention.
- Platform facts verified on primary docs (e.g. Microsoft Meeting AI Insights: Copilot licence, transcription required, no channel meetings, up to four hours delay, no due-date field).
- How to measure accuracy and adoption internally.
- FAQ: is AI accurate enough; who is responsible; can it auto-assign; does it need recording.

## (c) SERP intent mix

Mixed, commercial-leaning:
- **~45% vendor product / feature / template pages** (Zapier template hub dominates "automate…" and "notes to tasks"; Asana, Fireflies, Fellow, Granola, Dialpad, Taskade, Notion).
- **~35% process/how-to guides**, but nearly all vendor-authored (Zoho, monday, Fellow, Granola, Atlassian, RingCentral) or ad-heavy directories (iTechGuides).
- **~10% software lists / comparisons** (G2 discussion, DEV tool comparisons, iTechGuides platform section).
- **~10% technical/developer and academic** (Microsoft Learn, Nylas, OpenAI Codex use case, arXiv/NSF papers, KodeKloud).

Implication: there is little genuinely vendor-neutral process content. A practical guide built around the proposed-vs-approved task lifecycle, with verified platform facts and no recycled statistics, can differentiate. Avoid becoming a tool list; include a brief, neutral "native features vs automation platform" section to satisfy commercial-intent readers.

## Statistics verdict

- **Usable after verification on primary page:** Microsoft Learn facts (four-hour delay, licence, channel-meeting limit, schema fields, dedupe guidance). Microsoft 2025 Work Trend Index "57% of meetings are ad hoc…" (verify on Microsoft's report before use).
- **Cited but tangential (verify before use, probably skip):** monday's Microsoft 66%, Gallup 49%, Capterra 42%.
- **Unusable (uncited or first-party marketing):** Fellow 44% / 71% / 25+ meetings; Granola 5–8 meetings, 70% retention; Zapier 137 automations and timing claims; Asana/Indeed $300,000; Fireflies 99% transcription (and not an extraction metric); KodeKloud 71%/98%/100% (single-transcript author test).
