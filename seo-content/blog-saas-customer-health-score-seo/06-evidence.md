# 06 Evidence: SaaS Customer Health Score

Article: "SaaS Customer Health Score: How to Measure Account Health and Identify Renewal Risk"
Audience: SaaS founders, customer success managers (CSMs) and RevOps
Checked date for every source below: **2026-12-16**

Method: every fact below comes from the primary page or PDF that was opened on the checked date. Search snippets were used only to find URLs, never as the source of a fact. Where a page could not be opened it is listed under "Not verified / not used". Quotes are verbatim. Most pages were read through a fetch tool that limits quote length, so long quotes are short excerpts. Two PDFs (Bain, Lille thesis) were downloaded and their text extracted locally with `pdftotext`; quotes from those are taken from the extracted text. Where a figure is my own arithmetic it is labelled "(our calculation)".

**Important framing:** section A is **vendor documentation**. It shows how products let you build a score. It is not evidence that any scoring method predicts churn. Sections B and C are technical and statistical method sources. Section D is the only section with original research on churn signals, and it is thin.

---

## A. Vendor documentation: how health scores are built (vendor docs, not research)

### A1. Gainsight NXT Scorecards

All pages are Gainsight NXT support docs. Each page's front matter shows "updated: 2026-11-23" (this looks like a bulk republish date, not a content-change date).

**A1a. Scorecards Overview**
- URL: https://support.gainsight.com/gainsight_nxt/05Scorecards/01About/Scorecards_Overview
- Verbatim: "Gainsight Scorecards allow you to track multiple dimensions of a customer's health"; "Each dimension in a Scorecard is known as Measure."
- Manual vs automatic: "you can set a score for each Measure either manually or automatically through Rules Engine." "End users may modify scores for subjective measures such as sentiment" (the measure must be configured as manual).

**A1b. Calculation of Measure Group Scores and Overall Score**
- URL: https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Calculation_of_Group_Scores_and_Overall_Scores
- Group score (numeric scheme), formula as shown: "{ (W1xM1 + W2xM2 + W3xM3 +………….+ WnxMn) / (W1+W2+W3+……..+ Wn) }", i.e. a weighted average of measure scores.
- Overall score, formula as shown: "{ (W1xM1) + (W2xM2) + (W3xM3) + ………….+ (WnxMn) } / 100".
- This page does not describe missing-data handling.

**A1c. Measure Weights in Scorecards**
- URL: https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Measure_Weights_in_Scorecards
- Weight caps, verbatim: "The combined percentage value of all measures in a measure group cannot exceed more than 100%." and "The combined percentage value of all grouped and ungrouped measures cannot exceed more than 100%."
- Zero weight: "assigning zero percentage value to it" excludes the measure from the overall score; the measure "still has its own health score".
- **Missing data (NA)**, verbatim excerpts: "If individual measures become NA, then the group's percentage is redistributed among other groups" and when "all of the measures in the group become NA, then the group's percentage is redistributed among other groups" (in both cases by the groups' existing ratio).

**A1d. Configure Scorecard Schemes**
- URL: https://support.gainsight.com/gainsight_nxt/05Scorecards/02Admin_Guides/Configure_Scorecard_Schemes
- Verbatim: "The Scoring scheme determines the medium in which score for a Measure, Measure Group, and Scorecard is displayed." "The Numeric scheme ranges from 0-100." "You can set multiple Range from 0-100", with labels that can be "any string value of your choice". "The Color scheme uses Colors as a medium to represent the Score." "The Grade scheme uses letters and colors as medium to display Scores."
- Supports: bands (red/yellow/green, A–F, etc.) are **admin-defined**, not a product standard.

**A1e. Exceptions in Scorecards (overrides)**
- URL: https://support.gainsight.com/Gainsight_NXT/05Scorecards/02Admin_Guides/Exceptions_in_Scorecards
- Verbatim: "an Exception allows you to set the Overall Score for the Scorecard based on some specific criteria." Example in the doc: when duplicate tickets distort a support measure, "the Overall Score should be set to minimum threshold level of 60."
- Supports: rule-based overrides exist alongside the weighted average.

**A1f. Scorecard FAQs**
- URL: https://support.gainsight.com/gainsight_nxt/05Scorecards/FAQs/Scorecard_FAQs
- History: moving between customer stages, "There is no impact on scorecard history." Changing the scheme, "The data will be recalculated and represented with the updated Scorecard scheme."

### A2. HubSpot customer success workspace health score

- URL: https://knowledge.hubspot.com/help-desk/customize-a-health-score-in-the-customer-success-workspace
- Date: "Last updated: June 15, 2026".
- Type: vendor knowledge base.
- Method: points-based, not percentage weights. Verbatim: "Health scores are built using event groups or property groups." Per rule: "Enter the number of points that'll be added to or subtracted from the score by the event." A maximum point limit can be set per group. Health score is described as "the sum of points assigned".
- Bands: in Settings you "enter a threshold, color and score label" for each label. Health status is "the score label associated with the contact's or company's score, based on your scoring threshold." The doc's examples use different label sets ("Satisfied, Neutral, Unhappy" and "Healthy, Neutral, and At-risk"), so labels are user-defined.
- Availability (as stated on the page): Service Hub Professional or Enterprise; a Service Seat is required; up to 50 health scores; multiple scores only on Enterprise; each score can apply to up to five segments. Treat plan limits as changeable.

### A3. Vitally health scores

- URL: https://docs.vitally.io/en/articles/9901284-health-scores
- Date: page says "Updated this week" (no exact date).
- Weighted average, verbatim: "An account's overall health is then calculated as a weighted average of each health score." "Make sure that the weights add up to 100%."
- **Missing data**, verbatim: blank inputs are skipped and "the weight it would carry is instead distributed over the other sections that do have known values."
- Grading: "we'll 'grade' your accounts on a scale of 0-10 for each score." Poor = 0, Concerning = 5, Healthy = 10. Overall labels: 0–3.3 Poor, 3.4–6.6 Concerning, 6.7–10 Healthy.
- Segments: "you can define different weights, equations, and health conditions for different account segments."
- Trends: reporting widgets chart overall health over time; the score freezes when an account churns.
- Overrides: no manual override described. Verbatim: "A health score always reflects the current value of each property it scores".

### A4. Planhat "How Health is Calculated"

- URL: https://help.planhat.com/en/articles/9590704-how-health-is-calculated (the old support.planhat.com URL redirects to help.planhat.com)
- Date: article dated March 20, 2025 (shown as written-by date; no separate update date).
- Verbatim: "Health is calculated on a scale of 0-10" "with 5 being the starting point, or 'neutral.'" "As you add Health Score factors to your Health Profile, those 'Health points' will either be subtracted or added based on what you have set." "The final Health Score must be between 0-10, so any Health Score outside of those numbers will be rounded to a 0 or a 10."
- Caveat: the article points to a separate article for "upgraded Planhat (ws.planhat.com)", so this may describe the older app. Weights, trends and overrides are not covered on this page.

### A5. Salesforce Customer Success Score (Salesforce scoring its own customers)

- URL: https://trailhead.salesforce.com/content/learn/modules/customer-success-score/learn-how-we-calculate-the-score
- Date: none for the methodology (footer © 2026).
- Type: vendor training (Trailhead). Note: this is **Salesforce's score of its own customers' health** (for Signature/Premier Success Plan customers), not a configurable health-score feature in Salesforce CRM. It is a useful real example of a published vendor scoring method.
- Verbatim: overall score is "a weighted composite of these three categories" (Product Adoption, Customer Expertise, Technical Health). "Typically, Product Adoption constitutes 50% of the total score, Customer Expertise 20%, and Technical Health 30%." If Technical Health data isn't available, "the weighting is adjusted to 70% for Product Adoption and 30% for Customer Expertise."
- Bands: Fair (red) "Scores ranging from 0 to 30 indicate that the area needs improvement."; Good (yellow) 31–60; Excellent (green) "Scores from 61 to 100 represent strong performance in the given area."
- Refresh: "monthly in the case of Product Adoption and Customer Expertise"; "weekly in the case of Technical Health and Product Outcomes".
- Trend: Trending Signals show "key performance changes from the previous month".
- Supports: (1) a real example of reweighting when a data source is missing; (2) a reminder that inputs refresh at different speeds.

### A6. ChurnZero and Totango: NOT VERIFIED

- ChurnZero "Build Your ChurnScores" (support.churnzero.com) returned **HTTP 403**. Not retried. No ChurnZero facts are used.
- Totango "Configure profiles for multidimensional health" and "Configure profiles for account health" (support.totango.com) returned **HTTP 403**. Search snippets suggested good/average/poor scoring and weighted averages, but **these were not opened, so do not cite Totango specifics.**

### A-summary: what vendor docs show (safe to state as "for example")

- Weighted averages of several measures are common (Gainsight, Vitally, Salesforce CSS). Points-based additive scores also exist (HubSpot, Planhat).
- Bands and their cut-offs are set by the admin (Gainsight schemes, HubSpot thresholds). Vitally and Salesforce CSS ship their own default bands, and they differ (Vitally 0–10 in thirds; Salesforce 0–30/31–60/61–100). **There is no common threshold.**
- Missing data is handled by redistributing weight to measures/groups that do have data (Gainsight, Vitally, Salesforce CSS). This can hide gaps: an account with little data may look healthy.
- Manual scores and override rules exist (Gainsight manual measures and Exceptions).

---

## B. Validation and measurement basics

### B1. Google Machine Learning Crash Course: accuracy, precision, recall

- URL: https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall
- Type: technical course material (Google for Developers). No page date shown.
- Verbatim:
  - "Accuracy is the proportion of all classifications that were correct, whether positive or negative."
  - "Precision is the proportion of all the model's positive classifications that are actually positive."
  - Recall (true positive rate): "the proportion of all actual positives that were classified correctly as positives"
  - False positive rate: "the proportion of all actual negatives that were classified incorrectly as positives"
  - Imbalance: "a model that predicts negative 100% of the time would score 99% on accuracy, despite being useless." Accuracy guidance: "Avoid for imbalanced datasets."

### B2. Google MLCC: thresholds and the confusion matrix

- URL: https://developers.google.com/machine-learning/crash-course/classification/thresholding
- No page date shown.
- Verbatim: "you choose a threshold probability, called a classification threshold." The table of TP/FP/TN/FN is described: "the following table, called a confusion matrix, is the result". Examples (spam): FP "A not-spam email misclassified as spam."; FN "A spam email misclassified as not-spam."
- On costs: a single default threshold is "not a good idea if the cost of one type of wrong classification is greater than the other".
- Supports: an "at-risk" band is a threshold; where you set it trades false alarms (CSM time) against missed churners (lost revenue).

### B3. Google MLCC: imbalanced datasets

- URL: https://developers.google.com/machine-learning/crash-course/overfitting/imbalanced-datasets
- Verbatim: "In a class-imbalanced dataset, one label is considerably more common than the other." "The more common label is called the majority class." "The less common label is called the minority class." "A severely class-imbalanced dataset might not contain enough minority class examples for proper training."
- Supports: churn in a given quarter is usually the minority class, so accuracy alone is misleading.

### B4. scikit-learn: probability calibration

- URL: https://scikit-learn.org/stable/modules/calibration.html
- Version: scikit-learn 1.10.0 documentation, section 1.16.
- Verbatim: "Well calibrated classifiers are probabilistic classifiers for which the output of the predict_proba method can be directly interpreted as a confidence level. For instance, a well calibrated (binary) classifier should classify the samples such that among the samples to which it gave a predict_proba value close to, say, 0.8, approximately 80% actually belong to the positive class."
- "Calibration curves, also referred to as reliability diagrams (Wilks 1995), compare how well the probabilistic predictions of a binary classifier are calibrated."
- Supports: a health score of 30/100 is not a 30% (or 70%) churn probability unless it has been calibrated against outcomes. The by-analogy test for a rules-based score: bucket accounts by score band and check the actual churn rate in each band.

---

## C. Data sufficiency for predictive models (clinical prediction literature; applies to SaaS **only by analogy**)

### C1. Peduzzi et al. 1996: NOT OPENED (described via C2)

- Citation (from C2's reference and the search result): Peduzzi P, Concato J, Kemper E, Holford TR, Feinstein AR. "A simulation study of the number of events per variable in logistic regression analysis." *J Clin Epidemiol* 1996;49(12):1373–1379.
- PubMed (https://pubmed.ncbi.nlm.nih.gov/8970487/) returned a cookie wall; ScienceDirect returned **HTTP 403**. **The abstract was not read. Do not quote Peduzzi directly.** Its finding can be cited only as described by van Smeden et al. (C2).

### C2. van Smeden et al. 2016, BMC Medical Research Methodology

- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC5122171/
- Citation: van Smeden M, de Groot JAH, Moons KGM, Collins GS, Altman DG, Eijkemans MJC, Reitsma JB. "No rationale for 1 variable per 10 events criterion for binary logistic regression analysis." *BMC Med Res Methodol* 2016;16:163. Published 24 Nov 2016. DOI 10.1186/s12874-016-0267-3.
- Type: peer-reviewed methods paper (simulation study).
- Verbatim: "The current evidence supporting EPV rules for binary logistic regression is weak." "besides EPV, the problems associated with low EPV depend on other factors such as the total sample size." The authors call for "an urgent need for new research to provide guidance".
- On Peduzzi: of three earlier simulation studies, only Peduzzi et al. supports a minimum of 10 events per variable (EPV); the paper describes Peduzzi as finding that "no major problem occurred" above 10 EPV, and calls the three studies' conclusions highly discordant.

### C3. Riley et al. 2019, Statistics in Medicine (sample size for prediction models, Part II)

- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC6519266/
- Citation: Riley RD, Snell KIE, Ensor J, Burke DL, Harrell FE Jr, Moons KGM, Collins GS. "Minimum sample size for developing a multivariable prediction model: PART II - binary and time-to-event outcomes." *Stat Med* 2019;38(7):1276–1296. Published online 24 Oct 2018. DOI 10.1002/sim.7992. Correction: *Stat Med* 2019;38(30):5672 (affects the time-to-event equation, per the search result; not the binary case).
- Type: peer-reviewed methods paper.
- Proposed criteria, verbatim: "small optimism in predictor effect estimates as defined by a global shrinkage factor of ≥0.9"; "small absolute difference of ≤ 0.05 in the model's apparent and adjusted Nagelkerke's R2"; "precise estimation of the overall risk in the population".
- Verbatim: "This reinforces why rules of thumb (eg, 10 EPP) should be avoided." Examples: "a new diagnostic model for Chagas disease requires an EPP of at least 4.8" and "a new prognostic model for recurrent venous thromboembolism requires an EPP of at least 23". Discussion: "any blanket rule of thumb is too simplistic."
- Riley et al. 2020 BMJ (m441) companion paper: bmj.com returned **HTTP 403**; not used.

### C-summary for the article
- The number that limits a churn model is the number of **churn events**, not the number of accounts. A SaaS company with 400 accounts and 8% annual churn has about 32 churn events a year (our calculation), which is very few for fitting a multi-signal model.
- The "10 events per variable" rule is a contested heuristic from clinical statistics, not a SaaS standard. Use it, if at all, only as an illustration that small samples support only a few signals.

---

## D. Original research on churn signals in B2B / SaaS

### D1. Sanchez Ramirez et al. 2024, Industrial Marketing Management (usage data in B2B churn prediction)

- Publisher page not opened. Opened instead: the first author's doctoral thesis (Université de Lille and Ghent University, defended 30 Jan 2026), which reproduces the paper as Chapter 2: https://pepite-depot.univ-lille.fr/LIBRE/EDSESAM/2026/2026ULILA001.pdf (PDF downloaded, text extracted).
- Citation (as listed in the thesis): Sanchez Ramirez J, Coussement K, De Caigny A, Benoit DF, Guliyev E. "Incorporating usage data for B2B churn prediction modeling." *Industrial Marketing Management* 2024;120:191–205. "Received 31 August 2023, Accepted 23 May 2024, Published: July 2024."
- Type: peer-reviewed case study (single company), predictive modelling.
- Data, verbatim: "a real-world dataset with 3,959 subscriptions from a European software provider"; "The focal dataset comprises 3,959 subscriptions over three years (April 2019 to July 2022), with a churn rate of 11.9%." Churn definition: "Churners are customers who do not renew their subscriptions after the annual renewal point, including the 15-day grace period." Feature groups: firmographic, transactional, support (training courses, campaigns, support cases) and usage.
- Results (Table 2.5, logistic regression):
  - Without usage features (firmographic + transactional + support): AUC 0.592, top-decile lift (TDL) 1.419.
  - With usage features: AUC 0.604, TDL 1.682. F-test p = 0.097 (AUC) and 0.090 (TDL), i.e. significant only at the 90% level; the profit measure difference was not significant (p = 0.361).
  - Verbatim: "LR outperforms the other models by identifying 1.68 times more churners than random selection when contacting 10% of the customers with the highest probability of churn."
  - Timing mattered, verbatim: "the quarter-preceding renewal (Q4) usage information offers enhanced predictive and profitable power in assessing customer churn compared with the other timing blocks."
- Limitations, verbatim: "Specific insights into usage patterns and their effects on churn prediction may differ in other industries." "the idiosyncratic aspects of a case study, however, might have an impact on the predictive performance"; "obtaining significant improvements in performance becomes more challenging with lower churn rates."
- What it supports: usage data in the quarter before renewal added some predictive value in one B2B software company, **but overall prediction was weak** (AUC around 0.6, where 0.5 is chance). This is strong evidence against "AI predicts churn reliably".

### D2. Kotan et al. 2025, PLOS ONE (SaaS churn, ERP sector)

- URL: https://pmc.ncbi.nlm.nih.gov/articles/PMC12074543/
- Citation: Kotan M, Seymen ÖF, Çallı L, Kasım S, Çarklı Yavuz B, Över Özçelik T. "A novel methodological approach to SaaS churn prediction using whale optimization algorithm." *PLoS One* 2025;20(5):e0319998. Published 13 May 2025. DOI 10.1371/journal.pone.0319998.
- Type: peer-reviewed, single unnamed ERP SaaS company (Germany and Türkiye), 1,100 observations after preprocessing (from 1,951 clients), 17 usage/activity-count features including support tickets.
- Results: best AUC 0.8581 (random forest, 10 selected features) vs 0.8410 with all features. Top features by random forest weight: number of customers (0.431) and number of products (0.359) recorded in the ERP.
- Limitations, verbatim: "the lack of consideration of transaction or web analytics data"; "the study focused solely on the ERP sector within the SaaS industry." Also: the text reports 42.9% churn, which is far above typical SaaS rates, and the paper's confusion-matrix totals do not match that split (inconsistency in the source). The data are not public.
- Use: at most as an illustration that product-depth signals can carry information in one dataset. Do not generalise its AUC.

### D3. Overall research verdict
- Credible, peer-reviewed B2B SaaS churn research exists but is sparse and mostly **single-company case studies**. No study found validates a generic health score or a universal threshold. Results vary widely by company (AUC ~0.6 in D1 vs ~0.86 in D2, with very different churn base rates and definitions).

### D4. "Acquiring a customer costs 5–25x more than retaining one" (HBR / Bain)

- URL: https://hbr.org/2014/10/the-value-of-keeping-the-right-customers
- Citation: Amy Gallo, "The Value of Keeping the Right Customers," *Harvard Business Review* (online), 29 Oct 2014.
- Verbatim: "acquiring a new customer is anywhere from five to 25 times more expensive than retaining an existing one", hedged as depending "on which study you believe, and what industry you're in." **The 5–25x figure has no citation in the article.**
- The article also says research "done by Frederick Reichheld of Bain & Company" "shows increasing customer retention rates by 5% increases profits by 25% to 95%." It links to a Bain PDF.
- The linked Bain PDF, opened: https://media.bain.com/Images/BB_Prescription_cutting_costs.pdf. "Prescription for cutting costs" by Fred Reichheld (PDF metadata: created 24 Oct 2001). Verbatim: "In financial services, for example, a 5% increase in customer retention produces more than a 25% increase in profit." **The linked source does not contain the "95%" figure or the 5–25x acquisition-cost figure, does not show the underlying data, and refers only to financial services.**
- Verdict: the 5–25x multiplier is **unverified** (no primary data located). The 25–95% claim is not supported by the source HBR links to; only "more than 25%" for financial services is verified, and the data behind it are not shown.

---

## E. Involuntary churn and billing signals (Stripe docs)

### E1. Stripe: Automate payment retries (Smart Retries)

- URL: https://docs.stripe.com/billing/revenue-recovery/smart-retries
- Type: vendor documentation (current page, no date shown).
- Verbatim: "Automatically retry failed subscription and invoice payments to reduce involuntary churn." "Using AI, Smart Retries chooses the best times to retry failed payment attempts to increase the chance of successfully paying an invoice." "For new Stripe accounts, Stripe enables Smart Retries by default and configures it for up to 8 retries within 2 weeks."
- Hard declines: Stripe can't automatically retry on codes such as `lost_card`, `stolen_card`, `authentication_required`; "the payment only executes if you obtain a new payment method."
- Signals for automation: the `invoice.payment_failed` webhook, with `attempt_count`. After retries are exhausted the subscription can be set to `canceled`, `unpaid`, stay `past_due`, or be `paused`.

### E2. Stripe: Revenue recovery overview

- URL: https://docs.stripe.com/billing/revenue-recovery
- Verbatim: Smart Retries "Automatically retry failed payments to prevent involuntary churn due to temporary issues." Email notifications "Automatically send emails to customers when a payment fails, a card expires, or a payment method requires an update." "Retrying failed payments is one of the most effective ways to recover revenue." (vendor claim, no data shown)

### E3. Stripe: Automatic card updates

- URL: https://docs.stripe.com/payments/cards/overview (section "Automatic card updates")
- Verbatim: Stripe "automatically attempts to update saved card details whenever a customer receives a new card". "Automatic card updates require card issuers to participate with the network and provide this information. It's widely supported in the United States... International support varies from country to country. It isn't possible to identify cards that support automatic updates." Webhook: `payment_method.automatically_updated`.
- Supports: payment failures are a distinct churn path (involuntary) that belongs in the health score as a billing signal, separate from engagement; card updaters do not cover every card.

---

## F. Data protection

### F1. European Commission: what is personal data

- URL: https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en
- Type: official EU Commission explainer (no page date shown).
- Verbatim: "Personal data is any information that relates to an identified or identifiable living individual (data subject)." "Different pieces of information, which together can lead to the identification of a particular person, may also be considered personal data." Examples listed include "a name and surname", an email address, "an Internet Protocol (IP) address" and "a cookie ID".
- Supports: product usage tied to named users at a customer account (logins, feature use by user, email engagement) is personal data under the GDPR, even in B2B. Account-level aggregates reduce exposure.
- EUR-Lex GDPR text (Art. 4, Art. 5) returned empty pages twice and ICO returned **HTTP 403**, so the regulation text is not quoted.

---

## Not verified / not used

| Source | Reason |
|---|---|
| ChurnZero support "Build Your ChurnScores" (support.churnzero.com) | HTTP 403. Not retried. No ChurnZero facts used. |
| Totango support "Configure profiles for multidimensional health" and "...account health" | HTTP 403. Search-snippet details (100/60/0 points, ranges) **not verified, not used**. |
| Peduzzi et al. 1996 (PubMed 8970487; ScienceDirect S0895435696002363) | PubMed cookie wall; ScienceDirect HTTP 403. Described only via van Smeden (C2). |
| Riley et al. 2020 BMJ m441 (bmj.com; NDORMS record; Utrecht repository) | All HTTP 403. Riley 2019 Stat Med (C3) used instead. |
| Sanchez Ramirez et al. 2024 publisher page / EconBiz | Not opened (EconBiz bot block). Verified through the author's thesis (D1). |
| EUR-Lex GDPR (eli and CELEX HTML) | Empty content returned. |
| ICO "What is personal data" | HTTP 403. |
| Salesforce developer blog on Agentforce + Customer Success Score; RSM; Devpost | Not opened; not product docs. Not used. |
| Aalto University master's thesis (relationship quality vs usage in B2B SaaS) | Seen only in a search snippet; not peer-reviewed; not opened. Not used. |
| Planhat newer-app (ws.planhat.com) health docs | Not opened. A4 may describe the older app. |

---

## Safe claims we can make (suggested wording)

1. "Customer success platforms build health scores in different ways. Gainsight and Vitally combine several measures into a weighted average, while HubSpot adds or subtracts points per rule. There is no standard formula." (A1, A2, A3)
2. "In the tools we reviewed, the score bands are either set by the admin (Gainsight, HubSpot) or are vendor defaults that differ from one product to the next, so a 'red' account in one tool is not comparable to a 'red' account in another." (A1d, A2, A3, A5)
3. "Several tools quietly reassign the weight of a missing signal to the signals that do have data. Gainsight and Vitally both document this. That means an account with little data can still show a confident-looking score, so track data coverage next to the score." (A1c, A3)
4. "Salesforce's own Customer Success Score weights product adoption at 50%, customer expertise at 20% and technical health at 30%, and shifts to 70/30 when technical data is missing. It is one vendor's choice, not a benchmark." (A5)
5. "Treat 'at risk' as a threshold decision. Raise the threshold and you catch more at-risk accounts but create more false alarms for CSMs; lower it and you miss more churners. Google's machine learning course notes that one threshold is a poor choice when the two kinds of error cost different amounts." (B2)
6. "Because most accounts do not churn in any given quarter, accuracy is a misleading test. A score that calls every account healthy can look 'accurate' and still catch no churners. Check precision (how many flagged accounts actually churned) and recall (how many churners were flagged)." (B1, B3)
7. "A health score of 30 is not a 30% churn probability. To check whether your bands mean anything, compare each band's actual churn or downgrade rate over past renewals." (B4, applied by analogy)
8. "What limits a predictive model is the number of churn events you have, not the number of accounts. Statisticians in clinical research now advise against fixed rules of thumb such as '10 events per variable' and calculate sample size case by case. Small SaaS companies usually have too few churn events to fit a reliable multi-signal model, so a simple, explainable rules-based score is often the honest starting point." (C2, C3; clinical literature, applied by analogy)
9. "Research on B2B software churn is limited and mostly single-company. In one peer-reviewed study of 3,959 annual subscriptions at a European software company (11.9% churn), adding usage data improved prediction only modestly, and overall accuracy remained low (AUC about 0.6, where 0.5 is chance). Usage in the quarter before renewal was the most informative timing." (D1)
10. "Failed payments are a separate churn path. Stripe's Smart Retries retry failed subscription payments (by default up to 8 times within 2 weeks for new accounts), but hard declines such as a lost or stolen card need a new payment method, and automatic card updates do not cover every card. Feed payment-failure events into the health score as their own billing signal." (E1, E3)
11. "Usage data about named users at a customer is personal data under the GDPR, even in B2B. Score at account level where you can, and keep user-level data to what the score needs." (F1; framed as guidance, not legal advice)

## Claims to avoid

- Any universal threshold ("below 60 means at risk", "70+ is healthy"). Every product sets or ships its own bands, and they differ.
- "AI predicts churn reliably" or any vendor accuracy figure. The peer-reviewed B2B study found AUC about 0.6; the PLOS ONE study's 0.86 comes from one ERP dataset with a 42.9% churn rate.
- "Acquiring a customer costs 5–25x more than keeping one." HBR gives no source. If used at all, quote it as HBR's hedged statement, not as fact.
- "A 5% increase in retention boosts profits by 25–95%." The Bain source HBR links to says only "more than a 25% increase in profit" in financial services, with no data shown.
- "Gainsight/Vitally/HubSpot recommend weighting usage at X%." None of the docs opened gives a recommended weight. Salesforce's 50/20/30 is its own score, not advice.
- Any ChurnZero or Totango specifics (scales, colours, points). Those pages were not opened.
- Quoting Peduzzi 1996 directly, or presenting "10 events per variable" as a rule for SaaS.
- "Low usage causes churn." The research shows association and modest predictive value, not cause.
- "Stripe Smart Retries recover X% of failed payments." No recovery rate was verified.
- Quoting the GDPR article text. EUR-Lex and the ICO could not be opened.
