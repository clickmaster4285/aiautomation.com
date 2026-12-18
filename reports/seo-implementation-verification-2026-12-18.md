# SEO, Performance, Content and Verification Implementation Report (18 Dec 2026)

Site: https://clickmastersaiautomation.com
Branch: `improve/ai-strategy-advisory-seo`. Nothing in this report has been committed, pushed or deployed.

## How to read this report

Every item has one of these statuses:

| Status | Meaning |
|---|---|
| FIXED AND VERIFIED | The change is live and was checked on the live site |
| IMPLEMENTED BUT NOT LIVE-VERIFIED | The change is in the code and passed local build and local checks. It is not deployed yet |
| BLOCKED BY OWNER INPUT | The change needs a decision, account access or facts from the owner |
| NOT FIXED | The problem remains |
| NOT APPLICABLE / ALREADY RESOLVED | No problem was found, or it had already been solved |

Three kinds of evidence are kept apart:

- **Code:** what was changed in the source files.
- **Local testing:** a production build (`next build`), served on port 3123 and crawled.
- **Live verification:** requests to the production site on 18 Dec 2026.

Since nothing has been deployed, no code change in this pass can be marked FIXED AND VERIFIED.

## Summary

| Stage | Topic | Status |
|---|---|---|
| 0 | Baseline and checkpoint | Done (see below) |
| 1 | TLS for `www.` | BLOCKED BY OWNER INPUT (server access) |
| 2 | Organization schema | Parent fields: IMPLEMENTED BUT NOT LIVE-VERIFIED. The site's own `sameAs` and address: BLOCKED BY OWNER INPUT |
| 3 | 209 unlinked or noindex URLs | NOT APPLICABLE / ALREADY RESOLVED (intended noindex strategy). Consolidating them is an owner option |
| 4 | "AI agents for business" pillar | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 5 | Homepage and agent-development keyword support | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 6 | RPA page duplication and direct answer | IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 7a | Server response time | NOT APPLICABLE / ALREADY RESOLVED on live. The 1-hour revalidate change is IMPLEMENTED BUT NOT LIVE-VERIFIED |
| 7b | HTML page weight | NOT FIXED (reduced by 15–20%; 47 pages still over 300 KB) |
| 7c | Mobile time to interactive (TTI) | BLOCKED BY OWNER INPUT (decision on deferring GTM) |
| 8 | H1, title and meta lengths | IMPLEMENTED BUT NOT LIVE-VERIFIED. One title owned by the ERP: BLOCKED BY OWNER INPUT |
| 9 | Named authors | BLOCKED BY OWNER INPUT |
| 10 | Case-study and evidence labelling | NOT APPLICABLE / ALREADY RESOLVED |
| 11 | Analytics events | `audit_cta_click`: IMPLEMENTED BUT NOT LIVE-VERIFIED. Sending events to GA4: BLOCKED BY OWNER INPUT (GTM access) |
| 12 | AI automation pricing section | IMPLEMENTED BUT NOT LIVE-VERIFIED. Price ranges: BLOCKED BY OWNER INPUT |
| 13 | External links | NOT APPLICABLE / ALREADY RESOLVED (all links valid) |
| 14 | Build, lint and regression checks | Passed locally |

No regressions were found. The local build is safe to deploy once the owner authorizes deployment.

---

## Stage 0: Baseline and checkpoint

**Checkpoint (can be restored):** `D:\ai-automation-checkpoints\`

- `before-seo-verification-2026-12-18.tar.gz`: all modified and untracked files, 1,805 in total.
- `before-seo-verification-2026-12-18.diff`: output of `git diff HEAD --binary`.
- `files-2026-12-18.txt`: list of files in the archive.

**Live baseline (18 Dec, before changes):**

- 375 URLs crawled, all HTTP 200.
- 166 indexable pages, 209 noindex pages.
- Median TTFB 0.273 s. 4 of 166 indexable pages took over 1 s.
- 47 pages over 300 KB of HTML.
- 32 H1s over 70 characters.
- 35 meta descriptions over 155 characters.

The brief cited `checks/aia_removed_status.csv`. That file does not exist in the repo, so the list of 209 URLs was rebuilt from the content and indexing rules.

## Stage 1: TLS for www (BLOCKED BY OWNER INPUT)

**Live check, 18 Dec:**

| Request | Result |
|---|---|
| `https://clickmastersaiautomation.com/` | 200 |
| `http://clickmastersaiautomation.com/` | 301 → https apex |
| `http://www.clickmastersaiautomation.com/` | 301 → `https://www.` |
| `https://www.clickmastersaiautomation.com/` (home and inner paths) | Fails: certificate name mismatch (curl exit 60) |

The certificate is CN=clickmastersaiautomation.com, issued by Let's Encrypt YE1, and expires 11 Mar 2027. It covers only the apex domain, not `www.`.

**Fix (prepared, not applied):** reissue the certificate with both names, then 301 every `www.` request to the apex. The exact steps are in `deploy/nginx/README.md`.

**Why it is blocked:** server login uses a password only, and the owner asked for the server to be left alone in this pass.

## Stage 2: Organization schema

**Done earlier, local only:**

- One Organization `@id` across the site.
- Founder Amjad Khan, `foundingDate` 2022.
- Contact email and 3 ContactPoints.
- `parentOrganization` with its `sameAs` links and Islamabad address. These match the footer.

**Needed from the owner:**

- The site's own social and profile URLs (`sameAs`).
- Whether a postal address may be shown for this brand. No US office or address has been invented.

## Stage 3: The 209 noindex URLs (NOT APPLICABLE / ALREADY RESOLVED)

The 209 URLs are:

- 182 `/solutions/*/for-<industry>` pages;
- 21 `/solutions/*/with-<platform>` pages;
- 6 product guides.

Every row is listed in `reports/aia-unlinked-urls-2026-12-18.csv`, with its live and local status and the reason for its treatment.

**Live check (18 Dec):** all 209 return 200, `noindex, follow` and a self-canonical. None are in the sitemap. No internal page links to them.

This follows the owner decisions of 26 Nov and 15 Dec, recorded in `lib/solution-indexing.ts`. The pages stay live so old links still work. No URL was removed or redirected.

Owner option: 301-redirect the 6 product guides and the 21 with-platform pages to the stronger page on each topic. That would change live URLs, so it needs approval.

## Stage 4: "AI agents for business" pillar (IMPLEMENTED BUT NOT LIVE-VERIFIED)

**File:** `content/products/ai-agents-platforms.ts`

**Changes:**

- The opening paragraph now directly answers "what are AI agents for business" in 57 words.
- New section: a table of 7 common business jobs matched to agent types, linking to `/solutions/ai-agents`.
- New section: "What AI Agents for Business Cost, and What Drives the Price". It lists cost factors only and gives no prices. It links to `/free-automation-audit`.
- New section: "How to Choose AI Agents for Your Business", linking to `/services/ai-agent-development`.
- Two FAQs were replaced with cost and choosing questions. There are still 12 FAQs.

**Local checks (`content-check.mjs`):**

- The title and H1 contain the phrase.
- The direct answer is 57 words.
- No currency amounts appear.
- No other page uses the phrase in its title or H1, so there is no cannibalization.
- Keyword density is 0.55%.

## Stage 5: Homepage and agent-development support (IMPLEMENTED BUT NOT LIVE-VERIFIED)

**Files:**

- `content/services/homepage.ts`
- `components/landingPage/Services.tsx`
- `content/services/ai-agent-development.ts`

**Homepage:**

- The services H2 is now "AI automation agency services for growing businesses".
- The title and H1 keep "AI automation agency".
- A contextual "AI agents for business" link points to the pillar.
- The H2 font size now depends on heading length. A long heading previously wrapped to 6 lines at 1440 px; it now takes 4.

**Agent-development page:**

- The H2 is now "AI Agents for Business Operations We Build Most Often".
- A sentence was added naming AI agents for business applications.
- The page and the pillar link to each other.
- Keyword density is 0.20%.

## Stage 6: RPA page (IMPLEMENTED BUT NOT LIVE-VERIFIED)

**File:** `content/services/robotic-process-automation.ts`

**Changes:**

- The opening paragraph is now a 58-word direct answer that starts with "robotic process automation service".
- The "Why us" section and the "Choosing a platform" section were removed because they repeated other content. The hybrid advice moved into the platforms intro.
- 8 FAQs that repeated body content were removed: attended/unattended, legacy software, ERP/CRM, monitoring, errors, RPA vs API, when to avoid RPA, and security.
- One new FAQ was added: "What is the difference between RPA, BPA and workflow automation?". There are now 12 FAQs.
- The meta description was shortened.

**Local results:**

- HTML size went from 574 KB to 441 KB (76 KB gzipped).
- The RPA page and the blog post comparing BPA, RPA and workflow automation link to each other.

## Stage 7: Performance

### 7a. Server response time (live: NOT APPLICABLE / ALREADY RESOLVED)

**Live test:** 3 rounds over all 166 indexable pages, 498 requests in total.

| Measure | Result |
|---|---|
| Median TTFB | 0.298 s |
| 90th percentile | 0.353 s |
| Maximum | 1.054 s |
| Requests over 1 s | 1 (0.2%) |

Slow first responses come from cache refreshes ("STALE"):

- RPA: 0.60 s on a stale response, then 0.30 s and 0.31 s on cache hits.
- BPA: 0.78 s on a stale response, then about 0.33 s.

**Change prepared but not deployed:** `EDITS_REVALIDATE_SECONDS` = 3600. This makes `/services/*` refresh hourly instead of every 60 s, which removes most stale responses.

### 7b. HTML page weight (NOT FIXED, improved)

**Files:**

- `app/globals.css`: short CSS aliases for the shared pillar template.
- `components/pillar/*`
- `content/type.ts`: comment updated.

**Changes:**

- The shared pillar components now use short CSS aliases instead of long Tailwind class lists. Each class name appears twice per page (in the HTML and in the RSC payload), so shorter names cut size twice.
- Tables now render once by default (`singleTables`), instead of once as a desktop table and again as mobile cards.

**Local results:**

| Measure | Before | After |
|---|---|---|
| Total HTML, indexable pages | 43.2 MB | 39.8 MB |
| Size per pillar page | n/a | 15–20% smaller |
| RPA page | 574 KB | 441 KB |
| BPA page | 544 KB | 459 KB |
| Pages over 300 KB | 47 | 47 |

The 47 pages over 300 KB are 15 services, 14 solutions, 8 industries, 6 platforms and 4 blog posts. What remains scales with the amount of content on each page. Getting every page under 300 KB would need shorter pages or a different rendering approach.

### 7c. Mobile time to interactive (BLOCKED BY OWNER INPUT)

The PageSpeed API quota was used up, so Lighthouse 12.8.2 was run locally. This machine is slower than PageSpeed's servers, so compare the before and after numbers rather than reading them as absolute values.

| Page | Live TTI | Local build TTI |
|---|---|---|
| Home (mobile) | 10.3–10.4 s | 9.3–9.4 s |
| RPA (mobile) | 11.0–11.1 s | 9.5–9.7 s |
| Home (desktop) | 4.6 s (score 0.77) | 2.9 s (score 0.99) |

**Cause:**

- With GTM, gtag and Clarity blocked, mobile TTI is 4.1–4.9 s. So these tags add about 5 s.
- About 145 KB of the roughly 170 KB of unused JavaScript is GTM and gtag. Only about 25 KB belongs to the site's own code.

**Owner decision needed:** loading GTM only after the first scroll, tap or key press would bring TTI under 7 s. The cost is that visits with no interaction would no longer be counted in GA4 or Clarity. This was not implemented.

**Chat widget:** the earlier audit reported one, but the code contains no chat widget and the README confirms none exists. That finding is likely a false positive.

## Stage 8: H1, title and meta lengths (IMPLEMENTED BUT NOT LIVE-VERIFIED)

**What changed:**

- 32 H1s and 35 meta descriptions were shortened.
- Each original string was confirmed to appear exactly once in the source before it was replaced.

**Files:**

- `content/services/*`
- `content/Solutions/*`
- `content/products/*`
- `content/Industries/*`
- `content/Platforms/*`
- `app/about/our-approach/page.tsx`
- `app/about/our-process/page.tsx`
- `app/about/why-clickmasters/page.tsx`
- `app/case-studies/page.tsx`

**Final local crawl:**

- 0 H1s over 70 characters.
- 0 meta descriptions over 155 or under 70 characters.
- 0 missing or duplicate titles, H1s or descriptions.
- 0 pages with more than one H1.

**One remaining item (BLOCKED BY OWNER INPUT):** the title on `/services/ai-reporting-automation` is 61 characters: "AI Reporting Automation Services | Automated Business Reports". It is set as an SEO edit in the ERP, not in the code, so it has to be shortened in the ERP.

## Stage 9: Named authors (BLOCKED BY OWNER INPUT)

All 43 blog posts show "By the Clickmasters automation team", and their schema names the Organization as author. The byline and the schema agree.

No author name was invented. To add person bylines, the owner needs to give each author's name, role and profile URL, and confirm they consent to being named.

## Stage 10: Case-study evidence (NOT APPLICABLE / ALREADY RESOLVED)

- 111 pages have example or case headings, and all are labelled as examples.
- One exception: "A worked example" in `/blog/n8n-vs-zapier-vs-make`. It is a hypothetical billing calculation with no client outcome, so it was left as is.
- No numeric outcome claim appears near client wording.
- The case study is labelled as a reference design based on a prospective client's brief. It has no Review schema.
- The case-studies hub says results will be published "once they exist".
- "1,000+ projects delivered" appears on 170 pages. The owner confirmed this figure on 15 Dec 2026.

## Stage 11: Analytics

**Code changed (IMPLEMENTED BUT NOT LIVE-VERIFIED):**

- `lib/analytics.ts`: a new `audit_cta_click` event fires when someone clicks a link to `/free-automation-audit`. It records the CTA position and the link text.
- `README.md`: the event is documented, along with the GTM step still to be done.

**Local test:** analytics requests were intercepted and answered locally, so no real data was sent to Google. Each click pushed exactly one event to the dataLayer:

- `click_to_call`
- `click_to_email`
- `audit_cta_click` (`cta_position: hero`)

No visitor personal data is included in any event.

**Found on live and local (BLOCKED BY OWNER INPUT):**

- GTM container GTM-5KDWQXP7 (version 5) holds only the Google tag, Clarity and the Conversion Linker. It has no GA4 Event tag.
- So GA4 receives `page_view` only. `generate_lead`, `click_to_call` and the other dataLayer events never reach GA4.

**What someone with GTM access needs to do:**

1. Add a GA4 Event tag:
   - measurement ID G-4YTCQ78SGH;
   - event name `{{Event}}`;
   - Data Layer Variables for the event parameters.
2. Fire it on this Custom Event trigger (regex): `^(generate_lead|click_to_call|click_to_email|whatsapp_click|calendar_booking|chat_start|audit_cta_click)$`
3. Publish the container.
4. Mark `generate_lead` as a key event in GA4.

**Other tags:**

- Clarity is live.
- Hotjar and Meta Pixel were not added because there are no account IDs or authorization.
- The consent banner and Consent Mode (`lib/consent.ts`) are local only.

## Stage 12: AI automation pricing (IMPLEMENTED BUT NOT LIVE-VERIFIED)

**File:** `content/services/ai-automation.ts`

**Changes:**

- New H2: "AI Automation Agency Pricing: What Does It Cost?"
- Four engagement types, each explaining how it is priced:
  - discovery and assessment;
  - small workflow automation;
  - multi-system business automation;
  - custom AI agent or enterprise automation.
- A new cost factor: "AI models, security and compliance".
- A link to the pillar.

No prices were shown because no price ranges have been approved. To publish them, the owner needs to give approved "from" prices or ranges for each engagement type.

## Stage 13: External links (NOT APPLICABLE / ALREADY RESOLVED)

All three links flagged in the audit are valid and were kept.

| URL | Bot user agent | Browser user agent | Content check |
|---|---|---|---|
| https://www.ellucian.com/assets/en/ethos-specification-sheet.pdf | 200 | 200 | PDF titled "Ethos Specifications" |
| https://www.legislation.gov.uk/uksi/2003/2426/regulation/19 | 200 | 200 | PECR 2003, regulation 19 |
| https://europa.eu/youreurope/business/selling-in-eu/selling-goods-services/accessibility/index_en.htm | 429 (rate limit) | 200 | "Services, goods and their digital accessibility" |

## Stage 14 and final independent check

| Check | Command or method | Result |
|---|---|---|
| Types | `npx tsc --noEmit` | Exit 0 |
| Build | `next build` (production) | Exit 0. `/services/[serviceSlug]` revalidates every 1 h |
| Lint | `npx eslint` | 0 errors. 5 unused-import warnings in `app/case-studies/page.tsx`, all there before this pass |
| Indexing rules | Local crawl before vs after (376 URLs) | 0 URLs changed robots, canonical, sitemap entry or status. The only new URL is `/blog/data-reconciliation-between-systems` |
| Sitemap | Local crawl | All 167 indexable pages are in the sitemap. No noindex URL is in it. No orphans. No non-self canonicals |
| Structured data | `schema-check.mjs` and validator.schema.org | 0 errors. All 152 FAQPage blocks match the visible FAQs. 7 minor date warnings (6 on `/blog`, 1 on the case study) |
| Layout | Screenshots at 1440, 820 and 390 px (home, pillar, RPA) | No console errors, no horizontal overflow, no failed requests |
| Secrets | Scan of changed files | No credentials or env values. Only prose words such as "token" |
| Protected sites | Review of the change list | ClickMasters Blockchain Technologies and the UK site were not touched |

## Files changed in this pass (74)

**App and styles:**

- `README.md`
- `app/about/our-approach/page.tsx`
- `app/about/our-process/page.tsx`
- `app/about/why-clickmasters/page.tsx`
- `app/case-studies/page.tsx`
- `app/globals.css`

**Components and lib:**

- `components/landingPage/Services.tsx`
- `components/pillar/PillarCards.tsx`
- `components/pillar/PillarPage.tsx`
- `components/pillar/PillarProse.tsx`
- `components/pillar/PillarTable.tsx`
- `components/pillar/PillarToc.tsx`
- `components/pillar/shared.tsx`
- `content/type.ts`
- `lib/analytics.ts`

**Content (length fixes, plus the stage changes named above):**

- **Industries (7):** ecommerce, healthcare, law-firms, marketing-agencies, professional-services, real-estate, saas.
- **Platforms (6):** airtable, go-highlevel, hubspot, make, n8n, zapier.
- **Solutions (10):** ai-voice-agents, ai-workflow-automation, appointment-booking-automation, business-process-automation, crm-automation, customer-support-automation, lead-generation-automation, marketing-automation, reporting-automation, sales-automation.
- **Products (23):** ai-agents-platforms, ai-hr-recruitment, ai-sales-crm, plus 20 child pages under `content/products/*/`.
- **Services (13):** ai-agent-development, ai-agents-and-assistants, ai-automation, ai-knowledge-assistants, ai-lead-generation, ai-reporting-automation, ai-strategy-advisory, ai-voice-agents, business-growth-automation, business-process-automation, custom-ai-development, homepage, robotic-process-automation.

**New report files:**

- `reports/seo-implementation-verification-2026-12-18.md` (this report)
- `reports/aia-unlinked-urls-2026-12-18.csv`

## Owner decisions and access needed

1. **Server access:** reissue the TLS certificate to cover `www.` and redirect `www.` to the apex. See `deploy/nginx/README.md`.
2. **Deployment approval:** every change above is local only. This includes the 1-hour revalidate, the consent banner, the content changes and the page-weight work.
3. **GTM access:** add the GA4 Event tag and mark `generate_lead` as a key event (Stage 11).
4. **GTM deferral:** decide whether to load GTM after the first interaction. This trades TTI under 7 s against not counting visits with no interaction.
5. **ERP:** shorten the `/services/ai-reporting-automation` title to 60 characters or fewer.
6. **Organization schema:** provide the site's own `sameAs` profile URLs, and say whether an address may be shown.
7. **Authors:** provide the names, roles and profile URLs of people who agree to be named.
8. **Pricing:** provide approved price ranges for the 4 engagement types, if prices should be shown.
9. **The 209 noindex URLs:** keep them as they are (current state), or approve 301 consolidation for the 6 product guides and the 21 with-platform pages.

## Is it safe to deploy?

Yes, once deployment is authorized. The build, type check and lint pass. No indexing rule, canonical or sitemap entry changed. No regression was found at three screen widths.

After deploying, re-run the live crawl and the analytics check. Only then move Stages 4, 5, 6, 8, 11 and 12 to FIXED AND VERIFIED.
