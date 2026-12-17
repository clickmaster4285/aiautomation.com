# Testing results: /services/ai-reporting-automation

Date: 17 December 2026. Every test below was run in this session, after the last content edit, unless marked otherwise.

| # | Test | How | Result |
|---|---|---|---|
| 1 | Production build | `NODE_OPTIONS=--dns-result-order=ipv4first npx next build` | **Pass:** exit 0, no warnings or errors in the log |
| 2 | TypeScript | `npx tsc --noEmit -p .` | **Pass** |
| 3 | ESLint | `npx eslint content/services/ai-reporting-automation.ts` | **Pass** |
| 4 | Target route | `next start -p 3456`; HTTP request | **200** |
| 5 | Internal links | All hrefs in `<main>` checked against the build and the dev server | **32, 0 broken.** 24 contents-bar anchors, 0 missing |
| 6 | External links | Fetch with a browser user agent | **18 of 18 return 200** |
| 7 | Audit form | Hero form at 390 and 1440 px. Requests to the CRM endpoint were intercepted and answered locally, so **no lead reached the CRM** | **14 of 14 pass:** <br>• blocks "abc", "12345" and a 16-digit number, with the country-code message <br>• sends US (+1 (202) 555-0143), UK (+44 20 7946 0958), Pakistan (+92 300 1234567) and a local 0300 number <br>• payload has the landing page /services/ai-reporting-automation <br>• `generate_lead` fires <br>• after a mocked 200 response the "Thank you" success message shows |
| 8 | Mobile and desktop layout | Screenshots at 390, 820 and 1440 px of the AI summaries, worked example, preparation steps, process and "which option you need" sections | **0 console errors**; no horizontal overflow except the intended marquee. Cards below the breakpoint, tables above; the 4-column process table stays as labelled cards until 2xl, as designed |
| 9 | Metadata | Built HTML head | Title, description, canonical, OG and Twitter correct; `og:image:alt` present; indexable; in `sitemap_services.xml` |
| 10 | JSON-LD | Both blocks parsed as JSON | Organization, WebSite, BreadcrumbList, Service (`@id`, provider, serviceType, areaServed), WebPage (`dateModified`), FAQPage with 13 questions, all visible. No duplicate `@id`s |
| 11 | Console errors | Production server, three widths | 0 |
| 12 | Responsive tables and cards | As test 8, plus live baseline screenshots at 390 and 1440 px | Each grid shows once on screen before and after; the HTML now has one copy instead of two |
| 13 | Compared with the original | Live HTML vs build: headings, tables, text, DOM, score script | H2 28 → 27, H3 139 → 95, DOM 3,612 → 3,185, score 91 → 97, 79.4% of original source text sequences unchanged |
| 14 | Other routes | HTTP requests on the production server | 200 for: <br>• /solutions/reporting-automation <br>• /services/ai-workflow-automation <br>• /services/business-process-automation <br>• /services/robotic-process-automation <br>• /free-automation-audit <br>• /blog/how-to-automate-business-reporting <br>• /products/ai-finance-accounting/ai-financial-automation <br>All 387 routes built |
| 15 | Lighthouse 12 | 2 mobile and 1 desktop runs on the local build; 1 mobile and 1 desktop on the live page for reference | Local: mobile 60/62, desktop 85; accessibility 97 and 94; SEO 100; CLS 0; observed LCP 0.72–0.89 s. Live: mobile 51, desktop 72 (different hosting, so not like-for-like) |

## Not tested, and why

| Item | Why |
|---|---|
| A real form submission | The brief forbids fake leads in production; the request was intercepted instead |
| The form's handling of a CRM error response (non-200) | Not simulated. The success state was verified with a mocked 200 response only; the real endpoint was not called |
| INP and field Core Web Vitals | Lab tools cannot measure INP; PageSpeed Insights quota exhausted |
| Rich Results Test (Google's tool) | Not run (no browser access to Google's tool); the JSON-LD was parsed and checked manually |
| Search Console URL inspection | No access |
