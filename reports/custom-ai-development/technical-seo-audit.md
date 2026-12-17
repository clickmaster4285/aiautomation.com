# Technical SEO audit: custom AI development page

Date: 17 December 2026.

**What was measured:**
- **Live:** https://clickmastersaiautomation.com/services/custom-ai-development (the content committed at 2a4c12e minus the form change).
- **Final:** the local production build (`next build`, 387/387 pages), served with `next start` on port 3456.

## 1. Head and metadata

| Item | Live | Final | Note |
|---|---|---|---|
| Title | "Custom AI Development Services for Business \| Clickmasters" (58) | "Custom AI Development Services \| ClickMasters" (45) | The brief's suggested title, used as written. Brand spelling fixed |
| Meta description | "Custom AI development for small and mid-sized businesses: … owned by you." (146) | "Custom AI development services for small and mid-sized businesses: AI applications built on your data and systems, tested on your real cases before launch." (155) | See below |
| Canonical | /services/custom-ai-development | Same | Absolute URL, self-referencing |
| Robots meta | None (indexable by default) | None (indexable by default) | Page is in the sitemap; not in the noindex lists |
| og:image | og.webp, 1200 wide | Same | — |
| og:image:alt | Missing | Present, describes the page | Added via `ogImageAlt` |
| og:site_name | "Clickmasters AI Automation" | Same | **Global setting:** brand spelling is wrong site-wide. Owner item; not changed here |
| `/custom-ai-development` | 308 to the service URL | Same | — |

**Why the brief's suggested description was not used as written:** it is 156 characters and reads well. However:
- It does not contain the primary phrase "custom AI development services". Only "custom AI applications" appears.
- "Integrations" invites confusion with the AI integration page.

The final description keeps the primary phrase at the start and the page's real differentiator (tested on real cases). The live version's "owned by you" was dropped because ownership is now contract-dependent.

## 2. Structured data (JSON-LD)

| Node | Live | Final |
|---|---|---|
| BreadcrumbList | 3 items | 3 items |
| Service | `name` only | `@id` (#service), `name`, `serviceType` "Custom AI development", `areaServed` United States, United Kingdom, Pakistan (Country) |
| WebPage | None | `@id` (#webpage), `name`, `dateModified` 2026-12-17 |
| FAQPage | 12 questions | 13 questions, all visible on the page |

- Duplicate `@id`s: none.
- No `aggregateRating`, review, offer price or certification markup. The brief forbids fake ratings, and none exist to mark up.
- `areaServed` repeats the markets used on the other rewritten service pages. Confirming them is an owner item.

## 3. Headings and HTML size

| Item | Live | Final |
|---|---|---|
| H1 | 1 | 1 |
| H2 | 22 | 20 |
| H3 | 105 | about 100 |
| Duplicate H3 text | "Data", "Running costs" | 0 |
| Double numbering ("01 1. Scope") | Yes | No |
| Tables in HTML | 5, each repeated as hidden cards | 4, one markup per grid (`singleTables`) |
| Images | 5 | 3 (process-phases and failure-modes diagrams no longer used; files kept on disk) |
| Rendered words in `<main>` (HTML, incl. hidden duplicates) | 6,132 | 6,535 |
| DOM elements (Lighthouse) | 2,783 | 2,618 |

**Word count.** The live count includes every grid twice, so the figures are not directly comparable. The final page has fewer duplicated words, two fewer sections and two fewer cards. It is still somewhat longer in visible text. The additions are verified material the brief required:
- the Art 50 and Art 22 detail
- all ten OWASP risks
- the provider retention terms
- the contract-based ownership breakdown
- evaluation by application type
- the routing list
- the 15-link sources line

Section 6 of [final-audit.md](final-audit.md) records this as a remaining issue.

## 4. Keyword placement

Full research is in [keyword-research.md](keyword-research.md). Score script (27 checks on the built HTML):

| Check | Live | Final |
|---|---|---|
| Primary phrase in title | Yes | Yes |
| In meta description | No | Yes |
| In H1 / first 100 words | Yes / Yes | Yes / Yes |
| In 2+ H2s | 0 | 2 ("What Custom AI Development Services Cost", "Ways to Work With Us on Custom AI Development Services"); 9 more H2s use "custom AI" |
| Density | 0.15% | 0.31% (no stuffing) |
| Secondary terms present | — | 28 of 30 ("custom AI solutions" and "tool calling" not used: no natural place) |
| Slug contains every primary word | No ("services" missing) | No: URL is fixed and redirected traffic depends on it; not changing |
| **Score** | **88/100** | **97/100** |

## 5. Lighthouse

Local runs use the production build on localhost with Lighthouse's simulated throttling. Live runs travel over the internet through the CDN. The two are **not a before/after comparison of the same conditions**; they are given for reference only.

| Run | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Final, mobile 1 | 60 | 97 | 79 | 100 | 4.7 s | 1,080 ms | 0 |
| Final, mobile 2 | 61 | 97 | 79 | 100 | 4.7 s | 970 ms | 0 |
| Final, desktop | 86 | 94 | 78 | 100 | 1.1 s | 290 ms | 0 |
| Live, mobile (reference) | 56 | 97 | 79 | 100 | 4.1 s | 870 ms | 0 |
| Live, desktop (reference) | 73 | 93 | 78 | 100 | 2.4 s | 30 ms | 0 |

- **SEO 100** in every run.
- **Best practices** fails only on third-party cookies and browser "issues", which come from Microsoft Clarity, loaded site-wide through Google Tag Manager (clarity.ms and bing.com cookies). These are the same live and local.
- **Mobile performance (about 60)** is limited by script execution (TBT) from shared site JavaScript. That is the same template on every pillar page, not this page's content.
- **Accessibility:** contrast warnings (18 mobile, 36 desktop) come from the shared theme: the brand red used on dark backgrounds (the form's submit button, the italic section numbers) and similar elements. They are site-wide, and the brief forbids shared design changes.
- The **desktop TBT difference** (290 ms vs 30 ms) is between runs in different environments. The local server is not cached by a CDN, so it is not attributed to the content change.

**Field data:** none available. PageSpeed Insights quota is exhausted and there is no Search Console access.

## 6. Crawlability checks

| Check | Result |
|---|---|
| HTTP status (local and live) | 200 |
| Internal links in `<main>` | 24, all 200, none to noindexed pages |
| External source links | 15. 13 return 200. The 2 EUR-Lex links return 202, a bot challenge to scripts; they open normally in a browser |
| In-page anchors | 18, all resolve |
| Console errors | 0 at 390 and 1440 px on the final build (820 px also checked on an earlier build of this pass) |
| Horizontal overflow | None, except the logo marquee (intentional, clipped) |
| Sitemap | Included |

## 7. Remaining technical items (owner or site-wide)

1. `og:site_name` and other site-wide strings spell the brand "Clickmasters".
2. Mobile performance is limited by shared scripts. A site-wide JavaScript and third-party script review would lift every pillar page.
3. The brand red on dark backgrounds (buttons, section numbers) fails contrast across the theme.
4. Deploy, then request indexing for the URL in Search Console. Compare impressions for "custom AI development services" and "custom AI development company" after 4 to 6 weeks.
