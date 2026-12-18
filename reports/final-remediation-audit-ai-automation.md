# Final remediation audit: clickmastersaiautomation.com

**Date:** 18 December 2026
**Baseline:** the 16 December 2026 audit workbook, rows `AIA` in the Checks sheet (T1–T15, S1–S14, A1–A7, G1–G8, C1–C10), and its Keyword map sheet (33 phrases).

**Scope rules followed:**

- No git commands were run. This includes read-only commands, so the changed-file list in section C comes from the work log, not from `git status`.
- Nothing was deployed.
- No server, DNS, TLS, nginx or PM2 change was made.
- No address, author, client, price, review, certification, analytics ID or result was invented.

**How to read the statuses.** Each item was checked in two places:

1. **Live site.** Crawled on 18 Dec, and Lighthouse run from this machine.
2. **Current source.** A production build of the current source, served locally on port 3123.

Most fixes from 18 Dec are in the source but not deployed. **COMPLETE AND VERIFIED** means the fix is verified on the local production build of the current source. It reaches the live site only after a deploy, and every such item should be re-checked live then.

---

## A. Executive summary

The baseline has **54 checks**. 19 of them had an issue: 13 baseline failures, plus 6 found during this re-check (T8, T10, S7, G8, C4, C9).

| Outcome | Checks with an issue | All 54 checks |
|---|---|---|
| COMPLETE AND VERIFIED (fixed, local build) | 8 | 8 |
| ALREADY PASSING AND REVERIFIED | 1 (T6, passing live today with no code change) | 35 |
| PARTIALLY COMPLETE | 4 | 4 |
| BLOCKED BY OWNER INFORMATION | 3 | 3 |
| OUTSIDE AUTHORISED SCOPE (server or off-site) | 3 | 4 |

**Most important results:**

- **Metadata:**
  - meta descriptions over 155 characters: 35 live, 0 in the build;
  - H1s over 70 characters: 32 live, 0 in the build;
  - titles over 60 characters: 0 live, 1 in the build. That title is set in the ERP, not in the code.
- **Keyword coverage:** 10 of 33 curated phrases are on their target pages live, against 19 of 33 in the build. That passes the 50% bar.
- **Mobile performance, home page:**
  - live today: TTI 10.4 s, LCP 3.1 s;
  - local build: TTI 3.8 s, LCP 1.2 s.

  Most of the TTI gain comes from Google Tag Manager now loading on the first interaction (owner decision of 18 Dec).
- **Structured data:** 0 errors and 0 warnings on all 168 indexable pages, under a check that is stricter than the baseline's.
- **Lost leads:**
  - The case-study hero form did nothing on submit, so every submission was lost. It also promised "We reply in under 24 hours", which nobody had confirmed.
  - It is now the site's working lead form, which sends the lead to the CRM and fires the `generate_lead` event.
- **Page weight (T7): still not met.** In the build, 44 of 168 pages are over 300 KB. The reason is in section E.
- **Still open, outside code or blocked on the owner:**
  - TLS for `www`;
  - `sameAs` and the address;
  - named authors;
  - price ranges;
  - client evidence;
  - third-party brand mentions;
  - a GA4 event tag in GTM.

---

## B. Requirement-by-requirement matrix

### Technical

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| T1 | pass: 324 URLs, all 200 | **ALREADY PASSING AND REVERIFIED.** Live: 375 of 375 return 200. Build: 356 return 200, and the 21 retired `with-*` URLs return 308. | The 21 `/solutions/*/with-<platform>` pages now redirect to their `/platforms/*` page (owner decision, 18 Dec) | Full crawl of 377 URLs: 0 errors. No internal link points to a redirected URL (they render as plain text). | Deploy |
| T2 | pass | **ALREADY PASSING AND REVERIFIED** | None | Live and local robots.txt match: `Disallow /admin, /api, /login`, sitemap declared, no AI-crawler blocks | None |
| T3 | pass: 145/145 | **ALREADY PASSING AND REVERIFIED.** Live 166/166. Build 168/168 (the new blog post is added; the redirected pages are out). | None needed | Crawl: 0 indexable pages missing from the sitemap. The sitemap index has 7 child sitemaps. | None |
| T4 | pass: 0 orphans | **ALREADY PASSING AND REVERIFIED** | None | 0 orphans live and in the build | None |
| T5 | pass | **ALREADY PASSING AND REVERIFIED** | None | 166/166 live and 168/168 in the build have a self-referencing canonical | None |
| T6 | FAIL: median 0.514 s, 21 of 145 over 1 s, max 2.626 s | **ALREADY PASSING AND REVERIFIED (live, server-side).** Median 0.275 s, 3 of 166 over 1 s, max 1.032 s. | None. Server response time is infrastructure. A `/services` revalidate change from 60 s to 3,600 s is in the source but not deployed. | Live crawl, 18 Dec. The 3 slow pages are /about, /about/our-approach and /about/our-process, at 1.009–1.032 s. | The server owner should keep watching it. It can change with server load. |
| T7 | FAIL: 43 of 145 over 300 KB; median 206.9 KB, max 599.8 KB | **PARTIALLY COMPLETE.** Live: 47 of 166 over 300 KB, median 210.0 KB, max 571.0 KB. Build: 44 of 168 over 300 KB, median 214.5 KB, max 447.9 KB. | RichText emits bare strings, not one React Fragment per text run. The earlier 18 Dec template work (single-markup tables, CSS class aliases) is also in the build. | The largest page went from 471 KB to 458 KB with RichText. The agent-development page went from 482 KB live to 293 KB in the build, and RPA from 571 KB to 279 KB. | The 90% target needs about 18% less HTML on 28 more pages. That means shorter pages or a different rendering approach; see section E. Owner decision. |
| T8 | pass: mobile LCP 1.8 s (PageSpeed) | **COMPLETE AND VERIFIED (local build).** Live today: 3.1 s on the home page and 3.4 s on the pillar (Lighthouse run from this machine, not PageSpeed). Build: 1.2 s on home, 1.4 s on the pillar, 1.5 s on BPA. | The LCP element is the hero H1 and intro text, with no entrance animation. GTM now loads on first interaction. | Lighthouse JSON reports in the session scratchpad (`final/lh-*.json`). | Deploy, then re-run PageSpeed |
| T9 | pass: CLS 0 | **ALREADY PASSING AND REVERIFIED** | None | CLS 0 on every Lighthouse run, live and local | None |
| T10 | pass: TBT 55 ms (TTI 8.3 s) | **PARTIALLY COMPLETE.** Live today: 630 ms (home) and 710 ms (pillar). Build: home 90 ms, BPA 400 ms; pillar 380, 1,280 and 1,340 ms over three runs. | GTM deferred (earlier on 18 Dec) | The pillar's high runs come from "Other / Unattributable" main-thread time (838 ms against 1,867 ms between runs), not from scripts. Script time was steady at 750–850 ms. The largest script is the React DOM and Next.js runtime chunk (226 KB). | Re-measure with PageSpeed after deploy. This machine's lab numbers vary a lot. |
| T11 | pass | **ALREADY PASSING AND REVERIFIED** | None | All 244 images that indexable pages load are 100 KB or less, at both the phone and desktop sizes from srcset. The large files in `/public` are masters that pages do not load at full size. | None |
| T12 | pass | **ALREADY PASSING AND REVERIFIED** | None | Live headers: HSTS, CSP, X-Frame-Options, X-Content-Type-Options and Referrer-Policy are all present | None |
| T13 | pass: 0 errors | **ALREADY PASSING AND REVERIFIED** | The 7 date warnings found by this pass's stricter check were fixed (see F) | Schema check on 168 pages: 0 errors, 0 warnings | None |
| T14 | pass | **ALREADY PASSING AND REVERIFIED** | None | Noindex links render as plain text (`isNoindexHref`). 0 noindex pages in the navigation. | None |
| T15 | FAIL: www TLS | **OUTSIDE AUTHORISED SCOPE.** Still fails. `https://www.` gives curl exit 60 (HTTP 000). The certificate's subject is CN=clickmastersaiautomation.com, its only SAN is `DNS:clickmastersaiautomation.com`, and it is valid to 11 Mar 2027. `http://www.` returns 301 to `https://www.`, which then fails. | None (server work) | curl and openssl output, 18 Dec | Server owner: reissue the certificate with `www` included, for example `certbot --expand -d clickmastersaiautomation.com -d www.clickmastersaiautomation.com`. Then 301 `https://www` to the apex. A prepared config is in `deploy/nginx/`. |

### SEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| S1 | pass: 0 over 60 characters. The brief's "41" does not match the workbook. | **ALREADY PASSING AND REVERIFIED.** 0 of 166 live; 1 of 168 in the build. | None in code | The one long title is on `/services/ai-reporting-automation`: "AI Reporting Automation Services \| Automated Business Reports" (61 characters). It is set in the ERP, which overrides the code. | Owner: shorten it in the ERP, for example "AI Reporting Automation Services \| Clickmasters" (47) |
| S2 | FAIL: 31 over 155 characters | **COMPLETE AND VERIFIED (local build).** 35 of 166 live; 0 of 168 in the build. | Descriptions rewritten in earlier 18 Dec stages | Crawl of the build: 0 over 155, 0 duplicated | Deploy |
| S3 | FAIL: 32 over 70 characters | **COMPLETE AND VERIFIED (local build).** 32 of 166 live; 0 of 168 in the build. Every page has exactly one H1. | H1s shortened in earlier 18 Dec stages | Crawl of the build: 0 over 70, 0 duplicated | Deploy |
| S4 | pass | **ALREADY PASSING AND REVERIFIED** | None | Home title "AI Automation Agency for Growing Businesses \| Clickmasters"; H1 "AI Automation Agency for Sales, Support and Operations Teams" | None |
| S5 | pass | **ALREADY PASSING AND REVERIFIED** | None | Build: 0 pages under 200 words; minimum 234, median 5,207 | None |
| S6 | pass | **ALREADY PASSING AND REVERIFIED** | None | 8-word shingle comparison of all 168 pages: the only pair above 0.3 Jaccard is /contact against /free-automation-audit (0.43). Both are utility pages sharing a form. | None |
| S7 | pass: 0 pages under 3 inlinks | **COMPLETE AND VERIFIED (local build).** This crawl found 13 blog posts, live and in the build, with only 1 or 2 internal links. | New "More guides" block on every blog post. Posts in each topic ring link to the post before and the two after. Categories with fewer than four posts share one ring. | Build crawl: 0 pages under 3 inlinks | Deploy |
| S8 | pass | **ALREADY PASSING AND REVERIFIED** | None | Click depth from the home page: at most 2, and none unreached | None |
| S9 | pass | **ALREADY PASSING AND REVERIFIED** | None | All indexable pages cover automation services, products, solutions, platforms, industries or guides | None |
| S10 | pass: 437 referring domains | **OUTSIDE AUTHORISED SCOPE (off-site).** Not re-measured. The Ubersuggest connector needs re-authorisation. | None | None | Owner: re-measure in Ubersuggest or another backlink tool |
| S11 | FAIL: 3 ranking keywords | **OUTSIDE AUTHORISED SCOPE (off-site outcome).** Not re-measured. Rankings follow deploy and authority. | The on-page fixes in this report support it | None | Deploy, then track in GSC for 6–8 weeks |
| S12 | pass | **ALREADY PASSING AND REVERIFIED** | Blog cards now show the publish date (it matches the schema) | Blog posts show their published and updated dates | None |
| S13 | FAIL: no named authors | **BLOCKED BY OWNER INFORMATION** | None. No author was invented. The byline stays "By the Clickmasters automation team", linked to /about. | 44 blog posts carry the team byline. Schema author is the Organization. | Owner: name, role, experience, profile URL and consent for each author |
| S14 | FAIL: 9 of 33 | **COMPLETE AND VERIFIED (local build).** 19 of 33 in the build, against 10 of 33 live. | Earlier 18 Dec: pillar, agent-development, RPA, homepage and pricing changes. This pass: "AI agents for business processes" added to an agent-development subheading. | `final/kw-local.tsv` and `final/kw-live.tsv` in the scratchpad. Detail in section D. | The 14 phrases left out are listed in section D, with reasons. Forcing them would be keyword stuffing or the wrong intent. |

### AEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| A1 | pass | **ALREADY PASSING AND REVERIFIED** | The homepage pricing FAQ answer was replaced with the shared pricing text | Homepage FAQ answers are in the HTML | None |
| A2 | pass | **ALREADY PASSING AND REVERIFIED** | FAQ answers can now contain links. The schema strips the markup. | Schema check on 168 pages: every FAQPage question and answer is visible on its page. 153 FAQPage nodes. | None |
| A3 | pass | **ALREADY PASSING AND REVERIFIED** | None | 153 pages with FAQPage | None |
| A4 | pass | **ALREADY PASSING AND REVERIFIED** | None | Home intro sits under the H1 (screenshot at 375 px). Pillar answer is 57 words; RPA answer is 58 words. | None |
| A5 | pass | **ALREADY PASSING AND REVERIFIED** | None | Organization on every page; Service on service pages | None |
| A6 | pass | **ALREADY PASSING AND REVERIFIED** | None | BreadcrumbList on inner pages | None |
| A7 | pass | **ALREADY PASSING AND REVERIFIED** | None | 89 Article/BlogPosting nodes. Author is the Organization and an image is present. 0 warnings. | A named Person author waits on S13 |

### GEO

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| G1 | pass | **ALREADY PASSING AND REVERIFIED** | None | robots.txt has no AI-crawler blocks | None |
| G2 | pass | **ALREADY PASSING AND REVERIFIED** | None | H1 and intro are in the raw HTML. No opacity-0 entrance on the hero H1, in either the home or the pillar template. | None |
| G3 | FAIL: no `sameAs`, no address | **BLOCKED BY OWNER INFORMATION** | None. `PROFILE_URLS` is still empty. The parent's profiles stay on `parentOrganization` only, as decided on 18 Dec. | One Organization `@id` on all pages | Owner: official profile URLs for Clickmasters AI Automation, and whether a postal address may be published |
| G4 | pass | **ALREADY PASSING AND REVERIFIED** | None | /about names the founder (Amjad Khan) and the Pakistan base, consistent with llms.txt and the schema | Optional: founder background, if the owner supplies it |
| G5 | FAIL: no third-party corroboration | **OUTSIDE AUTHORISED SCOPE (off-site)** | None. No profiles, listings or reviews were created. | Not re-measured. The baseline found brand searches return other "Clickmasters" businesses. | Off-site action list in section G |
| G6 | FAIL: no citable proof | **PARTIALLY COMPLETE** | Illustrative work is now clearly labelled. The homepage card and the case-studies badge say "Reference design", not "Case study". The case-study hero now shows a disclaimer: no client is named, and the figures are targets, estimates or illustrations. | Screenshots at 1440 and 375 px. The "1,000+ projects" and "Founded in 2022" claims were owner-confirmed on 15 Dec. | Owner: verified client work (named client with consent, measured results) to earn the "Case study" label |
| G7 | pass | **ALREADY PASSING AND REVERIFIED** | None | Across all 168 pages: the same 3 phone numbers and 1 email; "1,000+ projects delivered" and "Founded in 2022" everywhere; no other company counters. Other numbers are labelled illustrations, for example "An illustration, not a client case" on /industries/ai-automation-for-marketing-agencies. | None |
| G8 | pass: 200 | **COMPLETE AND VERIFIED (local build).** Live returns 200 (21,580 bytes) but lists no product pages. | `/llms.txt` now has a Products section listing the 11 indexable product category hubs, including the AI agents pillar. Their names and descriptions come from `content/products`. | The local `/llms.txt` shows the section. It is built from the same lists as the sitemap, so it only names indexable pages. | Deploy |

### CRO and UX

| ID | Baseline (16 Dec) | Current result (18 Dec) | Action taken | Verification evidence | Remaining work |
|---|---|---|---|---|---|
| C1 | pass | **ALREADY PASSING AND REVERIFIED** | None | 375×812 screenshot after 1.2 s: H1, intro, both buttons and the trust line are all in the first screen | None |
| C2 | pass | **ALREADY PASSING AND REVERIFIED** | None | No horizontal overflow and no console errors at 375, 390 and 1440 px on the checked pages | None |
| C3 | pass | **ALREADY PASSING AND REVERIFIED** | None | Phone, email, chat and forms all present | None |
| C4 | pass: GTM present | **PARTIALLY COMPLETE.** GA4 (G-4YTCQ78SGH) and Clarity load inside GTM-5KDWQXP7, so GA4 is installed. GTM version 5 has no GA4 event tag, so only `page_view` reaches GA4. | The case-study form now fires `generate_lead`. Earlier, GTM was made to load on first interaction (visits with no interaction are not counted; owner accepted). Consent Mode defaults are set. | Local probe: no tag requests before interaction; `gtm.js` loads after a tap and `click_to_call` is pushed. These dataLayer events exist: `generate_lead`, `click_to_call`, `click_to_email`, `whatsapp_click`, `calendar_booking`, `audit_cta_click`. | Owner, with GTM access: add a GA4 Event tag for these events and mark `generate_lead` as a key event. **None of these events has been confirmed as received in GA4.** |
| C5 | FAIL: no trust evidence | **BLOCKED BY OWNER INFORMATION** | Proof is now labelled honestly (see G6). No logos, reviews or certifications were added. | Homepage shows only owner-confirmed facts | Owner: client names (with consent), reviews, certifications |
| C6 | FAIL: TTI 8.3 s | **COMPLETE AND VERIFIED (local build).** Live today: 10.4 s (home), 10.6 s (pillar). Build: 3.8 s (home), 3.9–4.6 s (pillar), 4.3 s (BPA). Speed Index is 2.1–2.7 s in the build. | GTM loads on first interaction (earlier on 18 Dec) | Lighthouse mobile runs | Deploy, then re-run PageSpeed |
| C7 | pass | **ALREADY PASSING AND REVERIFIED** | None | og:image and favicon on 168 of 168 pages | None |
| C8 | pass | **ALREADY PASSING AND REVERIFIED** | None | Hamburger menu visible at 375 px | None |
| C9 | pass | **COMPLETE AND VERIFIED (local build).** Two issues: a dead form on the case study, and an unconfirmed reply-time promise ("We reply in under 24 hours", "the playbook we used"). | Replaced with the working lead form ("Get your free automation audit"). Its note says only "We use your details only to reply to this request." | Screenshots at 1440 and 375 px. The form posts to the same CRM endpoint as /contact. | The unreachable `components/services/Hero.tsx` form (see the note under C). Owner: confirm "We'll get back to you within a few hours" on /contact and /free-automation-audit (`components/contact/pageContact.tsx`). Those forms work, and the wording predates this pass, so it was kept. Change it if the business cannot keep that promise. |
| C10 | pass | **ALREADY PASSING AND REVERIFIED** | None | /privacy-policy and /terms-conditions linked from 168 of 168 pages | None |

---

## C. Changed files

All changes are uncommitted and undeployed. No git command was run, so this list comes from the work log.

**This remediation pass:**

| File | Change |
|---|---|
| `app/llms.txt/route.ts` | New Products section listing the indexable product category hubs, filtered with `isIndexableProductPath` |
| `components/solutions/sections/variants/RichText.tsx` | Plain text goes in as bare strings. A string with no markup returns the string itself. Removes one Fragment per text run from the inline React payload. The HTML output is unchanged. |
| `app/blog/[slug]/page.tsx` | "More guides / Keep reading" block with three posts from the same topic ring (`moreGuides`) |
| `app/case-studies/[slug]/page.tsx` | The dead hero form is replaced by `ProductLeadForm` on a paper card. A visible "Published October 5, 2026" line is added. |
| `content/case-studies/clickmasters-ai-lead-response-case-study.ts` | Hero disclaimer filled in. It reflects the page's own at-a-glance facts: a reference design, no client, no measured results. |
| `app/case-studies/page.tsx` | Card badge changed from "Case study" to "Reference design" |
| `content/services/homepage.ts` | Proof card label changed to "Reference design" and its description starts "A reference design for…". Earlier on 18 Dec: the shared pricing FAQ answer and a link to the new blog post. |
| `content/services/ai-agent-development.ts` | Subheading now uses "AI agents for business processes". Earlier on 18 Dec: rewritten to about 3,300 words with the keyword-mapped H2s. |
| `app/blog/page.tsx` | Listing cards show the publish date (the schema `datePublished`) |
| `lib/solution-indexing.ts` | Comments point to the deleted reports in git history and record the 21 redirects |
| `reports/final-remediation-audit-ai-automation.md` | This report |

**Earlier on 18 Dec (roadmap and owner-decision passes, all still uncommitted):**

- `content/products/ai-agents-platforms.ts`: pillar. "Best" and "custom AI agents for business", 8 FAQs.
- `content/services/robotic-process-automation.ts`: singular H1, about 3,100 words, RPA vs BPA FAQ link.
- `content/services/ai-automation.ts`: pricing FAQ, links to the new guide.
- `content/services/ai-chatbot-automation.ts`, `ai-voice-agents.ts`, `ai-knowledge-assistants.ts`, `custom-ai-development.ts`: pillar links.
- `content/blog/what-is-an-ai-automation-agency.ts` (new), `content/blog/index.ts`, `content/seo-content/blog.md`: new guide.
- `components/landingPage/FAQ.tsx`: FAQ answers render links.
- `app/layout.tsx`: GTM loads on first interaction.
- `README.md`: analytics notes.
- `next.config.ts`: the 21 `with-*` redirects.
- `reports/final-ai-automation-seo-roadmap-audit.md`: update section.

The technical-stage files from earlier the same day are listed in `reports/seo-implementation-verification-2026-12-18.md`. These include the consent banner, image re-encoding, the revalidate window and the pillar CSS aliases.

**Found and left alone:** `components/services/Hero.tsx` also has a fake submit handler (a timer, then a success message) and says "We will respond within 24 hours".

- It is only used by `ServiceTemplate`, for six service files: ai-customer-support-automation, ai-data-document-automation, ai-integration-service, ai-marketing-automation, ai-sales-automation and ai-workflow-automation-service.
- All six slugs return 404, so no visitor can reach the form.
- If any of those pages is ever enabled, replace its form with `ProductLeadForm` first.

---

## D. Page-by-page results

All numbers below are from the local build. "Live" refers to the live site on 18 Dec, before any of these changes are deployed.

| Page | Target phrases | Title | H1 | Internal links and content | Status |
|---|---|---|---|---|---|
| `/products/ai-agents-platforms` | AI agents for business; best AI agents for business; custom AI agents for business | "AI Agents for Business, Built and Governed \| Clickmasters" (57) | "AI Agents for Business, With Every Agent Accounted For" (54) | 57-word direct answer, a comparison table, custom vs platform agents, how to choose, cost factors (no invented prices), 8 FAQs. Linked from the homepage and 9 of 15 service pages. Listed in llms.txt. | Verified (local); 219 KB |
| `/services/ai-agent-development` | AI agents for business automation, operations and applications; best AI agents for business automation | "AI Agent Development Services for Business \| Clickmasters" (57) | "AI Agent Development Services: Custom Agents With Human Approval" (64) | Down from 5,764 to about 3,300 words. Four mapped H2s. Overlapping FAQs removed. Links to and from the pillar. | Verified (local); 293 KB against 482 KB live |
| `/services/robotic-process-automation` | robotic process automation service(s); RPA vs BPA | "Robotic Process Automation Services \| Clickmasters" (50) | "Robotic Process Automation Service for Legacy Systems and Portals" (65) | Down from 7,388 to about 3,148 words. 58-word direct answer. An RPA/BPA FAQ links to `/blog/bpa-vs-rpa-vs-workflow-automation`. | Verified (local); 279 KB against 571 KB live |
| `/` | AI automation agency services; AI automation services for businesses; top AI automation agency | "AI Automation Agency for Growing Businesses \| Clickmasters" (58) | "AI Automation Agency for Sales, Support and Operations Teams" (60) | H2 "AI automation agency services". Each phrase used once in the body. Shared pricing FAQ. FAQ link to the new guide. Proof card relabelled "Reference design". | Verified (local) |
| `/services/ai-automation` | AI automation agency pricing | "AI Process Automation Services \| Clickmasters" (45) | "AI Process Automation Services: Workflows, Bots, Reports, Custom AI" (67) | Pricing H2 using the phrase, engagement types and cost factors. No prices were invented; ranges are an owner decision. Pricing FAQ is the same as on the homepage. | Verified (local); price ranges BLOCKED |
| `/blog/what-is-an-ai-automation-agency` (new) | what is an AI automation agency (a supporting page; the homepage stays the main target) | "What Is an AI Automation Agency? \| Clickmasters" (47) | "What Is an AI Automation Agency, and What Does It Actually Do?" (62) | 1,537 words. The definition is the first sentence. Comparison table; 5 FAQs. Links to `/services/ai-automation`. Linked from the homepage FAQ, `/services/ai-automation` and 3 "More guides" blocks (6 inlinks). | Verified (local) |
| `/case-studies/ai-receptionist-lead-response-automation` | (none) | "AI Receptionist for Small Business \| Clickmasters Case Study" (60) | "Small Business AI Receptionist: Every Call, Text and Email Answered" (67) | Working lead form, a visible publish date, and the reference-design disclaimer | Verified (local) |
| `/case-studies`, `/blog` | (none) | unchanged | unchanged | Badge reads "Reference design"; cards show the publish date | Verified (local) |
| All 44 blog posts | (none) | unchanged | unchanged | "More guides" block: each post receives 3 links from related posts | Verified (local) |

**Keyword phrases left out on purpose (14 of 33).** Each would be keyword stuffing, the wrong intent, or an owner decision:

- **Ungrammatical variants:** "what is ai automation agency", "what is a ai automation agency", "ai automation agency what is it". The new guide covers this question in natural wording.
- **Wrong intent, according to the 18 Dec search-result checks:**
  - "local business process automation services" (local IT firms rank);
  - "ai agents for business intelligence" (BI vendors rank);
  - "ai automation agency chatbot" (gig listings rank).
- **US positioning not yet decided by the owner:** "ai automation agency usa", "ai automation agency in usa".
- **Awkward exact matches**, where the topic is already covered by a page about it:
  - "ai automation agency lead generation";
  - "ai automation agency real estate" (the real-estate page has "AI automation agency for real estate");
  - "ai automation agency make.com";
  - "ai agents for business development";
  - "ai agents for business efficiency";
  - "ai & automation services".

---

## E. Performance results

**Lighthouse, mobile, run from this machine.** Live is the code currently deployed; local is the production build of the current source.

| Page | Where | Score | LCP | TBT | TTI | Speed Index | CLS |
|---|---|---|---|---|---|---|---|
| Home | Live | 0.71 | 3.1 s | 630 ms | 10.4 s | 4.3 s | 0 |
| Home | Local | 0.99 | 1.2 s | 90 ms | 3.8 s | 2.1 s | 0 |
| AI agents pillar | Live | 0.64 | 3.4 s | 710 ms | 10.6 s | 5.3 s | 0 |
| AI agents pillar | Local, 3 runs | 0.75 / 0.91 / 0.75 | 1.4 s | 1,280 / 380 / 1,340 ms | 4.6 / 4.1 / 3.9 s | 2.7 s | 0 |
| BPA service | Local | 0.90 | 1.5 s | 400 ms | 4.3 s | 2.2 s | 0 |

Two caveats apply:

- The local server has no network distance, so it flatters TTFB. Lighthouse's simulated throttling covers most of that gap, but not all of it.
- The baseline came from PageSpeed Insights, so re-run PageSpeed after deploy for a like-for-like comparison.

**HTML document weight (T7):**

| | Live (18 Dec) | Local build |
|---|---|---|
| Indexable pages | 166 | 168 |
| Over 300 KB | 47 | 44 |
| Median | 210.0 KB | 214.5 KB |
| Largest | 571.0 KB (`/services/robotic-process-automation`) | 447.9 KB (`/services/business-process-automation`) |

**Why the 90% target is not met.** Take the largest page, `/services/business-process-automation`, at 471 KB before the RichText change:

- **React payload:** 250 KB is the inline React Server Components payload (`self.__next_f`). Decoded, it is 222 KB:
  - 47 KB of text;
  - 36 KB of class names;
  - about 140 KB of element structure.

  This payload is the page content serialized a second time. The App Router always sends it. Shrinking the template has removed the cheap savings: single-markup tables, short CSS class aliases, and RichText's 13 KB.
- **Visible HTML:** the rest of the page is the visible HTML. It holds 58 KB of text plus markup.
- **Shared header:** the header is 30 KB on every page. It is mostly menu text, and its classes are already short aliases.

For 90% of pages to be at or under 300 KB, 28 more pages must each lose about 18–20% of their HTML. There are two ways to do that, and both need an owner decision:

1. **Shorten the long pages.** Many are 4,000–6,000 words.
2. **Change how those pages render**, for example by streaming long sections as static HTML without the duplicated payload. That is a large framework change and carries regression risk.

Over the network, gzip brings these pages to about 60–80 KB, and the local Lighthouse results above are good. So the practical cost of staying above 300 KB is small.

**Server response (T6), live.** Median 0.275 s; 3 of 166 pages over 1 s (the three /about pages, 1.009–1.032 s); maximum 1.032 s.

**Images (T11).** All 244 images that indexable pages load are 100 KB or less.

---

## F. Structured-data results

- **Pages checked:** 168 indexable pages in the local build, with the same check run against every page.
- **Types found:**
  - Organization on every page: one `@id`, with `parentOrganization`;
  - WebSite;
  - Service;
  - BreadcrumbList;
  - FAQPage (153 nodes);
  - Article and BlogPosting (89 nodes);
  - ContactPoint;
  - ImageObject;
  - Person (the founder, on `/about`).
- **Errors:** 0.
- **Warnings:** 0. Before this pass, 7 warnings were found, all for a `datePublished` value that did not appear as visible text:
  - **6 on `/blog`.** The cards showed `dateModified`. They now show the publish date.
  - **1 on the case study.** It now shows "Published October 5, 2026".
- **FAQPage:** every question and answer in the schema appears on its page. Markdown links in answers are stripped from the schema text.
- **Unresolved:**
  - `sameAs` and `PostalAddress` on the Organization (G3, owner);
  - Person authors on Article and BlogPosting (S13, owner).

---

## G. Owner action list

**Server, hosting and SSL (outside authorised scope):**

1. Reissue the TLS certificate with `www.clickmastersaiautomation.com` included. Then 301 `https://www` to the apex (T15). A prepared nginx config is in `deploy/nginx/`.
2. Deploy the current source, then re-run this audit and PageSpeed on the live site.
3. Keep watching server response time (T6). The three /about pages were just over 1 s on 18 Dec.

**Verified address and official profiles:**

4. Supply the official social and profile URLs that belong to Clickmasters AI Automation itself, for `sameAs` (G3).
5. Decide whether a postal address may be published for this brand, and supply it if so.

**Authors:**

6. Supply each author's name, role, relevant experience, profile URL and consent to be named (S13, A7). The pillar and the new guide are the first candidates.

**Pricing:**

7. Decide whether to publish price ranges. If yes, give approved "from" prices or ranges for:
   - discovery;
   - a small workflow;
   - multi-system automation;
   - a custom agent;
   - managed support.

   Also give the currency, and say whether platform and AI usage costs are excluded (`/services/ai-automation`).

**Client evidence:**

8. Provide one verified client project: a client name with consent, a scope, and measured results. It can then be published as a true case study and the "Reference design" label removed (G6, C5).
9. Provide reviews or certifications, if any exist, with their sources.

**External brand profiles and third-party corroboration (G5):**

10. Create or claim profiles that describe *this* business consistently, with the same name, URL, phone and description: LinkedIn company page, Google Business Profile if eligible, Clutch, and GoodFirms.
11. Ask the parent site, clickmasters.pk, to link to clickmastersaiautomation.com as its AI automation practice.
12. Correct existing listings that describe a different Clickmasters business, where the owner controls them. Do not buy or fake reviews or listings.

**Analytics:**

13. In GTM-5KDWQXP7, add a GA4 Event tag for the dataLayer events listed under C4, and mark `generate_lead` as a key event in GA4. Then confirm receipt in GA4 DebugView. Until that is done, events are pushed to the dataLayer but **not confirmed as received in GA4**.
14. Hotjar is not installed, and no ID was invented. Add it only if the owner wants it and supplies the site ID.

**Contact promise:**

- Confirm that the business can reply "within a few hours", as /contact and /free-automation-audit promise. If not, change the line in `components/contact/pageContact.tsx`.

**ERP:**

15. Shorten the ERP title on `/services/ai-reporting-automation`, which is 61 characters (S1).

**Decision:**

16. Choose a page-weight approach (T7), from the two options in section E.

---

## H. Build and test results

| Command | Result |
|---|---|
| `npx tsc --noEmit -p .` | Passed, no errors (run after each change set) |
| `npx eslint` on the changed files: `app/blog/[slug]/page.tsx`, `app/case-studies/[slug]/page.tsx`, `app/blog/page.tsx`, `app/llms.txt/route.ts`, `components/solutions/sections/variants/RichText.tsx`, `content/services/homepage.ts`, `content/services/ai-agent-development.ts`, `lib/solution-indexing.ts` | Passed. `app/case-studies/page.tsx` has 5 warnings (unused icon imports), which predate this pass. |
| `NEXT_DIST_DIR=.next/score NODE_OPTIONS=--dns-result-order=ipv4first npx next build` | Exit 0 (4 builds this pass). The "fetch failed" lines are the ERP edits fetch failing from this machine. Pages fall back to the code content, as designed. |
| `NEXT_DIST_DIR=.next/score npx next start -p 3123` | Served for the checks; stopped afterwards |
| Crawl script: local, 377 URLs (168 indexable plus 209 noindex or redirected) | 356 return 200 and 21 return 308. 0 errors, 0 orphans, 0 pages under 3 inlinks. 0 duplicate titles, H1s or descriptions. 1 title over 60 characters (ERP). 0 descriptions over 155. 0 H1s over 70. Sitemap 168 of 168. |
| Crawl script: live, 375 URLs | All 200; 166 indexable; TTFB median 0.275 s. Other figures in section B. |
| Schema check, 168 pages | 0 errors, 0 warnings |
| Served-image check, 168 pages | 244 images, all 100 KB or less |
| Keyword check, 33 phrases | 19 of 33 local; 10 of 33 live |
| Word count, click depth and near-duplicates | Minimum 234 words; depth at most 2; 1 pair above 0.3 Jaccard (utility pages) |
| Consistency check | 3 phone numbers and 1 email everywhere; one project counter; one founding year |
| Lighthouse mobile: 3 pages local, 2 pages live | Section E |
| Headless Chrome screenshots: home at 375×812, case study at 375 and 1440, blog post at 390 and 1440 | No horizontal overflow, no console errors |
| `curl` and `openssl` against `www` | Exit 60; SAN covers the apex only |

No automated test suite exists in the project beyond type checking and linting. None was added.
