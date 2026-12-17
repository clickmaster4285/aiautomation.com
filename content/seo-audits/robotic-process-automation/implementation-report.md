# Implementation report: /services/robotic-process-automation

Date: 17 December 2026.

- **Branch:** `seo/internal-external-link-optimization`.
- **Status:** not committed, not deployed.
- **Source:** the page is code-owned in `content/services/robotic-process-automation.ts`. It is rendered by the shared pillar template (`components/pillar/*`, route `app/services/[slug]`).
- **Backup of the original file:** `C:\Users\pc\AppData\Local\Temp\claude\s\135392128581\scratchpad\rpa\rpa-before.ts`.

## A. Initial audit findings

The live page and the local build had identical `<main>` text (61,929 characters), so there was no drift between production and the repository.

| # | Finding | Evidence |
|---|---|---|
| 1 | **Duplicated numbering**: "01 1. Process discovery…" | The stage titles carried a manual "1."–"8." and the table component adds its own 01–08 |
| 2 | **Every table rendered twice** (desktop table plus mobile cards, each row with its own H3) | 8 tables; 162 H3s in `<main>`; 2 duplicate H3s; DOM 3,767 |
| 3 | **Process explained twice**: a prose section "How We Implement RPA" plus the table "RPA Implementation Stages" | Two H2s describing the same eight stages |
| 4 | **"Three Common RPA Mistakes" repeated other sections**, and its diagram repeated its own table | API-first: five questions, Why us, Not a fit, FAQ. Production bot: Why us, Security. Nobody watching: Managed RPA |
| 5 | **Services were one dense prose block** | No per-service systems or deliverables (brief Phase 7) |
| 6 | **The free consultation was described as "task by task"**, while /free-automation-audit offers a 30-minute call on one workflow | Inconsistent offer |
| 7 | **The cost list did not separate who is paid for what** | Phase 10 asks for licensing, development, infrastructure and support to be kept apart |
| 8 | **The fee list named "the consultation"**, which is free | Contradiction |
| 9 | **Reliability did not cover retries that duplicate transactions or partial completion** | Brief Phase 13; a real production risk |
| 10 | **Security did not mention environment separation or "no bypassing controls"** | Brief Phase 12 |
| 11 | **Platform facts out of date or imprecise** (fact-check of 15 claims on vendor pages, 17 Dec) | 10 correct. Fixed: the Automation Anywhere licensing model, Blue Prism deployment options, the OWASP list year, the exact Citrix products supported, and the Power Automate Premium prerequisite for unattended bots. UiPath's free tier is called "Community" |
| 12 | **Platform prices had no sources or check date on the page** | The pricing claims needed a dated source line |
| 13 | **Metadata**: title brand "Clickmasters", no brand in the description, og.webp with no alt | Rendered head |
| 14 | **Thin schema**: Service with no serviceType, areaServed or `@id`, and no WebPage `dateModified` | Rendered JSON-LD |
| 15 | **Brand spelling** "Clickmasters" 6 times in the copy | Brief brand "ClickMasters" |
| 16 | **Things already correct, kept as they were** | Canonical, indexable (no robots meta, no X-Robots-Tag), HTTP 200, listed in `sitemap_services.xml`, 35 internal links all resolving to indexable pages, FAQ schema matching visible text, one H1, no raw markdown |

## B. Content improvements

**Consolidated**
- The process prose and stage table are now one "Our process" table. The prose's key points (recording odd cases, testing on real past cases, supervised hypercare, timeline set in the proposal) moved into its subheading. The manual numbers were removed.
- The Common Mistakes section and its `failure-modes` diagram were removed. Each point is already covered:
  - API-first: the five questions and Not a fit
  - production build: Why us and Security
  - monitoring: Managed RPA
- The contact center section moved next to the use cases.

**Rewritten**
- **Services** is now a six-row table: Service / What the work is / Systems it works with / What you receive. It covers consulting and process discovery, bot development (attended and unattended), integration, implementation, managed RPA, and existing-bot review and repair.
- **Cost** is split into "What you pay for, and to whom" (licensing to the vendor, development to us, infrastructure, ongoing support, exception handling) and "What makes a bot cheaper or more expensive" (workflow, data quality, API availability, authentication, environment, screen change).
- **Post-launch ROI measures** were added, including bot utilization, and a dated platform pricing sources line.
- **Comparison**: 4 columns with "Best when", balanced trade-offs, and the approved company facts line.
- **Free consultation** (ways to work, hero stat, closing CTA): a 30-minute call on one process, with a bot / integration / both / leave-it answer, likely exceptions and access needed. It also says what to send and what happens next, with no obligation.

**Added (technical)**
- **Reliability:**
  - retries that could duplicate work (check for the record before repeating a create step)
  - partial completion (restart from the last finished step after a check)
  - unexpected pop-ups, timeouts and missing records named explicitly
  - exact UiPath retry defaults
- **Security:**
  - separate development, test and production environments
  - "no way around your controls"
  - credential rotation in the vault
  - incident response in the run guide
- **Managed RPA:** credential rotation, version control and documentation.

**Preserved**
- the what-RPA-is explanation and the bot-anatomy diagram
- the 9-row department use-case table (finance, HR, customer operations, sales/CRM, logistics, portals, reporting)
- the worked example, still labelled an illustration
- the five-approach comparison and five-question decision framework, including the decision diagram
- attended vs unattended, the platform table and platform selection criteria
- the security depth, GDPR and PCI DSS wording, and the EY and OWASP sources
- the ROI formulas
- Not a fit and Related

**Removed claims**
- "under an agreed service level and a monthly plan" and "response and fix targets written into the service agreement". These are now "terms agreed before go-live" and "response and fix expectations agreed in writing", because no SLA has been confirmed by the owner.

## C. SEO improvements

**Metadata**

| Item | Before | After |
|---|---|---|
| Title | Robotic Process Automation Services (RPA) \| Clickmasters | Robotic Process Automation Services \| ClickMasters (50) |
| Description | No brand (155) | "Robotic process automation services from ClickMasters: custom RPA bots for legacy systems, ERPs and portals, built, integrated and managed after an API check." (158) |

The brief's suggested description is 186 characters and would be cut off in search results, so I shortened it with the same content.

**H1.** The H1 is kept as "Robotic Process Automation Services for Legacy Systems and Portals". The brief's suggestion ("…for Business Process Automation") would compete with /services/business-process-automation for that term. It would also drop the legacy-system differentiator from the most prominent heading. The subtitle now opens with the service list (consulting, bot development, integration, managed support), and the API-first check is stated in the hero.

**Headings**
- One H1, 25 H2s (was 27), 124 H3s (was 162), 0 duplicate headings.
- Renamed H2s:
  - Why Choose ClickMasters for RPA Development
  - Our RPA Development and Implementation Process: Eight Stages
  - RPA Security, Access Control and Governance
  - Managed RPA Services: Support and Maintenance After Launch
  - Choosing the Right RPA Platform: Low-Code, Enterprise, Custom or Hybrid

**Keywords** (exact phrases in visible text, before → after)

| Term | Before | After |
|---|---|---|
| robotic process automation services | 7 | 10 (density 0.31%) |
| robotic process automation company | 0 | 1 |
| RPA development company | 0 | 1 |
| custom RPA development | 0 | 1 |
| RPA bot development | 0 | 1 |
| human-in-the-loop | 0 | 1 |
| orchestration | 0 | 2 |
| RPA consulting, implementation and integration services | present | kept |
| managed RPA services | 4 | 4 |

- **Left out on purpose:** "RPA automation solutions", "RPA process automation" and "process mining" (not a service the owner has confirmed). Adding them would be stuffing.
- **Score script:** secondary and supporting coverage 24/28 → 26/28.

**Internal links**
- 36 internal links, all resolving, none to noindexed pages.
- Added: /about/our-process (discovery stage) and /services/business-process-automation (integration row).
- The hero anchor was updated to the new process section id.

**Images**
- og.jpg (1200×630, 40 KB) replaces og.webp as the social image, with `og:image:alt`.
- The page now uses 2 diagrams. Both have alt text and a visible text version, srcset, width/height and lazy loading.
- `failure-modes-*.webp` and `process-phases-*.webp` are no longer referenced. They are left in place for the owner to delete.

**Structured data**
- Service gains `@id`, serviceType "Robotic process automation" and areaServed (US, UK, Pakistan, also stated visibly).
- New WebPage node with `dateModified` 2026-12-17.
- FAQPage 18 questions, all matching visible text. No duplicate `@id`s.
- No ratings, prices or certifications.

## D. Technical improvements

| Check | Result |
|---|---|
| HTTP status (live) | 200 |
| Canonical | https://clickmastersaiautomation.com/services/robotic-process-automation (unchanged) |
| Robots | Indexable: no robots meta, no X-Robots-Tag; robots.txt blocks only /admin, /api, /login |
| Sitemap | Listed in `sitemap_services.xml` (no change needed) |
| Rendering | All content in server-rendered HTML; HTML 602 KB → 570 KB |
| DOM elements | 3,767 → 3,327 |
| Tables | Each of the 8 tables renders once: ≤3 columns as a table from xl, 4 columns from 2xl, 5 columns as cards. ARIA table roles kept, so screen readers announce each table once |
| Mobile (390, 1024, 1440, 1600) | 0 console errors; no overflow except the intended logo marquee; sticky mobile CTA hidden at top and in the FAQ/CTA zone, visible mid-page |

**Lighthouse 12** (local production server, lab data)

| Run | Perf | Lab LCP | Observed LCP | TBT | CLS | A11y | BP | SEO |
|---|---|---|---|---|---|---|---|---|
| Before, mobile ×2 | 62 / 63 | 4.6 / 4.9 s | 0.72 / 0.91 s | 910 / 800 ms | 0 | 97 | 79 | 100 |
| Before, desktop | 86 | 0.9 s | 0.74 s | 310 ms | 0 | 93 | 78 | 100 |
| After, mobile ×3 | 59 / 59 / 59 | 4.9 / 4.7 / 4.6 s | 0.89 / 0.86 / 0.78 s | 1,070 / 1,110 / 1,200 ms | 0 | 97 | 79 | 100 |
| After, desktop ×2 | 79 / 85 | 1.2 / 0.9 s | 0.84 / 0.71 s | 400 / 320 ms | 0 | 94 | 78 | 100 |

- **The mobile score dropped slightly** (62–63 → 59). The whole difference is TBT, which comes from GTM, Clarity and framework JavaScript. TBT varied from 800 to 1,200 ms between runs, and this change adds no JavaScript and makes the DOM smaller.
- **Mobile lab LCP is a throttling simulation.** Observed LCP equals FCP, under 1 s.
- **Accessibility:** desktop 93 → 94.
- **Remaining failures are all site-wide:**
  - colour contrast, from brand red and the contents bar (22 mobile / 45 desktop, was 24 / 47)
  - target size (7)
  - Clarity third-party cookies

## E. Conversion improvements

- **Hero:** the primary CTA is unchanged ("Book a Free RPA Consultation" → /free-automation-audit). The secondary CTA now points to the merged process section. The fourth stat states the 30-minute, one-process review.
- **Consultation offer:** described the same way in the hero, Ways to work, Cost and the closing CTA, matching /free-automation-audit.
- **Closing CTA:** what to send, how we follow up, what you get, scoped proposal only if there is a fit, no obligation.
- **Service presentation:** six services in a scannable table with deliverables. Engagement names are now "Review, repair and take over existing bots" and "RPA consulting only".
- **Contact form:** the form and its submission handler are unchanged. The form renders in the hero and closing band. It was **not** submitted in testing, because a submission creates a real CRM lead.

## F. Files modified (this task)

| File | Why | Shared? |
|---|---|---|
| `content/services/robotic-process-automation.ts` | All content, metadata and schema-field changes above | Page-specific |
| `public/images/services/robotic-process-automation/og.jpg` | New JPEG social image | Page-specific |
| `content/seo-audits/robotic-process-automation/implementation-report.md` | This report | Docs |

**No shared component was changed in this task.**
- The single-render table behaviour (`singleTables` in `components/pillar/PillarTable.tsx`, `PillarPage.tsx` and `content/type.ts`) was built in the earlier AWA and BPA tasks. It is still uncommitted, so it ships together with this page.
- Only pages that set `singleTables: true` use it: AWA, BPA and now RPA.

Pre-existing uncommitted work from earlier tasks (AWA, BPA, `lib/internal-links.ts`, reports) was not touched. Most of it now shows as staged in Git, which this task did not do.

## G. Verification results

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx eslint` (page file) | Pass |
| `next build` | Exit 0, 387 pages, 0 warnings (final build after the last edit) |
| Score script (27 checks) | 97/100 before and after. The only failed check is the slug, which keeps the fixed URL |
| Overlap with siblings | BPA 3.1%, AWA 2.2%, data and integration 1.6%, IPA product 0.4% |
| Title, description, H1 unique across 375 pages | Yes |
| Metadata and canonical in built HTML | Verified |
| Schema | Parsed: BreadcrumbList, Service, WebPage, FAQPage (18, all visible), no duplicate `@id`s. validator.schema.org needs the deployed URL, so it is not run yet |
| Internal links | 36 hrefs, 0 bad. Anchor `#our-rpa-development-and-implementation-process-eight-stages` exists |
| External links | 17, all 200. docs.automationanywhere.com fails curl's local TLS handshake but returns 200 to Node fetch |
| Duplicated numbering | 0 ("1. Process" no longer in the HTML) |
| Mobile and desktop rendering | Screenshots at 390, 1024, 1440, 1600: 0 console errors |

## H. Remaining issues

**Need the owner**
1. Which RPA platforms the team actually builds on. The page stays platform-neutral and makes no partnership claim, but "we recommend a platform by fit" assumes several.
2. Whether managed RPA (hosting, monitoring, monthly terms) is offered, and on what terms. The page no longer mentions a service level.
3. Client proof: no RPA case study, testimonial or measured result exists, so none is shown.
4. A named author or technical reviewer.
5. Price ranges, if you want to publish them.
6. "Book" buttons lead to a callback form with no scheduler. The phone field on the shared form is required.
7. Delete or keep the unused `failure-modes` and `process-phases` images.

**Need deployment or external access**
- validator.schema.org and Rich Results Test on the live URL.
- Search Console: indexing, queries, CTR.
- Field Core Web Vitals: PSI quota was exhausted and there is no CrUX data.
- Search volumes: no keyword tool connected. The Ubersuggest connector needs re-authorising in the claude.ai connector settings.

**Site-wide (not changed: out of scope)**
- "Clickmasters" spelling elsewhere (`og:site_name`, nav, other pages).
- Brand-red contrast and contents-bar contrast.
- Nav target size and Clarity cookies.
- The contents bar renders its list twice.

## I. Final SEO assessment

The estimated on-page score is **9/10** (score script 97/100). This is a judgement on the checks above, not a Google ranking score.

- **Strengths:**
  - commercial intent is clear (services table, costs by payee, consultation offer)
  - the technical depth is kept and extended (duplicates, partial completion, environments)
  - platform facts re-verified with sources and dates
  - clean metadata and schema, with no duplication left in the HTML
- **Main limit:** trust evidence. There is no client proof and no named reviewer, and only the owner can supply them.

## J. Deployment recommendation

The page is ready for manual review and deployment. It has not been deployed.

Deploy it together with the uncommitted `singleTables` changes to `components/pillar/PillarTable.tsx`, `components/pillar/PillarPage.tsx` and `content/type.ts`, because the page depends on them.

After deployment:
1. Run validator.schema.org on the live URL.
2. Request indexing in Search Console.
