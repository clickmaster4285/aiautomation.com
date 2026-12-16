# 03 Keyword and search-intent research: B2B lead routing (blog)

Date: 16 Dec 2026. Market: US English. Target: one blog article on clickmastersaiautomation.com.

## Method and limits

- No keyword tool with metrics was available (the Ubersuggest connector is not authorised in this session). **Search volume, keyword difficulty, CPC, traffic and rankings are "unavailable" for every term below.** None were estimated.
- SERPs were inspected with the WebSearch tool (US results), one query per keyword or per closely related pair, plus question-style queries. The tool returns result URLs and snippets, not Google's exact ranked order, and it does not show Google's People Also Ask box. "Who ranks" = three URLs that appeared in the returned set (not verified positions 1-3). "Related questions" are questions seen as result titles, FAQ headings or question pages (PAA-style), not scraped PAA boxes.
- Where a keyword was not searched on its own, the row says "covered by query: ..." and names the query whose SERP was used.
- Almost every SERP is dominated by vendor content (LeanData, Chili Piper, RevenueHero, Default, LeadSquared, Rework, Zapier, HubSpot, Calendly, ZoomInfo). Vendor figures seen in SERPs (for example "8 minutes response time", "response time cut by 90%", Fullcast "33.7% vs 19.2% win rate", "20-40% higher conversion" for AI routing, "more than 3% manual reassignment = broken", "0.8 seconds") are vendor-reported and unverified. **Do not carry any of them into the article without a primary source.**
- Site ownership was checked by fetching the three live pages named in the brief and grepping `content/` for routing terms.

## 0. What the site already covers (ownership check)

| Page | Owned terms | Routing coverage found (16 Dec 2026, live fetch / repo grep) | Implication for the new post |
|---|---|---|---|
| /solutions/lead-generation-automation | "lead routing automation" (H2 "Lead Routing Automation: Six Methods and When Each Works" + FAQ "What is lead routing automation?") | Six H3 method cards: existing owner first, territory, product or service line, round robin, size or fit tier, availability and hours. Each has "works when" + "watch out for". Says most businesses combine two or three methods; every method needs a fallback owner. FAQ answer mentions fallback owner + alert when not picked up. **No SLA, no reassignment logic, no weighted round robin, no rule order, no capacity caps, no account matching depth, no audit trail, no metrics.** | The hub is a short grid. The post must go deeper (rule order, SLA/reassignment, capacity, account matching, audit trail, metrics, worked example) and link up to the hub once with anchor "lead routing automation" from the body. Do not repeat the six-card grid format. |
| /blog/inbound-lead-funnel-audit | "lead routing audit" (H2 "Lead routing audit: does every lead get the right owner?" + FAQ "What is a lead routing audit?") | H3s: trace test leads through every rule; default owners and queues; away users, leavers and rotation resets; ownership at one business hour. Mentions Salesforce Default Lead Owner, HubSpot rotation skipping Away users and resetting counts on owner-list change, 17 leads sent to a manager on leave. Never uses "SLA". | The post designs routing; the audit post tests it. Mention "lead assignment audit" only in body and link to the audit post for testing method. Do not re-explain test-lead tracing, HubSpot count reset, or "one business hour" ownership check in depth: one sentence + link. |
| /blog/lead-qualification-questions | "lead qualification questions" | Qualification answers are routing inputs; save as named CRM fields; dropdowns/ranges so CRM can route; handover with answers, transcript, source, reason; name a fallback owner; salespeople can override. Points to the hub for routing methods. | Routing inputs section should link here once ("which answers to collect"), and not restate question banks. |
| /products/ai-sales-crm/ai-lead-management-software | "speed to lead", "lead routing software", "lead distribution", "lead assignment rules" (keywords array; H3 "Lead Assignment Rules"; H2 "Lead Routing Software Built on Your Own Rules") | Section says distribution logic is mapped into explicit rules; when no rule matches or two conflict, the lead goes to a named person. | Commercial CTA target. Owned terms stay out of title/H1/H2s. Use "speed to lead" at most once in body and link here. |
| /solutions/crm-automation | "crm lead routing" (keywords meta) | Card: assignment by territory, product, size or round robin; repeat enquiries to existing owner; alert when nobody acts. | Do not use "CRM lead routing" or "lead routing in CRM" in any heading. Body link from the CRM automation section. |
| /platforms/hubspot-automation-service | none of the listed, but has H2 "Example: Untangling Lead Routing in a Five-Year-Old HubSpot Portal" | HubSpot-specific routing example with fallback and alerts. | Worked example in the post must be platform-neutral or clearly different (B2B, account matching + SLA), not a HubSpot cleanup story. |

## 1. Per-keyword SERP findings

Legend for intent: Info = informational guide; Comm = commercial investigation (tool roundups); Vendor = product/feature page; Docs = product documentation/help centre. Metrics column is "unavailable" for all rows.

### 1a. Primary group

| Keyword | Metrics | Dominant intent | SERP format | Who ranks (3 URLs seen) | Related questions seen | Recommendation |
|---|---|---|---|---|---|---|
| B2B lead routing automation | unavailable | Info (guides) with vendor mix | Long-form vendor guides; one exact-match title (Surfe) | surfe.com/blog/b2b-lead-routing-automation/ ; calendly.com/blog/lead-routing ; boomi.com/blog/how-to-improve-lead-routing/ | What is lead routing? Why automate it? Matching vs routing? | **Body only (intro, once, verbatim).** The phrase contains the owned string "lead routing automation", so it must not be in title/H1/H2. |
| B2B lead routing | unavailable | Info (practical guides for B2B sales teams) | Guides: Nutshell "How to Route Leads to Sales Teams in Your B2B Sales Model", Integrate "practical guide for B2B sales teams", SalesHive B2B routing guide, RevenueHero "lead routing rules examples for B2B companies" | nutshell.com/blog/how-to-route-leads-to-sales-teams ; integrate.com/resources/blog/what-is-lead-routing/ ; revenuehero.io/blog/lead-routing-rules-examples-for-b2b-companies | Definition; routing vs scoring; matching vs routing; criteria (territory, size, industry, deal size) | **PRIMARY: title, H1, intro, meta, slug.** Guide SERP, B2B-specific angle, no owned substring. |
| automated lead routing | unavailable | Info + Vendor | HubSpot blog, monday.com, Make, Clearbit, HG Insights glossary, Salesforce guide | blog.hubspot.com/sales/lead-routing-automation ; monday.com/blog/crm-and-sales/automated-lead-routing/ ; hginsights.com/glossary/automated-lead-routing/ | Simple vs mature routing? Manual vs automated? How often to review rules (monday: monthly metrics, quarterly rule audit)? | **Body, verbatim 1-2x (definition + CRM section).** Not an H2: near-synonym of owned "lead routing automation"; an H2 would compete with the hub. |
| lead routing automation | unavailable | Info + Vendor | Same as above (HubSpot "lead-routing-automation", Rework, DEV) | blog.hubspot.com/sales/lead-routing-automation ; resources.rework.com/.../lead-routing-automation ; dev.to/sailolabs/lead-routing-automation-a-complete-guide-4ede | — | **OWNED by /solutions/lead-generation-automation.** Body once as internal-link anchor to the hub. Never in title/H1/H2/FAQ question. |
| CRM lead routing | unavailable | Docs + Info (CRM-specific: Salesforce, HubSpot) | covered by query "CRM lead assignment automation" and "lead routing rules" | salesforce.com/products/guide/lead-gen/routing-assignment-rules/ ; salesforceben.com/a-short-but-mighty-guide-to-salesforce-lead-routing/ ; calendly.com/blog/salesforce-lead-routing.html | — | **OWNED by /solutions/crm-automation.** Body at most once with link; no heading. |
| sales lead assignment automation | unavailable | **Docs** (Microsoft Dynamics, Oracle) + vendor | Microsoft Learn assignment-rule docs, Oracle lead assignment overview, Pipedrive lead distribution product page | learn.microsoft.com/en-in/dynamics365/sales/create-and-activate-assignment-rule ; docs.oracle.com/en/cloud/saas/sales/oasal/overview-of-lead-assignment.html ; pipedrive.com/products/sales/lead-distribution-software | Tie-breaking when several reps qualify? Out-of-office backup? Real-time vs batch assignment? | **Body only (once).** FLAG: docs/product-page SERP. Useful facts: Oracle supports real-time or batch assignment; tie-breakers by round robin or workload. |

### 1b. Models

| Keyword | Metrics | Dominant intent | SERP format | Who ranks (3 URLs seen) | Related questions seen | Recommendation |
|---|---|---|---|---|---|---|
| round robin lead assignment | unavailable | Info (guides) + Docs | Default, Rework, Zeeg, Microsoft Learn distribution docs, LeanData | default.com/post/round-robin-assignment ; resources.rework.com/libraries/lead-management/round-robin-assignment ; learn.microsoft.com/en-us/dynamics365/sales/understand-lead-distributions-assignment-rules | What is round-robin lead routing? Pros and cons? Does it ignore rep skill? Round robin vs load balancing? | **H3 under the models H2 (verbatim).** Guide SERP. Angle: fair on count, blind to value, skill and absence. |
| weighted round robin lead distribution | unavailable | **Docs** + Info | LeadSquared help (credit algorithm, 8/7/5/5/2 = 27-lead cycle), Zapier Lead Router help, Clay docs, Rework | help.leadsquared.com/distribution-engine-how-weighted-distribution-works/ ; help.zapier.com/hc/en-us/articles/39972451686157 ; resources.rework.com/libraries/lead-management/weighted-lead-distribution | When to weight (ramping reps, part-time, capacity)? How do weights work? | **H3 "Weighted round robin" (drop "lead distribution": owned term "lead distribution").** Body can say "weighted round robin" verbatim. Note: Zapier help states Lead Router shuts down 15 Jan 2027 — verify on primary source before mentioning. |
| territory-based lead routing | unavailable | Info | RevenueHero round robin vs territory, Rework territory-based routing, Fullcast guide, Plauti | revenuehero.io/blog/round-robin-vs-territory-routing ; resources.rework.com/libraries/lead-management/territory-based-routing ; fullcast.com/content/territory-based-routing-guide/ | Round robin or territory? Hybrid (territory filter then round robin within)? What if address missing? | **H3 "Territory-based lead routing" (verbatim).** Hybrid point is the key differentiator vs hub card. |
| account-based lead routing | unavailable | Info (vendor guides) + Comm (G2 category "lead-to-account matching and routing") | ZoomInfo account-based routing, LeanData L2A, Chili Piper, HubSpot L2A, Adobe Marketo docs | pipeline.zoominfo.com/operations/account-based-routing ; leandata.com/blog/lead-to-account-matching/ ; blog.hubspot.com/marketing/lead-to-account-matching | What is lead-to-account matching? Why don't CRMs link leads to accounts by default (Salesforce)? Should existing account owner take priority? | **H3 "Account-based lead routing and lead-to-account matching".** Core B2B differentiator. Hub only has "existing owner first" card. |
| skill-based lead assignment | unavailable | **Docs** (Dynamics 365 seller attributes/capacity) + vendor | covered by query "skill-based lead assignment sales rep capacity cap open leads" | learn.microsoft.com/en-us/dynamics365/sales/manage-seller-attributes ; leadsquared.com/us/distribution-engine/ ; help.zapier.com/hc/en-us/articles/48418813772813-Set-sales-rep-capacity-in-Lead-Router | Filter by skill, then cap, then rank? | **H3 "Skill-based lead assignment" (verbatim).** Docs-heavy SERP but thin; guide content can fill it. |
| lead distribution rules | unavailable | Info + Docs | HubSpot lead distribution guide, Pipedrive, Close, Chili Piper, LeadLiaison docs, telecrm | blog.hubspot.com/sales/lead-distribution ; pipedrive.com/en/blog/lead-distribution ; close.com/blog/lead-distribution | Layered rules (location, then product, then round robin)? Reassign unworked leads? | **Do not use** in headings ("lead distribution" owned by product page). Body: avoid exact phrase; say "routing rules". |
| sales territory assignment | unavailable | Info + Docs (territory management, not lead routing) | Salesforce territory management page, Oracle docs, Darden (UVA) article | salesforce.com/sales/performance-management/sales-territory-management/ ; docs.oracle.com/.../how-sales-territories-support-assignment-and-forecasting.html ; ideas.darden.virginia.edu/get-off-my-turf-assigning-sales-territories | How to balance territories? Catch-all territory for missing values (Oracle)? | **Body only (once) in territory H3.** FLAG: SERP is territory planning, a different job. Oracle "catchall territories" useful for fallback section. |
| lead routing rules | unavailable | Info + Docs | ActiveCampaign, LeadSquared guide, Salesforce assignment-rules guide, Rework, Lofty/kvCORE help docs | activecampaign.com/blog/lead-routing ; salesforce.com/products/guide/lead-gen/routing-assignment-rules/ ; resources.rework.com/libraries/marketing-sales-alignment/lead-routing-rules | Which rule wins? Order specific to general (Lofty, kvCORE)? How often to revisit rules? Logs showing which rule matched? | **Strong secondary: H2 for rule order section (verbatim).** Not owned (only "lead assignment rules" is). Clear guide intent. |

### 1c. Operations

| Keyword | Metrics | Dominant intent | SERP format | Who ranks (3 URLs seen) | Related questions seen | Recommendation |
|---|---|---|---|---|---|---|
| lead response SLA | unavailable | Info (RevOps guides) | Rework lead assignment SLA, GitLab handbook MQL SLA, Varicent, Pedowitz, LeanData SLA brief, n8n template | resources.rework.com/libraries/lead-management/lead-assignment-sla ; handbook.gitlab.com/handbook/marketing/marketing-operations/mql-sla/ ; varicent.com/blog/stop-leads-falling-through-the-cracks-with-a-lead-response-sla-that-works | Should every missed SLA trigger reassignment (SalesforceBen: remind first)? What metrics (median first response, SLA attainment)? | **H2 (verbatim, combined with reassignment).** GitLab handbook is a citable public primary example of an internal SLA. Avoid "speed to lead" in headings. |
| lead assignment rules | unavailable | Docs (Salesforce, Dynamics, Oracle) | covered by query "Salesforce lead assignment rules only one active rule..." | calendly.com/blog/salesforce-lead-assignment-rules ; leandata.com/blog/lead-assignment-rules-salesforce/ ; learn.microsoft.com/en-in/dynamics365/sales/create-and-activate-assignment-rule | Only one active rule in Salesforce? First matching entry wins? | **OWNED by product page.** Body once max, no heading. The Salesforce "one active rule, first match, end with catch-all" facts must be verified on Salesforce Help before use. |
| automated lead reassignment | unavailable | Info + vendor/how-to | covered by query "lead response SLA ... reassignment escalation" + HubSpot "lead-reassignment" page | leandata.com/wp-content/uploads/2021/12/SLA-Automation-Tracking-solution-brief.pdf ; salesforceben.com/why-your-salesforce-lead-routing-isnt-delivering-speed-to-lead-and-how-to-fix-it/ ; n8n.io/workflows/12702-route-and-reassign-leads-with-sla-using-google-sheets-and-slack/ | Reminder before reassignment? How many hops before manager escalation? Preserve original owner? | **H2 phrase with SLA ("…escalation and automated lead reassignment").** |
| unassigned leads | unavailable | Info + automation templates | Bigin "leads nobody owns", Zapier templates (claim alerts, assign unowned leads), Guideflow, Folk | bigin.com/articles/lead-routing-and-distribution-the-fix-for-leads-nobody-owns.html ; zapier.com/templates/details/send-claim-alerts-for-new-unassigned-leads-to-team ; zapier.com/automations/marketing/lead-management/lead-routing/assign-unowned-leads-by-round-robin-to-sales-reps | Who owns a lead that matches no rule? Should the rule-builder be the default owner (Bigin: no)? | **H2 for exceptions section ("Unassigned leads, exceptions and fallback queues").** Funnel audit covers *finding* them; this post covers *designing* the fallback. |
| lead routing workflow | unavailable | Info + Vendor + templates | GitLab handbook, Workato, Zapier Lead Router guide, n8n template, Default | handbook.gitlab.com/handbook/marketing/marketing-operations/traction-lead-complete/ ; zapier.com/blog/zapier-lead-router-guide/ ; default.com/post/lead-routing | Enrich, score, then route? Ownership precedence? | **Body verbatim once (roadmap or CRM section).** |
| lead assignment audit | unavailable | Docs/community (owner change history) | covered by query "lead assignment audit trail owner change history" | vantagepoint.io/blog/sf/crm-lead-reassignment-history ; help.leadsquared.com/lead-field-audit/ ; hubspot.com/lead-reassignment | Does the CRM record previous owner and reason? Store original owner field? | **Body only, once, with link to /blog/inbound-lead-funnel-audit** (that page owns "lead routing audit"). Use "audit trail" in the CRM H2 instead. |
| sales rep capacity | unavailable | **Docs** (Dynamics 365 capacity, Zapier Lead Router capacity) | covered by query "skill-based lead assignment sales rep capacity cap open leads" | learn.microsoft.com/en-us/dynamics365/sales/manage-seller-attributes ; help.zapier.com/hc/en-us/articles/48418813685901-Capacity-levels-and-window-types-in-Lead-Router ; community.hubspot.com/t/looking-for-a-good-lead-routing-app/140774 | What if nobody has capacity (Dynamics: left unassigned)? HubSpot has no native cap (community workaround)? | **H2 for availability section ("Availability and sales rep capacity").** Verify Dynamics doc before citing. |

### 1d. CRM

| Keyword | Metrics | Dominant intent | SERP format | Who ranks (3 URLs seen) | Related questions seen | Recommendation |
|---|---|---|---|---|---|---|
| CRM lead assignment automation | unavailable | Docs + templates | Zoho round-robin solution + assignment-rules help, Frappe CRM docs, Zapier/Make templates, monday | zoho.com/crm/resources/solutions/assign-leads-in-round-robin-fashion.html ; help.zoho.com/portal/kb/articles/set-assignment-rules ; make.com/workflows/route-leads-to-the-right-rep | Attach follow-up task at assignment (Zoho)? Rule schedules (Frappe)? Least-busy assignment? | **H2 for CRM section ("CRM lead assignment automation and the audit trail").** Not owned; contains neither "crm lead routing" nor "lead assignment rules". |
| lead routing in CRM | unavailable | — | covered by "CRM lead assignment automation" | — | — | **Do not use in headings** (reads as owned "crm lead routing"). Body: avoid. |
| automated lead ownership | unavailable | — (thin; results drift to owner-rotation docs) | covered by HubSpot rotate-owner query | knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows ; hubspot.com/lead-reassignment ; vantagepoint.io/blog/sf/crm-lead-reassignment-history | Can owner be set by workflow? Fallback if no eligible user? | **Body once.** HubSpot doc facts (Rotate record to owner; fallback user; no owner if no eligible user; paid seats; lead-object rotation Sales Hub Pro/Enterprise, beta) need primary-source verification. |
| CRM lead distribution | unavailable | — | covered by "lead distribution rules" | — | — | **Avoid** (owned "lead distribution"). |
| lead routing software | unavailable | Comm (tool roundups) | ZoomInfo buyers guide, LeanData guide, Cognism tools, Apollo, Zeeg, Cleverly | pipeline.zoominfo.com/operations/buyers-guide-lead-routing-software ; leandata.com/blog/lead-routing-software-guide/ ; cognism.com/blog/lead-routing-tools | Native CRM vs dedicated tool? | **OWNED by product page.** No heading. Body at most once as CTA anchor to /products/ai-sales-crm/ai-lead-management-software. |

### 1e. Supporting queries run (for AI, metrics, fairness)

| Query | Format | Who ranks (3 URLs seen) | Use |
|---|---|---|---|
| AI lead routing vs rule-based routing | Vendor guides | resources.rework.com/libraries/ai-for-sales-operations/automated-lead-routing-round-robin-vs-ai ; parallel.ai/articles/ai-lead-routing ; leandata.com/blog/ai-gtm-lead-routing-use-cases/ | AI vs rules H2. Consensus angle: AI fills/infers fields *before* deterministic rules; explainability required; fairness concern (AI favours top performers). All uplift numbers are vendor claims. |
| lead routing metrics time to assignment routing accuracy | Vendor blogs | monday.com/blog/crm-and-sales/automated-lead-routing/ ; leandata.com/blog/leandata-reporting-metrics-how-ops-teams-measure-success/ ; digitalapplied.com/blog/lead-routing-assignment-2026-crm-sla-framework | Metrics H2: time to assignment vs time to first response (separate), fallback rate, reassignment rate, owner distribution, conversion by route. No standard definition of "routing accuracy". |
| HubSpot rotate record to owner | Docs | knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows | CRM section facts (verify). |
| territory-based routing vs round robin | Info | revenuehero.io/blog/round-robin-vs-territory-routing ; plauti.com/blog/how-to-route-leads-by-territory-and-keep-round-robin-fair | Fairness H2 (keeping round robin fair inside territories). |

## 2. Primary keyword decision

**Question:** is "B2B lead routing automation" / "B2B lead routing" a viable primary distinct from the hub's "lead routing automation"?

| Candidate | For | Against | Verdict |
|---|---|---|---|
| B2B lead routing automation | Exact-match guide exists (Surfe) so the SERP accepts guides; matches the brief's topic name | Contains the owned string "lead routing automation" verbatim. Putting it in title/H1 breaks the ownership rule and invites cannibalisation with the hub's H2 + FAQ. Metrics unavailable, so no evidence it beats the shorter form. | **Reject as title/H1 term.** Body once in intro. |
| **B2B lead routing** | Guide SERP with B2B-specific pages (Nutshell, Integrate, SalesHive, RevenueHero B2B examples). No owned substring. The "B2B" modifier justifies the depth the hub lacks: lead-to-account matching, named accounts, buying committees, territory + round robin hybrids, SLAs. Search engines see a distinct intent (how B2B teams design routing) from the hub (lead-gen pipeline with a six-method summary). | Shares head-topic with the hub; mitigated by different headings, depth and a body link up to the hub. | **Recommended primary.** |
| lead routing rules | Clean guide SERP, not owned, matches the "rule order / which rule wins" sections | Narrower: SERP mixes in help-centre docs (Lofty, kvCORE, Zift) and real estate; would make the post read as a rules how-to and under-serve SLA, capacity, AI and metrics | **Strong secondary, H2 for rule order.** |
| automated lead routing | Broad guide SERP | Near-synonym of owned "lead routing automation"; high cannibalisation risk with the hub | Body only. |

**Recommendation:** primary = **"B2B lead routing"**. Slug suggestion: `/blog/b2b-lead-routing`. Title suggestion (no owned terms): "B2B Lead Routing: Models, Rule Order, SLAs and Fallbacks" (check length). H1 suggestion: "B2B Lead Routing: How to Get Every Lead to the Right Owner, Fast". Meta description should include "B2B lead routing" and "automated" (not "lead routing automation").

## 3. Final keyword map

**Primary (title, H1, intro first 100 words, meta, slug, one H2):** B2B lead routing

**Secondaries (each appears verbatim in body at least once):**

| # | Secondary | Heading use (respecting ownership) |
|---|---|---|
| 1 | lead routing rules | **H2** (rule order section) |
| 2 | round robin lead assignment | **H3** under models H2 |
| 3 | weighted round robin | **H3** under models H2 |
| 4 | territory-based lead routing | **H3** under models H2 |
| 5 | account-based lead routing (+ "lead-to-account matching") | **H3** under models H2 |
| 6 | skill-based lead assignment | **H3** under models H2 |
| 7 | sales rep capacity | **H2** (availability section) |
| 8 | lead response SLA | **H2** (SLA section) |
| 9 | automated lead reassignment | **H2** (same SLA H2) |
| 10 | unassigned leads | **H2** (exceptions section) |
| 11 | CRM lead assignment automation | **H2** (CRM section) |
| 12 | automated lead routing | Body only (definition + CRM section) |

Body-only, once each, with internal link where noted: "B2B lead routing automation" (intro), "lead routing automation" (link to /solutions/lead-generation-automation), "lead assignment audit" (link to /blog/inbound-lead-funnel-audit), "lead routing workflow", "sales territory assignment", "sales lead assignment automation", "automated lead ownership", "speed to lead" (link to /products/ai-sales-crm/ai-lead-management-software), "lead qualification questions" (link to that blog).

**Never in title/H1/H2/H3 or FAQ question text:** lead routing automation, lead routing software, lead distribution (incl. "lead distribution rules", "CRM lead distribution", "weighted round robin lead distribution"), lead assignment rules, speed to lead, lead routing audit, crm lead routing / lead routing in CRM, lead qualification questions.

## 4. Keyword-to-section table

| Section | Suggested heading (H2 unless noted) | Keywords (verbatim) | Notes / links |
|---|---|---|---|
| Intro | (no heading) | B2B lead routing; B2B lead routing automation | Primary in first 100 words. |
| Definition & comparison | "What B2B lead routing is, and how it differs from scoring and matching" | B2B lead routing; automated lead routing; sales lead assignment automation | Qualification asks "worth pursuing?", matching asks "which account?", routing asks "who owns it?" (Woodpecker, ZoomInfo framing). Link hub with anchor "lead routing automation". |
| Routing inputs | "The data B2B lead routing depends on" | lead-to-account matching (preview); routing inputs | Link /blog/lead-qualification-questions for which answers to collect. Enrichment caveat. |
| Routing models | "B2B lead routing models compared" with H3s | round robin lead assignment; weighted round robin; territory-based lead routing; account-based lead routing; skill-based lead assignment; score-based routing | Comparison table, not cards (hub uses cards). Hybrid: territory filter then round robin within. |
| Rule order | "Lead routing rules: order, precedence and tie-breaks" | lead routing rules | Most specific first; existing account owner first; catch-all last; tie-breakers. Salesforce one-active-rule facts after verification. |
| Availability & capacity | "Availability and sales rep capacity" | sales rep capacity; skill-based lead assignment (repeat) | Out-of-office, working hours, open-lead caps, what happens when nobody has capacity. |
| SLA / escalation / reassignment | "Lead response SLA, escalation and automated lead reassignment" | lead response SLA; automated lead reassignment | Remind before reassigning; hop limit; manager escalation; keep original owner. "speed to lead" body once + product link. GitLab handbook as public example. |
| Exceptions & fallback queues | "Unassigned leads, exceptions and fallback queues" | unassigned leads | No-match, duplicates, existing customers, partners, personal emails, missing country. Named fallback owner, not the rule-builder. |
| CRM automation & audit trail | "CRM lead assignment automation and the audit trail" | CRM lead assignment automation; automated lead routing; automated lead ownership; lead routing workflow | Owner change history, routing reason field, original owner field. Link /solutions/crm-automation (body anchor, not "CRM lead routing" in heading). "lead assignment audit" + link to funnel audit. |
| AI vs rules | "Where AI helps B2B lead routing, and where rules should stay" | B2B lead routing | AI fills fields/classifies before deterministic rules; explainability; no vendor uplift numbers. |
| Fairness | "Keeping routing fair for reps" | round robin lead assignment (repeat); weighted round robin (repeat) | Count vs value fairness; ramping reps; rotation resets; manual cherry-picking. |
| Metrics | "Metrics that show whether routing works" | lead response SLA (repeat) | Time to assignment vs time to first response; fallback rate; reassignment rate; owner distribution; conversion by route. No vendor benchmarks as standards. |
| Worked example | "Worked example: routing for a B2B software company with three segments" (illustrative) | territory-based lead routing; account-based lead routing; lead routing rules | Must differ from the HubSpot portal example on /platforms/hubspot-automation-service and the events venue in the funnel audit. Mark as illustrative. |
| Roadmap | "A rollout plan for B2B lead routing" | lead routing workflow | Map, rules, fallback, SLA, test, monitor. Testing step links to funnel audit. |
| Mistakes | "B2B lead routing mistakes to avoid" | unassigned leads (repeat); lead routing rules (repeat) | Overlapping rules, no fallback, routing to absent reps, set-and-forget. |
| FAQ | "Frequently asked questions" | see section 5 | No owned terms in question text. |

## 5. FAQ candidates (12, from search results)

Flags: **[SITE: answered]** = already answered as an FAQ or section on the site; **[SITE: partial]** = touched on, answer from a new angle and link; none = new.

| # | Question (as seen in results; rephrase lightly) | Seen at | Site flag |
|---|---|---|---|
| 1 | What is the difference between lead routing, lead assignment and lead distribution? | calendly.com/blog/lead-routing ; leadsquared.com/learn/sales/what-is-lead-routing/ | none (but avoid "lead distribution" in question text: rephrase as "Is lead routing the same as lead assignment?") |
| 2 | How does lead routing work with lead scoring? | nutshell.com / activecampaign.com FAQ (question titles) ; integrate.com | [SITE: partial] /blog/lead-qualification-questions "Qualification questions and lead scoring are different jobs" |
| 3 | What is round-robin lead routing, and when does it fail? | nutshell.com / activecampaign.com FAQ ; default.com/post/round-robin-assignment | [SITE: partial] hub method card "Round robin" |
| 4 | When should you use weighted round robin instead of equal rotation? | help.zapier.com (Lead Router distribution types) ; help.leadsquared.com | none |
| 5 | Should B2B leads be routed by territory or by round robin? | revenuehero.io/blog/round-robin-vs-territory-routing | [SITE: partial] hub cards "Territory" + "Round robin" (no comparison) |
| 6 | What is lead-to-account matching and why does it matter for routing? | chilipiper.com/article/lead-to-account-matching ; blog.hubspot.com/marketing/lead-to-account-matching | [SITE: partial] hub card "Existing owner first" |
| 7 | What happens when the assigned rep is out of office? | resources.rework.com (lead routing rules) ; activecampaign.com/blog/lead-routing | [SITE: partial] funnel audit H3 "Away users, leavers and rotation resets" |
| 8 | What happens to a lead that matches no routing rule? | bigin.com (leads nobody owns) ; guideflow.com | **[SITE: answered]** hub FAQ (fallback owner) + funnel audit H3 "Default owners and queues". Keep only if answered with a new angle (fallback queue design), else drop. |
| 9 | How quickly should a B2B lead be contacted, and what should the SLA be? | revenue.io ; resources.rework.com (five-minute response SLA) ; saber.app/glossary/lead-sla | [SITE: partial] product page owns "speed to lead"; funnel audit measures response time. Do not use "speed to lead" in question. |
| 10 | When should a lead be reassigned automatically? | salesforceben.com (Salesforce lead routing and speed) ; leandata.com SLA brief | none |
| 11 | Is AI lead routing better than rule-based routing? | resources.rework.com (round robin vs AI) ; parallel.ai/articles/ai-lead-routing | none |
| 12 | How do you measure whether lead routing is working? | monday.com/blog/crm-and-sales/automated-lead-routing/ ; digitalapplied.com (CRM SLA framework) | [SITE: partial] funnel audit (response-time and ownership measures) |

Reserve (if one above is dropped): "How often should you review routing rules?" (monday.com: monthly metrics, quarterly rules) — [SITE: partial] funnel audit FAQ "How often should you audit your lead funnel?". "Can HubSpot or Salesforce route leads without extra software?" (HubSpot KB; Calendly Salesforce guide) — none.

## 6. Facts surfaced that need primary-source verification before use

- Salesforce: only one active lead assignment rule; entries evaluated in order, first match wins (seen only on vendor blogs: Calendly, LeanData, RevenueHero). Verify on help.salesforce.com.
- HubSpot "Rotate record to owner": fallback user, no owner if no eligible user, owner-list change resets counts, paid seats, lead-object rotation on Sales Hub Pro/Enterprise (beta). Verify on knowledge.hubspot.com.
- Dynamics 365: seller capacity; records left unassigned when no seller has capacity. Verify on learn.microsoft.com.
- Zapier Lead Router shutdown on 15 Jan 2027 (seen in Zapier help snippet). Verify before mentioning or omit.
- LeadSquared weighted round robin credit algorithm (weights 8/7/5/5/2, 27-lead cycle). Docs page; verify if used.
- GitLab public handbook MQL SLA: verify current values on handbook.gitlab.com.
