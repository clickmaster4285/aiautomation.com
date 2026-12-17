# Initial audit: /services/business-process-automation

Date: 17 December 2026. This audit was written before any edit in this task.

## 1. Repository and Git state

| Item | Finding |
|---|---|
| Working directory | `d:\AI Automation` (Next.js 16.2.9, npm, Tailwind v4, TypeScript) |
| Starting branch | `seo/internal-external-link-optimization` at commit 6373bcf. That commit contains this morning's BPA, AWA and RPA work |
| Working tree at start | Clean: no uncommitted user changes to preserve |
| Feature branch for this task | `seo/bpa-audit-2026-12-17`, created from 6373bcf. Nothing committed, pushed or deployed |

## 2. Files responsible for the page

| Concern | File |
|---|---|
| Route | `app/services/[slug]/page.tsx` (shared service route; content chosen by slug) |
| Page content, metadata fields, FAQ, schema flags | `content/services/business-process-automation.ts` (code-owned, no CMS) |
| Types | `content/type.ts` (`ServiceContent`, `Section`) |
| Template | `components/pillar/PillarPage.tsx`, plus: <br>• `PillarHero.tsx` (hero, breadcrumb, CTAs) <br>• `PillarProse.tsx` (text sections) <br>• `PillarTable.tsx` (process tables and cards) <br>• `PillarCards.tsx` (the "includes" grid) <br>• `PillarToc.tsx` (contents bar) <br>• `PillarMobileCta.tsx` (sticky mobile CTA) <br>• `shared.tsx` (headings, figures) |
| Lead form | `components/products/ProductLeadForm.tsx`. Shared by the pillar, product, industry, platform, solution and about heroes. It posts to `https://crm.clickmasters.pk/api/leads` and tracks `generate_lead` |
| FAQ | `components/landingPage/FAQ.tsx` (accordion) |
| Closing CTA | `components/landingPage/CtaBand.tsx` |
| Structured data | `HubJsonLd`, driven by `faqSchema`, `schema` and `lastReviewed`: <br>• BreadcrumbList <br>• Service (with `@id`, serviceType, areaServed) <br>• WebPage (with dateModified) <br>• FAQPage |
| Related rails | `lib/internal-links.ts` (solutions and products for this slug) |
| Analytics | GTM and Microsoft Clarity in the root layout; `trackEvent` in `lib/analytics` |

## 3. Live vs local

- **The live page equals the repository.** `<main>` text is identical (50,687 characters). This morning's version (commit 6373bcf) is deployed: same title, og.jpg, 25 H2s, 105 H3s, 8 tables each rendered once, 16 FAQs.
- **Nothing in production is missing locally,** and there are no broken images or wrong CTA destinations.
- **Screenshots of the live page** were taken at 390, 820 and 1440 px for four sections: 0 console errors, and no horizontal overflow except the intended logo marquee.
- **The brief's 22-section list describes an older version of the page.** It mentions industries served, a separate phase-gate section and testimonials, and some of the platform and AI claims it lists are no longer on the page. The current page has 20 body sections, then FAQ and CTA:

| Brief's area | Current section |
|---|---|
| Hero, definition, at a glance | Hero; At a glance; What it is (with the six-part anatomy diagram) |
| Deliverables | What Our BPA Services Include (7 cards) |
| Processes we automate | 8-row table: problem / trigger and systems / what runs automatically / where a person decides, and the result. Rendered once per breakpoint |
| Rules, AI or people | One table |
| BPA vs workflow vs RPA | One table, 6 approaches |
| Systems and integrations | One table, with a connection order of preference |
| Industries served | **Not present** (no industries section on the current page) |
| Implementation process and phase gates | **Already one section** (merged this morning): six phases, each with what we do, what you approve and what you receive |
| ROI | One section; arithmetic checked below |
| Pricing | Cost section: what you pay for and to whom, what moves the cost, platform pricing with sources |
| Reliability; security and governance | Reliability, Security and Human Oversight; Financial Controls and Compliance |
| Common mistakes | 3-row table |
| Suitability; engagement options; why choose | Not a fit; Ways to Work (5 engagements); Your options (in-house / ERP built-in / ClickMasters) |
| FAQ, CTA, related | 16 FAQs; closing CTA; related links; product rail |

## 4. Existing strengths

- **Commercial intent is clear.** "Business process automation services" appears in the title, H1, intro and 5 H2s (13 times in visible text).
- **Content is specific and checked.** Regulatory and platform claims were fact-checked earlier today and carry dated sources. Examples and the ROI are labelled as illustrations.
- **No fabrication.** There are no testimonials, client names, logos, certifications or invented results on the page. The only `testimonial` match in the source is a code comment.
- **Company facts are the approved ones,** stated once: founded 2022, 1,000+ projects across the company. No 2014 date appears.
- **Technical SEO is clean:**
  - one H1, 0 duplicate headings, 44 unique internal links (0 broken)
  - 14 external sources; canonical correct; indexable
  - listed in `sitemap_services.xml`
  - FAQ schema matches the visible text

## 5. Issues found (to fix in this task)

| # | Issue | Severity |
|---|---|---|
| I1 | **Inconsistent audit offer.** The hero stat says "Free audit before anything is built", which is vague. The shared hero form says "No pitch. We reply with the steps worth automating first", which describes a different offer. The rest of the page and /free-automation-audit say it is a 30-minute call on one process | Medium |
| I2 | **The audit FAQ does not say what the audit excludes:** it is not a technical audit, needs no system access and involves no build | Low |
| I3 | **Phone field.** The placeholder "+1 555 000 0000" implies a US number. The field accepts any non-empty text, so international numbers are accepted but so is junk such as "abc". There is no hint to include a country code | Medium (shared form) |
| I4 | **The "includes" section omits testing, documentation and handover,** and does not say that scope depends on requirements (brief Phase 9) | Low |
| I5 | **Keyword gaps:** <br>• "business automation services" is used 0 times, yet it had 90 GSC impressions (15 Dec export) <br>• "customer onboarding" appears 0 times, although the linked guide is /blog/customer-onboarding-automation <br>• "document processing" appears 0 times | Low |
| I6 | **Regulatory and platform claims** need fresh primary-source verification (brief Phases 5.13–5.14). Results are in `regulatory-verification.md` and `technical-claims-verification.md` | High until verified |

## 6. Issues outside this page (reported, not changed)

| # | Issue |
|---|---|
| O1 | The global navigation shows "About Clickmasters" and "Why Choose Clickmasters" (brand spelling), and so does `og:site_name`. These are shared site-wide |
| O2 | "Book" CTAs with no scheduler: the form leads to a callback |
| O3 | The lead form has no spam protection (no honeypot or CAPTCHA). Adding it affects every lead form and the CRM, so it needs a decision |
| O4 | The contents bar renders its list twice (desktop and mobile copies) |
| O5 | Brand red on white (4.04:1) and the dark contents bar numbers fail WCAG AA contrast site-wide |

## 7. Not on the page (brief items with nothing to fix)

These items from the brief are not on the current page:
- OpenAI or Anthropic structured outputs
- OWASP
- Zapier polling intervals or Autoreplay
- Make incomplete executions or retry schedules
- testimonials or case studies
- an industries section
- a 2014 founding date

They are verified anyway in `technical-claims-verification.md`, for completeness, without adding them to the page.

## 8. ROI arithmetic (recomputed)

| Step | Calculation | Result |
|---|---|---|
| Manual time | 300 cases × 12 min | 3,600 min = 60 h a month |
| Time after automation | 300 × 3 min | 900 min = 15 h |
| Time saved | 60 − 15 | 45 h |
| Value of time saved | 45 h × $45 | $2,025 a month |
| Net monthly benefit | $2,025 − $400 running costs | $1,625 |
| Payback | $12,000 ÷ $1,625 | 7.38 months (page: "about 7.4") ✓ |
| First-year net benefit | 12 × $1,625 | $19,500 ✓ |
| First-year ROI | ($19,500 − $12,000) ÷ $12,000 | 62.5% (page: "about 63%") ✓, consistent with the formula the page states |

Every figure is labelled on the page as an assumption, not a quote or a client result.

## 9. Search Console

The only GSC data available is the user-supplied export summarised in `GSC_RPA_BPA_INVESTIGATION_2026-12-15.md` (13 Sep – 12 Dec 2026, US):
- BPA services, consultant and consulting queries: 368 impressions, 0 clicks.
- There are no positions and no page split, so cannibalization cannot be proven or ruled out.
- The window mostly measured older versions of the page.
