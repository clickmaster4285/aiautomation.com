# Testing results: custom AI development page

Date: 17 December 2026. Every result below comes from a test that was actually run in this task. Tests that were not run are listed in section 9.

**Environment:**
- Windows 10, Node with `--dns-result-order=ipv4first`, Next.js 16.2.9.
- Production build served with `next start -p 3456`; the test server was stopped afterwards.
- The owner's dev server on port 3001 was not touched.

## 1. Build, types and lint

| Test | Command | Result |
|---|---|---|
| Production build (final content) | `next build` | **Pass:** exit 0, 387/387 static pages, no warnings |
| Type check | `tsc --noEmit -p .` | **Pass:** exit 0. Re-run after the final byte-order-mark removal |
| Lint | `eslint content/services/custom-ai-development.ts` | **Pass:** exit 0. Re-run after the byte-order-mark removal |

The byte-order-mark removal changed only the file's first three bytes, not its text. The build was not repeated after it.

## 2. Routes

Production server, HTTP status:

| URL | Status |
|---|---|
| /services/custom-ai-development | 200 |
| /custom-ai-development | 308 → /services/custom-ai-development |
| /services/ai-agent-development | 200 |
| /services/ai-knowledge-assistants | 200 |
| /products/general-ai-automation/ai-integration-services | 200 |
| /products/ai-document-data-intelligence | 200 |
| /services/ai-workflow-automation | 200 |
| /services/ai-reporting-automation | 200 |
| /free-automation-audit | 200 |

## 3. Links

| Test | Result |
|---|---|
| Internal links in `<main>` (link checker against the production server) | 24 distinct URLs, **0 broken**, none to noindexed pages |
| In-page table-of-contents anchors | 18, **0 missing** targets |
| External source links | 15. 13 returned 200. The 2 EUR-Lex links returned 202, the bot challenge EUR-Lex shows to scripts. Both are the official ELI URLs |

## 4. Head and structured data (built HTML)

| Check | Result |
|---|---|
| Title | "Custom AI Development Services \| ClickMasters" (45 characters) |
| Meta description | Present, 155 characters, contains the primary phrase |
| Canonical | https://clickmastersaiautomation.com/services/custom-ai-development |
| Robots | No robots meta (indexable). Page is in the sitemap |
| og:image / og:image:alt | Present / present |
| JSON-LD | BreadcrumbList (3); Service with `@id`, `serviceType` and `areaServed` (3 countries); WebPage with `dateModified` 2026-12-17; FAQPage with 13 questions |
| FAQ markup vs visible FAQs | 13 of 13 visible |
| Duplicate `@id` | None |
| Ratings, reviews, prices in schema | None |

## 5. Content checks (built HTML)

| Check | Result |
|---|---|
| SEO score script (27 checks) | **97/100**. Only failure: the slug does not contain "services" (fixed URL). Baseline 88 |
| H1 / H2 count | 1 / 20 |
| Duplicate H3 text | 0 |
| Double numbering in tables | 0 |
| Tables in HTML | 4, one markup each |
| "Clickmasters" spelling in `<main>` | 0 (site-wide nav and footer still use it; outside scope) |
| Primary phrase density | 0.31% |
| Secondary terms | 28 of 30 |

**8-gram overlap with related pages, before → after:**

| Page | Before | After |
|---|---|---|
| Agent development | 4.4% | 2.7% |
| Knowledge assistants | 4.2% | 2.7% |
| AI integration services | 0.9% | 0.9% |

## 6. Rendering (puppeteer, Chrome, production server)

Screenshots were taken of the changed sections at 390 and 1440 px on the final build: what it includes, what we build, worked example, process, security, ownership. 820 px was also checked on an earlier build in this pass, before the routing-list labels were shortened. Screenshots are in `C:\Users\pc\AppData\Local\Temp\claude\s\135392128581\scratchpad\cai\after\`.

| Check | 390 px | 1440 px |
|---|---|---|
| Console errors | 0 | 0 |
| Horizontal overflow | None (logo marquee only, clipped by design) | None |
| Grids | Cards | Tables (4-column grids switch at 2xl) |
| Routing list | Short H3 labels, readable | Same |
| Phase table | No double numbers; approval column readable | Same |
| Sources line | Wraps without overflow | Same |

**Visual review:** the existing design is unchanged, because the page uses the same components and tokens. Two sections were removed, and the cards and tables follow the same pattern as the other rewritten service pages.

## 7. Lead form

A puppeteer test runs at 390 and 1440 px on the page's hero form. Requests to `crm.clickmasters.pk` are **intercepted and answered locally**, so no lead reached the CRM.

| Phone input | Expected | 390 px | 1440 px |
|---|---|---|---|
| `abc` | Blocked with an error | PASS | PASS |
| `12345` | Blocked | PASS | PASS |
| `+44 20 7946 0958` (UK) | Sent, "Thank you" shown | PASS | PASS |
| `+1 (202) 555-0143` (US) | Sent | PASS | PASS |
| `+92 300 1234567` (PK) | Sent | PASS | PASS |
| `0300-1234567` (PK local) | Sent | PASS | PASS |
| `+1234567890123456` (16 digits) | Blocked | PASS | PASS |

**Result: 14 of 14 PASS.**
- **Pass rule for accepted numbers:** exactly one intercepted CRM request and the "Thank you" message shown.
- **Pass rule for blocked numbers:** no request sent and an inline alert shown.

**Not tested:**
- How the form handles a CRM error response (4xx or 5xx). The mock always returns 200.
- Real delivery into the CRM, on purpose: no test leads go to production.

## 8. Lighthouse 12 (simulated throttling)

| Run | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Local final, mobile 1 | 60 | 97 | 79 | 100 | 4.7 s | 1,080 ms | 0 |
| Local final, mobile 2 | 61 | 97 | 79 | 100 | 4.7 s | 970 ms | 0 |
| Local final, desktop | 86 | 94 | 78 | 100 | 1.1 s | 290 ms | 0 |
| Live (old content), mobile | 56 | 97 | 79 | 100 | 4.1 s | 870 ms | 0 |
| Live (old content), desktop | 73 | 93 | 78 | 100 | 2.4 s | 30 ms | 0 |

- Best-practices failures are only third-party cookies and browser issues from Microsoft Clarity, loaded site-wide through Google Tag Manager.
- Local and live runs are in different environments, so they are not a like-for-like comparison.

## 9. Not tested, or not possible

| Item | Reason |
|---|---|
| Search Console data, indexing, rankings | No access |
| PageSpeed Insights field data | Quota exhausted |
| Keyword volumes | No volume tool connected (the Ubersuggest connector needs re-authorising) |
| Real CRM submission and CRM error handling | Not sent on purpose; error response not mocked |
| Other browsers (Safari, Firefox) | Only Chrome available |
| Other pages, for regressions | Only one content file changed, and the build of all 387 pages passed. Pages other than the related routes above were not opened |
| Final rebuild after the byte-order-mark removal | Not repeated: text unchanged; `tsc` and `eslint` re-run and pass |
