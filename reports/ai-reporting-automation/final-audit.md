# Final audit: /services/ai-reporting-automation

Date: 17 December 2026.

- **Branch:** `improve/ai-reporting-automation-seo`.
- **Status:** not committed, pushed or deployed.
- **Measured:** the local production build, the dev server and the live page (baseline).

## 1. Score

**Method:** editorial judgement out of 10 per category, backed only by the evidence listed. These are not Google ranking scores. No ranking, traffic or indexing improvement is claimed: there is no Search Console data, before or after.

| Category | Initial | Final | Evidence |
|---|---|---|---|
| Content quality and accuracy | 8.0 | 9.0 | 23 claims checked on official sources. Corrected: the Panko overstatement, the privacy contradiction, Copilot capacity, Data Studio freshness, Teams wording, alert tile types. Worked example now labelled illustrative |
| On-page SEO | 9.0 | 9.5 | Score script 91 → 97/100 (only the fixed slug fails). Title and brand fixed; primary keyword in the opening and 2 H2s; density 0.25% |
| Search intent | 8.0 | 9.0 | Deliverables, approvals and "which option you need" now answer the hiring question. Informational depth stays on the solutions page (overlap 2.1%) |
| Keyword coverage | 7.5 | 8.5 | 28/30 supporting terms. "Business reports", "management reporting" and "automated client reporting" each added once, naturally. "Financial reporting automation" left to the finance product page by design |
| Originality | 8.5 | 9.0 | Seven labelled AI content layers and the number-check limit: no competitor read publishes this (competitor-analysis.md) |
| Trust and expertise | 6.0 | 6.5 | Honest AI limits, accurate provider terms, every source dated. Still capped by no client evidence, no named reviewer and unconfirmed practices (owner) |
| Internal linking | 8.5 | 8.5 | 32 internal links, 0 broken; solutions anchor matches its intent; leftover non-link removed |
| Conversion | 7.0 | 8.0 | One audit offer (30 minutes, one report) in the hero, form, cost, ways to work, FAQ and CTA. Form accepts US, UK and Pakistan numbers (14/14) |
| Technical SEO | 8.0 | 9.0 | Each grid rendered once (H3 139 → 95, DOM −12%); Service `@id`, serviceType and areaServed; WebPage `dateModified`; `og:image:alt`; duplicate numbering removed |
| Mobile experience | 8.0 | 8.0 | 390, 820 and 1440 px: 0 console errors, no overflow; Lighthouse mobile accessibility 97, CLS 0 |
| **Overall (editorial)** | **7.9** (78.5 / 10) | **8.5** (85.0 / 10) | Mean of the ten categories |

## 2. Original issues and status

| # | Issue | Status |
|---|---|---|
| A1 | Grids rendered twice in the HTML | Fixed |
| A2 | Duplicate numbering ("01 1.") | Fixed |
| A3 | "Clickmasters" in the title and body | Fixed on this page; global instances remain (section 5) |
| A4 | Audit offer described three ways | Fixed; FAQ added |
| A5 | Privacy contradiction between the security section and FAQ | Fixed |
| A6 | AI content layers not separated | Fixed |
| A7 | Worked example not labelled; steps missing | Fixed |
| A8 | Deliverables scattered; no "which option" guidance | Fixed |
| A9 | Process prose and diagram repeated the table; row limit repeated | Fixed |
| A10 | Platform facts and naming | Verified. **The brief's Looker Studio premise is outdated:** Google renamed the product Data Studio on 11 April 2026, so the page keeps "Data Studio (formerly Looker Studio)" |
| A11 | Primary keyword weak | Fixed |
| A12 | Metadata and schema gaps | Fixed |
| A13 | Dangling non-link | Fixed |
| A14 | Absolute security wording | "Read-only" qualified. The other practice promises are **for the owner to confirm** |
| A15 | No client evidence | **Open (owner).** Nothing invented |

## 3. Verified claims

All 23 are listed with their sources in platform-verification.md. The main ones:

| Claim | Source |
|---|---|
| Data Studio name and date | Google Cloud blog, 11 Apr 2026 |
| Data Studio Pro and Gemini (preview) | docs.cloud.google.com |
| Freshness | Data Studio docs |
| Power BI refresh limits, Copilot F2/P1, subscriptions, RLS, alerts | Microsoft Learn |
| Tableau subscriptions and Pulse | Salesforce/Tableau docs |
| Teams connectors retired May 2026 | Microsoft Learn, Microsoft 365 dev blog |
| Slack webhook secret | Slack docs |
| GA4 retention | Google Analytics help |
| PHE 15,841 cases | gov.uk, 4 Oct 2020 |
| Panko 86% | EuSpRIG 2000, arXiv 0802.3457 |
| Hallucination quotes | Anthropic docs; OpenAI, 5 Sep 2025 |
| Provider data terms | OpenAI API data guide, Anthropic API data retention, Gemini API terms, Azure OpenAI data privacy |
| GDPR Art 5(1)(c) and Art 28 | legislation.gov.uk |

**Partly verified:** the Tableau data-driven alert wording was confirmed only from search snippets of the help page. Re-check before relying on it.

## 4. Technical results

Full details are in testing-results.md and technical-seo-audit.md.

| Test | Result |
|---|---|
| Build | 387/387 routes, exit 0 |
| tsc, eslint | Pass |
| Form test | 14/14 (CRM intercepted, no lead sent) |
| Links | 32 internal and 18 external OK; 24 anchors OK |
| Schema | Valid; FAQ 13 visible; no duplicate ids |
| Console | 0 errors at 3 widths |
| Lighthouse, local | Mobile 60/62, desktop 85; accessibility 97/94; SEO 100; CLS 0; observed LCP under 0.9 s |

## 5. Remaining issues

**Owner confirmation needed:**
1. Any approved reporting-automation client result (case study, testimonial, measured outcome).
2. A named reviewer for the page.
3. Which BI tools, delivery channels (Tableau, Microsoft Teams) and AI providers are used on reporting projects. Open since 12 December.
4. Practices the page states as promises:
   - a co-owner added to Teams workflows
   - credentials never kept in spreadsheets
   - access removed at handover
   - log retention "for an agreed period"
   - client separation
   - the handover documentation list
5. Whether to publish a starting price. Competitors Rogue Logic (from £1,500 + VAT a month) and RaftLabs (from $15K) do.
6. Kyne: no reporting-automation provider by this name could be found. Confirm the URL if it should be compared.

**Global or shared (not changed; outside this page's scope):**

7. "Clickmasters" in nav, footer, mascot alt text and `og:site_name`; nav label "Get an Automation Consultation".
8. Mobile CTA bar says "audit of one workflow", while pages say "one process" or "one report".
9. "Book" buttons open a form, not a scheduler. No spam protection on the form.
10. Site-wide colour contrast: Lighthouse flags 22 mobile and 45 desktop elements.
11. Leftover "Looker Studio" reference in `content/Industries/marketing-agencies.ts`.

**Not possible in this session:**

12. Search Console query × page data, to confirm no cannibalization with /solutions/reporting-automation.
13. Keyword volumes (Ubersuggest connector needs re-authorising).
14. Field Core Web Vitals and INP (PageSpeed Insights quota exhausted).
15. Google's Rich Results Test.

## 6. Recommendations for the next phase

1. **Deploy,** then after 4–6 weeks export Search Console query × page data for "reporting automation services", "automated reporting services" and "AI reporting automation". Check which URL Google shows for each.
2. **Confirm items 1–4,** then remove or firm up the practice promises accordingly.
3. **Fix the global brand spelling and nav label** in one site-wide change.
4. **Consider a sample metric-dictionary entry and a redacted approval record** as visual proof of method. Both need real (redacted) material, not mock-ups.
