# Initial audit: /services/robotic-process-automation

Date: 17 December 2026. These findings were recorded during the inspection, before the first edit in this task.

## 1. Repository and Git state

| Item | Finding |
|---|---|
| Working directory | `d:\AI Automation` (Next.js 16.2.9, npm, Tailwind v4, TypeScript) |
| Branch at start | `seo/bpa-audit-2026-12-17` |
| Last commit | 6373bcf. It holds this morning's RPA, BPA and AWA work, and the RPA page in it is deployed |
| Uncommitted changes at start | The BPA third pass, not yet committed: <br>• `content/services/business-process-automation.ts` <br>• `components/products/ProductLeadForm.tsx` (shared form: international phone check and hero offer line) <br>• `reports/business-process-automation/*` <br>Some of these files were staged during the session, not by me. All were preserved: nothing was reset, stashed or discarded |
| Branch for this task | `seo/rpa-audit-2026-12-17`, created on top of that state, so the BPA work and the form fix carry over. Nothing committed, pushed or deployed |

## 2. Files responsible for the page

| Concern | File |
|---|---|
| Route | `app/services/[slug]/page.tsx` (shared service route) |
| Content, metadata, FAQ, schema flags | `content/services/robotic-process-automation.ts` (code-owned) |
| Template | `components/pillar/` <br>• `PillarPage` <br>• `PillarHero` (with `ProductLeadForm`) <br>• `PillarProse` <br>• `PillarTable` (single render per breakpoint via `singleTables`) <br>• `PillarToc` <br>• `PillarMobileCta` <br>• `shared.tsx` |
| Lead form | `components/products/ProductLeadForm.tsx`. Shared; posts to the CRM endpoint and fires `generate_lead` |
| FAQ / closing CTA | `components/landingPage/FAQ.tsx`, `CtaBand.tsx` |
| Structured data | `HubJsonLd`: BreadcrumbList, Service (`@id`, serviceType, areaServed), WebPage (`dateModified`), FAQPage |
| Related rails | `lib/internal-links.ts` |
| Header, footer, nav | Root layout and `components/landingPage/*`. Not touched |
| Analytics | GTM and Clarity in the root layout; `trackEvent` (`lib/analytics.ts`) |

## 3. Live vs local

- **The live page equals commit 6373bcf.** The page source is unchanged from the commit, and the title, headings, tables and FAQ match.
- **The only `<main>` text difference** is the shared form from the uncommitted BPA pass, which is not deployed. Live: "No pitch. We reply with the steps worth automating first." and "Phone". Local: "…free 30-minute call about one process." and "Phone, with country code".
- **Nothing was missing, broken or misdirected:** no missing sections, broken links, wrong CTA destinations or rendering differences.
- **Responsive check:** at 390, 1024, 1440 and 1600 px earlier today: 0 console errors, no overflow except the intended logo marquee. Every table renders once per breakpoint.

## 4. Mapping the brief's 24 areas to the current page

The brief's list partly describes the page before this morning's pass. Ten detailed use-case entries and a separate implementation-phase section no longer exist.

| Brief area | Current page |
|---|---|
| Hero, overview, at a glance | Hero; At a glance; What RPA is (with the bot-anatomy diagram) |
| RPA services | 6-row table: what the work is / systems / what you receive |
| Ten use cases (table plus detailed entries) | One 10-row table: manual task / what the bot does / systems / sent to a person. **There are no separate detailed entries, so no duplication.** A separate "RPA in the Contact Center" section is in effect an eleventh use case |
| Worked example | Supplier portal into legacy ERP, labelled as an illustration |
| RPA vs API vs AI; suitability | 5-approach table; five questions; "not a fit" |
| Attended vs unattended | 5-row table (start, where it runs, good for, what it needs, example) |
| Platforms | Platform table with list prices; "Choosing the Right RPA Platform" |
| Industry applications | Inside the use cases and the "What RPA is" section (insurers, banks, healthcare) |
| Methodology and phases | **Already one section:** eight stages, each with what happens / what you provide / deliverable |
| Security, reliability | Two sections: security and access control; "Why a Good Bot Stops Instead of Guessing" |
| Common mistakes | Removed this morning; the content is covered in other sections |
| Managed RPA, pricing, ROI | Managed RPA section; cost and ROI section (no fee figures) |
| Engagement options, why ClickMasters, comparison | Ways to work; Why choose; comparison with "Best when" |
| Related, FAQ, CTA | Related services and guides; 18 FAQs; closing CTA |

## 5. Existing strengths

- **Clear positioning.** The H1 ("Robotic Process Automation Services for Legacy Systems and Portals") is strong. The API-first check appears in the hero text, the first hero stat, the five questions, Why choose, Not a fit and the FAQ.
- **Platform facts verified this morning** on vendor pages, with sources and a check date. The cost section separates platform licensing, implementation, infrastructure and support.
- **Reliability and security depth:**
  - business vs system exceptions
  - retries that could duplicate work
  - partial completion
  - credential vaults, separate environments, no bypassing of controls
- **No fabrication:** no testimonials, client names, logos, certifications, partnerships or results.
- **Technical SEO:**
  - title "Robotic Process Automation Services | ClickMasters"; meta description 158 characters
  - canonical correct; indexable; listed in `sitemap_services.xml`
  - one H1, 0 duplicate headings, 35 internal links all OK, 17 external sources
  - FAQ schema matches the visible text

## 6. Issues found

| # | Issue | Brief item | Severity |
|---|---|---|---|
| R1 | **The free offer has three names:** <br>• "Book a Free RPA Consultation" (hero and CTA buttons) <br>• "free review" (hero stat) <br>• "free consultation" (4 places in the body) <br>But the destination, nav, contents bar, mobile bar and form all say "free automation audit". There is no FAQ on what the session includes and excludes | 7 | Medium |
| R2 | **The 2016 EY statistic** ("30 to 50% of initial RPA projects fail") is presented without its age being obvious to a reader. It is ten years old | 4 | Medium |
| R3 | **Generalised freelancer wording:** "Monitoring, credentials and fixes… are often outside the engagement" | 6 | Low |
| R4 | **Use-case rows state no expected benefit** (brief Phase 5 asks for one) | 1 | Low |
| R5 | **"RPA in the Contact Center"** is a separate H2 for what is one more use case, adding a navigation section (25 H2s) | 1–2 | Low |
| R6 | **Shared form:** US-style phone placeholder, no format check. Already fixed in the uncommitted BPA pass, carried over | 8 | Medium (shared) |
| R7 | **Keyword phrasing:** <br>• "RPA service provider" and "legacy system automation" are not used <br>• "RPA company", "RPA consulting company", "RPA automation solutions", "portal automation" and "ERP automation" are also absent, but the page covers them in substance | — | Low |
| R8 | **Platform information** needs re-verification for the terms the brief lists: UiPath product names, Automation Anywhere licensing, Blue Prism product names, regional pricing | 3 | Check |
| R9 | **Customer evidence:** none exists for RPA. Nothing can be added honestly | 5 | Owner |
| R10 | **Overlap with the BPA and AWA pages** needs measuring | 9 | Check |

## 7. Outside this page (reported, not changed)

- **Global navigation:** "Get an Automation Consultation", "About Clickmasters" and "Why Choose Clickmasters" (naming and brand spelling), plus `og:site_name` "Clickmasters AI Automation".
- **"Book" CTAs** with no scheduler.
- **No spam protection** on the lead form.
- **Site-wide contrast failures:** brand red, and the contents bar numbers.
