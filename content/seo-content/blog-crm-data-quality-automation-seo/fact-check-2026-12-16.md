# Fact check: CRM data quality automation (blog)

Article: `content/blog/crm-data-quality-automation.ts`
Checked: 2026-12-16, independently of `06-evidence.md`. HTML pages were fetched with WebFetch. The PDFs (Census RRS2018-05, ITU-T E.164 02/2026, CPPA Act, NIST SP 800-53r5) were downloaded through WebFetch, and their text was extracted locally with pypdf, so those quotes come from the extracted text.
No article file was edited.

Status key: **VERIFIED** (quote is verbatim and the paraphrase is fair) · **NEEDS FIX** (source checked, but the wording overstates or drops a qualifier) · **CANNOT VERIFY**

---

## 1. External claims

### UK Government Data Quality Framework (GOV.UK, published 3 December 2020)

| # | Article claim | Source text | Status |
|---|---|---|---|
| 1 | “any data that is subject to change should be regularly monitored for its data quality” | “Any data that is subject to change should be regularly monitored for its data quality” (start of a longer sentence) | VERIFIED. The article lowercases “Any”, which is acceptable mid-sentence. |
| 2 | “use root cause analysis to solve data quality issues at source, rather than apply temporary fixes” | Principle 5.1, verbatim | VERIFIED |
| 3 | “written for public-sector data but useful for any business” | Aimed at “anyone working directly or indirectly with data in the public sector”; “The ask to adopt the framework is directed at central government.” | VERIFIED. “Useful for any business” is the article’s own opinion and is presented as one. |
| 4 | Lists six dimensions: accuracy, completeness, uniqueness, consistency, timeliness, validity | The six named are Completeness, Uniqueness, Consistency, Timeliness, Validity and Accuracy | VERIFIED |
| 5 | Validity: “in the range and format expected” / “the degree to which the data is in the range and format expected” | “Validity describes the degree to which the data is in the range and format expected.” | VERIFIED |

### HubSpot Knowledge Base

| # | Article claim | Source text | Status |
|---|---|---|---|
| 6 | Calculates duplicates “as new contacts and companies are created” | “HubSpot automatically calculates results as new contacts and companies are created.” | VERIFIED |
| 7 | “and also checks ‘once daily’” | “It will also check once daily **if no records are created on that specific day**.” | **NEEDS FIX.** The quote cuts off the condition. The daily check runs on days when no records are created. |
| 8 | Custom duplicate rules need Data Hub Professional or Enterprise | “A Data Hub Professional or Enterprise subscription is required to create custom duplicate rules.” | VERIFIED |
| 9 | Flags possible duplicates for review and lets you reject a pair | The page describes rejecting pairs: “Rejected suggestions won’t appear in the duplicates tool moving forward.” Note that “A Professional or Enterprise subscription is required to manage individual duplicates.” | VERIFIED. The article’s general “depends on the product and plan” caveat covers the plan requirement. |
| 10 | “Before merging in bulk, verify the records are duplicates” | “Before merging in bulk, verify the records are duplicates and review associated records” | VERIFIED. The quote is a verbatim prefix. |
| 11 | Merge: “the primary record’s property values are prioritized” | “**in general**, the primary record’s property values are prioritized”. The page lists many exceptions. If the primary value is empty, the secondary value is used. Lifecycle stage keeps the furthest stage. The secondary email is added as a secondary email. Original Traffic Source keeps the oldest value. Legal basis keeps the most recent values. | **NEEDS FIX.** Dropping “in general” overstates the rule. The exceptions matter to this article’s survivorship argument. |
| 12 | Associations and timeline activity from both records move to the new record | “all associated records of both records included in the merge will appear on the new record.” and “all timeline activities of both records included in the merge will appear on the new record.” | VERIFIED |
| 13 | “a new unique Record ID” | “a new unique Record ID is created for the resulting merged record.” The exception is accounts in the “Primary ID Preservation for Merged Records” public beta. | VERIFIED. The beta exception is optional to mention. |
| 14 | “It’s not possible to unmerge records” | “It's not possible to unmerge records.” The duplicates page also says: “Merged records cannot be reverted.” | VERIFIED |
| 15 | Validation rules “apply when editing or importing data” | “All validation rules apply when editing or importing data, such as values entered via the CRM UI or through import.” | VERIFIED |
| 16 | Lists places where rules are not enforced, including workflows | “Not enforced: workflows, chatflows, submissions to meeting scheduling pages … submissions to forms created via the legacy editor.” | VERIFIED |
| 17 | “Integrations and API writes can also skip checks a person would see.” | The HubSpot page does not mention the API or integrations. | General statement, not attributed to HubSpot. It is acceptable, but a reader may take it as HubSpot’s claim (see optional fixes). |

### Microsoft Learn

| # | Article claim | Source text | Status |
|---|---|---|---|
| 18 | Duplicates are checked when records are created or updated, and during import | “**When a record is created or updated** The system checks for duplicates when a user enters or updates records.” “**During data import** … the wizard detects any duplicate records as long as you enable duplicate detection in the wizard.” These are check boxes an admin selects. A third option is the Outlook offline-to-online sync. | VERIFIED. Each trigger applies only when it is enabled (optional wording fix). |
| 19 | Not detected when a user merges two records | “Duplicates aren’t detected when a user merges two records, activates or deactivates a record, or saves a completed activity.” | VERIFIED |
| 20 | Ships default rules only for accounts and contacts | “Model-driven apps and customer engagement apps (such as Dynamics 365 Sales and Dynamics 365 Customer Service) include default, duplicate detection rules for accounts and contacts, but not for other types of records.” | VERIFIED. In the article, “It” could refer to the documentation rather than the product (optional fix). |
| 21 | “Microsoft’s Dynamics 365 documentation” | Both pages are Power Platform admin docs covering model-driven apps and Dynamics 365 customer engagement apps | VERIFIED. The label is acceptable. |
| 22 | Alternate keys: “a unique identifier … used by the external data store” | “…define a column in a Dataverse table to correspond to a unique identifier (or unique combination of columns) used by the external data store.” | VERIFIED. The ellipsis is fair. |
| 23 | “use database indexes to enforce uniqueness” | “Alternate keys use database indexes to enforce uniqueness and optimize lookup performance.” | VERIFIED |

### Salesforce Trailhead

| # | Article claim | Source text | Status |
|---|---|---|---|
| 24 | Admins choose whether a duplicate rule alerts the user or blocks them (cites unit 1) | Unit 1: “The rule can block Erin from creating the record or let her create it and show an alert.” Also: “sales reps see an alert that they’re about to create a duplicate. Or your reps are blocked from creating the duplicate altogether.” Unit 2: “As the admin, you choose whether to block your sales teams from creating duplicate records.” | VERIFIED |
| 25 | Lists methods “such as Exact, Jaro-Winkler Distance and Metaphone 3 for name fields” (cites unit 2) | The “Matching Algorithms” table lists **First Name:** Exact, Initials, Jaro-Winkler Distance, Metaphone 3, Name Variant. It describes these as “some of the matching criteria we include for contact and lead records”. Last Name and Company are not listed. | VERIFIED, with a nuance: the methods are shown for First Name only. “Name fields” is a slight stretch (optional fix). |

### U.S. Census Bureau, Winkler (2018), RRS Statistics #2018-05

PDF page 1: “Report Issued: April 3, 2018”. Disclaimer: “The views expressed are those of the authors and not necessarily those of the U.S. Census Bureau.”

| # | Article claim | Source text (section 4.1) | Status |
|---|---|---|---|
| 26 | “Zabrinsky” has more “distinguishing power” than “Smith” | “…typically gives a less frequently occurring name like “Zabrinsky” more distinguishing power than a more frequently occurring name like “Smith” (Fellegi and Sunter 1969, Winkler 1995a).” | VERIFIED |
| 27 | Fellegi–Sunter: match, non-match, or a “possible match” held “for clerical review” | “If Tλ ≤ R ≤ Tµ, then designate pair as a possible match and hold for clerical review.” | VERIFIED |
| 28 | Thresholds are set by acceptable error rates for false matches and false non-matches | “The cutoff thresholds Tµ and Tλ are determined by a priori error bounds on false matches and false nonmatches.” | VERIFIED. This is a fair paraphrase. |
| 29 | “A U.S. Census Bureau research report on record linkage” | The report covers record linkage and editing/imputation, and the views are the author’s own | VERIFIED. The attribution “Winkler, U.S. Census Bureau” is correct. |

### ITU-T E.164 (02/2026)

| # | Article claim | Source text | Status |
|---|---|---|---|
| 30 | International numbers have “a maximum length of 15 digits” | PDF, Annex A.3.1.1: “International E.164 numbers for Geographic Areas have a maximum length of 15 digits.” Also: “The maximum length of international E.164 numbers used by Networks is fifteen (15) digits.” | VERIFIED as a quote. The cited landing page (itu.int/rec/T-REC-E.164/en) confirms that 02/2026 is the in-force edition but does **not** contain the 15-digit sentence. That sentence is only in the PDF (optional fix). |

### RFC 5321

| # | Article claim | Source text | Status |
|---|---|---|---|
| 31 | “RFC 5321 allows the part before the @ to be case sensitive” | §2.4: “The local-part of a mailbox MUST BE treated as case sensitive. Therefore, SMTP implementations MUST take care to preserve the case of mailbox local-parts.” Also: “for some hosts, the user “smith” is different from the user “Smith”. However, exploiting the case sensitivity of mailbox local-parts impedes interoperability and is discouraged.” | VERIFIED. “Allows” is accurate, because the receiving host may treat case as significant. The advice to “normalize for matching, not for storage” is consistent with “preserve the case”. A stronger optional wording is below. |
| 32 | “describes a command for verifying addresses and notes that servers may disable it for security reasons” | §7.3: “individual sites may want to disable either or both of VRFY or EXPN for security reasons”. §3.5.2: “For security reasons, implementations MAY provide local installations a way to disable either or both of these commands”. §7.3: a site that disables them “MUST return a 252 response”. | VERIFIED. The RFC says “sites” and “local installations” rather than “servers”, but the meaning is the same. |

### Stripe and AWS

| # | Article claim | Source text | Status |
|---|---|---|---|
| 33 | Stripe describes the same pattern (a unique key per request, retries recognized) | “A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request.” | VERIFIED |
| 34 | “Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys” | Verbatim | VERIFIED |
| 35 | “Use an event ID or a generated value instead.” | Stripe: “we suggest using V4 UUIDs, or another random string with enough entropy to avoid collisions.” | VERIFIED. This is the article’s own advice, and it is consistent with Stripe’s. |
| 36 | AWS: “one where a request can be retransmitted or retried with no additional side effects” | “An idempotent operation is one where a request can be retransmitted or retried with no additional side effects” | VERIFIED |

### GDPR (gdpr-info.eu) and CCPA

| # | Article claim | Source text | Status |
|---|---|---|---|
| 37 | Art. 5: “limited to what is necessary” (data minimisation) | 5(1)(c): “adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed (‘data minimisation’)” | VERIFIED. “minimisation” is the GDPR’s own term, but the article prints it outside quotation marks (see spelling). |
| 38 | Art. 5: “accurate and, where necessary, kept up to date”, with “every reasonable step” taken to correct or erase inaccurate data | 5(1)(d): “accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that personal data that are inaccurate, having regard to the purposes for which they are processed, are erased or rectified without delay (‘accuracy’)” | VERIFIED. The paraphrase drops “having regard to the purposes” and “without delay”, which is acceptable. |
| 39 | Art. 16: right to have inaccurate data rectified | “The data subject shall have the right to obtain from the controller without undue delay the rectification of inaccurate personal data concerning him or her.” | VERIFIED |
| 40 | CCPA: consumers may ask a business to correct inaccurate personal information; “commercially reasonable efforts” | §1798.106(a): “A consumer shall have the right to request a business that maintains inaccurate personal information about the consumer to correct that inaccurate personal information…” (c): “A business that receives a verifiable consumer request to correct inaccurate personal information shall use commercially reasonable efforts to correct…” (CPPA PDF, p. 6) | VERIFIED. Optional: the CCPA applies only to businesses that meet its thresholds, and only on a *verifiable* request. |

### NIST SP 800-53 Rev. 5, AU-3

| # | Article claim | Source text | Status |
|---|---|---|---|
| 41 | An audit record should establish what happened, when, where, the source, the outcome, and who or what was involved | “Control: Ensure that audit records contain information that establishes the following: a. What type of event occurred; b. When the event occurred; c. Where the event occurred; d. Source of the event; e. Outcome of the event; and f. Identity of any individuals, subjects, or objects/entities associated with the event.” | VERIFIED |
| 42 | “It is written for US federal systems” | §1.1: “The controls can be implemented within any organization or system that processes, stores, or transmits information. The use of these controls is mandatory for federal information systems…” The abstract describes “a catalog of security and privacy controls for information systems and organizations”. | **NEEDS FIX.** Rev. 5 is explicitly written for any organization. It is *mandatory* only for federal systems. |

No claim was CANNOT VERIFY. All 18 cited sources loaded and contained the quoted text, except that the E.164 quote is in the PDF, not on the cited landing page.

---

## 2. Internal consistency and arithmetic

- **Completeness example:** 1,140 ÷ 1,200 = 0.95, so 95.0%. Correct.
- **False-positive example:** 6 ÷ 40 = 0.15, so 15%. Correct.
- **Distributor audit (illustrative):** 18,000 contacts; 1,100 candidate pairs, of which 300 share an exact email (300 ≤ 1,100, consistent); 2,400 with no owner; 6,000 untouched in two years. The figures are internally consistent and labeled as fictional. The priorities match the audit table: same email is High, an open deal with no owner is High, and staleness waits for a policy. OK.
- **Dimensions example:** Contact 1 is tagged “Consistency (and validity)” for a country value outside the agreed list. By the article’s own definition (validity is “in the range and format expected”), this is mainly a validity failure. This is minor and optional.
- **Email-match treatment differs in three places:**
  - The audit table says “Same email on two contacts” goes to a “Review queue, then merge”.
  - The confidence table says “Same normalized work email, plus same name” means “Block creation or merge within approved limits”.
  - The FAQ says automatic merges happen “Only for exact matches on a trusted identifier”.

  These read as contradictory unless a verified email counts as a trusted identifier. The FAQ needs aligning (required fix).

### Larkfield / Priya Shah walk-through

| Step | Follows from the article’s own tables? |
|---|---|
| 1. Entry: “UK”, email, company, phone asked | OK |
| 2. “UK” becomes GB, “Inc.” is stripped for matching, and the original is logged | OK. The field dictionary uses ISO 3166-1 two-letter codes, GB is the code for the UK, and the standardization paragraph says to keep the original in the log. |
| 3–5. Old “P. Shah” at harborview.example with a different email. The pair is classed as a “possible match”: “Same company domain and similar name, different email”. | **Inconsistent.** The article’s confidence table defines a possible match as “Same phone and similar name, different email”. “Similar name and same company name only” is classed as *weak similarity*: “Do not merge; may be two people at one company”. Same domain plus similar name is effectively the weak-similarity row. Fix: give the old record the same phone number Priya entered (the form asks for it in step 1). |
| 4. The contact is linked to the existing company by domain | OK. The company domain is a strong key for companies. |
| 6. The billing system overwrites the CRM billing email and the change is logged | OK. Matrix: “Billing wins; CRM change is reverted and logged”. |
| 7. Old record last verified 2023, and its job title “no longer matches the new form” | OK under the freshness table, which re-confirms job title every 12 months. However, step 1 never says the form collects a job title (optional fix: add job title to step 1). |
| 8. A reviewer confirms the duplicate | OK. This is the “Confirmed duplicate” tier. |
| 9. The record with deal history becomes primary | Broadly OK. The default is “external customer ID, an open deal or active customer status”, and the company is a paying customer. “Deal history” is not quite “open deal” (optional fix). |
| 9. The newer, verified email becomes main and the old one secondary | OK. Survivorship rule: “Most recently verified value; others kept as secondary emails”. The new email is verified by the form submission plus the rep’s confirmation. Caveat: in HubSpot, the *primary* record’s email stays primary. Because the primary here is the old record, a HubSpot merge would keep the old email as main, and a post-merge update would be needed. This is optional to mention. |
| 9. Owner stays the same | OK. Rule: owner of the record with the open deal or active customer status. |
| 9. Communication preference keeps the most restrictive value | OK |
| 9. “Both records are snapshotted first” | OK. This matches the snapshot guidance, though it is listed last in the step. |
| 10. One confirmed duplicate counted; the form is fixed after three cases | OK. The “three similar cases” trigger is illustrative. It differs from the dashboard’s “Rises three weeks running”, but it is not contradictory. |

---

## 3. Unsupported statistics, universal claims, tool claims, AI wording

- **Statistics:** none unsupported. All numbers are labeled illustrative. The article explicitly refuses to cite decay or benchmark figures. Good.
- **“Most CRMs and integration tools let you choose, field by field, which direction a sync runs and which app wins.”** This is an unsourced generalization. It is hedged by “Availability depends on the tools and plans you use”, but “Most” is still unsupported. Optional: “Many”.
- **“A lookup table does it perfectly”** (rules/AI table). Slight overclaim. Optional: “A lookup table handles it reliably”.
- **Key takeaway: “Only rules that run on every create, update, import and sync protect tomorrow’s.”** An absolute opinion. Acceptable as framing.
- **Tool behavior not documented:** no claim that a tool does something it does not. HubSpot’s API behavior is not asserted (see item 17). Salesforce merge behavior is correctly omitted.
- **Clickmasters offering claims:** these are about services, not specific integrations. The “HubSpot automation services page explains what each edition can do natively” claim checks out: `content/Platforms/hubspot-automation-service.ts` has a “What HubSpot Workflows Can Do on Each Edition” section. The “30-minute call” wording matches other posts. No specific vendor integration is claimed.
- **AI confidence:** handled correctly: “a model’s confidence is not proof of correctness” and “structured output … proves the format, not the facts”. No wording presents AI confidence as correctness.
- **Legal:** the GDPR and CCPA statements are accurate and framed as examples, followed by “take legal advice where you need it”. They do not read as legal advice. The CCPA sentence could add “covered business” (optional). “Communication preference: Follow the rules that apply to your consent records” is appropriately non-prescriptive.

## 4. Spelling and brand

- Rendered text uses US spelling throughout (normalized, standardization, behavior, center, anonymized, minimize). The one exception is **“(data minimisation)”** in the GDPR paragraph. It sits outside quotation marks, so it reads as the site’s own spelling. Either quote it as the GDPR’s term or use US spelling (required fix).
- UK spellings appear only in code comments, which are not rendered: “Centrepieces” (line 6) and “behaviour” (line 16).
- The brand is written “Clickmasters”, consistent with the other 38 blog titles.

---

## REQUIRED FIXES

1. HubSpot daily check (missing condition)
   - Current: `HubSpot says it calculates duplicates “as new contacts and companies are created” and also checks “once daily”.`
   - Proposed: `HubSpot says it calculates duplicates “as new contacts and companies are created” and also checks “once daily if no records are created on that specific day”.`

2. HubSpot merge rule (drops “in general”, which hides the exceptions)
   - Current: `HubSpot, for example, documents that “the primary record’s property values are prioritized”.`
   - Proposed: `HubSpot, for example, documents that “in general, the primary record’s property values are prioritized”, with exceptions such as empty values and lifecycle stage.`

3. NIST scope (Rev. 5 is written for any organization)
   - Current: `It is written for US federal systems, but it is a useful checklist for a CRM change log.`
   - Proposed: `It is mandatory only for US federal systems, but it is a useful checklist for a CRM change log.`

4. Larkfield match level contradicts the article’s own confidence table
   - Current (step 3): `created by a rep last year with a different email, “pshah@harborview.example”.`
   - Proposed: `created by a rep last year with a different email, “pshah@harborview.example”, and the same phone number.`
   - Current (step 5): `Same company domain and similar name, different email: a possible match.`
   - Proposed: `Same phone and similar name, different email: a possible match.`

5. Spelling in the GDPR paragraph
   - Current: `for its purpose (data minimisation).`
   - Proposed: `for its purpose (the “data minimisation” principle).`

6. FAQ conflicts with the confidence table on email matches
   - Current: `Only for exact matches on a trusted identifier, within limits you have tested.`
   - Proposed: `Only for exact matches on a trusted identifier, such as a customer ID or a verified email, within limits you have tested.`

## OPTIONAL FIXES

1. Salesforce methods: `for name fields` → `for the First Name field` (the Trailhead table shows them for First Name only).
2. E.164 link: the quote is in the Recommendation PDF, not on the cited landing page. Link the PDF (`https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-E.164-202602-I!!PDF-E&type=items`) or say “the Recommendation text says”.
3. Microsoft triggers: `says duplicates are checked when records are created or updated and during import.` → `says that, when these options are turned on, duplicates are checked when records are created or updated and during import.`
4. Microsoft subject: `It also ships default rules only for accounts and contacts` → `The apps also ship default rules only for accounts and contacts`.
5. HubSpot validation and API: `Integrations and API writes can also skip checks a person would see.` → `The page doesn’t say whether they apply to API writes, so test integrations too.`
6. RFC 5321, stronger and more exact wording: `RFC 5321 allows the part before the @ to be case sensitive` → `RFC 5321 says the part before the @ must be treated as case sensitive`.
7. Sync generalization: `Most CRMs and integration tools let you choose` → `Many CRMs and integration tools let you choose`.
8. Rules table: `A lookup table does it perfectly` → `A lookup table handles it reliably`.
9. CCPA scope: `the CCPA gives consumers the right to ask a business` → `the CCPA gives consumers the right to ask a covered business`.
10. Larkfield step 1: add the job title so that step 7 follows. `country “UK”.` → `job title “Operations Manager”, country “UK”.`
11. Larkfield step 9: `The existing record with the deal history becomes primary.` → `The existing record, linked to the open deal, becomes primary.` Optionally add: `In HubSpot, the primary record’s email stays main, so the email is updated after the merge.`
12. Dimensions example, Contact 1: `Consistency (and validity)` → `Validity (and consistency)`.
13. HubSpot merge ID: optionally note that accounts in HubSpot’s “Primary ID Preservation” beta keep the primary ID.
