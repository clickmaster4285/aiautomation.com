# Blog research: Inbound Lead Funnel Audit

Researched 12 December 2026. Research only: no site code was changed.

- **Proposed post:** "Inbound Lead Funnel Audit: How to Find Lost Leads, Slow Responses and Broken Handoffs"
- **Supports:** /services/ai-lead-generation (content/services/ai-lead-generation.ts)
- **Method:** WebSearch (standard, US-only) for the SERP. This is not a rank check, and volume and difficulty are **Not available**. Every fact below was opened on a primary page unless it is marked UNVERIFIABLE.

---

## 1. Overlap check

### Pages read

- All 14 posts in content/blog/. The closest are sales-automation-vs-marketing-automation, crm-erp-integration, workflow-automation-roi, how-to-automate-a-business-process and ai-agent-evaluation-checklist.
- /services/ai-lead-generation.
- /solutions/lead-generation-automation (content/Solutions/lead-generation-automation.ts).
- /products/ai-sales-crm/ai-lead-generation-tools.
- /products/ai-sales-crm/ai-lead-management-software.
- Headings of /solutions/crm-automation, /solutions/sales-automation and /platforms/hubspot-automation-services.
- The AI receptionist case study's keyword list.

### What other pages already say, which the post must NOT repeat

| Page | Content already there | Rule for the post |
|---|---|---|
| /services/ai-lead-generation | "Speed to lead" section ("Why Response Time Decides Which Leads You Win"): the HBR 2011 quote, the debunk of the 21x, 7x and 78% figures, and "the number that matters is your own" | Do not repeat the HBR quote or the stat debunk. Do not write a "why speed matters" section. Link to the service page with one sentence. |
| Same | Six working parts (capture, respond, qualify, enrich and score, route, nurture), "What we build" cards, the commercial cleaning example | No six-part pipeline description. No cleaning example. |
| Same | Scoring in two layers (fit from rules, intent from AI, reasons, people decide), with HubSpot scoring plan details | The post audits whether existing scoring works (accuracy against won and lost deals). It must not re-explain how to build scoring and must not repeat the HubSpot plan facts. |
| Same | Compliance section: Art 50, California B&P 17941, FCC 24-17 AI voices, FCC opt-outs, CAN-SPAM B2B, GDPR Art 22, enrichment, OWASP LLM01 | The post's consent section covers only what an *audit checks*: consent stored per lead, opt-outs honoured across tools, and handling of exported data. Link to the service page for the rules. |
| Same | "After launch" measures (time to first reply, qualified to booked, score accuracy, hand-overs, opt-outs, data quality), the three mistakes, and the five readiness questions | Do not reuse these bullet lists. The post gives exact **metric definitions** (numerator and denominator), which no page has. |
| /solutions/lead-generation-automation | **"Where Leads Leak: Six Checks Before You Automate Anything"**: arrival, duplicates, ownership, first contact, follow-up, outcome. Also the lead-record fields (source and campaign, click ID, consent, match keys, owner and status, outcome and reason) | **This is the closest overlap.** Do not reproduce the six-check list or the field list. The post covers the same areas but supplies the *procedure*: what data to pull, how to compare, test leads, cohorts, definitions and a scorecard. Link to the hub once for the short version. |
| Same | Six routing methods (existing owner, territory, product, round robin, size tier, availability) | Do not list routing methods. The routing audit tests whether the rules you have actually fire. |
| Same | "Sending Lead Outcomes Back to Google, Meta and LinkedIn": GCLID, enhanced conversions for leads, Data Manager API 15 June 2026, Meta CAPI thresholds, Consent Mode v2 | One sentence only, on checking that the click ID is stored, then link. Do not repeat the Meta, LinkedIn or Consent Mode material. |
| Same | "What the Evidence Says": HBR quote and Gartner $12.9M | Do not use either. |
| Same | Packaging supplier example | Do not use it. |
| /products/.../ai-lead-management-software | Owns lead routing software, lead assignment rules, lead nurturing workflow, lead tracking, lead distribution, **speed to lead**, lead lifecycle management | Do not use these as post keywords or in H2s. |
| /products/.../ai-lead-generation-tools | Owns inbound lead capture, AI lead qualification, conversational lead qualification, ICP scoring, lead enrichment | Same. |
| /blog/sales-automation-vs-marketing-automation | "The handoff: where most pipelines leak": a six-step handoff rule and the "pick five MQLs" quick test. Also HubSpot lifecycle stages | Do not re-explain the MQL to SQL handoff. Link to it and to /solutions/marketing-automation, which owns "marketing-to-sales handoff". |
| /blog/crm-erp-integration | Match keys and duplicates between systems | Link it for match rules. Do not re-explain matching. |
| /blog/workflow-automation-roi | Measure the baseline before you build | Link it. Do not repeat the ROI method. |
| /platforms/hubspot-automation-services | Lifecycle stage, lead status and deal stage backbone; the "Untangling lead routing in a HubSpot portal" example | Do not explain the lifecycle backbone. Do not use a HubSpot routing example. |
| /solutions/crm-automation | "Why CRM automation starts with clean data", the five CRM-readiness questions, CRM lead routing (keyword) | Link to it for the fixes. Do not target "CRM lead routing". |

### Keyword ownership (do NOT target in the title, H1, H2s or keywords)

- **Speed to lead:** owned by /services/ai-lead-generation. It is also in the lead management product's keywords and is a secondary keyword of the case study. The memory note says the same. **Drop it from the post's supporting keywords.** At most it can appear once in body copy as a link anchor to the service page.
- **CRM lead management:** too close to the product's "lead management system" and "lead lifecycle management", and to "AI lead management software". **Drop it.**
- **Inbound lead qualification:** the service owns "AI lead qualification" and the tools product owns "conversational lead qualification". The bare phrase is unowned, so it can be a secondary keyword in body copy and an H3. Keep "AI" out of the phrase in headings.
- **Lead routing audit, lead response time audit, lead source tracking, lead follow-up process:** grep found no page using these phrases. They are safe as secondary keywords. "Lead response time" appears in body copy on the case study and on noindexed /for-* pages only.
- **Inbound lead funnel audit / lead funnel audit:** unused anywhere. Safe as the primary keyword.

### Verdict

The *topic areas* overlap a lot. The hub's six leak checks and the service's after-launch measures cover the same ground in bullets. No page gives:

1. how to collect the evidence (exports, source logs, test leads, cohorts);
2. exact metric definitions with numerator and denominator;
3. a scorecard with evidence and owner per check;
4. a "fix manually vs CRM-native vs custom AI" decision per finding.

**Recommendation: proceed, reframed as a measurement procedure,** with this angle: "how to run the audit yourself and prove each leak with evidence". Every section opens with *what to pull and how to compare*, not *why it matters*. The hub's six checks become the post's starting point, linked once ("the short version is our six leak checks"). The post then adds the method.

**Fallback if the owner judges the overlap too high:** a narrower post, **"Lead Routing Audit: How to Test Assignment Rules With Test Leads"**. It covers test-lead design, fallbacks, away users, rotation resets, duplicates that bypass routing and default-owner sinks. Its keyword is unowned and no page covers testing routing. Its weaker point is lower likely search demand (not measured), and it supports the service less directly.

**Revised keyword set**

- **Primary:** inbound lead funnel audit
- **Secondary:** lead funnel audit, lead response time audit, lead routing audit, lead source tracking, inbound lead qualification, lead follow-up process
- **Dropped:** speed to lead (service-owned), CRM lead management (product-owned)

---

## 2. SERP snapshot (WebSearch standard, US-only, 12 Dec 2026; not a rank check; volume and difficulty: Not available)

| Query | What ranks (type) | Coverage | Gaps we can fill |
|---|---|---|---|
| inbound lead funnel audit | monday.com inbound marketing funnel (vendor blog); Contra freelancer service listings ("inbound pipeline diagnostic"); JDR Group inbound audit (agency); Lynton HubSpot lead funnel (agency); LeadEnforce "how to audit your lead generation funnel step by step" (vendor blog); Percepture B2B lead gen audit; New Breed inbound marketing audit; RevGenius "6 mistakes sinking your inbound funnel" | Mostly marketing-side: traffic, form conversion, MQL/SQL stages. A few touch follow-up and handoff | No result measures response time by source and hour, checks arrival against source logs or tests routing. Weak on definitions. Several results are service pitches |
| lead funnel audit | Zapier lead management strategy; LeadEnforce; leadgen-economy "audit lead generation funnel leaks"; Pedowitz Group "how do you audit lead flow processes" (short Q&A); DemandZen; Google Ads "lead funnel report card" help page; HubSpot offer page | Stage mapping and "start at the bottom" advice; monthly review cadence | Same gaps. Google's "lead funnel report card" is an Ads feature, worth checking before writing but not needed |
| lead response time audit | Digital Dealer "audit your dealership's lead response in one afternoon"; TextUs, LeanData, Workato lead response time study (114 companies, vendor); MangoApps BDC lead response audit template; RevenueHero routing audit; Geckoboard KPI | Definitions (processing time plus rep response time), P90 suggested by one vendor; vendor benchmarks that conflict | Separating an automated acknowledgement from a useful reply is mentioned by one vendor only. No neutral method for time-of-day cohorts or business-hours vs clock-hours |
| lead routing audit | RevenueHero (two posts), LeanData "best ways to audit lead routing", LeadSquared routing guide, Vorp Labs exception review checklist, withsurface "audit your entire lead flow end to end", Pedowitz, RevOps Co-op | Data first; test with sample leads; audit logs; conflicting rules; monthly and quarterly cadence | Mostly Salesforce and enterprise RevOps tooling (LeanData). Little for SMB HubSpot or GoHighLevel users, and nothing on away users, rotation resets or default-owner sinks with primary documentation |
| speed to lead | LeadSquared, Workato, Chili Piper, Clearbit, LeanData, RevenueHero, Nextiva, Convoso and similar | Definitions and vendor statistics | Service-owned. Do not target |
| lead source tracking | HubSpot blog "lead source", Mailchimp, Shopify, monday.com, LeadSquared, Creatio docs, Usermaven, ActiveProspect, Ruler Analytics | Definitions, picklists, naming conventions, offline sources hard to track | Few connect source tracking to an *audit*: source log vs CRM count, "(not set)" and "Offline sources" buckets, a stored click ID |
| inbound lead qualification process | Default, Copy.ai, Quo, FullEnrich, Zeeg, CallPage, RevenueHero, Holloway | BANT and other frameworks, a 5-step capture-enrich-score-route-nurture flow | Nobody audits qualification against won and lost history or measures how often reps override the score |

**Format that ranks:** long practitioner guides with numbered steps, checklists and some templates. Most are vendor-written, with uncited benchmarks.

**Our edge:**

- primary-source documentation for HubSpot and Google behaviour;
- exact metric definitions;
- a scorecard table;
- a labelled illustrative example;
- no recycled statistics.

---

## 3. Sources: exact quotes (opened 12 Dec 2026)

### Lead response research

- **HBR, "The Short Life of Online Sales Leads"**
  - URL: https://hbr.org/2011/03/the-short-life-of-online-sales-leads
  - The page opens, but only the intro is visible. The rest is paywalled.
  - Byline: "by James B. Oldroyd, Kristina McElheran and David Elkington". Date: "From the Magazine (March 2011)".
  - Quote: "Our research shows that most companies are not responding nearly fast enough."
  - The sample size, averages and "7x / 60x" figures are **UNVERIFIABLE** (not on the open page).
  - **The service page already uses this quote, so the post should not.**
- **Secondary-quoted statistics are not used:** 21x, 5 minutes, 42 hours, 47 hours (Drift), 7.7% (InsideSales), 78%. None was confirmed on a primary page. The SERP showed only vendor pages repeating them.

### HubSpot (knowledge.hubspot.com)

**Traffic source properties**

- URL: https://knowledge.hubspot.com/properties/understand-traffic-source-properties. Last updated 4 Aug 2026.
- Original source is "the first known web source through which a contact interacted with your business."
- Drill-downs "are automatically set by HubSpot and cannot be updated manually."
- "If you change a record's traffic source, the drill-down properties will be cleared."
- For tracking how records were created, "it's recommended to use the Record Source property instead."
- Several sources take the drill-down from UTMs: "Campaign name retrieved from the URL's utm_campaign parameter".
- An ad-blocker "may block HubSpot's tracking cookies".

**Default contact properties**

- URL: https://knowledge.hubspot.com/articles/kcs_article/contacts/hubspots-default-contact-properties. Last updated 21 Sep 2026.
- Record Source: "how the contact was created. This is automatically set by HubSpot."
- Lead Status: "the contact and company property that indicates where the contact or company is within a buying cycle as a lead."
- Date of First Engagement: "the date the current contact owner first engaged with the contact". It is cleared if the owner is set to no owner.
  - **Audit point:** it measures the *current* owner, so reassignment distorts it.
- Last Contacted: "the last date and time a chat conversation, call, non-forwarded one-to-one email, meeting" is logged.

**Default lead properties (Sales Hub lead object)**

- URL: https://knowledge.hubspot.com/properties/hubspots-default-lead-properties. Last updated 17 Aug 2026.
- Time to First Touch: "the time between lead creation and first outreach activity". It is set automatically and cannot be edited.
- First Outreach Date: "the date of the first outreach (call, email, meeting, or other communication) to the lead."
- Lead Source: "the analytics source of the lead at the time of lead creation."
- Record Source: "how the lead was created."
- Disqualification Reason: "a list of reasons for disqualification".
- Time in stage (Latest): "the total time spent by the lead in the stage since it last entered the stage."
- **Audit point:** check whether automated emails count as "first outreach" in your portal before you trust Time to First Touch as a useful-reply measure. HubSpot's definition does not say, so the post must say "check", not "it does".

**Default lead status values (contact property)**

- New, Open, In Progress, Open Deal, Unqualified, Attempted to Contact, Connected, Bad Timing.
- Seen only in a search snippet from knowledge.hubspot.com. The source article redirects to blog.hubspot.com.
- **UNVERIFIABLE on a primary page; do not list the values.**

**Rotate record owners**

- URL: https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows. Last updated 26 Oct 2026.
- "A Sales Hub Professional or Enterprise subscription is required to assign and rotate leads or deals using workflows."
- Round Robin: "assign records in a rotating, sequential order". Load Balanced: assign to "the user with the least amount of open, assigned tickets". Random: "assign records randomly to eligible users in the assignment pool".
- "users that are set to Away will not be assigned records, even if they are configured in the assignment rules."
- "If there is no eligible user to rotate to, or if no team is selected for team-based assignment, no owner will be assigned."
- After owners are added or removed, "The assignment counts for that action will reset and the random assignments will start again".

**Deduplication**

- URL: https://knowledge.hubspot.com/records/deduplication-of-records. Last updated 2 Oct 2026.
- Contacts: "HubSpot will look for a matching value in the Email property."
- Forms: "the new contact information will be added to the existing contact."
- Imports: "the imported information will update the existing contact rather than create a new one."
- Without email or another unique identifier, "each row of your import file will be imported as a new contact record."
- "companies created through API will not be deduplicated by the Company domain name property." The page says this also applies to third-party sync apps.
- **Audit point:** phone-only leads (missed calls, voice) have no email, so they are where duplicates come from.

**Duplicates manager**

- URL: https://knowledge.hubspot.com/records/manage-duplicate-records.
- Seen in a search summary only (daily comparison; merges cannot be undone). Not opened, so **do not quote**.

### Salesforce (help.salesforce.com)

- **Who owns new web-generated leads**
  - URL: https://help.salesforce.com/s/articleView?id=faq_leads_who_owns_new.htm&language=en_US&type=0
  - "Your administrator can create a lead assignment rule to determine how web leads are automatically assigned".
  - "your administrator must customize the Lead Settings to specify a Default Lead Owner."
  - If no rule matches, leads go to the default lead owner.
  - **Audit point:** count the leads owned by the default owner or queue.
- **UNVERIFIABLE** (the pages returned a JS/CSS error shell): Lead Fields (Lead Source picklist), standard lead matching rule, duplicate rules, Web-to-Lead guidelines and the "500 per day" Web-to-Lead limit. Search snippets only. **Do not state them.**

### Google

- **Google Ads auto-tagging**
  - URL: https://support.google.com/google-ads/answer/1752125?hl=en
  - "A feature that automatically adds a parameter to your URLs to help you track offline conversions"
  - "Auto-tagging will attach the "Google Click Identifier" (GCLID) parameter to the URL your customers click"
- **Offline conversions using GCLID**
  - URL: https://support.google.com/google-ads/answer/7012522?hl=en
  - Prerequisite: "You've enabled auto-tagging."
  - "Update every lead submission form page so the GCLID will be passed to your lead management system."
  - "Store the GCLID, along with the prospect's information, in your lead management system."
  - "You have a click-to-conversion cycle that is less than 14 days or 90 days, depending on the data source."
  - No update date is shown. Keep to one sentence and link to the hub, which covers upload.
- **GA4 URL builders**
  - URL: https://support.google.com/analytics/answer/10917952?hl=en
  - "When you add parameters to a URL, you should always use utm_source, utm_medium, and utm_campaign."
  - "Parameter values are case sensitive, e.g. utm_source=google is different from utm_source=Google."
  - "Missing UTM parameters will result in (not set) values being present in reporting."

### Consent and opt-outs

**FCC 24-24, revocation of consent**

- URL: https://docs.fcc.gov/public/attachments/FCC-24-24A1.pdf. "Adopted: February 15, 2024 / Released: February 16, 2024".
- Rule text, 47 CFR 64.1200(a)(10): revocation by "using the words "stop," "quit," "end," "revoke," "opt out," "cancel," or "unsubscribe" sent in reply to an incoming text message" is "a reasonable means per se to revoke consent".
- Requests "must be honored within a reasonable time not to exceed ten business days from receipt of such request."
- (a)(12): a one-time confirmation text "does not include any marketing or promotional information". "If the confirmation text is sent within five minutes of receipt, it will be presumed to fall within the consumer's prior express consent."

**FCC 26-67, the new revocation order (supersedes "revoke all")**

- URL: https://docs.fcc.gov/public/attachments/FCC-26-67A1.txt. "Adopted: September 30, 2026", "Released: October 1, 2026".
- ¶15: "We modify our rules to allow callers to designate an exclusive means by which consumers may revoke consent".
- Amended (a)(10): "The caller must clearly and conspicuously disclose the designated method to revoke consent on the call or in the text."
- ¶14: "consumers need only make a single revocation request to revoke consent to all future telemarketing robocalls".
- The 10-business-day limit stays. ¶31 asks whether to shorten it.

**FCC public notice DA 26-1159**

- URL: https://docs.fcc.gov/public/attachments/DA-26-1159A1.pdf. Released 27 Oct 2026.
- "On October 26, 2026, the TCPA Consent Order and FNPRM was published in the Federal Register establishing November 25, 2026, as the effective date of the amended rules."

> **Flag for the owner (do not fix in this task):** /services/ai-lead-generation (compliance section) says a wider "one opt-out covers all" rule "has been delayed until 31 January 2027". FCC 26-67, effective 25 Nov 2026, replaced that provision. The sentence is now out of date. A grep of content/ finds "31 January 2027" in content/services/ai-lead-generation.ts and content/Platforms/n8n-automation-service.ts.

**FTC CAN-SPAM guide**

- URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business. WebFetch opened it; it was not a bot block.
- "The law makes no exception for business-to-business email."
- "You must honor a recipient's opt-out request within 10 business days."
- The opt-out "must be able to process opt-out requests for at least 30 days after you send your message."
- "Each separate email in violation of the CAN-SPAM Act is subject to penalties of up to $53,088."

**EU AI Act Art 50(1)**

- URL: https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50
- "Providers shall ensure that AI systems intended to interact directly with natural persons are designed and developed in such a way that the natural persons concerned are informed that they are interacting with an AI system, unless this is obvious from the point of view of a natural person who is reasonably well-informed, observant and circumspect, taking into account the circumstances and the context of use."
- The page does not state the application date. **The post must not state a date.** The service page says 2 August 2026, which was not re-verified here.

**ICO storage limitation guidance**

- URL: ico.org.uk/.../storage-limitation/
- **UNVERIFIABLE** (HTTP 403). Not retried. Do not quote. Say only "delete audit exports when the audit ends" as practice, not as law.

---

## 4. Proposal

### Metadata

| Field | Value | Length |
|---|---|---|
| Slug | `inbound-lead-funnel-audit` | |
| Title | Inbound Lead Funnel Audit: Find Lost Leads \| Clickmasters | 57 |
| Meta | How to run an inbound lead funnel audit: trace each source, time the first useful reply, find lost and duplicate leads, and check routing and follow-up. | 152 |
| H1 | Inbound Lead Funnel Audit: Find Lost Leads, Slow Replies and Gaps | 65 |

- **Alternative H1 (65):** "Inbound Lead Funnel Audit: Lost Leads, Slow Replies, Bad Handoffs".
  - Avoid "handoff" in the H1 if the owner wants to keep clear of /solutions/marketing-automation's "marketing-to-sales handoff". Plain "handoff" is not owned.
- **Category:** "Business Growth Automation" (free text), or reuse an existing one.
- **Nav icon idea:** `SearchCheck` or `Funnel`.
- **Keywords field:** inbound lead funnel audit, lead funnel audit, lead response time audit, lead routing audit, lead source tracking, inbound lead qualification, lead follow-up process.

### Outline

Put the primary phrase in 2 or more H2s (scoring lesson in memory). Aim for 15 or more contextual internal links.

**Intro (2 paragraphs).**
- An audit answers one question with evidence: of the enquiries people sent you last quarter, how many reached a person, how fast, and what happened next.
- Link once to the hub's [six leak checks](/solutions/lead-generation-automation) as the short version. This post is the full method.

**H2: Inbound lead funnel audit at a glance.** A table with these columns: Area, Question, Evidence you pull, Main metric. Rows:
- sources
- arrival
- duplicates
- response
- qualification
- scoring
- routing
- follow-up
- stages
- consent

**H2: What an inbound lead funnel audit examines (and what it does not)**
- *H3: Pick one window and freeze it.* Use the last full quarter. Use a **creation cohort**: leads created in the window, with outcomes followed to a stated cut-off date.
- *H3: What you need before you start.* CRM export rights, form and ad platform logs, the phone system call log, the shared inbox, and one person from sales.
- Out of scope: traffic, ad spend and landing-page conversion. Link to [marketing automation](/solutions/marketing-automation).

**H2: Map every lead source and count what each one sent**
- *H3: List the entry points, including the ones nobody owns.* Directory emails, shared inboxes, a partner's spreadsheet, walk-ins.
- *H3: Compare the source's own log with the CRM.* Arrival rate per source.
- *H3: Check source fields: lead source tracking you can trust.*
  - HubSpot Original Traffic Source vs Record Source (quotes above).
  - UTMs: the three required parameters, case sensitivity, "(not set)".
  - GCLID stored on the record (one sentence plus a link to the hub).
- *H3: Phone leads.* The call log vs leads logged. Review a sample of unlogged calls.

**H2: Measure response time: the lead response time audit**
- *H3: Define "first meaningful response".* It answers the question asked or asks a qualifying question. An automated "we got your message" does not count.
- *H3: Measure it by channel, by source and by hour of arrival.* Use business hours vs evenings and weekends. Report the median and the 90th percentile, not the mean.
- *H3: Where the timestamps come from.*
  - HubSpot Time to First Touch / First Outreach Date and its definition.
  - Check whether automated sends count.
  - Date of First Engagement resets with the owner.
  - Salesforce: activity history, or a stamped field.
- *H3: Send test leads.* Five or more per channel, in and out of hours, from internal addresses, tagged "TEST" and deleted afterwards.
- One link: "why it matters" goes to [AI lead generation services](/services/ai-lead-generation). Do not repeat the argument.

**H2: Find missing and duplicated leads**
- *H3: Missing.* The arrival gap from the source comparison, plus silent failures: an expired connection or a changed form field.
- *H3: Duplicated.* HubSpot matches contacts on email. Imports without an identifier create new rows. API-created companies are not deduplicated by domain. Phone-only leads are the usual source. Link to [CRM and ERP integration](/blog/crm-erp-integration) for match keys.
- *H3: What duplicates break.* Two owners, double follow-up, and inflated lead counts by source.

**H2: Check inbound lead qualification against won and lost history**
- Pull 12 months of closed outcomes.
- What share of closed leads has a reason?
- Which questions or fields separate won from lost?
- Do the current qualifying questions ask for them?
- Disqualification Reason property (HubSpot lead object).

**H2: Audit the score: fit, intent, evidence, reasons, corrections and thresholds**
- A table with these columns: Part, What to check, Evidence, Red flag. Rows:
  - fit criteria vs won deals;
  - intent signals;
  - evidence stored;
  - reasons visible to reps;
  - rep correction rate;
  - threshold (how many leads pass, and win rate above vs below).
- Do NOT explain how to build scoring (the service page owns that). Link to it.

**H2: Lead routing audit: does every lead get the right owner?**
- *H3: Trace test leads through every rule.*
- *H3: Default-owner and queue sinks.* Salesforce Default Lead Owner (quote).
- *H3: Away users, leavers and rotation resets.*
  - HubSpot: Away users are skipped.
  - No eligible user means no owner.
  - Changing owners resets the counts.
  - Sales Hub Pro or Enterprise is needed for lead rotation.
- *H3: Ownership at one hour.* Leads with no active owner at T+1 business hour.
- Link to [lead management software](/products/ai-sales-crm/ai-lead-management-software) and to [HubSpot automation](/platforms/hubspot-automation-services).

**H2: Review the lead follow-up process, including the stop rules**
- Count attempts before the first reply or before stopping.
- Count leads with one attempt and nothing after.
- Do sequences stop on reply, booking and opt-out across every tool?
- Is there one suppression list?
- Test an opt-out by text and by email, and time how long it takes to stop.

**H2: Conversion stages: exact metric definitions** (core table; see below)

**H2: Consent and data handling during the audit**
- Consent stored per lead (what, when, which form).
- Opt-outs: FCC 10 business days; FCC 26-67 lets callers designate an exclusive method if it is disclosed (from 25 Nov 2026); CAN-SPAM 10 business days and 30 days of a working opt-out.
- AI replies must disclose under Art 50(1) where it applies.
- Exports: minimum fields, kept inside company storage, deleted after the audit.
- Not legal advice. Link to the service page compliance section.

**H2: Inbound lead funnel audit scorecard** (table below)

**H2: What to fix by hand, in your CRM or with custom AI** (decision table below)

**H2: Worked example: an events venue's quarter of enquiries** (illustrative; below)

**H2: Conclusion: run it again next quarter**
- Keep the definitions, re-run the same queries and compare cohorts.
- Link to [workflow automation ROI](/blog/workflow-automation-roi) for turning the baseline into a business case.
- CTA: [free automation audit](/free-automation-audit).

**FAQ** (below), then **Where to go next** (links).

### Metric definitions table (the post's main differentiator)

Use a creation cohort: leads created in the window. Measure every stage against the cohort, with outcomes cut off at a stated date.

| Metric | Numerator | Denominator | Notes |
|---|---|---|---|
| Arrival rate (per source) | Leads from source S created in the CRM in the window | Genuine enquiries in source S's own log in the window | Below 100% means a broken or manual import |
| Duplicate rate | New submissions matched to an existing contact | All submissions that reached the CRM | Report the phone-only share separately |
| Time to first meaningful response | Timestamp of first useful reply minus submission timestamp | (per lead) | Report the median and P90, split by channel, source, and in hours vs out of hours. Exclude automated acknowledgements |
| No-response rate | Leads with no meaningful response within N working days | Unique leads | Pick N before measuring |
| Ownership gap | Leads with no active owner (unowned, away, left, default queue) at 1 business hour | Unique leads | |
| Contact rate | Leads with a two-way exchange | Unique leads | |
| Qualified rate | Leads marked qualified | Leads contacted | State the denominator; mixing it with "all leads" is the usual error |
| Meeting or visit booked rate | Leads with a booked meeting | Qualified leads | |
| Win rate | Won | Won + lost (closed by the cut-off) | Open leads are excluded and reported separately |
| Follow-up depth | Attempts before reply or stop | (per lead) | Plus the share with exactly one attempt and no reply |
| Outcome coverage | Closed leads with a reason from the fixed list | Closed leads | |
| Opt-out honour time | Time from opt-out to the last message sent | (per test) | From test opt-outs |

### Scorecard table

Columns: check, evidence, pass rule (example to replace), owner. About 12 rows:

1. **Every source listed:** source inventory vs CRM Record Source values. Owner: marketing ops.
2. **Arrival rate per source:** source logs vs CRM count. Example pass rule: 100%. Owner: CRM admin.
3. **Source fields filled and consistent:** share of records in "(not set)" or "Offline sources" without a reason; UTMs in lowercase. Owner: marketing.
4. **Click ID stored for ad leads:** GCLID field filled on ad-sourced records. Owner: marketing ops.
5. **Duplicate rate:** duplicates report and export. Owner: CRM admin.
6. **First meaningful response, median and P90, by hours band:** export plus test leads. Owner: sales lead.
7. **No-response rate:** export. Owner: sales lead.
8. **Ownership at 1 business hour:** export plus test leads. Owner: sales manager.
9. **Routing rules fire as designed:** test-lead trace. Owner: CRM admin.
10. **Follow-up depth and stop rules:** sequence logs plus a test opt-out. Owner: sales and marketing.
11. **Outcome coverage:** closed leads export. Owner: sales manager.
12. **Consent stored and opt-outs honoured within limits:** record sample plus timed tests. Owner: compliance lead.

### What to automate: decision table

Columns: finding, manual fix, CRM-native workflow, custom or AI build.

| Finding | Manual fix | CRM-native workflow | Custom or AI build |
|---|---|---|---|
| Directory emails sit in an inbox | Forward to the CRM's inbox, owner checks daily | Email-to-lead parsing | Only when formats vary widely |
| Ad form connection breaks silently | Weekly count check | Integration alert | Daily source-vs-CRM reconciliation in n8n, Make or Zapier |
| Out-of-hours enquiries wait | Rota | Auto-acknowledgement plus next-morning task | AI first reply that answers availability questions from approved facts (link /services/ai-chatbots, /services/ai-voice-agents) |
| Away owner gets leads | Set Away status | Rotation that skips Away users plus a fallback owner | Not needed |
| One attempt then nothing | Task rule | Sequence with stop rules | AI drafts the follow-up; a person sends it |
| Reasons missing | Make the field required | Required on close | Not needed |
| Duplicates from phone leads | Merge weekly | Match on phone before create | Normalise numbers (E.164) in the integration |

Point: most findings are fixed by hand or in the CRM. Custom AI is for the reply content, not the plumbing.

### Illustrative worked example: a conference and events venue

**Label it clearly: "Illustrative example, not a client case. All numbers are invented to show the method."**

Industry check: a grep of content/ for "event venue", "wedding venue", "venue" (outside "revenue") and the existing "Example:" headings found no events-venue example.

Industries to avoid, because examples already use them:

- commercial cleaning
- packaging supplier
- holiday park
- dental
- 12-person firm onboarding
- freight forwarder
- home services
- wholesaler or distributor
- physiotherapy
- property manager
- plumbing
- equipment distributor
- B2B services on HubSpot
- software reseller
- and others

**Setup**

- A venue with two event rooms, one event coordinator, two event managers and the owner.
- **Sources:**
  - website enquiry form
  - Google Ads lead form
  - two venue-listing directories that send emails to a shared inbox
  - phone
- **Window:** 1 July to 30 September. Outcomes are cut off on 30 November.

**Arrival**

| Source | Source log | In CRM | Missing |
|---|---|---|---|
| Web form | 220 | 220 | 0 |
| Google Ads lead form | 64 | 52 | 12 (connection failed after a password change) |
| Directories | 150 | 119 | 31 (never copied from the inbox) |
| Phone | 61 logged + 26 found in a review of 45 unlogged calls from new numbers | 61 | 26 |
| **Total** | **521** | **452** | **69 (13.2%)** |

**Duplicates:** 38 of 452 (8.4%), mostly couples who enquired through both directories. That leaves 414 unique leads.

**Response**

- The web form sends an automated acknowledgement within a minute. It does not count.
- Median time to first meaningful reply:
  - arrived Mon–Fri 09:00–17:00: 1 h 50 min;
  - arrived evenings or weekends: 19 h;
  - P90 across all leads: 46 h.
- No meaningful reply within 3 working days: 29 of 414 (7.0%).

**Routing:** 17 leads went to an event manager on two weeks' leave. Nobody touched them until the manager returned, because rotation was a fixed list, not a rule that skips Away users.

**Follow-up:** 96 of 414 leads (23.2%) had one attempt, no reply and nothing after.

**Stages (414-lead cohort)**

| Stage | Count | Rate |
|---|---|---|
| Two-way contact | 288 | 69.6% of 414 |
| Site visit booked | 121 | 42.0% of 288 |
| Proposal sent | 97 | |
| Won | 41 | |
| Lost | 33 | |
| Open at cut-off | 23 | |

Win rate = 41 / (41 + 33) = 55.4%.

**Qualification:** most lost leads in the past year had no reason recorded. Of those that did, "date unavailable" was the most common reason. The finding: ask for the date in the first reply and check the calendar before booking a visit.

**Fixes, ranked by leads recovered and effort**

1. Directory emails into the CRM.
2. A daily arrival check for the ad connection.
3. Rotation that skips Away users, with a fallback.
4. A useful out-of-hours first reply that checks date availability.
5. A second and third follow-up with stop rules.

**Arithmetic check:** 220+64+150+87 = 521. 521−452 = 69. 69/521 = 13.2%. 452−38 = 414. 29/414 = 7.0%. 96/414 = 23.2%. 288/414 = 69.6%. 121/288 = 42.0%. 97−41−23 = 33 lost. 41/74 = 55.4%.

### FAQs (8)

1. **What is an inbound lead funnel audit?** A measured review of every enquiry from one period, tracing whether it arrived in the CRM, how fast it got a useful reply, who owned it and what happened to it.
2. **How often should you audit your lead funnel?** Once in full, then quarterly with the same definitions. Run the source-vs-CRM arrival check more often (weekly or daily, by automation).
3. **How do you measure lead response time accurately?** From the submission timestamp to the first meaningful reply. Exclude automated acknowledgements. Report the median and P90 by channel and hour band. Confirm what your CRM's "first touch" field counts.
4. **What counts as a lost lead?** It never reached the CRM, had no meaningful reply within your set window, had no owner, or had one attempt and no further follow-up.
5. **What is a lead routing audit?** Test leads sent through every rule, plus a count of leads sitting with default owners or queues, Away users or leavers.
6. **How do you check lead source tracking?** Compare source logs with CRM counts. Check the "(not set)" and "Offline sources" buckets, UTM consistency and a stored click ID on ad leads.
7. **Can I run the audit myself without special software?** Yes: CRM exports, source logs, a spreadsheet and test leads. Automation helps to *repeat* it.
8. **Should test leads be deleted after the audit?** Yes. Use internal addresses and a TEST tag, exclude them from reports, and delete them and the audit exports when you are done.

### Diagram ideas (scripts/content-images/pages/blog-inbound-lead-funnel-audit.mjs, 1280 px canvas)

1. **"Where each metric sits in the funnel":** a horizontal flow (source log → CRM arrival → unique lead → first meaningful reply → owner → two-way contact → qualified → booked → won/lost). Each arrow is labelled with its metric as numerator/denominator, and leak points are marked (missing, duplicate, no reply, no owner, one attempt).
2. **"Response time by hour of arrival" (illustrative):** a week-by-hour heat grid from the venue example, with a callout showing an automated acknowledgement (1 minute) against the first useful reply (19 hours) on a weekend enquiry. An alternative is a test-lead trace through routing that stops at the "Away owner".

### Internal links (all checked to exist; no /solutions/*/for-* pages)

**In content**

- /services/ai-lead-generation, at least twice. Anchors: "AI lead generation services", and once "speed to lead" as an anchor only.
- /solutions/lead-generation-automation ("lead generation automation", "six leak checks").
- /products/ai-sales-crm/ai-lead-management-software ("lead management software").
- /products/ai-sales-crm/ai-lead-generation-tools.
- /solutions/crm-automation ("CRM automation").
- /solutions/sales-automation.
- /solutions/marketing-automation ("marketing-to-sales handoff").
- /solutions/appointment-booking-automation (visit booking).
- /platforms/hubspot-automation-services.
- /platforms/gohighlevel-automation-services.
- /services/ai-chatbots.
- /services/ai-voice-agents.
- /services/ai-reporting-automation (a weekly lead report) or /solutions/reporting-automation.
- /services/business-growth-automation.
- /case-studies/ai-receptionist-lead-response-automation.
- /free-automation-audit.

**Blog**

- /blog/sales-automation-vs-marketing-automation
- /blog/crm-erp-integration
- /blog/workflow-automation-roi
- /blog/how-to-automate-a-business-process
- /blog/ai-chatbot-testing
- /blog/ai-voice-agent-testing
- /blog/n8n-vs-zapier-vs-make

**Suggested inbound links after publishing** (the owner approves before any edit):

- The service page's "Speed to lead" section (last paragraph: "In the audit we measure…").
- The hub's "Where Leads Leak" section.
- The lead management product (**also add it to that file's `internalLinks` array**; that file has no exact-count rule).
- /solutions/crm-automation, "Why CRM Automation Starts With Clean Data".
- The sales-vs-marketing post's "quick test" callout.

## 5. Open items for the owner

1. **Out-of-date legal line:** the service page's "delayed until 31 January 2027" was superseded by FCC 26-67, effective 25 Nov 2026. Check the other pages with the same line.
2. **Overlap approval:** confirm the procedural reframe, or switch to the fallback "lead routing audit" post.
3. **Dropped keywords:** confirm dropping "speed to lead" and "CRM lead management" as targets.
4. **Example labelling:** the events venue example is illustrative and needs the usual labelling.

## 6. Build status, 12 Dec 2026 (code ready, not live until deployed)

- Files:
  - `content/blog/inbound-lead-funnel-audit.ts`, registered in `content/blog/index.ts`;
  - a nav entry under Guides & comparisons (SearchCheck icon);
  - diagrams from `scripts/content-images/pages/blog-inbound-lead-funnel-audit.mjs` (response-grid 1920x2007, metrics 1920x2762, og).
- Fact-check applied:
  - Record Source wording;
  - GCLID limited to GCLID imports;
  - Date of First Engagement;
  - Away users only with "assign to available users only";
  - rotation reset limited to contact and deal rotation;
  - FCC 26-67 opt-out methods, with FCC 26-67 added to sources;
  - the example now reconciles (121 visits, 97 proposals, 41 won, 33 lost, 23 open).
- Inbound links:
  - /services/ai-lead-generation (speed section and Related);
  - /solutions/lead-generation-automation (leak checks);
  - the nav.
  The lead management product page has EXACTLY FIVE links, so it was left alone.
- Score: 97. The 3 points lost are the "cites external sources" check, because the Sources block is no longer rendered on blog posts.
- Schema: BlogPosting, BreadcrumbList and FAQPage; canonical is self; indexable; in the /blog hub and in sitemap_blogs.
