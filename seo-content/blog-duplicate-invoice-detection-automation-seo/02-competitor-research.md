# 02 — Competitor research: Duplicate Invoice Detection Automation

- Primary keyword: **duplicate invoice detection automation**
- Site: clickmastersaiautomation.com (blog)
- Research date: 16 Dec 2026
- Method: WebFetch on each URL plus WebSearch ("duplicate invoice detection", "duplicate invoice detection automation", "near duplicate invoice detection", "duplicate payment prevention accounts payable", Tipalti/Stampli/Medius). Word counts are approximate estimates from the fetch tool, not exact counts. Coverage verdicts come from the fetched page text. Where a fetch failed, that is stated and nothing is guessed.

---

## 0. Fetch status

| # | URL | Status |
|---|---|---|
| 1 | help.sap.com/docs/concur-invoice/.../is-duplicate | **Not readable.** The fetch returned only the portal shell ("SAP Help Portal / SAP Online Help"), with no body text, because the page renders in JavaScript. Two follow-up searches found no copy of the official text. **The fields the rule compares are therefore NOT confirmed from SAP's documentation.** See section 1. |
| 2 | loopfour.com/templates/invoice-duplicate-detection | 301 redirect to loopfour.ai/templates/invoice-duplicate-detection. Fetched there. |
| 3 | dost.io/blog/duplicate-payments-in-accounts-payable-... | Fetched |
| 4 | coauditor.com/resources/duplicate-payment-detection | Fetched |
| 5 | dantans.com/solutions/finance/duplicate-invoice-detection/ | Fetched |
| 6 | cloudsquid.io/learn/duplicate-payments/ | Fetched |
| + | bill.com/learning/duplicate-payments | Fetched |
| + | ramp.com/blog/accounts-payable/duplicate-invoices | Fetched |
| + | docsumo.com/blog/duplicate-invoice-detection | Fetched |
| + | medius.com/blog/duplicate-invoices/ | Fetched |
| + | stampli.com/resources/duplicate-invoice-detection/ | Fetched |
| + | docs.oracle.com/cd/A60725_05/html/comnls/us/ap/duplinv.htm (official Oracle Payables help) | Fetched |
| + | sao.wa.gov 2022 blog (Washington State Auditor's Office) | Fetched, to check the source of Bill.com's statistic |
| + | cfo.com "Metric of the Month: Detect and Prevent Duplicate or Erroneous Payments" (APQC) | Fetched, to check the source of the APQC statistic |
| x | coupa.com/blog/.../finding-duplicate-invoices-flight-ai | **403 Forbidden.** Only search snippets were seen. |
| x | tcs.com/insights/blogs/accounts-payable-automation-duplicate-detection | **403 Forbidden.** Only search snippets were seen. |
| x | apqc.org measure page (metric definition) | **403 Forbidden** |
| - | Tipalti, AppZen | No dedicated duplicate-detection page surfaced in search. Not analysed. |

---

## 1. SAP Concur Invoice "Is Duplicate" (official docs). Status: blocked

- **Official page could not be read** (JS-rendered, no body text returned). Do not state in the article what SAP's rule compares on the authority of this URL.
- The only information came from user-generated SAP Concur Community posts found by search. These are **not official** and must not be cited as SAP documentation:
  - One community answer says the duplicate check (exception code DUPINV) looks at "Vendor, Invoice number, Invoice date and Total Amount sometimes", and adds that the rule's own conditions should be checked.
  - One user reports that the rule "cannot check with the parameter of checking time period range" and checks all invoices for that vendor. Adding an invoice-date condition reportedly did not change that.
  - The expense-side "Duplicate Transaction Check" is a different rule. It works on entered fields only, not receipt images, and only within one claimant.
- **Action for writer:** before citing SAP, open the help.sap.com page in a browser and record the exact condition text. Otherwise leave SAP out.

### Official ERP doc that WAS readable: Oracle Payables (older release; no version number on the page)
- "Payables prevents you from entering an invoice with exactly the same invoice number for the same supplier."
- The page says this does not catch "the same invoice twice with different supplier names, or invoice numbers with different case (abc123 and ABC123)."
- The Invoice Audit Report "includes invoices with invoice numbers that match within a character length you specify and matching invoice dates within a date range you specify."
- **Usable as a primary source** for "a native exact check on supplier plus invoice number misses supplier-master splits and format variants". Note that it is an old Oracle Applications help page, so it should be cited as an illustration and not as current Oracle Fusion behaviour.

---

## 2. Page-by-page analysis

Legend: Y = covered, P = partial, N = not covered.

### 2.1 Loopfour: "Invoice Duplicate Detection Workflow Template" (loopfour.ai)
- H1: Invoice Duplicate Detection Workflow Template | Loopfour. No H2s. The six steps exist only in JSON-LD (HowTo schema).
- Depth: about 45 visible words. Intent: product (template landing page).
- Covers: fields (vendor, amount, invoice number, date proximity) Y; human review Y (Condition block, then Approval block); decision written back to the ledger P; pre-payment trigger on invoice arrival Y; scoring "each candidate" P (no method).
- Not covered: definitions, normalization, supplier master, recurring, credit notes, multi-entity, hash, threshold testing, SoD, metrics, worked example, roadmap.
- Stats: none.

### 2.2 Dost: "Duplicate Payments in Accounts Payable: How to Detect and Prevent Them"
- H2s: Duplicate Payments: What They Are and Why They Are More Common Than Finance Teams Realise / Duplicate Payment Causes: Where the Gaps Actually Are (H3s: multiple submission channels, manual entry errors, supplier resubmissions under different references, multiple entities or locations) / Why Manual Review Consistently Falls Short / The Controls That Actually Work (H3s: centralise intake, govern vendor master, fuzzy not just exact matching, no-PO no-pay) / How AI Catches Duplicates That Rule-Based Systems Miss / How Dost Handles Duplicate Detection in AP / FAQs / Conclusion.
- Depth: about 1,900 words. Intent: educational with a vendor section.
- Coverage: definitions P (fraud only in FAQ); fields P; exact vs near Y; normalization Y (prefixes, punctuation, leading zeros, via "INV-5521" vs "5521/OPS"); supplier master Y; recurring N; credit notes N; multi-entity P; hash N; scoring P (confidence score, method not explained); threshold testing N; false-positive or cleared-pair record N; human review Y; pre-payment P; SoD P (Dost section only); metrics N; worked example N; roadmap N.
- Stats cited (all secondary or vendor):
  - "duplicate payments cost businesses between 1 and 5% of total AP spending annually". Source: Peakflo (vendor).
  - APQC 2024 via Corpay: "top-performing organisations see 0.8% of annual disbursements go out as duplicate or erroneous payments" (secondary).
  - "29% of AP managers identify duplicate payments as a main operational difficulty". Payables Practitioner Network via Fiscaltec (secondary).
  - "Deloitte AP Controls Benchmark 2025 (via StealthAgents)": AI catches "98%" vs "63%" manual. **Third-hand aggregator; unverified. Do not reuse.**
  - AFP 2026 via Corpay: "Only 17% of organisations currently use AI to help combat payments fraud" (secondary).
  - Peakflo: automation "reduce[s] duplicate payment risk by 95 to 99%" (vendor claim).
  - "0.1 to 0.8% of invoices processed" appears near a Peakflo link, but the attribution is unclear. **Unsourced.**

### 2.3 CoAuditor: "How do you detect duplicate payments without drowning in false positives?"
- H2s: Short answer / Key facts / What is a duplicate payment, really? / What rules should you run? / How do you score flags so the team reviews the right ones first? / How do you review a flag without creating a false finding? / How do you handle false positives? / What should you do when you confirm a duplicate? / What does the process look like from payment data to recovery? / The honest limit / How CoAuditor helps / Sources / FAQ.
- Depth: about 1,500 words. Intent: educational (post-payment audit and recovery angle), short product section.
- Coverage: definitions P; fields Y (vendor, invoice no., amount, date); exact vs near Y; normalization P (dropped hyphens, suffixes, truncation named; no method); supplier master Y; recurring N; credit notes P (netted credit notes and valid reissues as false-positive reasons); multi-system P (limit section only); hash N; scoring P (four factors, no formula; thresholds "illustrative"); threshold testing N; **false positives Y (standard reason codes plus documented exclusions; the strongest competitor on this point)**; human review Y; pre-payment P (FAQ only); SoD N; metrics N (rates by rule, no formulas); worked example P; roadmap P.
- Stats cited (has a Sources section):
  - ACFE *Occupational Fraud 2026*: fraud costs "about 5 percent of revenue". This is a fraud statistic, not a duplicate-invoice statistic.
  - APQC via CFO.com: top performers "about 0.8 percent of annual disbursements are duplicate or erroneous".
  - SAP Concur: "typical duplication rate of 1.29 percent, with an average duplicate invoice value of 2,034 dollars". **Vendor data; SMB customers; Sep 2015 to Aug 2016; share of invoice count.**
  - ACFE: median fraud "ran for 12 months before detection".

### 2.4 DANTANS: "Catch the duplicate invoice before the payment run." (product page for Shodhan)
- H2s: Why duplicates get past a careful AP team (H3s: two copies two channels; a number that almost matches; one supplier two vendor codes; found too late) / Three kinds of duplicate, treated differently (exact, near, suspicious) / Eight steps, from bill received to audit log (Ingest, Normalise, Match, Detect, Exceptions, Investigate, Resolve, Audit) / More than the invoice number / What is not a duplicate (recurring billing, separate deliveries, instalments and milestones, revised invoices) / One month at a textile business / From recovery after the fact to prevention before payment / A preventive control your auditors can test / FAQ / product cards / CTA.
- Depth: about 1,300 to 1,400 words of body. Intent: **commercial product page** (India, rupee examples, GST).
- Coverage: definitions P; fields Y (supplier IDs, invoice no., date, amount, PO/GRN, history); exact vs near Y (three grades); **normalization Y (strips spaces, punctuation, prefixes, year suffixes, leading zeros)**; supplier master Y; **recurring legitimate invoices Y** (the only competitor with a dedicated "what is not a duplicate" section); credit notes P; multi-entity P; hash N; scoring P (grades and reasons, no numeric score); threshold testing P (pilot on history, no method); cleared pairs P; human review Y (side by side); pre-payment-run Y; SoD Y (maker-checker); metrics N; worked example Y (sample month: 65 bills, 4 flagged, ₹45,000 held); roadmap P (two-week pilot).
- Stats: none external. The page labels its figures as "sample data ... not client results".
- **Strongest structural competitor.** Our page must not mirror its "exact / near / suspicious" plus "what is not a duplicate" structure without adding something it lacks.

### 2.5 cloudsquid: "Duplicate payments: how to detect what exact-match checks miss"
- H2s: Why do duplicate payments happen? / Why doesn't our ERP catch them? / How do you find duplicate payments across the full population? / How do you prevent the next duplicate? / Check your own transaction history.
- Depth: about 500 words. Intent: educational, thin, with demo CTAs.
- Coverage: exact vs near Y; supplier master Y (legal-form, abbreviation, spelling variants); multi-entity/multi-ERP Y; pre-payment-run Y; human review P; everything else N.
- Stats (secondary; vendor-linked research):
  - "0.3-0.7% of AP spend, or an average of $3.5M per $1B of spend". Cited to SSON/Xelix analysis of 481M invoices, 2026. Xelix is a vendor.
  - "Median AP exception rates run at 11-14% of invoices" (SSON R&A, 2026). This is an exception rate, not a duplicate rate.
  - Sector rates: manufacturing 0.72%, healthcare 0.52%, pharma 0.45%, retail/CPG 0.44% of spend (SSON/Xelix 2026).

### 2.6 BILL: "How to prevent duplicate payments"
- H2s: What is a duplicate payment? (H3s: accidental, fraudulent examples) / How does a duplicate payment occur? / What are the risks? / How to detect duplicate payments / How to fix duplicate payments (H3s: vendors not listed twice; one source document; standardized process; AP automation) / How BILL can help / FAQ (template placeholder text only).
- Depth: about 1,200 to 1,300 words. Intent: educational, then product CTA.
- Coverage: definitions P (accidental vs fraudulent duplicate payment); supplier master Y; human review P; pre-payment P; all other items N (only "checks for duplicate invoice numbers").
- Stats:
  - Duplicate payments make up "at least 1–2%" of all payments, linked to Washington SAO. **Checked the SAO page: it says ".8 percent to 2 percent of their total payments" and attributes this to unnamed "industry experts". BILL's "at least 1–2%" misquotes its own source, and the original is itself unsourced.**
  - "lose up to $12,000" a month, via CFO Daily News. This traces back to the SAP Concur 2016 SMB estimate (about 6 duplicates × $2,034). It is an estimate, not an observed loss.
  - An unrelated TechRepublic AI-jobs citation. Unreliable.

### 2.7 Ramp: "Duplicate invoices: How to detect and prevent them"
- H2s: What are duplicate invoices? / Common causes (H3s: manual entry, system glitches, vendor communication, intentional vendor fraud, internal employee fraud) / How duplicate invoices affect your finances / How to tell if a duplicate is error or fraud / How to detect duplicate invoices (4 steps) / Best practices to prevent duplicate payments (6) / Tools to prevent duplicate invoices (incl. "Why ERP systems fall short") / How to resolve / How to recover funds / How to conduct a duplicate payments audit / Stop duplicate invoices before they start / FAQs.
- Depth: about 2,500 to 3,000 words (the longest). Intent: informational, mid-funnel product.
- Coverage: definitions P (**error vs fraud Y**; duplicate payment not formally defined); fields P; exact vs near Y; normalization P (examples "INV-100" vs "INV100", leading zero, O vs 0; no procedure); supplier master N; recurring N; credit notes N; multi-system P; hash N; scoring P; threshold testing N; cleared pairs N; human review Y; pre-payment P; SoD Y; metrics N (its FAQ on "acceptable duplicate payment rate" gives no number); worked example Y (illustrative $12,000 duplicate wire); roadmap N.
- Stats: all vendor or unsourced ("$5M+ in fraud identified", "2.4x faster" from its own customer survey, "99% accurate OCR", "86% fewer clicks", "60+ signals", "85,000+ businesses"). **None reusable.**

### 2.8 Docsumo: "Duplicate invoice detection: how it works and how to prevent duplicate payments"
- H2s: Key takeaways / How duplicate invoices get into AP (H3s: two channels; resent after late payment; replacement invoices; paid outside AP; one vendor two records; period-end rush) / How duplicate invoice detection works (H3s: exact match; near match; cross-channel check) / Why manual duplicate checks miss them / How to prevent duplicate payments / Duplicate invoice and payment detection software / The bottom line / FAQ (6).
- Depth: about 1,900 words. Intent: informational with a product pitch. **Exact keyword-match H1. Direct SERP competitor.**
- Coverage: definitions P (no fraud); fields Y (vendor, number, date, amount, optional PO); exact vs near Y; normalization P (spaces, hyphens, leading zeros, case, vendor-name mapping); supplier master Y; recurring N; credit notes P; multi-system P; hash N; scoring N; **threshold testing Y (run the rule on last year's invoices, count catches and false flags)**; cleared pairs P; human review Y; pre-payment P; SoD N; metrics N; worked example Y (NKE-9921 invoice throughout); roadmap P.
- Stats: "99%" field accuracy, "95%+" straight-through, "99%+" touchless at Valtatech. **All unsourced vendor claims.**

### 2.9 Medius: "Duplicate invoices: What are they and how to prevent them"
- H2s: What are duplicate invoices? / Why duplicate invoices happen / How do you detect a duplicate invoice before it is paid? / Where duplicate detection breaks down / AI-driven matching and what it changes / What duplicate invoices actually cost / Resolving a duplicate that has already been paid / Building controls around detection / CTA / FAQ (5, incl. "What is fuzzy matching?" and "Are duplicate invoices fraud?").
- Depth: about 1,900 words of body. Intent: informational, commercial close.
- Coverage: fields Y (vendor ID, number, date, amount, PO); exact vs near Y; normalization Y (separators, leading zeros, case; "INV-0921" vs "inv921"); supplier master Y (split vendor records); recurring P (as a false-positive risk); credit notes P; multi-system P (channels, ERP migrations, acquisitions); hash N; scoring P (banded scores; middle band goes to a reviewer; no formula); threshold testing Y (a year of invoices, catches vs false stops); cleared pairs N; human review Y; pre-payment P; SoD P (one sentence); metrics N; worked example N; roadmap N.
- Stats: none in the body. The sidebar has "87% of finance pros have ignored suspected fraud" (Medius Financial Census 2026). **Vendor survey; not relevant.**

### 2.10 Stampli: "How does duplicate invoice detection work - and how do duplicate payments happen?"
- H2s (question format): At a Glance / near-duplicate resend / same invoice by email, mail and portal / what percent are duplicates / controls at intake vs payment run / what happens after a catch / what an exact-match ERP misses / **dedupe across two entities that share vendors** / periodic duplicate audit and recovery firms / same vendor twice in vendor master / Stampli perspective.
- Depth: about 950 words. Intent: informational reference, product close.
- Coverage: fields Y; exact vs near Y; normalization N; supplier master Y; recurring P; credit notes P; **multi-entity Y** (the only competitor with a dedicated section); hash N in this article (a search snippet says Stampli's product runs a "same file name and content" check at upload; not verified on a fetched page); scoring P; threshold testing N; cleared pairs P; human review Y; **intake vs payment-run controls Y**; SoD N; metrics N; worked example P (INV-001 vs INV-001A); roadmap N.
- Stats: "a few tenths of a percent up to ~2% of AP spend", attributed to "Industry recovery-audit studies". **No study named; unsourced.**

### 2.11 Search-snippet only (not fetched; do not cite without opening)
- Coupa blog (403): says the traditional exact match on "Supplier + Invoice ID + Invoice Date + Amount" misses many duplicates; ID patterns "INV2345" vs "INV2345a" vs "INVb2345"; graph clustering for duplicate suppliers; warns that AI produces false positives and negatives. Also an anecdote about a $1.5M caught duplicate (vendor anecdote).
- TCS blog (403): "4–6% of monthly invoice inflow is duplicate and gets discarded" for organizations processing more than 100k invoices a year. This counts duplicates *received and discarded*, not duplicates *paid*. Unverified.
- Patents (USPTO/Google Patents; primary for method descriptions, not for adoption claims): US 11,763,395 / US 12,106,384 (duplicate invoice detection and management: Levenshtein distance on invoice numbers with a threshold of about 3, a subset-string check, and graph clustering); US 12,045,215 (ML-based detection on invoice pairs); US 10,810,420 / 11,450,129 (field-level similarity features plus domain rules; analyst feedback on false positives and negatives retrains the model); US 6,963,885 (identifying likely duplicates before payment). If the article uses any of these, fetch the patent text first.

---

## 3. Statistics register (what competitors cite, and how reliable it is)

| Figure | Where seen | Original source | Verdict |
|---|---|---|---|
| Top performers 0.8% of annual disbursements duplicate or erroneous; bottom performers 2% | CoAuditor, Dost (via Corpay), search | APQC Open Standards Benchmarking AP survey, reported in CFO.com "Metric of the Month", Perry D. Wiggins (APQC CFO), **3 Mar 2020**. Fetched and confirmed. Median not given in that article. Sample size not stated. | **Best available.** Cite as APQC via CFO.com, 2020, with the year. Note that it combines duplicate **and erroneous** payments and is a share of disbursement **count**. The apqc.org metric page returned 403. |
| Median 1.5% (APQC 2024) | search snippet only | secondary | Not verified. Do not use. |
| 1.29% of invoices flagged as duplicates; average duplicate $2,034; about $12,000 a month | CoAuditor, BILL (as $12,000) | SAP Concur blog, SMB customers (≤1,000 employees), Sep 2015 to Aug 2016 | Vendor data, old, SMB only, *flagged* not *paid*. Use only with all those caveats, or not at all. |
| ".8 percent to 2 percent of total payments" | SAO WA 2022 | "industry experts" (unnamed) | Government page, but the figure is unsourced. BILL misquotes it as "at least 1–2%". **Do not use "1–2% of payments".** |
| 0.3–0.7% of AP spend; $3.5M per $1B; sector rates | cloudsquid | SSON/Xelix, 481M invoices, 2026 | Vendor-sponsored research, secondary. Use only if the original report is opened and checked. |
| 1–5% of AP spend | Dost | Peakflo (vendor) | Vendor, weak. Avoid. |
| 0.1–0.8% of invoices | Dost | unclear | Unsourced. Avoid. |
| "0.1%–0.5% duplicate payments" (example given in the brief) | **not found on any page analysed** | — | No source found. Do not use. |
| 98% vs 63% catch rate ("Deloitte 2025") | Dost | via StealthAgents aggregator | Third-hand, unverifiable. **Do not use.** |
| 4–6% of monthly invoice inflow duplicate | TCS (snippet) | TCS | Not fetched (403). Measures inflow, not payments. Avoid unless verified. |
| "a few tenths of a percent up to ~2% of AP spend" | Stampli | "industry recovery-audit studies" | Unsourced. |
| 29% of AP managers; 17% use AI vs fraud | Dost | PPN via Fiscaltec; AFP 2026 via Corpay | Secondary. AFP could be checked at the source if needed. |
| ACFE about 5% of revenue lost to fraud; 12-month median duration | CoAuditor | ACFE 2026 Report to the Nations | Primary, but about **occupational fraud** and not duplicate invoices. Only usable in a clearly labelled fraud aside. |

**Rule for our article:** use at most the APQC/CFO.com 2020 figure, with its year and its "duplicate or erroneous" definition. Everything else either measures something different, is vendor-sourced, or is unsourced.

---

## 4. Gap table

Y = covered, P = partial, N = not covered. Coupa and TCS are excluded (not fetched).

| Topic | Loopfour | Dost | CoAuditor | DANTANS | cloudsquid | BILL | Ramp | Docsumo | Medius | Stampli | Covered by |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Definitions: dup invoice vs dup payment vs fraud | N | P | P | P | P | P | P | P | P | P | **nobody fully** |
| Fields compared | Y | P | Y | Y | P | N | P | Y | Y | Y | common |
| Exact vs near-duplicate | P | Y | Y | Y | Y | N | Y | Y | Y | Y | common |
| Normalization rules (format, zeros, punctuation) | N | Y | P | Y | N | N | P | P | Y | N | some; **none give an ordered rule set** |
| Supplier master duplicates | N | Y | Y | Y | Y | Y | N | Y | Y | Y | common |
| Recurring legitimate invoices | N | N | N | Y | N | N | N | N | P | P | rare (DANTANS only) |
| Credit notes / corrected invoices | N | N | P | P | N | N | N | P | P | P | **nobody fully** |
| Multi-entity / multi-system | N | P | P | P | Y | N | P | P | P | Y | few |
| Document fingerprint / hash | N | N | N | N | N | N | N | N | N | N | **nobody** |
| Similarity scoring explained | P | P | P | P | N | N | P | N | P | P | **nobody explains the maths** |
| Threshold testing on known duplicates | N | N | N | P | N | N | N | Y | Y | N | rare |
| False positives and recording cleared pairs | P | N | Y | P | N | N | N | P | N | P | rare (CoAuditor) |
| Human review | Y | Y | Y | Y | P | P | Y | Y | Y | Y | common |
| Pre-payment-run check | Y | P | P | Y | Y | P | P | P | P | Y | common |
| Separation of duties | N | P | N | Y | N | N | Y | N | P | N | few |
| Metrics with formulas | N | N | N | N | N | N | N | N | N | N | **nobody** |
| Worked example | N | N | P | Y | N | N | Y | Y | N | P | few |
| Implementation roadmap | N | N | P | P | N | N | N | P | N | N | **nobody (phased)** |

---

## 5. Defensible content gap

Every competitor says the same three things: exact matching misses duplicates, fuzzy matching catches more, and a human should review. **No page shows how to build and tune the automation as a measurable control.** The defensible gap for our article is an **implementation-level, vendor-neutral build guide**:

1. **Three distinct definitions:** duplicate invoice (same obligation received twice), duplicate payment (same obligation paid twice), and fraud (intent). Detection is designed differently for each. No competitor separates all three cleanly.
2. **An ordered normalization spec** for invoice numbers: case-fold, strip whitespace and separators, strip known prefixes and suffixes, strip leading zeros, map look-alike characters (O/0, I/1), plus vendor-name normalization and tax-ID or bank-detail match for supplier-master splits. Competitors give examples only.
3. **A document fingerprint (file hash) layer** for exact re-sends of the same PDF across channels, as a cheap first pass before field matching. **Zero competitors cover this.** Describe it as a technique, not as a claim about any vendor.
4. **Transparent similarity scoring:** show the per-field comparisons (e.g. normalized number equal or within edit distance, amount equal or within tolerance, date within N days, same supplier cluster), how they combine into a score, and how the bands route items (block / review / pass), with the "reasons" shown to the reviewer. Patents describe this. No blog explains it.
5. **Legitimate look-alikes as explicit exclusion rules:** recurring and subscription invoices, instalments and milestones, credit note plus reissued corrected invoice pairs. Only DANTANS has a section on this, and none handle credit notes properly.
6. **Threshold testing on known duplicates:** back-test on 12 months of history with seeded and known duplicates, then report catches, misses and false flags per threshold. Only Docsumo and Medius mention this, in one paragraph.
7. **Cleared-pair register:** record reviewed non-duplicates (pair ID, reason code, reviewer, date) so the same pair is not re-flagged, and audit the register itself. Only CoAuditor touches this.
8. **Metrics with formulas** (none of the competitors have any): e.g. flag rate = flagged ÷ invoices checked; precision = confirmed duplicates ÷ flags reviewed; back-test recall = known duplicates caught ÷ known duplicates in the test set; value held = sum of confirmed-duplicate amounts stopped pre-payment; review time per flag. **Formulas only. No invented benchmark values.**
9. **Two checkpoints plus separation of duties:** at intake, and again as a final sweep across the proposed payment run (including across entities and systems). The person who clears a flag should not be the person who releases payment.
10. **A phased roadmap:** baseline audit of history, then rules plus normalization, then fingerprinting, then scoring and review queue, then back-test, then go-live pre-payment, then monthly tuning.
11. **One end-to-end worked example** using clearly labelled illustrative data (e.g. "INV-00421" from "Acme Ltd" vs "inv 421" from "ACME Limited" under a second vendor ID), traced through normalization, scoring, review and the cleared-or-blocked outcome.

This fits ClickMasters' positioning (building the automation in Zapier, Make, n8n or custom code against an ERP or AP tool) and does not compete head-on with AP software vendors' "buy our product" pages.

---

## 6. Title/H1 patterns to avoid

- "Duplicate invoice detection: how it works and how to prevent duplicate payments" (Docsumo's exact H1).
- "Duplicate invoices: What are they and how to prevent them" (Medius) / "Duplicate invoices: How to detect and prevent them" (Ramp).
- "Duplicate Payments in Accounts Payable: How to Detect and Prevent Them" (Dost) / "How to prevent duplicate payments" (BILL, Stripe, NetSuite, Brex all use variants).
- "Catch the duplicate invoice before the payment run" (DANTANS H1).
- "...what exact-match checks miss" / "...what your ERP misses" (cloudsquid, Corpay).
- "...without drowning in false positives" (CoAuditor).
- Any "What is X and how to prevent it" or "How to detect and prevent X" formula. The SERP is saturated with it.
- Leading with an unsourced statistic in the title or intro (e.g. "1–2% of payments").

**Direction instead:** keep "duplicate invoice detection automation" at the start of the H1, and frame it as a build or design guide (rules, normalization, scoring, testing, metrics). Final wording belongs to the brief stage, not this file.

---

## 7. Sources consulted
- https://help.sap.com/docs/concur-invoice/concur-invoice-professional-edition-administration-guides/is-duplicate (body not retrievable)
- https://loopfour.ai/templates/invoice-duplicate-detection
- https://www.dost.io/blog/duplicate-payments-in-accounts-payable-how-to-detect-and-prevent-them
- https://coauditor.com/resources/duplicate-payment-detection
- https://www.dantans.com/solutions/finance/duplicate-invoice-detection/
- https://cloudsquid.io/learn/duplicate-payments/
- https://www.bill.com/learning/duplicate-payments
- https://ramp.com/blog/accounts-payable/duplicate-invoices
- https://www.docsumo.com/blog/duplicate-invoice-detection
- https://www.medius.com/blog/duplicate-invoices/
- https://www.stampli.com/resources/duplicate-invoice-detection/
- https://docs.oracle.com/cd/A60725_05/html/comnls/us/ap/duplinv.htm
- https://sao.wa.gov/the-audit-connection-blog/2022/paying-vendors-twice-problem-sao-offers-tips-prevent-duplicate-payments
- https://www.cfo.com/news/metric-of-the-month-detect-and-prevent-duplicate-or-erroneous-payments/656852/
- SAP Concur blog on 1.29% / $2,034 (seen via search only): https://www.concur.com/blog/article/how-much-money-your-business-throwing-away-duplicate-invoice-payments
- Community (non-official): https://community.concur.com/t5/Concur-Invoice-Forum/How-to-detect-duplicate-invoice-number-within-certain-time/m-p/16138
- 403 / not fetched: coupa.com blog, tcs.com blog, apqc.org measure page
