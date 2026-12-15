# Website-Wide 404 and Content Authenticity Audit

**Site:** https://clickmastersaiautomation.com/ (US market)
**Date of checks:** 15 December 2026
**Type:** Read-only audit. No source files, content, metadata, redirects, canonicals, robots.txt, sitemaps or links were changed. Nothing was deployed or committed. This report is the only file created in the repository.

**How each finding is written.** Every finding has an ID and gives:
- **URL:** the exact page or pages.
- **Evidence:** a verbatim quote or a measured result.
- **Severity:** Critical, High, Medium, Low or No issue.
- **Why it matters.**
- **Action:** the recommended fix.
- **Biz?:** whether the business must confirm something before the fix. "Yes" means the fix depends on facts only the business can supply.

**Evidence classes.** Each finding also carries one of three tags:
- **[VERIFIED]:** checked against the live site or a primary source.
- **[SUSPECTED]:** a likely problem that is not proven.
- **[UNVERIFIABLE]:** a claim that cannot be checked from outside the business.

---

## 0. Coverage: what was and was not checked

| Item | Count | Result |
|---|---|---|
| URLs in the XML sitemaps (index plus 7 child sitemaps) | 163 | All 163 fetched. 163 return 200, self-canonical, one H1, indexable. |
| Extra URLs tested, not in the sitemap | 274 | All 274 fetched. These are the 182 noindexed `/solutions/*/for-*` pages, historical URLs from the repo's own audit CSVs, all 59 redirect sources in `next.config.ts`, old service slugs, trailing-slash and upper-case variants, and about 35 deliberate "should 404" probes. |
| **Total page URLs checked** | **437** | |
| Unique internal link, script, stylesheet, image and icon targets found in the 163 pages | 555 | All 555 return 200, none redirect. |
| Internal `#fragment` links | 2,743 | 0 point at a missing id. |
| Responsive image URLs (`srcSet`) | 752 | All 752 return 200 with an image content type. |
| `<img>` elements | 693 | 0 missing `alt`. |
| Unique external URLs | 1,277 | 1,249 return 200 or redirect to 200, and 2 return 202/203. 26 block automated requests (403/400) and 3 could not be reached (details in section 3). |
| Pages discovered by following links but missing from the sitemap | 0 | The link-following crawl found no indexable page outside the sitemap. |
| **URLs discovered but not checked** | **0 page URLs** | |

**What this audit cannot see:**
- **GSC "Pages" report.** No Search Console access, so 404s that Google may hold from before the sitemap began are only partly covered, by the repo's historical CSVs.
- **Pages reachable only through forms or JavaScript actions.**
- **Fact-checking was sampled, not exhaustive.** The site holds about 2,000 claim-like sentences. Checked in full: 4 full pages, 8 `with-*` pages and 8 older product pages. Checked by sample: 30 randomly chosen claims (seed 20261215) from pages that had already been fact-checked.
- **Originality was sampled.** 48 distinctive passages were searched. The search tool is not Google and does not do strict exact-phrase matching, so "no match" is strong evidence of originality, not proof.

---

## 1. Executive summary

**Technical state (404s, redirects, sitemap).** This part of the site is in good shape. No broken internal link, missing image, soft 404, redirect loop or sitemap error was found:
- Every sitemap URL returns 200 and canonicals to itself.
- Every historical URL that has a real equivalent now 308-redirects to it in one hop.
- Unknown URLs return a real 404 status.

Four small technical items remain (section 4):
- 2 old URLs redirect to a generic hub instead of the equivalent page.
- 1 two-hop redirect chain.
- About 35 external citations point to URLs the vendor has moved.
- 3 external sources could not be reached.

**Content authenticity is where the real problems are:**

1. **A false company claim is live on the only case study.** The page calls Clickmasters "a 13-year-old digital agency". The owner-confirmed facts recorded in the repo say the company was founded in 2022. The correction exists only in an uncommitted local file and has not been deployed. (Finding C-1, Critical.)
2. **The case study reads as a delivered result when it is a design.** The H1 and OG title say "built" and an H2 says "Results", but the page itself says "measured test results not yet published" and "Nothing in this document is a claimed past result". One FAQ answer points to a "measured figure" that does not exist. (C-2, High.)
3. **Template-generated `with-*` pages (20 of 21).** These pages are slot-filled templates with visible artefacts:
   - circular sentences, and a "By the numbers" section with no numbers;
   - "What does this cost to run?" answered with text that is not about cost;
   - broken FAQ questions, which are also in the FAQPage schema;
   - mislabelled "More [Platform] solutions" cards;
   - unsupported superlatives;
   - one unsourced metric ("~80%").

   They share 55–61% of their non-boilerplate text with a sibling page. (Q-1, High.)
4. **Wrong facts about n8n, contradicted by the site's own n8n page.** Seven pages call n8n "open-source" (in body text or related-card blurbs), and three say data "never leaves your environment". n8n's licence says it is "fair-code" and source-available, and n8n's docs say a self-hosted instance sends data to n8n's servers by default. (F-1, High.)
5. **Outdated technical advice.** Five agent pages recommend Microsoft AutoGen for new builds, but Microsoft has archived AutoGen. (F-2, Medium.)
6. **The fact-checked part of the site is reliable.** In a random sample of 30 claims from pages that went through the fact-check process, all 22 checkable vendor and legal facts held on primary sources. The 2 "partly accurate" claims overstate a rule rather than state a wrong fact. **No copying from other websites was found** in 46 searched passages. Three passages quote vendor or legal text nearly verbatim with credit but without quotation marks.

**Pages most in need of correction:**
- the case study;
- the 20 templated `with-*` pages;
- the 4 n8n-related pages;
- the 5 AutoGen pages;
- `/blog/n8n-vs-zapier-vs-make` (outdated app counts, two misleading rules).

---

## 2. Complete URL status audit

### 2.1 Sitemap URLs (163)

| Group | Count | Status | Canonical | Robots | Verdict |
|---|---|---|---|---|---|
| Home, about, contact, free audit, privacy, terms | 6 | 200 | self | index | No issue |
| `/services` hub plus 15 service pages | 16 | 200 | self | index | No issue |
| `/solutions` hub, 14 solution hubs, 21 `with-*` pages | 36 | 200 | self | index | No technical issue (content issues in Q-1) |
| `/products` hub, 11 category pages, 59 product pages | 71 | 200 | self | index | No issue |
| `/industries` hub plus 8 | 9 | 200 | self | index | No issue |
| `/platforms` hub plus 6 | 7 | 200 | self | index | No issue |
| `/blog` hub plus 15 posts | 16 | 200 | self | index | No issue |
| `/case-studies` hub plus 1 case study | 2 | 200 | self | index | No issue |

The complete per-URL list, with word counts, is in section 10.

### 2.2 URLs not in the sitemap (274)

| Result | Count | Examples | Verdict |
|---|---|---|---|
| 200, `noindex, follow`, self-canonical | 182 | `/solutions/sales-automation/for-accounting-firms` | **No issue.** This is deliberate (`lib/solution-indexing.ts`). The pages are kept out of the sitemap, and links to them render as plain text. |
| 308 → 200 (one hop) | 50 | `/robotic-process-automation` → `/services/robotic-process-automation`; `/industries/healthcare` → `/industries/ai-automation-for-healthcare`; `/privacy` → `/privacy-policy`; `/case-studies/ai-lead-response-revenue-recovery` → `/case-studies/ai-receptionist-lead-response-automation`; `/solutions/bussiness-process-automation` → `/solutions/business-process-automation`; `/about/` → `/about` | No issue, except the 2 destinations in R-1. |
| 308 → 200, noindex target | 2 | `/solutions/customer-support-automation/for-accounting-firm` → `…/for-accounting-firms`; `/solutions/document-automation/for-restaurants.ts` → `…/for-restaurants` | No issue (typo variants sent to the correct page). |
| 308 → 308 → 200 | 1 | `/services/ai-consulting/` | Low (R-2). |
| 200 (files) | 4 | `/robots.txt`, `/llms.txt`, `/favicon.ico`, `/case-studies` | No issue. |
| 404 | 35 | See 2.3. | No issue. |

### 2.3 The 35 URLs that return 404

| URL(s) | Source of the URL | Verdict |
|---|---|---|
| `/(landing)` | Repo's historical CSV | **No issue.** This is a Next.js route-group folder name, not a URL that was ever public. A 404 is correct. |
| `/ai-integration-service`, `/services/ai-chatbot-automation`, `/services/ai-customer-support-automation`, `/services/ai-data-document-automation`, `/services/ai-integration-service`, `/services/ai-marketing-automation`, `/services/ai-sales-automation`, `/services/ai-workflow-automation-service`, `/homepage`, `/services/homepage` | **Guessed.** Built from content file names; none appears in any historical CSV, sitemap or redirect list | **No issue, unless Google has seen them.** If GSC "Not found (404)" lists any of them with impressions or links, add a 301 to the matching page (e.g. `/services/ai-sales-automation` → `/solutions/sales-automation`). Otherwise leave them as 404. Do not redirect them to the homepage. Biz?: needs the GSC export. |
| `/Services/robotic-process-automation`, `/services/Robotic-Process-Automation` | Case-variant probe | No issue. Paths are case-sensitive and no upper-case URL was ever linked. |
| `/blog/this-post-does-not-exist`, `/case-studies/no-such-case-study`, `/products/no-such-category`, `/products/ai-sales-crm/no-such-product`, `/solutions/no-such-solution`, `/solutions/crm-automation/no-such-child`, `/solutions/crm-automation/with-no-such-platform`, `/industries/no-such-industry`, `/platforms/no-such-platform`, `/services/no-such-service` | Soft-404 probes for every dynamic route | **No issue.** Each returns a true 404 status, not a 200 "not found" page. |
| `/page/2`, `/blog/page/2`, `/blog/category/ai-agents`, `/feed`, `/home`, `/index.php`, `/wp-admin`, `/admin`, `/login`, `/sitemap_index.xml`, `/manifest.json`, `/opengraph-image` | Common CMS or crawler paths | No issue. None was ever used by this site. |

**Historical URLs from the repo's 25 November audit (324 indexable URLs then).** Every one either still returns 200, 308-redirects to a relevant page, or is one of the 182 for-* pages now intentionally noindexed. **No historical URL with an equivalent page is returning 404.**

---

## 3. Broken internal and external link report

### 3.1 Internal

| ID | URL | Evidence | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|
| L-0 [VERIFIED] | All 163 pages | 31,204 anchor references and 555 unique internal targets all return 200; 0 internal redirects; 0 missing fragments; 752 `srcSet` and 693 `<img>` URLs all return 200; 0 missing alt | No issue | — | None | No |

### 3.2 External: unreachable or blocked

Automated checks used a normal browser user agent, then a second curl request with a full browser header set.

| ID | External URL | Linked from | Result | Severity | Action | Biz? |
|---|---|---|---|---|---|---|
| L-1 [SUSPECTED] | `https://payablesplace.ardentpartners.com/2026/01/state-of-epayables-part-nine-ap-benchmarks-and-best-in-class-performance/` | `/products/ai-finance-accounting` | Connection failed twice (no HTTP response) | Low | Open it in a browser. If the site is gone, cite an archived copy or replace the source (it backs an AP benchmark claim). | No |
| L-2 [SUSPECTED] | `https://docs.bromcom.com/knowledge-base/partner-portal-rest-apis/`; `…/how-to-manage-third-party-suppliers-api-access-permissions/` | `/products/industry-specific-ai-automation/ai-education-automation` | Connection failed twice | Low | Check in a browser; replace if moved. | No |
| L-3 [VERIFIED: redirect target differs] | `https://cloud.google.com/document-ai/docs/languages` | `/products/ai-document-data-intelligence/ai-ocr-software` | Now redirects to Google's processor-list page, not a languages page | Low | Re-check the language claim it supports and point to the current page. | No |
| L-4 [VERIFIED: bot block, not broken] | 26 URLs:<br>• W3C WCAG 2.2 and the PDF7 technique<br>• help.shopify.com ×2<br>• docs.indeed.com ×2<br>• calcivilrights.ca.gov<br>• make.com (pricing, integrations, integrations/netsuite, ai-agents)<br>• doi.org ×3 (NEJM AI, Wiley, INFORMS)<br>• law.stanford.edu<br>• efta.int<br>• Facebook/Meta developer and help pages ×5 (400) | 15 pages, e.g. `/services/ai-chatbots`, `/products/ai-hr-recruitment/ai-recruitment-software`, `/products/general-ai-automation/ai-automation-tools-for-businesses` | 403/400 to automated clients only. make.com/en/pricing was read successfully by a verification agent through a different fetcher, and these are major, stable domains. | No issue (likely) | Spot-check 3–4 in a normal browser; no change expected. | No |
| L-5 [VERIFIED] | Personio, Ellucian, legislation.gov.uk Art. 22B | various | Failed on the first pass, returned 200 on recheck | No issue | None | No |

### 3.3 External: moved (redirecting) citations

About 35 cited URLs now redirect, all to a valid page. Examples:

| From | Redirects to |
|---|---|
| cloud.google.com/… | docs.cloud.google.com/… |
| platform.openai.com/docs | developers.openai.com/api/docs |
| docs.claude.com | platform.claude.com |
| privacy.anthropic.com | privacy.claude.com |
| support.google.com/a | knowledge.workspace.google.com |
| docs.gorgias.com | helpcenter.gorgias.com |
| ai.google.dev/…document-processing | aistudio.google.com/docs |

| ID | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|
| L-6 [VERIFIED] | Low | Readers still reach the source. But moved docs sometimes change content, as with L-3. | Update the URLs at each page's next scheduled refresh. Not urgent. | No |

---

## 4. Soft 404 and redirect report

| ID | URL | Evidence | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|
| S-0 [VERIFIED] | All dynamic routes | 10 made-up child URLs under every route family return HTTP 404 with no canonical. No 200 "not found" pages. | No issue | Soft 404s waste crawl and confuse indexing; none exist. | None | No |
| R-1 [VERIFIED] | `/ai-integration-services` and `/automation-by-function/ai-integration-services` | Both 308 → `/solutions` (the generic hub) | Low | An equivalent page exists: `/products/general-ai-automation/ai-integration-services` (and the service `/services/data-and-integration`). Sending the old URL to a hub loses topical match, so Google may treat it as a soft 404. | Change both redirects to the equivalent page; `/products/general-ai-automation/ai-integration-services` is the closest match. | No |
| R-1b [VERIFIED] | `/automation-by-function`, `/services/automation-by-function` | 308 → `/solutions` | No issue | Old category hub to the current category hub is a fair equivalent. | None | No |
| R-2 [VERIFIED] | `/services/ai-consulting/` | 308 (strip slash) → 308 → `/services/ai-strategy-advisory` | Low | Two hops is harmless, but one hop is cleaner. | Optional: add a rule that sends the slash form straight to the target. | No |
| R-3 [VERIFIED] | Trailing-slash variants (`/about/`, `/blog/`, `/services/robotic-process-automation/`) | One 308 to the non-slash URL | No issue | Consistent normalisation. | None | No |
| R-4 [VERIFIED] | Redirect status code | Next.js uses **308** (permanent) | No issue | 308 is treated like 301 by Google. | None | No |
| R-5 [VERIFIED] | Loops | None found in 437 URLs | No issue | — | — | No |

---

## 5. Sitemap consistency report

| ID | Check | Evidence | Severity | Action | Biz? |
|---|---|---|---|---|---|
| SM-1 [VERIFIED] | Non-200 URLs in the sitemap | 0 of 163 | No issue | — | No |
| SM-2 [VERIFIED] | Noindexed or non-canonical URLs in the sitemap | 0. The 182 noindexed for-* pages are correctly left out. | No issue | — | No |
| SM-3 [VERIFIED] | Indexable pages missing from the sitemap | 0 found by link-following | No issue | — | No |
| SM-4 [VERIFIED] | Redirecting URLs in the sitemap | 0 | No issue | — | No |
| SM-5 [VERIFIED] | `lastmod` accuracy | Non-blog child sitemaps set `lastmod` to build time (`new Date()` in e.g. `app/sitemap_services.xml/route.ts`), so every deploy marks every page "changed". | Low | Google says it uses `lastmod` only when it is "consistently and verifiably accurate". A constantly changing date teaches Google to ignore it. Use each page's real content-change date. | No |
| SM-6 [VERIFIED] | `/sitemap_index.xml` | 404 (the index lives at the path given in robots.txt) | No issue | — | No |

---

## 6. Originality and plagiarism-evidence report

**Method.** 48 distinctive passages were drawn from across page types. A quoted search was run for each, a second fragment search for 5 of them, and 7 matching pages were opened and read. #30 duplicated #29 and #38 was an internal link list, so **46 passages were assessed**.

| Classification | Count | Passages |
|---|---|---|
| Exact copy found elsewhere | **0** | — |
| Close paraphrase of an attributed source (quote marks missing) | 3 | O-1, O-2, O-3 below |
| Common phrasing, or a fair summary of an attributed source | 3 | `/blog/n8n-vs-zapier-vs-make` (Zapier task rules, own words); `/solutions/ai-workflow-automation/with-zapier` ("most accessible automation platform" is a stock phrase also used on beginnersinai.org and lowcode.agency); `/platforms/zapier-automation-services` (fair summary of Zapier's DPA) |
| No match found | 40 | — |

**Conclusion [VERIFIED within the tool's limits]:** none of the 46 passages was found copied from a competitor or any other website. The writing appears original. **No accusation of plagiarism is supported.**

| ID | URL | Evidence (site vs source, verbatim) | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|
| O-1 | `/services/robotic-process-automation` | Site: "LinkedIn's User Agreement, for example, forbids using bots or other unauthorized automated methods to access the Services." Source (https://www.linkedin.com/legal/user-agreement §8.2): "Use bots or other unauthorized automated methods to access the Services" | Low | Ten words copied verbatim and credited, but not in quotation marks. | Put the copied words in quotation marks. | No |
| O-2 | `/products/ai-hr-recruitment/ai-resume-screening-software` | Site: "Greenhouse calls its Talent Matching assistive AI, not automated decision-making, says recruiters and hiring managers remain responsible for all hiring decisions…" Source (https://support.greenhouse.io/hc/en-us/articles/44682413339675): "Talent Matching is designed as assistive AI, not automated decision‑making" / "Recruiters and hiring managers remain responsible for all hiring decisions." | Low | Credited reported speech with long verbatim runs. | Quote the two phrases. | No |
| O-3 | `/blog/rag-evaluation` | Site: "Microsoft notes that application-managed filtering depends on the application's authentication and filter construction" Source (https://learn.microsoft.com/en-us/azure/search/search-document-level-access-overview): "Application-managed string filtering also depends on the application's authentication and filter construction." | Low | Nearly verbatim, credited, no quotation marks. | Quote it. | No |

**Limitation.** The search tool treats quotation marks loosely and is not Google. For the most commercially important pages, a dedicated checker such as Copyscape would give stronger evidence. Internal duplication is covered in section 9.

---

## 7. Factual accuracy report

### 7.1 What was checked

| Scope | Claims | Result |
|---|---|---|
| Random sample of 30 claims from pages already through the fact-check process | 30 (24 checkable) | 22 verified, 2 partly accurate, 0 wrong, 6 not checkable claims (scenarios and source labels) |
| `/blog/n8n-vs-zapier-vs-make` (full page) | 36 | 24 verified, 3 misleading or incomplete, 2 outdated, rest opinion |
| `/case-studies/ai-receptionist-lead-response-automation` (full page, including tab panels) | 22 third-party claims | 15 verified, 3 unverifiable (HBR paywall, NZ DIA 404), 1 outdated, 2 wording |
| `/blog/ai-agents-vs-workflow-automation` | 7 | 3 verified, rest opinion; low risk |
| 8 `with-*` pages | ~25 | See F-1, Q-1 |
| 8 older product pages | ~55 | AutoGen outdated on 3 (5 sitewide), n8n fee wrong on 1, 1 unsourced statistic, 2 privacy overstatements |

**Reliability read.** Pages that went through the site's research-package process are highly accurate (22 of 22 checkable facts in the sample held exactly). Errors cluster in pages **outside** that process:
- the template `with-*` pages;
- 8 older product pages;
- the case study's headline layer.

### 7.2 Findings

| ID | URL | Claim (verbatim) | Evidence (primary source, verbatim) | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|---|
| F-1 [VERIFIED] | `/solutions/ai-workflow-automation/with-n8n`, `/solutions/document-automation/with-n8n`, `/solutions/reporting-automation/with-n8n`, `/platforms` (card), `/platforms/n8n-automation-services` (related cards) and the related-card blurb on `/solutions/ai-workflow-automation/with-salesforce` and `/with-zapier` | "n8n is an open-source, self-hostable automation platform"; "Open-source, self-hostable n8n document automation" | n8n LICENSE.md (github.com/n8n-io/n8n): "n8n is fair-code distributed under the Sustainable Use License and n8n Enterprise License." n8n docs: "…we do not call ourselves open source." The site's own `/platforms/n8n-automation-services` says: "n8n is not open source in the usual sense". | **High** | A factual error on a licence question that buyers act on (commercial use is restricted). The site also contradicts itself, which damages trust. | Replace with "fair-code, source-available (Sustainable Use License)". Fix the FAQ answer and FAQPage JSON-LD too. | No |
| F-1b [VERIFIED] | Both `with-n8n` pages and `/solutions/reporting-automation/with-n8n` | "Self-hosting gives full data control — your information never leaves your environment." | n8n docs (isolate-n8n): "By default, a self-hosted n8n instance sends data to n8n's servers." Calls to external AI APIs also send data out. | **High** | An absolute privacy promise that is false by default, on pages aimed at data-sensitive buyers. | "Self-hosting keeps workflow data on your servers; we turn off n8n's diagnostics and choose AI providers that meet your data rules." | No |
| F-1c [VERIFIED] | `/products/ai-workflow-business-process-automation/ai-workflow-automation-software` | n8n: "…with AI nodes and no per-run fees." | n8n.io/pricing: "Pricing is based on monthly workflow executions" / "An execution is a single run of your entire workflow." | Medium | Wrong pricing fact; cloud plans charge exactly per run. | "…no per-step fees; n8n Cloud charges per workflow run, and the self-hosted Community edition is free." | No |
| F-2 [VERIFIED] | `/products/ai-agents-platforms`, `/products/ai-agents-platforms/ai-agent-development`, `/ai-agent-platform`, `/autonomous-ai-agents`, `/multi-agent-systems` | e.g. "frameworks such as CrewAI and AutoGen help define roles and hand-offs"; FAQ "consider CrewAI or AutoGen only where a process needs several coordinated agents" | github.com/microsoft/autogen: "This project has been archived and is no longer actively maintained by Microsoft." / "Microsoft Agent Framework (MAF) is the enterprise‑ready successor to AutoGen." | Medium | Recommending an archived framework with no security fixes signals out-of-date expertise. | Replace with Microsoft Agent Framework, or say AutoGen is archived and not used for new builds. | No |
| F-3 [VERIFIED] | `/blog/n8n-vs-zapier-vs-make` | "Apps listed by vendor: 9,000+" (Zapier); "3,000+" (Make) | zapier.com/apps: "10,000+ app connections"; make.com/en/pricing: "3,500+ apps" | Medium | The page displays a "checked" date, so stale figures undercut it. | Update both, and the checked date. | No |
| F-3b [VERIFIED] | same | "…built-in tools (Formatter, Filter, Paths, Delay, Looping, Sub-Zaps and others) do not use tasks" | Zapier help 8496196837261: "Call a Sub-Zap step 1 task per successful run / Return From a Sub-Zap step 1 task per successful run" | Medium | Misstates billing in a pricing comparison. | Remove "Sub-Zaps" from the free list, or explain that only the Start a Sub-Zap trigger is free. | No |
| F-3c [VERIFIED] | same | "Rollback applies by default when no handler is set." | help.make.com: "Rollback is the default error handling if you don't set any error handling and when you keep incomplete executions disabled." | Low | Leaves out the condition. | Add "…and incomplete executions are turned off". | No |
| F-3d [VERIFIED] | same | Zapier custom error handling described without its side effect; "n8n can be self-hosted… so the workflow and its data never leave your infrastructure" | Zapier help 22495436062605: "Once published, autoreplay for the Classic Zap will turn off to enable error handling." n8n pricing: a self-hosted licence key "must ping our license server daily". | Low | Missing caveats in a decision guide. | Add both caveats. Also: Make AI token credits apply only with Make's AI Provider; Make Code costs "2 credits per second" and is not on Free. | No |
| F-4 [UNVERIFIABLE] | `/case-studies/ai-receptionist-lead-response-automation` | "A Harvard Business Review audit of 2,241 US companies found that 23% never responded to a web lead at all, and the rest took 42 hours on average." "…1.25 million leads… nearly seven times as likely…" "…at larger companies in 2011." | hbr.org/2011/03/the-short-life-of-online-sales-leads is paywalled; only the teaser was readable. Secondary coverage, not used as proof, suggests the 42-hour average covers only firms that responded. | Medium | The headline statistic of the only case study cannot be confirmed, and "the rest took 42 hours" may misstate who was averaged. | Have someone with HBR access confirm. Meanwhile write "those that responded took 42 hours on average", date it "2011", and drop "larger companies" unless the article supports it. | Yes (access) |
| F-5 [VERIFIED] | same | "Google's capabilities guide still labels the Live API a preview" | aistudio.google.com/docs/live and live-guide carry no preview label for the API; Gemini 3.8 Live is listed as stable. | Low | Outdated. | Delete, or say "some Live models are still in preview". | No |
| F-6 [VERIFIED] | `/products/ai-marketing-automation/ai-seo-automation-tools` | "Many SEO teams lose a day each month to reporting." | No source on the page; none found. | Medium | An unsourced statistic-style claim. | Remove, cite a survey, or rephrase as an example. | No |
| F-7 [VERIFIED] | `/products/ai-document-data-intelligence/intelligent-document-processing`; `/products/ai-finance-accounting/ai-invoice-processing-software` | "the whole pipeline can run on self-hosted infrastructure"; "data stays within your own environment" | n8n self-hosting covers the workflow engine only. A cloud LLM call (OpenAI, Claude or Gemini, named on the same pages) sends data out. | Medium | Privacy overstatement. | Add "…when paired with a self-hosted model". | No |
| F-8 [VERIFIED] | `/products/ai-workflow-business-process-automation/business-process-automation-software` | "Since 1 January 2026, large companies must report their payment practices in their directors' report…" | gov.uk guidance (SI 2025/1152): metrics "must be reported when the financial year starts on or after 1 January 2026" | Low | Timing overstated (first reports arrive in 2027). Also a UK rule on a US-targeted page. | "For financial years starting on or after 1 January 2026, large UK companies must report…" | No |
| F-9 [VERIFIED] | `/products/ai-marketing-automation` | "From 2 August 2026, the EU AI Act requires anyone using AI to generate or manipulate image, audio or video content… to disclose…" | AI Act Art. 50(4) (Commission AI Act Service Desk): "Deployers of an AI system that generates or manipulates… deep fake, shall disclose…". The date is unchanged by Reg. (EU) 2026/1744. | Low | "Anyone" is too broad (deployers only; exceptions apply). | "Businesses (deployers) using AI to create deep-fake image, audio or video…" | No |
| F-10 [VERIFIED] | `/products/ai-hr-recruitment/ai-hr-automation` | AI Act high-risk classification for employment AI | Annex III 4(b) is correct. Reg. (EU) 2026/1744 moved Annex III high-risk obligations to 2 Dec 2027. | Low | Missing the new application date. | Add the 2 Dec 2027 date. | No |
| F-11 [VERIFIED] | `/products/ai-document-data-intelligence/ai-document-processing-software` | Source label "Code § 7001 (ESIGN Act)" | Cornell LII: "15 U.S. Code § 7001" | Low | Truncated citation. | Restore "15 U.S. Code § 7001". | No |
| F-12 [VERIFIED] | `/platforms/airtable-automation-services` | "…with a run-time cap it has been adjusting" | support.airtable.com: "240 seconds for Business and Enterprise Scale and 180 seconds for Team and Free" | Low | Vague where a figure is available. | State the figures. | No |
| F-13 [VERIFIED] | `/services/ai-knowledge-assistants`; `/products/ai-finance-accounting/ai-invoice-processing-software`; `/products/ai-sales-crm/ai-crm-software` | "Business Standard ($14…)"; "Bill.com"; "Microsoft Dynamics" | Google now labels the plan "Standard" (price still $14.00); bill.com brands itself "BILL"; Microsoft: "Dynamics 365 Sales" | Low | Dated product names. | Rename at next refresh. | No |
| F-14 [VERIFIED] | Many `/products` and `/platforms` pages | UK GDPR, EU AI Act, UK payment rules, EU ViDA cited on US-targeted pages | Sample: 9 of 30 randomly drawn claims were UK or EU law. They are accurate, but their prominence does not match a US audience. | Low | Not an accuracy error. A relevance question for a US buyer. | Lead with US rules (FTC, TCPA, CAN-SPAM, state laws) and keep UK and EU as secondary notes. | Yes (target markets) |
| F-15 [VERIFIED] | Fact-checked pages (sample) | 22 claims, including Zapier free plan "100 tasks/month", CAN-SPAM "10 business days", HBS/BCG "758 consultants… 12.2%… 25.1%… 40%", Airtable script limits, FCC 26-67, IRS $32M | All matched primary sources verbatim | No issue | — | — | No |

---

## 8. Unsupported company claims report

**Overall.** The site makes very few hard company claims: no client logos, client counts, testimonials, certifications, awards or partner badges anywhere in the 163 pages.
- `/about` honestly says the business is "based in Pakistan" and works "remotely with businesses in the United States and the United Kingdom".
- `/products/ai-agents-platforms/enterprise-ai-agents` states "We do not claim certifications".

The problems are concentrated in a few places.

| ID | URL | Claim (verbatim) | Evidence | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|---|
| C-1 [VERIFIED: contradiction] | `/case-studies/ai-receptionist-lead-response-automation` | "Clickmasters is a 13-year-old digital agency and software house." | Live HTML contains this sentence. The repo file `content/case-studies/clickmasters-ai-lead-response-case-study.ts` (uncommitted change) says: "15 Dec 2026: '13-year-old digital agency' replaced with the owner-confirmed facts (founded in 2022, 1,000+ projects delivered)". | **Critical** | A false age claim on the site's only proof page. It is the kind of claim Google's quality raters and buyers check, and it conflicts with the domain age (registered May 2026) and the About page. | Deploy the corrected sentence. Before it goes live, confirm the replacement "1,000+ projects delivered" can be evidenced; otherwise use only "founded in 2022". | **Yes** |
| C-2 [VERIFIED] | same | Hero "Clickmasters built an AI receptionist…"; OG title "We built an AI receptionist that answers every call, text and email in seconds"; H2 "Results: how fast and how accurately the AI handled test leads" | The same page says: "measured test results not yet published", "These are the pass thresholds set before testing, not measured results", "Nothing in this document is a claimed past result; it is the design we would build", "Part 9 is a specification our developers can start on tomorrow" | **High** | The headline layer tells a skimming reader a working system produced results. The body says it is a design. This is the most likely place a reader feels misled. | Retitle as "designed and specified" or a "reference build" (or state the real build status). Rename the H2 "Pass thresholds for the test run". Add one line on the page's nature, e.g. "Self-initiated reference design written in response to a prospective client brief; no client deployment yet". The page mentions an "Upwork brief", so confirm which is true. | **Yes** |
| C-3 [VERIFIED] | same, FAQ | "The measured figure from our test run is in the results table." / "This system replies to texts within seconds." | The results table holds only targets; the page says no measurements are published. | **High** | A false pointer to evidence that does not exist. | "Our target is $0.30 or less per lead; the measured figure will be published after the test run." / "is designed to reply…" | No |
| C-4 [SUSPECTED] | same | Dashboard image alt "30-day answered calls, response time, leads, bookings and call outcomes"; OG alt "dashboard of handled calls, qualified leads and booked appointments" | No caption says mock-up. | Medium | Looks like real operating data. | Caption "Illustrative mock-up" if that is what it is. | **Yes** |
| C-5 [VERIFIED] | same | "40+ test scenarios" (Part 2), "48 test cases" (Part 8), "Forty test leads" (Test Lab); "nine gaps we closed" over a 7-row table | Internal inconsistency | Low | Small contradictions erode a document that presents itself as precise. | Reconcile the numbers. | No |
| C-6 [VERIFIED] | `/case-studies` | "Every build we ship is written up the same way" | One case study exists, and it has no measured results. | Medium | Implies a body of shipped, written-up builds. | "Our case studies are written up the same way: …" until more exist. | **Yes** |
| C-7 [UNVERIFIABLE] | 7 solution hubs (ai-chatbots, ai-voice-agents, ai-workflow-automation, appointment-booking-automation, business-process-automation, marketing-automation, sales-automation), e.g. `/solutions/marketing-automation`, `/solutions/sales-automation` | "The rules most of our clients meet, as of December 2026:" | No client evidence anywhere on the site. | Medium | Implies an existing client base of known size and profile. | Confirm. If true, keep it; otherwise "The rules businesses like yours usually meet". | **Yes** |
| C-8 [UNVERIFIABLE] | 20 `with-*` pages | "Our proven methodology for building … on [Platform]"; "Every … build we ship on [Platform] includes error handling on every step (failures caught and retried or escalated, never silent)…"; "The build quality determines reliability, which is where an experienced partner matters." | No case study, client, or platform-specific delivery evidence on these pages | Medium | "Proven", "every" and "never" are absolute claims with no support. | Drop "proven". Phrase the rest as process standards ("we build with…"). | **Yes** |
| C-9 [VERIFIED] | 20 `with-*` pages | Eyebrow "07 By the numbers" above "Free / Automation Audit · Staged / Rollout With Human Review · One / Workflow First · Yours / Built in Your Accounts" | No numbers shown | Medium | A label promising data with none behind it reads as filler or bait. | Rename, e.g. "How we work". | No |
| C-10 [VERIFIED] | `/solutions/sales-automation/with-salesforce` | "Manual entry drops by ~80%, Salesforce reports become trustworthy…"; "A single well-scoped workflow can often go live in 1–2 weeks… 3–6 weeks"; "A single well-scoped Salesforce automation typically produces visible time savings in weeks" | Presented as "A Worked Example", with no client, date or source | **High** | An unsourced performance metric reads as a client result. | Remove "~80%", or label the scenario illustrative and give the assumptions. Back the timelines with delivery records or present them as estimates. | **Yes** |
| C-11 [VERIFIED] | `/services` vs `/services/ai-automation` vs sitemap | `/services`: "Eleven focused services…"; `/services/ai-automation`: "Six services, one team"; the sitemap has 15 `/services/*` pages | Inconsistent counts | Low | Visitors comparing pages see different numbers. | Align the counts (e.g. 11 core services plus 4 grouping pages), or drop the number. | **Yes** |
| C-12 [UNVERIFIABLE] | Sitewide footer, `/contact`, `/free-automation-audit` | "We reply within a few hours"; US (+1 325…) and UK (+44 7988…) phone numbers | Not checkable externally | Low | A service promise, and implied US/UK presence (the About page correctly says "remotely"). | Confirm the numbers are staffed and the response time is met. | **Yes** |
| C-13 [VERIFIED] | Unpublished local change | `content/case-studies/…ts` adds "founded in 2022, with 1,000+ projects delivered" | The note records owner confirmation; there is no public evidence. | Medium (once deployed) | "1,000+ projects" is a strong, checkable claim. | Keep evidence on file (project list or invoices). Consider "1,000+ digital marketing and software projects", so it is not read as 1,000 AI automation builds. | **Yes** |

---

## 9. Cross-page repetition and similarity report

**Method.** Visible main-content text was compared using 8-word shingles. Shingles present on 40 or more pages (navigation, footer, audit form) were removed, then each page's best match with any other page was measured.

| ID | URLs | Evidence | Severity | Why it matters | Action | Biz? |
|---|---|---|---|---|---|---|
| Q-1 [VERIFIED] | 20 templated `with-*` pages (all except `/solutions/sales-automation/with-salesforce`) | **55–61%** of each page's non-boilerplate text also appears on one sibling. About 1,150–1,220 words each. Identical sentences on all 20, e.g. "We're platform-honest…"; "The gap between a prototype and a system you can rely on is everything that happens when things go wrong."; "[P] is the right home for this work when it matches [audience], and when it does, this combination is hard to beat." Template artefacts listed below. | **High** | Scaled, slot-filled pages with visible artefacts are what Google's spam policy calls "scaled content abuse". At minimum they read as low-effort to a human, and the artefacts are also in FAQPage structured data. | Either (a) rewrite each page with platform-specific substance, as the site did for its hubs, or (b) noindex them, as with the for-* pages, until rewritten. As a stop-gap, fix the artefacts below now. | No (Yes for choosing a or b) |
| Q-2 [VERIFIED] | `/contact` vs `/free-automation-audit` | 79–81% overlap (about 230 words each) | Medium | Two near-identical thin pages compete for the same intent. | Make `/free-automation-audit` explain the audit (what it covers, length, deliverable), or canonicalise one to the other. | **Yes** (audit details) |
| Q-3 [VERIFIED] | 15 service pages | Shared skeleton: all 15 have "At a Glance", "Not the Right Fit" and a cost section; 14 have "Six Phases". Text overlap is low (1–11%). | Low | Consistent structure is fine; the text is distinct. | None needed. | No |
| Q-4 [VERIFIED] | `/platforms/zapier-automation-services` (20%), `/platforms/make-automation-services` (17%) | Highest overlap among long pages, mostly shared platform-comparison passages | Low | Acceptable. | Optional: make the comparison table unique per page. | No |
| Q-5 [VERIFIED] | 8 older product pages (e.g. `/products/ai-sales-crm/ai-crm-software`, `ai-lead-generation-tools`, `ai-lead-management-software`, `ai-sales-automation-software`) | 6–7% overlap, but the same boilerplate on every page: "No pitch. We reply with the steps worth automating first."; "You pay platform and AI usage costs directly"; identical model and framework lists across the 3 agent pages | Low | Repetition plus thinness (see section 10). | Handle in the planned product rewrite. | No |

**`with-*` template artefacts.** Verbatim; each is on several pages, and all should be fixed even if the pages are kept:

1. **Cost FAQ not about cost.** "What does this cost to run?" is answered with "Automation turns airtable bases from records into running systems…" (`/crm-automation/with-airtable`). The same pattern is on with-hubspot, marketing/with-salesforce and both with-n8n pages.
2. **Bare-noun slot fills** (`/ai-chatbots/with-zapier`): "Can Zapier handle chatbot?" and "Want chatbot running on Zapier?"
3. **Broken FAQ question, also in JSON-LD** (`/document-automation/with-n8n`): "Uses OCR and AI to read documents route it into business systems automatically is that what this does?"
4. **Dropped separators:**
   - "Yesn8n is an open-source…" (`/ai-workflow-automation/with-n8n`, also in JSON-LD)
   - "…the right follow-upbuilt on HubSpot."
   - "…on-brand built on Zapier."
5. **Doubled noun:** "The workflow automation workflows we most often build…"
6. **Circular "strengths":** "Built on HubSpot, it runs with the platform's strengths: teams already running sales and marketing on HubSpot."
7. **Mislabelled related cards.** "More Airtable Automation Solutions / Other solutions we build on Airtable" lists "CRM Automation with HubSpot" and "CRM Automation with Salesforce". `/ai-workflow-automation/with-n8n` lists HubSpot, Zapier and Salesforce pages under "More n8n…".
8. **Unsupported superlatives:**
   - "Zapier is the most accessible automation platform, with the largest app library and the fastest path from idea to running Zap."
   - "Salesforce is the enterprise CRM standard, with enormous capability that most orgs use a fraction of."
   - "the deepest AI/LLM support of the mainstream tools" (n8n)
   - "Airtable is the flexible database-meets-spreadsheet platform" (Airtable now describes itself as an "app-building platform")
9. **Lower-case brand names from slot fills:** "airtable bases", "Automation and ai extend…".
10. **Three sections share one eyebrow.** "Overview" is used on sections 01, 03 and 04.

---

## 10. Page-by-page quality assessment

**Columns.**
- **Words:** visible main-content words, including FAQs.
- **Pkg:** whether the page went through the site's documented research and fact-check package (`seo-content/`).
- **Overlap:** share of non-boilerplate text found on the most similar other page.
- **Rating:** the auditor's people-first judgement:
  - **Strong:** specific, sourced, first-hand detail;
  - **Adequate:** useful but partly generic;
  - **Weak:** generic, thin or template;
  - **Fix:** contains a finding above.

Pages not individually fact-checked are rated on structure, specificity and the sampled evidence.

### Core and hubs

| URL | Words | Pkg | Overlap | Rating | Notes |
|---|---|---|---|---|---|
| `/` | 1,826 | no | 6% | Adequate | No proof elements, which matches the business's stage. |
| `/about` | 917 | yes | 11% | Strong | Honest location and founder statement. Owner items are open per earlier review. |
| `/contact` | 235 | no | 79% | Weak | Q-2, C-12 |
| `/free-automation-audit` | 231 | no | 81% | Weak | Q-2; does not explain the audit |
| `/privacy-policy` | 274 | no | 3% | Adequate | Short; legal review is outside this audit |
| `/terms-conditions` | 344 | no | 2% | Adequate | Same |
| `/services` | 502 | no | 12% | Fix | C-11 |
| `/solutions` | 1,138 | no | 8% | Adequate | Hub |
| `/products` | 1,450 | no | 6% | Adequate | Hub |
| `/industries` | 566 | no | 1% | Adequate | Hub |
| `/platforms` | 570 | no | 1% | Fix | n8n "Open Source" card (F-1) |
| `/blog` | 972 | no | 10% | Adequate | Hub |
| `/case-studies` | 381 | no | 18% | Fix | C-6 |
| `/case-studies/ai-receptionist-lead-response-automation` | 3,794 | no | 0% | **Fix** | C-1 (Critical), C-2, C-3, C-4, C-5, F-4, F-5. Body detail is strong; the headline layer misleads. |

### Services (15): all packaged

| URL | Words | Overlap | Rating | Notes |
|---|---|---|---|---|
| `/services/robotic-process-automation` | 10,322 | 1% | Strong | O-1 (quote marks) |
| `/services/business-process-automation` | 8,957 | 5% | Strong | — |
| `/services/ai-reporting-automation` | 9,142 | 5% | Strong | — |
| `/services/ai-knowledge-assistants` | 9,138 | 6% | Strong | F-13 (plan name), L-4 |
| `/services/ai-chatbots` | 8,434 | 5% | Strong | L-4 (bot-blocked Meta links) |
| `/services/ai-agent-development` | 8,137 | 7% | Strong | — |
| `/services/ai-lead-generation` | 7,968 | 6% | Strong | — |
| `/services/ai-voice-agents` | 7,489 | 6% | Strong | — |
| `/services/ai-workflow-automation` | 7,129 | 9% | Strong | — |
| `/services/ai-agents-and-assistants` | 7,057 | 10% | Adequate | Grouping page |
| `/services/data-and-integration` | 7,007 | 11% | Adequate | Grouping page |
| `/services/business-growth-automation` | 6,571 | 11% | Adequate | Grouping page |
| `/services/ai-strategy-advisory` | 6,254 | 4% | Strong | — |
| `/services/ai-automation` | 6,231 | 11% | Fix | C-11 ("Six services") |
| `/services/custom-ai-development` | 6,110 | 4% | Strong | — |

### Solutions hubs (14): all packaged

All 14 are rated **Adequate–Strong**, with overlap of 4–9%:
`/solutions/ai-agents`, `/ai-chatbots`, `/ai-voice-agents`, `/ai-workflow-automation`, `/appointment-booking-automation`, `/business-process-automation`, `/crm-automation`, `/customer-support-automation`, `/document-automation`, `/invoice-automation`, `/lead-generation-automation`, `/marketing-automation`, `/reporting-automation`, `/sales-automation`.

C-7 ("most of our clients") applies to 7 of them.

### Solutions `with-*` (21): none packaged

| URL | Words | Overlap | Rating |
|---|---|---|---|
| `/solutions/ai-chatbots/with-salesforce` | 1,163 | 56% | Weak (Q-1) |
| `/solutions/ai-chatbots/with-zapier` | 1,195 | 58% | Weak (Q-1, superlatives) |
| `/solutions/ai-workflow-automation/with-hubspot` | 1,211 | 55% | Weak (Q-1) |
| `/solutions/ai-workflow-automation/with-n8n` | 1,181 | 57% | **Fix** (F-1, F-1b, Q-1) |
| `/solutions/ai-workflow-automation/with-salesforce` | 1,183 | 57% | Weak (Q-1) |
| `/solutions/ai-workflow-automation/with-zapier` | 1,204 | 57% | Weak (Q-1, superlatives) |
| `/solutions/crm-automation/with-airtable` | 1,161 | 56% | Weak (Q-1) |
| `/solutions/crm-automation/with-hubspot` | 1,176 | 59% | Weak (Q-1) |
| `/solutions/crm-automation/with-salesforce` | 1,162 | 59% | Weak (Q-1) |
| `/solutions/customer-support-automation/with-zapier` | 1,218 | 55% | Weak (Q-1) |
| `/solutions/document-automation/with-airtable` | 1,166 | 56% | Weak (Q-1) |
| `/solutions/document-automation/with-n8n` | 1,153 | 59% | **Fix** (F-1, F-1b, broken FAQ) |
| `/solutions/document-automation/with-salesforce` | 1,167 | 58% | Weak (Q-1) |
| `/solutions/lead-generation-automation/with-hubspot` | 1,210 | 57% | Weak (Q-1) |
| `/solutions/lead-generation-automation/with-salesforce` | 1,184 | 58% | Weak (Q-1) |
| `/solutions/marketing-automation/with-hubspot` | 1,170 | 59% | Weak (Q-1) |
| `/solutions/marketing-automation/with-salesforce` | 1,158 | 59% | Weak (Q-1, "enterprise CRM standard") |
| `/solutions/reporting-automation/with-n8n` | 1,141 | 61% | **Fix** (F-1b, Q-1) |
| `/solutions/reporting-automation/with-salesforce` | 1,144 | 60% | Weak (Q-1) |
| `/solutions/sales-automation/with-hubspot` | 1,181 | 59% | Weak (Q-1) |
| `/solutions/sales-automation/with-salesforce` | 1,643 | 5% | **Fix** (C-10: "~80%") |

### Products (71)

**Packaged and rated Adequate–Strong.** All are 4,500–8,600 words with 1–8% overlap:
- **Category pages (11):** all 11.
- **Customer support:** `ai-chatbot-software`, `ai-customer-service-automation`, `ai-customer-support-software`, `ai-voice-agent`.
- **Document and data:** `ai-data-extraction-software`, `ai-document-processing-software` (F-11), `ai-ocr-software` (L-3).
- **E-commerce:** all 5 child pages.
- **Finance:** `ai-accounting-automation`, `ai-bookkeeping-software`.
- **HR:** all 5 child pages (O-2 on resume screening; F-10 on ai-hr-automation).
- **Marketing:** `ai-campaign-management-software`, `ai-email-automation`, `ai-marketing-automation-software`, `ai-social-media-automation`.
- **Sales:** `ai-sales-assistant`.
- **Workflow:** `ai-task-automation`, `business-process-automation-software` (F-8), `enterprise-workflow-automation`.
- **General:** all 9 child pages.
- **Industry-specific:** all 5 child pages (L-2 on education).

On the category pages, `/products/ai-agents-platforms` carries F-2, `/products/ai-marketing-automation` F-9 and `/products/ai-finance-accounting` L-1.

**Not packaged (18).** These are 2,300–3,700 words with 2–7% overlap:

| URL | Words | Rating | Notes |
|---|---|---|---|
| `/products/ai-agents-platforms/ai-agent-platform` | 3,638 | Fix | F-2; otherwise Adequate (useful six-layer model) |
| `/products/ai-agents-platforms/multi-agent-systems` | 3,272 | Fix | F-2; honest "one agent is often better" framing |
| `/products/ai-agents-platforms/autonomous-ai-agents` | 3,565 | Fix / Weak | F-2; about 5 checkable specifics |
| `/products/ai-agents-platforms/enterprise-ai-agents` | 3,362 | Adequate | Correctly declines to claim certifications |
| `/products/ai-customer-support/ai-virtual-assistant` | 2,863 | Weak (not fact-checked) | Generic pattern |
| `/products/ai-document-data-intelligence/ai-contract-analysis` | 3,732 | Adequate (not fact-checked) | — |
| `/products/ai-document-data-intelligence/intelligent-document-processing` | 3,589 | Fix / Strong | F-7; good confidence-routing example |
| `/products/ai-finance-accounting/ai-expense-management-software` | 3,362 | Adequate (not fact-checked) | — |
| `/products/ai-finance-accounting/ai-financial-automation` | 3,408 | Adequate (not fact-checked) | — |
| `/products/ai-finance-accounting/ai-invoice-processing-software` | 3,402 | Fix / Strong | F-7, F-13; strong matching example |
| `/products/ai-marketing-automation/ai-seo-automation-tools` | 2,580 | Fix / Weak | F-6; about 4 specifics; names no data sources |
| `/products/ai-sales-crm/ai-crm-software` | 2,585 | Weak | About 3–4 specifics; ignores native CRM AI |
| `/products/ai-sales-crm/ai-lead-generation-tools` | 2,797 | Weak (not fact-checked) | Same pattern as ai-crm-software |
| `/products/ai-sales-crm/ai-lead-management-software` | 2,524 | Weak (not fact-checked) | Same |
| `/products/ai-sales-crm/ai-sales-automation-software` | 2,344 | Weak (not fact-checked) | Same |
| `/products/ai-workflow-business-process-automation/ai-workflow-automation-software` | 2,950 | Fix / Strong | F-1c; best decision-support page in this group |
| `/products/ai-workflow-business-process-automation/intelligent-process-automation` | 2,810 | Adequate (not fact-checked) | — |
| `/products/ai-agents-platforms/ai-agent-development` | 4,958 | Fix (packaged) | F-2 |

### Industries (8) and platforms (6): all packaged

| URL | Words | Overlap | Rating |
|---|---|---|---|
| `/industries/ai-automation-for-finance-accounting` | 9,312 | 5% | Strong |
| `/industries/ai-automation-for-ecommerce` | 7,552 | 2% | Strong |
| `/industries/ai-automation-for-law-firms` | 6,477 | 7% | Strong |
| `/industries/ai-automation-for-real-estate` | 6,194 | 6% | Strong |
| `/industries/ai-automation-for-healthcare` | 6,018 | 8% | Strong |
| `/industries/ai-automation-for-saas` | 5,892 | 7% | Strong |
| `/industries/ai-automation-for-marketing-agencies` | 5,680 | 10% | Adequate |
| `/industries/ai-automation-for-professional-services` | 5,611 | 11% | Adequate |
| `/platforms/n8n-automation-services` | 7,198 | 11% | Strong (correct licence wording, but related cards say "Open-source"; F-1) |
| `/platforms/gohighlevel-automation-services` | 7,169 | 8% | Strong |
| `/platforms/make-automation-services` | 6,922 | 17% | Adequate |
| `/platforms/airtable-automation-services` | 6,613 | 9% | Strong (F-12) |
| `/platforms/hubspot-automation-services` | 6,478 | 9% | Strong |
| `/platforms/zapier-automation-services` | 6,066 | 20% | Adequate |

### Blog (15)

| URL | Words | Pkg | Rating | Notes |
|---|---|---|---|---|
| `/blog/n8n-vs-zapier-vs-make` | 2,800 | no | **Fix** | F-3, F-3b, F-3c, F-3d; licence wording correct |
| `/blog/ai-agents-vs-workflow-automation` | 2,561 | no | Adequate | Low-risk claims; no updated date |
| The other 13 posts* | 3,200–4,800 | yes | Strong | 2–3% overlap; O-3 on rag-evaluation |

\* `ai-agent-evaluation-checklist`, `ai-agents-vs-ai-assistants`, `ai-chatbot-testing`, `ai-voice-agent-testing`, `bpa-vs-rpa-vs-workflow-automation`, `crm-erp-integration`, `how-to-automate-a-business-process`, `how-to-automate-business-reporting`, `inbound-lead-funnel-audit`, `processes-suitable-for-rpa`, `rag-evaluation`, `sales-automation-vs-marketing-automation`, `workflow-automation-roi`.

**Totals (163 pages).**
- Strong or Adequate: about 115.
- Weak: about 28 (20 `with-*`, 2 contact/audit, 6 thin product pages).
- Carrying at least one "Fix" finding: about 30. These overlap with the Weak group.

---

## 11. Prioritised correction roadmap

| Order | Action | Findings | Pages | Effort | Needs business input |
|---|---|---|---|---|---|
| **1** | Deploy the corrected company sentence on the case study, and confirm "1,000+ projects" can be evidenced before it goes live | C-1, C-13 | 1 | Minutes (the fix already exists locally) | **Yes** |
| **2** | Fix the case study's headline layer: title, H1, OG wording, the "Results" H2, the FAQ "measured figure", "replies within seconds", mock-up captions, test counts | C-2, C-3, C-4, C-5 | 1 | 1–2 hours | **Yes** (real build status; client or self-initiated) |
| **3** | Correct the n8n licence and data-residency claims everywhere, including FAQ JSON-LD and related-card blurbs | F-1, F-1b, F-1c | ~8 | 1 hour (template-level) | No |
| **4** | Remove or label the "~80%" metric and the unsupported timelines on sales/with-salesforce | C-10 | 1 | 30 min | Yes |
| **5** | Fix the `with-*` template artefacts: cost FAQs, slot fills, broken FAQ, separators, related-card labels, "By the numbers", "proven", superlatives | Q-1 list, C-8, C-9 | 20 | Half a day (template-level) | No |
| **6** | Decide the future of the 20 `with-*` pages: rewrite with platform-specific substance, or noindex like the for-* pages until rewritten | Q-1 | 20 | Decision now; rewrite later | **Yes** |
| **7** | Replace AutoGen with Microsoft Agent Framework (or mark it archived) | F-2 | 5 | 1 hour | No |
| **8** | Update `/blog/n8n-vs-zapier-vs-make`: app counts, Sub-Zaps, Rollback condition, Autoreplay and Make caveats, checked date | F-3–F-3d | 1 | 1 hour | No |
| **9** | Confirm or reword "most of our clients", "Every build we ship is written up", service counts, response time | C-6, C-7, C-11, C-12 | ~9 | 1 hour | **Yes** |
| **10** | Confirm the HBR figures with access, or soften them; drop "larger companies" | F-4 | 1 | 30 min | Yes (access) |
| **11** | Fix the privacy overstatements and the unsourced SEO statistic | F-6, F-7 | 3 | 30 min | No |
| **12** | Differentiate `/free-automation-audit` from `/contact` | Q-2 | 2 | 1–2 hours | **Yes** (audit scope) |
| **13** | Small accuracy items: UK payment-reporting timing, AI Act wording and dates, ESIGN citation, Airtable cap, product names | F-5, F-8–F-13 | ~8 | 1–2 hours | No |
| **14** | Add quotation marks to 3 near-verbatim credited quotes | O-1–O-3 | 3 | 15 min | No |
| **15** | Point `/ai-integration-services` redirects at the equivalent product page; optionally collapse the 2-hop chain | R-1, R-2 | config | 15 min | No |
| **16** | Use real content dates for sitemap `lastmod` | SM-5 | config | 1–2 hours | No |
| **17** | Browser-check 3 unreachable sources; refresh about 35 moved citation URLs at the next page refresh | L-1, L-2, L-3, L-6 | ~20 | 1–2 hours | No |
| **18** | Pull GSC "Not found (404)" and "Crawled – currently not indexed" exports to confirm no old URL with links or impressions is being missed | 2.3 | — | 30 min | **Yes** (GSC access) |

**Do not:**
- redirect any 404 to the homepage;
- add a redirect for the 10 guessed slugs in 2.3 unless GSC shows them;
- touch the 182 for-* noindex setup or the 50 working redirects. They are correct.

---

## The most serious problems to fix first

1. **False company age on the live case study** ("13-year-old digital agency" vs founded 2022). Critical. The fix is already written locally and only needs confirmation and deployment.
2. **The case study presents a design as a delivered result.** "We built", a "Results" heading, and an FAQ pointing to measured figures that do not exist.
3. **n8n described as "open-source", with a promise that data "never leaves your environment".** Both are contradicted by n8n's own licence and docs, and by this site's own n8n page.
4. **An unsourced "~80%" performance metric** on `/solutions/sales-automation/with-salesforce`, presented as a worked example.
5. **20 template-generated `with-*` pages** with visible slot-fill artefacts (including in FAQ structured data), empty "By the numbers" sections, "proven" claims without proof, and 55–61% shared text. Fix the artefacts now, then rewrite or noindex the pages.
6. **AutoGen recommended for new builds on 5 pages** after Microsoft archived it.
7. **Stale facts in the n8n vs Zapier vs Make comparison**, a page that advertises a "checked" date.

**No action needed** on 404s, soft 404s, redirect loops, internal links, images, canonicals or sitemap membership. The few technical items (R-1, R-2, SM-5, L-1 to L-6) are Low severity.

---

## 12. Fix status (15 December 2026, in the working tree, not committed or deployed)

**Checks after the changes:** `tsc --noEmit` passes, ESLint reports no errors, and `next build` completes. The rendered output was spot-checked for the n8n page, the case study, `/free-automation-audit` and `sitemap_solutions.xml`.

**Fixed:**
- **C-1:** "13-year-old" is no longer in the build output. The owner-confirmed "founded in 2022" text, already in the working tree, now renders.
- **C-2 to C-5:** case study.
  - "built" becomes "designed" in the meta description, OG title and intro.
  - Project type now reads "Reference design … written in response to a prospective client's brief".
  - The H2 now reads "Pass thresholds: …".
  - The FAQ no longer claims a measured figure, and "is designed to reply" replaces the old wording.
  - Dashboard images are labelled as illustrative mock-ups.
  - The gaps table now says "seven gaps", matching its 7 rows.
- **F-4, F-5:** HBR wording now reads "2011 study… those that did respond". "larger companies" is gone. The Live API "preview" line is corrected. NZ now says "mobile operators require".
- **F-1, F-1b, F-1c:** all "open-source" n8n claims are removed, including the `/platforms` card. "Never leaves your environment" is replaced with the diagnostics and cloud-AI caveat. The n8n per-run pricing is corrected on the workflow software page and in the legacy service file.
- **Q-1, C-8, C-9:** all 20 templated `with-*` pages.
  - Platform blurbs are replaced with sourced wording (n8n licence and pricing, Zapier's 10,000+ apps, Salesforce's own description, HubSpot's 311,000+ customers, Airtable's app-building platform).
  - The "right home… hard to beat", "proven methodology", "every… never silent", "almost certainly" and "experienced partner" lines are rewritten.
  - The cost FAQs now answer cost, and the echo questions are rewritten.
  - Slot-fill grammar and the dropped separators are repaired, including in the FAQPage JSON-LD.
  - The sections have distinct eyebrows, and the stats block is labelled "How we work with you".
  - The related-cards heading no longer claims every card is on the same platform (`lib/inline-links.ts`).
- **C-10:** `/solutions/sales-automation/with-salesforce`.
  - The "~80%" figure is removed, and the example is labelled "illustrative, not a client result".
  - The timelines are no longer given as figures, and the "typically" returns are replaced with aims.
  - Its related cards now point to indexable Salesforce pages instead of noindexed for-* pages.
- **F-2:** AutoGen is replaced with Microsoft Agent Framework, which Microsoft calls "the next generation of both Semantic Kernel and AutoGen" (learn.microsoft.com, checked 15 Dec 2026), on 4 pages and one keyword list. `/ai-agent-development` was already correct.
- **F-3 to F-3d:** `/blog/n8n-vs-zapier-vs-make`.
  - App counts are now 10,000+ and 3,500+.
  - The Sub-Zap task rule, the Autoreplay timing and the custom-handler side effect are corrected, and the Rollback condition is added.
  - Make's AI-provider and Code credit rules are added.
  - The n8n self-hosting caveat is added, and the checked dates are moved to 2026-12-15.
- **F-6, F-7, F-8, F-9, F-12, F-13 (Google plan name):** fixed in place.
- **O-2:** the Greenhouse wording is now in quotation marks.
- **C-6, C-7:** "Every build we ship is written up" and "most of our clients" (on 7 hubs) are reworded.
- **Q-2:** `/free-automation-audit` now has its own "What the free automation audit covers" section. It is built only from promises the site already makes (30 minutes, one workflow, no obligation, scoped proposal, no fixed prices), through a new `children` slot on `ContactPage`.
- **R-1:** both `ai-integration-services` redirects now go to `/products/general-ai-automation/ai-integration-services`.
- **SM-5:** build-time `<lastmod>` is removed from the 6 page sitemaps. The blog sitemap keeps its real post dates.
- **L-3, L-6:**
  - 121 moved citation URLs are updated where the target is provably the same document (same path, same article ID or a renamed doc).
  - DOIs are kept as DOIs.
  - The Document AI language citation now points to the processors list, which states "more than 200 languages".

**Closed by business confirmation (15 Dec 2026):** C-1 and C-13. The owner confirmed that Clickmasters was founded in 2022 and has delivered 1,000+ projects. Both statements stay in the case study and in `lib/company-facts.ts`.

**Found to be correct already, no change needed:**
- F-10 (the HR page already gives the 2 Dec 2027 date).
- F-11 (the citation is stored in full; the report's sentence splitter had cut it).
- O-1 and O-3 (already in quotation marks).
- C-11 (11 services plus 4 grouping pages; the "six services" are the AI Automation group).

**Left open:**
- **Q-1 decision:** whether to rewrite the 20 `with-*` pages properly or noindex them. They are cleaned up but still 55–61% shared template.
- **C-12:** confirm the US and UK numbers are staffed and the "within a few hours" response time holds.
- **F-4:** confirm the HBR figures with full-text access.
- **L-1, L-2:** Ardent Partners and Bromcom still do not connect from here. Check them in a browser before removing the citations.
- **L-6 remainder:** 75 moved citations whose new target is a different page (e.g. ElevenLabs transfer-to-human → transfer-to-number, Shopify Flow limitations → reference index, HubSpot Breeze → Agent Hub). Each needs its claim re-checked before its link changes.
- **R-2:** the two-hop `/services/ai-consulting/` redirect remains. Next.js strips the trailing slash before custom redirects run, so the explicit rule cannot fire. It is harmless.
- **F-13:** "Bill.com" and "Microsoft Dynamics" are left as they are. Both remain accurate names (Bill.com LLC; the Dynamics product family).
- **F-14:** leading with US rules over UK and EU ones is a content-strategy decision, not a correction.

### 12.x Update, 15 Dec 2026 (later)

**Company facts: one wording everywhere.** `lib/company-facts.ts` now holds `agencyType: "digital marketing and software agency"` alongside `foundingYear` (2022) and `projectsDeliveredText` (1,000+ projects delivered). Where each page now stands:

- **About page, homepage FAQ, footer, llms.txt, Organization schema:** read the facts from that file.
- **Homepage FAQ:** now also states the project count.
- **Case study:** both company lines are now identical: "Clickmasters is a digital marketing and software agency, founded in 2022, with 1,000+ projects delivered." The file is generated from the docx, so its header lists every hand edit that must be copied into the docx before the generator is re-run.
- **Old wording:** "digital agency and software house" no longer appears anywhere.

**L-1 / L-2 closed.** Ardent Partners and Bromcom fail only from the local network. Fetched elsewhere, they return HTTP 200 and the cited figures match.

**Moved citations: 48 reviewed against the live pages, with verbatim quotes.**

- **Updated to the current or a better URL:** 47 citations, with 18 labels updated to match the new page titles.
- **Sentences corrected to match the source:**
  - Algolia: "Trending items" starts from the last 15 days, not 30/90.
  - Salesforce Marketing Cloud: now uses the source's wording.
  - Shopify: the subscription is deleted after failed retries only for subscriptions set up through the Admin API.
  - Mistral OCR: the old claim was "more than 40" languages. It now says "OCR 4 supports 170 languages across 10 language groups", with a new source.
- **Re-pointed, because the redirect target does not support the claim:**
  - Copilot admin blocking now points to the "Block users from using Copilot Chat" anchor.
  - Breeze Assistant credits now point to "Use Breeze Assistant".
  - Klaviyo Customer Agent now points to the Product Recommendations skill article.
- **Removed (cannot be verified):** the Shared Assessments SIG link and its "21 risk control areas" detail. Every sharedassessments.org page is behind a login. The sentence now names the SIG questionnaire only.
- **Still open (no source on the cited page):**
  - "Formal Opinion 510, issued in March 2024" (legal page). The ABA opinion PDF would cover it.
  - Hootsuite "captions in a tone or style you choose" (social-media page). This rests on the Hootsuite Blog source, which has not been re-checked.
  - "zero data retention on Vertex AI". Google's page now says "Gemini Platform".
