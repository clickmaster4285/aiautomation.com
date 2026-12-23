# Competitors and SERP: /blog/customer-master-data-change-automation (23 Dec 2026)

## Method and limits

- SERP data comes from the WebSearch tool, a US web search. It is **not** a Google rank tracker. Its order is not Google position, and it reports no volume, difficulty or CPC. No metrics in this file come from it.
- Pages were read with WebFetch (a small model returns a page summary, so treat the detail as paraphrase). Every page is marked **fully read**, **summary** (partial body or search snippet only) or **blocked**.
- Quotes are kept short. Vendor numbers are listed under "Do not reuse" and are not facts for the article.

## 1. Pages analyzed

| # | Page | Type | Status |
|---|---|---|---|
| 1 | SAP Help Portal, SAP ERP topic 9f02e2de... (help.sap.com/docs/SAP_ERP/7d5024f8.../9f02e2ded85f474486716aca715f1018.html) | ERP docs | **Blocked**: page renders client-side; WebFetch got the title only |
| 2 | Promenta, SAP customer master workflow (promenta.com/solutions/sap-customer-master-workflow/) | Vendor product page | **Blocked**: HTTP 403 |
| 3 | LeverX, "Automating Customer Master Data Updates with Governed AI on SAP BTP" (leverx.com/case-studies/customer-master-data-ai-sap-btp) | Consultancy case study | Fully read |
| 4 | Quest Oracle Community, "INFOCUS 26: How Compass Minerals transformed JDE approval workflows" | Community / conference recap | Fully read |
| 5 | Umbrex CRM playbook, ch. 9 "Customer data model, governance and master data" | Consultancy playbook | Fully read |
| 6 | Microsoft Learn, "Customer workflow" (Dynamics 365 Finance) | ERP docs | Fully read |
| 7 | SAP Help, MDG 8.0 "Changing a Customer via Change Request" (saphelp_mdg80/.../cb/6a202fff...) | ERP/MDM docs | Fully read |
| 8 | SAP Help, FI-AR "Changing a Customer Master Record" (saphelp_globext607_10/.../01/a9b33e45...) | ERP docs | Fully read |
| 9 | Precisely, "Top 10 customer master data management challenges in SAP" (2022) | Vendor blog | Fully read |
| 10 | Informatica, "Master data governance framework" | Vendor guide | Fully read |
| 11 | Pattern, "Customer master data management: definition and best practices" | Definition / explainer | Fully read |
| 12 | Tamr, "What is customer master data management" (updated May 2026) | Vendor blog / definition | Fully read |
| 13 | SAP dual control for sensitive fields (SAP KBAs 3078397, 3404779 and others; SAPinsider "Monitor sensitive fields with R/3's dual control") | ERP docs / KBA / trade press | **Summary**: KBAs from search snippets only; SAPinsider paywalled after the intro; SAP Community blog on bank-detail payment block returned 403 |
| 14 | Veeva (veeva.com/?p=33019), change request speed | Vendor blog | **Blocked**: 404 (snippet only) |
| 15 | Oracle JD Edwards, "Revising and deleting customer master records" | ERP docs | **Summary**: section index page only, no body |

## 2. SERP snapshot (WebSearch, US; not Google rank)

Order is the tool's order. Types: VP = vendor product page, VB = vendor blog/guide, DOC = ERP/MDM docs, CON = consultancy, DEF = definition page, API = developer docs, FORUM = forum or mailing list, PDF = whitepaper or institutional PDF.

### "customer master data management"
1. SAPinsider, what is customer master data management (DEF/trade)
2. SAP, what is MDM (DEF, many regional copies take slots 2, 3, 5, 7, 8, 9, 11)
3. IBM Think, what is MDM (DEF)
4. IBM whitepaper, rationalizing master customer data (PDF, 2003)
5. Pattern, customer master data management (DEF)
6. Capterra, improve customer data and CRM with MDM (listicle/VB)
7. TOGAF, master data management (standard)
8. Tamr, what is customer MDM (VB)
9. Teradata glossary (DEF)

**Reading:** definition and MDM-software intent. Hub/golden-record framing, not change requests.

### "customer master data governance"
1. SAP what is MDM (DEF, several regional copies)
2. Informatica, master data governance framework (VB)
3. SAP Help, configuring MDG for Customer (DOC)
4. Domo glossary (DEF)
5. Dun & Bradstreet, five MDM best practices (VB)
6. Microsoft Cloud Adoption Framework, govern master data (DOC)
7. SAP blogs on MDM for sales and on MDG (VB)
8. Informatica webinar, governance platform for the customer master data lifecycle (VP)

**Reading:** governance frameworks and MDG product docs. Operating models, roles, councils.

### "customer data change management"
1. Salesforce blog, change management for a CDP (VB; organizational change, not data changes)
2. IBM Maximo change management overview (DOC; IT change)
3. O'Reilly, MDM and CDI books, "change management challenge" (book)
4. Veeva (VB; 404 on fetch)
5. Microsoft Dynamics 365 implementation guide, data management case study (DOC)
6. SAP Help, MDG change request (DOC)

**Reading:** mixed intent. Most results mean organizational or IT change management. Weak match for record-change intent, so this phrase is a poor primary keyword.

### "customer master data workflow"
1. Oracle Siebel UCM architecture (DOC, two copies)
2. SAP Help MDG 8.0 (DOC, several pages)
3. MIT sap-wug mailing list, "Customer master data changes" (FORUM, 2005)
4. Oracle JDE, customer master data (DOC)
5. Precisely blog posts (VB)
6. Infor docs, creating customer master data (DOC)
7. SlideShare, streamline SAP customer master processes with automation (deck)

**Reading:** ERP documentation dominates. Practitioners ask for "field level workflow approval process (Multi-Level approval)" (forum). No vendor-neutral guide ranks.

### "customer account update automation"
1. Adobe VIP Marketplace API, update customer account (API)
2. Zapier, update CRM accounts when customer address or phone changes (VP template)
3. Shopify Customer Account API (API)
4. Cisco Control Center, edit customer details (API)
5. Microsoft Advertising UpdateAccount (API)
6. Zapier AI account management (VP)
7. Energy Star Portfolio Manager API (API)
8. Oracle utilities field work integration, customer update (DOC)

**Reading:** developer API and no-code template intent. B2C/ecommerce profiles, not ERP master governance. Off-target as a primary keyword.

### "customer master change request"
1. SAP Help MDG 8.0, changing a customer via change request (DOC)
2. SAP Help ME, request master data change from intranet (DOC)
3. Oracle Order Management, changing a customer via Customer API (DOC)
4. SAP Help 4.6C, changing a customer master record centrally (DOC)
5. MIT, AR FD02 instructions (PDF/institutional)
6. Boston University, instructions to change existing AR customer (PDF/institutional)
7. To-Increase D365 Master data management studio, master record change request (VP docs)
8. Oracle JDE customer self-service (DOC)

**Reading:** almost entirely ERP docs and university AR procedures. Strong transactional and how-to intent from people who run the process. Clear gap: no neutral guide on running the request lifecycle.

### "customer master data approval workflow"
1. SAP Help MDG 8.0 (DOC, several)
2. Oracle Customer Connect forum, customer master creation approval workflow (FORUM, registration wall)
3. Microsoft Learn, Dynamics 365 Finance customer workflow (DOC)
4. SAP GRC / CRM help (DOC)
5. Microsoft Business Central, use approval workflows (DOC)
6. Oracle JDE AR, credit limit approval (DOC)
7. Informatica MDM ActiveVOS example (DOC)
8. SAP Community discussion, customer master workflow (FORUM)

**Reading:** docs and forums. Common pattern across platforms: maker-checker, a staging or pending state, and routing to a steward or credit manager.

### "ERP customer master data management"
1. Infor docs, manage customer master (DOC, many versions)
2. SAP what is MDM (DEF)
3. SAP Help MDG 8.0 (DOC)
4. Precisely, 10 customer master data management challenges in SAP (VB)

**Reading:** docs plus one vendor blog. Thin editorial competition.

### "customer information update process"
1. Oracle CSR guide, update customer information (DOC, three versions)
2. Adobe Commerce, update a customer profile (DOC)
3. Oracle Retail OMS, edit customer information (DOC)
4. Oracle utilities integration (DOC)
5. Cisco Control Center (API)
6. Oracle Financial Services lending (DOC)
7. University of South Carolina grants billing, updating contact info (DOC/institutional)
8. Bizfluent, how to update customer information (small-business how-to)

**Reading:** screen-level how-to for specific apps. Consumer and service-desk intent. Low fit.

### "customer master data maintenance"
1. SAP Help globext 6.07, customer master maintenance functions (DOC)
2. SAP Help, changing / creating a customer master record (DOC)
3. SAP Help 4.70 / ERP 2005 (DOC)
4. Precisely blog posts (VB)
5. Infor docs, editing customer master data (DOC)
6. SAP archive discussion, 2009 (FORUM)
7. SAP Learning, mass maintenance of customer data in S/4HANA (training)
8. Oracle JDE, revising and deleting customer master records (DOC)

**Reading:** ERP docs and training. Operational intent from AR and master data teams.

## 3. Page-by-page analysis

### 3.1 LeverX: governed AI customer master updates on SAP BTP (fully read)
- **Intent / audience:** Case study selling SAP BTP services to SAP-run wholesale and distribution firms.
- **Outline:** Overview; business impact; background; challenges; methodology; solution introduction; key features; technologies; results; future development; contact.
- **Workflow depth:** Good, and the closest match to our topic. Six steps: email arrives, AI extracts into a predefined JSON structure, matching logic picks the likely SAP customer, the app compares requested vs existing values, an authorized employee corrects, approves, rejects or escalates, and only approved changes post to SAP R/3.
- **Approval:** Routing by change type and sensitivity. Bank account changes need extra approval. Dual approval for sensitive updates is listed as **future**, not in the MVP.
- **Field-level:** Names categories (addresses, contacts, tax details, bank details). No field-to-rule map.
- **SoD:** Claims SoD and human control were "maintained". No role design.
- **Identity matching:** Customer number, company name, tax/VAT ID, email, address. Method, scoring and thresholds not explained.
- **Duplicates:** Fuzzy matching and advanced duplicate detection are future work.
- **ERP integration:** Side-by-side on BTP, APIs/BAPIs, Cloud Connector, clean core. No retry, write-failure or partial-update handling.
- **Audit:** Logs request, extraction, match result, reviewer decision and SAP response.
- **AI role:** Extraction, confidence indicators, missing-data flags. AI does not write to the master.
- **KPIs:** None for the solution. Qualitative claims only.
- **Worked example:** None.
- **Gaps:** No sample request; no spoofed-email or bank-fraud controls; no CRM sync after the ERP write; no post-write verification; no conflict handling for concurrent requests.

### 3.2 Quest Oracle Community: Compass Minerals JDE approvals (fully read)
- **Intent / audience:** Conference recap for JD Edwards customers consolidating approvals into the ERP.
- **Outline:** Why approvals moved from Salesforce to JDE; a configurable rule-driven approval framework; visibility, control and auditability; real-time margin in opportunity approvals; approvals via Teams and Orchestrator; extending the framework; takeaways.
- **Workflow depth:** Good for routing. Users submit requests instead of editing masters directly. Rules on attributes (division, customer type, freight, equipment) decide approval stages. After final approval the system updates Address Book, Customer Master and EDI setup.
- **Approval:** Strongest routing example found. Bill-to accounts need credit approval. Ship-to accounts with freight or equipment conditions need planning and logistics. Approvers come from configurable groups, not hard-coded users.
- **Field-level:** Yes. Role-based access limits each reviewer to the fields they own (credit sees credit fields).
- **SoD:** Request-not-edit, division permissions, admin-controlled approval groups, field ownership. The term SoD is not used.
- **Identity matching / duplicates:** Not covered.
- **ERP integration:** JDE made the system of record. A nightly JDE-to-Salesforce load was removed. Teams approvals run through JDE Orchestrator and the REST API.
- **Audit:** A change ledger shows exactly what changed. Approval history, dashboards by division, status and group.
- **AI role:** None. Rules only.
- **KPIs:** Self-reported (see section 6).
- **Worked example:** Several short routing examples (bill-to, ship-to, margin tiers).
- **Gaps:** No intake from email or documents, no matching, no validation, no post-write verification. Mixes customer accounts with opportunities and sales orders.

### 3.3 Umbrex: CRM data model, governance and master data (fully read)
- **Intent / audience:** Consulting playbook for CRM program leaders and data owners.
- **Outline:** Data model design; master data governance; identity and duplicate controls; access, sharing and security model.
- **Workflow depth:** Medium. One intake path, requests classed as break-fix, enhancement or policy exception, weekly steward triage, monthly council. Hierarchy change: intake, evidence, approval, effective date, impact list, change log.
- **Approval:** Owner, steward and custodian roles. Hierarchy changes need approval; approvers are not named.
- **Field-level:** Separates commercial account, legal entity (largely ERP-mastered) and site. Explicit party roles (sold-to, bill-to, ship-to, service-to). Sensitive categories (PII, financial and credit, contract terms) get separate view and edit rights.
- **SoD:** Not named. Least privilege, and integration identities that must not bypass validation.
- **Identity matching:** Normalized name, web domain, tax ID, phone, address; email for contacts; a stable-ID golden record.
- **Duplicates:** Strong. Search-before-create, tiered confidence (auto-link, steward queue, monitor), auditable merges, "do not merge" rules.
- **Source of truth:** The legal entity and finance attributes are mastered in ERP; CRM pulls them rather than duplicating them.
- **Audit:** Auditable merges and hierarchy changes; access and change logs; quality dashboards on five dimensions.
- **AI role:** None.
- **KPIs:** Duplicate rate, re-creation rate, time to resolve, merge rework. No sourced targets.
- **Worked example:** Access scenario tests only.
- **Gaps:** CRM-centric and principle-level. No ERP change mechanics or approval matrix.

### 3.4 Microsoft Learn: Dynamics 365 Finance customer workflow (fully read)
- **Intent / audience:** Product docs for D365 Finance AR admins.
- **Outline:** Set up the customer workflow; change customer information and submit it to the workflow.
- **Workflow depth:** Concrete. Enable customer approvals, then tick the **specific fields** that need approval. Editing such a field opens "Proposed changes" showing the original and new value. The field reverts until approval. Submit, then status "Changes pending approval", the approver reviews, and values apply after all approvals.
- **Field-level:** Yes. Approval is configured per field. This is the clearest field-level control on the SERP.
- **Import behavior:** Data entities can be set to allow changes without approval, reject changes, or create change proposals for workflow-enabled fields. This matters for automation: integrations need their own control setting.
- **SoD / audit:** Uses the standard workflow engine; the page does not detail approver separation or the audit log.
- **AI role:** None.
- **Gaps:** No intake, matching, documents, CRM sync or verification.

### 3.5 SAP Help: MDG "Changing a Customer via Change Request" (fully read)
- **Intent / audience:** Product docs for SAP MDG users and stewards.
- **Workflow depth:** Search customer, edit, choose a change request type, describe, submit. A rule-based workflow routes it, normally to a Master Data Steward. After approval and technical validation the data replaces the active-area record.
- **Controls:** The record is copied to a **staging area**. A customer can be in only one active change request at a time, which acts as a lock against concurrent requests.
- **Key warning:** Direct back-end edits made while the request is open are overwritten on approval, for all fields. Validation warns that data changed, and the user can incorporate the changes and resubmit.
- **Gaps:** No duplicate check, replication or rejection path on this page.

### 3.6 SAP Help: FI-AR "Changing a Customer Master Record" (fully read)
- **Intent / audience:** Classic SAP AR docs.
- **Controls:** Requires authorization. Field status can make fields display-only (recommended for the reconciliation account). Account number and account group cannot be changed. Sensitive fields can require confirmation by a second user (dual control).
- **Audit:** Logs every change per field: time, user, old and new value.
- **Side effects listed:** Sort key changes affect only later items. Dunning and interest dates shift the next run. Reconciliation account changes after postings need a year-end adjustment. These show that some fields carry downstream effects beyond the record.
- **Gaps:** Navigation-level only.

### 3.7 SAP dual control for sensitive fields (summary: KBA snippets plus paywalled intro)
- Sensitive fields are defined in customizing and apply to all company codes. Changes are confirmed per record (FD08) or by list (FD09). The confirmer can confirm or reject each change.
- Per SAP KBAs (snippets): in S/4HANA Cloud, unconfirmed sensitive changes matter for the automatic payment run, and an account can be blocked for payment until bank-detail changes are confirmed. Mass confirmation is not allowed "for security reasons".
- SAPinsider intro: "dual control principle imposes segregation of duties for changes to sensitive fields", while non-sensitive fields can be changed by one person.
- **Use:** Strong evidence for field-level tiers. Verify on primary SAP docs before citing; KBA versions vary by release.

### 3.8 Precisely: 10 customer master challenges in SAP (fully read, 2022)
- **Intent / audience:** Vendor blog for SAP master data teams; promotes Automate Studio and Evolve.
- **Outline:** Slow creates and updates; duplicates; business rules; missing data; unstandardized data; multiple customer types; no request status visibility; auditability; measuring performance; unhappy stakeholders.
- **Field-level:** Per account group, fields can be defaulted, required or read-only, and each customer type can have different participants and rules.
- **Duplicates:** Wildcard search at entry; Excel-based cleanup.
- **Audit:** Reports on who uploaded or approved, when, with which t-codes.
- **SoD, matching, AI, KPIs:** Absent or unquantified.
- **Gaps:** Marketing-led; no end-to-end flow; bypassing the SAP GUI is presented as a benefit with no authorization discussion.

### 3.9 Informatica: master data governance framework (fully read)
- **Intent / audience:** Thought leadership for CDOs and data leaders; promotes IDMC.
- **Outline:** Why MDG matters for AI; definitions; four pillars; operating models; roadmap; platform case; metrics; challenges; conclusion.
- **Workflow:** Shallow. Routine changes go through approval, validation and publishing; tiered approvals match control to risk (low-risk automated, complex to stewards).
- **Field-level:** Attribute-level survivorship (example: CRM for email, ERP for billing address).
- **SoD:** Implied, not designed.
- **Audit:** Who, what, when, why; lineage.
- **AI role:** CLAIRE flags matches and violations.
- **KPIs:** Many unsourced targets (section 6).
- **Gaps:** Program-level, not change-level.

### 3.10 Pattern: customer MDM definition (fully read)
- **Intent / audience:** SEO explainer; ecommerce and B2B ops.
- **Outline:** What customer master data is; why it matters; challenges; B2B vs B2C; components and practices; six data sources; benefits; choosing a solution; FAQ.
- **Depth:** Nine stages (collect to monitor), one paragraph each. ERP named as the source of truth for billing addresses and payment terms. Sync by API, batch or queue.
- **Gaps:** No field-level control, SoD or conflict resolution.

### 3.11 Tamr: what is customer MDM (fully read)
- **Intent / audience:** Vendor blog for data and CRM leaders; AI-native MDM.
- **Content:** ML entity resolution, persistent IDs, LLM agents for edge cases, an MCP server, enrichment. Example: "J&J vs. Johnson and Johnson".
- **Gaps:** No approvals, SoD, field-level rules or ERP write path. Unsupported ROI claims.

### 3.12 Blocked or partial: SAP Help Portal 9f02e2de (title only), Promenta (403), Veeva (404), JDE revising records (index page only)
- Not used for facts. Promenta and the SAP portal page may be readable in a normal browser; check them by hand if needed.

## 4. Synthesis

### 4.1 Which queries favor which content type
- **Definitions and MDM software pages:** "customer master data management", "customer master data governance". These are hub/golden-record and program-level results from SAP, IBM, Informatica, Tamr and Pattern. A change-lifecycle article will struggle to rank for them and would compete for a different intent.
- **ERP documentation and university AR procedures:** "customer master change request", "customer master data approval workflow", "customer master data workflow", "customer master data maintenance", "ERP customer master data management". These are operational, how-to intent from the people who run the process, and almost no editorial, vendor-neutral guide ranks. **This is the best fit for the planned article.**
- **Developer APIs and no-code templates:** "customer account update automation", "customer information update process". These are B2C profile edits and app screens. Off-target.
- **Organizational change management:** "customer data change management". Ambiguous. Avoid as primary.

### 4.2 Gap table (topic by coverage across the 11 readable pages)

Coverage count = pages that treat the topic with more than a passing mention (pages 3.1 to 3.11).

| Topic | Count | Who covers it |
|---|---|---|
| Change request instead of direct edit (maker-checker) | 5 | LeverX, Compass, D365, SAP MDG, SAP FI dual control |
| Staging / pending state before the write | 3 | D365, SAP MDG, LeverX (implicit) |
| Field-level approval tiers (different rules per field) | 4 | D365, SAP dual control, Compass (field ownership), Precisely (field status by account group) |
| Routing by change type or account role | 3 | Compass, LeverX, Precisely |
| Segregation of duties designed explicitly (requester is not approver, approver is not the poster) | 0 | Named by LeverX and SAPinsider; designed by none |
| Intake from unstructured requests (email, PDF, portal) | 1 | LeverX |
| AI extraction with confidence and missing-data flags | 1 | LeverX |
| Matching the request to the right customer by stable IDs | 2 | LeverX (no method), Umbrex (signals) |
| Requested-vs-existing comparison (diff view) | 3 | LeverX, D365, Compass (change ledger) |
| Required supporting documents per change type (W-9, resale or exemption certificate, letter on letterhead, signed bank form) | 0 | None |
| Callback / out-of-band verification for bank or remit-to changes | 0 | None |
| Duplicate or concurrent requests on the same customer | 1 | SAP MDG (one open request per customer) |
| Back-end edits during an open request (overwrite risk) | 1 | SAP MDG |
| Integration and import channels needing their own control | 2 | D365 (data entity behavior), Umbrex (integration identities) |
| Effective dating of changes | 1 | Umbrex (hierarchy only) |
| Downstream effects of a field change (open orders, invoices, dunning, tax, payment runs) | 1 | SAP FI (dunning, reconciliation account) |
| Source of truth by attribute (ERP vs CRM) | 3 | Umbrex, Informatica, Pattern |
| Syncing CRM and other systems after the ERP write | 1 | Compass (removed the sync instead) |
| Post-write verification (read back, compare, reconcile) | 0 | None |
| Confirming back to the requester or customer | 0 | None |
| Audit trail of field-level old/new values | 5 | SAP FI, Compass, LeverX, Precisely, Informatica |
| Exception handling (ERP rejects, partial writes, retries) | 0 | None |
| Operational KPIs for the change process (cycle time, first-pass rate, rework, unconfirmed sensitive changes) | 1 | Precisely (named, not defined) |
| Worked end-to-end example of one change | 0 | None (Compass has short routing examples only) |
| Vendor-neutral (works across SAP, D365, JDE, NetSuite) | 1 | Umbrex (CRM-led) |

### 4.3 Strongest content gaps for a practical, vendor-neutral change-lifecycle guide
1. **A field-by-field risk tier map.** Which fields need no approval (a contact's phone), single approval (shipping address, classification), or dual control plus out-of-band verification (bank and remit-to details, legal name, tax ID, credit and payment terms). Docs show the mechanism (D365 per-field approval, SAP sensitive fields); nobody gives a neutral map.
2. **Segregation of duties as a design.** Requester, approver and poster separated, approvers not approving their own requests, integration users not bypassing approval. Named by competitors but designed by none.
3. **Required evidence by change type.** Documents and checks per category (legal name change with supporting paperwork, tax exemption certificate validity, bank change on a signed form plus a callback to a known number). Zero coverage.
4. **Intake to match.** Turning an email or PDF into a structured request, then matching on stable IDs (customer number, tax ID) before any fuzzy signal, with a "no confident match, send to a human" rule. LeverX shows the shape; nobody shows the rules.
5. **Concurrency and conflicts.** One open request per customer, detecting a newer request or a direct back-end edit, and what to do (the SAP MDG overwrite warning is the only source).
6. **Downstream impact checks.** What a change does to open orders, open invoices, tax calculation, dunning and payment runs, plus effective dating. Only fragments exist (SAP FI side effects).
7. **Post-write verification and confirmation.** Read the record back from the ERP, compare it with the approved values, confirm CRM and other systems match, then notify the requester. Zero coverage.
8. **Sync rules by attribute after the ERP write.** ERP as the system of record for legal, tax, bank and terms; CRM for relationship fields; what flows where, and what happens on a sync failure.
9. **Exception handling.** ERP rejections, partial writes, retries and the queue a steward works from. Zero coverage.
10. **One worked example plus process KPIs.** An end-to-end walkthrough of one realistic request, with defined, unsourced-free KPIs (cycle time, first-pass approval rate, rework rate, sensitive changes awaiting confirmation, post-write mismatches). Competitors name metrics without defining them.

## 5. Question-style queries seen in results or competitor FAQs
- What is the difference between CRM and MDM? (Pattern FAQ)
- Why is having a unified view of customer data important? (Pattern FAQ)
- How can customer master data management improve customer experiences? (Pattern FAQ)
- What is customer master data management? (SAPinsider, Tamr title intent)
- How do I change an existing customer master record? (SAP Help, BU and MIT AR procedures)
- How do I request a change to master data? (SAP Help "Request for master data change")
- Can the customer account number or account group be changed? (SAP FI: no)
- How does dual control work for sensitive fields in the customer master? (SAP KBAs, SAPinsider)
- Why is a customer blocked for payment after a bank detail change? (SAP KBA snippet)
- Can sensitive field changes be confirmed in bulk? (SAP KBA: not in the cloud app)
- How do I set up a field-level, multi-level approval for customer master changes? (MIT sap-wug forum)
- How do I set up a customer master creation or change approval workflow? (Oracle Customer Connect forum, D365 docs)
- How do I update customer information? (Bizfluent, Oracle CSR guides)

## 6. Competitor statistics NOT to reuse (unsourced or self-reported)
- **Compass Minerals / Quest:** about $300,000 a year in licensing savings; 20,000 to 25,000 sales orders changed through the new process in three months; 30 to 40 manual pricing adjustments; six Salesforce workflows replaced. Presenter-reported, no method.
- **Informatica:** completeness 95%+, accuracy 98%+, duplicates under 2%, timeliness under 24 hours, P1 issues under 48 hours, audit readiness under one hour, break-even in 12 to 18 months; Forrester TEI $16.2M and about 385% ROI (vendor-commissioned); "84 of the Fortune 100" versus "over 80 percent" (inconsistent); supplier onboarding from three weeks to two days and approvals from days to hours (unnamed customers).
- **Veeva (snippet only):** a 2016 European survey putting average customer data change request processing at 10 days. Page 404s, survey not traceable, and it is European pharma data, not US.
- **LeverX:** 20+ years, 1,500+ projects, 2,200+ professionals (company boilerplate); the RISE with SAP "6 months instead of 2 years" line.
- **Tamr:** AI-native MDM "dramatically" improves ROI and time to results; "Old Mutual saved millions" (navigation only).
- **Umbrex:** same-day or next-business-day duplicate resolution as "a realistic target" (no source); "90% of our consultants" (footer marketing).
- **Pattern:** McKinsey claim that analytics champions are about twice as likely to earn above-average profits. It is linked, but it is off-topic for change governance; do not reuse without reading the McKinsey original.
- **Precisely:** time and cost savings claims with no figures.

## 7. Implications for the article
- Target the operational cluster ("customer master change request", "customer master data approval workflow", "customer master data workflow", "customer master data maintenance") rather than the definition-led "customer master data management" head term. Use the head term only in supporting copy. Volumes come from the separate keyword file, not from this one.
- Lead with the request-to-verified-record lifecycle that no ranking page covers end to end. Treat field-level risk tiers, SoD, evidence, concurrency, post-write verification and exceptions as the differentiators.
- Reference platform mechanics generically ("per-field approval in some ERPs", "dual control for sensitive fields") unless each is re-verified on a primary doc. If named, cite D365 customer workflow and SAP MDG change request, the two docs read in full.
- Keep the AI role narrow, as LeverX does: extraction, confidence and missing-data flags. AI never approves or writes alone.
- No statistics from section 6.
