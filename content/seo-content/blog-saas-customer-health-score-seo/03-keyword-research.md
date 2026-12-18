# 03 — Keyword and search-intent research: SaaS customer health score

- Date: 2026-12-16
- Planned article: "SaaS Customer Health Score: How to Measure Account Health and Identify Renewal Risk" (slug `saas-customer-health-score`).
- Planned scope: one B2B SaaS company building a health score it can trust: choose signals -> design the score (normalise, weight, sub-scores) -> worked calculation -> bands (red/yellow/green) -> validate against historical churn and renewals -> action playbook per band (owner, deadline, recovery plan). AI reporting, AI agents and internal knowledge assistants appear as supporting tools (score explanation, account summaries, alerting), not as the topic. Informational plus commercial investigation, for heads of customer success, CS ops / RevOps leads and SaaS founders.
- Method: 24 WebSearch queries, mode "standard", run 2026-12-16. Site cannibalization checked against `content/Industries/saas.ts`, `content/services/ai-reporting-automation.ts`, `content/services/ai-agent-development.ts`, `content/services/ai-knowledge-assistants.ts`, `content/Solutions/reporting-automation.ts`, `content/Solutions/sales-automation.ts`, the `keywords` lines of all posts in `content/blog/`, and a grep of `content/` (excluding noindexed `/for-*` children) for "churn", "retention", "customer success", "health score", "renewal" in keyword/title fields (read on 2026-12-16).

## Read this first: limits of this research

1. **The search tool is not Google.** It returns a US-only result set from its own index. **Result order is not rank data** and must not be read as Google positions. Where this file says "results returned", it means "pages the tool returned", in the order it returned them, nothing more. Several result lists were padded with locale duplicates of the same page (shopify.com /uk /au /ae; stripe.com in 14 locales; HubSpot URL parameters); duplicates are collapsed below.
2. **No paid SEO tool was available.** Search volume, keyword difficulty, CPC, traffic and rankings are **unverified** for every term in this file. An Ubersuggest connector exists in the account but was not authorised in this session, so no metric was pulled. No free public page encountered showed a metric for these terms, so no third-party estimate is quoted. Do not add numbers to this file without a named source.
3. Snippets were read; pages were not fetched. Facts quoted from snippets (band cut-offs, example weights, benchmarks, vendor figures) must be re-verified on the primary page before they go into the article (per the research-and-scoring standard). Almost every page returned is a vendor blog or vendor documentation (HubSpot, Gainsight, Planhat, Freshworks, ChurnZero, Saber, Custify, Paddle/ProfitWell, Qualtrics). Figures seen in snippets and **not** verified include: Saber's attribution of a 45-day lead time and 18–25% save rate to Gainsight; Saber's citation of Gartner "73% vs 42%"; Kumo's claim that rule-based scores miss 60% of churned accounts; HubSpot's "86% of CS leaders rely on AI" (own survey); Umbrex's "AUC > 0.75 minimum bar"; HubSpot help doc "up to 50 health scores". None may be used without primary-source verification, and vendor survey figures must not be presented as independent evidence.
4. "Dominant intent" and "SERP format" below are judgements from the returned page types, not from a live Google SERP (no featured snippet / People Also Ask data was available). The "PAA-style" questions are harvested from page titles, headings and snippets, not from Google's People Also Ask box.
5. A query aimed at practitioner voice ("customer health score reddit customer success managers") returned no Reddit threads. Practitioner voice in this index comes from the GitLab and PostHog public handbooks, HackerNoon, dev.to and one podcast episode. Coverage of real practitioner opinion is thin.

## Queries run (24)

| # | Query | Notes |
|---|---|---|
| 1 | SaaS customer health score | definitions/guides: Paddle, DealHub, ProfitWell, Shopify, Gainsight, Crunchbase, PayPro, HackerNoon critique |
| 2 | how to calculate customer health score | how-to guides: Shopify, HubSpot, Process Street, Qualtrics, Planhat, Forrester (paywalled) |
| 3 | customer health score model | same guide set + Umbrex, Gainsight guide, SmartSuite, TechTarget |
| 4 | customer health metrics SaaS | listicles of CS metrics (HubSpot, G2, Intercom, Appcues, ClientSuccess, Statsig) |
| 5 | customer churn risk indicators | general churn explainers (IBM, Wikipedia), Salesforce telco, Amplitude, Databox |
| 6 | customer success health score | HubSpot guide + HubSpot knowledge-base doc + Gainsight, Freshworks, Pendo |
| 7 | customer health score formula example weighting | Shopify, Qualtrics, HubSpot, Paddle, Metabase metric page, Help Scout doc, Custify PDF |
| 8 | customer renewal risk assessment SaaS | Stripe "SaaS renewal rate" (many locales), Paddle, Saber glossary, Consensus scoresheet, law-firm piece |
| 9 | customer health score dashboard | dashboard templates/tools: ThoughtSpot, Metabase, Lovable, Coefficient, Gainsight, PostHog handbook |
| 10 | SaaS customer retention metrics | NRR/GRR/logo retention: Stripe, ChartMogul, Paddle, Appcues, Chargebee, Close |
| 11 | leading indicators of churn SaaS warning signs | practitioner/vendor blogs: Databox, SaaStr, OpenView, Userpilot, Kinde, dev.to, Indie Hackers |
| 12 | customer success automation | tool/automation pages: HubSpot, Workato, Intercom, Zapier, Make, Gainsight, Custify, Vitally |
| 13 | at-risk accounts customer success how to identify | Salesforce, HubSpot AI use case, GitLab handbook, ChurnZero, Dock, Saber, Planhat |
| 14 | health score vs churn prediction model | Paddle/ProfitWell LTC docs, Gartner abstract, TSIA, Umbrex, ZoomInfo, ChurnZero |
| 15 | red yellow green customer health score thresholds | GitLab handbook, Freshworks guide + support doc, Gainsight, Umbrex, HackerNoon |
| 16 | validate customer health score against churn historical data | HackerNoon, VentureBeat, ZoomInfo, Tray.ai, two USPTO patents |
| 17 | product usage health score B2B SaaS | GitLab handbook, PostHog, Saber, Enterprets, Planhat community, Basedash SQL guide |
| 18 | customer health score example spreadsheet template | templates: CS Collective calculator, Google Sheets, Flevy (paid), Coefficient, Custify, Softr |
| 19 | customer health score reddit customer success managers | no Reddit; same vendor guide set |
| 20 | customer health score playbook actions for red accounts | ClientSuccess, GitLab triage, ClickUp playbooks, podcast, dev.to, Koji tiers |
| 21 | AI customer health score churn prediction AI agent customer success | HubSpot AI-in-CS posts, Gainsight AI guide, Relevance AI docs, Gartner abstract, monday.com |
| 22 | customer health scoring model | same set as Q3 (Umbrex, HubSpot, Shopify, ZoomInfo, SmartSuite, Freshworks) |
| 23 | customer health score vs NPS difference | CMSWire, Pendo, QuestionPro, HubSpot, Sprig, NPS vs CSAT explainers |
| 24 | what is a good customer health score | Shopify, HubSpot, Qualtrics, TechTarget, Whatfix, Forrester |

## SERP records for 12 key queries

Type codes: **VB** = vendor blog/guide, **VPP** = vendor product page, **DOC** = vendor documentation / public company handbook, **GL** = glossary/definition page, **TPL** = template/tool/calculator, **PUB** = independent/trade publication, **ANL** = analyst firm (Gartner, Forrester, TSIA), **COM** = community/practitioner post (dev.to, HackerNoon, Indie Hackers), **CONS** = consultancy resource.

### Q1 — SaaS customer health score
| Title | Domain | Type |
|---|---|---|
| Customer health score (SaaS Happy Hour) | paddle.com | VB |
| Customer Health Score | dealhub.io | GL |
| Customer health score | learn.profitwell.com | VB |
| How Important is Customer Health Scoring for SaaS Business? | loginradius.com | VB |
| Customer health score | shopify.com | VB |
| Customer Health Score Guide (PDF) | custify.com | VB |
| How to measure customer health in SaaS | about.crunchbase.com | VB |
| How Gainsight redesigned the customer health score | gainsight.com | VB |
| What is SaaS customer health score | payproglobal.com | GL |
| Your customer health score is probably astrology: here's how to test it | hackernoon.com | COM |
| How to score the health of your customer base | arthurventures.com | VB (VC firm) |

- Dominant intent: **informational (definition + how it works)**. Format: definitional guides and glossaries; most stop at "pick metrics, weight them, use colours".
- Gap: only the HackerNoon piece (and Metabase in Q7) addresses whether the score actually predicts churn. None returned here combines a worked calculation, band design, back-testing and a per-band playbook in one article. That is the angle to own.
- Not owned by any page on this site. **Primary keyword.**

### Q2 — how to calculate customer health score
| Title | Domain | Type |
|---|---|---|
| Customer health score | shopify.com | VB |
| Customer health score: Everything you need to know [+Expert insights] | blog.hubspot.com | VB |
| How to Calculate A Customer Health Score: 7 Indicators | process.st | VB |
| Improve customer success with customer health scores | qualtrics.com | VB |
| What Is Customer Health Score? How to Measure It | whatfix.com | VB |
| Customer health scorecard calculations (Best Practice Report) | forrester.com | ANL (paywalled) |
| Customer health score: models, metrics and how to calculate it | planhat.com | VB |
| Creating a customer health score in five steps | go.forrester.com | ANL blog |

- Dominant intent: **informational (how-to / formula)**. Format: step-by-step guides; Shopify's "ceiling" percentage example and Paddle's point-based example recur.
- **Accept** as a secondary (H2 on the worked calculation). Not owned elsewhere.

### Q3/Q22 — customer health score model / customer health scoring model
| Title | Domain | Type |
|---|---|---|
| Customer health score | blog.hubspot.com | VB |
| Customer Health Scoring & Analytics | umbrex.com | CONS |
| Customer health score | shopify.com | VB |
| Customer health score (definition) | searchcrm.techtarget.com | GL |
| What is Customer Health Scoring? | smartsuite.com | GL |
| Customer health scores guide | gainsight.com | VB |
| Customer Health Score: Metrics, Template, and How to Build One | pipeline.zoominfo.com | VB |
| Customer health scoring: A practical guide | freshworks.com | VB |

- Dominant intent: informational (structure of the model). Q3 and Q22 returned nearly the same set, so "model" and "scoring model" serve the same intent as Q2. Snippets add: sub-scores per domain rolled into a composite (Umbrex), 4–6 signals refined against real renewals and churn (Gainsight), segmentation by customer type.
- **Accept** "customer health score model" as one secondary (score design H2). Reject "customer health scoring model" as a separate target (same intent; would duplicate).

### Q4 — customer health metrics SaaS
| Title | Domain | Type |
|---|---|---|
| SaaS metrics | blog.hubspot.com | VB |
| How to measure customer health in SaaS | about.crunchbase.com | VB |
| Customer Success KPIs for SaaS | statsig.com | VB |
| 10 Customer Success Metrics SaaS Businesses Should Track | learn.g2.com | VB |
| Top 5 SaaS customer success health metrics and 5 runner-ups | clientsuccess.com | VB |
| Customer success metrics | appcues.com | VB |
| 7 Customer Success Metrics for SaaS You Need to Track | intercom.com | VB |

- Dominant intent: **informational (listicle of metrics)**. Format: "N metrics to track" listicles that mix health inputs (usage, NPS) with outcome metrics (NRR, churn).
- Useful for the signal-selection H2: the article should separate *inputs* (usage trend, adoption, support, relationship, billing) from *outcomes* (renewal, churn, NRR) that the score is validated against. **Accept** "customer health metrics" as a secondary in that H2.

### Q7 — customer health score formula example weighting
| Title | Domain | Type |
|---|---|---|
| Customer health score | shopify.com | VB |
| Improve customer success with customer health scores | qualtrics.com | VB |
| Customer health score | blog.hubspot.com | VB |
| Customer health score (SaaS Happy Hour) | paddle.com | VB |
| Health score | metabase.com | DOC (metric definition) |
| Health Score Calculation | success4.helpscoutdocs.com | DOC |
| Customer Health Score Guide (PDF) | custify.com | VB |

- Dominant intent: informational (formula + example). Two approaches recur: weighted average of normalised components with weights summing to 1 (Metabase) and additive points (Paddle). Metabase says intuition-set weights should be tested against churn.
- **Accept** "customer health score formula" as a secondary (worked calculation H2 + FAQ). "Example" and "weighting" are body terms inside that section.

### Q8 — customer renewal risk assessment SaaS
| Title | Domain | Type |
|---|---|---|
| SaaS renewal rate: how to measure, analyze, and strengthen it | stripe.com (many locales) | VB |
| The Ultimate SaaS Renewal Guide / SaaS Renewal Scoresheet | goconsensus.com | TPL |
| The SaaS guide to customer renewal rate | paddle.com | VB |
| Renewal Risk | saber.app | GL |
| Risqly reviews | g2.com | VPP (review listing) |
| Top 5 issues customers should consider in SaaS agreement renewals | morganlewis.com | PUB (law firm, buyer side) |

- Dominant intent: **mixed** — renewal-rate measurement (Stripe, Paddle), a glossary on renewal risk (Saber), tool listings, and a buyer-side legal piece. The phrase "renewal risk" is in the article title and the returned pages treat it as a set of signals that feed a score, which matches the article.
- **Accept** "renewal risk" (as "identify renewal risk" / "customer renewal risk") in the title and one H2. **Flag:** /solutions/sales-automation owns "renewal automation" (renewal reminders as a workflow). Do not use "renewal automation" in headings; link to that page where renewal reminders/workflow are mentioned.

### Q11 — leading indicators of churn SaaS warning signs
| Title | Domain | Type |
|---|---|---|
| SaaS churn risk strategies | databox.com | VB |
| Signs a customer is about to leave and how to prevent it | entrepreneur.com | PUB |
| Dear SaaStr: What are some signs of potential churn even if usage is strong? | saastr.com | PUB |
| Customer churn analysis / Churn risk / Reasons for customer churn | userpilot.com | VB |
| Churn signals from billing data | kinde.com | VB |
| Early indicators of SaaS churn | openviewpartners.com | VB (VC firm) |
| Most early-stage SaaS companies miss churn signals | indiehackers.com | COM |
| The churn prediction playbook | dev.to | COM |

- Dominant intent: **informational (list of signals)**. Format: practitioner and vendor blogs; themes: usage *trend* decline, champion loss, budget/leadership change, negative sentiment, billing (failed payments, downgrades). SaaStr's "even if usage is strong" angle supports including relationship signals, not only usage.
- **Accept** "churn warning signs" / "leading indicators of churn" as a secondary for the signal-selection H2 (and Q5's "churn risk indicators" as a body variant). Not owned elsewhere. The industry page covers failed-payment churn; link there rather than re-explaining dunning.

### Q12 — customer success automation
| Title | Domain | Type |
|---|---|---|
| Customer success automation tools | blog.hubspot.com | VB |
| Customer success automation | jotform.com | VPP |
| 5 customer success automations to prioritize | workato.com | VB |
| Customer success automation: a guide | intercom.com | VB |
| Solutions to automate customer success | make.com | VB |
| Customer success operations | zapier.com | TPL |
| How we use automation in Customer Success | posthog.com | DOC (handbook) |
| Customer Success Automation & Efficiency | gainsight.com | VPP |
| Customer Success Automation Platform | custify.com | VPP |
| The Best Customer Success Automation Software [2026] | vitally.io | VB (software list) |

- Dominant intent: **commercial (tools/platforms)**. Format: platform pages, iPaaS templates, software lists.
- **Rejected — cannibalization:** /industries/ai-automation-for-saas owns "customer success automation for saas". The article must not target it; link to the industry page from the playbook section instead.

### Q14 — health score vs churn prediction model
| Title | Domain | Type |
|---|---|---|
| Customer health scores: likelihood to churn (LTC) | paddle.com / learn.profitwell.com | DOC |
| (abstract on GenAI in health scores) | gartner.com | ANL |
| Customer Health Scoring | kumo.ai | VPP |
| From Metrics to Machine Learning: Reinventing Customer Health Models | tsia.com | ANL blog |
| Customer Health Scoring & Analytics | umbrex.com | CONS |
| Customer Health Score: Metrics, Template, and How to Build One | pipeline.zoominfo.com | VB |
| Health score not predicting churn | churnzero.com | VB |

- Dominant intent: informational-comparative. Consistent framing across snippets: rule-based score (explainable, CSM can act) vs statistical churn model (more accurate, less transparent); start rule-based, add prediction when renewal history supports it.
- **Accept** as an H2/FAQ ("health score vs churn prediction"). It is also where AI fits honestly: a model or AI agent can add prediction and explanation once the rule-based score is validated. Consistent with the SaaS industry page's FAQ.

### Q15 — red yellow green customer health score thresholds
| Title | Domain | Type |
|---|---|---|
| Customer Health Scoring | handbook.gitlab.com | DOC |
| Customer Health Assessment and Management (triage) | handbook.gitlab.com | DOC |
| Customer health score | shopify.com | VB |
| Customer health scoring: A practical guide | freshworks.com | VB |
| Account health score overview | crmsupport.freshworks.com | DOC |
| Staircase AI Health Score | support.gainsight.com | DOC |
| Customer Health Scoring & Analytics | umbrex.com | CONS |
| Your customer health score is probably astrology | hackernoon.com | COM |

- Dominant intent: informational (cut-offs). Snippets show cut-offs **disagree** (GitLab/Gainsight 75/50; Freshworks 71/41 in one page and 71/31 in another; Umbrex five bands). That disagreement supports the article's point: set bands from your own outcome data. Verify each cut-off on the primary page before quoting.
- **Accept** "health score bands (red, yellow, green)" as an H2 term. Natural phrasing for the heading: "Set red, yellow and green bands".

### Q16 — validate customer health score against historical churn
| Title | Domain | Type |
|---|---|---|
| Your customer health score is probably astrology: here's how to test it | hackernoon.com | COM |
| Customer health score | shopify.com | VB |
| How the wrong kind of customer health scoring can hurt you | venturebeat.com | PUB |
| Churn analysis system / Churn prediction and management system | uspto.gov | patent |
| Customer Health Score: Metrics, Template, and How to Build One | pipeline.zoominfo.com | VB |
| Customer health signals | tray.ai | VB |

- Dominant intent: informational, thinly served (few dedicated pages; mostly one community article). Key method points in snippets: test **historical snapshots**, not today's score (churned accounts already show zero usage); compare against a baseline; check each input's direction; count flagged-and-churned, lead time and false alarms; log interventions because saved accounts make a correct score look wrong.
- This is the article's strongest differentiator. Phrase is not a natural head term, so use it as an H2 concept ("Test the score against past renewals and churn") rather than a keyword target. No collision.

### Q20 — customer health score playbook actions for red accounts
| Title | Domain | Type |
|---|---|---|
| Playbook teardown: what happens after a red account is flagged | buzzsprout.com (CS RevSpeak podcast) | PUB |
| Customer Health Assessment and Management | handbook.gitlab.com | DOC |
| Health scores don't reduce churn; actions do | clientsuccess.com | VB |
| Customer Health Scoring Playbook (several) | clickup.com | TPL |
| Health scores are theater: the response is the product | dev.to | COM |
| Define churn in your business model before designing a health score | routine.co | VB |
| Customer health score tiers and CSM playbooks | koji.so | TPL |

- Dominant intent: informational / template. Consistent message: a band only matters if it triggers a specific action, one owner and a deadline; GitLab sets weekly updates for red accounts vs monthly for healthy ones (verify on handbook).
- **Accept** "customer success playbook" (per band) as an H2 term. Not owned elsewhere (checked keyword lines). Keep "automation" out of that heading to stay clear of the industry page.

### Other queries — format notes
- **customer churn risk indicators (Q5):** general churn explainers (IBM, Wikipedia), telco churn (Salesforce), Amplitude. Broad, not SaaS-specific; use "churn risk" as a body variant under secondary 5.
- **customer success health score (Q6):** HubSpot guide plus HubSpot's own knowledge-base page on configuring health scores in its customer success workspace. Same intent as Q1; the CS prefix is redundant. Body variant only.
- **customer health score dashboard (Q9):** dashboard templates and BI tools (ThoughtSpot, Metabase, Lovable, Coefficient, Certinia). **Template/tool intent**, and "automated dashboards"/"automated dashboard reporting" are owned by /solutions/reporting-automation and /services/ai-reporting-automation. Reject as a target; one short section on what the account view should show (inputs next to the score, score history, who moved this week), linking to the reporting service.
- **SaaS customer retention metrics (Q10):** NRR/GRR/logo retention explainers and benchmark reports (Stripe, ChartMogul, Chargebee, Paddle). Different topic (outcome metrics, not account scoring). Reject as a target; mention GRR/NRR/logo retention once as the outcomes the score is tested against.
- **at-risk accounts (Q13):** Salesforce, HubSpot AI use case, GitLab handbook, ChurnZero, Dock, Saber. Same intent family as Q11/Q20; use "at-risk accounts" in body and in the playbook H2.
- **product usage health score (Q17):** GitLab handbook methodology, PostHog, Saber, Basedash SQL guide. Useful facts: score at account level, usage trend beats usage level, usage overstates value without relationship/billing signals. Body concept inside signal selection; not a separate target.
- **template/spreadsheet (Q18):** downloadable calculators and a paid Excel template. Template intent; a worked example table in the article satisfies part of it. Reject as target.
- **reddit (Q19):** no forum threads returned; see limits.
- **AI (Q21):** HubSpot AI-in-CS posts, Gainsight AI guide, Relevance AI agent docs (agent returns score + reasoning + next action; churn outcomes must be fed back), Gartner abstract (GenAI in health scores, April 2025; abstract only). Supports the article's AI section framing: AI explains and summarises a validated score; it does not replace validation. "AI agent", "AI reporting", "AI knowledge assistant" phrases are owned by services pages — use as link anchors, not headings.
- **vs NPS (Q23):** CMSWire, Pendo, QuestionPro, Sprig. Consistent view: NPS is one input, not a substitute. FAQ material.
- **what is a good customer health score (Q24):** Shopify, Qualtrics, HubSpot: "no universal benchmark". FAQ material.

## Related questions harvested (PAA-style, from titles/snippets)

| # | Question | Source(s) seen |
|---|---|---|
| 1 | What is a customer health score? | paddle.com; dealhub.io; gainsight.com; techtarget.com |
| 2 | How do you calculate a customer health score? | shopify.com; blog.hubspot.com; process.st; planhat.com |
| 3 | What is the formula for a customer health score? | metabase.com (weighted average); paddle.com (points); shopify.com (ceiling %) |
| 4 | What metrics go into a customer health score? | clientsuccess.com; crunchbase.com; enterpret.com ("inputs beyond product usage") |
| 5 | How many metrics should a health score use? | gainsight.com (4–6); learn.g2.com / pendo.io (3–5) |
| 6 | How should you weight health score inputs? | smartsuite.com; metabase.com; posthog.com handbook |
| 7 | What is a good customer health score? | shopify.com; qualtrics.com ("no universal benchmark") |
| 8 | What score ranges should be red, yellow and green? | handbook.gitlab.com; freshworks.com; umbrex.com |
| 9 | How do you know if your health score actually predicts churn? | hackernoon.com; venturebeat.com; metabase.com; tray.ai |
| 10 | Why is my health score not predicting churn? | churnzero.com ("health score not predicting churn"); tsia.com |
| 11 | What is the difference between a health score and a churn prediction model? | umbrex.com; pipeline.zoominfo.com; kumo.ai; paddle.com LTC docs |
| 12 | Is NPS the same as a customer health score? | cmswire.com; questionpro.com; sprig.com |
| 13 | What are the early warning signs of churn in SaaS? | openviewpartners.com; saastr.com; userpilot.com; databox.com |
| 14 | Can an account churn even if usage is strong? | saastr.com ("Dear SaaStr") |
| 15 | How do you identify at-risk accounts before renewal? | handbook.gitlab.com risk-renewal; dock.us; churnzero.com; g2.com discussion |
| 16 | What should a CSM do when an account turns red? | clientsuccess.com; handbook.gitlab.com triage; buzzsprout.com podcast |
| 17 | Should health scores differ by customer segment? | gainsight.com; freshworks.com; pendo.io |
| 18 | Should you build a customer health score at all, or start with alerts? | /industries/ai-automation-for-saas FAQ (own site); hackernoon.com; dev.to "health scores are theater" |
| 19 | Can AI calculate customer health scores? | blog.hubspot.com AI-in-CS; gainsight.com AI guide; relevanceai.com docs |
| 20 | What should a customer health dashboard show? | metabase.com; gainsight.com; thoughtspot.com |

## Keyword clusters

### A. This article (informational + commercial investigation, framework-level)
- SaaS customer health score (primary)
- how to calculate customer health score / customer health score formula
- customer health score model (score design)
- customer health metrics (inputs vs outcomes)
- churn warning signs / leading indicators of churn / churn risk indicators
- renewal risk / at-risk accounts
- red, yellow and green bands
- health score vs churn prediction
- customer success playbook (per band)
- supporting: validation against historical churn, back-testing, usage trend, champion change, NPS as one input, GRR/NRR/logo retention as outcomes, score history, segmentation

### B. Commercial / tool / template intent — do not target with the blog
- customer health score dashboard (templates, BI tools)
- customer health score template / spreadsheet
- customer success software / customer success automation software lists
- churn prediction software / AI churn prediction tools

### C. Owned by other pages on this site — do not target
- ai automation for saas, ai automation for saas companies, saas automation, ai for saas companies, saas operations automation, saas revenue operations automation, **customer success automation for saas** — /industries/ai-automation-for-saas (also holds the FAQ "Should we build a customer health score?" and the "Health scores later, if at all" passage)
- **renewal automation**, closed won handoff automation, sales pipeline automation — /solutions/sales-automation
- AI reporting automation, automated KPI reporting, **automated dashboard reporting**, KPI report automation, AI-generated report summaries — /services/ai-reporting-automation
- reporting automation, **automated dashboards**, automated reporting — /solutions/reporting-automation
- how to automate business reporting, scheduled report delivery, ai report summaries — /blog/how-to-automate-business-reporting
- ai agent development services, human in the loop ai agent, ai agent guardrails — /services/ai-agent-development
- ai knowledge assistant, internal ai knowledge base, slack ai assistant — /services/ai-knowledge-assistants
- customer onboarding automation / workflow — /blog/customer-onboarding-automation
- crm erp integration / sync — /blog/crm-erp-integration
- ai automation monitoring, automation failure alerts — /blog/ai-automation-monitoring

No page on the site (outside noindexed `/for-*` children, not checked) has "health score", "churn", "retention" or "customer success" as a keyword target other than the SaaS industry page's "customer success automation for saas".

### D. Adjacent topics — mention and link, do not target
- SaaS retention metrics (NRR, GRR, logo retention), renewal rate, failed-payment (involuntary) churn, NPS/CSAT, churn prediction machine learning

## Recommendation

**Primary keyword:** `SaaS customer health score` — **keep.**
- Matches slug and title; returned pages are informational definitions and how-to guides (Q1); no page on the site targets it. Returned guides mostly stop at "pick metrics and weight them"; few test the score against past outcomes or tie bands to actions, which is the article's angle. Volume and difficulty: unverified. Note: the unqualified "customer health score" returns the same guide set (Q2, Q6, Q24) and people may type it more often than the SaaS-qualified form (unverified). Use "customer health score" freely in body and H2s; keep "SaaS customer health score" in title, H1, meta title and first paragraph.

**Consistency with /industries/ai-automation-for-saas (must not compete):** the industry page says "Should we build a customer health score? Not first… start with a few checkable usage facts and alerts that go to a named person… once trusted, a score can be added, with its inputs shown next to it." The article must agree: frame the score as the step **after** trusted signals and alerts, show inputs beside the score, and link to the industry page (anchor around SaaS automation / CS workflows, not "customer success automation for saas") from the intro or the "before you build a score" section. Do not reuse that FAQ question verbatim as an article FAQ; a differently scoped FAQ ("When is a company ready for a health score?") is acceptable if it links back.

**Secondary terms (8), with placement:**

| # | Term | Placement | Why |
|---|---|---|---|
| 1 | how to calculate customer health score | H2 (worked calculation) + FAQ | Clear how-to intent (Q2); not owned. The worked example table is the answer. |
| 2 | customer health score formula | Body in the calculation H2 + FAQ ("Is there a standard formula?" — no; weighted average vs points) | Formula intent (Q7); sources show two methods, which the article can compare. |
| 3 | customer health score model | H2 (design the score: normalise, weight, sub-scores, segment) | Same intent family as Q2/Q3; covers "scoring model" without a second target. |
| 4 | customer health metrics | H2 (choose signals: inputs vs outcomes) | Listicle SERP (Q4) mixes inputs and outcomes; separating them adds value. |
| 5 | churn warning signs (leading indicators of churn) | H3 under signals or body list + FAQ ("Can an account churn with strong usage?") | Informational (Q11); SaaStr/OpenView angle supports relationship and billing signals. Use "churn risk indicators" as a body variant. |
| 6 | renewal risk (identify renewal risk / at-risk accounts) | Title + one H2 (bands and renewal window) + body | In the title; Q8/Q13 treat it as signals feeding a score. **Flag:** do not write "renewal automation" (owned by /solutions/sales-automation); link there for renewal reminders. |
| 7 | health score vs churn prediction | H2 or FAQ + the AI section | Comparative intent (Q14); the honest place to introduce AI/ML and AI agents after validation. |
| 8 | red, yellow and green bands (customer health score bands) | H2 (set bands from outcome data) + FAQ ("What is a good customer health score?") | Cut-offs disagree across sources (Q15, Q24), so "set them from your data" is a real answer. |

Supporting phrases to use naturally (not targets): test against past renewals and churn, score history / weekly snapshots, usage trend vs usage level, champion change, customer success playbook, recovery plan, owner and deadline, NPS as an input, GRR/NRR/logo retention, segment-specific scores, at-risk accounts, account review.

**Rejected candidates:**

| Candidate | Reason |
|---|---|
| customer success automation | **Cannibalization** with "customer success automation for saas" (/industries/ai-automation-for-saas) + commercial platform/template SERP (Q12). Link to the industry page instead. |
| customer health score dashboard | Template/BI-tool SERP (Q9); **collides** with "automated dashboards" (/solutions/reporting-automation) and "automated dashboard reporting" (/services/ai-reporting-automation). One short section, linking to the reporting service. |
| SaaS customer retention metrics | Different topic (outcome metrics NRR/GRR/logo, Q10); would dilute the article. Mention as validation outcomes only. |
| customer success health score | Same intent and result set as the primary (Q6); "customer success" prefix redundant. Body variant. |
| customer health scoring model | Same intent and results as "customer health score model" (Q3 vs Q22). Use one. |
| customer churn risk indicators (as a target) | Broad, cross-industry SERP (IBM, Wikipedia, telco; Q5). Folded into secondary 5 as a body variant. |
| customer renewal risk (as an exact-match separate target) | Covered by secondary 6 ("renewal risk" in title); "customer renewal risk assessment" returns renewal-rate and legal pages (Q8), mixed intent. |
| customer health score template / spreadsheet / example | Template/download intent (Q18). A worked example table in the article covers "example". |
| product usage health score | Narrower sub-topic (Q17); a body concept in signal selection. |
| health score weighting | Too narrow; body term inside the calculation H2. |
| churn prediction model / AI churn prediction | Academic/ML and vendor-tool SERP (Q14, Q21); covered by secondary 7 without targeting tools. |
| AI agents for customer success / AI reporting / AI knowledge assistant | **Cannibalization** with /services/ai-agent-development, /services/ai-reporting-automation, /services/ai-knowledge-assistants. Use as link anchors in the supporting-tools section, never as headings. |
| renewal automation | **Cannibalization** (/solutions/sales-automation). |
| customer health score vs NPS | Real question but narrow; FAQ only. |

**Internal linking implication:** link to /industries/ai-automation-for-saas (intro and "before you build a score", consistent with its FAQ), /services/ai-reporting-automation (account view / scheduled health summaries), /services/ai-agent-development (agent drafting account summaries or next-step suggestions, human approval), /services/ai-knowledge-assistants (CSM asking about an account's contract, tickets and notes), /solutions/sales-automation (renewal reminders and handoff), and /blog/how-to-automate-business-reporting (where the score's data pipeline is discussed). Optional: /blog/customer-onboarding-automation (onboarding milestones as an early health input) and /blog/ai-automation-monitoring (alerts that fail silently). None of those pages' owned phrases should appear in this article's title, H1 or H2s.

## Sources (query result pages cited above)
- https://paddle.com/resources/customer-health-score
- https://dealhub.io/glossary/customer-health-score/
- https://learn.profitwell.com/resources/customer-health-score
- https://www.shopify.com/blog/customer-health-score
- https://blog.hubspot.com/service/customer-health-score
- https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace
- https://www.process.st/customer-health-score/
- https://www.qualtrics.com/experience-management/customer/customer-health-scores/
- https://www.planhat.com/editorial/what-is-a-customer-health-score-how-do-you-calculate-it
- https://go.forrester.com/blogs/creating-a-customer-health-score-in-five-steps/
- https://www.gainsight.com/guides/customer-health-scores/
- https://www.gainsight.com/blog/how-gainsight-redesigned-the-customer-health-score/
- https://umbrex.com/resources/customer-retention-playbook/customer-health-scoring-analytics/
- https://www.smartsuite.com/faqs/what-is-customer-health-scoring
- https://pipeline.zoominfo.com/sales/customer-health-score
- https://freshworks.com/explore-cx/customer-health-scoring-a-practical-guide
- https://crmsupport.freshworks.com/support/solutions/articles/50000008686-account-health-score-overview
- https://www.metabase.com/metrics/health-score
- https://www.metabase.com/dashboards/customer-health
- https://about.crunchbase.com/blog/how-to-measure-customer-health-in-saas
- https://clientsuccess.com/blog/top-5-saas-customer-success-health-metrics-and-5-runner-ups/
- https://learn.g2.com/customer-success-metrics
- https://hackernoon.com/your-customer-health-score-is-probably-astrology-heres-how-to-test-it
- https://venturebeat.com/ai/how-the-wrong-kind-of-customer-health-scoring-can-hurt-you
- https://tray.ai/automate/customer-health-signals/
- https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/
- https://handbook.gitlab.com/handbook/customer-success/csm/health-score-triage
- https://handbook.gitlab.com/handbook/customer-success/csm/csm-manager/risk-renewal/
- https://handbook.gitlab.com/handbook/customer-success/product-usage-data/use-case-adoption/
- https://posthog.com/handbook/customer-success/health-tracking
- https://posthog.com/handbook/customer-success/how-we-use-automation
- https://stripe.com/resources/more/saas-renewal-rate
- https://www.paddle.com/resources/the-saas-guide-to-customer-renewal-rate
- https://www.saber.app/glossary/renewal-risk
- https://chartmogul.com/saas-retention-report/
- https://www.paddle.com/blog/10-essential-saas-customer-retention-metrics
- https://openviewpartners.com/blog/early-indicators-of-saas-churn/
- https://www.saastr.com/dear-saastr-what-are-some-signs-of-potential-churn-even-if-usage-is-strong
- https://userpilot.com/blog/churn-risk/
- https://kinde.com/learn/billing/churn/churn-signals-from-billing-data/
- https://www.ibm.com/think/topics/customer-churn
- https://www.dock.us/library/at-risk-customers
- https://churnzero.com/blog/guide-to-proactive-at-risk-customer-strategy/
- https://churnzero.com/blog/health-score-not-predicting-churn/
- https://www.paddle.com/help/profitwell-metrics/analyse/engagement/metrics-customer-health-scores-likelihood-to-churn-ltc
- https://www.tsia.com/blog/metrics-to-machine-learning-reinventing-customer-health-models
- https://www.gartner.com/en/documents/6388643
- https://www.clientsuccess.com/resources/blog-health-scores-dont-reduce-churn-actions-do
- https://www.buzzsprout.com/2398506/episodes/18031282-playbook-teardown-what-happens-after-a-red-account-is-flagged
- https://blog.hubspot.com/service/customer-success-automation-tools
- https://www.workato.com/the-connector/customer-success-automation
- https://blog.hubspot.com/service/ai-customer-success-management
- https://www.gainsight.com/essential-guide/how-to-leverage-ai-as-a-cs-leader/
- https://relevanceai.com/docs/guides/customer-success/account-health.md
- https://www.cmswire.com/customer-experience/customer-health-scores-are-the-new-cx-metrics-that-matter
- https://docs.sprig.com/docs/study-best-practices/measuring-cx/should-you-be-tracking-nps
- https://www.customersuccesscollective.com/customer-health-score-calculator-template-framework/
- https://coefficient.io/customer-health-score
