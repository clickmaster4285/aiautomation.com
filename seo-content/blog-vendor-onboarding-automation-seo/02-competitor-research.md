# 02 — Competitor research: vendor onboarding automation

Research date: 16 Dec 2026. Topic scope: moving a supplier from an internal request to an approved, usable supplier record.

Method and limits:
- Each page was read with WebFetch. WebFetch returns a model-produced extraction, not raw HTML, so heading levels and quotes are as reported by that extraction. Short quotes below are marked with quotation marks; anything we plan to rely on should be re-checked on the live page before use.
- Statistics are recorded only to document what competitors cite. **We will not reuse any of them.** Unsourced statistics are flagged "UNSOURCED".
- Searches run (standard mode): "vendor onboarding automation", "supplier onboarding process automation". Results were dominated by vendor pages (Stripe, Tipalti, Automation Anywhere, Ramp, Bill.com, Kissflow, PandaDoc, Tonkean, UiPath docs, Nanonets, Workday blog).

## Load status

| # | URL | Loaded |
|---|-----|--------|
| 1 | https://stripe.com/resources/more/supplier-and-vendor-onboarding | Yes |
| 2 | https://www.kognitos.com/blog/automating-supplier-onboarding/ | Yes |
| 3 | https://www.process.st/vendor-onboarding/ | Yes |
| 4 | https://www.automationanywhere.com/company/blog/vendor-onboarding-software | Yes |
| 5 | https://flowwright.com/blog/supplier-onboarding-compliance-workflow | Yes |
| 6 | https://www.coolset.com/academy/supplier-onboarding-process-how-to-set-up-clear-approval-steps | Yes |
| 7 | https://eprocurementtoolkit.org/supplier-management/supplier-onboarding-software | Yes |
| 8 | https://www.itechguides.com/how-to-choose-vendor-onboarding-software-a-buyers-guide/ | Yes |
| 9 | https://companydelta.com/blog/supplier-onboarding-process-checklist/ | Yes |
| S1 | https://www.supplychainbrain.com/general-scm/quality-metrics/blog/15875530/the-value-of-automating-the-vendor-onboarding-process | **Failed (HTTP 403)** — not retried |
| S2 | https://azbigmedia.com/business/from-bottlenecks-to-benchmarks-workflow-automation-strategies-for-safer-vendor-onboarding | Yes (replacement for S1) |
| S3 | https://smallbiztrends.com/vendor-onboarding-process/ | Yes |

---

## 1. Stripe — supplier and vendor onboarding guide

- **Title / H1:** "Supplier onboarding and vendor onboarding: A guide | Stripe" / "Supplier and vendor onboarding: A quick guide to building a better process"
- **Intent:** Informational, ending in a vendor pitch (Stripe Global Payouts).
- **H2s:** What is supplier/vendor onboarding; key steps; best practices (checklist, prequalify, centralise comms, process owner, automate, don't treat every vendor the same, expectations, first impression); what is supplier onboarding automation; how to choose software (integrations, self-serve, rules, compliance checks, one place, ease, scale); Stripe Global Payouts.
- **Stages:** need flagged and budget confirmed; vetting; data/document collection; checking data and compliance screening; contract; adding to internal systems; optional introduction to tools.
- **Info/documents:** business details, W-9 "or local equivalent", bank details, licences, certificates, proof of insurance, signed policies/code of conduct.
- **Validation:** format/missing-field checks (tax ID validity, bank format, "mismatched payment info"); separately mentions certificate tracking, licence verification, bank ownership validation, insurance verification, sanctions and ownership checks, "automated risk scoring". Not framed as a data-vs-evidence distinction.
- **Risk / classification:** No tier model. Depth scales with risk ("Don't treat every vendor the same"); one-time vendor vs major supplier example.
- **Approvals:** Routing "based on vendor type, spend thresholds, or risk level". No matrix.
- **Exceptions:** Missing fields flagged; expired and conflicting info not covered.
- **ERP / master data:** Approved vendors flow into ERP/procurement/AP; vendor IDs, payment terms, field mapping.
- **Duplicates:** Not covered.
- **Bank changes / fraud:** Ownership validation only; no change workflow, no call-back.
- **Audit trail:** "Every approval, submission, and change is tracked and time-stamped."
- **Examples:** freelance photographer vs core logistics provider; one-page "how to work with us".
- **Statistics:** "about three months on average" for a supplier search, linked to McKinsey (search time, not onboarding time).
- **RPA vs API:** RPA not mentioned; APIs only for Stripe payouts.
- **Metrics:** None for onboarding.
- **Weak / missing:** No exception design, no duplicate control, no bank-change control, no activation gating, no metrics.

## 2. Kognitos — step-by-step guide to automating supplier onboarding in your ERP

- **Title / H1:** "How to Automate Supplier Onboarding in Your ERP | Kognitos" / "A Step-by-Step Guide to Automating Supplier Onboarding in Your ERP"
- **Intent:** Vendor pitch dressed as a how-to.
- **H2s:** failure of fragmented tools; Step 1 map the process; Step 2 centralise intake; Step 3 automate validation and due diligence; Step 4 exception handling; Step 5 ERP integration; closing; FAQ.
- **Stages:** process mapping; intake/routing; validation/due diligence; exceptions; ERP vendor master creation.
- **Info/documents:** W-9 (TIN, legal name), certificate of insurance (expiry), MSA/contracts, banking information.
- **Validation:** Extraction plus external check ("Validate the TIN against the IRS database"); COI expiry monitoring. Due diligence deferred to a separate KYC article.
- **Risk / classification:** Routing by "department, spend category, or risk level"; no scoring defined.
- **Approvals:** Routed by department/spend/risk; asks "How are approvals managed?" without answering.
- **Exceptions:** Mismatched address, expired COI, unfamiliar foreign vendor → human clarifies via product's "Guidance Center", system "learns from the response". 90-day expiry alert to supplier and procurement manager. No owner/SLA/pause rules.
- **ERP / master data:** Validated data populates vendor master via "API and browser automation"; claims this guarantees "data integrity".
- **Duplicates:** Not covered.
- **Bank changes / fraud:** Not covered.
- **Audit trail:** Claims a "perfect, end-to-end audit trail" (unqualified marketing claim).
- **Examples:** W-9 TIN check; 90-day COI alert.
- **Statistics:** None.
- **RPA vs API:** Uses both ("API and browser automation") without saying when each applies.
- **Metrics:** Qualitative only.
- **Weak / missing:** Exception handling is product-specific; no activation gate; no bank-change control; over-claims ("perfect", "guarantees").

## 3. Process Street — Vendor onboarding: process, checklist, and best practices

- **Title / H1:** "Vendor Onboarding: Process, Checklist, and Best Practices" (+ brand in title tag)
- **Intent:** Informational with product pitch (workflow/compliance ops platform).
- **H2s:** what it is; why it matters; process (7 numbered H3 stages); checklist; risk tiers and approvals; challenges; best practices; software and automation; template; future; FAQs.
- **Stages:** intake and business fit; risk tiering and due diligence; document collection and validation; contracting; operational setup; launch/enablement; monitoring and renewal.
- **Info/documents:** legal and DBA names, contacts, services, expected spend, countries, system/data access; W-9 or local equivalent, tax/registration number; bank details, payment method; insurance, licences, code of conduct acknowledgement, sanctions screening "where required"; security questionnaire, SOC 2/ISO evidence, DPA.
- **Validation:** "Validate required fields before a task can be completed"; documents against defined "acceptable evidence". No explicit data-vs-evidence split.
- **Risk / classification:** Yes — six risk areas (financial, operational, security, privacy, compliance, reputational); low/medium/high tiers with more evidence/approvals as exposure grows.
- **Approvals:** Conditional routing (legal for contract exceptions, security for data access, finance for payment setup, exec for high value/high risk). No matrix.
- **Exceptions:** Names mismatched legal names, expired insurance, unsigned terms, incomplete bank data; says activation should be blocked until critical data approved. No procedure.
- **ERP / master data:** Vendor master creation, PO setup, invoice routing; no named ERP.
- **Duplicates:** Mentioned as a risk only.
- **Bank changes / fraud:** Not covered.
- **Audit trail:** "complete history of the onboarding run", "audit-ready proof".
- **Examples:** caterer vs payroll provider vs cloud software vendor vs manufacturer; local office supplier vs SaaS vendor handling customer data.
- **Statistics:** None.
- **RPA vs API:** Not covered.
- **Metrics:** Cycle time, missing-document rate, approval delays, exception volume, rejected vendors (no definitions or limitations).
- **Weak / missing:** Best-practice H3 "Separate approval from activation" is the right idea but not developed; no bank-change control; no duplicate method.

## 4. Automation Anywhere — Vendor onboarding software

- **Title / H1:** "Vendor Onboarding Software: Agentic AI, Compliance & ERP Guide" / "Vendor Onboarding Software: How Agentic AI Automates Supplier Setup, Compliance and ERP Integration"
- **Intent:** Software buyer / vendor pitch.
- **H2s:** key takeaways; what is vendor onboarding software (incl. onboarding vs TPRM, manual vs automated); process step by step; core features (AI validation, identity and bank verification, tax and sanctions, two-way ERP/AP, SAP Ariba/Coupa); how agentic AI transforms; evaluation framework; common challenges; product CTA; FAQ.
- **Stages:** registration; documents; identity and bank verification; compliance screening; risk tiering and approvals; two-way ERP sync; monitoring and maintenance.
- **Info/documents:** W-9/W-8, banking info, insurance certificates, certifications, legal entity details, TINs.
- **Validation:** AI extraction finds missing fields/inconsistencies; legal entity, TIN and account ownership checked against "authoritative sources"; TIN matching framed as avoiding IRS CP2100 notices.
- **Risk / classification:** "classified by risk level"; financial health, sanctions, adverse media; risk-based verification recommended. No tier definitions.
- **Approvals:** "risk-based workflow routing" to procurement/finance/compliance; no matrix.
- **Exceptions:** Missing docs and possible sanctions hits to human review, "documented approval decisions before vendor activation". Expiry and conflict rules not described.
- **ERP / master data:** Two-way sync with ERP/AP; SAP Ariba, Coupa; MDM alignment.
- **Duplicates:** Two-way exchange said to "help prevent duplicate records"; no matching logic.
- **Bank changes / fraud:** Ownership verification; changes "trigger updates or additional reviews"; prevents "unauthorized payment redirection". No call-back.
- **Audit trail:** "documented compliance trail".
- **Examples:** customer stories (Stanley Black & Decker, Cargill, Stant) — mostly not onboarding-specific.
- **Statistics:** "41% of enterprises" failed small-supplier relationship (attributed: supplier.io 2025 CPO Survey Report); "57% of chief procurement officers (CPOs)" cite siloed work (attributed: Deloitte 2025 CPO Survey); customer figures ($3.4M saved 2018; 80% invoice STP) are vendor case-study claims. Not verified by us.
- **RPA vs API:** Positions RPA for high-volume repeatable work, AI agents for exceptions, APIs for SAP etc. No decision rule.
- **Metrics:** None defined for onboarding.
- **Weak / missing:** Agentic-AI framing over process design; no exception ownership/pause rules; no call-back.

## 5. FlowWright — Supplier onboarding compliance workflow design guide

- **Title / H1:** "Supplier Onboarding Compliance Workflow Design Guide" (dated 1 Oct 2026 per extraction)
- **Intent:** Informational / design guide, ending in product section.
- **H2s:** what to verify; identity and scope; documents and attestations; who approves before activation; exceptions and missing evidence; systems; measuring control effectiveness; FlowWright; implementation brief; FAQ.
- **Stages:** request definition; identity vs eligibility (explicitly separated); review path; requirement matrix and evidence; review/approval/activation; exceptions; downstream handoff; measurement.
- **Info/documents:** legal and trading name, contacts, locations, start date, business owner, category, policy identifiers; scope (products, services, locations, data access, systems, processes); example evidence (registration, insurance, attestations, quality docs, security questionnaires, financials) — explicitly "from the organization's own framework".
- **Validation:** Document acceptance against an "acceptance rule"; explicit evidence states (requested, received, under review, accepted, returned, rejected, exception pending, expired). Activation depends on accepted state, "not on the presence of an upload". Little on data/format validation.
- **Risk / classification:** "standard, elevated, or specialized" review paths; path must be explainable. No scoring model.
- **Approvals:** Role-based (business owner, control owners, authorised activation approver); outcomes approve/return/reject/clarify/escalate; authority follows scope and risk.
- **Exceptions:** Best of the set — reason-specific paths (missing → supplier; conflicting identity → internal; unacceptable result → reject; urgent need → authorised exception with compensating controls); one owner, due date, next action, escalation; exception completion ≠ approval.
- **ERP / master data:** Each system keeps "ownership" of its records; procurement receives active status. No field detail.
- **Duplicates:** Only as an integration failure to surface.
- **Bank changes / fraud:** Not covered.
- **Audit trail:** requirement, reviewer, outcome, reason, "policy version or rule reference", linked resubmissions.
- **Examples:** office materials vs production components/confidential data/site access.
- **Statistics:** None.
- **RPA vs API:** Not addressed.
- **Metrics:** Strong list — first-pass completeness, return rate, exception rate, evidence aging; time to activation, review latency, queue age, reopen rate; failed handoffs, duplicate records, manual corrections, approval-to-usable time. No limitations discussed.
- **Weak / missing:** No bank-detail controls; no duplicate method; no data-validation layer; abstract, few concrete examples.

## 6. Coolset — Supplier onboarding process: how to set up clear approval steps

- **Title / H1:** "Supplier onboarding process: how to set up clear approval steps"
- **Intent:** Informational (EU compliance/sustainability angle), soft product CTA.
- **H2s:** ad hoc onboarding problem; cost of late supplier data; four baseline checks; five stages with owners/inputs/exit conditions; what to collect by tier; defined process is faster; map your last onboardings; FAQ.
- **Stages:** Intake (1 working day) → Risk tiering (2) → Collection (10) → Review and approval (3) → Contract and activation (PO block lifted). Each has owner and exit condition.
- **Info/documents:** registration extract, VAT/tax ID, bank details confirmed through a second channel, sanctions/watchlist, code of conduct, contract, DPA; Medium/High add beneficial-owner declaration, adverse media/PEP, anti-bribery, insurance, credit/financials; High adds audit/on-site; category add-ons (EUDR, packaging, IT security).
- **Validation:** Registry checks for entity data with supplier explaining mismatches; sanctions incl. owners at "50% or more"; ownership by declaration since EU BO registers are not public.
- **Risk / classification:** Yes — Low/Medium/High from criticality/substitutability, revenue at risk, regulatory exposure, spend (spend called "the least reliable"). Cites OECD and KPMG.
- **Approvals:** One named approver per area (procurement, compliance/sustainability, finance, legal), parallel; requester cannot approve own supplier; Low-risk fast lane with red-flag exits.
- **Exceptions:** Reminders (example day 3 and 7) then escalation to requesting BU; validity dates and renewal owners; registry mismatches back to supplier. Workflow pause is implicit (exit conditions), not stated as a rule.
- **ERP / master data:** Minimal — PO block lifted at activation; duplicated records across functions named as failure.
- **Duplicates:** Failure named, no method.
- **Bank changes / fraud:** **Only page with explicit call-back** — call a number from the contract or existing vendor record, never one supplied with the request; re-run before accepting any later change.
- **Audit trail:** approver name and date; first dated sanctions record; criticises email-thread approvals.
- **Examples:** EUDR, PPWR, Forced Labour Regulation timelines; audit of last five onboardings.
- **Statistics:** McKinsey 2025 survey — "around 58 percent of respondents had mapped their tier-two suppliers"; "fewer than half of them had regular direct contact". Regulatory dates (EUDR 30 Dec 2026, PPWR 12 Aug 2026, FLR 14 Dec 2027) — regulatory, not stats; not verified by us.
- **RPA vs API:** Not discussed.
- **Metrics:** Stage time limits only; no KPIs.
- **Weak / missing:** No ERP integration detail, no duplicate method, no automation design.

## 7. eProcurement Toolkit — How do you choose supplier onboarding software?

- **Title / H1:** "How do you choose supplier onboarding software? | eProcurement Toolkit" / "How do you choose supplier onboarding software?"
- **Intent:** Software buyer (independent-ish; author discloses being an Ivalua consultant).
- **H2s:** short answer; key takeaways; what it is; what it does; tool types (ERP feature, S2P module, specialist platform, verification service); why bank-detail checks decide the choice; how to choose; criteria; vendors; cost; questions.
- **Stages:** intake with existing-supplier check; self-registration; forms by type/country; automated checks; documents/questionnaires; approval; ERP record creation; audit/reports.
- **Info/documents:** company data, contacts, tax numbers, bank details; certificates, insurance, policies with expiry dates; category questionnaires.
- **Validation:** Automated checks vs company registers, tax numbers, sanctions, bank accounts; Verification of Payee (euro area, from Oct 2025) and Confirmation of Payee (UK). No data-vs-evidence split.
- **Risk / classification:** Routing by amount, category, country, risk; no formal scoring.
- **Approvals:** Routing by amount/category/country/risk; "request for more information" loop; Dynamics 365 flow example. No matrix.
- **Exceptions:** "Missing or expired documents block the supplier, not the auditor"; invalid VAT → supplier corrects → finance approves.
- **ERP / master data:** Approval creates master record, no retyping; warning sign "A nightly file with no error report"; ask what happens if ERP rejects a record.
- **Duplicates:** **Best of the set** — existing-supplier check at intake; warns against exact-name-only search; test with a slightly different spelling. Does not say review vs auto-merge.
- **Bank changes / fraud:** Block payment until verified; only authenticated supplier user requests change; different approver (separation of duties, citing GAO); warning sign if any procurement user can edit bank details. No call-back.
- **Audit trail:** "who entered, checked, approved and changed what, and when".
- **Examples:** translation agency end-to-end; German supplier with invalid VAT; bank-change demo.
- **Statistics:** FBI IC3 BEC losses "about $2.77 billion" (2024) and about $3.05 billion (2025) — attributed to FBI IC3; regulatory dates (EU 2024/886; Nacha phases 20 Mar and 19 Jun 2026). Not verified by us.
- **RPA vs API:** Not covered.
- **Metrics:** Sizing inputs only (new suppliers/month, foreign share, ERPs, bank changes/month).
- **Weak / missing:** Buyer-guide focus; process design, exception ownership and metrics thin.

## 8. iTechGuides — How to choose vendor onboarding software: a buyer's guide

- **Title / H1:** "How to Choose Vendor Onboarding Software | Buyer's Guide" / "How to Choose Vendor Onboarding Software: A Buyer's Guide"
- **Intent:** Software buyer (non-vendor).
- **H2s:** buying sequence; how to choose; what it covers; essential capabilities (intake, rules, validation and verification, integration/data model, security/SoD, audit/exceptions, lifecycle); demos; ERP/AP integration; security/compliance; cost; implementation and measurement; mistakes; questions; FAQ (incl. supplier won't use portal; protecting bank details).
- **Stages:** lifecycle from invitation → qualification → contracting → account setup → first payment → recertification → suspension → offboarding.
- **Info/documents:** legal/trading name, addresses, tax IDs, bank details, ownership, contacts, insurance, licences, signed policies, category, geography, legal entity, payment terms, expiry dates; fields marked required / conditionally required / optional.
- **Validation:** **Explicitly separates format validation from verification against an authoritative/third-party source**; each check records result, timestamp, source, reviewer action.
- **Risk / classification:** By type, category, spend, geography, entity, risk score; example tiers (low-risk domestic, strategic/high-risk, regulated, technology).
- **Approvals:** Low-risk short path vs high-risk multi-function review; parallel review, SoD, escalation, named approvers per tier.
- **Exceptions:** Defined paths for missing info, rejection, expired docs, unavailable approver; returns with reason and preserved versions; non-portal supplier route with same controls; aging reports.
- **ERP / master data:** **Most detailed** — system of record, approved-status trigger, field mappings, entity/payment-term codes, rejected-record response, one- vs two-way and conflict resolution, failed-message monitoring, retry/replay, reconciliation, owner for unmatched records; test cases incl. duplicate and bank change.
- **Duplicates:** Duplicate checks before ERP writes, cleansing before migration, duplicate report, test case. No matching mechanism.
- **Bank changes / fraud:** Role-limited visibility, SoD, dual control, "independent verification", notification, logging, masking, old-vs-new history. No explicit call-back.
- **Audit trail:** Immutable decision history, policy version at decision time, tamper-resistant logs.
- **Examples:** five demo scenarios.
- **Statistics:** Cites Stripe's ~three months (and correctly notes it measures search, not onboarding); Smartsheet on concerns (qualitative). No others.
- **RPA vs API:** Not covered.
- **Metrics:** intake-to-approval cycle time, first-pass completeness, rework rate, exception aging, time to create downstream record, expiring docs renewed on time, audit-retrieval time; baseline and compare like-for-like groups (closest any page gets to limitations).
- **Weak / missing:** Buyer framing, not an implementation walk-through; no worked example of an end-to-end supplier.

## 9. CompanyDelta — Supplier onboarding: an enterprise process and checklist

- **Title / H1:** "Supplier Onboarding Process & Checklist | CompanyDelta" / "Supplier onboarding: an enterprise process and checklist"
- **Intent:** Informational (company-data provider; soft pitch).
- **H2s:** define risk scope first; build record from evidence not self-declaration; enterprise process; procurement-to-AP handoff example; route exceptions instead of pass/fail; conditional approval after PO; automate without hiding uncertainty; changes between submission and go-live; measure control quality; Q&A.
- **Stages:** business need; legal entity resolution; evidence collection; risk assessment; decision; monitoring; plus entity reconciliation and pre-go-live change checkpoint.
- **Info/documents:** legal identity, corporate authority, ownership/control, screening context, financial context, payment setup (bank evidence, payee-name alignment, tax), operational evidence, decision record.
- **Validation:** Register matching with source/retrieval date; each document mapped to the claim it proves; notes register data does not prove a bank account belongs to the company. Closest to a data-vs-evidence distinction.
- **Risk / classification:** Tiering "must not be confused with a supplier score"; exposure-vs-evidence-quality matrix.
- **Approvals:** Approve / approve with conditions / hold and investigate / reject; receipt, review, acceptance as separate roles with timestamps.
- **Exceptions:** Missing data must not become a pass; expiry triggers reassessment; multiple candidate entities returned for clarification; unavailable sources produce explicit status; conditions have owners and due dates.
- **ERP / master data:** Vendor master is an operational output, not the decision; AP gets identity and approval scope; don't overwrite contracting entity with invoicing entity.
- **Duplicates:** Link duplicate requests before contacting supplier; duplicate detection as automation candidate. No review-vs-merge rule.
- **Bank changes / fraud:** Dual control; email instructions insufficient; finance owns payment step. No call-back.
- **Audit trail:** Detailed minimum record; "A screenshot without source context is not an audit trail."
- **Examples:** "Willow Industrial" (hypothetical) — contract, invoice and payee entities differ; critical equipment supplier with conditional initial order.
- **Statistics:** None.
- **RPA vs API:** RPA not mentioned; APIs for registry retrieval, webhooks for change events.
- **Metrics:** time to first complete submission, entity-resolution exception rate, evidence reuse, manual review by reason, conditional approval closure, post-approval change coverage; segment by country/BU/tier/reason.
- **Weak / missing:** Dense, enterprise/KYC-heavy; light on ERP activation mechanics and on SMB reality.

## S2. AZ Big Media — From bottlenecks to benchmarks (search addition)

- **Title / H1:** "From bottlenecks to benchmarks: Workflow automation strategies for safer vendor onboarding" (Lauren Hernandez, 27 Nov 2025)
- **Intent:** Informational news-style; heavily features commercial products (Vanta, Ivalua, Zapro). No sponsorship label seen — treat as possibly vendor-influenced (UNVERIFIED).
- **H2s:** hidden costs of manual onboarding; why automation is the benchmark; Strategy 1–5 (centralise, early risk checks, automate approvals, continuous monitoring, metrics); conclusion; FAQ.
- **Stages:** portal intake, tax ID check, insurance/certs, security questionnaire, risk tiering, parallel review, ERP/payables sync, monitoring, contingency.
- **Info/documents:** tax ID, bank details, insurance, security questionnaire, contract, certifications, financial/credit data.
- **Validation:** Tax ID, bank validation, sanctions, cyber ratings, credit; not separated from document checks.
- **Risk / classification:** Low/medium/high via adaptive questionnaire; fast lane for office supplies, CISO checkpoint for cloud.
- **Approvals:** Parallel legal/IT/finance; risk-based routing; no matrix.
- **Exceptions:** Workflow "pauses until the tax ID checks out"; expiry reminders; red-flag playbook ("pause new purchases"). Conflicts not covered.
- **ERP / master data:** Push to "ERP, payables, and contract tools"; no detail.
- **Duplicates:** Not covered. **Bank changes:** validation only, no call-back.
- **Audit trail:** "Every action writes to an audit trail."
- **Statistics (all recorded only, none reused):** Levvel Research 2023 "average of 25.6 days"; PayStream "as high as $250"; Zapro "about 60 percent" and "80 percent" fraud-exposure claims (vendor); AFP 2023 "71% of organizations"; Forrester TEI for Ivalua "80%" and "72 hours to about 24" (vendor-commissioned); SecurityScorecard "98 percent"; Ponemon/Bitsight 2023 "68%"; Verizon 2024 DBIR (wording ambiguous); Vanta "62 percent" (vendor); "two weeks or less" for top performers — UNSOURCED.
- **RPA vs API:** Not named.
- **Metrics:** cycle time, first-pass accuracy, cost per vendor, compliance adherence; no limitations.
- **Weak / missing:** Stat-stuffed, vendor-sourced numbers; little on master data, duplicates, bank changes.

## S3. Small Business Trends — Streamlining your vendor onboarding process (search addition)

- **Title / H1:** "Streamlining Your Vendor Onboarding Process" (John Cook, 7 Oct 2026)
- **Intent:** Informational, generic SMB content.
- **H2s:** ~19 broad H2s (what it is, typical process, challenges, automation, objectives, tools, checklist, communication, due diligence, training, monitoring, feedback, best practices, risk, compliance tech, FAQ).
- **Stages:** application/registration, documents, verification/due diligence, contract/SLAs, system setup, monitoring.
- **Info/documents:** tax IDs, business licences, certifications, W-9/W-8, bank details, legal and compliance forms.
- **Validation:** Tax ID and bank verification, "real-time validation"; not separated.
- **Risk / classification:** Tiered by inherent risk; no definitions.
- **Approvals:** Not covered. **Exceptions:** missing docs as a challenge; expired not covered.
- **ERP / master data:** Generic "seamless data synchronization". **Duplicates:** Not covered. **Bank changes:** "to prevent fraud", no controls.
- **Audit trail:** generic.
- **Statistics:** "up to 30%" faster approvals, "About 40% of companies" with approval cycles over two weeks, "up to 70%" compliance improvement — **all UNSOURCED**.
- **RPA vs API:** Not named. **Metrics:** generic, no definitions.
- **Weak / missing:** Thin, unsourced stats, odd in-body links; low quality — shows the SERP has weak informational content.

---

## Synthesis

### Common structure (present on almost every page)
- Definition of vendor/supplier onboarding and why it matters.
- A numbered stage list (5–8 stages): intake → (risk tier) → collect documents → verify/screen → approve → contract → set up in ERP/AP → monitor.
- A document checklist dominated by US examples (W-9/W-8, TIN, bank details, insurance certificate, licences, code of conduct).
- "Risk-based" depth stated as a principle, usually low/medium/high, usually without criteria.
- Routing "by spend, category, or risk" with no concrete approval matrix.
- Generic claims of "audit trail" and "ERP integration".
- A software/automation section and product CTA (7 of 11 loaded pages are from vendors).

### Gap assessment

| Gap | Assessment |
|---|---|
| (a) Data validation vs document/evidence verification | Only iTechGuides states it explicitly (format validation vs verification against an authoritative source). CompanyDelta and FlowWright get close (claim-to-evidence mapping; acceptance rules). Others blur the two. **Partial gap.** |
| (b) Submission vs verification vs approval vs activation as distinct states | FlowWright (evidence states; activation not on "presence of an upload"), Process Street ("Separate approval from activation", undeveloped), Coolset (exit conditions, PO block lifted), CompanyDelta (receipt/review/acceptance). No page gives a single clear state model a reader can copy. **Partial gap.** |
| (c) Risk-based requirements by supplier type | Coolset (tier table plus category add-ons) and Process Street (tier lists) do this; iTechGuides lists tier examples. Most others say "risk-based" without requirements. Nobody gives a compact supplier-type × requirement matrix for a typical SMB/mid-market mix (one-off service, recurring SaaS with data access, goods supplier, contractor). **Partial gap.** |
| (d) Exception-handling design (owner, does the workflow pause) | FlowWright (owner, due date, escalation, reason-specific paths) and CompanyDelta are strong; Coolset gives reminders/escalation; AZ Big Media says the workflow "pauses". No page combines: exception type → owner → paused or not → what may proceed in parallel → how it closes. **Gap.** |
| (e) Duplicate detection as review, not auto-merge | No page says this. eProcurement Toolkit warns against exact-name matching; others only name duplicates as a risk. **Clear gap.** |
| (f) Controlled activation in ERP (record blocked until approved) | Coolset ("purchase order block is lifted"), eProcurement Toolkit (missing docs "block the supplier"; "block payment until the account is verified"), Process Street (block activation). None explain how this is implemented (create record in blocked/inactive status vs create only on approval, posting/payment blocks, who lifts them). **Gap.** |
| (g) Bank-detail changes with independent call-back | Only Coolset describes a call-back to a number from the contract/existing record, never one supplied with the request. eProcurement Toolkit and iTechGuides give SoD/dual control but no call-back. Most others say nothing. **Largely a gap.** |
| (h) When RPA vs API | No page gives a decision rule. Kognitos ("API and browser automation") and Automation Anywhere (RPA for repeatable, agents for exceptions) mention both without criteria. **Clear gap.** |
| (i) Metrics with limitations | FlowWright, CompanyDelta, iTechGuides and Process Street list good metrics; only iTechGuides hints at limitations (baseline, like-for-like groups); CompanyDelta separates supplier wait from internal review. None discuss how metrics can be gamed or misread (e.g. cycle time falling because checks were skipped). **Gap.** |

### Differentiation opportunities for our article
1. **A four-state model** — submitted, verified, approved, active — with what must be true to enter each state and who can move a record forward. Present it as a simple diagram/table.
2. **Two distinct check layers** — data validation (format, completeness, cross-field consistency, register/TIN lookup) vs evidence verification (does this document prove this claim, is it current, is it for this legal entity) — with an example where data passes but evidence fails.
3. **Supplier-type requirement matrix** for a realistic mix (one-off small service, recurring SaaS with data access, goods supplier, individual contractor, overseas supplier), stating baseline vs added requirements, without claiming any legal minimum.
4. **Exception-handling table**: exception (missing, expired, conflicting, failed check, source unavailable, approver unavailable) → owner → does the workflow pause or continue in parallel → closing condition → escalation timer.
5. **Duplicate detection as a review queue**: match on tax ID/registration number, bank account, normalised name and address; flag possible matches for a human decision; never auto-merge supplier master records (explain why — payment history, open POs, different legal entities in a group).
6. **Controlled activation in the ERP**: create the record blocked for purchasing and payment (or create only on approval), who lifts each block, and what happens if the ERP rejects the write. Phrase as a pattern and verify any ERP-specific terms on vendor docs before naming them.
7. **Bank-detail change control as its own workflow**: independent call-back to a number already on file (not from the request), second-person approval, notification to the old contact, optional payment hold on first payment to new details; separate from initial onboarding. Verify any regulatory references (e.g. VoP/CoP) on primary sources first.
8. **RPA vs API decision rule**: API where the target system exposes a supported endpoint; RPA/browser automation only where no API exists, with the maintenance and audit caveats; human review where judgement is needed.
9. **Metrics with stated limitations**: e.g. cycle time split into supplier wait vs internal review; first-pass completeness; exception aging; duplicate-flag rate; bank-change verification compliance — each with a "how this can mislead" note.
10. **One worked end-to-end example** (fictional, clearly labelled) following one supplier through every state, including one exception and one duplicate flag — competitors mostly give fragments.
11. **No borrowed statistics**: the SERP leans on vendor-sourced or unsourced numbers (AZ Big Media, Small Business Trends). A stat-free, mechanism-led article is a credibility differentiator; any figure we use must come from a primary source we verify ourselves.
12. **Scope honesty**: state what automation should not decide (ambiguous identity, sanctions hits, conditional approvals), contrasting with "perfect audit trail"/"guarantees data integrity" claims on vendor pages.

### Items we could not verify
- All quotes come via WebFetch extractions, not raw HTML; heading levels and exact wording should be spot-checked before quoting.
- No competitor statistic or regulatory date above was checked against its primary source.
- SupplyChainBrain article (search result) returned HTTP 403 and was not reviewed.
- AZ Big Media sponsorship status is unknown.
