# Fact check: /blog/b2b-lead-routing (content/blog/b2b-lead-routing.ts)

Date: 2026-12-16. Independent check. Every cited URL was fetched again today. 06-evidence.md was used only as a pointer, not as proof. The NIST PDF was downloaded and AU-3 was read from the extracted text.

Status key: **VERIFIED**, **NEEDS FIX**, **CANNOT VERIFY**.

---

## 1. External claims

### Microsoft Learn: Create and activate assignment rules (MS_ASSIGNMENT_RULES)
Page updated 2026-09-11.

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 1 | Rules “are applied in the order they’re listed, starting from the top” | VERIFIED (verbatim) | “When a lead, opportunity, or seller insight record is created, assignment rules are applied in the order they're listed, starting from the top.” |
| 2 | Once a record meets a rule’s conditions, “no other rule is considered” | VERIFIED (verbatim) | “If a record meets the conditions of a rule, that rule is applied and no other rule is considered.” |
| 3 | Load balancing based on capacity, “Available capacity = Maximum capacity - Consumed capacity” | VERIFIED (verbatim) | “Load balancing: The rule distributes leads to sellers based on their workload, so that all sellers are equally busy.” / “The available capacity is calculated as follows: *Available capacity* = *Maximum capacity* - *Consumed capacity*” |
| 4 | Can wait between 1 and 120 hours for a seller to become available | **NEEDS FIX (citation)** | The fact is correct, but it is not on this page. It is on the distribution page: “Assign if a seller is available within *N* hours, where *N* is a whole number from 1 to 120.” The article cites only MS_ASSIGNMENT_RULES for it. |
| 5 | “the record is left unassigned and marked overdue” | VERIFIED (verbatim) | “If no seller is available within that time, the record is left unassigned and marked overdue.” |
| 6 | Queue: “any member in the queue can pick up the record” | VERIFIED (verbatim except the capital A at the start of the sentence) | “Specific queue: Assign records to a specific queue that you select. Any member in the queue can pick up the record.” |
| 7 | “Features depend on the product, plan and license” | VERIFIED | “You don't have the necessary license to use this feature.” Also: “Work assignment is available in sales accelerator version 9.1.23074.10021 and is rolling out in phases in different regions.” |

### Microsoft Learn: Understand record distribution in assignment rules (MS_DISTRIBUTION)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 8 | Round robin gives the record to the seller “who’s waited the longest” for a new record. Records assigned manually count too | VERIFIED (verbatim; the paraphrase is accurate) | “It gives the record to the seller who's waited the longest for a new lead, opportunity, or insight, including records that were assigned manually or by an add-in.” |

### HubSpot: Assign and rotate record owners using workflows (HUBSPOT_ROTATE)
Fetch note: the fetch tool returns HubSpot text in short extracts. Quotes below came back as quoted strings.

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 9 | Round robin assigns records “in a rotating, sequential order” | VERIFIED (verbatim) | “Round Robin: assign records in a rotating, sequential order.” This option is listed under “Additional distribution options”, which covers leads, deals and tickets. |
| 10 | Rotation can be set to assign to available users only, which skips users set to Away | VERIFIED, but only for some objects | “Assign to available users only: users that are set to Away will not be assigned records” (in the “Assign leads or deals using workflows” section). The ticket section has the same setting: “users that are set to Away will not be assigned tickets.” The setting is not documented for contact or company rotation. The article does not name the objects. |
| 11 | “If no user is eligible, no owner is assigned” | **NEEDS FIX (wrong context)** | The sentence the article paraphrases is “If there is no eligible user to rotate to, or if no team is selected for team-based assignment, no owner will be assigned.” It sits in the general distribution rules, and the page says these rules “do not not apply to lead or ticket-based workflows” (the typo is HubSpot’s). For leads and deals, the relevant text is: “If all users in the assignment pool are away, the [object] Owner or Custom user property … will be set to unassigned or (No owner).” |
| 12 | “HubSpot strongly recommends setting a fallback user” (presented as advice for rotation) | **NEEDS FIX (overstated, wrong context)** | The recommendation belongs to the **Contact owner** assignment option, not to rotation in general: “If there's no contact owner or if the assignment fails, the fallback option will be used.” / “It is strongly recommended to add a user for the fallback option to prevent unassigned tasks … or unaddressed internal notifications.” |
| 13 | Plan or license caveat | VERIFIED but generic | Only the general “depend on the product, plan and license” line is given. HubSpot’s text: “A Sales Hub Professional or Enterprise subscription is required to assign and rotate leads or deals using workflows.” Seats: “Users must be active with an assigned Sales or Service Hub Professional or Enterprise seat.” See optional fix O1. |

### Salesforce Trailhead: Automate Case Management for Faster Service Outcomes (SF_TRAILHEAD_ASSIGNMENT)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 14 | Quote: a matching record “is assigned without proceeding to other entries” | **NEEDS FIX (not verbatim)** | “When a case matches an entry, it’s assigned without proceeding to other entries.” The source says “it’s assigned”, not “is assigned”. Only “without proceeding to other entries” can be quoted as it stands. |
| 15 | Entries are processed in order | VERIFIED (paraphrase) | “Typically, you’d create one assignment rule with many different entries, which are processed in chronological order.” Also: “In Sort Order, type 1 so that the entry you add is processed first.” |
| 16 | Activating one assignment rule disables the others | VERIFIED (case context) | “When you activate an assignment rule, it disables any other assignment rules in your organization …” |
| 17 | “Salesforce’s training material describes the same pattern for its assignment rules” | **NEEDS FIX (overstated)** | All three sentences sit in the unit’s “Add Automatic Case Assignment with Rules” section, about **case** assignment rules. The unit says nothing about leads. The lead-specific Salesforce Help pages were not readable (06-evidence §1a), so the claim should be limited to case rules. |

### Salesforce Help: Reassign Leads from a Queue (SF_QUEUE_LEADS)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 18 | Salesforce lets queue members accept leads from a queue | VERIFIED | Title “Reassign Leads from a Queue | Salesforce Help”. “Accepting leads from a queue is an easy way to reassign leads to yourself.” The steps are: open a list view that shows a lead queue, select the leads, then click Accept. |

### AWS Builders’ Library (AWS_IDEMPOTENCY)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 19 | Idempotent operation: one that can be “retransmitted or retried with no additional side effects” | VERIFIED (verbatim) | “An idempotent operation is one where a request can be retransmitted or retried with no additional side effects …” |

### Stripe: Idempotent requests (STRIPE_IDEMPOTENCY)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 20 | “Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys” | VERIFIED (verbatim) | Same sentence. Stripe also says: “we suggest using V4 UUIDs, or another random string with enough entropy to avoid collisions.” The article’s advice to use an event ID instead fits this. |

### GDPR Art. 5 (GDPR_ART5)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 21 | Personal data must be “limited to what is necessary” for its purpose | VERIFIED (verbatim) | Art. 5(1)(c): “adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed (‘data minimisation’)”. Note: gdpr-info.eu is an unofficial consolidation. The official text is on EUR-Lex. |

### NIST SP 800-53 Rev. 5, AU-3 (NIST_800_53, PDF)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 22 | An audit record establishes what happened, when, where, the source, the outcome and who or what was involved | VERIFIED (paraphrase from the PDF) | “Control: Ensure that audit records contain information that establishes the following: a. What type of event occurred; b. When the event occurred; c. Where the event occurred; d. Source of the event; e. Outcome of the event; and f. Identity of any individuals, subjects, or objects/entities associated with the event.” |
| 23 | “It is mandatory only for US federal systems” | **NEEDS FIX (too absolute)** | The PDF does not say this. SP 800-53 is required for federal information systems, but agencies can also make it binding on contractors and others through contracts, so “only” overstates. A softer framing is accurate and keeps the point. |

### Zoltners and Sinha, 1983 (ZOLTNERS_SINHA)

| # | Article claim | Status | Source quote |
|---|---|---|---|
| 24 | 1983 *Management Science* paper describing territory alignment as grouping “small geographic sales coverage units” into territories | VERIFIED | “Sales Territory Alignment: A Review and Model”, Andris A. Zoltners and Prabhakant Sinha, *Management Science* 29(11), November 1983, pp. 1237–1256. The abstract describes grouping “small geographic sales coverage units into larger geographic clusters called sales territories”. |

---

## 2. Logic and arithmetic

| Check | Result |
|---|---|
| Weighted round robin 2:2:1 over 50 leads | Total weight 5, so 50 ÷ 5 = 10 per unit: 20 / 20 / 10. **Correct.** |
| 470 ÷ 480 | 0.97917, so 97.9%. **Correct.** |
| 38 ÷ 412 | 0.09223, so 9.2%. **Correct.** |
| 17-step list vs rule-priority table | **Consistent.** Both put validation, spam and duplicates first, then customer/account, then open opportunity, then the qualification gate, then segment/size, territory and specialist, then rotation, then fallback. The table’s “Named target account” (priority 5) has no step of its own in the list, but list step 4 (“Match an existing customer or account”) covers it. The flow figure’s alt text uses the same order. |
| Customer vs open opportunity | **Minor tension (optional O2).** Under first-match logic, priority 3 (current customer → account owner) catches a customer that has an open opportunity before priority 4 runs. The inputs table (“Sends the lead to whoever owns the live deal”) and the mistakes table (“Route to the opportunity owner”) suggest the opportunity owner should win. A one-line tie-break would fix this. |
| Example: “existing-customer rule (priority 3)” | **Matches** table row 3, “Company is a current customer”. |
| Example: “The lead skips the mid-market pool its country would otherwise match” | **NEEDS FIX.** Meridian is described as “an existing enterprise account”. Without priority 3, the next rule to match would be priority 7, “Enterprise size band → Enterprise team pool”, which comes before territory (priority 8). A mid-market pool would not be next in line. The exception path’s “Instead of dropping the lead into the mid-market rotation” has the same slip. |
| Example vs SLA row “Demo request, existing account” | Clock from assignment on business hours: matches. Same business day (task due by end of business day): matches. Escalation to the manager at breach (end of day): matches. Not reassigned automatically: matches. **Reminder:** the policy says “Halfway through the target”. From 10:12 to a 17:00 or 17:30 close, halfway is about 13:35–13:50, which is early afternoon, not “mid-afternoon”. This is a small mismatch (optional O3). |
| Example timing | Received 10:12 and assigned 10:12 (no assignment delay). That is acceptable for a hypothetical. Microsoft notes there “might be a delay”. Optional. |
| Exception path vs SLA table | The fallback queue’s “one-hour SLA” matches the table’s “1 business hour to assign” (strictly, business hours). Table row 3’s fallback is “Account team backup, then sales manager”. The example tries the backup (Tom, out) and then the enterprise sales manager’s queue. **Consistent.** The SLA table escalates fallback items to “Sales manager”, who is also the queue owner in the example. That is harmless. |

---

## 3. Unsupported statistics, universal claims, service claims

- **Statistics:** none unsupported. All numbers are clearly marked illustrative. No response-time multipliers or uplift figures.
- **Response-time benchmarks:** presented correctly (“These targets are examples only. There is no universal right response time.”). OK.
- **Assignment vs contact:** handled well throughout (key takeaways, the process table, “an assigned lead nobody has accepted is not yet owned”). No slip found.
- **Platform universals:** “Many platforms check rules from the top and stop at the first match” is supported by Dynamics and Trailhead (cases). Acceptable. The Salesforce generalization (item 17) and the HubSpot fallback and no-owner framing (items 11 and 12) need fixes.
- **Clickmasters offer claims:**
  - “Our [CRM automation] work builds these steps in the CRM you already use”: this implies support for any CRM. **NEEDS FIX** (soften).
  - “[AI lead generation] work uses AI at intake: replying, asking the first questions and preparing context”: plausible and consistent with the brief. Owner should confirm it matches the service page (optional).
  - “a [free automation audit] is a 30-minute call with no obligation”: matches app/free-automation-audit/page.tsx (“A 30-minute call, no obligation”). OK.
  - No named integration is claimed. OK.

---

## 4. US spelling and keyword ownership

**Spelling (NEEDS FIX):**
- “enquiry/enquiries” (UK-preferred; US is “inquiry/inquiries”): lines 78, 82, 116, 539, 545 and FAQ line 785.
- “acknowledgement(s)” (US: “acknowledgment(s)”): lines 63, 403 and 727.
- No other UK spellings found. “license”, “specialize”, “summarizes” and “neighboring” are already US. Straight apostrophes appear only in code comments.

**Keyword ownership:** none of the seven protected phrases appears in the title, h1, keywords field, any section or subsection heading, or any FAQ question. “B2B lead routing automation” (intro, line 57), the “[lead routing automation]” anchor (line 269) and the “Lead distribution” table cell are body or anchor text, which is allowed. **PASS.**

---

## REQUIRED FIXES

1. **Trailhead misquote and overgeneralization** (line 290)
   - Current: `Salesforce’s training material describes the same pattern for its assignment rules. Entries are processed in order, and a record that matches an entry “is assigned without proceeding to other entries”. It also notes that activating one assignment rule disables the others`
   - Proposed: `Salesforce’s training material shows the same pattern for case assignment rules. Entries are processed in order, and a case that matches an entry is assigned “without proceeding to other entries”. It also notes that activating one case assignment rule disables the others`

2. **HubSpot no-owner and fallback context** (line 367)
   - Current: `HubSpot’s rotation can be set to assign to available users only, which skips users set to Away. If no user is eligible, no owner is assigned, and HubSpot strongly recommends setting a fallback user (`
   - Proposed: `When HubSpot rotates leads, deals or tickets, it can assign to available users only, which skips users set to Away. If everyone in the pool is Away, the record is left with no owner (`

3. **1–120 hours citation** (lines 369–371): add the distribution page as a source for the 1–120 figure.
   - Current: `It can also wait between 1 and 120 hours for a seller to become available. If nobody is available in that time, “the record is left unassigned and marked overdue” ([Microsoft Learn](' + MS_ASSIGNMENT_RULES + '))`
   - Proposed: `It can also wait between 1 and 120 hours for a seller to become available ([Microsoft Learn](' + MS_DISTRIBUTION + ')). If nobody is available in that time, “the record is left unassigned and marked overdue” ([Microsoft Learn](' + MS_ASSIGNMENT_RULES + '))`

4. **NIST scope** (line 477)
   - Current: `It is mandatory only for US federal systems, but it works as a checklist for a routing log.`
   - Proposed: `It was written for US federal systems, but it works as a checklist for a routing log.`

5. **Example: wrong pool** (line 661)
   - Current: `The lead skips the mid-market pool its country would otherwise match.`
   - Proposed: `The lead skips the enterprise pool and the rotation it would otherwise reach.`

6. **Exception path: wrong pool** (line 673)
   - Current: `Instead of dropping the lead into the mid-market rotation,`
   - Proposed: `Instead of dropping the lead into the enterprise rotation,`

7. **Clickmasters CRM claim** (line 471)
   - Current: `builds these steps in the CRM you already use, with owners, tasks and assignment history kept on the record.`
   - Proposed: `builds these steps into your existing CRM, where its automation allows, with owners, tasks and assignment history kept on the record.`

8. **US spelling: enquiry → inquiry**
   - Line 78: `New enquiries sit` → `New inquiries sit`
   - Line 82: `Enterprise enquiries land` → `Enterprise inquiries land`
   - Line 116: `How did the enquiry reach us` → `How did the inquiry reach us`
   - Line 539: `Reading a free-text enquiry` → `Reading a free-text inquiry`
   - Line 545: `High-value named accounts and sensitive enquiries` → `High-value named accounts and sensitive inquiries`
   - Line 785 (FAQ answer): `read free-text enquiries` → `read free-text inquiries`

9. **US spelling: acknowledgement → acknowledgment**
   - Line 63: `an automated acknowledgement` → `an automated acknowledgment`
   - Line 403: `**Acknowledgement vs response.**` → `**Acknowledgment vs response.**`
   - Line 727: `Counting automatic acknowledgements as responses` → `Counting automatic acknowledgments as responses`

## OPTIONAL FIXES

- **O1. HubSpot plan caveat** (line 371). After `Features depend on the product, plan and license, so check what yours supports.` add: `In HubSpot, rotating leads or deals with workflows needs Sales Hub Professional or Enterprise.`
- **O2. Customer with an open opportunity** (line 341). After `pick one rule and write it down.` add: `Do the same when a current customer also has an open opportunity: decide whether the account owner or the deal owner takes it.`
- **O3. Reminder timing** (line 666). `by mid-afternoon` → `by early afternoon, halfway to the target`.
- **O4. Fallback SLA wording** (line 673). `the queue’s own one-hour SLA starts` → `the queue’s own one-business-hour SLA starts`.
- **O5. Fallback recommendation (if wanted after fix 2):** `When assigning to a contact owner instead, HubSpot strongly recommends adding a fallback user.` (Same HubSpot citation.)
- **O6.** Owner to confirm that the AI lead generation sentence (line 550) matches what /services/ai-lead-generation currently says.
- **O7.** The GDPR source label could note that gdpr-info.eu is an unofficial consolidation (the official text is on EUR-Lex).
