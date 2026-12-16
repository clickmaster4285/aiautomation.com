# 06 - Evidence: B2B lead routing automation

Date checked for every source below: **2026-12-16**.
Method: each page was opened with a fetch tool. Quotes are verbatim from the fetched text unless they are marked as extracted from a summary (see the HubSpot note). Anything not opened or not readable is marked **NOT VERIFIED**. Nothing here is carried over from memory or from third-party blogs.

---

## 1. Salesforce lead assignment rules

### 1a. help.salesforce.com: lead assignment rule articles. NOT VERIFIED (body not readable)
- Tried `https://help.salesforce.com/s/articleView?id=sales.customize_leadrules.htm&type=5`: the page returned only the JS shell ("Sorry to interrupt" plus a CSS error).
- Tried `...id=sales.customize_leadrules.htm&language=en_US&type=5`: the page title came back as **"Guidelines for Assignment Rules | Salesforce Help"**, but the body was not in the fetched text (navigation only, read to the end of the page).
- Tried `...id=platform.creating_assignment_rules.htm&language=en_US&type=5` and `...id=sf.creating_assignment_rules.htm...`: the title came back as **"Set Up Assignment Rules"**, but again with no body text.
- developer.salesforce.com (AssignmentRule object, AssignmentRuleHeader, Metadata API AssignmentRule) returned **HTTP 403** to the fetcher.
- **Result:** the following points have no primary-source quote and stay NOT VERIFIED: the *default lead owner* fallback, the *"Assign using active assignment rule"* checkbox on lead edit, behaviour on web-to-lead, import and API (AssignmentRuleHeader / useDefaultRule), limits on rule entries or criteria, and Omni-Channel capacity for leads.

### 1b. Salesforce Help: "Reassign Leads from a Queue". VERIFIED
- URL: https://help.salesforce.com/s/articleView?id=sales.leads_assign.htm&language=en_US&type=5
- Title: "Reassign Leads from a Queue | Salesforce Help"
- Quotes:
  - "Accepting leads from a queue is an easy way to reassign leads to yourself."
  - "To reassign a single lead from a queue, go to the record detail page and change the record owner."
  - "If you don't see a lead queue, ask your admin to add you as queue member."

### 1c. Trailhead (Salesforce official training): assignment rule evaluation, shown for CASES. VERIFIED (case context)
- URL: https://trailhead.salesforce.com/content/learn/modules/service_lex/service_lex_case_manage
- Title (from search listing): "Automate Case Management for Faster Service Outcomes" (Trailhead, Service Cloud module)
- Quotes:
  - "Typically, you'd create one assignment rule with many different entries, which are processed in chronological order."
  - "When a case matches an entry, it's assigned without proceeding to other entries."
  - "When you activate an assignment rule, it disables any other assignment rules in your organization"
  - Incoming cases can be assigned "to one person, groups of people, or even queues."
- Caveat: this unit is about **case** assignment rules. It says nothing about leads. Use it only for the general mechanics (ordered entries, first match, one active rule) and say that it describes Salesforce assignment rules in general, shown with cases. Do not present it as the lead-specific help article.

### 1d. Trailhead project: case queues and assignment rule. VERIFIED (case context)
- URL: https://trailhead.salesforce.com/content/learn/projects/set-up-case-escalation-entitlements/create-case-queues-assignment-rule
- Quotes:
  - "Select the Active checkbox to make this the active case assignment rule."
  - Test table row: "Assign using active assignment rules | Select (if not already selected)"
  - Queue members: "Click User: (Your Name) in the Available Members list"
- Note: the checkbox appears here on a **case** edit test. Its behaviour on lead edit, web-to-lead, import and API is NOT VERIFIED.

---

## 2. HubSpot: Rotate record to owner

- URL: https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows
- Title: "Assign and rotate record owners using workflows"
- Page shows last updated: December 9, 2026
- Tried `https://knowledge.hubspot.com/workflows/rotate-records-to-owners-in-workflows`: 404 (old URL).
- Quote-fidelity note: the fetch tool returned extracts, not raw HTML. Items in quotation marks below came back as quoted strings. Items marked (extract) are the tool's close rendering. Re-check the exact wording on the live page before quoting it in the article.
- Quotes:
  - Default behaviour: "records will be assigned to users equally within a selected team or between specified users."
  - "Round Robin: assign records in a rotating, sequential order."
  - Random: "assign records randomly to eligible users in the assignment pool."
  - "Load Balanced: automatically evaluate and assign the record to the user with the least amount of open, assigned tickets."
  - (extract) The Round Robin, Random and Load Balanced options apply to leads, deals and tickets. The default even distribution does not apply to lead- or ticket-based workflows.
  - "HubSpot will only allow one object to be rotated at a time to ensure fairness in distribution."
  - "The assignment counts for that action will reset and the random assignments will start again." (this happens when owners are added or removed after the workflow is turned on)
  - "If there is no eligible user to rotate to, or if no team is selected for team-based assignment, no owner will be assigned."
  - "If there's no contact owner or if the assignment fails, the fallback option will be used."
  - "It is strongly recommended to add a user for the fallback option"
  - Overwrite: "Overwrite if [object] has an existing owner" (general records). For leads the option reads "Overwrite any existing [object] owner". Also: "choose whether to overwrite existing user property values."
  - Availability: setting "Assign to available users only"; "users that are set to Away will not be assigned tickets" (extract: this applies to leads and tickets; if every user in the pool is Away, the owner is left unassigned).
  - Seats: "When assigning users with this action, users must have paid sales or service seats."
  - Plans: "A Sales Hub Professional or Enterprise subscription is required to assign and rotate leads or deals using workflows." and "A Service Hub Professional or Enterprise subscription is required to assign and rotate tickets using workflows."
  - Leads: "When assigning leads using this action, you'll need to turn off the Sync lead owner with contact or company owner setting."
- NOT VERIFIED: HubSpot working hours or meeting availability used in rotation (beyond the Away setting), and any HubSpot SLA timer feature for leads.

---

## 3. Microsoft Dynamics 365 Sales: work assignment. VERIFIED

### 3a. Create and activate assignment rules
- URL: https://learn.microsoft.com/en-us/dynamics365/sales/create-and-activate-assignment-rule (canonical: .../wa-create-and-activate-assignment-rule). Page updated 2026-09-11.
- Quotes:
  - "When a lead, opportunity, or seller insight record is created, assignment rules are applied in the order they're listed, starting from the top. If a record meets the conditions of a rule, that rule is applied and no other rule is considered."
  - "A rule considers only the records that are created or updated after activation."
  - "Round robin: The rule distributes the records evenly in turn to sellers who are qualified to receive them based on the conditions of the assignment rule."
  - "Load balancing: The rule distributes leads to sellers based on their workload, so that all sellers are equally busy."
  - "If sellers don't set their work availability, the rule considers them always available."
  - "If no seller is available within that time, the record is left unassigned and marked overdue."
  - "If no seller is available to take the record within that time, the record is marked overdue."
  - "Specific queue: Assign records to a specific queue that you select. Any member in the queue can pick up the record."
  - "Available capacity = Maximum capacity - Consumed capacity"
  - "There might be a delay between when a record meets the conditions of the assignment rule and when it gets assigned to a seller."
  - "Segments and assignment rules are part of the work assignment feature." (licence-dependent: "You don't have the necessary license to use this feature.")

### 3b. Understand record distribution in assignment rules
- URL: https://learn.microsoft.com/en-us/dynamics365/sales/understand-lead-distributions-assignment-rules (updated 2026-09-11)
- Quotes:
  - "In round robin distribution, the primary consideration is when sellers were last assigned a record."
  - "In load balancing distribution, the primary consideration is their capacity, or how many active records they're working on."
  - "It gives the record to the seller who's waited the longest for a new lead, opportunity, or insight, including records that were assigned manually or by an add-in."
  - "The order of round robin distribution is stored at the organization level, not at the rule level."
  - "This option distributes records only to sellers who have the capacity to work on them. If no one does, the records are left unassigned."
  - "Assign if a seller is available within N hours, where N is a whole number from 1 to 120."
  - Worked example: a Friday-evening web lead with a 48-hour limit "is left unassigned. If the time limit had been 60 hours, the lead would have been assigned to the first seller who was available on Monday morning."

---

## 4. Zoho CRM assignment rules. NOT VERIFIED
Optional. Not opened. Make no Zoho claims.

---

## 5. Lead response time research

### 5a. HBR, "The Short Life of Online Sales Leads" (2011)
- URL: https://hbr.org/2011/03/the-short-life-of-online-sales-leads. Only the paywall teaser was readable.
- Authors: James B. Oldroyd, Kristina McElheran, David Elkington. HBR, March 2011.
- Verbatim teaser: "Are you confident that your company is effectively handling potential customers' online queries? Think hard." / "Our research shows that most companies are not responding nearly fast enough."
- Citation confirmed at https://scholarsarchive.byu.edu/facpub/9711: Harvard Business Review, Vol. 89, Edition 3, p. 28, 2011. Author affiliations: BYU, Harvard Business School, Inside Sales.
- **NOT VERIFIED:** sample size, the share of firms responding within an hour, the average response time ("42 hours"), and the "nearly 7 times as likely to qualify" finding. All of these come only from secondary sources. The article body was not read. Do not use these figures.

### 5b. InsideSales.com / MIT "Lead Response Management Study" (the 21x claim)
- URL (a 2008 printout of leadresponsemanagement.com/mit_study.html, hosted by a third party): https://www.mortech.com/hs-fs/hub/25649/file-13535879-pdf/docs/mit_study.pdf. The original http://www.leadresponsemanagement.org/images/lrm_study.pdf returned 404.
- Quotes:
  - "Originally presented by: Dave Elkington CEO InsideSales.com / James Oldroyd, PhD Professor Sloan School of Management, MIT / MarketingSherpa's Business-to-Business Demand Generation 4th Annual Summit 2007 / October 16th, 2007"
  - "We examined 3 years of data across six companies that generate and response to web leads, from over fifteen thousand leads and over one hundred thousand call attempts."
  - "This study did not address close ratios."
  - "Each company involved in the study had their own way to indicate a qualified lead."
  - "The odds of contacting a lead in 5 minutes versus 30 minutes drop by 100 times!"
  - "The odds of qualifying a lead in 5 minutes versus 30 minutes drop 21 times."
  - "(c) 2007 All rights reserved, Dr. James Oldroyd and InsideSales.com, Inc."
- Assessment: a primary source exists, but it is a **vendor conference presentation summary**. It is not peer reviewed, it covers only six companies, it measures phone calls to web leads, each company defined "qualified" in its own way, and it says nothing about closes or revenue. The data came from the vendor's own system. **Recommendation: do not use the 21x or 100x figures.** If the article mentions them at all, give these caveats and attribute them to InsideSales.com/MIT 2007, not to HBR.

---

## 6. Idempotency and duplicate prevention. VERIFIED

### AWS Builders' Library
- URL: https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/
- Title: "Making retries safe with idempotent APIs"
- Quotes:
  - "An idempotent operation is one where a request can be retransmitted or retried with no additional side effects"
  - "Simply retrying the request could result in multiple workloads, which could have dire consequences"
  - "In the Amazon EC2 API the unique client request identifier is called the ClientToken"

### Stripe API reference
- URL: https://docs.stripe.com/api/idempotent_requests
- Title: "Idempotent requests"
- Quotes:
  - "The API supports idempotency for safely retrying requests without accidentally performing the same operation twice."
  - "A client generates an idempotency key, which is a unique key that the server uses to recognize subsequent retries of the same request."
  - "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys."
  - "For API v1, Stripe automatically removes keys after they're at least 24 hours old."

---

## 7. Consent and contact rules

### FTC: CAN-SPAM Act compliance guide. VERIFIED
- URL: https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- Quotes:
  - "The law makes no exception for business-to-business email."
  - "You must honor a recipient's opt-out request within 10 business days."
  - "Each separate email in violation of the CAN-SPAM Act is subject to penalties of up to $53,088" (the amount is adjusted for inflation; re-check before publishing)

### TCPA (FCC rule 47 CFR 64.1200). PARTLY VERIFIED
- FCC pages (https://www.fcc.gov/general/telemarketing-and-robocalls, https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts) returned **403**. eCFR redirected to a bot-check page.
- Read instead: GovInfo CFR 2023 edition, https://www.govinfo.gov/content/pkg/CFR-2023-title47-vol3/xml/CFR-2023-title47-vol3-sec64-1200.xml. This is an **annual edition** and may not reflect later amendments.
- Quotes:
  - (a)(1): "initiate any telephone call" "(other than a call made for emergency purposes or is made with the prior express consent of the called party)" "using an automatic telephone dialing system or an artificial or prerecorded voice;"
  - (a)(1)(iii): "any telephone number assigned to a paging service, cellular telephone service, specialized mobile radio service, or other radio common carrier service"
  - (a)(2): "Initiate, or cause to be initiated, any telephone call that includes or introduces an advertisement" ... "constitutes telemarketing, using an automatic telephone dialing system or an artificial or prerecorded voice" ... "other than a call made with the prior express written consent of the called party"
- NOT VERIFIED: the current FCC wording on texts, and any rule changes after the 2023 CFR edition.

### GDPR Article 5. VERIFIED
- URL: https://gdpr-info.eu/art-5-gdpr/ (an unofficial consolidated text; the official text is on EUR-Lex)
- Quotes:
  - Art. 5(1)(c): "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed" ('data minimisation')
  - Art. 5(2): "The controller shall be responsible for, and be able to demonstrate compliance with, paragraph 1"

---

## 8. Audit logging: NIST SP 800-53 Rev. 5 AU-3. VERIFIED (via mirror)
- The NIST CPRT page (https://csrc.nist.gov/projects/cprt/catalog#/...) rendered only its JS landing page.
- Read instead: https://csf.tools/reference/nist-sp-800-53/r5/au/au-3/ (a third-party mirror of the NIST catalog). Re-check against the NIST PDF if the article needs an official link.
- Quotes: "Ensure that audit records contain information that establishes the following:" "What type of event occurred;" "When the event occurred;" "Where the event occurred;" "Source of the event;" "Outcome of the event; and" "Identity of any individuals, subjects, or objects/entities associated with the event."
- Scope (our framing, not a quote): SP 800-53 is mandatory for US federal information systems. Other organizations can use it voluntarily as a reference model. Frame AU-3 as "a useful checklist", not as a requirement for a private B2B company.

---

## 9. Fairness and workload (non-vendor). PARTLY VERIFIED
- Zoltners, A. A. & Sinha, P. (1983). "Sales Territory Alignment: A Review and Model". *Management Science* 29(11): 1237-1256. DOI 10.1287/mnsc.29.11.1237. Verified via https://ideas.repec.org/a/inm/ormnsc/v29y1983i11p1237-1256.html.
  - Quote: "The sales territory alignment problem may be viewed as the problem of grouping small geographic sales coverage units"
- Kellogg Insight, "Writing the Books on Sales Forces" (Sep 1, 2010), https://insight.kellogg.northwestern.edu/article/writing_the_books_on_sales_forces
  - Quote: "My colleagues and I developed analytic approaches for several different sales force issues – territory alignment, sales force effort allocation, sizing a sales force"
- NOT VERIFIED (page 404 or not opened): Zoltners & Lorimer 2000 (JPSSM), "Sales Territory Alignment: An Overlooked Productivity Tool", including the "2%–7% sales improvement" and "millions of dollars lost to imbalance" figures. Do not use them.
- No credible non-vendor source was found that quantifies inbound-lead workload balancing specifically.

---

## Claims we can safely make

| Claim | Source | Quote |
|---|---|---|
| Rule order matters: rules or entries are checked top-down, and the first match wins | Dynamics 365 Learn (3a); Trailhead (1c, case rules) | "applied in the order they're listed, starting from the top. If a record meets the conditions of a rule, that rule is applied and no other rule is considered." / "When a case matches an entry, it's assigned without proceeding to other entries." |
| In Salesforce only one assignment rule (per object) is active at a time | Trailhead (1c) | "When you activate an assignment rule, it disables any other assignment rules in your organization" |
| Records can go to a queue that any member can pick up | Dynamics (3a); Salesforce Help (1b) | "Any member in the queue can pick up the record." / "Accepting leads from a queue is an easy way to reassign leads to yourself." |
| Round robin means "who waited longest"; load balancing means "who has the most capacity" | Dynamics (3b) | "In round robin distribution, the primary consideration is when sellers were last assigned a record." |
| Capacity can be expressed as max minus open records | Dynamics (3a) | "Available capacity = Maximum capacity - Consumed capacity" |
| Availability-aware routing can leave a lead unassigned, so you need a fallback | Dynamics (3a, 3b); HubSpot (2) | "the record is left unassigned and marked overdue" / "It is strongly recommended to add a user for the fallback option" |
| HubSpot rotation supports round robin, random, and load balanced (leads, deals, tickets), an overwrite option, and skipping Away users | HubSpot (2) | "Round Robin: assign records in a rotating, sequential order." |
| HubSpot rotation via workflows needs Sales Hub Pro or Enterprise for leads or deals, and paid seats | HubSpot (2) | "A Sales Hub Professional or Enterprise subscription is required to assign and rotate leads or deals using workflows." |
| Changing the HubSpot rotation pool resets the counts | HubSpot (2) | "The assignment counts for that action will reset" |
| Platform routing may not be instant | Dynamics (3a) | "There might be a delay between when a record meets the conditions of the assignment rule and when it gets assigned" |
| Retries can create duplicates, and idempotency keys prevent them | AWS, Stripe (6) | "retried with no additional side effects" / "without accidentally performing the same operation twice" |
| Don't use email addresses as idempotency keys | Stripe (6) | "Avoid using sensitive data (for example, email addresses or personal identifiers) as idempotency keys." |
| CAN-SPAM applies to B2B email, and opt-outs must be honoured within 10 business days | FTC (7) | "The law makes no exception for business-to-business email." |
| Autodialled or prerecorded calls need prior express consent; telemarketing ones need prior express written consent (US) | 47 CFR 64.1200 (7, 2023 ed.) | "other than a call made with the prior express written consent of the called party" |
| Route on the minimum data needed (GDPR) | GDPR Art. 5(1)(c) | "limited to what is necessary" |
| What a routing audit record should hold (what, when, where, source, outcome, who) | NIST AU-3 (8) | "What type of event occurred; When the event occurred; ..." |
| Territory alignment is an established, studied problem | Zoltners & Sinha 1983 (9) | "The sales territory alignment problem may be viewed as the problem of grouping small geographic sales coverage units" |

## Do not claim

- Any response-time multiplier ("21x", "100x", "7x", "10x in the first hour", "391%" and the like) presented as a general fact. The 21x/100x figures come from a 2007 vendor presentation covering six companies (5b). The HBR figures were not read (5a).
- "Average company takes 42 hours to respond", or any HBR sample size or percentage. NOT VERIFIED.
- Any conversion uplift %, revenue lift, or "X% of leads are never followed up".
- Any universal SLA benchmark ("respond within 5 minutes" as an industry standard). Present SLAs as targets the business sets for itself.
- Territory-alignment uplift figures (2%–7%, 19%). NOT VERIFIED.
- Salesforce specifics without a primary quote: the default lead owner fallback, the web-to-lead, import or API behaviour of assignment rules, the lead edit checkbox behaviour, rule entry limits (3,000 entries / 25 criteria), Omni-Channel lead capacity, and native Salesforce round robin. All NOT VERIFIED.
- HubSpot working-hours-based routing (only the Away status is documented), HubSpot SLA timers, or rotation on Starter or free plans.
- Any Zoho CRM feature.
- That NIST 800-53 or AU-3 is a legal requirement for private companies.
- That CAN-SPAM requires opt-in consent (it is an opt-out law). Also, anything about text-message rules beyond the 2023 CFR text above.
