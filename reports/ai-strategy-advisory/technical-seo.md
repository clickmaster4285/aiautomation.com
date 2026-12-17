# Technical SEO: /services/ai-strategy-advisory

Date: 17 December 2026.

**What was measured:**
- **Live:** https://clickmastersaiautomation.com/services/ai-strategy-advisory
- **Final:** local production build (`next build`, 387/387), served with `next start` on port 3456

**Separate scores.** This report covers technical and performance checks. The editorial score is in [implementation-report.md](implementation-report.md).

## 1. HTTP, indexing and head

| Check | Live | Final |
|---|---|---|
| Status | 200 | 200 |
| Old URLs `/services/ai-consulting`, `/ai-strategy-development` | 308 to this URL | 308 to this URL |
| Robots meta | None (indexable) | None (indexable) |
| robots.txt | Allows the page | Unchanged |
| Sitemap | In `sitemap_services.xml` | Unchanged |
| Canonical | https://clickmastersaiautomation.com/services/ai-strategy-advisory | Same |
| Title | AI Strategy Consulting & Advisory Services \| Clickmasters (57) | AI Strategy Consulting & Advisory Services \| ClickMasters (57) |
| Meta description | Primary phrase missing (143) | "AI strategy consulting for small and mid-sized businesses: ranked AI opportunities, tool choices, an AI use policy, a roadmap and one measured first project." (156) |
| og:image / og:image:alt | Present / **missing** | Present / present |
| Twitter card | summary_large_image | Same |
| og:site_name | "Clickmasters AI Automation" | Unchanged. Site-wide setting; owner item |

## 2. Structured data

**Google's current position** was checked on Search Central on 17 December 2026. The FAQ guide itself could not be read; these findings come from the changelog and the 2023 blog:
- **FAQ rich results:** limited to well-known government and health sites since August 2023. The changelog says the feature "will no longer appear in Google Search starting May 7, 2026", and the FAQ documentation was removed on 15 June 2026. Unused markup "does not cause problems for Search".
- **Service:** no Google rich result.
- **Organization:** Google recommends placing it on the home page or about page, not on every page.
- **BreadcrumbList:** at least two items; `name` and `position` are required.

| Node | Live | Final | Decision |
|---|---|---|---|
| BreadcrumbList | 3 items | 3 items | Meets Google's requirements |
| Service | `name` only | `@id`, `name`, `serviceType` "AI strategy consulting", `areaServed` US / UK / Pakistan | Accurate and harmless. No rich result expected |
| WebPage | None | `@id`, `name`, `dateModified` 2026-12-17 | Added via `lastReviewed` |
| FAQPage | 12 | 13, all visible on the page | **Kept.** It matches visible content, and Google says unused markup causes no problems. It gives no Google rich result. It is a site-wide setting (`faqSchema`) used on every pillar page; removing it everywhere is an owner decision |
| Organization | Not on this page | Not added | Belongs on the home or about page |
| Ratings, reviews, prices | None | None | No fake trust markup |

Duplicate `@id`s: none.

## 3. Headings, content and images

| Check | Live | Final |
|---|---|---|
| H1 | 1 | 1 |
| H2 | 22 (19 body sections) | 22 (19 body sections: one process section removed, the opportunity register added) |
| H3 | 102 | 80 |
| Duplicate headings | 6 (Inventory, Score, Guardrails, Roadmap, First result, AI use policy) | 0 |
| "01 1. Discovery" numbering | Yes | No |
| Tables in the HTML | 6, each also rendered as hidden cards | 7, one markup each (`singleTables`). Grids with 5+ columns, like the register, render as cards only |
| Images | 5 | 3. process-phases and failure-modes are no longer used; the files are kept |
| Image alt / dimensions / loading | All with alt, width and height, responsive `srcSet` | Same component, unchanged |
| Visible words (score script, grids once) | 5,288 | 6,862 |
| HTML size | 413 KB | 460 KB |
| DOM elements (Lighthouse) | 2,865 | 2,849 |
| Content in the server HTML | Yes, static | Yes, static. No content depends on client JavaScript; only the form is interactive |

## 4. Performance

Lighthouse 12 with simulated throttling:

| Run | Perf | A11y | Best practices | SEO | LCP | FCP | TBT | CLS |
|---|---|---|---|---|---|---|---|---|
| Final local, mobile 1 | 59 | 97 | 79 | 100 | 4.6 s | 1.4 s | 1,190 ms | 0 |
| Final local, mobile 2 | 66 | 97 | 79 | 100 | 4.4 s | 1.4 s | 780 ms | 0 |
| Final local, desktop | 85 | 94 | 78 | 100 | 0.9 s | 0.4 s | 320 ms | 0 |
| Live, mobile (reference) | 49 | 97 | 79 | 100 | 4.7 s | 3.3 s | 1,140 ms | 0 |
| Live, desktop (reference) | 72 | 93 | 78 | 100 | 2.4 s | 2.1 s | 30 ms | 0 |

**Not comparable.** Local and live runs differ in network and CDN, so they are not a before/after measure of the content change.

**INP:** cannot be measured in a lab run. TBT is the nearest proxy. **CrUX and Search Console:** no access, and the PageSpeed Insights quota is exhausted, so no field data exists.

**Findings:**
- **CLS 0** in all runs.
- **Fonts and images:** no layout shift; images use `srcSet` and fixed dimensions.
- **Mobile TBT** (about 0.8–1.2 s) comes from shared site JavaScript and third-party tags. Best-practices failures are Microsoft Clarity cookies loaded through Google Tag Manager, site-wide.
- **The form's** added email check is one regular expression on submit, with no effect on load.

**Not changed:** no site-wide performance work. Shared scripts are outside this brief.

**Contrast:** 20 failing elements on mobile and 40 on desktop. They come from the shared theme (brand red on dark backgrounds) and are the same on live and local.

## 5. Mobile and desktop rendering

The final build was checked at 390 and 1440 px.

| Check | Result |
|---|---|
| Console errors | 0 |
| Horizontal overflow | None (logo marquee only, clipped by design) |
| Opportunity register | Readable cards at both widths. Tall at 1440 because 8-column grids stay as cards |
| Process | Cards below 2xl, a 4-column table from 2xl |
| Governance lead-in lines | Shortened so all three render as the same label style |

**Screenshots:** `C:\Users\pc\AppData\Local\Temp\claude\s\135392128581\scratchpad\asa\after\`. Live baselines: `...\asa\live\`.

## 6. Remaining technical items

1. Brand spelling "Clickmasters" in `og:site_name`, nav and footer: site-wide.
2. Theme contrast, and the cost of shared scripts on mobile TBT: site-wide.
3. A decision on FAQPage markup across the site, now that Google no longer shows FAQ rich results.
4. The opportunity register is long on desktop. A two-column card layout for wide grids would need a shared component change, so it was not done.
5. After deploy: request indexing, then watch Search Console for "AI strategy consulting" and "AI advisory services".
