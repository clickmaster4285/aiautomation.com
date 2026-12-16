# 02 — Competitor research: SaaS Customer Health Score

Planned article: "SaaS Customer Health Score: How to Measure Account Health and Identify Renewal Risk"
Angle: the full operating framework. Signal selection, score design, validation against past renewals and churn (back-testing, false positives and negatives, segment checks, data sufficiency), interpretation (bands, sudden deterioration, missing data, showing reasons), intervention playbooks and measurement. It separates five things: descriptive health monitoring, rules-based scoring, predictive churn modelling, renewal forecasting and intervention workflows.
Audience: SaaS founders, CSMs, RevOps, account managers.
Research date: 2026-12-16. Method: WebSearch (standard mode) for seven queries, plus WebFetch of 12 pages. The fetch tool extracted and summarised each page and reported its headings.

Caveats on method:
- **The search tool is not Google.** Result order in section B is not ranking data. It shows which page types come back for each query, not where they sit in Google.
- Word counts are approximate. They are the fetch tool's estimates.
- Heading levels are as the fetch tool reported them. Where it flagged them as inferred (ColdAI, the Deelo FAQs), that is noted.
- Statistics are recorded verbatim with the source each page names. They are **awareness only, do not reuse**. Any number we use must be verified on its primary source, per the research standard.
- **Fetch failure:** the GitLab Handbook page "Customer Health Scoring" (https://handbook.gitlab.com/handbook/customer-success/customer-health-scoring/) returned only navigation menus at all three offsets (0, 100000, 200000). No article body was extracted, so it is not analysed. It was not a permission denial. GitLab's "Account Risk & Renewal Management" handbook page also came up in search but was not fetched.
- All other pages loaded.

---

## A. Pages assigned in the brief

### 1. Rox: Customer Health Score Model: How to Build, Weight, and Validate One
- **URL:** https://www.rox.com/articles/customer-health-score-model
- **Publisher type:** Vendor blog (Rox, revenue agent software). Callia Peterson. Byline Dec 10, 2026; metadata Dec 15, 2026.
- **Intent:** Informational plus commercial. Audience: CS, RevOps.
- **Approx. words:** About 1,300.
- **Outline (verbatim):**
  - H1: Customer Health Score Model: How to Build, Weight, and Validate One
  - H2s: What is a customer health score? / How do you define churn and the prediction window? / Which signals belong in the model? (H3: Which signals lead and which lag?) / How do you weight the signals? / How do decay and recency work? / How do you set bands and plays? / How do you validate the model? / How does the Rox revenue agent feed the health score? / What mistakes should teams avoid? / Next steps / Frequently asked questions
  - FAQ H3s: What is a customer health score? / What should go into a health score? / How do you weight a health score? / How do you know if a health score works? / Can AI calculate a customer health score?
- **Scoring method:** Weighted families. Starting ranges are credited to BoostIdeal. Lagging signals act as overrides, not weights. Illustrative bands: Green 75–100, Yellow 50–74, Red below 50, plus an Override band. The page says the thresholds are illustrative.
- **Signals:** Five families: usage and adoption depth, breadth, support, relationship, commercial. Examples include core workflows completed, active vs licensed seats, ticket severity and repeats, champion status, days to renewal, late payments, downgrade requests.
- **Examples/tables:** 4 tables (terminology, signal families, leading vs lagging, band layout).
- **Validation:** Back-test ("Take a year of accounts", "Recompute the score" as it stood at the warning window). Counts both errors, missed churn and false alarms ("Count both errors"). Recalibrate one change at a time. "Recheck quarterly" and after pricing, product or segment changes. Data sufficiency: "Report small samples as small"; twelve churned accounts is "a hypothesis". Enterprise and self-serve modelled separately, with no segment validation method.
- **Distinctions:** Separates health score, churn risk score and fit score. Renewal forecasting is only linked to another article.
- **Missing data:** Covered as a hazard: "A missing value contributes zero". Advises fixing coverage before giving a signal weight.
- **Reasons shown:** Principle only (a CSM should be able to say why an account is yellow).
- **Sudden change:** Decay and recency windows (30 vs prior 30 days); override triggers for champion departure, escalation, downgrade request.
- **Playbooks/owners:** Yes, by band: Green = account owner; Yellow = CSM; Red = CSM plus sales leader; Override = account owner.
- **AI role/limits:** The agent supplies and refreshes signals and drafts follow-ups, but "does not compute the health score". CS and RevOps own the model. Outputs need human review.
- **Statistics (verbatim; awareness only, do not reuse):** "60 to 90 days a practical target" for annual enterprise contracts and "two to four weeks" for monthly self-serve (GainTrace); "40 percent of churned accounts and 3 percent of retained ones" (GainTrace, given as illustration); weight ranges behaviour 50–60%, relationship 15–25%, support 10–20%, commercial 5–10% (BoostIdeal).
- **Vendor claims as research:** Uses secondary vendor blogs (GainTrace, BoostIdeal, Quivly) as authorities.
- **Weaknesses:** Short. Strong on concepts but thin on how to read a back-test (no confusion table, no precision or capacity framing). No renewal forecast, no measurement of intervention effect.
- **Note:** **Closest in structure to our angle**: prediction window, leading vs lagging, decay, validation, AI limits. It was published this week.

### 2. New Theory: Customer Health Score: A Model You Can Build in a Day
- **URL:** https://newtheory.marketing/blog/customer-health-score
- **Publisher type:** Agency blog (GTM engineering services). Jeff Fermin, founder. Updated Nov 28, 2026.
- **Intent:** Informational, hands-on (HubSpot and warehouse build). Audience: founders, RevOps.
- **Approx. words:** About 4,000–4,500.
- **Outline (verbatim):**
  - H1: Customer Health Score: A Model You Can Build in a Day
  - H2s: What is a customer health score for? / Should you score companies or contacts? / Which signals belong in a customer health score? (H3s: Usage signals / Support signals / Billing signals / Relationship signals) / How do you score each signal? / How do you pick the weights? (H3s: Shift the weights by motion / Then test the weights against churn / Add hard overrides) / How do you set red, yellow and green thresholds? / Where should the score live: CRM or warehouse? (H3s: Properties on the company record / Computing it in HubSpot / Computing it in a warehouse) / How do churn-risk workflows fire tasks? (H3s: The red account workflow / Keep alerts from turning into noise) / How do you validate the score against accounts that already churned? (H3s: Pick the test set / Score each account as it looked 90 days before renewal / Compare churn by color / Study the misses) / How do you use the health score at renewals? / Can the health score find expansion too? / Worked example: a product-led product / Worked example: a sales-led product / How do customer health scores break? (H3s: The score measures activity, not value / Everything is green / Data gaps look like risk / Nobody owns the red accounts / The weights never change / Onboarding accounts look unhealthy) / Build it in a day: the checklist / What should you do this week? / Frequently asked questions
  - FAQ H3s (level inferred): What is a good customer health score? / What metrics go into a customer health score? / How do I weight a customer health score? / Should a customer health score live in the CRM or a data warehouse? / How often should a customer health score update? / Does HubSpot have a customer health score tool? / How do I know if my health score works?
- **Scoring method:** 0–100 from four sub-scores. Default weights usage 40 / relationship 25 / billing 20 / support 15, with product-led (55/10/25/10) and sales-led (30/40/15/15) variants. Bands Green 70–100, Yellow 40–69, Red 0–39. Hard overrides force red (past due, champion left with no replacement, cancellation request, executive complaint) or at least yellow. Per-signal point rules are given.
- **Signals:** Active users vs paid seats (28 days), key actions, usage trend; urgent and aged tickets; failed or past-due payment, downgrade; champion active, last executive meeting, NPS category.
- **Examples/tables:** 11 tables, 2 charts, 3 code blocks (property schema, HubSpot formula, SQL), two worked examples, a "money math" callout.
- **Validation:** Back-test at "90 days before renewal"; compare churn by colour; "Study the misses" (churned greens). Recalibrate: "Move weights in steps of 5 and re-run the test each time"; "Re-run the back-test every quarter"; version the model (`health_model_version`). Data sufficiency: "Once you have a year of data" only. False positives and negatives are implied, not named. No segment-level validation.
- **Distinctions:** Health score vs churn prediction explicit ("It's also not the same as a full churn prediction model"; ML "estimate[s] a probability", rules "you can explain"). Renewal forecast consumes the score ("Feed the status into your renewal forecast").
- **Missing data:** Yes, the best practical treatment: a `usage_data_missing` flag routed to a data check rather than a churn task; onboarding accounts excluded for 30–60 days or scored on milestones.
- **Reasons shown:** Yes. Override reason property, separate sub-score fields, reasons in task bodies.
- **Sudden change:** Yes. A usage drop of 30%+ vs the prior 28 days; "Fire on change, not on state"; 3-day delay against flicker, overrides skip it.
- **Playbooks/owners:** Yes, the most specific: red task to the owner due in 2 business days, plus manager if renewal is within 90 days; branches by reason (champion, billing, usage); renewal timeline 120/90/60/30 days with named roles (owner, CS lead, founder, finance). Expansion tasks kept separate.
- **AI role/limits:** No AI in the method. Recommends rules for "most companies under a few thousand accounts".
- **Statistics (verbatim; awareness only, do not reuse):** "create up to 50 health scores" (HubSpot product page); "40 calculated properties on Smart CRM Professional and 200 on Enterprise, as of November 2026" (HubSpot catalog). Back-test numbers (310 renewals, 38 churned, green 4%, yellow 15%, red 42%, "about 79%", "more than ten times") are labelled "made-up numbers for illustration".
- **Weaknesses:** HubSpot-centric. No confusion-matrix vocabulary, no precision vs team capacity, no measurement of whether interventions work (no holdout). Agency CTAs and discount banner.
- **Note:** **Closest competitor overall on depth and operations.**

### 3. Deelo: How to Build a Customer Health Score Dashboard for Your SaaS
- **URL:** https://www.deelo.ai/blog/customer-health-score-dashboard-saas
- **Publisher type:** Vendor blog (Deelo CRM/analytics). Davaughn White, founder. May 8, 2026.
- **Intent:** Informational plus commercial. Audience: SaaS CS leaders.
- **Approx. words:** About 3,500.
- **Outline (verbatim; H2s as reported):** H1: How to Build a Customer Health Score Dashboard for Your SaaS / What a customer health score should answer / The 5 signals that actually predict churn in SaaS / Signal 1: Product engagement frequency / Signal 2: Feature breadth (depth of adoption) / Signal 3: Support ticket volume and sentiment / Signal 4: NPS or CSAT (the relationship signal) / Signal 5: Payment status and billing health / How to weight the signals / Color bands: red, yellow, green / How to surface the score: dashboard layout / View 1: Account list, sorted by risk / View 2: Account drill-down / View 3: Cohort and trend / Where to build it: CRM vs custom dashboard vs Looker/Metabase / The playbook: what to do when a score changes / Common mistakes that kill health score programs / How Deelo's analytics surface health scores (H3: Build your customer health score in Deelo) / Implementation checklist / Customer health score dashboard FAQ. FAQ questions are plain text (level not kept): How often should the health score refresh? / Should the same score apply to trial users and paying customers? / How do I weight the signals if I have less than 90 days of data? / What if a customer has a high score but still churns? / Do I need a data warehouse to build a health score dashboard? / How do I get product engagement data into the dashboard if I do not have a product analytics tool?
- **Scoring method:** Weighted 0–100: engagement 30, breadth 20, support 20, NPS/CSAT 15, billing 15. Bands Red 0–49, Yellow 50–74, Green 75–100. Billing and escalation overrides. Sub-score mechanics given (e.g. NPS loses 30 points if older than 90 days).
- **Examples/tables:** 2 tables; about 6 inline examples.
- **Validation:** Back-test churned accounts from the last 90 days at 60 days before churn. False negatives are "model bug reports"; no false positives. Cohort view by plan tier, industry and CSM. Quarterly reweighting; logistic regression after "6 months of data and 50+ churn events"; warns against regression on three months (overfit). A score that "never moves" for 60 days means the model is broken.
- **Distinctions:** None formal. Called a "triage tool".
- **Missing data:** Not covered (stale NPS penalty only).
- **Reasons shown:** Yes. Drill-down by signal, timeline with annotations, "primary risk signal" column.
- **Sudden change:** Eight-week slope, week-over-week change, immediate overrides.
- **Playbooks/owners:** Yes. Red: CSM, 48-hour SLA, AE pinged, save call within 5 business days; red 14+ days escalates to the VP of CS. Yellow: automated email then CSM monthly scrub. Green: AE expansion play.
- **AI role/limits:** Only AI sentiment tags from the helpdesk as input; no limits discussed.
- **Statistics (verbatim; awareness only, do not reuse):** "churn drop 15-30% within two quarters"; "roughly 85% of the predictive power"; "Disengagement precedes cancellation by 30-60 days"; "Looker $50-100K/yr" (all no source).
- **Vendor claims as research:** Yes. Unsourced effect sizes presented as fact.

### 4. Deelo: Customer Health Scores for SaaS: How to Predict and Prevent Churn
- **URL:** https://www.deelo.ai/blog/customer-health-score-saas-predict-prevent-churn
- **Publisher type:** Vendor blog (Deelo). Davaughn White. May 8, 2026.
- **Intent:** Informational plus commercial.
- **Approx. words:** About 3,000.
- **Outline (verbatim):** H1: Customer Health Scores for SaaS: How to Predict and Prevent Churn / H2s: Predict vs detect — the difference that matters / The 5 signals that predict SaaS churn 60+ days early / 1. Engagement decline (not engagement level) / 2. Support ticket sentiment and volume shape / 3. Feature breadth contraction / 4. Executive sponsor turnover / 5. Billing health (late payments and downgrade signals) / Building a churn risk model without an ML team / Starter weights for B2B SaaS / The intervention playbook (H3s: Red (0-40 score): CSM rescue mode / Yellow (41-70 score): success-plan check-in / Green (71-100 score): monitoring, not silence) / Measuring what works (so you can tune the playbook) / Common churn-score failures (H3s: Over-weighting NPS / Under-weighting product engagement / Ignoring billing health / Building the score in retrospect rather than rolling forward / Confusing red with churned) / How Deelo automates this (two promotional H3s) / Customer health score and churn prediction FAQ
- **Scoring method:** Linear weighted average, 0–100. Starter weights 30/20/20/15/15; separate SMB (40/20/15/10/15) and enterprise (20/15/15/30/20) sets. Bands Red 0–40, Yellow 41–70, Green 71–100. Daily overnight refresh.
- **Signals:** Engagement trend vs 8-week median, ticket shape and sentiment, breadth contraction, sponsor turnover, billing and seat trend.
- **Examples/tables:** 1 table; about 3 examples.
- **Validation:** Back-test last quarter's churned accounts at 30/60/90 days. "Calibrate quarterly." "First reliable predictions appear after 60-90 days of data accumulation." Recall-style only; no false positives. Measures the playbook: cohort recovery rate and A/B intervention tests.
- **Distinctions:** "Predict vs detect" (trend vs snapshot). Does not separate health score from churn model or renewal forecast. Calls it a "risk score" where lower means riskier, which is inconsistent.
- **Missing data:** Not covered.
- **Reasons shown:** Partial ("name the behavior" in outreach).
- **Sudden change:** Central: >15% engagement drop sustained two weeks; 30% breadth contraction; sudden ticket silence; 10+ point drop vs 30-day average; "60-day slope … more predictive than the score itself".
- **Playbooks/owners:** Yes, day-based (48 h, day 7, 14, 30, 60–90 graceful exit). RevOps owns the model; CS owns the playbook; founder-led under $1M ARR.
- **AI role/limits:** "The math is not machine learning"; LLM ticket sentiment optional; ML lift "rarely justifies the build cost for teams under $50M ARR".
- **Statistics (verbatim; awareness only, do not reuse; none sourced):** "catches 70%+ of churn 60+ days out"; "a well-calibrated weighted-average model typically catches 60-75% of churn at the 60-day mark in B2B SaaS"; "ML models can push that into the 75-85% range"; recovery rates "in the 25-45% range"; "roughly one in three near-cancellations gets saved"; "a 90-120 day head start".
- **Vendor claims as research:** Yes, heavily. Benchmark-style detection rates with no source.
- **Note:** The only page besides ColdAI that proposes measuring interventions (A/B on red accounts).

### 5. Chargebee: How to Predict Customer Churn: Signals & Fixes
- **URL:** https://www.chargebee.com/blog/how-to-predict-customer-churn/
- **Publisher type:** Vendor blog (billing software). Chargebee Team. Updated October 2, 2026.
- **Intent:** Informational plus commercial; churn prediction rather than health scoring. Audience: subscription businesses, B2B and B2C.
- **Approx. words:** About 2,300.
- **Outline (verbatim):** H1: How to Predict Customer Churn: Signals & Fixes / H2: How Do You Predict Customer Churn? (H3s: The four-step predict-then-act workflow / Why billing and payment data is the earliest signal) / H2: What Data Do You Need to Predict Churn? (H3s: Billing and payment signals / Product and behavioral signals / Leading vs lagging indicators and health scores) / H2: What Is the Difference Between Voluntary and Involuntary Churn? (H3s: Voluntary churn signals and interventions / Involuntary (payment-failure) churn signals and interventions) / H2: What Is the Best Model for Churn Prediction? (H3s: Named model types / How to choose a model for your data and team) / H2: Can AI Predict Churn? (H3s: How machine-learning churn scoring works / Generic pooled models vs models trained on your own data) / H2: What Is a Good Customer Churn Rate? (H3s: How to read a 20% churn rate / Benchmarks by segment (B2B SaaS vs B2C subscription)) / H2: What Do You Do After You Predict Churn? (H3s: Intervention playbooks by signal / Closing the loop from score to save) / H2: How Do You Reduce Involuntary (Payment-Failure) Churn? (H3s: Smart retries, account updater, and dunning / Measuring recovered revenue) / H2: How to Turn Churn Prediction Into Retained Revenue With Chargebee (three product H3s) / H2: Frequently Asked Questions / H2: Conclusion
- **Scoring method:** None for health scores. Product output only: AI Churn Scores 1–99 from "48 attributes" (vendor description).
- **Signals:** Billing (failed charges, expiring cards, downgrades, pauses), product usage, cancel intent, price-increase reaction.
- **Examples/tables:** 3 tables; 3 customer stories.
- **Validation:** None. Data sufficiency only as "Add complexity only when more data and a clear accuracy need justify it".
- **Distinctions:** Voluntary vs involuntary churn (unique in the set). Health score vs prediction blurred. Survival models mentioned for renewal timing.
- **Missing data / sudden change:** Not covered.
- **Reasons shown:** Partial (interpretable models when drivers must be explained).
- **Playbooks/owners:** By signal (offers, pauses, dunning); no owners.
- **AI role/limits:** "The trust question is whose data the model learned from"; pooled vs own-data models.
- **Statistics (verbatim; awareness only, do not reuse):** "53% of recurring-revenue businesses name customer retention as a top concern" (Chargebee State of Recurring Revenue report); "22% of consumers cancel some subscriptions and 14% downgrade" and "82% of consumers are more likely to subscribe when they know cancellation is easy" (Chargebee Global Consumer Insights); "median annual churn for SaaS at about 3.2%, of which roughly 1% is involuntary" (Recurly); "the median SaaS company with net revenue retention of 100% or more grew about 48% year over year" (ChartMogul); Bark, Jane, TouchNote save-rate figures (Chargebee customer stories).
- **Vendor claims as research:** Own reports and customer stories carry most figures.
- **Weaknesses:** B2C-leaning and billing-led. No CSM workflow, no validation.

### 6. SaaSDash: Constructing a Customer Health Score Model From Raw Signals
- **URL:** https://saasdash.ai/blog/customer-health-score-model-construction
- **Publisher type:** Vendor blog (SaaS growth analytics). "SaaS Science Team". June 14, 2026.
- **Intent:** Informational, analytical. Audience: CS ops, RevOps.
- **Approx. words:** About 2,000–2,500 (FAQ repeated).
- **Outline (verbatim):** H1: Constructing a Customer Health Score Model From Raw Signals / H2s: Key Takeaways / Constructing a Customer Health Score Model From Raw Signals / Why Most Health Scores Fail Before They Launch / Step 1: Define the Prediction Target Before Selecting Signals / Step 2: Select Signals From the Four Categories / Step 3: Run the Correlation Analysis / Step 4: Build the Composite Score With Empirical Weights / Step 5: Calibrate Red/Amber/Green Thresholds to Intervention Lead Time / Step 6: Disaggregate Scores for Intervention Design / Step 7: Build Model Decay Detection Into the Operating Cadence / Frequently Asked Questions (H3s: What signals should go into a customer health score? / How do you weight health score signals? / How often should a health score model be retrained? / What is the right threshold for a red health score? / Should every CSM see the same health score? / How do you handle accounts with insufficient data for a health score? / Can health scores be gamed by CSMs?) / Conclusion / Frequently Asked Questions (repeat) / Related Posts
- **Scoring method:** Correlation-derived weights normalised to 1.0; signals rescaled 0–100. Inclusion cut-offs (r > 0.3 strong; < 0.15 exclude). Outcome coded 1 = renewed at or above ARR, 0 = churned or contracted, read at 90 days pre-renewal. Red set where intervention has historically changed outcomes, not round numbers.
- **Signals:** 19 across usage, relationship, support, financial (including discount level at last renewal, CSM sentiment).
- **Examples/tables:** No tables; about 5 hypothetical examples.
- **Validation:** Cohort of renewal decisions over "the past 12–24 months", minimum about 100 accounts. Precision and recall per tier; retrain if "precision drops more than 10 percentage points". Annual retraining at minimum. Data sufficiency: under 30 days of history excluded.
- **Distinctions:** Frames the score as renewal-risk ("Most health scores implicitly predict renewal probability"); separates renewal risk from expansion readiness. No revenue forecast.
- **Missing data:** Yes: excluded and "flagged with an 'insufficient data' status"; separate onboarding track for 60–90 days.
- **Reasons shown:** Yes, disaggregated dimension scores choose the intervention.
- **Sudden change:** Not covered (model drift quarterly only).
- **Playbooks/owners:** By driver (usage, relationship, support, commercial). No owners.
- **AI role/limits:** No AI.
- **Statistics (verbatim; awareness only, do not reuse):** "25–35% higher model accuracy" and "fewer than 40% of CS organizations have ever run a formal correlation analysis" (attributed to Gainsight's CS Index research); "SaaS companies with the highest NRR consistently run quarterly model audits" (attributed to ChartMogul benchmarking). These attributions need checking; they read like vendor claims.
- **Note:** Unique "gaming" FAQ (CSMs scheduling QBRs to lift scores).

### 7. ColdAI: How to build a customer health score that predicts churn and prompts action
- **URL:** https://coldai.org/capabilities/growth-marketing-sales/customer-health-score/
- **Publisher type:** Services firm capability page (ColdAI LLC). No author. "Reviewed 10 October 2026".
- **Intent:** Informational plus commercial (consulting). Audience: revenue leaders.
- **Approx. words:** About 1,300.
- **Outline (verbatim; levels inferred):** H1: How to build a customer health score that predicts churn and prompts action / H2: Choose the outcome the score predicts / H2: Candidate signals worth testing for churn risk / H2: Building and validating a rules-based score (H3s: Freeze a snapshot before each past renewal / Pick a handful of signals and set weights / Set thresholds for risk tiers / Backtest against actual outcomes / Review the misses with the people who knew the accounts / Version and document the score) / H2: Rules-based score or predictive churn model / H2: Modeling traps that make churn models look better than they are (H3s: Label leakage / Accuracy that hides failure / Survivorship in the training set / Drift after product or pricing changes) / H2: Explaining a score so account managers will use it / H2: From risk tier to playbook to measured outcome / H2: Proving impact with a holdout instead of a trend line / H2: Questions and answers (H3s: How many signals should a customer health score include? / How often should a health score be recalculated? / Should NPS be part of a customer health score? / How many churn events do we need before training a predictive model?)
- **Scoring method:** Rules-based, weights agreed with experienced account managers; tiers "sized to team capacity". No numbers.
- **Signals:** Seven categories, each "a hypothesis to test against history, not a known predictor".
- **Examples/tables:** 1 table (rules vs predictive model); one hypothetical.
- **Validation:** The most rigorous on paper: snapshots frozen "a full quarter earlier" to avoid leakage; how many churned accounts red caught and how many reds churned ("Both numbers matter"); review churned greens and renewed reds with the people who knew the accounts; versioning; for models, held-out test set, precision among "the top-ranked accounts the team can actually contact", calibration, cohort monitoring. Data sufficiency qualitative ("a few dozen" churn events would overfit).
- **Distinctions:** Rules score vs predictive model (table). Renewal forecast not defined.
- **Missing data:** Not covered (data fixes mentioned; survey silence can matter).
- **Reasons shown:** Yes: "two or three factors" in plain language beside the record; SHAP attributions "still need translating into business terms".
- **Sudden change:** One example only.
- **Playbooks/owners:** Tier plus factor triggers a play; owner "A named account manager or specialist".
- **Measurement:** **Holdout to prove impact** ("instead of a trend line"). Unique with Deelo's A/B suggestion.
- **AI role/limits:** Models optional once churn history exists; label leakage, accuracy paradox, survivorship, drift.
- **Statistics:** None sourced; illustrative only.
- **Weaknesses:** Abstract; no weights, bands, formulas or worked example. Sales CTAs throughout.
- **Note:** **Closest in angle** (validation-first, explainability, holdout). Short and abstract.

---

## B. SERP observations (seven queries, standard mode, 2026-12-16)

Reminder: the search tool is not Google. These are page types returned, not rankings.

- **"SaaS customer health score":** Vendor and glossary pages dominate: Paddle/ProfitWell, DealHub glossary, Userpilot, Custify PDF guide, PayPro Global answers, Planhat community, Gainsight blog ("how gainsight redesigned the customer health score"), Shopify, WordStream, LoginRadius. Investor blogs (OpenView, Arthur Ventures), a podcast and Crunchbase. One critical practitioner piece (HackerNoon, "probably astrology"). Definitional intent.
- **"customer health score model":** HubSpot (several URL variants), Shopify (several locales), Gainsight guide, Planhat editorial, Qualtrics, Freshworks, Pendo, Process Street, SmartSuite FAQ, NICE glossary, TechTarget definition, Umbrex playbook (consultancy). Mostly vendor guides with example weights.
- **"how to build a customer health score":** HubSpot, Shopify, Pendo (two), Forrester blog ("creating a customer health score in five steps"), ZoomInfo, Process Street, Qualtrics, Whatfix, CustomerThink. Step-by-step how-to intent. ZoomInfo's "most health scoring models start rule-based" line appears in the summary.
- **"customer health score dashboard":** BI and template vendors: ThoughtSpot, Metabase, Lovable templates (several locales), Coefficient sheet template, refine.dev, Bruin, Certinia help docs, plus HubSpot, Gainsight "6 steps to launching", PostHog's public handbook, Customer Success Collective calculator PDF, DestinationCRM. Builder/template intent. Metabase's advice to store components as columns with as-of dates is notable.
- **"customer churn risk indicators":** IBM topic pages, Wikipedia, Salesforce (telecom-focused, several locales), Amplitude, Databox, a USPTO patent. General churn, not B2B SaaS account health. IBM mentions involuntary churn.
- **"customer success health metrics":** HubSpot customer success metrics listicle (many URL variants), Shopify, Zapier, Appcues, Contentsquare, TechTarget, GitLab handbook (health scoring). Listicle intent ("15 metrics").
- **"customer renewal risk management":** GitLab handbook (risk and renewal management, renewals managers, renewal tracking), HubSpot customer success renewals, Salesforce renewal management, ClickUp playbook template. Process and ownership intent, with timelines (90 days, 10 weeks).
- **Takeaway:** Three clusters. (1) Definition and how-to pages from CS platforms (HubSpot, Gainsight, Planhat, Pendo, ZoomInfo), with example weights. (2) Dashboard and template pages from BI and no-code tools. (3) Renewal-risk process pages (GitLab handbook, HubSpot renewals, ClickUp). No result joins score design, validation and renewal-risk operations in one page; New Theory and Rox come closest but did not surface in the generic queries.

---

## C. Additional ranking pages fetched

### 8. HubSpot: Customer health score: Everything you need to know [+Expert insights]
- **URL:** https://blog.hubspot.com/service/customer-health-score
- **Publisher type:** Vendor blog. Rami El-Abidin. Originally June 2020; updated 03/26/26.
- **Intent:** Informational, broad. Appears for four of seven queries.
- **Approx. words:** About 2,500.
- **Outline (verbatim):** H1: Customer health score: Everything you need to know [+Expert insights] / H2: What is a customer health score? / H2: Why is customer health score important? (H3s: How Teams Use Health Scores / The ROI of Customer Health Scoring) / H2: Customer Health Score Metrics (H3s: Product Usage and Adoption Metrics / Customer Engagement Metrics / Support and Service Activity Metrics / Customer Feedback Metrics / Renewal and Revenue Metrics / Contextual and Lifecycle Metrics / Best Practice: Combine Metrics, Don't Isolate Them) / H2: How to Calculate Customer Health Score (H3s: Step 1: Define What "Healthy" Means for Your Customers / Step 2: Select Predictive Customer Health Score Metrics / Step 3: Assign Weights and Scoring Ranges / Step 4: Segment Customer Health Scores / Step 5: Review and Refine the Model Over Time) / H2: Customer Health Score Examples (H3s: Percentage-Based Health Scores / Color-Coded Health Scores / Alphabetical Health Scores / Ranking-Based Health Scores / Choosing the Right Customer Health Score Model) / H2: How to Improve Your Customer Health Score (H3s: Align Health Metrics to Customer Outcomes / Act on Health Signals Early / Operationalize Health Scores with Playbooks and SLAs / Avoid Common Customer Health Scoring Pitfalls / Continuously Review and Refine the Scoring Model) / FAQ (H3s: What are customer health scores? / How do I build a customer health score? / What are the four key customer service metrics? / How do I track customer health over time?) / H2: Turning Customer Health Insights Into Action
- **Scoring method:** No formula or weights. Four display formats (percentage 0–100, colour, letter grade, ranking). Segments Healthy / Monitor / At risk, no thresholds.
- **Examples/tables:** 2 tables (duplicated content); 4 format examples with images.
- **Validation:** Principles only: "Validating which metrics correlate most strongly with churn or expansion"; "Thresholds must be reviewed regularly to avoid false positives or blind spots"; reweight by segment and lifecycle. No back-test method or data sufficiency.
- **Distinctions / missing data:** None.
- **Reasons shown:** "trends and contributing signals" on dashboards.
- **Sudden change:** Decline triggers outreach; threshold alerts.
- **Playbooks/owners:** "Assign outreach timelines and ownership based on health score segments"; roles generic.
- **AI:** Not discussed in the body.
- **Statistics:** None.
- **Weaknesses:** Generic, no method a team could run. Ranks on domain authority and breadth.

### 9. Gainsight: Customer Health Score Explained: Metrics, Models & Tools
- **URL:** https://www.gainsight.com/guides/customer-health-scores/
- **Publisher type:** Vendor guide (CS platform). "by Gainsight". March 16, 2022; no update date.
- **Intent:** Informational plus commercial.
- **Approx. words:** About 1,700.
- **Outline (verbatim):** H1: Customer Health Score Explained: Metrics, Models & Tools / H2: Main Takeaways: / H2: What Is a Customer Health Score? / H2: Why Are These Scores Important for Customer Success? (H3s: Retention and Reduce Churn / Spot Growth Opportunities / Improve Planning and Forecasting / Focus Your Team's Time / Support Better Teamwork) / H2: How Do You Measure Customer Success Scores? / H2: How Do You Create a Customer Health Scorecard? / H2: How Is Customer Health Score Calculated? (H3s: Identify Key Metrics / Define Your Scoring System / Assign Weights to Each Input / Aggregate Scores) / H2: What Are the Most Important Metrics Related to the Customer Health Rating? (H3: Table: Categories of Customer Health Metrics) / H2: How Can You Segment Customer Health Scoring by Journey Stage or Engagement Model? (H3: Table: Health Score Inputs by Segment) / H2: How Can You Improve Your Customer Wellness Score? (H3s: Speak to Customers / Analyze Usage Patterns / Automate Playbooks / Refine Onboarding / Align internally) / H2: How Can Automation and Alerts Make Health Scores More Actionable? (H3s: Real-Time Warning Triggers / Scalable Playbooks for CSMs) / H2: How Can You Use a Health Score for Expansion? (H3s: 1. Identifying Expansion Signals / 2. Personalizing Upsell Offers) / H2: What Mistakes Should You Avoid When Creating Health Scores? (H3s: Relying Too Much on Subjective Inputs / Using Too Many or Too Few Metrics / Not Weighting or Validating Score Models / Failing to Evolve the Score) / H2: Turn Customer Health Into Durable Growth with Gainsight
- **Scoring method:** Weighted sum; example usage 40 / support 25 / sentiment 20 / executive engagement 15. Bands Healthy 71–100, At Risk 31–70, Critical 0–30. No normalisation step.
- **Examples/tables:** 2 tables (metric categories; inputs by segment), 1 worked weighting.
- **Validation:** "Use historical data to assign weights based on what predicts churn or renewal"; "Test your model often". No back-test procedure.
- **Distinctions / missing data / reasons:** None (drivers left to check-ins).
- **Sudden change:** Real-time warning triggers.
- **Playbooks/owners:** Generic roles.
- **AI:** Link only.
- **Statistics (verbatim; awareness only, do not reuse):** "78% of consumers say personalization increases their likelihood of repurchasing" (McKinsey, 2021); B2B buyers "1.8x more likely to say 'yes' to a deal" (Gartner); "improve both customer health and overall business value scores by 15 and 25 points, respectively" (Deloitte, one software firm case). None are about health-score accuracy.
- **Weaknesses:** Dated (2022), off-topic statistics, no validation method.

### 10. Planhat: Customer health score: models, metrics and how to calculate it
- **URL:** https://www.planhat.com/editorial/what-is-a-customer-health-score-how-do-you-calculate-it
- **Publisher type:** Vendor editorial (CS platform). No author. Dec 15, 2026.
- **Intent:** Informational plus commercial; very broad (also software buying).
- **Approx. words:** About 5,000.
- **Outline (verbatim):** H1: Customer health score: models, metrics and how to calculate it / H2: What is a customer health score? (H3s: Why track customer health / Why customer health scores lose accuracy over time / Why a CRM is not enough for customer health scoring) / H2: Stop scoring on partial data / H2: The 4 key components of an effective health score (H3s: Component 1: Product adoption and usage / Component 2: Customer feedback and sentiment / Component 3: Support and service interactions / Component 4: Business outcomes and return on investment / Customer health score versus churn risk score) / H2: Change health scoring rules without losing control / H2: Customer health scoring models: 5 approaches compared (H3s: Manual weighted scoring / Rules-based scoring / Usage-weighted scoring / Outcome-based scoring / Predictive and machine learning scoring / Rule-based versus machine learning health scores / How to choose a health scoring model) / H2: How to calculate a customer health score (H3s: Step 1: Define health for your segments / Step 2: Select your key metrics / Step 3: Define how each factor affects the score / Step 4: Define your scoring tiers / Step 5: Test, validate and iterate / How to validate that your health score predicts churn / How to connect data sources to a health score / How to test a scoring change before it goes live) / H2: Health scoring by segment and revenue tier (H3s: Health score criteria by revenue tier / How scoring changes by lifecycle stage / Scoring accounts with low product usage data / Health scoring for multi-product accounts) / H2: The system of action / H2: Common customer health score mistakes (H3s: Pitfall 1: The set it and forget it mindset / Pitfall 2: Overcomplicating the formula / Pitfall 3: The trap of manual spreadsheets / Why your health score does not correlate with renewals) / H2: Taking action: from score to strategy (H3s: The red score playbook: at-risk intervention / The yellow score playbook: proactive adoption / The green score playbook: advocacy and growth / How to get executives to trust the health score) / H2: Customer health score software: what to look for (four H3s) / H2: AI and customer health scoring (H3s: Where artificial intelligence fits in a rule-based health score / Using sentiment and conversation data as health inputs / Automated versus artificial intelligence-powered health scoring) / H2: Customer health score FAQs (16 H3 questions, including "Who owns the customer health score?" and "Can a health score predict churn?")
- **Scoring method:** Planhat's own: starts at a neutral 5 on 0–10, factors add or subtract. Illustrative weights adoption 40 / outcomes 25 / sentiment 20 / support 15 and bands 0–59 / 60–79 / 80–100, stated as not universal.
- **Examples/tables:** 5 tables; 2 named customer stories.
- **Validation:** Back-test 12 months of churned accounts at 90 days; same check on expanded accounts; "precision at the top of the list"; "Run this quarterly"; segment review before rule changes; test a scoring change before it goes live (watch for "unexpected changes in score distribution"). Data sufficiency: track "the share of required Health Factors with usable values". Admits these configuration checks "measure the completeness of the available evidence … not predictive accuracy". False positives and negatives not named.
- **Distinctions:** Yes: health score (descriptive, human-readable) vs churn risk score (forward-looking probability); they "diverge more often than teams expect". Renewal forecast not defined. Five model approaches compared.
- **Missing data:** Yes: configurable empty-value behaviour; "An unchanged score does not necessarily indicate healthy adoption"; neutral 5 does not mean average health; AI should flag "missing evidence rather than treating it as a negative result"; separate section on low-usage accounts.
- **Reasons shown:** Yes ("Every movement in the score traces back to something a person can point at"; show each data source with timestamp).
- **Sudden change:** Real-time for "usage collapse, support escalation and stakeholder departure"; report "distribution shifts rather than averages".
- **Playbooks/owners:** Red/yellow/green plays; CS operations owns the model, CS owns execution; enterprise named owner.
- **AI role/limits:** AI as one input inside rules; "sentiment reflects the people you talk to" (single-threaded accounts); ML gives "a score whose reasoning is not visible"; AI findings need checking against records.
- **Statistics (verbatim; awareness only, do not reuse):** "raising its average customer health score by 40%" and "reaching over 90% gross revenue retention" (1upHealth, customer story); "close to 70%" of at-risk customers saved (Birdie, customer story); "Most teams start with six to ten signals" (no source).
- **Note:** **Broadest competitor and strongest on missing data and AI limits.** Published yesterday. Heavy product promotion.

### 11. ZoomInfo: Customer Health Score: Metrics, Template, and How to Build One
- **URL:** https://pipeline.zoominfo.com/sales/customer-health-score
- **Publisher type:** Vendor blog. Florin Tatulea. 10/04/2026.
- **Intent:** How-to plus template. Returned for "how to build a customer health score".
- **Approx. words:** About 3,000.
- **Outline (verbatim):** H1: Customer Health Score: Metrics, Template, and How to Build One / H3: Know which accounts need you this week / H2: What Is a Customer Health Score? / H2: Customer Health Score Metrics / H2: How to Build a Customer Health Score in 6 Steps (H3s: 1. Define What Healthy Means for Your Business / 2. Pick Metrics That Separate Renewals From Churn / 3. Set Scoring Thresholds for Each Metric / 4. Weight the Metrics and Calculate the Score / 5. Set Tiers and Score Triggers / 6. Validate the Score and Recalibrate) / H2: Add the signals your score can't see / H2: Customer Health Score Template / H2: What to Do at Each Health Score Level / H2: Where ZoomInfo Fits in Your Health Scoring / H2: Common Customer Health Score Mistakes / H2: Turn Your Health Score Into a Retention Workflow / H2: Frequently Asked Questions (six H3s)
- **Scoring method:** Weighted 0–100; metrics map to 100/50/0 by threshold; template weights 25/15/15/10/20/10/5; bands 71–100 / 41–70 / 0–40 plus a "Too healthy" (over-use) tier. Worked example scores 57.5; its "about 72" without the relationship row only works with unstated rescaling.
- **Examples/tables:** 2 tables, 1 worked example.
- **Validation:** Compare "your last two years of renewed and churned accounts"; quarterly review of whether churned accounts were flagged; "Every surprise churn is a clue". No false-positive or data-sufficiency treatment.
- **Distinctions:** Rules score vs ML churn model ("years of renewal history"). Renewal forecast mentioned as a use.
- **Missing data:** Not covered (CRM hygiene only).
- **Reasons shown:** Yes ("see why an account dropped").
- **Sudden change:** Tier-drop triggers; "a score falling from 85 to 65 in a month says more than a steady 65".
- **Playbooks/owners:** By band: account manager plus executive sponsor for at-risk; Slack alert to account owner.
- **AI role/limits:** Rules first; ML "only once the process around the score already works"; "Talk to the customer before you act on a number alone".
- **Statistics (verbatim; awareness only, do not reuse):** "SMB customers below 50% are flagged out of compliance" (ZoomInfo report); "More than10xROI with ZoomInfo" (Levanta case study); testimonial figures. Vendor claims.
- **Note:** The "Too healthy" over-use tier is a unique idea.

### 12. HackerNoon: Your Customer Health Score Is Probably Astrology: Here's How to Test It
- **URL:** https://hackernoon.com/your-customer-health-score-is-probably-astrology-heres-how-to-test-it
- **Publisher type:** Practitioner article on a contributor platform. Malek Damiri, Head of RevOps at sFOX. October 27, 2026. Page labelled "AI-assisted".
- **Intent:** Informational, technical. Returned for "SaaS customer health score".
- **Approx. words:** About 1,100 plus SQL.
- **Outline (verbatim):** H1: Your Customer Health Score Is Probably Astrology: Here's How to Test It / H2s: The mistake that ruins the test. / Step 1: Label every snapshot with what happened next. / Step 2: Does red churn more than green? / Step 3: One number for "does it rank risk?" / Step 4: Act on it. / Three things that will fool you.
- **Scoring method:** None proposed; tests a typical workshop-weighted score.
- **Examples/tables:** 4 SQL blocks, 2 result tables.
- **Validation:** Point-in-time snapshots ("You need the score as it stood before the outcome"); churn by band; AUC per signal vs the composite; "Calibrate the bands to churn rates"; data sufficiency ("With thirty churns, AUC bounces around a lot"); control for timing ("test within renewal windows").
- **Distinctions / missing data / reasons / playbooks / AI:** Not covered.
- **Statistics:** All simulated ("The data in this post is simulated"): red 4.3% vs green 2.8% churn; AUC 0.556 for the score vs 0.643 for usage trend alone. Do not reuse.
- **Note:** The only page arguing that a single raw signal can beat the composite, and the only one using AUC. Shows readers search for "is my score any good?".

---

## D. Coverage matrix

Key: Y = covered substantively, P = partial/mention, N = not covered.

| Item | Rox | New Theory | Deelo dash | Deelo predict | Chargebee | SaaSDash | ColdAI | HubSpot | Gainsight | Planhat | ZoomInfo | HackerNoon |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Defines outcome / prediction window | Y | Y (90 d pre-renewal) | P | P | P | Y | Y | N | N | P | P | Y |
| Signal families with examples | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | Y | P |
| Leading vs lagging signals | Y | P (overrides) | N | P | Y | N | N | N | N | N | N | N |
| Concrete weights / formula | P (ranges) | Y | Y | Y | N | Y (method) | N | N | P | P (illustrative) | Y | N |
| Bands with thresholds | Y | Y | Y | Y | N | P | P | N | Y | P | Y | P |
| Hard overrides for critical events | Y | Y | Y | N | N | N | N | N | N | N | N | N |
| Back-testing on past renewals/churn | Y | Y | P | P | N | Y | Y | N | P | Y | P | Y |
| False positives AND negatives named | P | P | P (FN only) | N | N | P (precision/recall) | Y | P (phrase) | N | P | N | N |
| Precision vs team capacity | N | N | N | N | N | N | Y | N | N | Y | N | N |
| Segment-level validation | P | P | P | P | N | P | N | P | P | P | P | P |
| Data sufficiency thresholds | Y | P | Y | Y | P | Y | P | N | N | P | N | Y |
| Leakage / point-in-time snapshots | N | P | N | P | N | N | Y | N | N | N | N | Y |
| Recalibration and versioning | Y | Y | Y | Y | N | Y | Y | P | P | Y | Y | P |
| Health score vs churn model distinguished | Y | Y | N | P | N | P | Y | N | N | Y | Y | N |
| Renewal forecast as a separate thing | P (link) | P | N | N | P | P | N | N | N | N | P | N |
| Descriptive monitoring vs scoring separated | N | N | P | Y (detect vs predict) | N | N | N | N | N | Y | N | N |
| Missing data handling | Y | Y | N | N | N | Y | N | N | N | Y | N | N |
| Showing reasons behind the score | P | Y | Y | P | P | Y | Y | P | N | Y | Y | N |
| Sudden-change detection | Y | Y | Y | Y | N | N | P | P | P | Y | Y | P |
| Alert noise / flicker control | N | Y | N | P | N | N | N | N | N | N | N | N |
| Playbooks by band | Y | Y | Y | Y | P (by signal) | P (by driver) | P | P | P | Y | Y | N |
| Named owners and SLAs | Y | Y | Y | Y | N | N | P | P | P | P | P | N |
| Renewal timeline (days-to-renewal plays) | N | Y | P | N | N | N | N | N | N | N | P | N |
| Measuring intervention effect (holdout/A/B) | N | N | N | Y | P | N | Y | N | N | N | N | N |
| AI role and limits | Y | P | P | P | P | N | Y | N | N | Y | P | N |
| Onboarding / new-account handling | N | Y | P | N | N | Y | N | P | P | Y | N | N |
| Voluntary vs involuntary churn | N | P | P | P | Y | N | N | N | N | N | N | N |
| Score gaming by CSMs | N | N | N | N | N | Y | N | N | N | N | N | N |

---

## E. Content gaps a new article could fill

1. **Five things that get blurred, separated in one table.** Descriptive health monitoring, rules-based scoring, predictive churn modelling, renewal forecasting and intervention workflows. Planhat separates health vs churn risk; Rox adds fit score; New Theory, ColdAI and ZoomInfo separate rules vs ML. **No page defines renewal forecasting as its own thing** (it sits on top of risk with contract value, timing and commit categories) or treats intervention workflow as a separate layer. This is our clearest framing gap.
2. **A readable back-test with both error types.** Only ColdAI says "Both numbers matter" and asks for churned greens and renewed reds. No page lays out a simple 2x2 (flagged/not flagged × churned/renewed) with what each cell costs: a missed churn costs revenue, a false alarm costs CSM time. Precision tied to team capacity appears only in ColdAI and Planhat.
3. **Data sufficiency in plain terms.** Figures range widely and are unsourced (Deelo "50+ churn events", SaaSDash "about 100 accounts", HackerNoon "thirty churns … bounces around", Rox "twelve … a hypothesis"). A gap is honest guidance: when you have too few churns to weight empirically, use judgement weights, report small samples as small, and validate qualitatively, without inventing a threshold.
4. **Segment checks as validation, not just separate weights.** Pages split SMB and enterprise weights, but none checks whether the score works per segment (e.g. performs for mid-market, fails for self-serve or for one CSM's book).
5. **Missing data as its own state.** Only New Theory, SaaSDash, Planhat and Rox cover it. A gap is a clear rule set: "unknown" is not "unhealthy", show coverage per account, route data gaps to ops not to CSMs, and treat new accounts on an onboarding track.
6. **Sudden deterioration vs low level.** Several pages flag drops, but none explains the difference between a low but stable score, a sharp fall and a slow slide, and what each should trigger. New Theory alone covers alert flicker.
7. **Showing reasons as a design requirement.** Several pages say "show drivers"; none gives a standard for what a CSM should see (top two or three reasons, the source and date of each signal, what changed since last week).
8. **Interventions with owners, deadlines and an exit.** New Theory and Deelo have the strongest playbooks. Gaps remain: plays tied to the reason (not just the colour), a renewal-date overlay (score × days to renewal), and stop conditions (when to close a save play, when to forecast as lost).
9. **Measuring whether the system works.** Only ColdAI (holdout) and Deelo (A/B on red accounts) go there. A gap is a short measurement section: lead time gained, precision of red at capacity, save rate on flagged accounts vs a comparable set, GRR/NRR by band, and why a falling churn trend alone does not prove the score worked.
10. **Leakage and point-in-time snapshots.** Only ColdAI and HackerNoon. Many teams back-test with today's data on past accounts. A plain explanation (freeze the snapshot before the outcome; exclude signals that only appear once the customer has decided, such as a cancellation request) is uncontested at practitioner level.
11. **AI role with limits, tied to our offer.** Planhat and ColdAI cover limits; most pages ignore AI. A gap is where AI genuinely helps (summarising tickets and call notes into reasons, drafting renewal-risk briefs, flagging missing evidence, automating weekly health reports) and where it must not decide (changing the score silently, declaring an account lost, acting without a human owner). This fits AI reporting automation, agents and knowledge assistants.
12. **Honest evidence handling.** Deelo's detection rates ("60-75% … 75-85%") and SaaSDash's "25–35% higher model accuracy" are unsourced or second-hand. A gap is an article that uses no borrowed accuracy benchmarks and says so.
13. **Voluntary vs involuntary risk.** Only Chargebee separates them. A B2B framing (payment failure is an ops fix, not a CSM save play) is a small, cheap differentiator.

## F. Heading patterns to avoid copying

- New Theory's question H2s ("Which signals belong in a customer health score?", "How do you pick the weights?", "How do you set red, yellow and green thresholds?", "How do you validate the score against accounts that already churned?", "How do customer health scores break?") and H3s "Score each account as it looked 90 days before renewal", "Study the misses", "Data gaps look like risk", "Nobody owns the red accounts", "Fire on change, not on state". Closest competitor; use our own structure and wording.
- Rox's "How do you define churn and the prediction window?", "Which signals lead and which lag?", "How do decay and recency work?", "How do you set bands and plays?".
- ColdAI's "Freeze a snapshot before each past renewal", "Review the misses with the people who knew the accounts", "Modeling traps that make churn models look better than they are", "Proving impact with a holdout instead of a trend line", "From risk tier to playbook to measured outcome".
- Deelo's "Predict vs detect — the difference that matters", "The 5 signals that predict SaaS churn 60+ days early", "Confusing red with churned", "monitoring, not silence", "Common mistakes that kill health score programs".
- SaaSDash's numbered "Step 1: Define the Prediction Target…" through "Step 7: Build Model Decay Detection…".
- Planhat's "Stop scoring on partial data", "5 approaches compared", "The system of action", "Why your health score does not correlate with renewals".
- HubSpot and Gainsight's "Everything you need to know", "Explained: Metrics, Models & Tools", and the percentage/colour/letter/ranking format split.
- ZoomInfo's "How to Build a Customer Health Score in 6 Steps" and "Add the signals your score can't see".
- HackerNoon's "astrology" framing.
- Generic number-led openers ("53% of recurring-revenue businesses…"). Do not open with a borrowed statistic.

## G. What the results seem to reward

Reminder: based on a non-Google search tool, so this is inference, not ranking data.

- **Definition plus method.** The generic queries return HubSpot, Gainsight, Planhat and Shopify: a definition, signal categories, example weights and bands. We need a short, quotable definition near the top and a clear signals table to compete for those queries.
- **Worked examples and templates.** ZoomInfo, New Theory and Deelo carry worked scores, and the dashboard query returns templates (Coefficient, Lovable, Metabase). A worked example account and a scoring table are expected. Label example weights as starting points, not benchmarks.
- **Validation is the rising theme.** The newest pages (Rox and Planhat in Dec 2026, New Theory Nov 2026, HackerNoon Oct 2026, ColdAI Oct 2026) all add back-testing. Older ranking pages (HubSpot, Gainsight 2022) do not. Depth on validation, error types and data sufficiency is the differentiator.
- **Renewal-risk process intent.** "Customer renewal risk management" returns process pages (GitLab handbook, HubSpot renewals, ClickUp): ownership, timelines, early check-ins. A section that ties score to days-to-renewal and owners serves this second intent.
- **Length.** Competitors run from about 1,100 (HackerNoon) to about 5,000 (Planhat). The strongest how-tos sit at 3,000–4,500. A 3,000–4,000 word article with dense tables would match them.
- **Tables.** New Theory (11) and Planhat (5) lead; most have 1–2. Plan at least: the five-layer distinction table, signals (leading vs lagging), example score build, back-test 2x2, interpretation states (low-stable / sharp drop / slow slide / missing data), playbook by reason with owner and deadline, and measurement metrics.
- **FAQ.** Almost every competitor has one; question-form H2s and FAQ H3s are the norm. Use our own questions (e.g. "Is no data the same as low health?", "How many churned accounts do we need before trusting the weights?", "Should AI set the score?").
- **Recency.** Rox and Planhat published within the last two days; New Theory updated 28 Nov. A visible date and a dated method matter.
- **Authority gap.** Almost every page is a vendor. Unsourced benchmarks are common. Citing only verified primary sources, and saying plainly where no reliable benchmark exists, is a differentiator.
