# SEO Content Root-Cause Audit: why Google impressions are low

**Site:** https://clickmastersaiautomation.com/ (US market)
**Date:** 15 December 2026
**Type:** Read-only content audit. No source file, metadata, URL, link, schema, robots or sitemap was changed while producing it.
**Companion files:**
- PAGE_BY_PAGE_CONTENT_AUDIT.md
- KEYWORD_TO_URL_MAPPING.csv
- CONTENT_GAP_ANALYSIS.md
- TOPICAL_AUTHORITY_AUDIT.md
- CONTENT_IMPROVEMENT_ROADMAP.md

This audit does not repeat the earlier trust and 404 audits. These cover that ground:
- AI_AUTOMATION_SEO_ROOT_CAUSE_AUDIT.md
- WEBSITE_404_AND_CONTENT_AUTHENTICITY_AUDIT_2026-12-15.md
- GSC_RPA_BPA_INVESTIGATION_2026-12-15.md

Where this audit relies on one of their findings, it says so.

---

## 1. Evidence base and limits

| Source | What was done | Limit |
|---|---|---|
| Live site | All 163 sitemap URLs crawled on 15 Dec 2026 with a Googlebot user agent. All returned 200, none noindex. Main text was extracted without nav and footer. | Text crawl only. Images and layout were not reviewed here. |
| Repository | `content/`, `app/` and `components/` read and compared with the live text. | The repo is **ahead of the live site**; see §3. |
| Overlap analysis | Each page scripted for phrase ownership (title, H1, meta keywords and body counts) across 71 phrases, repeated H2 patterns, repeated sentences and 8-word shingle overlap between pages. | It shows lexical overlap. Whether Google actually cannibalises needs GSC query→page data. |
| Page reading | Four reviewers read every page's outline and the full text of about 40 pages. Each claim used here was spot-checked against the crawl text. | The other pages were skimmed by section. |
| Search results | About 60 WebSearch queries were run (US index). | **Not Google. No positions.** It shows which kinds of site rank for a query, not where Clickmasters ranks. |
| Competitor pages | About 15 competitor pages fetched (LOW/CODE Agency, LaunchPad Lab, n8n Lab, Redwerk, WisdmLabs, Zignuts, Agency Partner Interactive, Bitovi). Planext was seen only on Upwork. | Word counts are estimates. masterofcode.com refused the fetch. |
| Google Search Console | **Not available.** The only GSC data is the 10-query table in GSC_RPA_BPA_INVESTIGATION: 13 Sep–12 Dec, 1,735 US impressions, 1 click, no positions, no pages. | See §8 for the missing data. |
| Keyword volume / difficulty | **Not available.** The Ubersuggest connector is not signed in. | No volumes or KD figures appear anywhere in these files. |

**Labels:**
- **OBSERVED:** quoted or counted from the crawl, the repo or the search results.
- **HYPOTHESIS:** inference that GSC or a Google check must confirm.

---

## 2. Short answer

The site does not have a content *quality* problem in the usual sense. Most long pages are specific, well sourced and honest (typical scores 7–8/10). It has five problems that stop that content from earning impressions:

1. **Architecture fragmentation and intent mismatch.**
   - 163 indexable URLs are spread across four parallel families: /services, /solutions, /products and /industries. Plus 21 with-* template pages.
   - These families answer the same head terms. For example, "workflow automation" is in the title, H1 or meta keywords of 31 pages, and "ai agent(s)" of 14.
   - Most of those head terms show software vendors, directories or definitions in the search results, not agencies. *(OBSERVED overlap and search-result types. Cannibalisation itself is a HYPOTHESIS until GSC query→page data is available.)*
2. **No first-hand proof.**
   - There is no named client, no measured result, no named author and no partner listing.
   - The single case study is, by its own words, a reference design ("measured test results not yet published").
   - In the search results where small agencies do rank, the ranking agency pages lead with named, quantified client results and price ranges. *(OBSERVED)*
3. **Template sameness at site scale.**
   - The 15 service pages share one 22-section skeleton. 28 solution, platform and industry pages share another. 70 of 71 product pages share a third.
   - The 21 with-* pages share 79–94% of their sentences.
   - The free-audit form block appears on 141 pages. *(OBSERVED)*
4. **The commercial answer is buried.**
   - Service pages are 6,000–10,000 words.
   - Cost appears 63–79% of the way down.
   - Clickmasters never states its own fee range, and there is no proof near the top. *(OBSERVED)*
5. **Recency and the deploy gap.**
   - Almost every page was rewritten between 5 and 15 December, so Google has had days, not months, to reassess it.
   - The live site still serves fixes that exist only in the repo: the with-* noindex, the company facts, the n8n licence wording and the case-study claim. *(OBSERVED repo vs live diff)*

Behind all five sits the authority and domain-age constraint that the 15 Dec root-cause audit already documented. This audit does not repeat it, but it caps how much any content change can do.

---

## 3. What the GSC data does and does not show

**OBSERVED** (GSC_RPA_BPA_INVESTIGATION):
- 1,735 US impressions and 1 click over 13 Sep–12 Dec.
- 46% of the top-10 impressions come from RPA-services queries.
- 40% come from BPA services, consulting and consultant queries.
- 10% from "business automation services".
- 5% from "ai data extraction software".

What this means:
- **Low impressions, not low CTR.** With 1,735 impressions in three months, CTR is not the bottleneck. One click means the pages are rarely shown, and when shown are almost certainly far from the top (HYPOTHESIS: positions were not supplied).
- **Google already associates the site with "services" queries for RPA and BPA.** Those are commercial queries where enterprise firms and directories dominate the results (OBSERVED in WebSearch). They are the hardest place for a new domain to win.
- **Almost no impressions from the 70 product pages or the 15 blog posts appear in the top 10.** HYPOTHESIS: those pages are not ranking within the first pages for their head terms. The search results show why: the "AI X software" results are vendor pages, G2, Capterra and listicles; see §5.2.

**Repo is ahead of live (OBSERVED, 15 Dec):**

| Issue | Live | Repo |
|---|---|---|
| 21 /solutions/*/with-* pages | indexable, self-canonical, in sitemap | noindexed |
| "founded 2022 / 1,000+ projects" | absent from all 163 pages | on homepage FAQ, /about, case study |
| /platforms n8n "Open Source" | live | "Source-available (fair-code)" |
| Case study "13-year-old digital agency" | live | replaced with confirmed facts |
| 5 new blog posts (readiness, scope, lead qualification, voice cost, KB prep) | not live | built and committed (7315d2b) |

**This is the cheapest high-impact action available: deploy.** It needs owner approval and is outside this content audit.

---

## 4. Answers to the ten questions

### 4.1 Why are impressions low?
Because the pages that exist are either:
- (a) aimed at head terms whose search results Google gives to vendors, directories or enterprise firms (§5.2);
- (b) split across several near-equivalent URLs for the same query (§5.1); or
- (c) new or recently rewritten, with no proof signals that would justify ranking a 7-month-old domain above established agencies (§5.4).

The deploy gap (§3) means Google is still crawling the weaker live versions of several pages.

### 4.2 What is the primary cause?
**Search-intent and architecture mismatch, compounded by missing first-hand proof.**
- The site publishes about 140 long pages answering about 30 distinct topics from four angles (service, solution, product, industry).
- Most of those angles target head terms where an agency page is the wrong page type.
- Where an agency page is the right type ("n8n automation agency", "business process automation services", "ai automation agency"), the ranking competitors win on named client results, prices and third-party validation, which Clickmasters lacks.

Content depth is **not** the primary cause. Several pages are deeper and better sourced than the competitors that do appear (§6 of CONTENT_GAP_ANALYSIS.md).

### 4.3 Which pages have the biggest weaknesses?

| Page(s) | Weakness | Evidence |
|---|---|---|
| 21 /solutions/*/with-* | Thin template pages, still live and indexable | 79–94% of sentences shared; "open-source" n8n error; "~80%" unsourced claim |
| 17 old-template /products pages | No sources, product-style claims for an agency with no products | e.g. ai-crm-software "Our AI CRM software adds an intelligence layer"; ai-seo-automation-tools names no SEO tool; 0 dated facts |
| /case-studies and the AI receptionist case study | Proof page with no proof; internal documents published | "Fully Documented", "Every build we ship is written up the same way" over one design with no results; rows "Upwork brief", "SEO pack", "Website page — Draft" |
| /industries, /platforms, /solutions, /services, /products hubs | Generic copy; /industries contradicts its children | "legal research workflows", "HIPAA-compliant communication workflows"; /services "Eleven focused services" above 15 cards |
| Homepage | Keyword insertion, no proof | "AI automation agency" ×9, including "Our AI automation agency chatbot builds answer common questions" |
| /blog/ai-agents-vs-workflow-automation, /blog/n8n-vs-zapier-vs-make | Keyword-variant stuffing | Variants repeated 9/8/8/7 times; no external source; the n8n post promises "pricing pages linked at the end" but shows no price |

### 4.4 Which pages target the wrong keywords?
- **The "AI X software/tools" product pages.** 8 of 10 head terms checked return only vendors, review sites and listicles. The pages say "we do not sell … software". The page type cannot satisfy the query.
- **Solution hubs on bare head terms:**
  - marketing automation (intent match 4)
  - CRM automation (5)
  - sales automation (5)
  - AI agents (6)

  These head terms return vendor definitions.
- **/services/ai-lead-generation.** Its results are tool comparisons (Apollo, ZoomInfo); the page covers inbound lead qualification only.
- **/blog/inbound-lead-funnel-audit.** Its results read the term as a traffic→MQL marketing-funnel audit, which the post explicitly excludes.
- **/blog/rag-evaluation.** The head term is owned by developer documentation. The post's unique value is permission and freshness testing.
- **/services/ai-automation, /services/ai-agents-and-assistants, /services/business-growth-automation, /services/data-and-integration.** Hub pages posing as services (intent match 4).

### 4.5 Which pages compete with each other?
Full mapping is in KEYWORD_TO_URL_MAPPING.csv. The strongest clusters (OBSERVED lexical overlap; HYPOTHESIS for actual cannibalisation):

| Query family | Competing live URLs |
|---|---|
| ai workflow automation | /services/ai-workflow-automation, /solutions/ai-workflow-automation, /products/…/ai-workflow-automation-software, 4 with-* pages, /services/ai-automation (keywords) |
| business process automation | /services/business-process-automation, /solutions/business-process-automation, /products/ai-workflow-business-process-automation, /products/…/business-process-automation-software, /blog/bpa-vs-rpa-vs-workflow-automation |
| reporting automation | /services/ai-reporting-automation, /solutions/reporting-automation (H1 "…How to Automate Your First Report"), /blog/how-to-automate-business-reporting, 2 with-* pages |
| ai voice agent | /services/ai-voice-agents, /solutions/ai-voice-agents, /products/ai-customer-support/ai-voice-agent, /blog/ai-voice-agent-testing (+ unreleased cost post) |
| ai chatbot | /services/ai-chatbots, /solutions/ai-chatbots, /products/ai-customer-support/ai-chatbot-software |
| ai agents | /services/ai-agent-development, /services/ai-agents-and-assistants, /solutions/ai-agents, /products/ai-agents-platforms + 5 children, 2 blog posts |
| healthcare / legal / real estate | /industries/* vs /products/industry-specific-ai-automation/* (same topic, same audience) |
| finance | /industries/ai-automation-for-finance-accounting vs /products/ai-finance-accounting + 5 children vs /solutions/invoice-automation |
| CRM / sales / marketing | /solutions/{crm,sales,marketing}-automation vs /products/ai-sales-crm/* and /products/ai-marketing-automation/* vs 7 with-* pages vs the blog comparison |
| BPA vs RPA comparison | /blog/bpa-vs-rpa-vs-workflow-automation vs H2 sections on /services/business-process-automation, /services/robotic-process-automation, /services/ai-automation |
| n8n / Zapier / Make | /blog/n8n-vs-zapier-vs-make vs /products/…/ai-workflow-automation-software ("n8n vs Make vs Zapier") vs /platforms/* vs with-* |
| industry hub | /industries vs /products/industry-specific-ai-automation |

**Correction to one reviewer finding.** The product reviewer flagged /products/general-ai-automation/ai-integration-services as an exact cannibal of `/services/ai-integration-service(s)` and listed similar clashes with `/services/ai-marketing-automation`, `/services/ai-customer-support-automation` and `/services/ai-data-document-automation`.
- Those service URLs **return 404 with noindex on the live site** (checked 15 Dec). They exist only as content files in `content/services/` and are not in the sitemap.
- So those clashes do not exist on the live site.
- The leftover files are a maintenance risk, not a ranking problem.

### 4.6 Which pages have genuine potential?
Potential here means a page type that matches what the search results reward, plus unique, verifiable content.

| Page | Why it has potential |
|---|---|
| /platforms/n8n-automation-services | The best page on the site: licence analysis, CVE detail, execution maths. "n8n automation agency" was the most winnable commercial result set (small agencies, Fiverr, Clutch). |
| /platforms/zapier-, make-, hubspot-, gohighlevel-, airtable-automation-services | Commercial "services / expert" intent, page type matches (intent 8/10). They need proof and the directory listings that dominate those results. |
| /services/business-process-automation | Already gets impressions (GSC). Small agencies appear in its results. Has the best ROI content on the site. |
| /services/ai-agent-development, /services/ai-voice-agents | Strongest service pages (8/10). |
| /blog/workflow-automation-roi, /blog/n8n-vs-zapier-vs-make, /blog/ai-agents-vs-workflow-automation, /blog/ai-voice-agent-testing | Small sites and agencies appear in these results. |
| /products/general-ai-automation/ai-automation-solutions | "AI automation for small business": guide results with no agency in the result set, and the page has real tool costs. |
| /products/general-ai-automation/ai-integration-services | "ai integration services" returns agency pages. This is the only live page targeting it. |
| /products/ai-customer-support/ai-chatbot-software, ai-ocr-software, ai-bookkeeping-software, ai-inventory-management-software, ai-recruitment-software, ai-resume-screening-software | Strong, sourced guides that can win narrower questions (per-resolution pricing, Tesseract vs Textract, bank rules vs AI categorisation, Stocky alternatives, Indeed's 2026 feed policy, AI screening law). |
| /industries/ai-automation-for-healthcare, -law-firms | 8.5/10 content with regulatory depth (CMS-0057-F, ABA Opinion 512). These need the industry-vs-product duplication resolved. |

### 4.7 What content is missing?
Details are in CONTENT_GAP_ANALYSIS.md. In order of evidence strength:
1. Real, permissioned case studies with measured outcomes, or publishing the AI receptionist test results the case study already promises.
2. Owner-confirmed price ranges per engagement type.
3. Named authors and reviewers.
4. Document processing / data extraction guides (0 blog posts; search results show "IDP vs OCR" and "invoice data extraction" demand).
5. "How to choose an AI automation agency" buyer guide.
6. Industry pages in the "ways [industry] uses AI automation" examples format that those results reward.
7. A small-business automation guide.
8. Interactive ROI and readiness tools built on the existing published methods.

### 4.8 What should be improved first?
1. **Deploy what the repo already fixes** (needs approval).
2. **Fix statements that are false or contradict other pages:**
   - /industries hub "legal research" and "HIPAA-compliant" vs its child pages.
   - The Zapier AI-step default tier contradiction.
   - /services "Eleven" vs 15.
   - /platforms "Thousands of app connectors".
   - The five "Real Examples" H1s over pages whose every example is labelled an illustration.
   - /case-studies "Fully Documented".
3. **Remove keyword stuffing** on the homepage and the two blog posts.
4. **Assign one owner URL per query family** and de-target the others (KEYWORD_TO_URL_MAPPING.csv). Start with reporting, BPA, workflow, voice, and the industry-vs-product pairs.
5. **Decide the fate of the 17 old-template product pages** (noindex/consolidate). This needs owner approval because it changes indexation and possibly URLs.

### 4.9 What should be retained?
- The 14 solution hubs' core content.
- The six platform pages.
- The eight industry pages' regulatory and process sections.
- The service pages' distinctive sections:
  - lead-gen's critique of the "21x / MIT" statistic
  - BPA's ROI illustration
  - the workflow page's retry and duplicate handling
  - agent development's permission tiers and τ-bench testing
  - RPA's "stop instead of guessing"
  - voice latency and turn-taking
- About 54 rewritten product guides.
- 12 of the 15 blog posts as they stand.
- Honesty signals: "not a fit" lists, illustration labels, refusals to use untraceable statistics, dated source lists.

### 4.10 What should be rewritten, differentiated, consolidated or expanded?

| Treatment | Pages |
|---|---|
| **Rewrite** | Homepage proof layer; /services, /solutions, /platforms, /industries, /products hub copy; /case-studies hub; /blog/ai-agents-vs-workflow-automation; /blog/n8n-vs-zapier-vs-make |
| **Differentiate** | /solutions/* hubs (examples and how it works) vs /services/* (hire us); /services/ai-lead-generation vs business-growth-automation; custom-ai-development vs ai-knowledge-assistants; /industries/* vs /products/industry-specific-ai-automation/*; product guides re-angled to winnable narrower queries |
| **Consolidate** (owner approval) | 21 with-* pages (noindex already built); 17 old-template product pages; /products/industry-specific-ai-automation hub into /industries; document cluster (IDP + processing); IPA into intelligent business automation |
| **Shorten** | RPA (10,192 words), BPA, knowledge assistants, reporting; four group-hub service pages into short routers |
| **Expand** | /about (confirmed facts, people); platform pages (proof, partner status if real); case study (measured results when they exist) |

---

## 5. Root causes in detail

### 5.1 Four parallel URL families answer the same queries (OBSERVED)
Phrase ownership, meaning pages with the phrase in title, H1 or meta keywords:

| Phrase | Pages |
|---|---|
| workflow automation | 31 |
| ai agent | 14 |
| ai agents | 13 |
| zapier | 12 |
| salesforce | 10 |
| n8n | 9 |
| hubspot | 9 |
| crm automation | 8 |
| marketing automation | 7 |
| rpa | 7 |
| business process automation | 6 |
| document automation | 6 |
| ai workflow automation | 5 |
| ai chatbot | 5 |
| sales automation | 5 |
| reporting automation | 5 |

Body-count leaders are often near-tied between two families:
- ai workflow automation: solution 26, service 23
- business process automation: service 40, solution 35
- marketing automation: solution 52, product 48
- real estate automation: product 17, industry 15

HYPOTHESIS: when two URLs on a low-authority site are near-equal for a query, Google tends to rotate between them or show neither strongly. GSC query→page data is needed to confirm.

### 5.2 Page type does not match what the results reward (OBSERVED in WebSearch, US index, not Google)

| Result-set type | Queries | Implication |
|---|---|---|
| Vendors, review sites, listicles only | ai bookkeeping/recruitment/chatbot/inventory/CRM software, ai lead generation tools, ai seo automation tools, IDP software, ai workflow automation | An agency guide cannot be the best answer to "best X software". Win narrower questions instead. |
| Informational / DIY guides | ai automation for small business, ai knowledge base assistant, ai reporting automation, ai voice agent development, for law firms / healthcare | Examples and how-to formats win, not service pages. |
| Directories (Clutch, G2, partner directories, marketplaces) | ai automation company, ai agent development company, RPA consulting, zapier expert, make.com agency, hubspot consultant | The listing *is* the result. A page alone will not get in. |
| Agency pages win | ai automation agency, ai automation services, ai workflow automation services, ai agent / chatbot development services, BPA services, ai integration services, **n8n automation agency** | The right page type exists. Proof, price and validation decide which agency ranks. |
| Enterprise firms | rpa services, IDP services | Hardest; prioritise long-tail. |

Clickmasters appeared in **0 of 25** commercial result sets checked.

### 5.3 Template sameness (OBSERVED)

| Template element | Pages |
|---|---|
| Free-audit form block "Book my free audit We use your details only to reply to this request." | 141 |
| "Six Phases, Each With a Gate" + "We would rather say no early" | 28 long solution, platform and industry pages, and 14 of 15 services |
| "When we are not the right fit" | 29 |
| "at a glance" | 26 |
| "Three common mistakes and how to avoid them" | 20 |
| "Why Clickmasters", "Problems it solves", "What the AI handles / What your team keeps", "Before you start" | 70 product pages |
| "honest" | 74 times on 38 product pages |
| "By the Clickmasters automation team" | 15 blog posts, with the same footer CTA; 13 of 15 dated 11–12 Dec |
| Tables rendered twice in the HTML (desktop table + mobile cards) | most long pages; adds roughly 15–25% duplicate text (HYPOTHESIS: low SEO impact) |

Verbatim duplication is low on rewritten pages (product pages: 0.8–3.1% of text repeats on 10+ pages). It is very high on the with-* pages. The problem is that the *sameness of structure*, the absent authors and the same-week dates together read as a generated site.

### 5.4 Proof gap (OBSERVED)
- 0 named clients, 0 testimonials, 0 measured outcomes, 0 named authors, 0 partner listings.
- Platform H1s say "Experts" and "Consultants" with nothing behind them.
- 42+ product pages and most hubs use worked examples labelled "an illustration, not a client case". That is honest, but it is the opposite of a first-hand signal.
- Unevidenced experience lines:
  - "one of the most common questions we get on audit calls"
  - "We build and maintain automations on all three for client teams"
  - "Common use cases from our audits" (46 instances on solution and platform pages)
- Competitors that rank put named results near the top, e.g. LOW/CODE: "TTR Sotheby's … 75% less time managing listings"; LaunchPad Lab: "The proof has names, not anonymous logos".

### 5.5 Commercial answer buried (OBSERVED)
- Position of the first cost section on service pages:

  | Page | Words | First cost section at |
  |---|---|---|
  | robotic-process-automation | 10,192 | 79% |
  | ai-reporting-automation | 9,027 | 75% |
  | ai-knowledge-assistants | 9,004 | 74% |
  | business-process-automation | 8,856 | 72% |
  | ai-workflow-automation | 7,037 | 65% |
  | ai-voice-agents | 7,381 | 63% |

- No service page gives a figure for Clickmasters' own fees ("We do not publish fixed prices", 15/15), while ranking competitors publish ranges:
  - LOW/CODE: "$15K to $60K+ … 3 to 14 weeks"
  - LaunchPad Lab: "$50,000 … to $200,000 or more"

### 5.6 Market dilution (OBSERVED)
- The US-market site carries UK and EU material on 13 solution, platform and industry pages, every service page (GDPR) and 11 product pages:
  - PECR, HMRC, Making Tax Digital, Companies House, Bank of England late-payment interest
  - Belgian, Polish and French e-invoicing
  - UK sole-trader and gift-shop examples
- UK spelling recurs, e.g. "enquiry" 26 times on lead-gen and 24 on the lead-funnel post.
- Homepage hero: "growing businesses in the USA, the UK and Pakistan".
- HYPOTHESIS: this weakens relevance for US queries. It is not a primary cause.

### 5.7 Factual contradictions between pages (OBSERVED)

| Topic | Contradiction | Status |
|---|---|---|
| n8n licence | with-n8n pages and live /platforms say "open-source" | /platforms/n8n says "not open source in the usual sense"; repo /platforms already fixed |
| Zapier AI-step default tier | /solutions/ai-workflow-automation says "middle tier"; /platforms/zapier says "most expensive / top tier" | both in repo |
| /industries hub | promises "legal research workflows" and "HIPAA-compliant communication workflows" | the law page keeps AI out of legal research; the healthcare page calls HIPAA "a shared responsibility" |
| /services | "Eleven focused services" | lists 15 |

---

## 6. What content is *not* the cause
- **Word count.** Pages are already long. Length is not a deficit, and on several pages it is a cost (buried answers).
- **Sources and accuracy on rewritten pages.** Typically 20–47 primary sources. Two dated claims spot-checked (California AB 1609; Indeed 31 Mar 2026 feed policy) were correct.
- **Low CTR.** Impressions are the bottleneck, not CTR.
- **Technical SEO** is outside scope. The earlier audits recorded the www TLS failure, heavy HTML and build-time lastmod; those remain.

---

## 7. Observed facts vs hypotheses

| Statement | Type |
|---|---|
| 163 URLs live; 21 with-* indexable live and noindexed in repo | OBSERVED |
| Phrase/H1/title overlap counts; shingle overlap; template counts | OBSERVED |
| The search results for "AI X software" are vendor-, review- and listicle-dominated | OBSERVED (WebSearch, not Google) |
| Clickmasters absent from 25 commercial result sets | OBSERVED (WebSearch, not Google) |
| Google splits impressions between overlapping URLs | HYPOTHESIS: needs GSC query→page |
| Product pages earn ~0 impressions | HYPOTHESIS: GSC top-10 contains none, but the full page report is missing |
| Proof gap suppresses commercial rankings | HYPOTHESIS: consistent with what ranking competitors show |
| UK/EU content dilutes US relevance | HYPOTHESIS |
| Recency (rewrites 5–15 Dec) delays re-evaluation | HYPOTHESIS, consistent with the GSC timeline |

---

## 8. Missing data (required before judging any change)

1. **GSC Performance → Pages**: impressions, clicks and average position per URL, last 3 months, US.
2. **GSC Performance → Queries × Pages**: to confirm or reject each cannibalisation pair in §4.5.
3. **GSC Indexing → Pages**: indexed vs "Crawled – currently not indexed" vs "Discovered – currently not indexed", per family (products, solutions, with-*, blog).
4. **Average position for the 10 known queries**: to separate "not ranking" from "ranking on page 5+".
5. **Search volume and difficulty** for the owner keywords in KEYWORD_TO_URL_MAPPING.csv (Ubersuggest sign-in or another tool).
6. **Date of the last production deploy**: to know which version Google has seen.
7. **Owner-confirmable proof**: real client projects that may be named, measured outcomes, partner or directory listings, team members who may be named.

No finding in these files is based on invented values for any of the above.
