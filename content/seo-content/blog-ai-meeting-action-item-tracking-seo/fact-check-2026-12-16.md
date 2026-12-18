# Fact check: AI meeting action item tracking

Article: `content/blog/ai-meeting-action-item-tracking.ts`
Checked: 2026-12-16. Every primary source below was re-opened with WebFetch on this date. The article was not edited.

Summary: no must-fix factual errors in the vendor attributions. The legal paragraph, one universal sentence about plans and licences, and the RFC 3339 sentence need tightening. Seven should-fix items, plus a few spelling and labeling fixes.

---

## Issues

### 1. 18 U.S.C. § 2511(2)(d): wording goes slightly beyond the statute. Severity: SHOULD FIX (close to must fix)

**Article (Privacy section):** "In the United States, for example, the federal wiretap statute ([18 U.S.C. § 2511]) generally allows recording where one party to the conversation consents, but state laws apply as well and may set different rules."

**Source (Cornell LII, § 2511(2)(d)):** "It shall not be unlawful under this chapter for a person not acting under color of law to intercept a wire, oral, or electronic communication where such person is a party to the communication or where one of the parties to the communication has given prior consent to such interception unless such communication is intercepted for the purpose of committing any criminal or tortious act in violation of the Constitution or laws of the United States or of any State."

**Problems:**
- The statute does not "allow" recording. It says one-party-consent interception is "not unlawful under this chapter", which is narrower and applies only to this federal chapter.
- The statute leaves out interception made "for the purpose of committing any criminal or tortious act". The article omits that exception.
- "State laws apply as well" is true, but it does not come from this statute. The only mention of state law in (2)(d) is inside the criminal or tortious purpose exception. The source label "(one-party consent; reference to state laws)" suggests the statute itself points readers to state consent rules. It does not.

**Suggested replacement:** "In the United States, for example, the federal wiretap statute ([18 U.S.C. § 2511(2)(d)]) says it is not unlawful under that law for a participant, or someone with one participant's prior consent, to intercept a conversation, unless the purpose is a criminal or tortious act. State laws are separate and can set different rules."

**Source label:** "Cornell LII, 18 U.S.C. § 2511(2)(d) (federal one-party consent exception)".

### 2. "Each of these features also depends on your plan or licence." Severity: SHOULD FIX

**Article:** "Each of these features also depends on your plan or licence."

**Sources:**
- Google Meet Help: "This feature requires an eligible Google Workspace edition or Google AI plan." Confirmed.
- Zoom KB0058013 (meeting summary) requires "A Licensed user on a Zoom Workplace Pro, Zoom Workplace Pro Plus, Zoom Workplace Business ..." Confirmed.
- Zoom KB0068228: "Zoom will always notify meeting participants that a meeting is being recorded." This notice is not described as plan-dependent. The page does say "account owners and admins can disable the disclaimer for internal participants", which applies to "Enterprise, API, Education, or Business accounts with 100+ licenses".
- Microsoft participant-agreement page: no licence requirement is stated for the explicit-consent setting.

The sentence makes all four features plan-dependent. The sources show this for only two of them.

**Suggested replacement:** "Zoom's meeting summary and Google's Take notes for me depend on your plan or edition, and admins can change some of these notices. Zoom, for example, lets admins on some plans turn off the recording disclaimer for internal participants." (This also fixes the UK spelling "licence".)

### 3. RFC 3339 sentence. Severity: SHOULD FIX

**Article:** "The internet date standard, [RFC 3339], recommends UTC for interoperability."

**Source (RFC 3339 §4.1):** "Because the daylight saving rules for local time zones are so convoluted ... true interoperability is best achieved by using Coordinated Universal Time (UTC)." The same section adds: "This specification does not cater to local time zone rules." The abstract describes RFC 3339 as "a date and time format for use in Internet protocols that is a profile of the ISO 8601 standard".

**Problems:**
- "The internet date standard" overstates RFC 3339. It is a timestamp profile for internet protocols.
- The surrounding paragraph is about date-only deadlines resolved in a local time zone. If a date-only deadline is turned into a UTC timestamp, it can move to the previous or next day. Asana handles this with a separate date-only field, `due_on`.

**Suggested replacement:** "For timestamps, [RFC 3339], the IETF's date-time format for internet protocols, says interoperability is best achieved with UTC. A date-only deadline is different: store the calendar date and the time zone it was agreed in, so it cannot shift by a day."

### 4. Microsoft Meeting AI Insights: "each" and the missing licence dependency. Severity: SHOULD FIX

**Article:** "Microsoft's [Meeting AI Insights API], for example, returns each action item with a summary and the owner's display name."

**Source (Microsoft Learn, property table):** "`actionItems` / Contains the action items generated from the meeting conversation. The action items include a summary of the action item and the assigned owner." The example response shows `ownerDisplayName`. The Important box at the top says: "You can only fetch insights on behalf of a Microsoft 365 Copilot licensed user."

**Problems:**
- The page does not promise that every item has an owner.
- "Display name" comes from the example field, not from the property definition.
- The article's own evidence rule requires a licence dependency wherever a feature is named. This one appears only in the source label.

**Suggested replacement:** "Microsoft's [Meeting AI Insights API], for example, which works only for users with a Microsoft 365 Copilot license, returns action items with a summary and an assigned owner, shown in its example response as a display name."

### 5. FAQ overstatement: "Most project and task tools offer APIs". Severity: SHOULD FIX

**Article (FAQ "Can meeting action items sync with project management tools?"):** "Yes. Most project and task tools offer APIs for creating and updating tasks, and many meeting tools integrate with them."

**Source:** Nothing was checked to support "most" or "many meeting tools integrate". Verified only: Asana (createTask), Microsoft To Do (Create todoTask) and Jira (create issue, from the evidence notes). The Microsoft insights page gives one example of converting insights "into tasks or notes in Azure DevOps, Jira, or Notion".

**Suggested replacement:** "Often, yes. Widely used task tools such as Asana, Jira and Microsoft To Do have APIs for creating tasks, so a workflow can create them from approved meeting items. The work is in mapping owners to user accounts, ..." (keep the rest of the answer).

**Related, OK with optional softening:** "Technically, yes. Many tools and task-system APIs make it possible." Optional replacement: "Technically, yes. Task tools such as Asana, Jira and Microsoft To Do provide APIs for creating tasks."

### 6. Intro quantity reads like a statistic. Severity: SHOULD FIX (low)

**Article:** "A week later, half of those things have no owner, two people did the same one, ..."

**Problem:** "Half" is unsourced. Readers may take it as a measured figure.

**Suggested replacement:** "A week later, some of those things have no owner, two people did the same one, ..."

### 7. UK spelling and date style in prose (site uses US English). Severity: SHOULD FIX

| Location | Article text | Replacement |
|---|---|---|
| Privacy section | "depends on your plan or licence" | "license" (or use the rewrite in item 2) |
| FAQ "How should AI handle missing deadlines?" | "the owner is asked to agree a real date" | "agree on a real date" |
| Sources, MS_INSIGHTS label | "Copilot licence" | "Copilot license" |
| Weak vs well-structured table and the 5 March example | "Due: 12 March", "5 March", "7 March", "14 March" | "March 12", "March 5", "March 7", "March 14" |
| Sources, UK GDPR Art 5 label | "data minimisation" | OK: legal term, keep the UK spelling |
| Code comment line 14 | "licence" | OK: comment, not rendered |

### 8. Examples outside captioned tables are not labeled illustrative. Severity: SHOULD FIX (low)

All the example tables are labeled: the classification table, "Weak versus well-structured action items (illustrative)", "Illustrative approval rules", the worked example ("This scenario is illustrative, not a client project") and the metrics table ("no benchmarks implied").

Two places are unlabeled:
- The opening definitions list (Priya, "client review to the 14th").
- The owner-types list (Dan, Lee).

They are obviously hypothetical, but the house rule is that all examples are labeled.

**Suggested replacement:** Change "Three kinds of meeting output are easy to blur together:" to "Three kinds of meeting output are easy to blur together (examples are illustrative):". Optionally change "Owners come in several forms" to "Owners come in several forms (illustrative examples):".

---

## Minor wording notes. Severity: OK (optional)

- **Copilot application card.** Article: "notes that a summary may include information not present in its sources." Source: "in summarizing content from various sources, Microsoft Copilot may include information in its response that isn't present in its input sources. In other words, it may produce ungrounded results." This is accurate. It is general Copilot guidance, not specific to meetings. Optional rewording: "notes that, when summarizing, Copilot may include information that isn't in its input sources."
- **Google Meet.** Article: "Google says its Meet notes can sometimes be incomplete or inaccurate." Source (Troubleshooting): "Sometimes, the meeting summary can be incomplete, inaccurate, or not generated." This is accurate. Optional: change "its Meet notes" to "the meeting summary".
- **Zoom recording notice.** Article: "Zoom states that it always notifies participants when a meeting is recorded." This is an accurate attribution. The admin option to disable the disclaimer for internal participants is covered by the item 2 rewrite.
- **OWASP LLM06 follow-on sentence.** Article: "Creating a task that commits a team member to a client deadline is a high-impact action". This is the article's own judgment, not OWASP's. The paragraph structure makes that clear enough. Optional: "can be a high-impact action".
- **Jira.** The article says to respect "rate limits and retry headers". Atlassian also says: "Only retry if the API is idempotent and the response includes a `Retry-After` header." Optional addition to the Failures bullet: "Atlassian advises retrying only idempotent requests, which is another reason to check for an existing task before retrying a create."

---

## Confirmed claims (no change needed)

| Claim | Source and quote |
|---|---|
| Insights API returns action items with summary and owner (display name in example) | MS Learn meeting-insights: "The action items include a summary of the action item and the assigned owner." The example shows `"ownerDisplayName": "Bella Smith"`. |
| Copilot licence required (source label) | Same page, Important box: "You can only fetch insights on behalf of a Microsoft 365 Copilot licensed user." The License section: "users must have a Microsoft 365 Copilot license." |
| Up to four hours (source label) | Same page: "AI-generated insights might take up to four hours to be available after a meeting ends." |
| Duplicate notifications for the same insight | Same page, Best practices for AI insight notifications: "Your app might receive more than one notification for the same AI insight object. Use the `id` in `resourceData` to identify and ignore duplicate notifications." |
| To Do create task: delegated only, not application | MS Graph Create todoTask, Permissions table: Delegated (work or school) "Tasks.ReadWrite"; Delegated (personal) "Tasks.ReadWrite"; Application "Not supported." |
| Teams admins can require explicit consent; off by default | MS Learn participant agreement: "...can require participants to provide explicit consent to be recorded and transcribed." Settings table: "Off / Disabled / **This setting is the default value.** ... participants aren't asked for consent to be recorded and transcribed." |
| Teams recap: verify results | Microsoft Support, Recap a Teams meeting: "Be sure to verify your results because AI-generated content could be incorrect." |
| Copilot may include info not in its sources | Application card, Safety components and mitigations > Grounding in business data (quoted above). |
| Google Meet informs participants | Google Meet Help 14754931: "Google Meet informs all meeting participants that notes are being taken." |
| Google summary may be incomplete or inaccurate | Same page, Troubleshooting: "Sometimes, the meeting summary can be incomplete, inaccurate, or not generated." |
| Google edition-dependent | Same page: "This feature requires an eligible Google Workspace edition or Google AI plan." |
| Google "next steps" list (intro "next steps" claim) | Same page: "Next steps: This section lists the actionable items and assigned tasks." |
| Zoom always notifies when recorded | Zoom KB0068228: "Zoom will always notify meeting participants that a meeting is being recorded." |
| Zoom summary uses speech-to-text; shared at host's choice | Zoom KB0058013: "Meeting summary uses speech-to-text data to generate summary of the meeting." / "participants may automatically receive a summary after the meeting ends, if the host chose to share it with them". |
| Zoom summary is plan-dependent | KB0058013 prerequisites: "A Licensed user on a Zoom Workplace Pro, Zoom Workplace Pro Plus, Zoom Workplace Business ..." |
| Asana due_on (date-only) vs due_at (UTC date-time) | Asana createTask: due_on "The localized date on which this task is due ... This takes a date with `YYYY-MM-DD` format and should not be used together with `due_at`." due_at "The UTC date and time on which this task is due ... This takes an ISO 8601 date string in UTC". |
| Asana: make retried POST creates idempotent | Asana Rate limits: "if you retry `POST` creates yourself, make them idempotent so a retry can't create a duplicate." |
| Jira: retry headers | Atlassian rate limiting: "Check the `Retry-After` header for guidance on an appropriate retry delay." / "Implement retry logic that backs off exponentially rather than retrying immediately." |
| OWASP LLM09: plausible unsupported output | "Misinformation occurs when LLMs produce false or misleading information that appears credible." / "hallucination—when the LLM generates content that seems accurate but is fabricated." |
| OWASP LLM06: human approval for high-impact actions | Mitigation 6, Require user approval: "Utilise human-in-the-loop control to require a human to approve high-impact actions before they are taken." |
| UK GDPR Art 13: purposes and recipients | Art 13(1): "Where personal data relating to a data subject are collected from the data subject, the controller shall ..." (1)(c) "the purposes of the processing ..."; (1)(e) "the recipients or categories of recipients of the personal data, if any;". Fair for meeting participants, whose data is collected from them. Article 14 would cover data obtained from others, but the article's summary does not depend on that distinction. |
| UK GDPR Art 5: minimisation and storage limitation | Art 5(1)(c): "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed ('data minimisation')"; 5(1)(e): "kept in a form which permits identification of data subjects for no longer than is necessary for the purposes ..." ('storage limitation'). |
| Intro: tools produce "action items" or "next steps" lists | Microsoft (actionItems), Google (Next steps). Zoom's "next steps" is supported only by Zoom's 2024 blog in the evidence notes, which the article does not cite. Acceptable because the claim says "many". |

## Other checks

- **Invented statistics:** none beyond "half" in the intro (item 6). The metrics table defines ratios with no values. The quantities in the worked example sit inside a labeled illustrative scenario.
- **Accuracy figures:** none used, which follows the evidence rules.
- **Named all-party-consent states:** none. Good, since none were verified.
- **Universal claims that are vendor-specific:** items 2 and 5. Everything else is attributed to a named vendor.
- **Links in FAQs:** none. This follows the evidence rules.
