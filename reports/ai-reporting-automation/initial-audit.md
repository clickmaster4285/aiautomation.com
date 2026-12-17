# Initial audit: /services/ai-reporting-automation

Date: 17 December 2026. These findings were recorded during the inspection, before the first edit in this task.

## 1. Repository and Git state

| Item | Finding |
|---|---|
| Framework | Next.js 16.2.9 (App Router, Turbopack), TypeScript, Tailwind v4, npm |
| Branch at start | `seo/rpa-audit-2026-12-17`, holding the uncommitted BPA and RPA third-pass work (BPA and RPA content files, the shared `ProductLeadForm.tsx`, and reports). Some files were staged earlier in the session, not by me |
| Branch for this task | `improve/ai-reporting-automation-seo`, created on top of that state so nothing is lost. Nothing was reset, stashed or discarded. Nothing committed, pushed or deployed |
| Page source before edits | `content/services/ai-reporting-automation.ts` was identical to the last commit (6373bcf); a backup copy was kept outside the repository |

## 2. Files responsible for the page

| Concern | File |
|---|---|
| Route | `app/services/[slug]/page.tsx` (shared service route) |
| Content, metadata, FAQ, schema flags | `content/services/ai-reporting-automation.ts` (code-owned, `template: 'pillar'`) |
| Template | `components/pillar/`: `PillarPage`, `PillarHero` (with the lead form), `PillarProse`, `PillarTable`, `PillarCards`, `PillarToc`, `PillarMobileCta` |
| Lead form | `components/products/ProductLeadForm.tsx` (shared by every pillar, product, industry, platform and solution hero). Posts to the CRM endpoint and fires `generate_lead` |
| Structured data | `HubJsonLd`: BreadcrumbList, Service, FAQPage. The page does not set the optional `schema`, `lastReviewed` or `ogImageAlt` fields used on the BPA, RPA and AWA pages |
| Related rails | `lib/internal-links.ts` ("Related solutions", "Software We Build for This") |
| Diagrams | `public/images/services/ai-reporting-automation/` (report-pipeline, report-decision, process-phases, og.webp) |

## 3. Live vs local

- **The live page matches the repository.** The only difference in `<main>` is the shared form text from the uncommitted BPA pass (not deployed):
  - live: "We reply with the steps worth automating first." and "Phone"
  - local: "…free 30-minute call about one process." and "Phone, with country code"
- **No errors:** HTTP 200; 0 console errors at 390 and 1440 px; no overflow except the intended logo marquee.

## 4. Structure (live)

- 1 H1, 28 H2s (24 body sections plus form, CTA and rails), 139 H3s, 10 tables, 4 images. About 6,900 visible words.
- **Sections in order:**
  - At a glance
  - What it is (five parts and a pipeline diagram)
  - Where it fits (vs BI, integration, AI analytics)
  - Reports we automate (6 cards)
  - Worked example (agency)
  - Rules, AI or people
  - AI summaries
  - Where reports live (tools)
  - Five questions (diagram)
  - Data sources
  - Preparation and checks
  - Why checks matter
  - Metric definitions
  - Our process (text and diagram)
  - Phase gates
  - Delivery and alerts
  - Security
  - Maintenance
  - Cost
  - Ways to work
  - Not a fit
  - Comparison
  - Related
  - FAQ (12)
  - Closing CTA

## 5. Existing strengths (keep)

- **Positioning.** "Verified data first, AI-generated narrative second" is a clear rule that no competitor states (see competitor-analysis.md). Formulas calculate; AI only writes; a named person approves.
- **Technical depth:**
  - seven preparation steps with what each catches
  - metric-definition table
  - data-source methods with freshness limits
  - delivery and failure alerts
  - row-level security caveat
- **Honest scope:**
  - "Not a fit" section
  - no prices, client names, statistics about the company or certifications
  - illustrative AI draft labelled
- **Sources:** dated with primary vendor links (checked 12 December).
- **Intent split:**
  - the file header assigns "reporting automation" (bare term) to /solutions/reporting-automation and "automated financial reporting" to the finance product page
  - overlap with the solutions page is 3.1%

## 6. Issues found

| # | Issue | Brief item | Severity |
|---|---|---|---|
| A1 | **Every grid renders twice in the HTML:** a desktop table and a set of mobile cards, one hidden by CSS at each width. Screen readers, crawlers and text extractors get every table followed by the same content as cards. This is the "table followed by cards" duplication in the brief; on screen it shows once | 7 | High |
| A2 | **Duplicated numbering:** "01 1. Extract…", "01 1. Discovery…". The template numbers rows and the titles repeat the numbers (preparation steps and phase gates) | 7, 16 | Medium |
| A3 | **Brand spelled "Clickmasters"** in the title, hero text, comparison heading and comparison row (4 in `<main>`) | 15 | Medium |
| A4 | **The free offer is described three ways:** <br>• "Free audit before anything is built" (hero stat) <br>• "A review of your recurring reports" (ways to work) <br>• "We look at the reports your team builds by hand… which to automate, which to merge and which to stop" (cost, closing CTA) <br>The audit page and hero form describe a 30-minute call about one workflow. No FAQ says what the audit covers | 10 | Medium |
| A5 | **Data privacy contradiction.** <br>• Security section: "We use AI providers whose business terms say your data is not used for training." <br>• FAQ: training "depends on the provider and your settings, which we confirm during discovery." <br>• Retention is not mentioned | 6 | Medium |
| A6 | **AI layers not separated.** The AI section explains calculation first and number-checking, but does not separate source values, formula results, variances, flagged anomalies, AI narrative, possible explanations and approved recommendations. The worked example has the AI draft "likely reasons… and suggested next steps" without saying these are unverified suggestions for the reviewer | 5 | Medium |
| A7 | **The worked example is not labelled illustrative,** unlike the AI draft. It has no explicit previous-period comparison or anomaly step | 9 | Medium |
| A8 | **Deliverables are spread out** (phase table, maintenance documentation list) with no single list. The page does not say when a standard tool is enough vs when a custom pipeline, multi-source build, AI commentary or managed service is needed | 8 | Medium |
| A9 | **Repetition:** <br>• the Excel row limit appears in the tools table and in "Why checks matter" <br>• "Our process" prose and its phase diagram repeat the phase-gates table that follows | 7 | Low |
| A10 | **Platform naming and facts** need re-verification: <br>• the page says "Data Studio (formerly Looker Studio)… renamed in April 2026", whereas the brief assumes Looker Studio is current <br>• Data Studio Pro AI <br>• Power BI refresh limits and Copilot capacity <br>• Teams Workflows date <br>• Tableau terms <br>• Slack <br>• GA4 retention | 4 | Check |
| A11 | **Primary keyword weak.** "AI reporting automation services" appears twice (density 0.12%), not in the opening lines, and in one H2. "Business reporting automation", "management reporting automation" and "automated client reporting" are absent | 2 | Low |
| A12 | **Metadata and schema gaps:** <br>• no `og:image:alt` <br>• the Service node has no `@id`, `serviceType` or `areaServed` <br>• no WebPage node with `dateModified` <br>• sources dated 12 December | 12, 13 | Low |
| A13 | **Leftover text:** "reporting automation with Salesforce" in the related list is plain text, not a link (its target is a noindexed page) | 11 | Low |
| A14 | **Absolute security wording** flagged on 12 December as owner-to-confirm: <br>• read-only access for every connection (some systems cannot offer it) <br>• "never in a spreadsheet" <br>• access removed at handover <br>• log retention | 6 | Owner |
| A15 | **No client evidence** for reporting automation exists. Nothing can be added honestly | 15 | Owner |

**Score script baseline** (27 checks, built HTML): **87/100**. It fails four checks:
- primary keyword in the opening
- primary keyword in 2+ H2s
- primary density (0.12%)
- slug words (fixed URL; not changing)

**Search Console:** no access. The 15 December export covers RPA and BPA only; there is no query data for this URL.

## 7. Improvement plan

1. Turn on `singleTables` (one markup per grid; existing, tested mechanism) and remove manual numbers from row titles.
2. Fix the brand spelling; align title and description with the brief where they fit the content; add `ogImageAlt`, `schema` and `lastReviewed`.
3. Rewrite the AI summaries section around seven labelled layers, keeping its existing steps and quotes. Make the worked example illustrative and complete (eight steps).
4. Make the privacy wording consistent in the security section and FAQ, worded per provider, service, account and configuration, with official sources.
5. Use one audit offer (30 minutes, one report) everywhere, plus an FAQ on what it covers.
6. Add a "what you receive" list; turn the comparison into "which option you need" (standard tool, custom pipeline, multi-source, AI commentary, managed).
7. Merge the process prose into the phase-gates section; remove the repeated row-limit sentence.
8. Correct platform facts after verification; re-date sources.
9. Add natural keyword uses only where a sentence already needs the phrase.

**Outside scope (report only):**
- global nav "Consultation" label and "Clickmasters" spelling (nav, footer, `og:site_name`)
- mobile bar "workflow" wording
- "Book" buttons with no scheduler
- form spam protection
- site-wide contrast
