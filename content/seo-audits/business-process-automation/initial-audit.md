# Initial audit: /services/business-process-automation

**Date:** 17 December 2026
**Written:** before any edits

## 1. What was inspected

| Area | Location | Notes |
|---|---|---|
| Route | `app/services/[serviceSlug]/page.tsx` | `generateStaticParams`, `generateMetadata` (`withSocialDefaults`), JSON-LD via `HubJsonLd` |
| Content source | `content/services/business-process-automation.ts` | 772 lines, `template: 'pillar'`, `faqSchema: true` |
| Template | `components/pillar/PillarPage.tsx` | Hero, contents bar (rendered twice: inline below `lg`, sticky from `lg`), body sections, FAQ, CTA band, mobile CTA bar |
| Section renderers | `PillarTable` (grids with columns), `PillarCards` (features), `PillarProse` (text) | Plus `shared.tsx` (`Figure` with short alt and a "Text version" disclosure) |
| Client components | `PillarHero`, `PillarToc`, `PillarMobileCta`, shared `ProductLeadForm`, `FAQ`, `CtaBand` | |
| Form | `components/products/ProductLeadForm.tsx` | See below |
| Analytics | GTM and Clarity in `app/layout.tsx`; `lib/analytics.ts` | CTA links carry `data-cta-position` |
| Schema | `components/seo/HubJsonLd.tsx`, `lib/hub-seo.ts` | Organization and WebSite from the layout |
| Related rails | `lib/internal-links.ts` (`SERVICE_SOLUTION_LINKS`, `SERVICE_PRODUCT_LINKS`), `lib/link-graph.ts` | |
| Sitemap and robots | `app/sitemap_utils.ts` line 152, `/sitemap_services.xml`, `/robots.txt` | Page listed; robots allows it |
| Images | `public/images/services/business-process-automation/` | 4 diagrams (960/1920/2560 WebP) and `og.webp` |

**Form details** (`ProductLeadForm.tsx`):
- Fields are name, email, phone and message. Name, email and phone are required.
- Errors are shown in an element with `role="alert"`.
- The form posts to the CRM endpoint.
- On success it shows a `role="status"` message and sends the `generate_lead` event.
- It makes no response-time promise ("our team will contact you shortly").

**Live vs repository:**
- Live https://clickmastersaiautomation.com/services/business-process-automation, fetched 17 December 2026, has the same visible `<main>` text as the local build (54,762 characters each).
- The live head (title, description, canonical, og.webp) and schema (BreadcrumbList, Service, FAQPage) match too.
- No outdated or legacy content for this route exists in the repository. Earlier versions are only in git history.

## 2. Current structure

- H1: "Business Process Automation Services for Processes That Cross Teams and Systems"
- 22 body sections, then FAQ (14 questions) and the closing CTA

| # | Section (H2) | Type |
|---|---|---|
| 1 | At a Glance | prose |
| 2 | What Business Process Automation Services Cover | prose and diagram |
| 3 | What Our BPA Services Include | 7 cards |
| 4 | Business Processes We Automate, Step by Step | table, 8 rows, 4 columns |
| 5 | Example: Purchase-to-Payment | prose |
| 6 | Which Steps Should Rules, AI or People Handle? | table, 6 rows |
| 7 | Where BPA Fits Next to Workflow Automation, RPA and AI | table, 5 rows |
| 8 | Business Systems and Platforms We Integrate | table, 7 rows |
| 9 | Is This Process Ready to Automate? Five Questions | prose and diagram |
| 10 | Our BPA Process: Six Phases, Each With a Gate | prose and diagram |
| 11 | What Each Phase Delivers for Your Process | table, 6 rows, 4 columns |
| 12 | Reliability, Security and Human Oversight | prose |
| 13 | Controls, Compliance and AI Risk | prose with 14 external sources |
| 14 | How We Measure BPA ROI | prose |
| 15 | After Launch | prose |
| 16 | Three BPA Mistakes | table and diagram |
| 17 | What BPA Services Cost | prose |
| 18 | Ways to Work With Us | table, 4 rows |
| 19 | When We Are Not the Right Fit | prose |
| 20 | In-House, Built-In Tools, or Hire a BPA Company | table, 3 rows |
| 21 | Related Services and Guides | prose |

## 3. Issues found

### Duplication

**D1. Every table is in the HTML twice (high).**
- `PillarTable` renders a desktop `<table>` (`hidden md:block`) and a separate set of mobile cards (`md:hidden`) with an H3 per row.
- On this page that means 8 tables and 42 rows, plus 42 hidden H3s. 135 H3s are in `<main>`.
- Search engines see the process examples, phase table, mistakes table and engagement options twice.
- This is what the brief describes as "summary table" plus "individual descriptions" for processes, engagement options and mistakes. There are no separate written descriptions: the second copy is the mobile layout.
- **Fix:** the opt-in `singleTables` rendering built for /services/ai-workflow-automation, which renders each table once.

**D2. The implementation process is split across two sections (medium).**
- Section 10 is prose plus a six-phase diagram. Section 11 is a six-phase table.
- The diagram and the table show the same six phases and gates.
- **Fix:** one section built on the table, which carries the most detail (what we do, what you approve, what you receive). The diagram becomes redundant.

**D3. The three mistakes are shown twice in section 16 (medium).**
- The table and the `failure-modes` diagram present the same three mistakes with the same fixes.
- **Fix:** keep the table, which is accessible text, and drop the diagram.

**D4. Reliability and controls overlap (medium).**
- Section 12's "Human approval and AI checks" and section 13's "AI reading documents" repeat the same safeguard.
- Section 13 also contains platform pricing (Zapier, Make, n8n, Power Automate), which is a cost topic.
- **Fix:**
  - merge the AI safeguard into one bullet
  - move platform pricing and its sources into the Cost section
  - keep section 12 (what happens when things fail, security) and section 13 (financial controls and regulation) as distinct questions

### Content and accuracy

**C1. The five questions are only inside an image (medium).**
- Section 9 says "We ask these questions" but lists them only in the diagram. Its alt text and the "Text version" disclosure hold them.
- **Fix:** a visible numbered list.

**C2. The ROI figure contradicts the stated formula (high).**
- The page defines ROI as "benefits minus costs, divided by costs", then gives "first-year ROI is about 63%".
- 63% is (12 × $1,625 − $12,000) ÷ $12,000: it treats only the build as the cost.
- Using the page's own definition, with all first-year costs: benefits $24,300; costs $12,000 + 12 × $400 = $16,800; ROI = 44.6%.
- The other figures check out: 300 × 12 min = 60 h; 300 × 3 min = 15 h; 45 h × $45 = $2,025; −$400 = $1,625; payback $12,000 ÷ $1,625 = 7.4 months.
- **Fix:** state the formula explicitly and show the correct result.

**C3. Process examples lack the business problem and the result (medium, brief Phase 5B).**
- The columns are: systems, what runs automatically, where a person decides.
- There is no "problem today" and no "result". The trigger is implied rather than stated.

**C4. Cost types are not separated (medium, brief Phase 7).**
- Implementation fee, platform subscriptions, AI usage, monitoring, maintenance and additional development are mentioned across the Cost, After Launch and Controls sections, but never set side by side.

**C5. The audit is described three different ways (medium).**
- Cost says "We look at the processes that cost your team the most time".
- Ways to work says "A review of your processes".
- The closing CTA says "the process that costs your team the most time".
- /free-automation-audit (and the shared contact card) now says "map one of your workflows".
- None of these says what to send or what happens after the form.

**C6. The worked example puts its "illustration" label last (low).**
- The label is the final sentence. It should come first.

**C7. The comparison table's criticism is one-sided (low, brief Phase 2F).**
- The in-house trade-offs ("Mapping and documentation are often skipped… changes break it quietly") read as criticism rather than as balanced trade-offs.
- There is no "best when" guidance.

**C8. The approaches table merges AI-assisted steps and AI agents (low, brief Phase 3).**
- One row covers both. "System integration" is labelled "Data and integration".
- **Fix:** separate them so the six approaches in the brief can be told apart.

### Trust

**T1. No company facts on the page (medium).** The approved wording ("founded in 2022", "1,000+ projects delivered") is not used anywhere on this page.

**T2. No client evidence exists for this service (high, owner-dependent).**
- No testimonials, logos, certifications, awards or partnerships appear in the page or its source.
- The only case study in the repository (`content/case-studies/clickmasters-ai-lead-response-case-study.ts`) is a reference design with no measured results, and `signOff.caseStudyReady` is false.
- Nothing can be added honestly. The page correctly labels its examples and figures as illustrations.

**T3. Brand spelling (low).** The page says "Clickmasters" 5 times. The brief requires "ClickMasters", which the schema `brandName` already uses.

**T4. Out-of-scope legacy content.**
- Unsupported percentage claims ("90% reduction in onboarding time" and similar) exist in noindexed `/solutions/*/for-*` pages.
- They are not on this route and not linked from it as live links. They are reported here, not changed (different routes).

### SEO and metadata

**S1. Social image is WebP (low).** `og:image` is `og.webp`, with no `og:image:alt`. Some social platforms do not render WebP previews. The workflow page now uses a JPEG.

**S2. Description lacks the brand (low).** It has the primary keyword but no brand.

**S3. Service schema is thin (low).**
- There is no serviceType, no areaServed and no `@id`.
- There is no WebPage node with `dateModified`.
- The service area (US, UK, Pakistan) is an approved fact (`SERVICE_AREA`) but is not stated on this page. It would have to be visible before it goes into the schema.

**S4. Related rail links to noindexed pages (medium).**
- `SERVICE_SOLUTION_LINKS["business-process-automation"]` points 3 of its 4 links to noindexed `/solutions/business-process-automation/for-*` pages, which render as plain text.
- `SERVICE_PRODUCT_LINKS` includes two recruitment products (`ai-recruitment-software`, `ai-resume-screening-software`) that have little to do with BPA.

**S5. Relevant process guides are not linked (low).** Indexable guides exist for these processes but are not linked:
- purchase requisition approval workflows
- three-way invoice matching
- employee lifecycle automation
- vendor onboarding
- customer onboarding

**S6. Keywords (medium).**
- The primary term "business process automation services" is used naturally.
- The bare term "business process automation" belongs to /solutions/business-process-automation ("Business Process Automation Examples"). The RPA and workflow terms belong to their own service pages.
- Supporting terms that are missing or weak:
  - "order-to-cash" appears only once
  - "invoice approval" and "approval workflows" never appear
  - "end-to-end process automation" appears only as "end to end"
  - "business process integration" never appears
- No GSC data and no keyword tool are connected (the Ubersuggest connector is not available in this session), so there are no volumes or positions.

**S7. Headings.**
- Exactly one H1.
- No duplicate headings across levels.
- 22 body H2s make the page long. The contents bar mitigates this.

### Technical and performance

**P1. HTML weight (medium).**
- The document is 562 KB, of which 304 KB is the inline RSC payload.
- `<main>` is 211 KB, and part of that is the duplicated tables (D1).

**P2. Performance baseline.** The Lighthouse baseline is in `technical-validation.md`. On the workflow page, lab mobile LCP was shown to be a simulation artifact: the observed LCP equals FCP. That has to be checked again for this page rather than assumed.

**P3. Images.**
- All have alt text.
- The diagrams use a short alt plus a visible text version.
- Width, height and lazy loading are set.
- Nothing is broken.

### Conversion

**V1. CTA coverage.** CTAs appear in the hero (button and form), the contents bar, the mobile bar, the FAQ and the closing band. The CTA copy does not say what to send, what happens after the form, or that the audit is 30 minutes and covers one process (see C5).

**V2. Owner items.** "Book" is used with no scheduler. The phone field is required (shared form). Both are reported, not changed.

## 4. Planned fixes (implemented in this task)

| Issue | Fix |
|---|---|
| D1 | `singleTables: true` |
| D2 | Merge process and phase gates into one table section |
| D3 | Drop the duplicate mistakes diagram |
| D4 | Merge the AI bullet; move pricing to Cost |
| C1 | Visible five-question list |
| C2 | Correct the ROI statement |
| C3 | Add problem and result to each process row |
| C4 | Cost-type list |
| C5 | One consistent audit description, plus a FAQ on what happens |
| C6 | Label the illustration first |
| C7 | Balanced comparison with a "best when" column |
| C8 | Split the AI and agents rows |
| T1 | Approved company facts line |
| T3 | Brand spelling |
| S1–S3 | og.jpg, alt text, schema fields, visible service area |
| S4 | Rail fixes in `lib/internal-links.ts` (this page's entries only) |
| S5 | Contextual guide links |
| S6 | Natural supporting terms |
