# Second-pass audit: /services/ai-workflow-automation

**Date:** 17 December 2026
**Written:** before any second-pass edits

## What was compared

- **Repository:** commit 3f54169, clean working tree, built with `next build`.
- **Live:** https://clickmastersaiautomation.com/services/ai-workflow-automation, fetched on 17 December 2026.
- **Result:** the visible text inside `<main>` is identical on live and local (55,103 characters each). Live also serves the round-2 head tags and schema (og.jpg, Service with Country `areaServed`, WebPage node). Everything below applies to both.

## Files inspected

| File | Role |
|---|---|
| `app/services/[serviceSlug]/page.tsx` | Route, `generateMetadata`, JSON-LD props |
| `content/services/ai-workflow-automation.ts` | All page copy, metadata, FAQ |
| `components/pillar/PillarPage.tsx` | Section loop, contents bar, FAQ, CTA band, mobile CTA bar |
| `components/pillar/PillarTable.tsx` | Renders every section that has `columns` |
| `components/pillar/PillarHero.tsx` | Client component: hero, H1, audit form, marquee |
| `components/pillar/PillarProse.tsx`, `shared.tsx` | Prose sections, figures (short alt plus "Text version of this diagram") |
| `components/pillar/PillarToc.tsx`, `PillarMobileCta.tsx` | Client components |
| `components/seo/HubJsonLd.tsx`, `lib/hub-seo.ts` | BreadcrumbList, Service, WebPage, FAQPage |
| `lib/internal-links.ts` | Related-solutions and software rails under the page |
| `lib/company-facts.ts`, `content/services/homepage.ts` (`signOff`) | Approved company facts and owner sign-offs |
| `content/case-studies/*` | The only case study in the repository |

## Issues found

### 1. Every table is in the HTML twice (high)

**Evidence:** `components/pillar/PillarTable.tsx` renders each grid twice:
- a desktop `<table>` (`hidden md:block`)
- a set of mobile cards (`md:hidden`)

Both copies are always in the HTML, and CSS hides one of them. The page has 7 tables with 43 rows:

| Table | Rows |
|---|---|
| What we build | 8 |
| By industry | 7 |
| Rules vs AI | 6 |
| Platforms | 5 |
| Ways to work | 5 |
| Why choose | 6 |
| Process | 6 |

**Effect:**
- **Size:** about 37.6 KB of extra markup, plus the same content again in the inline RSC payload.
- **Headings:** 43 extra H3s, one per mobile card. Of the page's 123 H3s, 43 are hidden duplicates on desktop.
- **Links:** every link inside a table cell appears twice.
- **Search engines:** they see each table's text twice.

**Check of the brief's "summary vs detailed" pairs:** none of these topics has a separate detailed version on the page:
- workflow examples
- industries
- six phases
- differentiation
- engagement models

Each has one table and nothing else. The repetition the brief suspected is this double rendering, not duplicated writing.

### 2. Tables are cramped from 768 px to about 1,400 px (medium)

**Evidence:**
- The tables switch to table layout at `md` (768 px).
- From `lg` (1024 px) the content column also leaves a 16–20 rem gutter for the contents bar.

Approximate width available for a table:

| Viewport | Table width | Note |
|---|---|---|
| 820 px | about 640 px | |
| 1024 px | about 524 px | Narrower than at 820 px |
| 1280 px | about 659 px | |
| 1440 px | about 793 px | |

**Effect:** the 4-column tables ("What we build" and "Why choose") wrap to 3–6 words per line. Screenshot `s820-Why_Choose.png` from round 2 shows this.

### 3. Brand spelling (medium)

**Evidence:**
- The brief requires "ClickMasters".
- The page copy, title and og:image:alt use "Clickmasters" (17 times inside `<main>`).
- The structured data already uses "ClickMasters" (`brandName` in `lib/company-facts.ts`).

**Site-wide:** the rest of the site uses "Clickmasters" about 1,850 times in code (nav, footer, shared form, other routes), against 14 uses of "ClickMasters".

**Fix in this pass:** only this page's own copy changes. Shared components and other routes would need a separate, site-wide decision.

### 4. Deliverables are spread out, and support types are not separated (medium, Phase 4)

**Where the deliverables are now:**
- The "What it is" list has 5 deliverables: mapped process, build, failure handling, record, documentation and ownership.

**Not in that list:**
- Discovery
- AI configuration and validation
- Testing before launch
- Monitoring and maintenance

These appear only in the Process table, the Reliability section or the FAQ.

**Support types:** nowhere does the page separate these four kinds of work:
- initial implementation
- monitoring
- maintenance
- building additional workflows

The After Launch section has one sentence that mixes them: "We can watch these measures, fix failures, adapt workflows when your apps change and build the next one".

### 5. Repeated explanations (low)

| Topic | Where it is explained |
|---|---|
| Ownership and handover | At a glance, What it is, Why choose (Handover), and the "Who owns" and "Change ourselves" FAQs |
| Retries, alerts and logs | Hero chip, What it is, Why choose, Reliability, After launch, "Will it break" FAQ |
| Human approval | At a glance, Rules vs AI, Five questions, Worked example, Why choose, AI-mistakes FAQ |

Most of these explain the topic from a different angle: a summary, a comparison, the method or a direct question. The FAQ "What do AI workflow automation services include?" repeats the "What it is" list almost item by item.

### 6. Trust evidence (high, owner-dependent)

**What exists:**
- **No testimonial, rating or client result** for this service anywhere in the repository.
- **One case study:** `content/case-studies/clickmasters-ai-lead-response-case-study.ts`. It is a reference design for a prospective client's brief, with no measured results. `signOff.caseStudyReady` in `content/services/homepage.ts` is `false`, so it cannot be used as proof.
- **Diagrams:** the page's own diagrams (workflow anatomy, five questions, process phases) are real assets and are already used. There are no screenshots of real client workflows.

**Owner sign-offs** (`signOff` in `content/services/homepage.ts`):
- `ownershipTerms` (S-7) and `supportAfterLaunch` (S-9) are still `false`.
- This page's ownership wording matches the separately approved homepage FAQ ("You do. The workflows, accounts and documentation are handed over to you") and `OWNERSHIP` in `content/about.ts`.
- This page says support is "agreed per project", which does not claim it is offered on every project.
- Both are therefore consistent, but should not be strengthened.

**What can be improved without new evidence:** the "Why choose" table has no row for how AI steps are configured and checked. That is the page's main technical difference.

### 7. Meta description and keywords (low)

**The description suggested in the brief:**
- does not contain the primary keyword phrase "AI workflow automation services"
- uses generic wording ("streamlines operations")

**The current description** has the primary keyword and the differentiators found in the SERP research (`evidence/serp-competitor-research-2026-12-17.md`): platforms named, and human approval. It lacks the brand.

**Cannibalization check** (indexable titles that contain "workflow"):

| Page | Title | Intent |
|---|---|---|
| /solutions/ai-workflow-automation | "Examples and Use Cases" | Examples |
| /products/.../ai-workflow-automation-software | "Software Across Apps" | Software |
| /products/.../enterprise-workflow-automation | "Enterprise Workflow Automation That Holds Up" | Enterprise |
| /services/business-process-automation | | Cross-team processes |
| This page | | Done-for-you service |

No other indexable page targets "services". All 18 `/solutions/ai-workflow-automation/for-*` and `with-*` pages are noindexed.

**No search data:** there is no GSC export or keyword tool in this session, so there are no volumes, impressions or positions.

### 8. Internal links (low)

- 49 unique internal links in `<main>`, all 200, none noindexed (round 2 check).
- `/blog/bpa-vs-rpa-vs-workflow-automation` exists, is indexable, and is not linked, although the "What it is" section draws exactly that distinction.
- **ERP automation:** no page exists, so nothing can be linked.

**Brief topics already linked:**
- AI CRM (/products/ai-sales-crm/ai-crm-software)
- AI agents (/solutions/ai-agents, /services/ai-agent-development)
- BPA
- Marketing automation
- Document automation
- Finance automation (/products/ai-finance-accounting)
- AI integration services

### 9. Performance: lab LCP is a simulation artifact (information)

**Lighthouse 12, mobile, local production build:**

| Measure | Value |
|---|---|
| Simulated LCP | 4.5–4.8 s |
| Observed LCP in the same traces | 0.88 s and 1.06 s |
| Observed FCP | Equal to observed LCP |

The LCP element is the hero paragraph, and it paints at first paint. A separate Chrome run with 4× CPU throttling recorded LCP at FCP on the same element.

**What drives the simulated figure:**
- Main-thread work: parsing the document's inline scripts (1,468 ms bootup on the document)
- Google Tag Manager (558 ms blocking)
- Clarity (237 ms)
- Framework chunks

**Document size:** 523 KB, of which 282 KB (54%) is the inline RSC payload.

**Already in place:** the hero has no opacity-0 entrance, and images are lazy-loaded with width and height. There are no layout shifts (CLS 0).

**Fix on this page:** the duplicated table markup (issue 1).

**Not this page:**
- Analytics scripts must stay (do not break analytics).
- The RSC payload is how the App Router works.

**No field data:** the PageSpeed Insights quota is exhausted, so no field data (CrUX) is available.

### 10. Contents list rendered twice (low, shared)

`PillarPage` renders `PillarToc` twice: inline below `lg` and in the sticky gutter from `lg`. That is 2 × 20 hash links. The two layouts behave differently (one collapsible, one sticky), so merging them would mean redesigning a shared component. Not changed.

## Checked and found correct (no action)

- **Head:**
  - Title "AI Workflow Automation Services | Clickmasters"
  - Description (156 characters)
  - Canonical is this URL
  - No robots noindex
  - og:image is a 1200×630 JPEG, with og:image:alt and a twitter image
- **Headings:** one H1, 23 H2s, no skipped levels, no duplicate headings.
- **Images:** all have alt text. Long diagram descriptions sit in a visible "Text version" disclosure, by design (`splitAlt` in `components/pillar/shared.tsx`).
- **Schema:** 4 nodes, each with an `@id` and none duplicated (Organization, WebSite, Service, WebPage), plus BreadcrumbList and FAQPage. The FAQPage has 15 questions that match the visible FAQ. The Service has serviceType and areaServed.
- **CTAs:**
  - hero form
  - hero button
  - contents-bar button
  - mobile sticky bar
  - FAQ CTA
  - closing CTA band

  All lead to /free-automation-audit. The shared form was not submitted, because a test would create a real CRM lead.
- **Illustrations:** the worked example, the ROI numbers and the eight workflows are labelled as illustrations, not client results.
