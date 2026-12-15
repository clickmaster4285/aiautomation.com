# Cannibalization Resolution Report

**Site:** https://clickmastersaiautomation.com/ · **Prepared:** 15 December 2026 · **Status: PROPOSED — nothing in this report has been applied.**

Companion files: `KEYWORD_OWNERSHIP_MAP.csv` (one primary URL per cluster), `URL_ARCHITECTURE_REPORT.md`, `INTERNAL_LINKING_PLAN.md`, `STRUCTURAL_CHANGE_LOG.md`.

---

## 1. Evidence used, and its limits

| Source | What it gives | Limit |
|---|---|---|
| Production build of the current branch (`.next/server/app`, 352 HTML files) | Title, H1, robots, word count, every contextual link inside `<main>` (header, nav and footer removed) | Local build, not production |
| Live crawl of 15 Dec 2026 (163 sitemap URLs) | What Google can see today | Predates this branch's undeployed changes |
| Google Search Console export (13 Sep – 12 Dec 2026, 10 queries, US) | Impressions for RPA (419), BPA (368), "business automation services" (90), "ai data extraction software" (43) | **No page-level data.** I cannot tell which URL earned an impression, or whether any old page below has impressions of its own |
| WebSearch (US index) on 15 Dec 2026, plus earlier checks from the content audit | The type of page that ranks for each query | **Not Google, no positions, no volumes.** Used only to judge page type and intent |
| Ubersuggest | — | Not connected (needs sign-in). Every `volume_kd` cell says "not measured" |

No keyword volume, difficulty, ranking or traffic figure in this report is estimated or invented.

**One precondition applies to every consolidation and noindex below.** Before the change is applied, export the GSC *Pages* report (last 16 months) for the URL being retired. If a URL has clicks, or impressions for queries its target page does not cover, its decision switches to **Content differentiation**, and I will report that rather than proceed.

## 2. Decision vocabulary

| Decision | What happens | Reversible? |
|---|---|---|
| **Indexing** | The page stays or becomes indexable and in the sitemap | — |
| **Noindex** | The page stays live for visitors with `noindex, follow`. It leaves the sitemap, and internal links to it render as plain text (the existing rule for for-* and with-* pages) | Yes: remove it from the list |
| **Consolidation** | Unique, accurate sections move into the target page. Then the old URL 301s to the target, and links, nav, hub cards and the sitemap are updated | Hard to undo for search engines |
| **Redirection** | A 301 without moving any content (used only where the source page has nothing unique) | Hard to undo |
| **Content differentiation** | Both pages stay indexable. Titles, H1s and openings are adjusted so each answers a different query | Yes |
| **Retention without changes** | No action | — |

Rule of thumb, applied throughout:
- If a page duplicates another page that serves the same reader, **consolidate** it.
- If a page has a distinct topic but the SERP wants something an agency cannot supply (vendor software, tool lists), **noindex** it rather than redirect it. A redirect would push a tools query onto a transactional agency page, which the brief forbids.
- If both pages serve real, different intents, **differentiate** them.

---

## 3. The 21 /solutions/<service>/with-<platform> pages

**Facts:**
- About 950–1,500 words each.
- 55–78% of each page's 8-word phrases also appear on other pages (live crawl, 15 Dec).
- **0** contextual inbound links in the current build.
- Already `noindex, follow` and out of the sitemap in the repo. This is committed in ce58bca and pushed, but **not deployed**: production still serves all 21 as indexable and lists them in the live sitemap.
- 10 of the 21 are Salesforce pages, and the site has no Salesforce platform page.

| URL | Decision | Justification |
|---|---|---|
| /solutions/ai-chatbots/with-salesforce | Noindex (deploy) | No Salesforce owner page exists, so there is nothing to redirect to; the copy is templated |
| /solutions/ai-chatbots/with-zapier | Noindex (deploy) | /platforms/zapier-automation-services owns Zapier intent |
| /solutions/ai-workflow-automation/with-hubspot | Noindex (deploy) | /platforms/hubspot-automation-services owns it; 75% shared text |
| /solutions/ai-workflow-automation/with-n8n | Noindex (deploy) | /platforms/n8n-automation-services owns it; 78% shared text (highest on the site) |
| /solutions/ai-workflow-automation/with-salesforce | Noindex (deploy) | No Salesforce owner; 77% shared |
| /solutions/ai-workflow-automation/with-zapier | Noindex (deploy) | Zapier platform page owns it; 75% shared |
| /solutions/crm-automation/with-airtable | Noindex (deploy) | /platforms/airtable-automation-services owns it |
| /solutions/crm-automation/with-hubspot | Noindex (deploy) | HubSpot platform page owns it; 77% shared |
| /solutions/crm-automation/with-salesforce | Noindex (deploy) | No Salesforce owner; 76% shared |
| /solutions/customer-support-automation/with-zapier | Noindex (deploy) | Zapier platform page owns it |
| /solutions/document-automation/with-airtable | Noindex (deploy) | Airtable platform page owns it |
| /solutions/document-automation/with-n8n | Noindex (deploy) | n8n platform page owns it; 75% shared |
| /solutions/document-automation/with-salesforce | Noindex (deploy) | No Salesforce owner; 75% shared |
| /solutions/lead-generation-automation/with-hubspot | Noindex (deploy) | HubSpot platform page owns it |
| /solutions/lead-generation-automation/with-salesforce | Noindex (deploy) | No Salesforce owner |
| /solutions/marketing-automation/with-hubspot | Noindex (deploy) | HubSpot platform page owns it |
| /solutions/marketing-automation/with-salesforce | Noindex (deploy) | No Salesforce owner |
| /solutions/reporting-automation/with-n8n | Noindex (deploy) | n8n platform page owns it |
| /solutions/reporting-automation/with-salesforce | Noindex (deploy) | No Salesforce owner |
| /solutions/sales-automation/with-hubspot | Noindex (deploy) | HubSpot platform page owns it |
| /solutions/sales-automation/with-salesforce | Noindex (deploy) | No Salesforce owner |

**Why noindex rather than 301:**
- Noindex is already built, tested and reversible: a page is re-indexed by adding its path to `REINDEXED_WITH_PLATFORM_PAGES` in `lib/solution-indexing.ts`.
- A 301 needs a target. Half the pages have none (Salesforce), and redirecting them to the solution parent would send a platform query to a page that is not about that platform.
- **Review point:** 60–90 days after deploy, once GSC shows the pages as "Excluded by noindex", the 11 pages with a matching platform page can be 301'd to it. One such redirect already exists (crm-automation/with-zapier → /solutions/crm-automation).

**Change group: A (deploy only, no new code).**

---

## 4. The 17 old-template /products pages

"Old template" means: no Sources section, 2,000–3,300 words against 4,000–7,700 on the rewritten product pages, no dated facts, and the agency's work described as if it were a software product (for example "Our AI CRM software adds an intelligence layer"). These pages were scored in `PAGE_BY_PAGE_CONTENT_AUDIT.md` §7.

"In-links" counts the distinct built pages that link from their main content, including the noindexed for-* pages. Header, footer and nav links are excluded.

### 4.1 Consolidations (B1): 11 pages

| # | URL (words · in-links) | Target | SERP / intent evidence | Justification | Move into the target first |
|---|---|---|---|---|---|
| B1-1 | /products/ai-agents-platforms/autonomous-ai-agents (3,168 · 19) | /products/ai-agents-platforms | "ai agent examples": vendor example lists (monday, Zapier, Databricks; 15 Dec) | Repeats the parent's topic (agents for business, with limits); same reader | The "levels of autonomy" section, if not already covered |
| B1-2 | /products/ai-agents-platforms/enterprise-ai-agents (2,954 · 8) | /products/general-ai-automation/enterprise-ai-automation-solutions | "enterprise ai agents": IBM, SAP, McKinsey explainers (15 Dec) | Same governance-and-sign-off angle as the enterprise automation page; two enterprise pages split one small cluster | The IT/security sign-off checklist |
| B1-3 | /products/ai-agents-platforms/multi-agent-systems (2,891 · 15, **plus a site-wide nav link**) | /products/ai-agents-platforms | "multi-agent systems": IBM, Google Cloud, Wikipedia, IEEE, arXiv (15 Dec) – academic/explainer | An agency pitch cannot win an academic SERP; the useful content ("only where one agent is not enough") is a section of the agents parent | That section; the nav item in `components/landingPage/navConfig.ts:231` is repointed |
| B1-4 | /products/ai-document-data-intelligence/intelligent-document-processing (3,189 · 31) | /products/ai-document-data-intelligence/ai-document-processing-software (6,741 words, rewritten) | "intelligent document processing": G2 IDP category, Microsoft, IBM | IDP and "AI document processing software" are the same product category; the rewritten page is twice as long and sourced | An "Intelligent document processing (IDP)" definition section; add "(IDP)" to the target H1 |
| B1-5 | /products/ai-finance-accounting/ai-financial-automation (2,987 · 26) | /products/ai-finance-accounting | not checked | Duplicates its own parent ("finance and accounting automation") | Automated financial reporting paragraph if the parent lacks it |
| B1-6 | /products/ai-finance-accounting/ai-invoice-processing-software (3,021 · 51) | /solutions/invoice-automation | "invoice automation": NetSuite, Salesforce, IBM, Zuora explainers (15 Dec) | Same job (capture → check → approve → post); the solution is the commercial owner and already links here | The "checked, approved and posted" control steps |
| B1-7 | /products/ai-sales-crm/ai-crm-software (2,244 · 44) | /products/ai-sales-crm | "ai crm software": HubSpot, ClickUp, TechRepublic listicles (15 Dec) | The parent already answers "add AI to the CRM you use"; the child claims to be a CRM product the agency does not sell | Nothing (product claims are dropped) |
| B1-8 | /products/ai-sales-crm/ai-lead-management-software (2,180 · 47) | /solutions/crm-automation | not checked; "crm automation services" = vendor guides (15 Dec) | Its subject (every lead gets an owner: routing, assignment) is the routing section of the CRM solution | Lead-owner rules list |
| B1-9 | /products/ai-sales-crm/ai-sales-automation-software (2,004 · 26) | /solutions/sales-automation | "sales automation services": IBM, Salesforce, SAP explainers (15 Dec) | Shortest page in the section; 11% shared text; same busywork-between-calls angle as the solution | Nothing unique found |
| B1-10 | /products/ai-workflow-business-process-automation/ai-workflow-automation-software (2,571 · 33) | /products/general-ai-automation/ai-automation-tools-for-businesses | "ai workflow automation software": vendors and lists | Has its own "n8n vs Make vs Zapier" section that duplicates the blog; the tools-comparison page is the right home for software intent | Nothing (the comparison lives in the blog) |
| B1-11 | /products/ai-workflow-business-process-automation/intelligent-process-automation (2,430 · 27) | /products/general-ai-automation/intelligent-business-automation | "intelligent process automation": IBM, McKinsey, Appian, Wikipedia (15 Dec); IBM calls it "intelligent business process automation" | Same concept under two names | A short "IPA: RPA plus AI judgment" definition section |

### 4.2 Noindex (B2): 6 pages

| # | URL (words · in-links) | SERP evidence | Justification for noindex and not a redirect |
|---|---|---|---|
| B2-1 | /products/ai-agents-platforms/ai-agent-platform (3,233 · 12) | Vendor platforms | Software intent; no agency page should take it. Possible later rewrite as "build vs buy an agent platform", then re-index |
| B2-2 | /products/ai-customer-support/ai-virtual-assistant (2,490 · 40) | Salesforce, RingCentral, Intermedia vendor blogs; the term also means human VAs (15 Dec) | Mixed vendor and consumer intent; redirecting to /services/ai-agents-and-assistants would force a service page onto it |
| B2-3 | /products/ai-document-data-intelligence/ai-contract-analysis (3,313 · 25) | Adobe, Thomson Reuters, Ironclad, Harvey, DocuSign (15 Dec) | Legal-AI vendor SERP; overlaps the legal pages without a clear target to redirect to |
| B2-4 | /products/ai-finance-accounting/ai-expense-management-software (2,962 · 9) | Ramp, Brex, Expensify, Bill, G2 (15 Dec) | Pure vendor SERP; the page claims "our software" |
| B2-5 | /products/ai-marketing-automation/ai-seo-automation-tools (2,239 · 8) | HubSpot, Semrush, SE Ranking, Ahrefs tool lists (15 Dec) | The page names no SEO tool, so it cannot answer a tool-list query; SEO is not one of the agency's services |
| B2-6 | /products/ai-sales-crm/ai-lead-generation-tools (2,453 · 25) | Apollo, ZoomInfo roundups | Tool intent; /services/ai-lead-generation is inbound-only and must not be forced onto an outbound-tools query |

**Implementation note for B1 and B2.** Product pages have no robots switch today: `app/products/[service]/[slug]/page.tsx` has none, and `app/products/page.tsx` sets `index: true`. B2 needs:
- a small `lib/product-indexing.ts` that mirrors `lib/solution-indexing.ts`;
- sitemap exclusion in `app/sitemap_products.xml`;
- hub-card and link handling so no internal link points at a noindex URL.

B1 needs:
- 11 entries in `next.config.ts` `redirects()`;
- removal from the product registry, the sitemap and the hub cards;
- rewriting the in-links listed above to point at the target.

**Order:** do B1 one pair at a time (move content, then redirect, then build, then verify), and B2 as one small code change.

---

## 5. Duplicate industry pages

| Pair | Evidence | Decision | Justification |
|---|---|---|---|
| /industries vs /products/industry-specific-ai-automation | Both are hubs. The product hub has 69 in-links, holds 2 guides that /industries does not cover (education, logistics), and links to /industries. /industries does not link back | **Content differentiation** (no redirect) | Redirecting the product hub would strand its 5 children. Keep it as the hub for the five niche guides, with title and H1 "Industry-specific AI solutions", and add a link from /industries to it |
| /industries/ai-automation-for-healthcare vs /products/…/ai-healthcare-automation | H1s already distinct ("What to Automate First and Where the Line Is" vs "for the Practice Front Desk"); reciprocal links exist | **Retention without changes** | Different queries: industry overview vs medical practice front-desk automation |
| /industries/ai-automation-for-law-firms vs /products/…/ai-legal-automation | Distinct H1s ("What Stays With Lawyers" vs "Legal Workflow Automation"); reciprocal links | **Retention without changes** | "legal workflow automation" is its own query |
| /industries/ai-automation-for-real-estate vs /products/…/ai-real-estate-automation | Distinct H1s ("What Stays With Agents" vs "Software That Runs on Your Existing CRM"); reciprocal links | **Retention without changes** | Software intent vs industry overview |
| /industries/ai-automation-for-finance-accounting vs /products/ai-finance-accounting | Industry H1 "for Accounting Firms **and Finance Teams**" overlaps the product parent (in-house finance) | **Content differentiation** | Remove "and Finance Teams" from the industry H1 and opening, so the industry page = accounting firms and the product page = in-house finance teams. The title already says "Accounting Firms" |
| /industries/ai-automation-for-ecommerce vs /products/ai-ecommerce-automation/ai-ecommerce-automation-software | Both open on store operations | **Content differentiation** | The product page opens on choosing tools (software intent); the industry page on what to automate first. The parent product page (catalog data) is already distinct |

**Change group: D** (copy-only; no URL or robots change).

## 6. Duplicate document pages

| URL | Role after change | Decision |
|---|---|---|
| /products/ai-document-data-intelligence | Cluster parent ("document AI") | Retention without changes |
| …/ai-data-extraction-software | Owner of "ai data extraction software" (the only document query with GSC impressions: 43) | Retention without changes |
| …/ai-document-processing-software | Owner of "ai document processing software" **and** "intelligent document processing" | Indexing; receives the IDP section (B1-4) |
| …/intelligent-document-processing | — | Consolidation into processing software (B1-4) |
| …/ai-ocr-software | Owner of "ai ocr software" | Retention without changes |
| …/ai-contract-analysis | — | Noindex (B2-3) |
| /solutions/document-automation | Owner of "document automation services" (generation, signing, filing — not extraction). SERP: legal-tech vendors and consultancies (15 Dec) | Retention without changes; its angle is different |
| /solutions/invoice-automation | Owner of "invoice automation" | Indexing; receives the invoice-processing checks (B1-6) |

## 7. Service vs solution overlap

| Pair | Status in the build | Decision |
|---|---|---|
| /services/ai-workflow-automation ↔ /solutions/ai-workflow-automation | Service = "services"; solution = "worked examples"; reciprocal links | Retention without changes |
| /services/business-process-automation ↔ /solutions/business-process-automation | Same split; reciprocal links | Retention without changes |
| /services/ai-chatbots ↔ /solutions/ai-chatbots | Same split; reciprocal links | Retention without changes |
| /services/ai-voice-agents ↔ /solutions/ai-voice-agents | Same split; reciprocal links | Retention without changes |
| /services/ai-agent-development ↔ /solutions/ai-agents | Same split; reciprocal links | Retention without changes |
| /services/ai-lead-generation ↔ /solutions/lead-generation-automation | Same split; reciprocal links | Retention without changes |
| /services/ai-reporting-automation ↔ /solutions/reporting-automation | Same split; solution H1 changed 15 Dec; reciprocal links | Retention without changes |
| /solutions/crm-automation, sales-automation, customer-support-automation, invoice-automation | **No /services counterpart.** Titles say "Services", but the 15 Dec SERPs for these terms are vendor explainers (IBM, Salesforce, HubSpot, NetSuite) | **Content differentiation (light).** Keep them as the commercial owners, but open with a plain two-sentence definition and examples before the offer, so the page also fits the informational SERP. No title or URL change |
| /solutions/marketing-automation | SERP for "marketing automation services" includes agencies (WebFX, Cyber-Duck, Clutch) | Retention without changes |
| /solutions/appointment-booking-automation | SERP is tool-led (Calendly, Zapier, Zoho Bookings, Acuity) | Content differentiation (light): name the scheduling tools it connects in the opening |
| /services/ai-automation, ai-agents-and-assistants, business-growth-automation, data-and-integration (overview hubs) | 13–15% shared text; each owns one router query | Retention. Remove "ai automation services" from /services/ai-automation meta keywords, and RAG keywords from /services/custom-ai-development |

**Change group: E** (copy-only).

## 8. Blog vs service overlap

**Rule:** the blog post owns the informational query; the service keeps a short summary (one paragraph) and a contextual link.

Every pair checked in the build already has the service → blog link and the blog → service link, except the gaps listed in `INTERNAL_LINKING_PLAN.md` §4.

| Blog post | Overlapping page(s) | State | Decision |
|---|---|---|---|
| /blog/bpa-vs-rpa-vs-workflow-automation | BPA and RPA services | Service H2s changed 15 Dec; links both ways | Retention |
| /blog/how-to-automate-business-reporting | /solutions/reporting-automation | H1 and H2 changed 15 Dec; links both ways | Retention |
| /blog/ai-voice-agent-cost | /services/ai-voice-agents; /solutions/ai-voice-agents | The solution does not link to the post | Retention + add link (F) |
| /blog/how-to-scope-an-ai-project | /services/ai-strategy-advisory | The service does not link to the post | Retention + add link (F) |
| /blog/n8n-vs-zapier-vs-make | /products/…/ai-workflow-automation-software (its own comparison section) | Resolved by B1-10 | — |
| All other posts (14) | Their service/solution owners | Links both ways | Retention without changes |

## 9. Unrouted /services entries

These six slugs are present in `content/services/index.ts` but return 404 with noindex in production: ai-integration-services, ai-sales-automation, ai-customer-support-automation, ai-data-document-automation, ai-marketing-automation, ai-workflow-automation-service. **Zero internal links** point at them in the build.

**Decision: Retention without changes.** They cause no live duplication. Deleting the dead code is optional housekeeping and needs approval because it deletes files.

## 10. What this report does not claim

- It does not claim that any change will raise impressions or rankings. The only measured baseline is the 10-query GSC export; success must be judged against a fresh GSC export 8–12 weeks after deploy.
- It does not claim any page is "cannibalizing" in Google's results. Without page-level GSC data, the overlaps above are **observed on the site** (same topic, same wording, competing internal links), not **observed in rankings**.
