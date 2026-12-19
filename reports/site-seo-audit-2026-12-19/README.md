# Website-wide SEO audit and implementation: clickmastersaiautomation.com

19 Dec 2026. Branch `seo/final-remediation-2026-12-18`. Changes are local only: nothing committed, pushed or deployed.

**Supporting files** (all in this folder):

| File | What it holds |
|---|---|
| keyword-ownership-map.csv | 175 URLs: primary keyword, intent, secondaries, sibling terms not to target, title, H1, words, score, inbound links |
| serp-intent-pairs.md | Search results compared for 10 head-term pairs (20 queries) |
| competitor-gap-report.md | Competitor studies for 16 pages, each gap checked against the current build |
| data/local.json, data/local.csv | Full crawl of the production build before the changes |
| data/local-after.json | The same crawl after the changes |
| data/live.json | Crawl of the live site |
| data/scores.csv, data/scores-after.csv | Scripted on-page scores, before and after |
| data/cluster-overlap.txt | Text, FAQ and H2 overlap within the five topic clusters |
| data/time-sensitive-claims.md | 320 dated legal and platform claims extracted from the content |
| data/perf-lab-mobile.txt | Lab performance on a throttled phone |

**Earlier work this builds on:** the audits of 11, 15, 18 and 19 Dec (see `content/seo-content/` and `reports/`). Where they still held, I re-measured them rather than redoing them.

---

## A. Executive summary

**Overall health.** The site is technically healthy, and its on-page work is largely finished.
- **Crawl:** 175 indexable URLs, all returning 200 and self-canonical. There are 0 broken internal links, and no duplicate titles, descriptions or H1s. The sitemap matches the crawl exactly. Live matches local, apart from four new blog posts that aren't deployed.
- **On-page score:** the mean scripted score is 94.8 out of 100.
- **Service pages:** 13 of the 15 /services pages score 97 to 100.

**Most serious remaining problems.** These are off-page and proof problems, not code problems:
1. **No third-party proof anywhere.** There are no reviews, no client case studies with results, no certifications and no partner badges. Competitors in every category show these.
2. **A young domain with little authority.** It was registered in May 2026 and has no known backlinks (15 Dec audit).
3. **No Search Console data in the repo**, so cannibalisation and rankings can't be confirmed from query-to-page data.

**Opportunities found and implemented in this pass:**
- **18 of 51 blog posts got no link from any commercial page.** They were reachable only through /blog and other posts. All 18 are now linked from their natural host page; the count is now 0.
- **Mixed anchor text.** Several head terms were used as link text for both the "services" page and the "examples" page. Card labels and links followed by "service" now use the service keyword (48 anchors). The AI agents product hub now gets 5 anchors with its own keyword.
- **Slow main element on /free-automation-audit (lab 5.4 s).** The hero image started invisible until JavaScript ran. Fixed: locally it now paints at 1.36 s, against 1.11 s for a text-only control page.

**What I did not change, and why.**
- **No URL changes, merges or redirects.** No cluster showed duplicated content: the highest text overlap is 10.6%. The search results support separate service and examples pages.
- **No title, H1 or meta rewrites.** These already match the keyword map, and the score failures that remain are scorer artefacts.
- **No new proof.** There is no evidence to publish.

## B. Website-wide problems (confirmed)

| # | Problem | Evidence | Impact | Status |
|---|---|---|---|---|
| 1 | No third-party proof (reviews, case results, badges) | competitor-gap-report.md: "testimonial", "Clutch" and "Trustpilot" appear 0 times on 16 pages; the only case study "reports no measured results" | Trust and E-E-A-T; conversion | Owner (needs evidence) |
| 2 | Blog posts with no commercial-page links | 18 of 51 (data/local.json) | Posts don't pass relevance to money pages, and vice versa | **Fixed** (0 of 51) |
| 3 | Same head-term anchor pointing at two pages | For example, "ai workflow automation" pointed 70× at the service page and 22× at the examples hub | Mixed relevance signal, low severity (see D) | **Partly fixed**: cards and trailing "service" links; about 60 prose anchors remain |
| 4 | Main image hidden until hydration on the contact template | Server HTML had `opacity:0`; lab LCP 5.4 s live on /free-automation-audit | Slow LCP on the conversion page and on /contact | **Fixed** locally (1.36 s lab) |
| 5 | ERP override on /services/ai-reporting-automation | The local build reads a 61-character title with no brand and a generic description from the ERP; live currently serves the code title | Weaker title and description if it goes live | Owner: edit it in the ERP |
| 6 | Homepage and /services have the highest main-thread blocking | Lab blocking 680 ms on / and 594 ms on /services, against 83–480 ms elsewhere (4× CPU) | Interaction responsiveness on low-end phones | Open: the cause is client JavaScript and animation. Reducing it is a design decision (see the 19 Dec HTML-size notes) |
| 7 | No Search Console data | No export in the repo | Cannibalisation and rankings can't be confirmed | Owner |
| 8 | Product pages that read like software but are built-for-you services | 60 /products URLs target "… software" queries that vendors and directories own (15 Dec audit) | Intent mismatch | Already decided earlier (ownership map); no change |

**Checked and not a problem:**
- robots.txt allows everything except /admin, /api and /login.
- No noindex on indexable pages. The 182 for-* and 21 with-* pages are deliberately noindexed and unlinked.
- No redirect chains, no trailing-slash links, and no external `_blank` links without `rel`.
- No skipped heading levels.
- The single H1 is present on every page.
- Every page has Breadcrumb schema except the homepage, where it is correctly absent.

## C. Keyword mapping

The full map is in **keyword-ownership-map.csv**: one primary keyword per URL. The source is each page's declared keywords; for hubs and industry pages, which have none, it is the title term. The columns give intent, secondary keywords and the sibling terms each page must not target.

**Ownership model, confirmed by the search-results check:**

| Page family | Owns | Intent | Example |
|---|---|---|---|
| /services/* | "X services" / "X development" | Commercial: hire a provider | AI workflow automation services |
| /solutions/* | bare "X" + "X examples" | Informational: what it is, examples | AI workflow automation |
| /products/* | "X software", "X for business" | Commercial investigation | AI lead management software |
| /industries/* | "AI automation for <industry>" | Commercial, by industry | AI automation for law firms |
| /platforms/* | "<platform> automation services" | Commercial: platform specialists | n8n automation services |
| /blog/* | how-to and long-tail problem terms | Informational | chargeback dispute automation |

**Search volumes:** none are given. The Ubersuggest connector isn't authorized and there's no Keyword Planner or Search Console access.

## D. Cannibalisation report

**Method:**
- 8-word shingle overlap of main content for every pair inside each cluster.
- Shared FAQ questions (from the FAQ schema) and shared H2s.
- Title, H1 and keyword comparison.
- Anchor-text distribution.
- A comparison of the search results for each pair (serp-intent-pairs.md).

**Results:**

| Cluster | Highest text overlap | Shared FAQs | Verdict |
|---|---|---|---|
| AI agents (8 pages) | 6.6% (autonomous vs multi-agent) | 1 ("how long to build an agent": service vs product child) | **No meaningful conflict.** Service "AI agent development services" (commercial) and product child "AI agent development" (process and testing): the results show "ai agent development" is 8 of 10 informational and "…services" is mostly agencies, so the intents differ. |
| Lead gen and growth (9) | 10.6% (sales vs marketing automation hubs) | 0 | **No meaningful conflict.** The bare terms aren't hire-intent. Different topics. |
| Workflow and BPA (12) | 10.6% (/services/ai-automation vs business growth) | 2 | **No meaningful conflict.** Bare "business process automation" and "ai workflow automation" return informational results, and the "…services" versions return agencies. The service and examples split matches. |
| Chatbots and assistants (11) | 9.1% (chatbot vs voice examples hubs) | 3 | **Potential overlap:** service vs product voice pages share 3 FAQ questions ("what is an AI voice agent", outbound calls, recording). The intents differ (hire vs software), so it's low risk. Recommend rewording the product page's FAQs on the next pass of that page. |
| Data and integration (10) | 8.1% (document vs invoice examples) | 2 | **No meaningful conflict.** "ai integration services" (agency results) and "data integration services" (software results) are different topics. |
| /services vs /services/ai-automation | n/a | n/a | **Potential overlap.** "ai automation services" shows mixed results, and the two anchors pointed 2 and 2. Keep /services as the owner (approved 15 Dec), and keep /services/ai-automation on "AI process automation services". |

**Overlaps come from shared template blocks.** The highest overlaps are blocks such as "When We Are Not the Right Fit" and "Software We Build for This", not duplicated substance.

**Conclusion:** no confirmed cannibalisation. Nothing is merged or redirected. The fix applied was anchor consistency (B3).

## E. Competitor analysis

This is in **competitor-gap-report.md**. It covers 16 pages, using the 5–7 Dec studies and the 12 Dec round-2 tables, with each gap re-checked against today's build.
- **Content gaps:** most have been closed by the rewrites.
- **Still open, mostly owner decisions:** see the list below.
- **What Clickmasters already does better than competitors:** "not a fit" sections, illustrative worked examples, tables splitting rules, AI and people, dated and sourced regulatory facts, ownership statements, and running-cost and failure-mode sections.

**Still-open gaps:**
- Third-party proof.
- Price or budget bands: competitors such as RaftLabs, Hackceleration and Beezwax publish starting prices, but the owner decided to stay quote-based.
- Timeline ranges.
- Partner badges and certifications (only if genuinely held).
- A visible expert or team.
- Warranty or post-launch support terms.
- On RPA: an industry section and enterprise systems (SAP, Dynamics, Salesforce, Oracle).
- Lead generation: a statement on whether conversation data is used for model training.
- A custom-AI cost or build-vs-buy guide.

## F. Page-by-page audit (scores out of 100)

All 175 pages are in data/scores-after.csv, with every failed check named. The pages named in the brief:

| Page | Score | Real weaknesses (not scorer artefacts) |
|---|---|---|
| /services/ai-workflow-automation | 100 | No proof; no timeline range |
| /services/business-process-automation | 100 | No industry section; no proof |
| /services/robotic-process-automation | 86 | The score is an artefact (keyword "service" vs "Services"). Real gaps: enterprise systems, industries, proof |
| /services/ai-reporting-automation | 95 | ERP title and description override (B5) |
| /services/custom-ai-development | 100 | No cost guide |
| /services/ai-strategy-advisory | 100 | No fractional or retainer tier described |
| /services/ai-chatbots | 100 | No proof |
| /services/ai-voice-agents | 100 | Shares FAQs with the product voice page; no concurrency FAQ |
| /services/ai-knowledge-assistants | 100 | No proof |
| /services/business-growth-automation | 97 | No proof |
| /services/ai-lead-generation | 100 | No statement on model training with conversation data |
| /services/data-and-integration | 97 | No proof |
| /services/ai-agent-development | 100 | No proof |
| /services/ai-agents-and-assistants | 92 | Artefact ("&" in the title vs "and") |
| /products/ai-agents-platforms | 100 | No in-section diagrams; it now receives 5 links with its own keyword |
| /products/ai-agents-platforms/autonomous-ai-agents, multi-agent-systems, enterprise-ai-agents | 97 each | Thin inbound links (8–9 each) |
| /products/ai-sales-crm/ai-lead-management-software | 97 | Software-intent search results (vendors) |
| /products/general-ai-automation/ai-integration-services | 100 | none found |

**Low scorers that aren't meant to rank:** utility pages such as /contact, the legal pages and /about score 53–77. They have no target keyword, which is expected.

## G. Technical SEO

**Verified:**
- Status codes, canonical tags, robots, sitemap (7 child sitemaps, 175 URLs, crawl equals sitemap), heading hierarchy, image alt text, Open Graph tags, and JSON-LD types.
- Schema counts: Organization and WebSite 175; BreadcrumbList 174; Service 111; FAQPage 160; BlogPosting 52.
- The FAQ schema is used site-wide. Google shows FAQ rich results only for authoritative government and health sites, so the markup has no rich-result benefit here. It is harmless, so it was left alone.

**Performance (lab, not field data):** phone emulation, 4× CPU slowdown, about 1.6 Mbps and 150 ms latency, against live.
- Main element: 1.7–1.9 s on 8 of 10 pages.
- Homepage: 3.1 s.
- /free-automation-audit: 5.4 s, now fixed.
- Layout shift: 0 on all pages.
- JavaScript transfer: 423–515 KB.
- **Not measured:** field Core Web Vitals. The PageSpeed API returned 429 and there's no Search Console. Interaction responsiveness (INP) can't be measured in the lab.

**Not checked in this pass:** https://www TLS. The 15 Dec defect, a certificate covering the apex domain only, is a server item and out of scope.

## H. E-E-A-T

**In place:**
- Owner-confirmed facts used company-wide only: founded 2022, 1,000+ projects.
- Amjad Khan named as blog author and founder in schema, with no invented bio.
- The parent company and sister practices linked.
- Disclosure that Clickmasters is not currently listed as a partner (n8n, Make, Zapier pages).
- Dated primary-source citations on legal and platform claims.
- Illustrative examples labelled as illustrative.

**Spot checks done in this pass:**
- **Assistants API:** both mentions correctly say OpenAI shut it down on 26 Aug 2026.
- **TCPA:** the one-to-one consent rule is correctly described as vacated (Jan 2025).
- **FCC revocation:** the 25 Nov 2026 date is consistent and sourced.
- **EU AI Act high-risk dates:** consistent everywhere after the Digital Omnibus (2 Dec 2027 / 2 Aug 2028). No page still gives the pre-amendment date.

These claims were verified on primary sources between 9 and 16 Dec. I re-checked them for consistency, not re-fetched.

**Missing, and it must come from the owner:**
- Client case studies with permission and measured results.
- Reviews on Clutch or Google.
- A founder or practitioner profile with a public link.
- Real implementation screenshots or architecture diagrams from delivered projects.
- Certifications or partner listings, only if held.

Nothing was fabricated to fill these gaps.

## I. Implementation log

**1. Anchor realignment** (script in the session scratchpad, `audit19/anchors.cjs`). 48 replacements in 31 files.
- Card labels pointing at a service page now use the service keyword: "AI workflow automation services", "AI agent development services", "Business process automation services", "AI chatbot development", "AI voice agent development".
- Prose links followed by "service" or "services" now include that word in the link.
- Files: 23 blog posts (including the 4 undeployed ones), the case study, 5 product pages, content/Solutions/ai-agents.ts and `lib/internal-links.ts` (BLOG_RESOURCE_LINKS).

**2. Five "AI agents" anchors to /products/ai-agents-platforms** now read "AI agents for business", in:
- ai-shopping-assistant
- ai-ecommerce-automation
- ai-finance-accounting
- ai-workflow-business-process-automation
- ai-powered-business-software

Four other instances were left because the longer anchor would read badly.

**3. Blog links from commercial pages** (the existing "Guides" bullets, or one natural phrase):

| Host page | Posts now linked |
|---|---|
| industries/ecommerce | returns, chargebacks, demand forecasting |
| industries/saas | customer health score |
| industries/law-firms | contract obligation tracking |
| solutions/customer-support-automation | ticket triage, shared inbox |
| solutions/invoice-automation | duplicate invoices, supplier statements, accounts receivable |
| solutions/crm-automation | CRM data quality, B2B lead routing |
| solutions/sales-automation | sales call QA, meeting action items |
| services/data-and-integration | data reconciliation |
| services/ai-agent-development | agent memory |
| services/business-process-automation | supplier quote comparison, vendor onboarding |

**4. `components/contact/pageContact.tsx`:** the hero image wrapper no longer starts at opacity 0. The scale-in animation is kept. This affects /contact, /free-automation-audit and CMS contact pages only.

## J. Testing results

- `tsc --noEmit`: pass. ESLint on the changed files: pass.
- `next build`: exit 0, 398 static pages. The ERP fetch errors are the known, harmless ones.
- **Post-change crawl:** 175 URLs, all 200, 0 broken links, 0 duplicate titles, descriptions or H1s. Issue counts are unchanged: one thin utility page (/contact), two legal pages with no contextual inbound links, and the ERP long title.
- **Scores:** unchanged (mean 94.8). The changes were links and an animation, not on-page signals.
- **Lab performance after the fix (local):** /free-automation-audit 1.36 s and /contact 1.31 s, against a control of 1.11 s.
- **Not run in this pass:** a visual screenshot review of the changed pages. The changes are text inside existing list items plus one animation property.

### Follow-up pass, 19 Dec ("fix those open ones")

- **Bare-term anchors:** 58 more rewrites in list items, "See X", "our X page" and similar. 72 links in running prose were left, because rewording them would break the sentence.
- **Lead generation:** a new FAQ, "Are lead conversations used to train AI models?", quotes the default API terms from OpenAI and Anthropic (verified 19 Dec) and says each tool in the chain is checked per project.
- **Voice product page:** three FAQ questions reworded to target "software" and "platform" intent, so they don't overlap the voice service page.
- **RPA:**
  - a new "RPA for SAP, Oracle and Microsoft Dynamics" section, sourced to Microsoft Learn and Oracle docs (evidence in content/seo-content/robotic-process-automation-seo/13-enterprise-systems-evidence-2026-12-19.md)
  - 4 more industry links
  - Salesforce left out: no primary quote could be obtained, because developer.salesforce.com returned 403.
- **BPA:** 4 more industry links (SaaS, real estate, law firms, marketing agencies). All 8 industry pages are now linked.
- **Tests:**
  - tsc and eslint clean; build exit 0 (399 pages)
  - crawl: 176 URLs, all 200; 0 broken links; no duplicate titles, descriptions or H1s (data/local-open.json)
  - scores: see data/scores-open.csv. RPA stays at 86 because the scorer targets the singular "robotic process automation service" while the page uses "services". That predates this pass and was not changed.

## K. Outstanding work

**Needs Google Search Console access:**
- query-to-page exports to confirm or rule out cannibalisation
- positions for the RPA and BPA queries

**Needs Google Analytics:**
- the GTM container has no GA4 Event tag, so lead events don't reach GA4 (owner decided to leave it, 19 Dec)

**Needs client evidence:**
- case studies with results and permission
- reviews
- screenshots
- certifications

**Needs owner decisions:**
- the ERP title on AI reporting
- timeline ranges
- warranty and support terms

**Needs human or legal review:** none new. The existing regulatory text is sourced and dated.

**Needs technical follow-up:**
- the www TLS certificate (server)
- main-thread blocking on / and /services (animation and JavaScript, a design decision)
- 72 prose links that use a bare head term to point at a service page were left on purpose. Rewording them would break the sentence; change them when each page is next edited.

## L. Final recommendations, in order

1. **Deploy** the pending local work, including the four blog posts and these fixes. None of it is live.
2. **Get third-party proof.** Publish one real case study with permission and measured results. Collect a few genuine reviews.
3. **Build authority.** Use the outreach and directory pack from 19 Dec (reports/owner-and-marketing-pack-ai-automation.md). The domain has no backlinks.
4. **Export Search Console data** after deployment: query × page, 3 months. Then re-run the cannibalisation check against real data.
5. **Fix the ERP title** on /services/ai-reporting-automation.
6. **Decide on timeline ranges and support terms.** These are the commercial information competitors publish.
7. **Add the remaining content gap when the page is next revised:** a custom-AI cost guide. (RPA enterprise systems, industry links and the lead-generation data statement were added on 19 Dec; see section I.)
8. **Only then** consider more new blog posts. The site has 52 blog posts and very little authority to rank them.
