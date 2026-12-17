# Initial audit: /services/ai-workflow-automation

**Date:** 17 December 2026
**Scope:** content, on-page SEO, technical SEO and conversion, before any edit.
**Source of the page:** `content/services/ai-workflow-automation.ts`, rendered by the pillar template (`components/pillar/*`) through `app/services/[serviceSlug]/page.tsx`.

## How the page is built

| Part | Where it lives |
|---|---|
| Copy, sections, FAQs, hero stats, CTAs | `content/services/ai-workflow-automation.ts` (UTF-8 with BOM, LF line endings) |
| Title, meta description, canonical, Open Graph | `generateMetadata` in `app/services/[serviceSlug]/page.tsx`, read from the content file; OG image `/images/services/ai-workflow-automation/og.webp` (1200×630) |
| Breadcrumb, Service and FAQPage schema | Page route (`HubJsonLd`), `faqSchema: true` in the content file |
| Hero audit form | `PillarHero` (shared component, posts to the existing CRM endpoint) |
| Tables and cards | `PillarTable` (desktop table plus mobile cards) and `PillarProse` (bullets become cards) |
| Diagrams | 4 WebP figures with 960/1920/2560 srcset, `loading="lazy"`, width and height set |
| "Related solutions" and "Software we build for this" blocks | `lib/internal-links.ts` (shared, not changed) |

## Live versus repository

The live HTML (fetched 17 December 2026) matched the repository: same title, meta, H1, 23 H2s, Service, BreadcrumbList and FAQPage schema with 13 questions. No headline statistics, testimonials or invented case studies were on the live page. Those were removed in the 5 December rewrite.

## Problems found

### Repetition (confirmed)

| Topic | Where it appeared |
|---|---|
| Implementation phases | A "process" text section, then a separate "phase gates" table, plus a diagram of the same six phases |
| Monitoring | Phase 6 of the table, the After Launch section, and the Ways to Work table |
| Ownership and documentation | What It Delivers, After Launch, the comparison table and the FAQ |
| Failure handling | What It Delivers, Reliability, the Three Mistakes table ("no owner and no alerts") and an FAQ |
| Unsuitable workflows | The five-questions section, the Three Mistakes table and Not a Fit |

The Three Mistakes section repeated points already made by three other sections. The sibling solution page `/solutions/ai-workflow-automation` also has a five-questions section, six phase gates, an After Launch section and a Three Mistakes section, so the two pages mirrored each other in structure.

### Content gaps

- **Examples:** six one-sentence cards with no trigger, systems, AI role, approval or outcome. One detailed worked example (job to invoice).
- **Industries:** seven rows that listed workflows but not the operational problem behind them.
- **Integrations:** apps were barely named (QuickBooks and Xero in one example, HubSpot and GoHighLevel in the platform table). No explanation of how AI connects to existing systems.
- **ROI:** one paragraph with a method, no formula or worked illustration.
- **Cost factors:** AI model choice, data volume and security requirements were not named.
- **Why choose us:** a three-row "DIY, freelancer, Clickmasters" table with strengths and trade-offs, without the criteria buyers compare.
- **FAQs:** nothing on what the audit includes, what the client must provide, or what happens when tools update.

### Accuracy

- The page described the free audit as reviewing "the workflows your team runs" (plural) in three places, while `/free-automation-audit` promises a 30-minute call about one workflow.
- A re-check on primary sources (see `implementation-report.md`) found the Make retry claim incomplete. Make retries only when "store incomplete executions" is switched on, which is off by default. The Zapier Autoreplay and n8n licence wording also needed small corrections.

### SEO

| Check | Finding |
|---|---|
| Title | "AI Workflow Automation Services \| Clickmasters", 46 characters. Good, kept. |
| Meta description | 150 characters, keyword first. Fine, but did not mention monitoring or custom builds. |
| H1 | One H1 with the primary keyword. Kept. |
| H2s | 23 in the HTML (including the hero form's "Get your free automation audit" and site-wide footer headings). Logical but long. |
| Secondary keywords | 5 of 13 covered (scripted check). Missing: company, integration, consulting, CRM workflow automation, invoice and document processing wording. |
| Internal links | 37 unique internal links in the body, all working. No contextual links to CRM automation, marketing automation, AI CRM software, finance automation or AI integration services. |
| Schema | Valid. Service, BreadcrumbList and FAQPage (13 questions) all match visible content. |
| Images | Alt text present on all 4 diagrams, lazy loaded, responsive. No hero image: the LCP element is the hero paragraph. |

### Keyword ownership on this site (from `KEYWORD_OWNERSHIP_MAP.csv`)

These terms belong to other pages, so this page links to them rather than targeting them:

| Term | Owning page |
|---|---|
| "AI workflow automation" and "AI workflow automation examples" | `/solutions/ai-workflow-automation` |
| "Workflow automation ROI" | `/blog/workflow-automation-roi` |
| CRM, invoice and document automation | The matching `/solutions/*` pages |

Salesforce must not be claimed until the owner confirms delivery experience.

### Performance and accessibility (baseline)

Lighthouse 12, mobile, against the live URL from this machine:

| Metric | Result |
|---|---|
| Performance | 53 |
| LCP | 4.7 s |
| TBT | 850 ms |
| CLS | 0 |
| DOM | 3,026 elements |
| Accessibility | 97 |
| Best practices | 79 |
| SEO | 100 |

The PageSpeed Insights API refused with a daily quota error, so no field data was collected. Accessibility and best-practice failures are site-wide:
- The brand red (#ee343b) on small text is 4.04:1 contrast, below the 4.5:1 minimum.
- Microsoft Clarity sets third-party cookies.

### Conversion

- Three CTAs: hero form and button, the Ways to Work table, the closing band. No duplicates, but none stated the audit format (30 minutes, one workflow) or listed what the visitor gets.
- No proof on the page: no case study, testimonial or rating. The only case study on the site is held back by `signOff.caseStudyReady = false` and is not linked.

## Competitor findings (summary)

Full detail is in `competitor-analysis.md`. Eight agency pages were analysed:
- None gives trigger → named apps → AI role → approval → outcome for several examples.
- None lists security requirements as a cost factor.
- All eight show third-party proof, which is this page's largest gap. It cannot be closed without real, permissioned evidence.

## Limits of this audit

- **No keyword data:** no Google Search Console access in this session, and the Ubersuggest connector is not signed in. There are no search volumes, difficulty scores or ranking positions anywhere in these reports.
- **Search tool:** the web search tool is US-only and is not Google.
