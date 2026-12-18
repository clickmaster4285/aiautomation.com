# 02 – Competitor research: "contract obligation tracking"

Research date: 16 Dec 2026. Method: WebFetch on each assigned URL (the tool converts the page to text and summarises it, so the headings and quotes below are as reported by that tool; word counts are estimates). Search: the built-in WebSearch tool (US results). **It is not Google**, so its rankings are only a rough proxy for Google's SERP.

Statistics rule used here: a statistic is marked **usable** only after it has been checked on the primary source. Everything below is **secondary**, so even "cited" stats must be re-verified on the primary source before use. Uncited stats are marked **not usable**.

---

## 1. Assigned pages

### 1.1 Docusign: Contract compliance
- **URL:** https://www.docusign.com/contracts/contract-management/contract-compliance
- **Publisher type:** Vendor (e-signature / CLM). "Docusign Contributor", dated 30 Nov 2026.
- **H1:** "Contract Compliance: How to Turn Signed Agreements Into Tracked Obligations"
- **H2s:** What is contract compliance? / Why contract compliance breaks down and what should be tracked / How to prioritize contract compliance risks / A practical compliance workflow: from clause review to exception review / Contract compliance vs. contract management / When to track contract compliance manually vs. using automation / How to report on contract compliance and prepare for reviews / How to put contract compliance into practice / Docusign IAM is the agreement platform your business needs
- **Depth:** about 2,000 words of body text.
- **Strong on:** turning post-signature duties (payment, renewal and notice dates, SLAs, reporting, amendments) into owned tasks; a named owner **plus a backup**; separating who performs an action from who approves an exception; source-clause links and completion evidence; reporting buckets (completed / upcoming / overdue / disputed / approved exceptions); manual vs. automated decision; repeated statements that dates must be validated and that trackers do not replace legal review.
- **Weak or missing:** no register field list (only an "obligation inventory" for high-impact agreements); the 60-day notice example has no arithmetic or business-day handling; no metric formulas (KPIs only via an outbound link); no integration or legacy-system discussion beyond its own products; recurring and event-triggered obligations are not treated separately; product pitch is heavy (award banner, CTAs, closing sales section).
- **Stats:** no research statistics in the body. "60 days' notice" is a hypothetical. The IDC MarketScape, app ratings and "1000+ pre-built integrations" are product claims, **not usable**.

### 1.2 SpotDraft: Contract management automation
- **URL:** https://www.spotdraft.com/blog/contract-management-automation
- **Publisher type:** Vendor (CLM).
- **H1:** "How to Automate Contract Management: A Practical Guide"
- **H2s:** What Is Contract Management Automation? / Why In-House Legal Teams Need Contract Management Automation (H3s include "Renewals and obligations get missed") / How Contract Management Automation Works (H3 #5 "Post-execution tracking and obligation management") / Benefits / How to Successfully Implement / How to Choose Contract Management Automation Software (ease of use, workflow, repository, AI, integrations, security) / Automate Contracts Without Adding Complexity
- **Depth:** about 2,300 words. Obligation tracking is one sub-section only.
- **Strong on:** a full-lifecycle overview; examples of missed 90-day and 60-day notice deadlines; integrations named at the buying stage (CRM, ERP, e-signature); a clear statement that automation and AI do not replace legal review; a recommendation to record baseline metrics.
- **Weak or missing:** no obligation ownership model; no register fields; no notice arithmetic; no completion evidence beyond audit trails; metrics are named (cycle time, error rate, compliance level) without formulas; most of the page is about the pre-signature stage; heavy pitch (more than 10 product links, a demo CTA, a repeated testimonial).
- **Stats:**
  - "as many as 45% of all business operations can be automated": attributed to McKinsey Quarterly and linked. Off-topic. Verify on the primary source before any use.
  - "A 10-30% reduction in operating costs"; "90-100% boost in compliance"; "75-95% reduction in erroneous payments"; "50% reduction in negotiation cycles"; "30% increase in renewal revenue": attributed to "another study by Goldman Sachs", but the linked file is named "memba_pwc_contractmgmt". **The attribution is inconsistent, so these are not usable.**
  - "Close deals 2x faster" and testimonial timings: marketing, **not usable**.

### 1.3 Thomson Reuters: What is contract lifecycle management
- **URL:** https://legal.thomsonreuters.com/blog/what-is-contract-lifecycle-management/
- **Publisher type:** Vendor (legal information and software).
- **H1:** "Contract lifecycle management: An overview"
- **H2s:** What is CLM? / Stages of the CLM process / Importance of CLM / Challenges of CLM / What is a document management system for lawyers? / Benefits of a CLM solution / Key metrics for CLM (cycle time, renewal rate, contract value, compliance rate, dispute resolution time, termination rate) / Best CLM practices (roles and responsibilities, KPIs, audit trails, integrate with ERP/CRM/procurement, AI)
- **Depth:** about 3,000 words. A broad CLM explainer with obligations covered in one sentence.
- **Strong on:** a metric list; integration with ERP, CRM and procurement as a best practice; audit trails.
- **Weak or missing:** almost nothing specific to obligations ("CLM systems help organizations manage contractual obligations, deadlines, and renewals"); no register; ownership only as "clear roles"; metrics are qualitative with no formulas; no human-review checkpoints; two product cards appear inside the body (CoCounsel, HighQ).
- **Stats:** "61% of respondents said manual data access tools and processes slowed their projects" and "62% ... 'meeting security and compliance requirements' slow down projects": Satori survey, **named but not linked, and off-topic. Not usable.** "Five stages in the contract lifecycle": uncited assertion.

### 1.4 PwC: Future of contract lifecycle management
- **URL:** https://www.pwc.com/us/en/services/consulting/supply-chain-operations/future-of-contract-lifecycle-management.html
- **Result:** **Did not load. HTTP 403 Forbidden** (the site blocks automated fetches). Nothing was analysed, and nothing from this page may be cited without a manual read.

### 1.5 Akino Labs: Contract obligation management
- **URL:** https://akinolabs.com/resources/learn/contract-obligation-management
- **Result:** **Did not load. Connection reset (ECONNRESET) on two attempts.** Nothing was analysed.

### 1.6 Bind: Contract management best practices
- **URL:** https://bindlegal.com/resources/guides/contract-management-best-practices/
- **Publisher type:** Vendor (CLM).
- **H1:** "Contract Management Best Practices: A Complete Guide"
- **H2s:** How Companies Actually Reduce Contract Risk / Why Best Practices Matter More Than Tools / 1. Centralize Your Contract Repository / 2. Standardize Templates / 3. Build Clear Approval Workflows / 4. Track Renewals and Key Dates Proactively (H3 "Beyond Renewals: Tracking All Obligations") / 5. Monitor Compliance Continuously / 6. Assign Stakeholder Accountability / 7. Select the Right Technology / 8. Measure and Improve Continuously (H3 Key Metrics, Quarterly Reviews) / Manual vs. Automated / Common Mistakes (H3 "Treating Post-Signature as an Afterthought") / FAQ
- **Depth:** about 3,500 to 4,000 words. The broadest page in the set, but obligations are only part of it.
- **Strong on:** **tracking the notice date, not the expiry date**; one named owner per contract with a handover at offboarding; extracting obligations as data at signature; metrics (cycle time, value leakage, compliance rate, template utilisation, renewal capture rate); quarterly reviews; an FAQ.
- **Weak or missing:** no register field list; no notice arithmetic (business days, time zones, delivery method); evidence covered only as "system audit trail"; no recurring or event-triggered model; metrics have no formulas; AI review safeguards appear only in passing; integrations are framed around Bind's API and MCP; heavy pitch.
- **Stats:**
  - "poor contract management costs companies about 9% of their bottom line": attributed to World Commerce & Contracting (IACCM) and linked. **Verify on the WorldCC primary source** (Harvey cites 8.6% from a 2025 WorldCC study, so the figures differ).
  - Notice periods "30 to 90 days", alerts at 90/60/30 days, a 1 to 2 week cycle time, a renewal capture target "below 95%", and a 50 to 100 contract software threshold: **uncited, the author's opinion. Not usable as facts.**

### 1.7 iTechGuides: Automating contract review and approval workflows
- **URL:** https://www.itechguides.com/how-to-automate-contract-review-and-approval-workflows/
- **Publisher type:** Ad-supported blog and software directory. Generic "iTechGuides Team" byline; affiliate ads for an unrelated Windows utility.
- **H1:** "How to Automate Contract Review and Approval Workflows"
- **H2s:** What contract workflow automation actually covers / Start by mapping the process and its controls / Build the automated workflow step by step (H3 "6. Track obligations and renewals") / Design the record, permissions, and audit trail / Use AI for assistance, not unbounded decisions / Measure performance without inventing a benchmark / Choose software by workflow fit / Roll out in controlled phases / Common failure modes and fixes (incl. "Users keep parallel spreadsheets", "AI flags are treated as decisions") / Security, legal, and compliance boundaries
- **Depth:** about 2,300 words, mostly pre-signature.
- **Strong on:** vendor-neutral, control-first framing; an owner, backup, deadline and escalation for every step; an evidence retention list (intake, redlines, timestamped approvals, approved version, executed copy); **clear human-review boundary** ("AI may suggest a reviewer, but policy determines who has authority"); integration with CRM, procurement, finance, identity and signature tools, including field mapping and error handling; refuses to invent benchmarks.
- **Weak or missing:** obligations get one H3; no register fields; no notice arithmetic; no recurring or event-triggered handling; metrics named without formulas. The page itself is ad-cluttered, which hurts trust.
- **Stats:** none. It says outright: "No independently established target for contract-review cycle time supports promising a particular percentage reduction."

---

## 2. Extra pages fetched (top organic results for the primary keyword)

### 2.1 Ironclad: Contract obligation tracking
- **URL:** https://ironcladapp.com/resources/articles/contract-obligation-tracking. Vendor (CLM). About 2,300 words.
- **H1:** "Contract Obligation Tracking Made Simple"
- **H2s:** What is contract obligation tracking? / Which contract obligations should you track? / Why a centralized repository is the foundation / How AI finds obligations hidden in contract language / How to set up alerts for deadlines, notice periods, and renewals / How to assign an owner to every obligation / How to monitor SLA and performance obligations with dashboards / Why tracking fails in spreadsheets and email / Workflow step by step / What proactive tracking prevents / FAQ
- **Strong on:** the closest match to our article. It has minimum register fields (description, responsible party, due date or frequency, related clause, status, escalation contact); a **named individual, not a team**, plus a backup and a handoff protocol; completion logged with a timestamp and supporting documents; dashboard metrics (completion rate, 30/60/90-day pipeline, vendor scorecard); re-extraction after amendments; and "AI handles the first pass, and people handle the decisions".
- **Weak or missing:** **no notice-deadline calculation**; no formal event-triggered model; metrics have no formulas or definitions; integrations are limited to alert channels (email, Slack); no legacy-system or ERP discussion; ends with a demo CTA.
- **Stats** (all linked, but all secondary, so verify each primary source): "31% more likely to outperform strategic goals" (Deloitte); "24 different systems on average" (World Commerce & Contracting); "52% of in-house counsel now using GenAI" (ACC); "92% of errors in contract management are human errors" and "lose 5-9% of annual revenue" (both "The 2025 Legal Operations Field Guide", a source of unclear independence). **The last two are not usable until the primary source is identified and checked.**

### 2.2 Harvey: Contract obligation management
- **URL:** https://www.harvey.ai/blog/contract-obligation-management. Vendor (legal AI). About 1,500 words.
- **H1:** "Contract Obligation Management Has to Follow the Contract as it Changes"
- **H2s:** Why the Obligation Register Goes Stale / What Reading an Obligation Produces / Reading Obligations Across an Entire Portfolio / Deciding Who Owns an Obligation / Where the Register Lives / FAQ
- **Strong on:** **the register going stale after amendments**; the anatomy of an obligation (what is owed and by whom, when the clock starts, which definitions or amendments change it, who performs it); **recurring** obligations (annual audited financials, quarterly covenant tests) versus **event-triggered** ones (notice of material litigation, change of control); ownership routing by type (Finance, Legal, business owner); a person confirms each owner; the trigger date 90 days before renewal is captured as its own date.
- **Weak or missing:** no evidence of completion; no metrics; no formula; tied to its own product.
- **Stats:** "an average value erosion of 8.6% from poor contract management": WorldCC, August 2025 study, linked. **This is the strongest candidate stat, but it must be verified on worldcc.com before use.**

---

## 3. Search results (WebSearch, not Google)

| Query | Dominant page types in results | Recurring subtopics |
|---|---|---|
| contract obligation tracking | CLM vendor blogs and glossaries (Ironclad, SpotDraft, Spellbook, Conga, CobbleStone, Aavenir, Hyperstart, Volody, GC.ai, DealHub, Zoho, Docusign); product docs (Salesforce Trailhead, ServiceNow); AI glossaries (LlamaIndex, Hyperbots) | definition; post-signature scope; types of obligations; central repository; AI extraction; owner assignment; alerts; spreadsheet failure |
| contract obligation management | Same vendors plus Harvey and ContractSafe; Deloitte (two consultancy pieces on post-signature); Wikipedia; a USPTO patent | obligations vs. contract management; financial consequences (late fees, service credits); named owner and due date; alerts; AI extraction; "5-9% revenue" claim (Ironclad) |
| how to track contract obligations | Salesforce Trailhead (many locales), Ironclad, SpotDraft, Docusign, ServiceNow docs | centralise; extract; assign owner; **recurring vs. ad hoc tasks** (ServiceNow); renewal dates; audits; **implied vs. express obligations** (Docusign) |
| contract obligations register | Mixed: software docs (Salesforce, ServiceNow, Ironclad support) and **public-sector and university register guidance** (Adelaide, Melbourne, NZ Education, NYC Comptroller); construction wiki; an Aavenir tracker template | register fields (supplier, goods or services, start and end dates, location of contract); unit-level register duty; status values (complete, pending, at risk); stale registers |
| post-signature contract management | Vendor guides (Juro, Sirion, Aavenir, Contracts365, ContractWorks, Hyperstart, CobbleStone, Concord, Aline, Scrive); Deloitte; Docusign public sector | who owns it after signing; value leakage after execution; spreadsheets; renewals; amendments; a survey claim that "55% of legal teams" are responsible (source not verified, **not usable**) |
| contract renewal notice period tracking | **Product help docs** (Workday Evisort, 1Password SaaS Manager, Levelpath, LegalOn, Thomson Reuters Legal Tracker); vendor guides (Harvey, Zoho, PandaDoc, SpotDraft, ContractSafe, LinkSquares, ClickUp) | **notice deadline = end date minus notice period**; count back from the notice deadline; store the notice period on the contract record; one decision owner; auto-renewal risk; 30/60/90/180-day presets; state-law variation (PandaDoc claim, not verified) |
| supplier contract performance monitoring | **Government procurement guidance** (Queensland, Virginia VITA, Victoria, Scotland Procurement Journey, NZ, South Africa Treasury, Western Australia, Derby, West Lothian); Oracle PeopleSoft docs; S&P Global | KPIs and SLAs defined at award; monitoring methods (direct, supplier self-report, user feedback, third party); checklists and calendars; spot checks and audits; review meetings; budget vs. actual; accountability stays with the buyer |
| contract deliverables tracking | ERP and project docs (Oracle, Deltek Costpoint, Planview, Appian); **government and university trackers** (Rutgers, Maryland DGS CMT tool, VITA acceptance, Georgia Tech, CT DSS); CivicActions handbook; vendor glossaries (Hyperstart, Sirion) | deliverable vs. obligation; **acceptance criteria and acceptance sign-off** (VITA); spreadsheet trackers; recurring deliverables (weekly, monthly, quarterly, yearly); tracking at unit level; tracking inside the ERP |

---

## 4. Findings

### (a) Content gaps a practical, vendor-neutral guide can fill
1. **Notice-deadline arithmetic.** No fetched page shows the calculation. A worked example is needed: renewal or expiry date, minus the notice period, minus the delivery method and processing buffer, adjusted for weekends and holidays, and for calendar vs. business days. Our version should cover "at least N days before" wording, evergreen and auto-renewal terms, and a decision date set before the notice date. Only product help docs (SaaS Manager, Levelpath) state the basic subtraction.
2. **A complete register field list with definitions**, including a downloadable or copyable template. Ironclad gives about six fields. No page gives the trigger type, clock-start event, frequency, source clause reference, amendment reference, evidence required, evidence location, consequence of a miss (service credit, late fee, termination right), counterparty contact, or status definitions.
3. **Three timing types.** No page models one-off, recurring and event-triggered obligations together, or explains how each generates tasks. Harvey gives examples but no mechanism, and ServiceNow covers only recurring vs. ad hoc.
4. **Evidence of completion.** Pages say "log it with documentation" but not what counts as evidence by obligation type (a delivery note, a certificate of insurance, an SLA report, a payment remittance, a notice proof of service). None separates "done" from "accepted" from "verified".
5. **RACI, not just an owner.** Docusign and Ironclad name an owner and a backup. None gives a RACI covering legal, procurement, finance, the business owner and the counterparty, or explains who approves waivers and exceptions.
6. **Metric formulas.** Metrics are listed everywhere but never defined. Examples: on-time completion rate = completed by due date ÷ due in period; notice windows missed; average days from trigger to task creation; percentage of obligations with evidence attached; register freshness after amendments; value at risk in the next 90 days.
7. **Integration and legacy systems.** Only iTechGuides and Thomson Reuters mention ERP, CRM and procurement in passing. There is no discussion of pulling dates from ERP purchase orders, matching invoices to payment obligations, pulling SLA data from a ticketing or monitoring system, systems with no API, RPA on legacy portals, or keeping a single source of truth when the register and the ERP disagree. **This is the publisher's strongest angle.**
8. **Human-review boundaries for AI extraction.** Most pages say only "AI first pass, people decide". A guide should specify which fields always need human confirmation (dates, notice periods, owners, monetary thresholds), confidence thresholds, and a sample-check rate.
9. **Keeping the register current.** Only Harvey addresses amendments, SOWs, change orders and assignments, which re-trigger extraction.
10. **Starting small.** Prioritise by risk and value (top N contracts, auto-renewals first), with a spreadsheet-first path before buying a CLM. Pages either pitch software or give arbitrary thresholds (Bind's "50 to 100" contracts, which is uncited).
11. **Supplier performance and deliverable acceptance.** Government guidance (VITA, Scotland, Queensland) covers this well, but no vendor page links obligation tracking to acceptance criteria, scorecards and remedies. Primary government sources are citable and neutral.
12. **Honest statistics.** Competitors recycle uncited or mis-attributed figures (SpotDraft's Goldman Sachs/PwC mix-up; Ironclad's "92%" and "5-9%"). A guide that cites only verified primary sources, or none, stands out.

### (b) Must-cover subtopics (appear on nearly every ranking page)
- A definition of contract obligation tracking or management, framed as the **post-signature** stage
- **Types of obligations**: payments, deliverables, SLAs and performance, reporting, insurance and compliance, renewal and termination notices
- **A central repository or register** as the foundation (spreadsheets and email as the failure mode)
- **A named owner per obligation** (plus a backup and escalation)
- **Alerts and reminders** for deadlines, with renewal and **notice periods** treated as the highest-risk dates (auto-renewal)
- **AI or automated extraction** of obligations from contract text, with human confirmation
- **Monitoring and status dashboards** (upcoming, overdue, complete, at risk)
- **An audit trail and completion records**
- **Metrics/KPIs** (compliance or completion rate, missed renewals, cycle time)
- **Consequences of missed obligations** (penalties, service credits, unwanted renewals, value leakage)
- An FAQ block (present on Ironclad, Harvey and Bind)

### (c) SERP intent mix (WebSearch proxy, not Google)
- **Head terms** ("contract obligation tracking", "contract obligation management", "how to track…", "post-signature…") are dominated by **CLM vendor blogs and glossaries**, with informational how-to framing but strong commercial investigation underneath (demo CTAs, "best tool" lists). Product documentation (Salesforce Trailhead, ServiceNow) also ranks, which signals some navigational and feature-research intent.
- **Long-tail and operational terms** ("obligations register", "supplier contract performance monitoring", "contract deliverables tracking") shift towards **government, university and procurement guidance plus ERP documentation**. That intent is practical and procedural (templates, fields, process), with little vendor content.
- "Renewal notice period tracking" is mostly **product help documentation**, a sign that people want the mechanics of the date calculation.
- Overall: informational with commercial investigation, as briefed. A vendor-neutral, template-and-formula guide sits in a gap between pitch-heavy vendor content and dry public-sector guidance.

### Fetch failures
- PwC (403 Forbidden) and Akino Labs (ECONNRESET twice) were **not analysed**.
