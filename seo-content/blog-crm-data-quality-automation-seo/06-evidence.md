# 06 — Evidence: continuous CRM data quality automation

Date checked for every source: 2026-12-16.
Method: each page fetched directly (WebFetch). PDFs were downloaded through WebFetch and their text was extracted locally with pypdf, so PDF quotes are copied from the extracted text. HTML quotes come from WebFetch extraction, checked a second time with exact-string prompts where marked "(re-checked)".
web.archive.org could not be used: the fetch tool refuses that domain. Sources that returned 403, loaded only a JS shell, or could not be read are marked **NOT VERIFIED**. Do not state them as fact.

---

## 1. Salesforce (duplicate management, matching, merge, validation)

| Item | Status |
|---|---|
| https://help.salesforce.com/s/articleView?id=sf.data_quality.htm&language=en_US | **NOT VERIFIED.** Only a JS shell loads ("Loading", "Sorry to interrupt", "CSS Error"). No article text. |
| help.salesforce.com `sf.managing_duplicates_overview.htm`, `sf.merge_contacts_lex.htm` | **NOT VERIFIED.** Same JS shell / "We couldn't find the page you're looking for." |
| developer.salesforce.com API `merge()` call and Apex "Merging Records" | **NOT VERIFIED.** HTTP 403. |
| resources.docs.salesforce.com duplicate prevention PDF (v224) | **NOT VERIFIED.** TLS certificate error. Also an old release. |
| Salesforce validation rules (Help) | **NOT VERIFIED.** Help site unreadable. |

### Verified: Trailhead (official Salesforce learning site, vendor material)

**A. "Improve Data Quality in Salesforce"**
URL: https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_1
- Matching rule: "The matching criteria to identify duplicate records."
- "When Salesforce encounters duplicates, it engages matching rules and determines actions to take."
- Alert: "sales reps see an alert that they're about to create a duplicate."
- Block example: "block Erin from creating the record."
- The page also says a duplicate rule can put the potential duplicate in a report for a manager to review. That is a paraphrase from the fetch. It is not a quote.

**B. "Resolve and Prevent Duplicate Data in Salesforce"**
URL: https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2
- Standard matching rules exist to "return the best possible set of match candidates for business accounts, contacts, leads, and person accounts."
- "As the admin, you choose whether to block your sales teams from creating duplicate records."
- Matching methods listed by field (list, not prose): First Name: Exact, Initials, Jaro-Winkler Distance, Metaphone 3, Name Variant. Title: Acronym, Exact, Kullback-Leibler Distance. Mailing Street: Edit Distance, Exact.

**Not verified on a primary page (search snippets only, do not state as fact without a primary source):**
- That the standard contact and lead matching rules use exact or fuzzy methods on particular fields.
- The merge limit of three records at a time. API and Apex docs say this, but both returned 403.
- That related records move to the surviving master record, and that master field values (including nulls) win.
- That a Salesforce merge cannot be undone.
- The Allow/Block labels and the "Report" option wording on duplicate rules.

---

## 2. HubSpot

**A. "Review and manage duplicate records"**
URL: https://knowledge.hubspot.com/records/manage-duplicate-records
- "By default, HubSpot identifies potential duplicates by comparing record property values for the following properties:"
- Contacts: "First Name, Last Name, Email address, IP country, Phone number, Zip Code, and Company Name."
- Companies: "Company Domain Name, Company Name, Country/Region, Phone Number, and Industry."
- "HubSpot automatically calculates results as new contacts and companies are created." (re-checked)
- "It will also check once daily if no records are created on that specific day." (re-checked)
- "A Professional or Enterprise subscription is required to manage individual duplicates"
- "A Data Hub Professional or Enterprise subscription is required to bulk manage duplicates"
- "A Data Hub Professional or Enterprise subscription is required to create custom duplicate rules."
- "Super Admin permissions are required to use the duplicates manager tool."
- "Before merging in bulk, verify the records are duplicates"
- "Merged records cannot be reverted."
- "Rejected suggestions won't appear in the duplicates tool moving forward." A rejected record "could reappear in the duplicates tool" if one record of the pair is later merged into another record.
- "Roll back rejected duplicate pairs up to 14 days after the pair was rejected."
- Custom rules: "Create up to two rules per object and use up to nine properties for comparison."
- "a warning will appear if your rule matches more than 10% of all records in your account"
- The page has no sentence about AI, and none about records with the same email being deduplicated automatically. (re-checked)

**B. "Merge records"**
URL: https://knowledge.hubspot.com/records/merge-records
- "the primary record's property values are prioritized" (with exceptions such as Record ID and Create date. If the primary value is empty, the secondary value is used: fetch paraphrase.)
- "all associated records of both records included in the merge will appear on the new record." (re-checked)
- "all timeline activities of both records included in the merge will appear on the new record." (re-checked). Fetch paraphrase: activities may take up to 30 minutes to sync.
- "the secondary contact's email address will be added as a secondary email address." (re-checked)
- "a new unique Record ID is created for the resulting merged record." (re-checked). Fetch note: accounts in a "Primary ID Preservation" beta keep the primary ID. Original IDs are kept in the "Merged [record] IDs" property.
- "It's not possible to unmerge records." (re-checked)
- "you cannot merge records if they've been included in a combined total of 250+ merges." (re-checked)
- "Merge records or Super Admin permissions are required to merge records." (re-checked)

**C. "Set validation rules for a property"**
URL: https://knowledge.hubspot.com/properties/set-validation-rules-for-properties
- "A Professional or Enterprise subscription is required to validate using regex custom rules."
- "All validation rules apply when editing or importing data"
- "Not enforced: workflows, chatflows, submissions to meeting scheduling pages" (forms built in the legacy editor are also not covered: paraphrase)
- Rule types (paraphrase of a list): text (spaces, character limits, casing, unique values, regex), phone number (unique values, phone format validation, default country code), number (unique, min/max, decimals), date (past/future/range/weekdays).
- The page does not mention the API. Existing values are not reformatted retroactively (paraphrase).

---

## 3. Microsoft Dynamics 365 / Dataverse

**A. "Set up duplicate detection rules to keep your data clean"** (updated_at 2026-08-14)
URL: https://learn.microsoft.com/en-us/power-platform/admin/set-up-duplicate-detection-rules-keep-data-clean
- "Model-driven apps and customer engagement apps (such as Dynamics 365 Sales and Dynamics 365 Customer Service) include default, duplicate detection rules for accounts and contacts, but not for other types of records."
- "When you publish a duplicate detection rule, a matchcode is created for every record in the matching record type for that rule."
- "You can publish only five rules for the same base record type (Account, for example) at a time."
- "We recommend that you set the duplicate detection criteria on a field that has unique values, for example, **Email**."
- "If you don't want the rule to consider blank fields (null values) as equal while identifying duplicates, select the **Ignore Blank Values** check box."

**B. "Turn duplicate detection rules on or off for the whole organization"** (updated_at 2026-08-14)
URL: https://learn.microsoft.com/en-us/power-platform/admin/turn-duplicate-detection-rules-off-whole-organization
- "**When a record is created or updated** The system checks for duplicates when a user enters or updates records."
- "Duplicates aren't detected when a user merges two records, activates or deactivates a record, or saves a completed activity."
- "**During data import** When you use the Import Data wizard to bring in contacts, leads, accounts, or other types of data, the wizard detects any duplicate records as long as you enable duplicate detection in the wizard."
- "If your system contains a large number of records, checking for duplicates can impact performance."
- Third trigger: going from offline to online in Dynamics 365 for Outlook.

**C. "Work with alternate keys (Microsoft Dataverse)"** (updated_at 2026-04-01)
URL: https://learn.microsoft.com/en-us/power-apps/developer/data-platform/define-alternate-keys-entity
- "Alternate keys in Microsoft Dataverse let you uniquely identify table rows by using business columns instead of only a GUID primary key."
- "By using alternate keys, you can define a column in a Dataverse table to correspond to a unique identifier (or unique combination of columns) used by the external data store."
- "Alternate keys use database indexes to enforce uniqueness and optimize lookup performance."
- "A table in a Dataverse instance can have up to ten alternate key table definitions."

**D. "Define alternate keys using Power Apps"** (updated_at 2025-05-15)
URL: https://learn.microsoft.com/en-us/power-apps/maker/data-platform/define-alternate-keys-portal
- "*Alternate keys* provide an efficient and accurate way of integrating data with external systems."
- "The alternate key isn't immediately available for use. A system job is initiated when you save the table to create database indexes to support the alternate key."

---

## 4. Oracle, "The Complete Guide to CRM Data Strategy" (vendor white paper)

- https://www.oracle.com/br/a/ocom/docs/applications/customer-experience/guide-to-crm-data-strategy-wp.pdf: **NOT VERIFIED.** HTTP 403.
- https://www.oracle.com/a/ocom/docs/applications/customer-experience/guide-to-crm-data-strategy-wp.pdf: **NOT VERIFIED.** HTTP 403.
- Archive copy: not attempted, because the tool blocks web.archive.org.
- Search snippets suggest a "June 2019" update date and a section on data decay. A related Oracle PDF claims "10-25% of contact records include critical data errors". **None of this is verified. Do not quote or cite it.** If it is used later, open it in a browser first. It is vendor material from about 2019.

---

## 5. Data quality dimensions (non-vendor): UK Government Data Quality Framework

URL: https://www.gov.uk/government/publications/the-government-data-quality-framework/the-government-data-quality-framework
Title: "The Government Data Quality Framework - GOV.UK". "Published 3 December 2020". Publisher: Government Data Quality Hub / UK government.
- "Accuracy describes the degree to which data matches reality." (re-checked)
- "Completeness describes the degree to which records are present." (re-checked)
- "Uniqueness describes the degree to which there is no duplication in records." (re-checked)
- "Consistency describes the degree to which values in a data set do not contradict other values representing the same entity."
- "Timeliness describes the degree to which the data is an accurate reflection of the period that they represent, and that the data and its values are up to date."
- "Data is timely if the time lag between collection and availability is appropriate for the intended use."
- "Validity describes the degree to which the data is in the range and format expected."
- "At a high-level, data quality can be thought of as 'fitness for purpose'" "– is this data set good enough for what I want to use it for?"
- "While there is no such thing as 'perfect quality' data, we must strive for a culture of continuous improvement." (re-checked)
- "Where quality problems have been identified, the symptoms are often treated instead of the cause" (re-checked, start of a longer sentence)
- "use root cause analysis to solve data quality issues at source, rather than apply temporary fixes" (re-checked)
- "Any data that is subject to change should be regularly monitored for its data quality" (re-checked, start of a longer sentence)
- DAMA: the first fetch summary said the dimensions are DAMA UK's. The attribution sentence was not captured verbatim. Write "the UK Government Data Quality Framework lists six dimensions" and do not name DAMA as the source unless that is re-checked. DAMA's own site was not fetched.

---

## 6. Record linkage: Fellegi–Sunter, clerical review, false matches

**U.S. Census Bureau Research Report Series (Statistics #2018-05)**, William E. Winkler, "Cleaning and Using Administrative Lists: Enhanced Practices and Computational Algorithms for Record Linkage and Modeling/Editing/Imputation". "Report Issued: April 3, 2018". The report includes a disclaimer that the views are the author's and not necessarily the Census Bureau's.
URL: https://www.census.gov/content/dam/Census/library/working-papers/2018/adrm/rrs2018-05.pdf
- "The decision rule is given by: If R > Tµ, then designate pair as a match. If Tλ ≤ R ≤ Tµ, then designate pair as a possible match and hold for clerical review. If R < Tλ, then designate pair as a nonmatch."
- "The cutoff thresholds Tµ and Tλ are determined by a priori error bounds on false matches and false nonmatches."
- "The region Tλ ≤ R ≤ Tµ is referred to as the no-decision region or clerical review region."
- "If no resources are available for clerical review, then the cutoffs Tµ and Tλ can be chosen equal (Herzog et al. 2007)."
- "Fellegi and Sunter (1969, Theorem 1) proved the optimality of the classification rule given by (2)."
- "a less frequently occurring name like "Zabrinsky" more distinguishing power than a more frequently occurring name like "Smith""
- "Very few matching projects estimate these rates although valid estimates are crucial to understanding the usefulness of any files obtained via the record linkage procedures"
- ONS / ADR UK linkage guidance: not fetched (not needed).

---

## 7. Formats and standards

**ITU-T E.164 (02/2026), "The international public telecommunication numbering plan"**
Landing page: https://www.itu.int/rec/T-REC-E.164/en (confirms 02/2026 is the in-force edition). The landing page itself has no digit limit.
PDF: https://www.itu.int/rec/dologin_pub.asp?lang=e&id=T-REC-E.164-202602-I!!PDF-E&type=items
- "A.3.1.1 International E.164 numbers for Geographic Areas have a maximum length of 15 digits."
- "A.3.1.2 The maximum length of national (significant) numbers is 15 digits minus the length of the country code."
- "The maximum length of international E.164 numbers used by Networks is fifteen (15) digits."

**RFC 5321 (SMTP)**
URL: https://www.rfc-editor.org/rfc/rfc5321.html
- §2.4: "The local-part of a mailbox MUST BE treated as case sensitive."
- §2.3.11: "the local-part MUST be interpreted and assigned semantics only by the host specified in the domain part of the address."
- §4.5.3.1.1: "The maximum total length of a user name or other local-part is 64 octets."
- §4.5.3.1.2: "The maximum total length of a domain name or number is 255 octets."
- §7.3: "individual sites may want to disable either or both of VRFY or EXPN for security reasons"
- §7.3: "If a site disables these commands for security reasons, the SMTP server MUST return a 252 response,"
- Takeaways the article can draw (inference, not a quote): (1) do not lowercase the local part as a dedupe rule and claim it is standards-safe, because the RFC says it is case sensitive even though many providers ignore case; (2) a correctly formatted address does not prove the mailbox exists, and SMTP lets servers refuse to verify.
- RFC 5322: not fetched. Not needed for the claims above.

**ISO 3166-1 country codes**
- https://www.iso.org/iso-3166-country-codes.html and https://www.iso.org/standard/72482.html: **NOT VERIFIED.** HTTP 403. Write "ISO 3166-1 alpha-2 codes (for example US, GB, DE)" only as general reference with no further claims, or recheck in a browser.

---

## 8. Idempotency

**Stripe, "Idempotent requests"**
URL: https://docs.stripe.com/api/idempotent_requests
- "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
- "if a connection error occurs, you can safely repeat the request without risk of creating a second object or performing the update twice."
- "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request."
- "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."
- "For API v1, Stripe automatically removes keys after they're at least 24 hours old."

**AWS Builders' Library, "Making retries safe with idempotent APIs"** (Malcolm Featonby, Principal Engineer, AWS)
URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects."
- AWS prefers to "incorporate a unique caller-provided client request identifier into our API contract."
- "Simply retrying the request could result in multiple workloads."

---

## 9. Privacy

**GDPR (EU) 2016/679, Article 5** via gdpr-info.eu (an unofficial consolidation of the text)
URL: https://gdpr-info.eu/art-5-gdpr/
- 5(1)(c): "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed ('data minimisation');"
- 5(1)(d): "accurate and, where necessary, kept up to date; every reasonable step must be taken to ensure that personal data that are inaccurate, having regard to the purposes for which they are processed, are erased or rectified without delay ('accuracy');"
- 5(2): "The controller shall be responsible for, and be able to demonstrate compliance with, paragraph 1"

**UK GDPR Article 5** on legislation.gov.uk (official UK source)
URL: https://www.legislation.gov.uk/eur/2016/679/article/5
- Same 5(1)(d) wording: "accurate and, where necessary, kept up to date;" … "are erased or rectified without delay ('accuracy');"

**GDPR Article 16**
URL: https://gdpr-info.eu/art-16-gdpr/
- "The data subject shall have the right to obtain from the controller without undue delay the rectification of inaccurate personal data concerning him or her. Taking into account the purposes of the processing, the data subject shall have the right to have incomplete personal data completed, including by means of providing a supplementary statement."

**EUR-Lex** (https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng): page came back empty to the tool. NOT VERIFIED as a fetch, but the text is the same as the gdpr-info.eu and legislation.gov.uk text above.

**UK ICO, accuracy principle guidance**
https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/accuracy/: **NOT VERIFIED.** HTTP 403 on this page and on ICO PDFs. Search snippets suggest guidance such as "the more important it is that the personal data is accurate, the greater the effort you should put into ensuring its accuracy", but it was not opened. Do not quote it.

**California, CCPA Civil Code §1798.106** via the California Privacy Protection Agency's PDF of the Act (PDF metadata author "California Privacy Protection Agency", created 2024-07-30)
URL: https://cppa.ca.gov/regulations/pdf/cppa_act.pdf (leginfo.legislature.ca.gov returned 403)
- "(a) A consumer shall have the right to request a business that maintains inaccurate personal information about the consumer to correct that inaccurate personal information, taking into account the nature of the personal information and the purposes of the processing of the personal information."
- "(c) A business that receives a verifiable consumer request to correct inaccurate personal information shall use commercially reasonable efforts to correct the inaccurate personal information as directed by the consumer, pursuant to Section 1798.130 and regulations adopted pursuant to paragraph (7) of subdivision (a) of Section 1798.185."

FTC: not fetched.

---

## 10. Audit logging: NIST SP 800-53 Rev. 5

URL: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (Revision 5, September 2020, Joint Task Force; landing page https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final says updated December 10, 2020)
- AU-3 CONTENT OF AUDIT RECORDS: "Ensure that audit records contain information that establishes the following: a. What type of event occurred; b. When the event occurred; c. Where the event occurred; d. Source of the event; e. Outcome of the event; and f. Identity of any individuals, subjects, or objects/entities associated with the event."
- NIST writes this for federal information systems. The article can use it as a checklist model for a CRM change log, not as a requirement that applies to CRMs.

---

## Claims we can safely make

1. Data quality has distinct dimensions, including uniqueness, validity, timeliness and consistency. Source: UK Government Data Quality Framework. Quotes: "Uniqueness describes the degree to which there is no duplication in records." and "Validity describes the degree to which the data is in the range and format expected."
2. Data that changes needs ongoing checks, not a one-off cleanup. Source: same framework. Quote: "Any data that is subject to change should be regularly monitored for its data quality"
3. Fix causes at source, not symptoms. Source: same framework. Quote: "use root cause analysis to solve data quality issues at source, rather than apply temporary fixes"
4. HubSpot checks for duplicates as records are created, and daily, using set default properties. Source: HubSpot "Review and manage duplicate records". Quotes: "HubSpot automatically calculates results as new contacts and companies are created." and "It will also check once daily if no records are created on that specific day."
5. HubSpot custom duplicate rules need Data Hub Professional or Enterprise: up to 2 rules per object and 9 properties. Source: same page. Quotes: "A Data Hub Professional or Enterprise subscription is required to create custom duplicate rules." and "Create up to two rules per object and use up to nine properties for comparison."
6. HubSpot merges cannot be undone and produce a new Record ID. Source: HubSpot "Merge records". Quotes: "It's not possible to unmerge records." and "a new unique Record ID is created for the resulting merged record."
7. In HubSpot, the primary record's values win, and associations and activities carry over. Source: HubSpot "Merge records". Quotes: "the primary record's property values are prioritized" and "all associated records of both records included in the merge will appear on the new record."
8. HubSpot validation rules apply to edits and imports but not to workflows. Source: HubSpot "Set validation rules for a property". Quotes: "All validation rules apply when editing or importing data" and "Not enforced: workflows, chatflows, submissions to meeting scheduling pages"
9. Dynamics 365 / Dataverse detects duplicates on create or update and during import, but not on merge. Source: Microsoft Learn. Quotes: "The system checks for duplicates when a user enters or updates records." and "Duplicates aren't detected when a user merges two records".
10. Dataverse ships default duplicate rules only for accounts and contacts, with a limit of 5 published rules per base record type. Source: Microsoft Learn. Quotes as in section 3A.
11. Alternate keys let a CRM recognise an external system's ID and enforce uniqueness. Source: Microsoft Learn (Dataverse). Quote: "Alternate keys use database indexes to enforce uniqueness and optimize lookup performance."
12. Salesforce separates matching rules (what counts as a match) from duplicate rules (alert or block). Source: Trailhead. Quotes: "When Salesforce encounters duplicates, it engages matching rules and determines actions to take." and "As the admin, you choose whether to block your sales teams from creating duplicate records."
13. Salesforce matching supports fuzzy methods such as Jaro-Winkler Distance and Metaphone 3 alongside Exact. Source: Trailhead unit 2 (methods list).
14. Good match logic has three outcomes (match, possible match for human review, non-match), and its thresholds trade false matches against missed matches. Source: U.S. Census Bureau RRS2018-05 (Winkler) on Fellegi–Sunter. Quotes: "designate pair as a possible match and hold for clerical review" and "determined by a priori error bounds on false matches and false nonmatches."
15. Rare values carry more matching weight than common ones. Source: same report. Quote: "a less frequently occurring name like "Zabrinsky" more distinguishing power than a more frequently occurring name like "Smith""
16. International phone numbers are at most 15 digits. Source: ITU-T E.164 (02/2026). Quote: "International E.164 numbers for Geographic Areas have a maximum length of 15 digits."
17. Email local parts can be up to 64 octets and are technically case sensitive. A valid-looking address is not proof that the mailbox exists. Source: RFC 5321 §2.4, §4.5.3.1.1 and §7.3. Quotes as in section 7.
18. Retried writes should carry an idempotency key, so that a retry does not create a second record. Sources: Stripe and AWS Builders' Library. Quotes: "without risk of creating a second object or performing the update twice" and "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects."
19. Do not use an email address as the idempotency key. Source: Stripe. Quote: "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."
20. GDPR requires personal data to be accurate, kept up to date where necessary, and limited to what is needed. Source: GDPR Art. 5(1)(c) and (d). Quotes in section 9.
21. People have a right to have inaccurate data rectified (GDPR) or corrected (CCPA). Sources: GDPR Art. 16 and Cal. Civ. Code §1798.106(a) and (c). Quotes in section 9.
22. A change log should record what happened, when, where, the source, the outcome, and who or what was involved. Source: NIST SP 800-53 Rev. 5, AU-3. Present it as a model, not a CRM legal requirement.

## Do not claim

- Any data decay rate, for example "B2B data decays X% per year" or "contacts go stale every N months". No primary source was verified.
- Cost-of-bad-data figures (Gartner "$12.9M", IBM "$3.1 trillion", the "1-10-100 rule"). None were verified.
- Oracle figures, for example "10-25% of contact records include critical data errors". Unverified, vendor material, about 2019.
- Anything from the Oracle "Complete Guide to CRM Data Strategy" PDF. It returned 403 and could not be opened.
- The Salesforce merge limit (three records), what Salesforce merge does to related records and field values, whether a Salesforce merge can be undone, the field lists of the standard Salesforce contact and lead matching rules, Salesforce validation rule behaviour, and the exact Allow/Block/Report wording. Salesforce Help and developer docs were unreadable (JS shell or 403). Recheck in a browser, or phrase these as "check your org's settings".
- ICO accuracy guidance wording. HTTP 403.
- ISO 3166 details beyond the plain name of the standard. HTTP 403.
- That HubSpot uses AI or machine learning for duplicates. The page has no such statement.
- That HubSpot validation rules apply to API writes. The page does not mention the API.
- That NIST AU-3 or GDPR require a specific CRM audit log format.
- That any tool "guarantees" zero duplicates, or any accuracy percentage for fuzzy matching.
- That DAMA is the source of the six dimensions. The attribution was not captured verbatim. Cite the UK Government framework instead.
